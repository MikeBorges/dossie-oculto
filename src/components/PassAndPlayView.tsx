import React, { useEffect, useRef, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Plus,
  Minus,
  Trash2,
  Clock,
  Play,
  Pause,
  Eye,
  EyeOff,
  Smartphone,
  ShieldAlert,
  Trophy,
  RotateCcw,
  Users,
  MessageSquare,
  Crosshair,
  Vote,
  Ban,
  UserX,
  Lock,
  Sparkles,
  Check,
} from 'lucide-react';
import {
  CARD_BACK_ID,
  LOCATION_BY_ID,
  PRINCIPAL_LOCATION_IDS,
  PRINCIPAL_LOCATIONS,
  SPY_CARD_ID,
} from '../data/locations';
import {
  evaluateVotesMap,
  evaluateVoteTally,
  fillMissingVotesWithNobody,
  formatTimer,
  shuffleArray,
  VOTE_NOBODY_ID,
  VOTING_DURATION_SECONDS,
} from '../lib/gameEngine';
import type { RoleAssignment, RoundResult, VoteOutcome } from '../types/game';
import { LanguageSwitcher, useLanguage } from '../i18n/LanguageContext';
import {
  formatLocalizedRoundReason,
  formatLocalizedVoteSummary,
  getLocalizedAssignment,
  getLocalizedLocation,
} from '../i18n/locationsI18n';
import { LocationPosterArt } from './LocationPosterArt';
import { LocationsPanel } from './LocationsPanel';

interface PassAndPlayViewProps {
  customArtUrls: Record<string, string>;
  onExit: () => void;
}

type LocalStage = 'setup' | 'handoff' | 'playing' | 'voting' | 'ended';
type LocalVoteMode = 'table' | 'secret';

interface LocalPlayer {
  id: string;
  name: string;
}

interface LocalRound {
  roundNumber: number;
  votingRoundNumber: number;
  locationId: string;
  spyId: string;
  firstPlayerId: string;
  assignments: Record<string, RoleAssignment>;
  eliminatedPlayerIds: string[];
  lastVoteOutcome: VoteOutcome | null;
  result: RoundResult | null;
}

const STORAGE_PLAYERS_KEY = 'dossie_oculto_1phone_players_v1';

const DURATION_OPTIONS = [
  { label: '5 min', seconds: 300 },
  { label: '6 min', seconds: 360 },
  { label: '7 min', seconds: 420 },
  { label: '8 min', seconds: 480 },
];

function secureRand(max: number): number {
  if (max <= 1) return 0;
  const arr = new Uint32Array(1);
  crypto.getRandomValues(arr);
  return arr[0] % max;
}

function loadSavedPlayers(defaultPlayerLabel: (n: number) => string): LocalPlayer[] {
  try {
    const raw = localStorage.getItem(STORAGE_PLAYERS_KEY);
    if (raw) {
      const parsed = JSON.parse(raw) as LocalPlayer[];
      if (Array.isArray(parsed) && parsed.length >= 3) return parsed;
    }
  } catch {
    // Ignore storage error
  }
  return [
    { id: 'lp-1', name: defaultPlayerLabel(1) },
    { id: 'lp-2', name: defaultPlayerLabel(2) },
    { id: 'lp-3', name: defaultPlayerLabel(3) },
    { id: 'lp-4', name: defaultPlayerLabel(4) },
  ];
}

export const PassAndPlayView: React.FC<PassAndPlayViewProps> = ({
  customArtUrls,
  onExit,
}) => {
  const { lang, t } = useLanguage();
  const [stage, setStage] = useState<LocalStage>('setup');
  const [players, setPlayers] = useState<LocalPlayer[]>(() =>
    loadSavedPlayers(t.local.defaultPlayer)
  );
  const [newPlayerName, setNewPlayerName] = useState('');
  const [durationSeconds, setDurationSeconds] = useState(420);
  const [enabledLocationIds, setEnabledLocationIds] = useState<string[]>([
    ...PRINCIPAL_LOCATION_IDS,
  ]);

  const [round, setRound] = useState<LocalRound | null>(null);
  const [handoffIndex, setHandoffIndex] = useState(0);
  const [isCardFlipped, setIsCardFlipped] = useState(false);

  const [remainingSeconds, setRemainingSeconds] = useState(420);
  const [isPaused, setIsPaused] = useState(false);
  const [spyGuessActive, setSpyGuessActive] = useState(false);

  // Voting round state
  const [voteMode, setVoteMode] = useState<LocalVoteMode>('table');
  const [votingTriggeredByTimer, setVotingTriggeredByTimer] = useState(false);
  const [votingRemainingSeconds, setVotingRemainingSeconds] = useState(
    VOTING_DURATION_SECONDS
  );
  const [tableTally, setTableTally] = useState<Record<string, number>>({});
  const [secretVoterIndex, setSecretVoterIndex] = useState(0);
  const [secretVoterReady, setSecretVoterReady] = useState(false);
  const [secretVotes, setSecretVotes] = useState<Record<string, string>>({});

  const latestVotingRef = useRef({
    round,
    players,
    voteMode,
    tableTally,
    secretVotes,
  });
  latestVotingRef.current = {
    round,
    players,
    voteMode,
    tableTally,
    secretVotes,
  };

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_PLAYERS_KEY, JSON.stringify(players));
    } catch {
      // Ignore storage error
    }
  }, [players]);

  // Countdown: when timer hits 00:00, open a 2-minute Voting Round instead of ending the game!
  useEffect(() => {
    if (stage !== 'playing' || isPaused) return;
    const interval = window.setInterval(() => {
      setRemainingSeconds((prev) => {
        if (prev <= 1) {
          window.clearInterval(interval);
          setVotingTriggeredByTimer(true);
          setVotingRemainingSeconds(VOTING_DURATION_SECONDS);
          setTableTally({});
          setSecretVotes({});
          setSecretVoterIndex(0);
          setSecretVoterReady(false);
          setSpyGuessActive(false);
          setRound((r) => (r ? { ...r, lastVoteOutcome: null } : r));
          setStage('voting');
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => window.clearInterval(interval);
  }, [stage, isPaused]);

  // 2-minute Voting countdown: anyone who hasn't voted automatically votes for Nobody
  const isLocalVotingActive = stage === 'voting' && Boolean(round) && !round?.lastVoteOutcome;
  useEffect(() => {
    if (!isLocalVotingActive) return;

    const interval = window.setInterval(() => {
      setVotingRemainingSeconds((prev) => {
        if (prev <= 1) {
          window.clearInterval(interval);
          const snap = latestVotingRef.current;
          if (!snap.round || snap.round.lastVoteOutcome) return 0;

          const activePlayers = snap.players.filter(
            (p) => !snap.round!.eliminatedPlayerIds.includes(p.id)
          );

          let outcome: VoteOutcome;
          let autoNobodyCount = 0;

          if (snap.voteMode === 'secret') {
            const filled = fillMissingVotesWithNobody(snap.secretVotes, activePlayers);
            autoNobodyCount = filled.autoNobodyCount;
            outcome = evaluateVotesMap(filled.votes, activePlayers, snap.round.spyId);
          } else {
            const castCount = Object.values(snap.tableTally).reduce((acc, n) => acc + n, 0);
            autoNobodyCount = Math.max(0, activePlayers.length - castCount);
            const filledTally: Record<string, number> = {
              ...snap.tableTally,
              [VOTE_NOBODY_ID]: (snap.tableTally[VOTE_NOBODY_ID] ?? 0) + autoNobodyCount,
            };
            outcome = evaluateVoteTally(filledTally, activePlayers, snap.round.spyId);
          }

          const finalOutcome: VoteOutcome =
            autoNobodyCount > 0
              ? {
                  ...outcome,
                  autoNobodyCount,
                  summary: `${outcome.summary} (${autoNobodyCount} ${
                    autoNobodyCount === 1
                      ? 'voto não registrado nos 2 min foi para Ninguém'
                      : 'votos não registrados nos 2 min foram para Ninguém'
                  }.)`,
                }
              : outcome;

          if (finalOutcome.type === 'eliminated_spy') {
            setRound((r) =>
              r
                ? {
                    ...r,
                    lastVoteOutcome: finalOutcome,
                    result: {
                      winner: 'civilians',
                      reason: finalOutcome.summary,
                      outcome: finalOutcome,
                      endedAt: Date.now(),
                    },
                  }
                : r
            );
            setStage('ended');
          } else {
            setRound((r) => {
              if (!r) return r;
              const nextEliminated =
                finalOutcome.type === 'eliminated_civilian' &&
                finalOutcome.eliminatedPlayerId
                  ? [...r.eliminatedPlayerIds, finalOutcome.eliminatedPlayerId]
                  : r.eliminatedPlayerIds;
              return {
                ...r,
                eliminatedPlayerIds: nextEliminated,
                lastVoteOutcome: finalOutcome,
              };
            });
          }

          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => window.clearInterval(interval);
  }, [isLocalVotingActive]);

  const addPlayer = () => {
    if (players.length >= 10) return;
    const trimmed = newPlayerName.trim() || t.local.defaultPlayer(players.length + 1);
    setPlayers((prev) => [
      ...prev,
      { id: `lp-${Date.now()}-${secureRand(999)}`, name: trimmed },
    ]);
    setNewPlayerName('');
  };

  const updatePlayerName = (id: string, name: string) => {
    setPlayers((prev) => prev.map((p) => (p.id === id ? { ...p, name } : p)));
  };

  const removePlayer = (id: string) => {
    if (players.length <= 3) return;
    setPlayers((prev) => prev.filter((p) => p.id !== id));
  };

  const startLocalRound = () => {
    const validPlayers = players.map((p, idx) => ({
      ...p,
      name: p.name.trim() || t.local.defaultPlayer(idx + 1),
    }));
    if (validPlayers.length < 3) return;
    setPlayers(validPlayers);

    const pool =
      enabledLocationIds.length > 0 ? enabledLocationIds : PRINCIPAL_LOCATION_IDS;
    const locationId = pool[secureRand(pool.length)];
    const location = LOCATION_BY_ID[locationId];

    const shuffledPlayers = shuffleArray(validPlayers);
    const spy = shuffledPlayers[0];
    const shuffledRoleIndices = shuffleArray(location.roles.map((_, i) => i));
    const firstPlayer = validPlayers[secureRand(validPlayers.length)];

    const assignments: Record<string, RoleAssignment> = {};
    let roleIdx = 0;
    for (const p of validPlayers) {
      if (p.id === spy.id) {
        assignments[p.id] = {
          playerId: p.id,
          isSpy: true,
          locationId: null,
          role: 'Infiltrado',
          roleDescription:
            'Você não sabe o local. Ouça as perguntas, disfarce suas respostas e descubra onde todos estão.',
        };
      } else {
        const pickedIndex = shuffledRoleIndices[roleIdx % shuffledRoleIndices.length];
        const picked = location.roles[pickedIndex];
        assignments[p.id] = {
          playerId: p.id,
          isSpy: false,
          locationId: location.id,
          roleIndex: pickedIndex,
          role: picked.name,
          roleDescription: picked.description,
        };
        roleIdx += 1;
      }
    }

    setRound((prev) => ({
      roundNumber: (prev?.roundNumber ?? 0) + 1,
      votingRoundNumber: 1,
      locationId: location.id,
      spyId: spy.id,
      firstPlayerId: firstPlayer.id,
      assignments,
      eliminatedPlayerIds: [],
      lastVoteOutcome: null,
      result: null,
    }));
    setHandoffIndex(0);
    setIsCardFlipped(false);
    setRemainingSeconds(durationSeconds);
    setIsPaused(false);
    setSpyGuessActive(false);
    setTableTally({});
    setSecretVotes({});
    setSecretVoterIndex(0);
    setSecretVoterReady(false);
    setVotingTriggeredByTimer(false);
    setStage('handoff');
  };

  const handleConfirmSeenAndNext = () => {
    setIsCardFlipped(false);
    window.setTimeout(() => {
      if (handoffIndex + 1 < players.length) {
        setHandoffIndex((i) => i + 1);
      } else {
        setStage('playing');
      }
    }, 320);
  };

  const handleOpenVoting = (byTimer = false) => {
    setVotingTriggeredByTimer(byTimer);
    setVotingRemainingSeconds(VOTING_DURATION_SECONDS);
    setTableTally({});
    setSecretVotes({});
    setSecretVoterIndex(0);
    setSecretVoterReady(false);
    setSpyGuessActive(false);
    setRound((r) => (r ? { ...r, lastVoteOutcome: null } : r));
    setStage('voting');
  };

  const applyVoteOutcome = (outcome: VoteOutcome) => {
    if (!round) return;
    if (outcome.type === 'eliminated_spy') {
      setRound({
        ...round,
        lastVoteOutcome: outcome,
        result: {
          winner: 'civilians',
          reason: outcome.summary,
          outcome,
          endedAt: Date.now(),
        },
      });
      setStage('ended');
      return;
    }

    const nextEliminated =
      outcome.type === 'eliminated_civilian' && outcome.eliminatedPlayerId
        ? [...round.eliminatedPlayerIds, outcome.eliminatedPlayerId]
        : round.eliminatedPlayerIds;

    setRound({
      ...round,
      eliminatedPlayerIds: nextEliminated,
      lastVoteOutcome: outcome,
    });
  };

  const handleTallyTableVotes = () => {
    if (!round) return;
    const activePlayers = players.filter(
      (p) => !round.eliminatedPlayerIds.includes(p.id)
    );
    const outcome = evaluateVoteTally(tableTally, activePlayers, round.spyId);
    applyVoteOutcome(outcome);
  };

  const handleCastSecretVote = (voterId: string, targetId: string) => {
    if (!round) return;
    const activePlayers = players.filter(
      (p) => !round.eliminatedPlayerIds.includes(p.id)
    );
    const nextVotes = { ...secretVotes, [voterId]: targetId };
    setSecretVotes(nextVotes);
    setSecretVoterReady(false);

    if (secretVoterIndex + 1 < activePlayers.length) {
      setSecretVoterIndex((i) => i + 1);
    } else {
      const outcome = evaluateVotesMap(nextVotes, activePlayers, round.spyId);
      applyVoteOutcome(outcome);
    }
  };

  const handleContinueAfterVote = () => {
    if (!round) return;
    const activePlayers = players.filter(
      (p) => !round.eliminatedPlayerIds.includes(p.id)
    );
    const firstStillActive = activePlayers.some((p) => p.id === round.firstPlayerId);
    const nextFirstId = firstStillActive
      ? round.firstPlayerId
      : activePlayers[0]?.id ?? round.firstPlayerId;

    setRound({
      ...round,
      votingRoundNumber: round.votingRoundNumber + 1,
      firstPlayerId: nextFirstId,
      lastVoteOutcome: null,
    });
    setTableTally({});
    setSecretVotes({});
    setSecretVoterIndex(0);
    setSecretVoterReady(false);
    setVotingTriggeredByTimer(false);
    setRemainingSeconds(durationSeconds);
    setIsPaused(false);
    setSpyGuessActive(false);
    setStage('playing');
  };

  const handleSpyGuess = (locationId: string) => {
    if (!round) return;
    const guessed = LOCATION_BY_ID[locationId];
    const secret = LOCATION_BY_ID[round.locationId];
    const isCorrect = locationId === round.locationId;
    setRound({
      ...round,
      result: {
        winner: isCorrect ? 'spy' : 'civilians',
        guessedLocationId: locationId,
        isCorrectGuess: isCorrect,
        endedAt: Date.now(),
        reason: isCorrect
          ? `O Infiltrado acertou o local secreto (${guessed?.name ?? ''})!`
          : `O Infiltrado arriscou "${guessed?.name ?? ''}", mas o local secreto era "${secret?.name ?? ''}".`,
      },
    });
    setSpyGuessActive(false);
    setStage('ended');
  };

  // 1. SETUP SCREEN
  if (stage === 'setup') {
    const activeCount = enabledLocationIds.length;
    return (
      <main className="min-h-[100dvh] flex flex-col px-4 py-5 sm:py-8 max-w-2xl mx-auto space-y-5">
        <header className="flex items-center justify-between gap-2">
          <button
            id="btn-exit-1phone"
            type="button"
            onClick={onExit}
            className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-[#0E1622] border border-[#56B8C9]/20 text-xs font-medium text-[#93A6B8] hover:text-white"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            {t.local.back}
          </button>
          <LanguageSwitcher compact />
        </header>

        <section className="deco-panel deco-corners rounded-2xl p-5 sm:p-6">
          <div className="flex items-center gap-2.5 mb-1">
            <Smartphone className="w-4 h-4 text-[#D8A856]" />
            <span className="font-mono-code text-[11px] uppercase tracking-[0.22em] text-[#D8A856]">
              {t.local.badge}
            </span>
          </div>
          <h1 className="font-display text-2xl sm:text-3xl font-bold text-white">
            {t.local.title}
          </h1>
          <p className="text-xs sm:text-sm text-[#93A6B8] mt-1 leading-relaxed">
            {t.local.subtitle}
          </p>
        </section>

        {/* Players Editor */}
        <section className="deco-panel rounded-2xl p-5 space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Users className="w-4 h-4 text-[#56B8C9]" />
              <h2 className="font-display text-lg font-semibold text-white">
                {t.local.playersTitle(players.length)}
              </h2>
            </div>
            <span className="text-xs text-[#93A6B8]">{t.local.minPlayers}</span>
          </div>

          <div className="space-y-2">
            {players.map((p, index) => (
              <div key={p.id} className="flex items-center gap-2">
                <span className="font-mono-code text-xs text-[#7BD3E2] w-5 text-center shrink-0">
                  {index + 1}
                </span>
                <input
                  type="text"
                  maxLength={22}
                  value={p.name}
                  onChange={(e) => updatePlayerName(p.id, e.target.value)}
                  className="flex-1 min-w-0 rounded-xl bg-[#080D14] border border-[#56B8C9]/20 px-3.5 py-2.5 text-sm text-white focus:outline-none focus:border-[#56B8C9]"
                />
                {players.length > 3 && (
                  <button
                    type="button"
                    onClick={() => removePlayer(p.id)}
                    aria-label={t.local.removeAria(p.name)}
                    className="p-2.5 rounded-xl bg-[#080D14] border border-[#56B8C9]/14 text-[#93A6B8] hover:text-[#EB7B73]"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                )}
              </div>
            ))}
          </div>

          {players.length < 10 && (
            <form
              onSubmit={(e) => {
                e.preventDefault();
                addPlayer();
              }}
              className="flex gap-2 pt-1"
            >
              <input
                id="input-add-local-player"
                type="text"
                maxLength={22}
                value={newPlayerName}
                onChange={(e) => setNewPlayerName(e.target.value)}
                placeholder={t.local.addPlayerPlaceholder}
                className="flex-1 min-w-0 rounded-xl bg-[#080D14] border border-[#56B8C9]/20 px-3.5 py-2.5 text-sm text-white placeholder:text-[#93A6B8]/45 focus:outline-none focus:border-[#D8A856]"
              />
              <button
                id="btn-add-local-player"
                type="submit"
                className="px-4 py-2.5 rounded-xl bg-[#142030] border border-[#56B8C9]/28 text-xs font-semibold text-white inline-flex items-center gap-1.5 hover:border-[#56B8C9]"
              >
                <Plus className="w-4 h-4 text-[#56B8C9]" />
                {t.local.add}
              </button>
            </form>
          )}
        </section>

        {/* Timer & Pack Settings */}
        <section className="deco-panel rounded-2xl p-5 space-y-4">
          <div>
            <div className="flex items-center gap-2 mb-2.5">
              <Clock className="w-4 h-4 text-[#56B8C9]" />
              <h2 className="font-display text-base font-semibold text-white">
                {t.local.timerTitle}
              </h2>
            </div>
            <div className="grid grid-cols-4 gap-1.5">
              {DURATION_OPTIONS.map((opt) => (
                <button
                  key={opt.seconds}
                  type="button"
                  onClick={() => setDurationSeconds(opt.seconds)}
                  className={`py-2 rounded-xl font-mono-code text-xs font-semibold transition-colors ${
                    durationSeconds === opt.seconds
                      ? 'bg-[#56B8C9] text-[#071018]'
                      : 'bg-[#080D14] text-[#93A6B8] border border-[#56B8C9]/16'
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </div>

          <div className="pt-3 border-t border-[#56B8C9]/14 space-y-3">
            <div className="flex items-center justify-between gap-2 flex-wrap">
              <p className="text-sm font-semibold text-white">
                {t.local.activeScenarios(activeCount, PRINCIPAL_LOCATIONS.length)}
              </p>
              {activeCount < PRINCIPAL_LOCATIONS.length && (
                <button
                  type="button"
                  onClick={() => setEnabledLocationIds([...PRINCIPAL_LOCATION_IDS])}
                  className="px-2.5 py-1 rounded-lg bg-[#142030] border border-[#56B8C9]/30 text-[11px] font-semibold text-[#7BD3E2] hover:border-[#56B8C9]"
                >
                  {t.lobby.selectAllMaps(PRINCIPAL_LOCATIONS.length)}
                </button>
              )}
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 gap-1.5 max-h-56 overflow-y-auto pr-1">
              {PRINCIPAL_LOCATIONS.map((baseLoc) => {
                const loc = getLocalizedLocation(baseLoc, lang);
                const active = enabledLocationIds.includes(loc.id);
                return (
                  <button
                    key={loc.id}
                    type="button"
                    onClick={() => {
                      setEnabledLocationIds((prev) => {
                        if (prev.includes(loc.id)) {
                          if (prev.length <= 1) return prev;
                          return prev.filter((id) => id !== loc.id);
                        }
                        return [...prev, loc.id];
                      });
                    }}
                    className={`flex items-center justify-between gap-1.5 px-2.5 py-2 rounded-lg text-left text-xs font-medium border transition-colors ${
                      active
                        ? 'bg-[#080D14] border-[#56B8C9]/40 text-white'
                        : 'bg-[#080D14]/40 border-[#56B8C9]/10 text-[#93A6B8]/45 line-through'
                    }`}
                  >
                    <span className="truncate">{loc.name}</span>
                    <span
                      className={`w-4 h-4 rounded flex items-center justify-center shrink-0 ${
                        active
                          ? 'bg-[#4B9B78] text-[#071018]'
                          : 'bg-[#142030] text-transparent'
                      }`}
                    >
                      <Check className="w-3 h-3 stroke-[3]" />
                    </span>
                  </button>
                );
              })}
            </div>

            <div className="rounded-xl bg-gradient-to-r from-[#D8A856]/10 via-[#080D14] to-[#56B8C9]/10 border border-dashed border-[#D8A856]/35 px-3.5 py-3 flex items-start gap-2.5">
              <Sparkles className="w-4 h-4 text-[#F6CE82] shrink-0 mt-0.5" />
              <div className="space-y-0.5">
                <p className="text-xs font-semibold text-white">
                  {t.deck.futureMapsTitle}
                </p>
                <p className="text-[11px] text-[#B5C6D6] leading-relaxed">
                  {t.deck.futureMapsDesc}
                </p>
              </div>
            </div>
          </div>
        </section>

        <button
          id="btn-start-1phone-round"
          type="button"
          onClick={startLocalRound}
          className="w-full py-4 px-5 rounded-xl bg-gradient-to-r from-[#C89643] to-[#DFB262] text-[#080D14] font-bold text-sm flex items-center justify-center gap-2 shadow-[0_12px_30px_rgba(216,168,86,0.28)] hover:brightness-110 active:scale-[0.99] transition-all"
        >
          <Play className="w-4 h-4 fill-current" />
          {t.local.startDealBtn}
        </button>
      </main>
    );
  }

  // 2. HANDOFF / PRIVATE CARD REVEAL FLOW
  if (stage === 'handoff' && round) {
    const currentPlayer = players[handoffIndex];
    const assignment = round.assignments[currentPlayer.id];
    const localizedAssignment = getLocalizedAssignment(assignment, lang);
    const baseLocation = assignment?.locationId
      ? LOCATION_BY_ID[assignment.locationId]
      : null;
    const location = baseLocation ? getLocalizedLocation(baseLocation, lang) : null;
    const isLastPlayer = handoffIndex === players.length - 1;
    const frontCardId = assignment?.isSpy
      ? SPY_CARD_ID
      : location?.id ?? CARD_BACK_ID;

    return (
      <main className="min-h-[100dvh] flex flex-col justify-between px-4 py-6 max-w-md mx-auto">
        <header className="flex items-center justify-between gap-2">
          <span className="font-mono-code text-xs uppercase tracking-[0.2em] text-[#7BD3E2]">
            {t.local.agentProgress(handoffIndex + 1, players.length)}
          </span>
          <div className="flex items-center gap-2">
            <LanguageSwitcher compact />
            <button
              type="button"
              onClick={() => setStage('setup')}
              className="text-xs text-[#93A6B8] hover:text-white px-2.5 py-1.5 rounded-lg bg-[#0E1622] border border-[#56B8C9]/18"
            >
              {t.local.cancel}
            </button>
          </div>
        </header>

        <section className="my-auto py-4 flex flex-col items-center">
          <div className="text-center mb-4">
            <p className="font-mono-code text-[11px] uppercase tracking-[0.22em] text-[#F6CE82]">
              {isCardFlipped ? t.local.secretCardOf : t.local.passPhoneTo}
            </p>
            <h1
              id="handoff-player-name"
              className="font-display text-3xl font-bold text-white mt-0.5"
            >
              {currentPlayer.name}
            </h1>
          </div>

          {/* 2:3 Smooth 180° Flip Card */}
          <div className="relative w-full max-w-[300px] flex justify-center">
            <div
              aria-hidden="true"
              className={`pointer-events-none absolute -inset-4 rounded-3xl blur-2xl transition-all duration-500 ${
                isCardFlipped
                  ? assignment.isSpy
                    ? 'bg-[#C9433B]/28 opacity-100'
                    : 'bg-[#56B8C9]/24 opacity-100'
                  : 'bg-[#2A6E7E]/16 opacity-70'
              }`}
            />

            <div
              role="button"
              tabIndex={0}
              onClick={() => {
                if (!isCardFlipped) setIsCardFlipped(true);
              }}
              onKeyDown={(e) => {
                if ((e.key === 'Enter' || e.key === ' ') && !isCardFlipped) {
                  e.preventDefault();
                  setIsCardFlipped(true);
                }
              }}
              className="card-perspective relative w-full aspect-[2/3] select-none"
            >
              <div className={`card-inner ${isCardFlipped ? 'is-flipped' : ''}`}>
                {/* Back */}
                <div className="card-face shadow-[0_26px_60px_rgba(0,0,0,0.78)] ring-1 ring-[#56B8C9]/40">
                  <LocationPosterArt
                    cardId={CARD_BACK_ID}
                    customUrl={customArtUrls[CARD_BACK_ID]}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#05080E] via-transparent to-[#05080E]/60 flex flex-col justify-between p-4">
                    <span className="font-mono-code text-[11px] font-bold uppercase tracking-[0.18em] text-[#9CE7F5] bg-[#060B12]/95 border border-[#56B8C9]/45 px-3 py-1 rounded-md self-start">
                      {t.local.sealedCard}
                    </span>
                    <div className="bg-[#060B12]/96 rounded-xl px-4 py-3.5 text-center border border-[#56B8C9]/40">
                      <p className="font-display text-lg font-bold text-white">
                        {t.local.onlyPlayerCanLook(currentPlayer.name)}
                      </p>
                      <p className="text-xs font-medium text-[#D5E3EC] mt-1">
                        {t.local.tapBelowToFlip}
                      </p>
                    </div>
                  </div>
                </div>

                {/* Front */}
                <div
                  className={`card-face card-face-back shadow-[0_28px_68px_rgba(0,0,0,0.85)] ring-1 ${
                    assignment.isSpy ? 'ring-[#E2554D]/65' : 'ring-[#E5B869]/50'
                  }`}
                >
                  <LocationPosterArt
                    cardId={frontCardId}
                    customUrl={customArtUrls[frontCardId]}
                  />
                  <div className="card-sheen" />

                  {assignment.isSpy ? (
                    <div className="absolute inset-0 bg-gradient-to-t from-[#0A0405] via-[#0A0405]/30 to-[#0A0405]/60 flex flex-col justify-between p-4">
                      <span className="inline-flex items-center gap-1.5 font-mono-code text-[11px] font-bold uppercase tracking-[0.16em] bg-[#C93830] text-white px-3 py-1 rounded-md self-start">
                        <ShieldAlert className="w-3.5 h-3.5" />
                        {t.card.secretIdentity}
                      </span>
                      <div className="bg-[#0C0506]/96 rounded-xl p-4 border border-[#E2554D]/55">
                        <p className="font-mono-code text-[11px] font-bold uppercase tracking-[0.18em] text-[#FF9B93]">
                          {t.card.youAreThe}
                        </p>
                        <h2 className="font-display text-2xl font-bold text-white mt-0.5">
                          {t.infiltrator}
                        </h2>
                        <p className="text-[13px] font-medium text-[#F5E8E7] leading-snug mt-2">
                          {localizedAssignment.description}
                        </p>
                      </div>
                    </div>
                  ) : (
                    <div className="absolute inset-0 bg-gradient-to-t from-[#050910] via-[#050910]/25 to-[#050910]/60 flex flex-col justify-between p-3.5">
                      <div className="flex justify-end">
                        <span className="font-mono-code text-[11px] font-bold uppercase tracking-[0.14em] bg-[#060B12]/95 border border-[#E5B869]/45 text-[#F6CE82] px-2.5 py-1 rounded-md">
                          {t.civilian}
                        </span>
                      </div>
                      <div className="bg-[#060B12]/96 rounded-xl p-4 border border-[#56B8C9]/45">
                        <p className="font-mono-code text-[11px] font-bold uppercase tracking-[0.16em] text-[#F6CE82]">
                          {t.card.secretLocation}
                        </p>
                        <h2 className="font-display text-xl font-bold text-white leading-tight mt-0.5">
                          {location?.name}
                        </h2>
                        <div className="mt-2.5 pt-2.5 border-t border-[#56B8C9]/28">
                          <p className="font-mono-code text-[11px] font-bold uppercase tracking-[0.16em] text-[#9CE7F5]">
                            {t.card.yourRole}
                          </p>
                          <p className="text-base font-bold text-white mt-0.5">
                            {localizedAssignment.role}
                          </p>
                          <p className="text-[13px] font-medium text-[#E5EFF6] leading-snug mt-1">
                            {localizedAssignment.description}
                          </p>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>

          <div className="mt-5 w-full max-w-[300px]">
            {!isCardFlipped ? (
              <button
                id="btn-handoff-reveal"
                type="button"
                onClick={() => setIsCardFlipped(true)}
                className="w-full py-3.5 px-4 rounded-xl bg-gradient-to-r from-[#3A9EB0] to-[#56B8C9] text-[#071018] font-bold text-sm flex items-center justify-center gap-2 shadow-[0_8px_24px_rgba(86,184,201,0.28)]"
              >
                <Eye className="w-4 h-4" />
                {t.local.imPlayerSeeCard(currentPlayer.name)}
              </button>
            ) : (
              <button
                id="btn-handoff-next"
                type="button"
                onClick={handleConfirmSeenAndNext}
                className="w-full py-3.5 px-4 rounded-xl bg-gradient-to-r from-[#C89643] to-[#DFB262] text-[#080D14] font-bold text-sm flex items-center justify-center gap-2 shadow-[0_8px_24px_rgba(216,168,86,0.28)]"
              >
                <EyeOff className="w-4 h-4" />
                {isLastPlayer
                  ? t.local.hideAndStartTimer
                  : t.local.hideAndPassTo(players[handoffIndex + 1].name)}
              </button>
            )}
          </div>
        </section>

        <div className="flex justify-center gap-1.5 pt-2">
          {players.map((p, i) => (
            <span
              key={p.id}
              className={`h-1.5 rounded-full transition-all ${
                i < handoffIndex
                  ? 'w-5 bg-[#4B9B78]'
                  : i === handoffIndex
                    ? 'w-7 bg-[#56B8C9]'
                    : 'w-3 bg-[#142030]'
              }`}
            />
          ))}
        </div>
      </main>
    );
  }

  // 3. SHARED TABLETOP TIMER & LOCATIONS SCREEN
  if (stage === 'playing' && round) {
    const activePlayers = players.filter(
      (p) => !round.eliminatedPlayerIds.includes(p.id)
    );
    const eliminatedCount = round.eliminatedPlayerIds.length;
    const firstPlayer = players.find((p) => p.id === round.firstPlayerId);
    const progressPct = Math.max(
      0,
      Math.min(100, (remainingSeconds / Math.max(1, durationSeconds)) * 100)
    );
    const isUrgent = remainingSeconds <= 60 && !isPaused;

    return (
      <div className="min-h-[100dvh] flex flex-col max-w-4xl mx-auto">
        <header className="sticky top-0 z-30 bg-[#080D14]/94 backdrop-blur-md border-b border-[#56B8C9]/18">
          <div className="px-4 py-3 flex items-center justify-between gap-2">
            <span className="font-mono-code text-xs font-semibold text-[#F6CE82] bg-[#0E1622] border border-[#D8A856]/28 px-2.5 py-1 rounded-lg">
              {t.local.headerTag(round.votingRoundNumber)}
            </span>

            <div className="flex items-center gap-2">
              <div
                id="local-timer-display"
                className={`font-mono-code text-2xl font-bold tabular-nums tracking-wider px-3.5 py-1 rounded-xl border ${
                  isPaused
                    ? 'bg-[#142030] border-[#D8A856]/45 text-[#F6CE82]'
                    : isUrgent
                      ? 'bg-[#C9433B]/20 border-[#C9433B]/55 text-[#FF9B93]'
                      : 'bg-[#0E1622] border-[#56B8C9]/30 text-white'
                }`}
              >
                {formatTimer(remainingSeconds)}
              </div>
              <button
                type="button"
                onClick={() => setIsPaused((p) => !p)}
                aria-label={isPaused ? t.game.resumeAria : t.game.pauseAria}
                className="p-2 rounded-xl bg-[#0E1622] border border-[#56B8C9]/22 text-[#7BD3E2]"
              >
                {isPaused ? (
                  <Play className="w-4 h-4 text-[#F6CE82]" />
                ) : (
                  <Pause className="w-4 h-4" />
                )}
              </button>
            </div>

            <div className="flex items-center gap-1.5">
              <LanguageSwitcher compact />
              <button
                type="button"
                onClick={() => setStage('setup')}
                className="px-2.5 py-1.5 rounded-xl bg-[#0E1622] border border-[#56B8C9]/18 text-xs text-[#93A6B8] hover:text-white"
              >
                {t.local.playersBtn}
              </button>
            </div>
          </div>
          <div className="h-[2px] w-full bg-[#142030]">
            <div
              className={`h-full transition-all duration-500 ${
                isUrgent ? 'bg-[#C9433B]' : 'bg-gradient-to-r from-[#56B8C9] to-[#D8A856]'
              }`}
              style={{ width: `${progressPct}%` }}
            />
          </div>
        </header>

        <main className="flex-1 px-4 py-4 space-y-4">
          {firstPlayer && (
            <div className="rounded-xl bg-[#0E1622] border border-[#56B8C9]/20 px-4 py-2.5 flex flex-wrap items-center justify-between gap-2 text-xs text-[#B5C6D6]">
              <span className="inline-flex items-center gap-2">
                <MessageSquare className="w-4 h-4 text-[#F6CE82]" />
                {t.local.firstQuestioner}{' '}
                <strong className="text-white">{firstPlayer.name}</strong>
              </span>
              <span className="font-mono-code text-[11px] text-[#7BD3E2]">
                {t.local.activeCount(activePlayers.length, eliminatedCount)}
              </span>
            </div>
          )}

          {/* Tabletop Voting & Infiltrator Guess Controls */}
          <div className="deco-panel rounded-2xl p-4 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-2.5">
            <button
              id="btn-1phone-open-voting"
              type="button"
              onClick={() => handleOpenVoting(false)}
              className="px-4 py-2.5 rounded-xl bg-gradient-to-r from-[#C89643] to-[#DFB262] text-[#080D14] text-xs font-bold inline-flex items-center justify-center gap-1.5 hover:brightness-110 transition-all"
            >
              <Vote className="w-4 h-4" />
              {t.local.startVotingBtn}
            </button>

            <button
              id="btn-1phone-spy-guess"
              type="button"
              onClick={() => setSpyGuessActive((v) => !v)}
              className={`px-4 py-2.5 rounded-xl text-xs font-semibold inline-flex items-center justify-center gap-1.5 transition-colors ${
                spyGuessActive
                  ? 'bg-[#142030] border border-[#56B8C9]/30 text-white'
                  : 'bg-[#C9433B]/18 border border-[#C9433B]/45 text-[#FF9B93] hover:bg-[#C9433B]/28'
              }`}
            >
              <Crosshair className="w-3.5 h-3.5" />
              {spyGuessActive
                ? t.local.cancelGuessBtn
                : t.local.infiltratorGuessBtn}
            </button>
          </div>

          {/* Shared 30 Locations Reference */}
          <section className="deco-panel rounded-2xl p-4 sm:p-5">
            <LocationsPanel
              enabledLocationIds={enabledLocationIds}
              customArtUrls={customArtUrls}
              isSpy={spyGuessActive}
              canSpyGuess={spyGuessActive}
              onSpyGuessLocation={handleSpyGuess}
            />
          </section>
        </main>
      </div>
    );
  }

  // 4. VOTING ROUND SCREEN (1 CELULAR)
  if (stage === 'voting' && round) {
    const activePlayers = players.filter(
      (p) => !round.eliminatedPlayerIds.includes(p.id)
    );
    const eliminatedPlayers = players.filter((p) =>
      round.eliminatedPlayerIds.includes(p.id)
    );
    const outcome = round.lastVoteOutcome;
    const totalTableVotes = Object.values(tableTally).reduce((acc, n) => acc + n, 0);
    const maxVotes = activePlayers.length;
    const nobodyCount = tableTally[VOTE_NOBODY_ID] ?? 0;

    const adjustVote = (key: string, delta: number) => {
      setTableTally((prev) => {
        const current = prev[key] ?? 0;
        if (delta > 0 && totalTableVotes >= maxVotes) return prev;
        const nextVal = Math.max(0, current + delta);
        return { ...prev, [key]: nextVal };
      });
    };

    const currentSecretVoter = activePlayers[secretVoterIndex];

    return (
      <main className="min-h-[100dvh] flex flex-col px-4 py-5 sm:py-8 max-w-2xl mx-auto space-y-5">
        <header className="flex items-center justify-between gap-2 flex-wrap">
          <span className="font-mono-code text-xs uppercase tracking-[0.2em] text-[#F6CE82]">
            {t.local.votingHeaderTag(round.votingRoundNumber)}
          </span>
          <div className="flex items-center gap-2">
            <LanguageSwitcher compact />
            <button
              type="button"
              onClick={() => {
                setSpyGuessActive(true);
                setStage('playing');
              }}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[#C9433B]/18 border border-[#C9433B]/45 text-[11px] font-semibold text-[#FF9B93] hover:bg-[#C9433B]/28"
            >
              <Crosshair className="w-3.5 h-3.5" />
              {t.local.infiltratorGuessShort}
            </button>
          </div>
        </header>

        {/* Voting Outcome View (Game Continues!) */}
        {outcome ? (
          <section className="deco-panel deco-corners rounded-2xl p-5 sm:p-6 space-y-5">
            <div
              className={`rounded-xl p-4 border ${
                outcome.type === 'eliminated_civilian'
                  ? 'bg-[#C9433B]/15 border-[#C9433B]/45'
                  : 'bg-[#56B8C9]/12 border-[#56B8C9]/40'
              }`}
            >
              <p className="font-mono-code text-[11px] font-bold uppercase tracking-[0.18em] text-[#F6CE82]">
                {t.game.voteResultEyebrow(round.votingRoundNumber)}
              </p>
              <h1
                id="local-vote-outcome-title"
                className="font-display text-2xl font-bold text-white mt-1"
              >
                {outcome.type === 'eliminated_civilian'
                  ? t.game.eliminatedWasCivilianTitle(outcome.eliminatedPlayerName ?? '')
                  : t.game.nobodyEliminatedTitle}
              </h1>
              <p className="text-sm text-[#EDF2F4]/90 mt-1.5 leading-relaxed">
                {formatLocalizedVoteSummary(outcome, lang)}
              </p>
            </div>

            {/* Tally Summary */}
            <div className="space-y-2">
              <p className="font-mono-code text-[10px] uppercase tracking-[0.18em] text-[#93A6B8]">
                {t.local.tallyHeading(outcome.totalVotes)}
              </p>
              <div className="flex items-center justify-between px-3.5 py-2.5 rounded-xl bg-[#080D14] border border-[#56B8C9]/20 text-sm">
                <span className="inline-flex items-center gap-2 text-[#D5E3EC] font-medium">
                  <Ban className="w-4 h-4 text-[#7BD3E2]" />
                  {t.game.voteNobody}
                </span>
                <span className="font-mono-code font-bold text-[#7BD3E2]">
                  {outcome.nobodyVotes}
                </span>
              </div>

              {players
                .filter((p) => (outcome.tally[p.id] ?? 0) > 0)
                .sort((a, b) => (outcome.tally[b.id] ?? 0) - (outcome.tally[a.id] ?? 0))
                .map((p) => {
                  const c = outcome.tally[p.id] ?? 0;
                  const wasOut = outcome.eliminatedPlayerId === p.id;
                  return (
                    <div
                      key={p.id}
                      className={`flex items-center justify-between px-3.5 py-2.5 rounded-xl border text-sm ${
                        wasOut
                          ? 'bg-[#C9433B]/18 border-[#C9433B]/45 text-white'
                          : 'bg-[#080D14] border-[#56B8C9]/14 text-[#EDF2F4]'
                      }`}
                    >
                      <span className="font-medium">
                        {p.name} {wasOut ? t.game.outCivilianTag : ''}
                      </span>
                      <span className="font-mono-code font-bold text-[#FF9B93]">
                        {c}
                      </span>
                    </div>
                  );
                })}
            </div>

            {activePlayers.length <= 2 && (
              <p className="text-xs text-[#F6CE82] bg-[#D8A856]/10 border border-[#D8A856]/30 rounded-xl p-3 leading-relaxed">
                {t.game.twoPlayersWarning}
              </p>
            )}

            <button
              id="btn-1phone-continue-round"
              type="button"
              onClick={handleContinueAfterVote}
              className="w-full py-4 px-5 rounded-xl bg-gradient-to-r from-[#3899AB] to-[#56B8C9] text-[#071018] font-bold text-sm inline-flex items-center justify-center gap-2 hover:brightness-110 transition-all"
            >
              <span>
                {t.local.continueBtn(
                  round.votingRoundNumber + 1,
                  formatTimer(durationSeconds)
                )}
              </span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </section>
        ) : (
          /* Active Voting UI */
          <>
            <section className="deco-panel deco-corners rounded-2xl p-5 space-y-3">
              <div className="flex items-center justify-between gap-2 flex-wrap">
                <div className="flex items-center gap-2">
                  <Vote className="w-5 h-5 text-[#F6CE82]" />
                  <h1 className="font-display text-2xl font-bold text-white">
                    {votingTriggeredByTimer
                      ? t.local.timeUpVotingTitle
                      : t.local.votingRoundTitle}
                  </h1>
                </div>
                <div
                  id="local-voting-timer"
                  className={`inline-flex items-center gap-1.5 font-mono-code text-base font-bold tabular-nums px-3 py-1 rounded-xl border ${
                    votingRemainingSeconds <= 30
                      ? 'bg-[#C9433B]/25 border-[#E2554D] text-[#FF9B93]'
                      : 'bg-[#080D14] border-[#D8A856]/50 text-[#F6CE82]'
                  }`}
                >
                  <Clock className="w-4 h-4" />
                  {formatTimer(votingRemainingSeconds)}
                </div>
              </div>

              <div className="h-1.5 w-full rounded-full bg-[#080D14] overflow-hidden">
                <div
                  className={`h-full transition-all duration-500 ${
                    votingRemainingSeconds <= 30 ? 'bg-[#C9433B]' : 'bg-[#D8A856]'
                  }`}
                  style={{
                    width: `${Math.max(
                      0,
                      Math.min(100, (votingRemainingSeconds / VOTING_DURATION_SECONDS) * 100)
                    )}%`,
                  }}
                />
              </div>

              <p className="text-xs sm:text-sm text-[#B5C6D6] leading-relaxed">
                {t.local.votingDescBefore}
                <strong className="text-white">{t.local.votingDesc2Min}</strong>
                {t.local.votingDescMid1}
                <strong className="text-[#7BD3E2]">{t.local.votingDescNobody}</strong>
                {t.local.votingDescMid2}
                <strong className="text-white">{t.local.votingDescMostVoted}</strong>
                {t.local.votingDescAfter}
              </p>

              {/* Mode Switch: Open Table Tally vs Secret Pass-the-Phone */}
              <div className="grid grid-cols-2 gap-1.5 p-1 rounded-xl bg-[#080D14] border border-[#56B8C9]/20 pt-1">
                <button
                  id="btn-vote-mode-table"
                  type="button"
                  onClick={() => setVoteMode('table')}
                  className={`py-2 px-3 rounded-lg text-xs font-semibold transition-colors ${
                    voteMode === 'table'
                      ? 'bg-[#56B8C9] text-[#071018]'
                      : 'text-[#93A6B8] hover:text-white'
                  }`}
                >
                  {t.local.modeTable}
                </button>
                <button
                  id="btn-vote-mode-secret"
                  type="button"
                  onClick={() => {
                    setVoteMode('secret');
                    setSecretVotes({});
                    setSecretVoterIndex(0);
                    setSecretVoterReady(false);
                  }}
                  className={`py-2 px-3 rounded-lg text-xs font-semibold inline-flex items-center justify-center gap-1.5 transition-colors ${
                    voteMode === 'secret'
                      ? 'bg-[#D8A856] text-[#080D14]'
                      : 'text-[#93A6B8] hover:text-white'
                  }`}
                >
                  <Lock className="w-3.5 h-3.5" />
                  {t.local.modeSecret}
                </button>
              </div>
            </section>

            {voteMode === 'table' ? (
              <section className="deco-panel rounded-2xl p-5 space-y-3">
                <div className="flex items-center justify-between text-xs">
                  <span className="text-[#93A6B8]">
                    {t.local.registerVotesHint}
                  </span>
                  <span className="font-mono-code font-bold text-[#7BD3E2]">
                    {t.local.votesProgress(totalTableVotes, maxVotes)}
                  </span>
                </div>

                {/* Vote for Nobody Row */}
                <div className="flex items-center justify-between gap-3 px-3.5 py-3 rounded-xl bg-[#0E1926] border border-[#56B8C9]/35">
                  <div className="flex items-center gap-2.5 min-w-0">
                    <Ban className="w-4 h-4 text-[#7BD3E2] shrink-0" />
                    <div className="min-w-0">
                      <p className="text-sm font-bold text-white">{t.game.voteNobody}</p>
                      <p className="text-[11px] text-[#93A6B8]">
                        {t.game.voteNobodySub}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2 shrink-0">
                    <button
                      id="btn-local-nobody-minus"
                      type="button"
                      disabled={nobodyCount <= 0}
                      onClick={() => adjustVote(VOTE_NOBODY_ID, -1)}
                      aria-label={`- ${t.game.voteNobody}`}
                      className="w-8 h-8 rounded-lg bg-[#080D14] border border-[#56B8C9]/20 flex items-center justify-center text-white disabled:opacity-35"
                    >
                      <Minus className="w-3.5 h-3.5" />
                    </button>
                    <span
                      id="local-nobody-count"
                      className="font-mono-code text-base font-bold text-[#7BD3E2] w-6 text-center"
                    >
                      {nobodyCount}
                    </span>
                    <button
                      id="btn-local-nobody-plus"
                      type="button"
                      disabled={totalTableVotes >= maxVotes}
                      onClick={() => adjustVote(VOTE_NOBODY_ID, 1)}
                      aria-label={`+ ${t.game.voteNobody}`}
                      className="w-8 h-8 rounded-lg bg-[#56B8C9] text-[#071018] flex items-center justify-center font-bold disabled:opacity-35"
                    >
                      <Plus className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>

                {/* Active Players Rows */}
                <div className="space-y-2">
                  {activePlayers.map((p) => {
                    const count = tableTally[p.id] ?? 0;
                    return (
                      <div
                        key={p.id}
                        className="flex items-center justify-between gap-3 px-3.5 py-2.5 rounded-xl bg-[#080D14]/85 border border-[#56B8C9]/16"
                      >
                        <span className="text-sm font-semibold text-white truncate">
                          {p.name}
                        </span>
                        <div className="flex items-center gap-2 shrink-0">
                          <button
                            type="button"
                            disabled={count <= 0}
                            onClick={() => adjustVote(p.id, -1)}
                            aria-label={`- ${p.name}`}
                            className="w-8 h-8 rounded-lg bg-[#0E1622] border border-[#56B8C9]/20 flex items-center justify-center text-white disabled:opacity-35"
                          >
                            <Minus className="w-3.5 h-3.5" />
                          </button>
                          <span className="font-mono-code text-base font-bold text-[#FF9B93] w-6 text-center">
                            {count}
                          </span>
                          <button
                            type="button"
                            disabled={totalTableVotes >= maxVotes}
                            onClick={() => adjustVote(p.id, 1)}
                            aria-label={`+ ${p.name}`}
                            className="w-8 h-8 rounded-lg bg-[#C9433B] text-white flex items-center justify-center disabled:opacity-35"
                          >
                            <Plus className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </div>
                    );
                  })}

                  {eliminatedPlayers.map((p) => (
                    <div
                      key={p.id}
                      className="flex items-center justify-between gap-3 px-3.5 py-2 rounded-xl bg-[#080D14]/35 border border-[#56B8C9]/10 text-[#93A6B8]/55"
                    >
                      <span className="inline-flex items-center gap-2 text-xs line-through truncate">
                        <UserX className="w-3.5 h-3.5" />
                        {p.name}
                      </span>
                      <span className="font-mono-code text-[10px] uppercase">
                        {t.game.eliminatedCivilianBadge}
                      </span>
                    </div>
                  ))}
                </div>

                <div className="pt-2 flex flex-col sm:flex-row gap-2">
                  <button
                    id="btn-1phone-tally-votes"
                    type="button"
                    onClick={handleTallyTableVotes}
                    className="flex-1 py-3.5 px-4 rounded-xl bg-[#C9433B] text-white font-bold text-sm hover:bg-[#D85048] transition-colors"
                  >
                    {t.local.tallyBtn}
                  </button>
                  {!votingTriggeredByTimer && (
                    <button
                      type="button"
                      onClick={() => setStage('playing')}
                      className="py-3.5 px-4 rounded-xl bg-[#142030] text-[#B5C6D6] hover:text-white text-xs font-semibold"
                    >
                      {t.local.backToTimerBtn}
                    </button>
                  )}
                </div>
              </section>
            ) : (
              /* Secret Pass-the-Phone Voting Mode */
              currentSecretVoter && (
                <section className="deco-panel rounded-2xl p-5 space-y-4">
                  <div className="text-center">
                    <p className="font-mono-code text-[11px] uppercase tracking-[0.2em] text-[#F6CE82]">
                      {t.local.secretVoteProgress(secretVoterIndex + 1, activePlayers.length)}
                    </p>
                    <h2 className="font-display text-2xl font-bold text-white mt-1">
                      {secretVoterReady
                        ? t.local.choiceOf(currentSecretVoter.name)
                        : t.local.passToVote(currentSecretVoter.name)}
                    </h2>
                  </div>

                  {!secretVoterReady ? (
                    <button
                      id="btn-secret-voter-ready"
                      type="button"
                      onClick={() => setSecretVoterReady(true)}
                      className="w-full py-3.5 px-4 rounded-xl bg-gradient-to-r from-[#3899AB] to-[#56B8C9] text-[#071018] font-bold text-sm"
                    >
                      {t.local.imPlayerVoteNow(currentSecretVoter.name)}
                    </button>
                  ) : (
                    <div className="space-y-2">
                      <button
                        type="button"
                        onClick={() =>
                          handleCastSecretVote(currentSecretVoter.id, VOTE_NOBODY_ID)
                        }
                        className="w-full flex items-center gap-3 px-4 py-3 rounded-xl bg-[#0E1926] border border-[#56B8C9]/40 text-left text-white hover:border-[#56B8C9]"
                      >
                        <Ban className="w-4 h-4 text-[#7BD3E2] shrink-0" />
                        <div>
                          <span className="text-sm font-bold block">{t.game.voteNobody}</span>
                          <span className="text-[11px] text-[#93A6B8] block">
                            {t.local.dontEliminateSub}
                          </span>
                        </div>
                      </button>

                      {activePlayers
                        .filter((p) => p.id !== currentSecretVoter.id)
                        .map((p) => (
                          <button
                            key={p.id}
                            type="button"
                            onClick={() =>
                              handleCastSecretVote(currentSecretVoter.id, p.id)
                            }
                            className="w-full flex items-center justify-between px-4 py-3 rounded-xl bg-[#080D14] border border-[#56B8C9]/18 text-left text-sm font-semibold text-white hover:border-[#C9433B]"
                          >
                            <span>{p.name}</span>
                            <span className="text-xs text-[#FF9B93]">{t.local.voteArrow}</span>
                          </button>
                        ))}
                    </div>
                  )}
                </section>
              )
            )}
          </>
        )}
      </main>
    );
  }

  // 5. END OF MATCH REVEAL
  if (stage === 'ended' && round) {
    const secretLoc = LOCATION_BY_ID[round.locationId];
    const spyPlayer = players.find((p) => p.id === round.spyId);
    const spyWon = round.result?.winner === 'spy';

    return (
      <main className="min-h-[100dvh] flex flex-col px-4 py-6 max-w-3xl mx-auto space-y-6">
        <div className="flex justify-end">
          <LanguageSwitcher compact />
        </div>

        <section
          className={`deco-corners relative rounded-2xl p-5 border ${
            spyWon
              ? 'bg-[#C9433B]/15 border-[#C9433B]/45'
              : 'bg-[#4B9B78]/15 border-[#4B9B78]/45'
          }`}
        >
          <div className="flex items-start gap-3">
            <div
              className={`p-2.5 rounded-xl shrink-0 ${
                spyWon ? 'bg-[#C9433B] text-white' : 'bg-[#4B9B78] text-[#071018]'
              }`}
            >
              {spyWon ? <ShieldAlert className="w-5 h-5" /> : <Trophy className="w-5 h-5" />}
            </div>
            <div>
              <p className="font-mono-code text-[11px] uppercase tracking-[0.2em] text-white/80">
                {t.local.matchEndedTag}
              </p>
              <h1 className="font-display text-2xl sm:text-3xl font-bold text-white mt-0.5">
                {spyWon ? t.game.infiltratorWins : t.game.civiliansWin}
              </h1>
              <p className="text-sm text-[#EDF2F4] mt-1">
                {round.result
                  ? formatLocalizedRoundReason(round.result, round.locationId, lang)
                  : ''}
              </p>
            </div>
          </div>
        </section>

        <div className="grid grid-cols-2 gap-4 max-w-md mx-auto w-full">
          {secretLoc && (
            <div className="space-y-2">
              <div className="aspect-[2/3] rounded-xl overflow-hidden shadow-2xl ring-1 ring-[#56B8C9]/40">
                <LocationPosterArt
                  cardId={secretLoc.id}
                  customUrl={customArtUrls[secretLoc.id]}
                  showFrameLabel
                />
              </div>
              <p className="font-mono-code text-[11px] font-bold text-center text-[#9CE7F5] uppercase">
                {t.game.secretLocation}
              </p>
            </div>
          )}

          <div className="space-y-2">
            <div className="relative aspect-[2/3] rounded-xl overflow-hidden shadow-2xl ring-1 ring-[#E2554D]/55">
              <LocationPosterArt
                cardId={SPY_CARD_ID}
                customUrl={customArtUrls[SPY_CARD_ID]}
              />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#0A0405] via-[#0A0405]/92 to-transparent p-3.5 pt-10">
                <span className="font-mono-code text-[11px] font-bold uppercase tracking-wider text-[#FF9B93] block">
                  {t.game.infiltratorWas}
                </span>
                <span className="font-display text-base font-bold text-white block truncate mt-0.5">
                  {spyPlayer?.name}
                </span>
              </div>
            </div>
            <p className="font-mono-code text-[11px] font-bold text-center text-[#FF9B93] uppercase">
              {t.local.identityLabel}
            </p>
          </div>
        </div>

        <section className="deco-panel rounded-2xl p-5 space-y-2">
          <h2 className="font-display text-lg font-semibold text-white mb-2">
            {t.game.matchRoles}
          </h2>
          {players.map((p) => {
            const asgn = round.assignments[p.id];
            const localizedAsgn = asgn ? getLocalizedAssignment(asgn, lang) : null;
            const wasEliminated = round.eliminatedPlayerIds.includes(p.id);
            return (
              <div
                key={p.id}
                className={`flex flex-col sm:flex-row sm:items-center sm:justify-between gap-0.5 px-3.5 py-2.5 rounded-xl border ${
                  asgn?.isSpy
                    ? 'bg-[#C9433B]/15 border-[#C9433B]/42'
                    : 'bg-[#080D14]/85 border-[#56B8C9]/14'
                }`}
              >
                <div className="flex items-center gap-2">
                  <span className="text-sm font-semibold text-white">{p.name}</span>
                  {wasEliminated && !asgn?.isSpy && (
                    <span className="font-mono-code text-[10px] uppercase px-1.5 py-0.5 rounded bg-[#142030] text-[#93A6B8]">
                      {t.game.eliminated}
                    </span>
                  )}
                </div>
                <span
                  className={`text-xs font-medium ${
                    asgn?.isSpy ? 'text-[#FF9B93] font-bold' : 'text-[#B5C6D6]'
                  }`}
                >
                  {localizedAsgn?.role}
                </span>
              </div>
            );
          })}
        </section>

        <div className="flex flex-col sm:flex-row justify-center gap-3 pb-6">
          <button
            id="btn-1phone-next-round"
            type="button"
            onClick={startLocalRound}
            className="px-6 py-3.5 rounded-xl bg-gradient-to-r from-[#3899AB] to-[#56B8C9] text-[#071018] font-bold text-sm inline-flex items-center justify-center gap-2"
          >
            <RotateCcw className="w-4 h-4" />
            {t.local.newMatchSamePlayers}
          </button>
          <button
            type="button"
            onClick={() => setStage('setup')}
            className="px-6 py-3.5 rounded-xl bg-[#142030] border border-[#56B8C9]/25 text-white font-semibold text-sm inline-flex items-center justify-center gap-2"
          >
            <Users className="w-4 h-4" />
            {t.local.editPlayers}
          </button>
        </div>
      </main>
    );
  }

  return null;
};
