import React, { useMemo, useState } from 'react';
import {
  Copy,
  Check,
  Crown,
  Users,
  Clock,
  Play,
  LogOut,
  Bot,
  Trash2,
  ChevronDown,
  ChevronUp,
  Share2,
  MapPin,
  Eye,
  Sparkles,
  X,
  CheckSquare,
} from 'lucide-react';
import { PRINCIPAL_LOCATION_IDS, PRINCIPAL_LOCATIONS } from '../data/locations';
import { LanguageSwitcher, useLanguage } from '../i18n/LanguageContext';
import { getLocalizedLocation, type LocalizedLocation } from '../i18n/locationsI18n';
import type { RoomConnectionStatus } from '../lib/realtimeRoom';
import type { Player, RoomState, TransportMode } from '../types/game';
import { LocationPosterArt } from './LocationPosterArt';

interface LobbyViewProps {
  roomState: RoomState;
  players: Player[];
  currentPlayerId: string;
  customArtUrls: Record<string, string>;
  connectionStatus: RoomConnectionStatus;
  connectionDetail?: string;
  transportMode: TransportMode;
  onStartGame: () => void;
  onChangeDuration: (seconds: number) => void;
  onToggleLocation: (locationId: string) => void;
  onSelectLocations: (locationIds: string[]) => void;
  onAddBot: () => void;
  onRemoveBot: (botId: string) => void;
  onLeaveRoom: () => void;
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
  customArtUrls,
  connectionStatus,
  connectionDetail,
  transportMode,
  onStartGame,
  onChangeDuration,
  onToggleLocation,
  onSelectLocations,
  onAddBot,
  onRemoveBot,
  onLeaveRoom,
}) => {
  const { lang, t } = useLanguage();
  const [copiedType, setCopiedType] = useState<'code' | 'link' | null>(null);
  const [showMapsGrid, setShowMapsGrid] = useState(true);
  const [inspectedLocationId, setInspectedLocationId] = useState<string | null>(null);

  const isHost = roomState.hostId === currentPlayerId;
  const principalSet = useMemo(() => new Set(PRINCIPAL_LOCATION_IDS), []);
  const enabledPrincipalIds = useMemo(
    () => roomState.enabledLocationIds.filter((id) => principalSet.has(id)),
    [roomState.enabledLocationIds, principalSet]
  );
  const enabledSet = useMemo(() => new Set(enabledPrincipalIds), [enabledPrincipalIds]);
  const canStart = players.length >= 3 && enabledPrincipalIds.length >= 1;

  const localizedPrincipalLocations = useMemo(
    () => PRINCIPAL_LOCATIONS.map((loc) => getLocalizedLocation(loc, lang)),
    [lang]
  );

  const inspectedLocation: LocalizedLocation | null = useMemo(
    () =>
      inspectedLocationId
        ? localizedPrincipalLocations.find((l) => l.id === inspectedLocationId) ?? null
        : null,
    [inspectedLocationId, localizedPrincipalLocations]
  );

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
    const shareText = t.lobby.shareText(roomState.code);
    if (typeof navigator.share === 'function') {
      try {
        await navigator.share({
          title: t.lobby.shareTitle(roomState.code),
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
    <main className="min-h-[100dvh] flex flex-col px-4 py-5 sm:py-8 max-w-4xl mx-auto">
      {/* Top Bar */}
      <header className="flex items-center justify-between gap-2 mb-5">
        <button
          id="btn-leave-lobby"
          type="button"
          onClick={onLeaveRoom}
          className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-[#0E1622] border border-[#56B8C9]/18 text-xs font-medium text-[#93A6B8] hover:text-[#EDF2F4]"
        >
          <LogOut className="w-3.5 h-3.5" />
          {t.lobby.leave}
        </button>

        <div className="flex items-center gap-2">
          <LanguageSwitcher compact />
          <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[#0E1622] border border-[#56B8C9]/20 text-[11px] text-[#93A6B8]">
            <span
              className={`w-2 h-2 rounded-full ${
                connectionStatus === 'error'
                  ? 'bg-[#C9433B]'
                  : transportMode === 'supabase'
                    ? 'bg-[#4B9B78]'
                    : 'bg-[#D8A856]'
              }`}
            />
            <span className="hidden sm:inline">
              {connectionStatus === 'error'
                ? t.lobby.reconnecting
                : transportMode === 'supabase'
                  ? t.lobby.roomOnline
                  : t.lobby.localMode}
            </span>
          </div>
        </div>
      </header>

      {/* Room Code Banner */}
      <section className="deco-panel deco-corners rounded-2xl p-5 sm:p-6 mb-5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <p className="font-mono-code text-[10px] uppercase tracking-[0.26em] text-[#7BD3E2]">
              {t.lobby.roomCodeLabel}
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
              {transportMode === 'supabase' ? t.lobby.roomHintOnline : t.lobby.roomHintLocal}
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
              {t.lobby.inviteFriends}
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
              {copiedType === 'link' ? t.lobby.linkCopied : t.lobby.copyLink}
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
              {copiedType === 'code' ? t.lobby.codeCopied : t.lobby.copyCode}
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
      <div className="grid grid-cols-1 md:grid-cols-12 gap-5">
        {/* Players Roster */}
        <section className="md:col-span-7 deco-panel rounded-2xl p-5 flex flex-col">
          <div className="flex items-center justify-between gap-2 mb-4">
            <div className="flex items-center gap-2">
              <Users className="w-4 h-4 text-[#56B8C9]" />
              <h2 className="font-display text-lg font-semibold text-[#EDF2F4]">
                {t.lobby.playersTitle(players.length)}
              </h2>
            </div>
            {isHost && players.length < 10 && (
              <button
                id="btn-add-bot"
                type="button"
                onClick={onAddBot}
                className="px-2.5 py-1.5 rounded-lg bg-[#142030] border border-[#56B8C9]/22 text-[11px] font-medium text-[#7BD3E2] hover:border-[#56B8C9]/55 inline-flex items-center gap-1"
              >
                <Bot className="w-3.5 h-3.5" />
                + {t.lobby.addTestBot}
              </button>
            )}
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
                            ({t.lobby.you})
                          </span>
                        )}
                      </p>
                      <p className="text-[11px] text-[#93A6B8]/80">
                        {isPlayerHost
                          ? t.lobby.host
                          : p.isBot
                            ? t.lobby.testBot
                            : t.lobby.roomOnline}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-2 shrink-0">
                    {isPlayerHost && (
                      <span className="inline-flex items-center gap-1 font-mono-code text-[10px] uppercase tracking-wider text-[#D8A856] bg-[#D8A856]/15 border border-[#D8A856]/25 px-2 py-1 rounded">
                        <Crown className="w-3 h-3" />
                        {t.lobby.host}
                      </span>
                    )}
                    {isHost && p.isBot && (
                      <button
                        type="button"
                        onClick={() => onRemoveBot(p.id)}
                        aria-label={t.lobby.removeAria(p.name)}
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
        </section>

        {/* Match Settings & Start CTA */}
        <section className="md:col-span-5 flex flex-col gap-4">
          <div className="deco-panel rounded-2xl p-5 space-y-4">
            {/* Timer Duration */}
            <div>
              <div className="flex items-center gap-2 mb-2.5">
                <Clock className="w-4 h-4 text-[#56B8C9]" />
                <h2 className="font-display text-base font-semibold text-[#EDF2F4]">
                  {t.lobby.roundTimer}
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
                  {t.lobby.startGame}
                </button>
                {!canStart && (
                  <p className="text-[11px] text-[#93A6B8] text-center mt-2.5 leading-relaxed">
                    {t.lobby.minPlayersBefore}
                    <strong className="text-[#EDF2F4]">{t.lobby.minPlayersBold}</strong>
                    {t.lobby.minPlayersAfter}
                  </p>
                )}
              </>
            ) : (
              <div className="text-center py-2">
                <p className="font-display text-base font-semibold text-[#EDF2F4]">
                  {t.lobby.waitingHost}
                </p>
                <p className="text-xs text-[#93A6B8] mt-1">{t.lobby.waitingHostDesc}</p>
              </div>
            )}
          </div>
        </section>
      </div>

      {/* Room Maps Viewer (Everyone) & Selector (Admin Only) */}
      <section
        id="lobby-maps-section"
        className="mt-5 deco-panel deco-corners rounded-2xl p-5 space-y-4"
      >
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="space-y-1">
            <div className="flex items-center gap-2 flex-wrap">
              <MapPin className="w-4 h-4 text-[#D8A856]" />
              <h2 className="font-display text-lg font-semibold text-[#EDF2F4]">
                {t.lobby.mapsSectionTitle}
              </h2>
              <span
                id="lobby-active-maps-count"
                className="font-mono-code text-[11px] font-semibold bg-[#56B8C9]/16 text-[#7BD3E2] border border-[#56B8C9]/30 px-2.5 py-0.5 rounded-full"
              >
                {t.lobby.activeScenarios(
                  enabledPrincipalIds.length,
                  PRINCIPAL_LOCATIONS.length
                )}
              </span>
            </div>

            <p className="text-xs text-[#93A6B8] inline-flex items-center gap-1.5 leading-relaxed">
              {isHost ? (
                <>
                  <Crown className="w-3.5 h-3.5 text-[#D8A856] shrink-0" />
                  <span>{t.lobby.adminSelectHint}</span>
                </>
              ) : (
                <>
                  <Eye className="w-3.5 h-3.5 text-[#7BD3E2] shrink-0" />
                  <span>{t.lobby.viewerMapsHint}</span>
                </>
              )}
            </p>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            {isHost && enabledPrincipalIds.length < PRINCIPAL_LOCATIONS.length && (
              <button
                id="btn-lobby-select-all-maps"
                type="button"
                onClick={() => onSelectLocations(PRINCIPAL_LOCATION_IDS)}
                className="px-3 py-1.5 rounded-lg bg-[#142030] border border-[#56B8C9]/30 text-xs font-semibold text-[#7BD3E2] hover:border-[#56B8C9] inline-flex items-center gap-1.5"
              >
                <CheckSquare className="w-3.5 h-3.5" />
                {t.lobby.selectAllMaps(PRINCIPAL_LOCATIONS.length)}
              </button>
            )}
            <button
              id="btn-toggle-lobby-maps"
              type="button"
              onClick={() => setShowMapsGrid((v) => !v)}
              className="px-3 py-1.5 rounded-lg bg-[#080D14] border border-[#56B8C9]/20 text-xs font-medium text-[#93A6B8] hover:text-white inline-flex items-center gap-1"
            >
              {showMapsGrid ? t.lobby.hide : t.lobby.customize}
              {showMapsGrid ? (
                <ChevronUp className="w-3.5 h-3.5" />
              ) : (
                <ChevronDown className="w-3.5 h-3.5" />
              )}
            </button>
          </div>
        </div>

        {showMapsGrid && (
          <>
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-2.5">
              {localizedPrincipalLocations.map((loc) => {
                const active = enabledSet.has(loc.id);
                return (
                  <div
                    key={loc.id}
                    data-map-id={loc.id}
                    data-map-active={active ? 'true' : 'false'}
                    role="button"
                    tabIndex={0}
                    onClick={() => {
                      if (isHost) {
                        onToggleLocation(loc.id);
                      } else {
                        setInspectedLocationId(loc.id);
                      }
                    }}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        if (isHost) {
                          onToggleLocation(loc.id);
                        } else {
                          setInspectedLocationId(loc.id);
                        }
                      }
                    }}
                    className={`group relative rounded-xl overflow-hidden border transition-all select-none cursor-pointer focus:outline-none ${
                      active
                        ? 'bg-[#080D14] border-[#56B8C9]/45 hover:border-[#D8A856] shadow-[0_8px_20px_rgba(0,0,0,0.4)]'
                        : 'bg-[#080D14]/45 border-[#56B8C9]/12 opacity-50 hover:opacity-75'
                    }`}
                  >
                    <div className="relative aspect-[2/3] overflow-hidden">
                      <div className={active ? '' : 'grayscale'}>
                        <LocationPosterArt
                          cardId={loc.id}
                          customUrl={customArtUrls[loc.id]}
                        />
                      </div>

                      {/* Top Status & Inspect Row */}
                      <div className="absolute inset-x-0 top-0 p-2 flex items-center justify-between gap-1 bg-gradient-to-b from-[#050910]/85 to-transparent">
                        <span
                          className={`inline-flex items-center gap-1 font-mono-code text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-md border ${
                            active
                              ? 'bg-[#4B9B78]/90 border-[#6FD3A6] text-[#071018]'
                              : 'bg-[#080D14]/90 border-[#56B8C9]/20 text-[#93A6B8]'
                          }`}
                        >
                          {active && <Check className="w-2.5 h-2.5 stroke-[3]" />}
                          {active ? t.lobby.mapActiveBadge : t.lobby.mapOffBadge}
                        </span>

                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            setInspectedLocationId(loc.id);
                          }}
                          aria-label={t.lobby.inspectRolesAria(loc.name)}
                          className="p-1.5 rounded-lg bg-[#080D14]/85 border border-[#56B8C9]/30 text-[#B5C6D6] hover:text-white hover:border-[#D8A856]"
                        >
                          <Eye className="w-3 h-3" />
                        </button>
                      </div>

                      {/* Bottom Title */}
                      <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#050910] via-[#050910]/90 to-transparent p-2.5 pt-8">
                        <span className="font-mono-code text-[9px] font-semibold uppercase tracking-wider text-[#F6CE82] block">
                          {loc.categoryLabel}
                        </span>
                        <p
                          className={`font-display text-xs sm:text-sm font-bold leading-snug mt-0.5 ${
                            active ? 'text-white' : 'text-[#93A6B8] line-through'
                          }`}
                        >
                          {loc.name}
                        </p>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Future Update Notice Banner */}
            <div
              id="lobby-future-maps-notice"
              className="rounded-xl bg-gradient-to-r from-[#D8A856]/10 via-[#0E1622] to-[#56B8C9]/10 border border-dashed border-[#D8A856]/40 px-4 py-3.5 flex items-start gap-3"
            >
              <div className="p-2 rounded-lg bg-[#D8A856]/16 border border-[#D8A856]/35 text-[#F6CE82] shrink-0 mt-0.5">
                <Sparkles className="w-4 h-4" />
              </div>
              <div className="space-y-0.5">
                <span className="font-mono-code text-[10px] font-bold uppercase tracking-[0.18em] text-[#F6CE82] block">
                  {t.deck.futureMapsBadge}
                </span>
                <p className="text-xs sm:text-sm font-semibold text-white">
                  {t.deck.futureMapsTitle}
                </p>
                <p className="text-xs text-[#B5C6D6] leading-relaxed">
                  {t.deck.futureMapsDesc}
                </p>
              </div>
            </div>
          </>
        )}
      </section>

      {/* Read-Only Role Preview Lightbox */}
      {inspectedLocation && (
        <div
          className="fixed inset-0 z-50 bg-black/84 backdrop-blur-xs flex items-center justify-center p-4"
          onClick={() => setInspectedLocationId(null)}
        >
          <div
            className="w-full max-w-2xl deco-panel rounded-2xl overflow-hidden shadow-2xl max-h-[88dvh] flex flex-col sm:flex-row"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="sm:w-52 shrink-0 bg-[#050910]">
              <div className="aspect-[2/3] w-40 sm:w-full mx-auto">
                <LocationPosterArt
                  cardId={inspectedLocation.id}
                  customUrl={customArtUrls[inspectedLocation.id]}
                />
              </div>
            </div>
            <div className="flex-1 p-5 overflow-y-auto flex flex-col">
              <div className="flex items-start justify-between gap-2 mb-3">
                <div>
                  <span className="font-mono-code text-[10px] font-bold uppercase tracking-[0.18em] text-[#F6CE82]">
                    {inspectedLocation.categoryLabel}
                  </span>
                  <h3 className="font-display text-xl font-bold text-white mt-0.5">
                    {inspectedLocation.name}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setInspectedLocationId(null)}
                  aria-label={t.deck.closeAria}
                  className="p-1.5 rounded-lg text-[#93A6B8] hover:text-white hover:bg-[#142030]"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <p className="font-mono-code text-[10px] uppercase tracking-[0.18em] text-[#7BD3E2] mb-2">
                {t.deck.rolesOfLocation(inspectedLocation.roles.length)}
              </p>

              <ul className="space-y-2">
                {inspectedLocation.roles.map((role) => (
                  <li
                    key={role.name}
                    className="rounded-xl bg-[#080D14]/90 border border-[#56B8C9]/16 px-3 py-2"
                  >
                    <p className="text-xs font-bold text-white">{role.name}</p>
                    <p className="text-[11px] text-[#B5C6D6] mt-0.5 leading-snug">
                      {role.description}
                    </p>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      )}
    </main>
  );
};
