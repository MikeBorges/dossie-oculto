import React, { useState } from 'react';
import {
  Copy,
  Check,
  Crown,
  Users,
  Clock,
  Play,
  LogOut,
  Image as ImageIcon,
  Bot,
  Trash2,
  Database,
  ChevronDown,
  ChevronUp,
  Share2,
} from 'lucide-react';
import {
  ALL_LOCATION_IDS,
  EXPANSAO_LOCATION_IDS,
  LOCATIONS,
  PRINCIPAL_LOCATION_IDS,
} from '../data/locations';
import type { RoomConnectionStatus } from '../lib/realtimeRoom';
import type { Player, RoomState, TransportMode } from '../types/game';

interface LobbyViewProps {
  roomState: RoomState;
  players: Player[];
  currentPlayerId: string;
  connectionStatus: RoomConnectionStatus;
  connectionDetail?: string;
  transportMode: TransportMode;
  customArtCount: number;
  onStartGame: () => void;
  onChangeDuration: (seconds: number) => void;
  onToggleLocation: (locationId: string) => void;
  onSelectLocations: (locationIds: string[]) => void;
  onAddBot: () => void;
  onRemoveBot: (botId: string) => void;
  onLeaveRoom: () => void;
  onOpenArtStudio: () => void;
  onOpenSupabaseConfig: () => void;
}

const DURATION_OPTIONS = [
  { label: '5 min', seconds: 300 },
  { label: '6 min', seconds: 360 },
  { label: '7 min', seconds: 420 },
  { label: '8 min', seconds: 480 },
];

export const LobbyView: React.FC<LobbyViewProps> = ({
  roomState,
  players,
  currentPlayerId,
  connectionStatus,
  connectionDetail,
  transportMode,
  customArtCount,
  onStartGame,
  onChangeDuration,
  onToggleLocation,
  onSelectLocations,
  onAddBot,
  onRemoveBot,
  onLeaveRoom,
  onOpenArtStudio,
  onOpenSupabaseConfig,
}) => {
  const [copiedType, setCopiedType] = useState<'code' | 'link' | null>(null);
  const [showLocationsConfig, setShowLocationsConfig] = useState(false);

  const isHost = roomState.hostId === currentPlayerId;
  const canStart = players.length >= 3 && roomState.enabledLocationIds.length >= 1;
  const enabledSet = new Set(roomState.enabledLocationIds);

  const copyText = async (text: string, type: 'code' | 'link') => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedType(type);
      setTimeout(() => setCopiedType(null), 2000);
    } catch {
      // Ignore clipboard error
    }
  };

  const shareUrl = `${window.location.origin}${window.location.pathname}?sala=${roomState.code}`;

  const handleInviteShare = async () => {
    const shareText = `Bora jogar Dossiê Oculto (Spyfall)! Entre na minha sala ${roomState.code}:`;
    if (typeof navigator.share === 'function') {
      try {
        await navigator.share({
          title: `Dossiê Oculto · Sala ${roomState.code}`,
          text: shareText,
          url: shareUrl,
        });
        return;
      } catch {
        // User dismissed native share sheet; fall back cleanly
      }
    }
    const waUrl = `https://wa.me/?text=${encodeURIComponent(`${shareText} ${shareUrl}`)}`;
    window.open(waUrl, '_blank', 'noopener,noreferrer');
  };

  return (
    <main className="min-h-[100dvh] flex flex-col px-4 py-5 sm:py-8 max-w-3xl mx-auto">
      {/* Top Bar */}
      <header className="flex items-center justify-between gap-2 mb-5">
        <button
          id="btn-leave-lobby"
          type="button"
          onClick={onLeaveRoom}
          className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-[#0E1622] border border-[#56B8C9]/18 text-xs font-medium text-[#93A6B8] hover:text-[#EDF2F4]"
        >
          <LogOut className="w-3.5 h-3.5" />
          Sair
        </button>

        <div className="flex items-center gap-2">
          <button
            id="btn-lobby-art-studio"
            type="button"
            onClick={onOpenArtStudio}
            className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-[#0E1622] border border-[#56B8C9]/22 text-xs font-medium text-[#EDF2F4] hover:border-[#56B8C9]/55"
          >
            <ImageIcon className="w-3.5 h-3.5 text-[#56B8C9]" />
            <span>Cartas 2:3</span>
            {customArtCount > 0 && (
              <span className="font-mono-code text-[10px] bg-[#D8A856]/20 text-[#D8A856] px-1.5 py-0.5 rounded">
                {customArtCount}
              </span>
            )}
          </button>

          <button
            type="button"
            onClick={onOpenSupabaseConfig}
            className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-[#0E1622] border border-[#56B8C9]/20 text-xs text-[#93A6B8] hover:text-[#EDF2F4]"
            title="Configurar conexão Supabase Realtime"
          >
            <span
              className={`w-2 h-2 rounded-full ${
                connectionStatus === 'error'
                  ? 'bg-[#C9433B]'
                  : transportMode === 'supabase'
                    ? 'bg-[#4B9B78]'
                    : 'bg-[#D8A856]'
              }`}
            />
            <Database className="w-3.5 h-3.5 hidden sm:inline" />
            <span className="text-[11px]">
              {transportMode === 'supabase' ? 'Supabase' : 'Local'}
            </span>
          </button>
        </div>
      </header>

      {/* Room Code Banner */}
      <section className="deco-panel deco-corners rounded-2xl p-5 sm:p-6 mb-5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <p className="font-mono-code text-[10px] uppercase tracking-[0.26em] text-[#7BD3E2]">
              Código da Sala Online
            </p>
            <div className="flex items-center gap-3 mt-1">
              <h1
                id="lobby-room-code"
                className="font-mono-code text-3xl sm:text-4xl font-bold tracking-[0.24em] text-[#EDF2F4]"
              >
                {roomState.code}
              </h1>
            </div>
            <p className="text-xs text-[#93A6B8] mt-1.5">
              {transportMode === 'supabase'
                ? 'Envie o convite ou o código para seus amigos entrarem pelo celular.'
                : 'Modo local ativo: abra outra aba neste navegador com este código ou conecte o Supabase.'}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2 shrink-0">
            <button
              id="btn-invite-friends"
              type="button"
              onClick={() => void handleInviteShare()}
              className="flex-1 sm:flex-none inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-xl bg-gradient-to-r from-[#3899AB] to-[#56B8C9] text-xs font-bold text-[#071018] hover:brightness-110"
            >
              <Share2 className="w-3.5 h-3.5" />
              Convidar Amigos
            </button>
            <button
              id="btn-copy-link"
              type="button"
              onClick={() => void copyText(shareUrl, 'link')}
              className="flex-1 sm:flex-none inline-flex items-center justify-center gap-1.5 px-3.5 py-2.5 rounded-xl bg-[#D8A856]/16 border border-[#D8A856]/40 text-xs font-semibold text-[#EDF2F4] hover:bg-[#D8A856]/25"
            >
              {copiedType === 'link' ? (
                <Check className="w-3.5 h-3.5 text-[#4B9B78]" />
              ) : (
                <Copy className="w-3.5 h-3.5 text-[#D8A856]" />
              )}
              {copiedType === 'link' ? 'Link copiado' : 'Copiar Link'}
            </button>
            <button
              id="btn-copy-code"
              type="button"
              onClick={() => void copyText(roomState.code, 'code')}
              className="inline-flex items-center justify-center gap-1.5 px-3 py-2.5 rounded-xl bg-[#142030] border border-[#56B8C9]/24 text-xs font-semibold text-[#EDF2F4] hover:border-[#56B8C9]/55"
            >
              {copiedType === 'code' ? (
                <Check className="w-3.5 h-3.5 text-[#4B9B78]" />
              ) : (
                <Copy className="w-3.5 h-3.5 text-[#56B8C9]" />
              )}
              {copiedType === 'code' ? 'Copiado' : 'Código'}
            </button>
          </div>
        </div>

        {connectionStatus === 'error' && connectionDetail && (
          <p className="mt-3 text-xs text-[#EB7B73] bg-[#C9433B]/15 px-3 py-2 rounded-lg">
            {connectionDetail}
          </p>
        )}
      </section>

      {/* Main Lobby Grid */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-5 flex-1">
        {/* Players Roster */}
        <section className="md:col-span-7 deco-panel rounded-2xl p-5 flex flex-col">
          <div className="flex items-center justify-between gap-2 mb-4">
            <div className="flex items-center gap-2">
              <Users className="w-4 h-4 text-[#56B8C9]" />
              <h2 className="font-display text-lg font-semibold text-[#EDF2F4]">
                Agentes na Sala
              </h2>
            </div>
            <span className="font-mono-code text-xs text-[#7BD3E2] bg-[#080D14] px-2.5 py-1 rounded-lg border border-[#56B8C9]/18">
              {players.length} / 10
            </span>
          </div>

          <ul className="space-y-2 flex-1">
            {players.map((p) => {
              const isMe = p.id === currentPlayerId;
              const isPlayerHost = p.id === roomState.hostId;
              const initials = p.name
                .split(' ')
                .map((w) => w[0])
                .join('')
                .slice(0, 2)
                .toUpperCase();

              return (
                <li
                  key={p.id}
                  className="flex items-center justify-between gap-3 rounded-xl bg-[#080D14]/85 border border-[#56B8C9]/14 px-3.5 py-2.5"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <span
                      style={{ backgroundColor: p.avatarColor }}
                      className="w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold text-[#080D14] shrink-0"
                    >
                      {p.isBot ? <Bot className="w-4 h-4" /> : initials}
                    </span>
                    <div className="min-w-0">
                      <p className="text-sm font-semibold text-[#EDF2F4] truncate">
                        {p.name}
                        {isMe && (
                          <span className="ml-1.5 text-[11px] font-normal text-[#93A6B8]">
                            (você)
                          </span>
                        )}
                      </p>
                      <p className="text-[11px] text-[#93A6B8]/80">
                        {isPlayerHost
                          ? 'Anfitrião da sala'
                          : p.isBot
                            ? 'Agente simulado (teste)'
                            : 'Conectado'}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-2 shrink-0">
                    {isPlayerHost && (
                      <span className="inline-flex items-center gap-1 font-mono-code text-[10px] uppercase tracking-wider text-[#D8A856] bg-[#D8A856]/15 border border-[#D8A856]/25 px-2 py-1 rounded">
                        <Crown className="w-3 h-3" />
                        Host
                      </span>
                    )}
                    {isHost && p.isBot && (
                      <button
                        type="button"
                        onClick={() => onRemoveBot(p.id)}
                        aria-label={`Remover ${p.name}`}
                        className="p-1.5 rounded-lg text-[#93A6B8]/70 hover:text-[#EB7B73] hover:bg-[#142030]"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    )}
                  </div>
                </li>
              );
            })}
          </ul>

          {isHost && players.length < 10 && (
            <button
              id="btn-add-bot"
              type="button"
              onClick={onAddBot}
              className="mt-4 w-full py-2.5 px-3 rounded-xl bg-[#142030] border border-[#56B8C9]/18 text-xs font-medium text-[#93A6B8] hover:text-[#EDF2F4] hover:border-[#56B8C9]/45 inline-flex items-center justify-center gap-1.5 transition-colors"
            >
              <Bot className="w-3.5 h-3.5 text-[#56B8C9]" />
              Adicionar agente de teste (para testar sozinho)
            </button>
          )}
        </section>

        {/* Match Settings & Start CTA */}
        <section className="md:col-span-5 flex flex-col gap-4">
          <div className="deco-panel rounded-2xl p-5 space-y-5">
            {/* Timer Duration */}
            <div>
              <div className="flex items-center gap-2 mb-2.5">
                <Clock className="w-4 h-4 text-[#56B8C9]" />
                <h2 className="font-display text-base font-semibold text-[#EDF2F4]">
                  Timer da Rodada
                </h2>
              </div>
              <div className="grid grid-cols-4 gap-1.5">
                {DURATION_OPTIONS.map((opt) => {
                  const selected = roomState.durationSeconds === opt.seconds;
                  return (
                    <button
                      key={opt.seconds}
                      type="button"
                      disabled={!isHost}
                      onClick={() => onChangeDuration(opt.seconds)}
                      className={`py-2 rounded-xl font-mono-code text-xs font-semibold transition-colors ${
                        selected
                          ? 'bg-[#56B8C9] text-[#071018]'
                          : 'bg-[#080D14] text-[#93A6B8] border border-[#56B8C9]/16 hover:text-[#EDF2F4]'
                      } ${!isHost ? 'opacity-75 cursor-default' : ''}`}
                    >
                      {opt.label}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Active Scenarios Picker */}
            <div className="pt-4 border-t border-[#56B8C9]/15">
              <button
                type="button"
                onClick={() => setShowLocationsConfig((v) => !v)}
                className="w-full flex items-center justify-between text-left"
              >
                <div>
                  <h3 className="font-display text-base font-semibold text-[#EDF2F4]">
                    Cenários da Partida
                  </h3>
                  <p className="text-xs text-[#93A6B8] mt-0.5">
                    {roomState.enabledLocationIds.length} de {LOCATIONS.length} locais ativos
                  </p>
                </div>
                {showLocationsConfig ? (
                  <ChevronUp className="w-4 h-4 text-[#93A6B8]" />
                ) : (
                  <ChevronDown className="w-4 h-4 text-[#93A6B8]" />
                )}
              </button>

              {showLocationsConfig && (
                <div className="mt-3 space-y-2.5">
                  {isHost && (
                    <div className="flex flex-wrap gap-1.5">
                      <button
                        type="button"
                        onClick={() => onSelectLocations(ALL_LOCATION_IDS)}
                        className="px-2.5 py-1 rounded-lg bg-[#142030] border border-[#56B8C9]/22 text-[11px] font-medium text-[#7BD3E2] hover:border-[#56B8C9]/55"
                      >
                        Todos (30)
                      </button>
                      <button
                        type="button"
                        onClick={() => onSelectLocations(PRINCIPAL_LOCATION_IDS)}
                        className="px-2.5 py-1 rounded-lg bg-[#142030] border border-[#56B8C9]/16 text-[11px] font-medium text-[#EDF2F4] hover:border-[#56B8C9]/45"
                      >
                        21 Principais
                      </button>
                      <button
                        type="button"
                        onClick={() => onSelectLocations(EXPANSAO_LOCATION_IDS)}
                        className="px-2.5 py-1 rounded-lg bg-[#142030] border border-[#D8A856]/22 text-[11px] font-medium text-[#D8A856] hover:border-[#D8A856]/55"
                      >
                        +9 Expansão
                      </button>
                    </div>
                  )}
                  <div className="max-h-52 overflow-y-auto space-y-1 pr-1">
                    {LOCATIONS.map((loc) => {
                      const active = enabledSet.has(loc.id);
                      return (
                        <button
                          key={loc.id}
                          type="button"
                          disabled={!isHost}
                          onClick={() => onToggleLocation(loc.id)}
                          className={`w-full flex items-center justify-between px-2.5 py-1.5 rounded-lg text-xs text-left transition-colors ${
                            active
                              ? 'bg-[#080D14] text-[#EDF2F4]'
                              : 'bg-[#080D14]/40 text-[#93A6B8]/40 line-through'
                          }`}
                        >
                          <span className="truncate">
                            <span className="font-mono-code text-[10px] text-[#56B8C9] mr-1.5">
                              {String(loc.number).padStart(2, '0')}
                            </span>
                            {loc.name}
                          </span>
                          <span
                            className={`w-2 h-2 rounded-full shrink-0 ${
                              active ? 'bg-[#4B9B78]' : 'bg-[#EDF2F4]/15'
                            }`}
                          />
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Start Game Action */}
          <div className="deco-panel rounded-2xl p-5">
            {isHost ? (
              <>
                <button
                  id="btn-start-game"
                  type="button"
                  disabled={!canStart}
                  onClick={onStartGame}
                  className={`w-full py-3.5 px-4 rounded-xl font-semibold text-sm flex items-center justify-center gap-2 transition-all ${
                    canStart
                      ? 'bg-gradient-to-r from-[#C89643] to-[#DFB262] text-[#080D14] shadow-[0_10px_28px_rgba(216,168,86,0.24)] hover:brightness-110 active:scale-[0.99]'
                      : 'bg-[#142030] text-[#93A6B8]/45 cursor-not-allowed'
                  }`}
                >
                  <Play className="w-4 h-4 fill-current" />
                  Sortear Papéis e Iniciar
                </button>
                {!canStart && (
                  <p className="text-[11px] text-[#93A6B8] text-center mt-2.5 leading-relaxed">
                    Mínimo de <strong className="text-[#EDF2F4]">3 jogadores</strong> para sortear o Espião. Convide amigos ou adicione agentes de teste ao lado.
                  </p>
                )}
              </>
            ) : (
              <div className="text-center py-2">
                <p className="font-display text-base font-semibold text-[#EDF2F4]">
                  Aguardando o anfitrião
                </p>
                <p className="text-xs text-[#93A6B8] mt-1">
                  Assim que o anfitrião iniciar, sua carta secreta 2:3 aparecerá aqui.
                </p>
              </div>
            )}
          </div>
        </section>
      </div>
    </main>
  );
};
