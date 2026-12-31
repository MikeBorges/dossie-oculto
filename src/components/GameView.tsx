import React, { useEffect, useState } from 'react';
import {
  Pause,
  Play,
  LogOut,
  Vote,
  MapPin,
  CreditCard,
  ShieldAlert,
  Trophy,
  RotateCcw,
  Users,
  MessageSquare,
  Check,
  UserX,
  Ban,
  ArrowRight,
  Clock,
} from 'lucide-react';
import { LOCATION_BY_ID, SPY_CARD_ID } from '../data/locations';
import { LanguageSwitcher, useLanguage } from '../i18n/LanguageContext';
import {
  formatLocalizedRoundReason,
  formatLocalizedVoteSummary,
  getLocalizedAssignment,
} from '../i18n/locationsI18n';
import {
  formatTimer,
  getRemainingSeconds,
  getVotingRemainingSeconds,
  VOTE_NOBODY_ID,
  VOTING_DURATION_SECONDS,
} from '../lib/gameEngine';
import type { Player, RoomState } from '../types/game';
import { SecretCard } from './SecretCard';
import { LocationsPanel } from './LocationsPanel';
import { LocationPosterArt } from './LocationPosterArt';

interface GameViewProps {
  roomState: RoomState;
  players: Player[];
  currentPlayerId: string;
  customArtUrls: Record<string, string>;
  onTogglePause: () => void;
  onOpenVoting: () => void;
  onCastVote: (targetPlayerId: string) => void;
  onSpyGuessLocation: (locationId: string) => void;
  onFinalizeVotes: () => void;
  onContinueAfterVote: () => void;
  onNewRound: () => void;
  onReturnToLobby: () => void;
  onLeaveRoom: () => void;
}

type MobileTab = 'card' | 'locations' | 'vote';

export const GameView: React.FC<GameViewProps> = ({
  roomState,
  players,
  currentPlayerId,
  customArtUrls,
  onTogglePause,
  onOpenVoting,
  onCastVote,
  onSpyGuessLocation,
  onFinalizeVotes,
  onContinueAfterVote,
  onNewRound,
  onReturnToLobby,
  onLeaveRoom,
}) => {
  const { lang, t } = useLanguage();
  const [mobileTab, setMobileTab] = useState<MobileTab>('card');
  const [remainingSeconds, setRemainingSeconds] = useState(() =>
    getRemainingSeconds(roomState)
  );
  const [votingRemainingSeconds, setVotingRemainingSeconds] = useState(() =>
    getVotingRemainingSeconds(roomState)
  );

  useEffect(() => {
    setRemainingSeconds(getRemainingSeconds(roomState));
    setVotingRemainingSeconds(getVotingRemainingSeconds(roomState));

    const isPlayingTick = roomState.phase === 'playing';
    const isVotingTick =
      roomState.phase === 'voting' &&
      roomState.lastVoteOutcome === null &&
      Boolean(roomState.votingStartedAt);

    if (!isPlayingTick && !isVotingTick) return;

    const timer = window.setInterval(() => {
      if (isPlayingTick) setRemainingSeconds(getRemainingSeconds(roomState));
      if (isVotingTick) setVotingRemainingSeconds(getVotingRemainingSeconds(roomState));
    }, 500);

    return () => window.clearInterval(timer);
  }, [roomState]);

  // Automatically switch mobile tab to Vote when voting opens, and back to Card when a new round starts
  useEffect(() => {
    if (roomState.phase === 'voting') {
      setMobileTab('vote');
    } else if (roomState.phase === 'playing') {
      setMobileTab('card');
    }
  }, [roomState.phase, roomState.votingRoundNumber]);

  const isHost = roomState.hostId === currentPlayerId;
  const eliminatedIds = roomState.eliminatedPlayerIds ?? [];
  const isMeEliminated = eliminatedIds.includes(currentPlayerId);
  const activePlayers = players.filter((p) => !eliminatedIds.includes(p.id));
  const eliminatedPlayers = players.filter((p) => eliminatedIds.includes(p.id));

  const myAssignment = roomState.assignments[currentPlayerId];
  const firstPlayer = players.find((p) => p.id === roomState.firstPlayerId);
  const isVotingPhase = roomState.phase === 'voting';
  const outcome = roomState.lastVoteOutcome ?? null;
  const isVotingActive = isVotingPhase && !outcome;

  const progressPct = isVotingActive
    ? Math.max(
        0,
        Math.min(100, (votingRemainingSeconds / Math.max(1, VOTING_DURATION_SECONDS)) * 100)
      )
    : Math.max(
        0,
        Math.min(100, (remainingSeconds / Math.max(1, roomState.durationSeconds)) * 100)
      );
  const isUrgent =
    (remainingSeconds <= 60 && roomState.phase === 'playing') ||
    (isVotingActive && votingRemainingSeconds <= 30);

  const activeIdsSet = new Set(activePlayers.map((p) => p.id));
  const voteCounts: Record<string, number> = {};
  let totalVotes = 0;
  for (const [voterId, targetId] of Object.entries(roomState.votes)) {
    if (!activeIdsSet.has(voterId)) continue;
    if (targetId === VOTE_NOBODY_ID || activeIdsSet.has(targetId)) {
      voteCounts[targetId] = (voteCounts[targetId] ?? 0) + 1;
      totalVotes += 1;
    }
  }
  const nobodyVotes = voteCounts[VOTE_NOBODY_ID] ?? 0;
  const myVote = roomState.votes[currentPlayerId];

  if (roomState.phase === 'ended' && roomState.result) {
    const secretLoc = roomState.locationId ? LOCATION_BY_ID[roomState.locationId] : null;
    const spyPlayer = players.find((p) => p.id === roomState.spyId);
    const spyWon = roomState.result.winner === 'spy';
    const localizedReason = formatLocalizedRoundReason(
      roomState.result,
      roomState.locationId,
      lang
    );

    return (
      <main className="min-h-[100dvh] flex flex-col px-4 py-5 sm:py-8 max-w-4xl mx-auto">
        <header className="flex items-center justify-between gap-2 mb-6">
          <span className="font-mono-code text-xs uppercase tracking-[0.22em] text-[#7BD3E2]">
            {t.game.roomMatch(roomState.code, roomState.roundNumber)}
          </span>
          <div className="flex items-center gap-2">
            <LanguageSwitcher compact />
            <button
              type="button"
              onClick={onLeaveRoom}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[#0E1622] border border-[#56B8C9]/18 text-xs text-[#93A6B8] hover:text-[#EDF2F4]"
            >
              <LogOut className="w-3.5 h-3.5" />
              {t.game.leave}
            </button>
          </div>
        </header>

        {/* Winner Banner */}
        <section
          className={`deco-corners relative rounded-2xl p-6 mb-6 border ${
            spyWon
              ? 'bg-[#C9433B]/15 border-[#C9433B]/45'
              : 'bg-[#4B9B78]/15 border-[#4B9B78]/45'
          }`}
        >
          <div className="flex items-start gap-3">
            <div
              className={`p-2.5 rounded-xl shrink-0 ${
                spyWon ? 'bg-[#C9433B] text-[#EDF2F4]' : 'bg-[#4B9B78] text-[#071018]'
              }`}
            >
              {spyWon ? <ShieldAlert className="w-5 h-5" /> : <Trophy className="w-5 h-5" />}
            </div>
            <div>
              <p className="font-mono-code text-[11px] uppercase tracking-[0.22em] text-[#EDF2F4]/80">
                {t.game.matchEnded}
              </p>
              <h1 className="font-display text-2xl sm:text-3xl font-bold text-[#EDF2F4] mt-0.5">
                {spyWon ? t.game.infiltratorWins : t.game.civiliansWin}
              </h1>
              <p className="text-sm text-[#EDF2F4]/85 mt-1.5 leading-relaxed">
                {localizedReason}
              </p>
            </div>
          </div>
        </section>

        {/* Revealed 2:3 Cards & Role Table */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 mb-8">
          <div className="md:col-span-5 grid grid-cols-2 gap-3.5">
            {secretLoc && (
              <div className="flex flex-col">
                <div className="aspect-[2/3] rounded-xl overflow-hidden shadow-2xl ring-1 ring-[#56B8C9]/35">
                  <LocationPosterArt
                    cardId={secretLoc.id}
                    customUrl={customArtUrls[secretLoc.id]}
                    showFrameLabel
                  />
                </div>
                <p className="font-mono-code text-[10px] uppercase tracking-wider text-[#7BD3E2] mt-2 text-center">
                  {t.game.secretLocation}
                </p>
              </div>
            )}

            <div className="flex flex-col">
              <div className="aspect-[2/3] rounded-xl overflow-hidden shadow-2xl ring-1 ring-[#C9433B]/50 relative">
                <LocationPosterArt
                  cardId={SPY_CARD_ID}
                  customUrl={customArtUrls[SPY_CARD_ID]}
                />
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#0A0405] via-[#0A0405]/92 to-transparent p-3.5 pt-10">
                  <span className="font-mono-code text-[11px] font-bold uppercase tracking-wider text-[#FF9B93] block">
                    {t.game.infiltratorWas}
                  </span>
                  <span className="font-display text-base font-bold text-white block truncate mt-0.5">
                    {spyPlayer?.name ?? t.game.unknown}
                  </span>
                </div>
              </div>
              <p className="font-mono-code text-[10px] uppercase tracking-wider text-[#EB7B73] mt-2 text-center">
                {t.game.identityRevealed}
              </p>
            </div>
          </div>

          <div className="md:col-span-7 deco-panel rounded-2xl p-5">
            <h2 className="font-display text-lg font-semibold text-[#EDF2F4] mb-3">
              {t.game.matchRoles}
            </h2>
            <ul className="space-y-2">
              {players.map((p) => {
                const asgn = roomState.assignments[p.id];
                const isSpyRow = asgn?.isSpy;
                const wasEliminated = eliminatedIds.includes(p.id);
                const roleLabel = asgn
                  ? getLocalizedAssignment(asgn, lang).role
                  : t.game.spectator;
                return (
                  <li
                    key={p.id}
                    className={`flex flex-col sm:flex-row sm:items-center sm:justify-between gap-0.5 sm:gap-3 px-3.5 py-2.5 rounded-xl border ${
                      isSpyRow
                        ? 'bg-[#C9433B]/15 border-[#C9433B]/40'
                        : 'bg-[#080D14]/85 border-[#56B8C9]/14'
                    }`}
                  >
                    <div className="flex items-center gap-2 min-w-0">
                      <span className="text-sm font-semibold text-[#EDF2F4] truncate">
                        {p.name}
                      </span>
                      {wasEliminated && !isSpyRow && (
                        <span className="font-mono-code text-[10px] uppercase px-1.5 py-0.5 rounded bg-[#142030] text-[#93A6B8]">
                          {t.game.eliminated}
                        </span>
                      )}
                    </div>
                    <span
                      className={`text-xs font-medium ${
                        isSpyRow ? 'text-[#EB7B73] font-semibold' : 'text-[#93A6B8]'
                      }`}
                    >
                      {roleLabel}
                    </span>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>

        {/* Host Next Round Controls */}
        <div className="mt-auto flex flex-col sm:flex-row items-center justify-center gap-3 pb-4">
          {isHost ? (
            <>
              <button
                id="btn-play-again"
                type="button"
                onClick={onNewRound}
                className="w-full sm:w-auto px-6 py-3.5 rounded-xl bg-gradient-to-r from-[#3899AB] to-[#56B8C9] text-[#071018] font-semibold text-sm inline-flex items-center justify-center gap-2 hover:brightness-110"
              >
                <RotateCcw className="w-4 h-4" />
                {t.game.newMatch}
              </button>
              <button
                id="btn-back-lobby"
                type="button"
                onClick={onReturnToLobby}
                className="w-full sm:w-auto px-6 py-3.5 rounded-xl bg-[#142030] border border-[#56B8C9]/22 text-[#EDF2F4] font-semibold text-sm inline-flex items-center justify-center gap-2 hover:border-[#56B8C9]/55"
              >
                <Users className="w-4 h-4" />
                {t.game.backToLobby}
              </button>
            </>
          ) : (
            <p className="text-xs text-[#93A6B8]">{t.game.waitingHostNext}</p>
          )}
        </div>
      </main>
    );
  }

  return (
    <div className="min-h-[100dvh] flex flex-col max-w-6xl mx-auto">
      {/* Sticky Top Timer & Controls Bar */}
      <header className="sticky top-0 z-30 bg-[#080D14]/92 backdrop-blur-md border-b border-[#56B8C9]/16">
        <div className="px-4 py-3 flex items-center justify-between gap-2">
          <div className="flex items-center gap-2 min-w-0">
            <span className="font-mono-code text-xs font-semibold text-[#7BD3E2] bg-[#0E1622] border border-[#56B8C9]/24 px-2.5 py-1 rounded-lg">
              {roomState.code}
            </span>
            <span className="hidden sm:inline font-mono-code text-[11px] text-[#93A6B8]">
              {t.game.roundShort(roomState.votingRoundNumber ?? 1)}
            </span>
          </div>

          {/* Synchronized Countdown Timer */}
          <div className="flex items-center gap-2">
            <div
              id="game-timer-display"
              className={`font-mono-code text-base sm:text-2xl font-bold tabular-nums tracking-wider px-3 py-1 rounded-xl border ${
                isVotingActive
                  ? isUrgent
                    ? 'bg-[#C9433B]/25 border-[#C9433B]/65 text-[#FF9B93]'
                    : 'bg-[#C9433B]/18 border-[#D8A856]/60 text-[#F6CE82]'
                  : isVotingPhase
                    ? 'bg-[#142030] border-[#56B8C9]/45 text-[#7BD3E2]'
                    : roomState.phase === 'paused'
                      ? 'bg-[#142030] border-[#D8A856]/45 text-[#D8A856]'
                      : isUrgent
                        ? 'bg-[#C9433B]/20 border-[#C9433B]/55 text-[#EB7B73]'
                        : 'bg-[#0E1622] border-[#56B8C9]/26 text-[#EDF2F4]'
              }`}
            >
              {isVotingActive
                ? t.game.votingHeader(formatTimer(votingRemainingSeconds))
                : isVotingPhase
                  ? t.game.tallyHeader
                  : formatTimer(remainingSeconds)}
            </div>

            {isHost && !isVotingPhase && (
              <button
                id="btn-pause-timer"
                type="button"
                onClick={onTogglePause}
                aria-label={roomState.phase === 'paused' ? t.game.resumeAria : t.game.pauseAria}
                className="p-2 rounded-xl bg-[#0E1622] border border-[#56B8C9]/22 text-[#EDF2F4] hover:border-[#56B8C9]/55"
              >
                {roomState.phase === 'paused' ? (
                  <Play className="w-4 h-4 text-[#D8A856]" />
                ) : (
                  <Pause className="w-4 h-4 text-[#7BD3E2]" />
                )}
              </button>
            )}
          </div>

          <div className="flex items-center gap-1.5">
            <LanguageSwitcher compact />
            <button
              type="button"
              onClick={onLeaveRoom}
              aria-label={t.game.leaveAria}
              className="p-2 rounded-xl bg-[#0E1622] border border-[#56B8C9]/18 text-[#93A6B8] hover:text-[#EDF2F4]"
            >
              <LogOut className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Thin Engraved Timer Progress Bar */}
        <div className="h-[2px] w-full bg-[#142030]">
          <div
            className={`h-full transition-all duration-500 ${
              isUrgent
                ? 'bg-[#C9433B]'
                : isVotingActive
                  ? 'bg-[#D8A856]'
                  : 'bg-gradient-to-r from-[#56B8C9] to-[#D8A856]'
            }`}
            style={{ width: isVotingPhase && !isVotingActive ? '100%' : `${progressPct}%` }}
          />
        </div>
      </header>

      {/* Voting Alert Banner OR First Questioner Strip */}
      {isVotingPhase ? (
        <div className="px-4 pt-3">
          <div className="rounded-xl bg-[#C9433B]/18 border border-[#D8A856]/45 px-4 py-2.5 flex flex-wrap items-center justify-between gap-2 text-xs">
            <span className="inline-flex items-center gap-2 text-white font-semibold">
              <Vote className="w-4 h-4 text-[#F6CE82] shrink-0" />
              {isVotingActive ? t.game.votingOpenBanner : t.game.votingClosedBanner}
            </span>
            {isVotingActive && (
              <span
                id="online-voting-timer-badge"
                className={`inline-flex items-center gap-1.5 font-mono-code text-xs font-bold px-2.5 py-1 rounded-lg border shrink-0 ${
                  votingRemainingSeconds <= 30
                    ? 'bg-[#C9433B]/30 border-[#E2554D] text-white'
                    : 'bg-[#080D14]/90 border-[#D8A856]/45 text-[#F6CE82]'
                }`}
              >
                <Clock className="w-3.5 h-3.5" />
                {formatTimer(votingRemainingSeconds)}
              </span>
            )}
          </div>
        </div>
      ) : (
        firstPlayer && (
          <div className="px-4 pt-3">
            <div className="rounded-xl bg-[#0E1622]/90 border border-[#56B8C9]/18 px-3.5 py-2 flex flex-wrap items-center justify-between gap-2 text-xs">
              <span className="inline-flex items-center gap-2 text-[#93A6B8]">
                <MessageSquare className="w-3.5 h-3.5 text-[#D8A856] shrink-0" />
                <span>
                  {t.game.firstQuestioner}{' '}
                  <strong className="text-[#EDF2F4]">{firstPlayer.name}</strong>
                </span>
              </span>
              <div className="flex items-center gap-2">
                {eliminatedPlayers.length > 0 && (
                  <span className="font-mono-code text-[10px] uppercase tracking-wider text-[#F6CE82]">
                    {t.game.activeEliminated(activePlayers.length, eliminatedPlayers.length)}
                  </span>
                )}
                {roomState.phase === 'paused' && (
                  <span className="font-mono-code text-[10px] uppercase tracking-wider text-[#D8A856]">
                    {t.game.paused}
                  </span>
                )}
                {isHost && (
                  <button
                    id="btn-open-voting-early"
                    type="button"
                    onClick={onOpenVoting}
                    className="px-2.5 py-1 rounded-lg bg-[#C9433B]/20 border border-[#C9433B]/45 text-[#FF9B93] font-semibold text-[11px] hover:bg-[#C9433B]/30 transition-colors"
                  >
                    {t.game.goToVoting}
                  </button>
                )}
              </div>
            </div>
          </div>
        )
      )}

      {/* Mobile Tab Switcher */}
      <div className="px-4 pt-3 lg:hidden">
        <div className="grid grid-cols-3 gap-1 p-1 rounded-xl bg-[#0E1622] border border-[#56B8C9]/20">
          <button
            id="tab-mobile-card"
            type="button"
            onClick={() => setMobileTab('card')}
            className={`py-2 px-1.5 rounded-lg text-[11px] font-semibold flex items-center justify-center gap-1 whitespace-nowrap transition-colors ${
              mobileTab === 'card'
                ? 'bg-[#56B8C9] text-[#071018]'
                : 'text-[#93A6B8] hover:text-[#EDF2F4]'
            }`}
          >
            <CreditCard className="w-3.5 h-3.5 shrink-0" />
            {t.game.tabCard}
          </button>
          <button
            id="tab-mobile-locations"
            type="button"
            onClick={() => setMobileTab('locations')}
            className={`py-2 px-1.5 rounded-lg text-[11px] font-semibold flex items-center justify-center gap-1 whitespace-nowrap transition-colors ${
              mobileTab === 'locations'
                ? 'bg-[#56B8C9] text-[#071018]'
                : 'text-[#93A6B8] hover:text-[#EDF2F4]'
            }`}
          >
            <MapPin className="w-3.5 h-3.5 shrink-0" />
            {t.game.tabLocations(roomState.enabledLocationIds.length)}
          </button>
          <button
            id="tab-mobile-vote"
            type="button"
            onClick={() => setMobileTab('vote')}
            className={`py-2 px-1.5 rounded-lg text-[11px] font-semibold flex items-center justify-center gap-1 whitespace-nowrap transition-colors ${
              mobileTab === 'vote'
                ? isVotingPhase
                  ? 'bg-[#D8A856] text-[#080D14]'
                  : 'bg-[#56B8C9] text-[#071018]'
                : isVotingPhase
                  ? 'text-[#F6CE82] hover:text-white'
                  : 'text-[#93A6B8] hover:text-[#EDF2F4]'
            }`}
          >
            <Vote className="w-3.5 h-3.5 shrink-0" />
            {t.game.tabVote(totalVotes)}
          </button>
        </div>
      </div>

      {/* Main Content Area */}
      <main className="flex-1 px-4 py-5 grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left Column: Secret 2:3 Card + Voting Panel */}
        <div className="lg:col-span-5 space-y-6">
          <section className={mobileTab === 'card' ? 'block' : 'hidden lg:block'}>
            {isMeEliminated && (
              <div className="mb-3 rounded-xl bg-[#142030] border border-[#D8A856]/35 px-4 py-3 text-center">
                <p className="font-mono-code text-[11px] uppercase tracking-wider text-[#F6CE82] font-bold">
                  {t.game.youEliminatedTitle}
                </p>
                <p className="text-xs text-[#93A6B8] mt-1">{t.game.youEliminatedDesc}</p>
              </div>
            )}

            {myAssignment ? (
              <SecretCard
                assignment={myAssignment}
                customArtUrls={customArtUrls}
                onSpyGuessClick={() => setMobileTab('locations')}
              />
            ) : (
              <div className="deco-panel rounded-2xl p-6 text-center">
                <p className="font-display text-lg font-semibold text-[#EDF2F4]">
                  {t.game.spectatorTitle}
                </p>
                <p className="text-xs text-[#93A6B8] mt-1.5">{t.game.spectatorDesc}</p>
              </div>
            )}
          </section>

          {/* Voting / Accusation Section */}
          <section
            className={`deco-panel rounded-2xl p-4 sm:p-5 ${
              isVotingPhase ? 'ring-1 ring-[#D8A856]/55' : ''
            } ${mobileTab === 'vote' ? 'block' : 'hidden lg:block'}`}
          >
            {outcome ? (
              /* Vote Result Banner (Game Continues!) */
              <div className="space-y-4">
                <div
                  className={`rounded-xl p-4 border ${
                    outcome.type === 'eliminated_civilian'
                      ? 'bg-[#C9433B]/15 border-[#C9433B]/45'
                      : 'bg-[#56B8C9]/12 border-[#56B8C9]/40'
                  }`}
                >
                  <p className="font-mono-code text-[11px] font-bold uppercase tracking-[0.18em] text-[#F6CE82]">
                    {t.game.voteResultEyebrow(roomState.votingRoundNumber ?? 1)}
                  </p>
                  <h2 className="font-display text-xl font-bold text-white mt-1">
                    {outcome.type === 'eliminated_civilian'
                      ? t.game.eliminatedWasCivilianTitle(outcome.eliminatedPlayerName ?? '')
                      : t.game.nobodyEliminatedTitle}
                  </h2>
                  <p className="text-xs sm:text-sm text-[#EDF2F4]/90 mt-1.5 leading-relaxed">
                    {formatLocalizedVoteSummary(outcome, lang)}
                  </p>
                </div>

                {/* Tally Breakdown */}
                <div className="space-y-1.5">
                  <p className="font-mono-code text-[10px] uppercase tracking-[0.18em] text-[#93A6B8]">
                    {t.game.voteCountLabel(outcome.totalVotes)}
                  </p>
                  <div className="flex items-center justify-between px-3 py-2 rounded-lg bg-[#080D14] border border-[#56B8C9]/18 text-xs">
                    <span className="inline-flex items-center gap-2 text-[#D5E3EC] font-medium">
                      <Ban className="w-3.5 h-3.5 text-[#7BD3E2]" />
                      {t.game.voteNobody}
                    </span>
                    <span className="font-mono-code font-semibold text-[#7BD3E2]">
                      {t.game.votesUnit(outcome.nobodyVotes)}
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
                          className={`flex items-center justify-between px-3 py-2 rounded-lg border text-xs ${
                            wasOut
                              ? 'bg-[#C9433B]/15 border-[#C9433B]/45 text-white'
                              : 'bg-[#080D14] border-[#56B8C9]/14 text-[#EDF2F4]'
                          }`}
                        >
                          <span className="font-medium truncate">
                            {p.name} {wasOut ? t.game.outCivilianTag : ''}
                          </span>
                          <span className="font-mono-code font-semibold text-[#FF9B93]">
                            {t.game.votesUnit(c)}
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

                {isHost ? (
                  <button
                    id="btn-continue-after-vote"
                    type="button"
                    onClick={onContinueAfterVote}
                    className="w-full py-3.5 px-4 rounded-xl bg-gradient-to-r from-[#3899AB] to-[#56B8C9] text-[#071018] font-bold text-sm inline-flex items-center justify-center gap-2 hover:brightness-110 transition-all"
                  >
                    <span>
                      {t.game.continueGameBtn(
                        (roomState.votingRoundNumber ?? 1) + 1,
                        formatTimer(roomState.durationSeconds)
                      )}
                    </span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                ) : (
                  <p className="text-xs text-center text-[#93A6B8] py-1">
                    {t.game.waitingHostContinue}
                  </p>
                )}
              </div>
            ) : (
              /* Active Voting Ballot */
              <>
                <div className="flex items-center justify-between gap-2 mb-2">
                  <div>
                    <h2 className="font-display text-lg font-semibold text-[#EDF2F4]">
                      {isVotingPhase
                        ? t.game.votingRoundTitle
                        : t.game.accuseInfiltratorTitle}
                    </h2>
                    <p className="text-xs text-[#93A6B8]">
                      {t.game.votesRegistered(totalVotes, activePlayers.length)}
                    </p>
                  </div>
                </div>

                <p className="text-[11px] text-[#93A6B8] bg-[#080D14]/85 border border-[#56B8C9]/14 rounded-lg px-3 py-2 mb-3 leading-relaxed">
                  {t.game.votingRuleBannerBefore}
                  <strong className="text-white">{t.game.votingRuleBannerMostVoted}</strong>
                  {t.game.votingRuleBannerMid}
                  <strong className="text-[#7BD3E2]">{t.game.votingRuleBannerNobody}</strong>
                  {t.game.votingRuleBannerAfter}
                </p>

                {isMeEliminated && (
                  <p className="text-xs text-[#F6CE82] bg-[#D8A856]/10 border border-[#D8A856]/25 rounded-lg px-3 py-2 mb-3">
                    {t.game.eliminatedCantVote}
                  </p>
                )}

                <div className="space-y-2">
                  {/* Vote for Nobody Button */}
                  <button
                    id="btn-vote-nobody"
                    type="button"
                    disabled={isMeEliminated}
                    onClick={() => onCastVote(VOTE_NOBODY_ID)}
                    className={`w-full flex items-center justify-between gap-3 px-3.5 py-2.5 rounded-xl border text-left transition-colors ${
                      myVote === VOTE_NOBODY_ID
                        ? 'bg-[#56B8C9]/20 border-[#56B8C9] text-white'
                        : isMeEliminated
                          ? 'bg-[#080D14]/45 border-[#56B8C9]/10 text-[#93A6B8]/45 cursor-default'
                          : 'bg-[#0E1926] border-[#56B8C9]/30 text-[#EDF2F4] hover:border-[#56B8C9]'
                    }`}
                  >
                    <div className="flex items-center gap-2.5 min-w-0">
                      <span
                        className={`w-5 h-5 rounded-full flex items-center justify-center border shrink-0 ${
                          myVote === VOTE_NOBODY_ID
                            ? 'bg-[#56B8C9] border-[#56B8C9] text-[#071018]'
                            : 'border-[#56B8C9]/45 text-[#7BD3E2]'
                        }`}
                      >
                        {myVote === VOTE_NOBODY_ID ? (
                          <Check className="w-3 h-3" />
                        ) : (
                          <Ban className="w-3 h-3" />
                        )}
                      </span>
                      <div className="min-w-0">
                        <span className="text-sm font-semibold block">
                          {t.game.voteNobody}
                        </span>
                        <span className="text-[11px] text-[#93A6B8] block">
                          {t.game.voteNobodySub}
                        </span>
                      </div>
                    </div>

                    {nobodyVotes > 0 && (
                      <span className="font-mono-code text-xs font-semibold text-[#7BD3E2] bg-[#56B8C9]/18 px-2 py-0.5 rounded shrink-0">
                        {t.game.votesUnit(nobodyVotes)}
                      </span>
                    )}
                  </button>

                  {/* Active Players */}
                  {activePlayers.map((p) => {
                    const count = voteCounts[p.id] ?? 0;
                    const isSelected = myVote === p.id;
                    const isSelf = p.id === currentPlayerId;
                    const isDisabled = isSelf || isMeEliminated;

                    return (
                      <button
                        key={p.id}
                        type="button"
                        disabled={isDisabled}
                        onClick={() => onCastVote(p.id)}
                        className={`w-full flex items-center justify-between gap-3 px-3.5 py-2.5 rounded-xl border text-left transition-colors ${
                          isSelected
                            ? 'bg-[#C9433B]/20 border-[#C9433B]/65 text-[#EDF2F4]'
                            : isDisabled
                              ? 'bg-[#080D14]/45 border-[#56B8C9]/8 text-[#93A6B8]/45 cursor-default'
                              : 'bg-[#080D14]/85 border-[#56B8C9]/14 text-[#EDF2F4] hover:border-[#56B8C9]/45'
                        }`}
                      >
                        <div className="flex items-center gap-2.5 min-w-0">
                          <span
                            className={`w-5 h-5 rounded-full flex items-center justify-center border shrink-0 ${
                              isSelected
                                ? 'bg-[#C9433B] border-[#C9433B] text-[#EDF2F4]'
                                : 'border-[#56B8C9]/30'
                            }`}
                          >
                            {isSelected && <Check className="w-3 h-3" />}
                          </span>
                          <span className="text-sm font-medium truncate">
                            {p.name}
                            {isSelf ? ` (${t.lobby.you})` : ''}
                          </span>
                        </div>

                        {count > 0 && (
                          <span className="font-mono-code text-xs font-semibold text-[#EB7B73] bg-[#C9433B]/15 px-2 py-0.5 rounded shrink-0">
                            {t.game.votesUnit(count)}
                          </span>
                        )}
                      </button>
                    );
                  })}

                  {/* Previously Eliminated Civilians */}
                  {eliminatedPlayers.map((p) => (
                    <div
                      key={p.id}
                      className="w-full flex items-center justify-between gap-3 px-3.5 py-2 rounded-xl border bg-[#080D14]/35 border-[#56B8C9]/8 text-[#93A6B8]/55"
                    >
                      <div className="flex items-center gap-2 min-w-0">
                        <UserX className="w-4 h-4 shrink-0" />
                        <span className="text-xs line-through truncate">{p.name}</span>
                      </div>
                      <span className="font-mono-code text-[10px] uppercase tracking-wider shrink-0">
                        {t.game.eliminatedCivilianBadge}
                      </span>
                    </div>
                  ))}
                </div>

                {isHost && (
                  <div className="mt-4 pt-4 border-t border-[#56B8C9]/14 flex flex-col sm:flex-row gap-2">
                    <button
                      id="btn-finalize-votes"
                      type="button"
                      onClick={onFinalizeVotes}
                      className="flex-1 py-2.5 px-4 rounded-xl bg-[#C9433B] text-[#EDF2F4] font-semibold text-xs hover:bg-[#D85048] transition-colors"
                    >
                      {t.game.tallyVotesBtn}
                    </button>
                    <button
                      type="button"
                      onClick={onReturnToLobby}
                      className="py-2.5 px-4 rounded-xl bg-[#142030] text-[#93A6B8] hover:text-[#EDF2F4] font-medium text-xs"
                    >
                      {t.game.lobbyBtn}
                    </button>
                  </div>
                )}
              </>
            )}
          </section>
        </div>

        {/* Right Column: Quick Reference List of Locations */}
        <section
          className={`lg:col-span-7 deco-panel rounded-2xl p-4 sm:p-5 ${
            mobileTab === 'locations' ? 'block' : 'hidden lg:block'
          }`}
        >
          <LocationsPanel
            enabledLocationIds={roomState.enabledLocationIds}
            customArtUrls={customArtUrls}
            isSpy={Boolean(myAssignment?.isSpy)}
            canSpyGuess={
              roomState.phase === 'playing' ||
              roomState.phase === 'paused' ||
              roomState.phase === 'voting'
            }
            onSpyGuessLocation={onSpyGuessLocation}
          />
        </section>
      </main>
    </div>
  );
};
