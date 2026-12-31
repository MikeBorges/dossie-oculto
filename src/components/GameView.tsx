import React, { useEffect, useState } from 'react';
import {
  Pause,
  Play,
  LogOut,
  Image as ImageIcon,
  Vote,
  MapPin,
  CreditCard,
  ShieldAlert,
  Trophy,
  RotateCcw,
  Users,
  MessageSquare,
  Check,
} from 'lucide-react';
import { LOCATION_BY_ID, SPY_CARD_ID } from '../data/locations';
import { formatTimer, getRemainingSeconds } from '../lib/gameEngine';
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
  onCastVote: (targetPlayerId: string) => void;
  onSpyGuessLocation: (locationId: string) => void;
  onFinalizeVotes: () => void;
  onNewRound: () => void;
  onReturnToLobby: () => void;
  onLeaveRoom: () => void;
  onOpenArtStudio: () => void;
}

type MobileTab = 'card' | 'locations' | 'vote';

export const GameView: React.FC<GameViewProps> = ({
  roomState,
  players,
  currentPlayerId,
  customArtUrls,
  onTogglePause,
  onCastVote,
  onSpyGuessLocation,
  onFinalizeVotes,
  onNewRound,
  onReturnToLobby,
  onLeaveRoom,
  onOpenArtStudio,
}) => {
  const [mobileTab, setMobileTab] = useState<MobileTab>('card');
  const [remainingSeconds, setRemainingSeconds] = useState(() =>
    getRemainingSeconds(roomState)
  );

  useEffect(() => {
    setRemainingSeconds(getRemainingSeconds(roomState));
    if (roomState.phase !== 'playing') return;

    const timer = window.setInterval(() => {
      setRemainingSeconds(getRemainingSeconds(roomState));
    }, 500);

    return () => window.clearInterval(timer);
  }, [roomState]);

  const isHost = roomState.hostId === currentPlayerId;
  const myAssignment = roomState.assignments[currentPlayerId];
  const firstPlayer = players.find((p) => p.id === roomState.firstPlayerId);
  const progressPct = Math.max(
    0,
    Math.min(100, (remainingSeconds / Math.max(1, roomState.durationSeconds)) * 100)
  );
  const isUrgent = remainingSeconds <= 60 && roomState.phase === 'playing';

  const voteCounts: Record<string, number> = {};
  for (const targetId of Object.values(roomState.votes)) {
    voteCounts[targetId] = (voteCounts[targetId] ?? 0) + 1;
  }
  const totalVotes = Object.keys(roomState.votes).length;
  const myVote = roomState.votes[currentPlayerId];

  if (roomState.phase === 'ended' && roomState.result) {
    const secretLoc = roomState.locationId ? LOCATION_BY_ID[roomState.locationId] : null;
    const spyPlayer = players.find((p) => p.id === roomState.spyId);
    const spyWon = roomState.result.winner === 'spy';

    return (
      <main className="min-h-[100dvh] flex flex-col px-4 py-5 sm:py-8 max-w-4xl mx-auto">
        <header className="flex items-center justify-between mb-6">
          <span className="font-mono-code text-xs uppercase tracking-[0.22em] text-[#7BD3E2]">
            Sala {roomState.code} · Rodada #{roomState.roundNumber}
          </span>
          <button
            type="button"
            onClick={onLeaveRoom}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[#0E1622] border border-[#56B8C9]/18 text-xs text-[#93A6B8] hover:text-[#EDF2F4]"
          >
            <LogOut className="w-3.5 h-3.5" />
            Sair
          </button>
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
                Dossiê Encerrado
              </p>
              <h1 className="font-display text-2xl sm:text-3xl font-bold text-[#EDF2F4] mt-0.5">
                {spyWon ? 'Vitória do Espião!' : 'Vitória dos Civis!'}
              </h1>
              <p className="text-sm text-[#EDF2F4]/85 mt-1.5 leading-relaxed">
                {roomState.result.reason}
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
                  Local Secreto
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
                    O Espião era
                  </span>
                  <span className="font-display text-base font-bold text-white block truncate mt-0.5">
                    {spyPlayer?.name ?? 'Desconhecido'}
                  </span>
                </div>
              </div>
              <p className="font-mono-code text-[10px] uppercase tracking-wider text-[#EB7B73] mt-2 text-center">
                Identidade Revelada
              </p>
            </div>
          </div>

          <div className="md:col-span-7 deco-panel rounded-2xl p-5">
            <h2 className="font-display text-lg font-semibold text-[#EDF2F4] mb-3">
              Papéis da Rodada
            </h2>
            <ul className="space-y-2">
              {players.map((p) => {
                const asgn = roomState.assignments[p.id];
                const isSpyRow = asgn?.isSpy;
                return (
                  <li
                    key={p.id}
                    className={`flex flex-col sm:flex-row sm:items-center sm:justify-between gap-0.5 sm:gap-3 px-3.5 py-2.5 rounded-xl border ${
                      isSpyRow
                        ? 'bg-[#C9433B]/15 border-[#C9433B]/40'
                        : 'bg-[#080D14]/85 border-[#56B8C9]/14'
                    }`}
                  >
                    <span className="text-sm font-semibold text-[#EDF2F4]">
                      {p.name}
                    </span>
                    <span
                      className={`text-xs font-medium ${
                        isSpyRow ? 'text-[#EB7B73] font-semibold' : 'text-[#93A6B8]'
                      }`}
                    >
                      {asgn?.role ?? 'Espectador'}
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
                Sortear Nova Rodada
              </button>
              <button
                id="btn-back-lobby"
                type="button"
                onClick={onReturnToLobby}
                className="w-full sm:w-auto px-6 py-3.5 rounded-xl bg-[#142030] border border-[#56B8C9]/22 text-[#EDF2F4] font-semibold text-sm inline-flex items-center justify-center gap-2 hover:border-[#56B8C9]/55"
              >
                <Users className="w-4 h-4" />
                Voltar ao Lobby
              </button>
            </>
          ) : (
            <p className="text-xs text-[#93A6B8]">
              Aguardando o anfitrião iniciar a próxima rodada...
            </p>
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
          <div className="flex items-center gap-2.5 min-w-0">
            <span className="font-mono-code text-xs font-semibold text-[#7BD3E2] bg-[#0E1622] border border-[#56B8C9]/24 px-2.5 py-1 rounded-lg">
              {roomState.code}
            </span>
            <span className="hidden sm:inline font-mono-code text-[11px] text-[#93A6B8]">
              Rodada #{roomState.roundNumber}
            </span>
          </div>

          {/* Synchronized Countdown Timer */}
          <div className="flex items-center gap-2">
            <div
              id="game-timer-display"
              className={`font-mono-code text-xl sm:text-2xl font-bold tabular-nums tracking-wider px-3.5 py-1 rounded-xl border ${
                roomState.phase === 'paused'
                  ? 'bg-[#142030] border-[#D8A856]/45 text-[#D8A856]'
                  : isUrgent
                    ? 'bg-[#C9433B]/20 border-[#C9433B]/55 text-[#EB7B73]'
                    : 'bg-[#0E1622] border-[#56B8C9]/26 text-[#EDF2F4]'
              }`}
            >
              {formatTimer(remainingSeconds)}
            </div>

            {isHost && (
              <button
                id="btn-pause-timer"
                type="button"
                onClick={onTogglePause}
                aria-label={roomState.phase === 'paused' ? 'Retomar timer' : 'Pausar timer'}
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
            <button
              type="button"
              onClick={onOpenArtStudio}
              aria-label="Abrir galeria de cartas 2:3"
              className="p-2 rounded-xl bg-[#0E1622] border border-[#56B8C9]/18 text-[#56B8C9] hover:border-[#56B8C9]/50"
            >
              <ImageIcon className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={onLeaveRoom}
              aria-label="Sair da sala"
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
              isUrgent ? 'bg-[#C9433B]' : 'bg-gradient-to-r from-[#56B8C9] to-[#D8A856]'
            }`}
            style={{ width: `${progressPct}%` }}
          />
        </div>
      </header>

      {/* First Questioner Info Strip */}
      {firstPlayer && (
        <div className="px-4 pt-3">
          <div className="rounded-xl bg-[#0E1622]/90 border border-[#56B8C9]/18 px-3.5 py-2 flex items-center justify-between gap-2 text-xs">
            <span className="inline-flex items-center gap-2 text-[#93A6B8]">
              <MessageSquare className="w-3.5 h-3.5 text-[#D8A856] shrink-0" />
              <span>
                Começa perguntando:{' '}
                <strong className="text-[#EDF2F4]">{firstPlayer.name}</strong>
              </span>
            </span>
            {roomState.phase === 'paused' && (
              <span className="font-mono-code text-[10px] uppercase tracking-wider text-[#D8A856]">
                Pausado
              </span>
            )}
          </div>
        </div>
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
            Carta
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
            Locais ({roomState.enabledLocationIds.length})
          </button>
          <button
            id="tab-mobile-vote"
            type="button"
            onClick={() => setMobileTab('vote')}
            className={`py-2 px-1.5 rounded-lg text-[11px] font-semibold flex items-center justify-center gap-1 whitespace-nowrap transition-colors ${
              mobileTab === 'vote'
                ? 'bg-[#56B8C9] text-[#071018]'
                : 'text-[#93A6B8] hover:text-[#EDF2F4]'
            }`}
          >
            <Vote className="w-3.5 h-3.5 shrink-0" />
            Votar{totalVotes > 0 ? ` (${totalVotes})` : ''}
          </button>
        </div>
      </div>

      {/* Main Content Area */}
      <main className="flex-1 px-4 py-5 grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left Column: Secret 2:3 Card + Voting Panel */}
        <div className="lg:col-span-5 space-y-6">
          <section className={mobileTab === 'card' ? 'block' : 'hidden lg:block'}>
            {myAssignment ? (
              <SecretCard
                assignment={myAssignment}
                customArtUrls={customArtUrls}
                onSpyGuessClick={() => setMobileTab('locations')}
              />
            ) : (
              <div className="deco-panel rounded-2xl p-6 text-center">
                <p className="font-display text-lg font-semibold text-[#EDF2F4]">
                  Você entrou como espectador
                </p>
                <p className="text-xs text-[#93A6B8] mt-1.5">
                  A partida já estava em andamento. Você receberá sua carta na próxima rodada!
                </p>
              </div>
            )}
          </section>

          {/* Voting / Accusation Section */}
          <section
            className={`deco-panel rounded-2xl p-4 sm:p-5 ${
              mobileTab === 'vote' ? 'block' : 'hidden lg:block'
            }`}
          >
            <div className="flex items-center justify-between gap-2 mb-3">
              <div>
                <h2 className="font-display text-lg font-semibold text-[#EDF2F4]">
                  Acusar Espião
                </h2>
                <p className="text-xs text-[#93A6B8]">
                  Vote em quem você suspeita. {totalVotes} voto{totalVotes === 1 ? '' : 's'} registrado{totalVotes === 1 ? '' : 's'}.
                </p>
              </div>
            </div>

            <div className="space-y-2">
              {players.map((p) => {
                const count = voteCounts[p.id] ?? 0;
                const isSelected = myVote === p.id;
                const isSelf = p.id === currentPlayerId;

                return (
                  <button
                    key={p.id}
                    type="button"
                    disabled={isSelf}
                    onClick={() => onCastVote(p.id)}
                    className={`w-full flex items-center justify-between gap-3 px-3.5 py-2.5 rounded-xl border text-left transition-colors ${
                      isSelected
                        ? 'bg-[#C9433B]/20 border-[#C9433B]/60 text-[#EDF2F4]'
                        : isSelf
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
                        {isSelf ? ' (você)' : ''}
                      </span>
                    </div>

                    {count > 0 && (
                      <span className="font-mono-code text-xs font-semibold text-[#EB7B73] bg-[#C9433B]/15 px-2 py-0.5 rounded shrink-0">
                        {count} {count === 1 ? 'voto' : 'votos'}
                      </span>
                    )}
                  </button>
                );
              })}
            </div>

            {isHost && (
              <div className="mt-4 pt-4 border-t border-[#56B8C9]/14 flex flex-col sm:flex-row gap-2">
                <button
                  id="btn-finalize-votes"
                  type="button"
                  onClick={onFinalizeVotes}
                  className="flex-1 py-2.5 px-4 rounded-xl bg-[#C9433B] text-[#EDF2F4] font-semibold text-xs hover:bg-[#D85048] transition-colors"
                >
                  Apurar Votos & Revelar
                </button>
                <button
                  type="button"
                  onClick={onReturnToLobby}
                  className="py-2.5 px-4 rounded-xl bg-[#142030] text-[#93A6B8] hover:text-[#EDF2F4] font-medium text-xs"
                >
                  Lobby
                </button>
              </div>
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
            canSpyGuess={roomState.phase === 'playing' || roomState.phase === 'paused'}
            onSpyGuessLocation={onSpyGuessLocation}
          />
        </section>
      </main>
    </div>
  );
};
