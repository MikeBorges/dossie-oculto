import React, { useState } from 'react';
import {
  ArrowRight,
  Plus,
  BookOpen,
  ChevronDown,
  ChevronUp,
  Smartphone,
  Download,
} from 'lucide-react';
import { normalizeRoomCode } from '../lib/gameEngine';
import { DEFAULT_CARD_BACK_ART, DEFAULT_SPY_ART } from '../data/locations';
import infiltradoIcon from '../assets/infiltrado-icon.webp?inline';
import { InstallAppModal, isRunningStandalone } from './InstallAppModal';
import { LanguageSwitcher, useLanguage } from '../i18n/LanguageContext';

const INSTALL_DISMISSED_KEY = 'dossie_oculto_hide_install_v1';

interface HomeViewProps {
  initialRoomCode: string;
  initialPlayerName: string;
  spyArtUrl?: string;
  cardBackUrl?: string;
  onCreateRoom: (playerName: string) => void;
  onJoinRoom: (playerName: string, roomCode: string) => void;
  onStartPassAndPlay: () => void;
  onOpenDeckGallery: () => void;
}

export const HomeView: React.FC<HomeViewProps> = ({
  initialRoomCode,
  initialPlayerName,
  spyArtUrl,
  cardBackUrl,
  onCreateRoom,
  onJoinRoom,
  onStartPassAndPlay,
  onOpenDeckGallery,
}) => {
  const { t } = useLanguage();
  const [name, setName] = useState(initialPlayerName);
  const [code, setCode] = useState(initialRoomCode);
  const [error, setError] = useState('');
  const [showRules, setShowRules] = useState(false);
  const [showInstallModal, setShowInstallModal] = useState<boolean>(() => {
    if (isRunningStandalone()) return false;
    try {
      return localStorage.getItem(INSTALL_DISMISSED_KEY) !== '1';
    } catch {
      return true;
    }
  });

  const handleDismissInstallForever = () => {
    try {
      localStorage.setItem(INSTALL_DISMISSED_KEY, '1');
    } catch {
      // Ignore storage error
    }
    setShowInstallModal(false);
  };

  const validateName = (): string | null => {
    const trimmed = name.trim();
    if (trimmed.length < 2) {
      setError(t.home.errShortName);
      return null;
    }
    setError('');
    return trimmed;
  };

  const handleCreate = () => {
    const validName = validateName();
    if (!validName) return;
    onCreateRoom(validName);
  };

  const handleJoin = (e: React.FormEvent) => {
    e.preventDefault();
    const validName = validateName();
    if (!validName) return;
    const normalized = normalizeRoomCode(code);
    if (normalized.length < 4) {
      setError(t.home.errInvalidCode);
      return;
    }
    onJoinRoom(validName, normalized);
  };

  return (
    <main className="min-h-[100dvh] flex flex-col justify-between px-4 py-6 sm:py-10 max-w-5xl mx-auto">
      {/* Top Art Deco Bar */}
      <header className="flex items-center justify-between gap-2 pb-4 border-b border-[#56B8C9]/15">
        <div className="flex items-center gap-3 min-w-0">
          <img
            src={infiltradoIcon}
            alt="Logo Dossiê Oculto"
            className="w-10 h-10 rounded-xl object-cover border border-[#D8A856]/40 shadow-[0_6px_18px_rgba(0,0,0,0.5)] shrink-0"
          />
          <div className="leading-tight min-w-0">
            <span className="block font-display text-base sm:text-lg font-bold tracking-tight text-[#EDF2F4] truncate">
              Dossiê Oculto
            </span>
            <span className="block font-mono-code text-[10px] uppercase tracking-[0.22em] text-[#7BD3E2] truncate">
              {t.brandSubtitle}
            </span>
          </div>
        </div>

        <LanguageSwitcher />
      </header>

      {/* Main Content Split */}
      <section className="my-auto py-8 grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-12 items-center">
        {/* Left: Editorial Title + Art Deco Entry Panel */}
        <div className="md:col-span-7 space-y-6">
          <div>
            <p className="font-mono-code text-[11px] uppercase tracking-[0.28em] text-[#D8A856] mb-2">
              {t.home.eyebrow}
            </p>
            <h1 className="font-display text-4xl sm:text-5xl font-bold tracking-[-0.02em] text-[#EDF2F4] leading-[1.06]">
              Dossiê Oculto
            </h1>
            <p className="text-sm sm:text-base text-[#93A6B8] mt-3 leading-relaxed max-w-md">
              {t.home.subtitleBefore}
              <strong className="text-[#EDF2F4] font-semibold">{t.infiltrator}</strong>
              {t.home.subtitleAfter}
            </p>
          </div>

          {/* Engraved Entry Panel */}
          <div className="deco-panel deco-corners rounded-2xl p-5 sm:p-6 space-y-4">
            <div>
              <label
                htmlFor="input-player-name"
                className="block font-mono-code text-[11px] uppercase tracking-[0.18em] text-[#7BD3E2] mb-1.5"
              >
                {t.home.codenameLabel}
              </label>
              <input
                id="input-player-name"
                type="text"
                maxLength={22}
                value={name}
                onChange={(e) => {
                  setName(e.target.value);
                  if (error) setError('');
                }}
                placeholder={t.home.codenamePlaceholder}
                autoComplete="nickname"
                className="w-full rounded-xl bg-[#080D14] border border-[#56B8C9]/22 px-4 py-3 text-base text-[#EDF2F4] placeholder:text-[#93A6B8]/40 focus:outline-none focus:border-[#56B8C9]"
              />
            </div>

            {error && (
              <p className="text-xs text-[#EB7B73] bg-[#C9433B]/15 border border-[#C9433B]/30 px-3 py-2 rounded-lg">
                {error}
              </p>
            )}

            <button
              id="btn-create-room"
              type="button"
              onClick={handleCreate}
              className="w-full py-3.5 px-4 rounded-xl bg-gradient-to-r from-[#3899AB] to-[#56B8C9] text-[#071018] font-semibold text-sm flex items-center justify-center gap-2 shadow-[0_10px_28px_rgba(86,184,201,0.25)] hover:brightness-110 active:scale-[0.99] transition-all"
            >
              <Plus className="w-4 h-4 stroke-[2.5]" />
              {t.home.createRoom}
            </button>

            <div className="deco-divider py-0.5">
              <span className="font-mono-code text-[10px] uppercase tracking-[0.22em] text-[#93A6B8]">
                {t.home.orJoinCode}
              </span>
            </div>

            <form onSubmit={handleJoin} className="flex gap-2">
              <input
                id="input-room-code"
                type="text"
                inputMode="text"
                autoCapitalize="characters"
                maxLength={6}
                value={code}
                onChange={(e) => {
                  setCode(normalizeRoomCode(e.target.value));
                  if (error) setError('');
                }}
                placeholder={t.home.codePlaceholder}
                className="flex-1 min-w-0 rounded-xl bg-[#080D14] border border-[#56B8C9]/22 px-4 py-3 text-base font-mono-code tracking-[0.24em] text-center uppercase text-[#EDF2F4] placeholder:text-[#93A6B8]/40 placeholder:tracking-[0.14em] focus:outline-none focus:border-[#D8A856]"
              />
              <button
                id="btn-join-room"
                type="submit"
                className="px-5 py-3 rounded-xl bg-[#142030] border border-[#D8A856]/32 text-[#EDF2F4] font-semibold text-sm inline-flex items-center gap-1.5 hover:border-[#D8A856]/70 hover:bg-[#19283C] transition-colors shrink-0"
              >
                <span>{t.home.join}</span>
                <ArrowRight className="w-4 h-4 text-[#D8A856]" />
              </button>
            </form>

            <div className="pt-2 border-t border-[#56B8C9]/14">
              <button
                id="btn-pass-and-play"
                type="button"
                onClick={onStartPassAndPlay}
                className="w-full py-3 px-4 rounded-xl bg-[#142030]/90 border border-[#D8A856]/38 text-[#EDF2F4] font-semibold text-sm flex items-center justify-center gap-2 hover:border-[#D8A856] hover:bg-[#1A293D] transition-all"
              >
                <Smartphone className="w-4 h-4 text-[#F6CE82]" />
                {t.home.playLocal1Phone}
              </button>
            </div>
          </div>

          {/* Collapsible Complete Game Manual */}
          <div className="rounded-xl bg-[#0E1622]/85 border border-[#56B8C9]/20 overflow-hidden">
            <button
              id="btn-toggle-rules"
              type="button"
              onClick={() => setShowRules((v) => !v)}
              className="w-full px-4 py-3.5 flex items-center justify-between text-left text-xs sm:text-sm font-semibold text-[#EDF2F4] hover:bg-[#142030]/60 transition-colors"
            >
              <span className="inline-flex items-center gap-2">
                <BookOpen className="w-4 h-4 text-[#D8A856]" />
                {t.home.manualTitle}
              </span>
              {showRules ? (
                <ChevronUp className="w-4 h-4 text-[#7BD3E2]" />
              ) : (
                <ChevronDown className="w-4 h-4 text-[#7BD3E2]" />
              )}
            </button>
            {showRules && (
              <div className="px-4 pb-5 pt-3.5 text-xs text-[#B5C6D6] space-y-4 leading-relaxed border-t border-[#56B8C9]/16">
                <p className="text-[#EDF2F4]">
                  <strong className="text-[#F6CE82]">Dossiê Oculto</strong>
                  {t.home.manualIntroBefore}
                  <strong className="text-white">{t.home.manualIntroCount}</strong>
                  {t.home.manualIntroAfter}
                </p>

                <div className="space-y-1.5">
                  <h3 className="font-mono-code text-[11px] font-bold uppercase tracking-[0.16em] text-[#7BD3E2]">
                    {t.home.manualSec1Title}
                  </h3>
                  <ul className="space-y-1 pl-3.5 list-disc marker:text-[#56B8C9]">
                    <li>
                      <strong className="text-white">{t.home.manualSec1CiviliansLabel}</strong>
                      {t.home.manualSec1CiviliansBody}
                    </li>
                    <li>
                      <strong className="text-[#FF9B93]">{t.home.manualSec1InfLabel}</strong>
                      {t.home.manualSec1InfBody}
                    </li>
                  </ul>
                </div>

                <div className="space-y-1.5">
                  <h3 className="font-mono-code text-[11px] font-bold uppercase tracking-[0.16em] text-[#7BD3E2]">
                    {t.home.manualSec2Title}
                  </h3>
                  <ul className="space-y-1 pl-3.5 list-disc marker:text-[#56B8C9]">
                    <li>
                      {t.home.manualSec2Item1Before}
                      <strong className="text-white">{t.home.manualSec2Item1Bold}</strong>
                      {t.home.manualSec2Item1After}
                    </li>
                    <li>
                      {t.home.manualSec2Item2}
                      <em>{t.home.manualSec2Item2Ex}</em>
                      {t.home.manualSec2Item2After}
                    </li>
                    <li>
                      <strong className="text-white">{t.home.manualSec2TipLabel}</strong>
                      {t.home.manualSec2TipBody}
                    </li>
                  </ul>
                </div>

                <div className="space-y-1.5">
                  <h3 className="font-mono-code text-[11px] font-bold uppercase tracking-[0.16em] text-[#7BD3E2]">
                    {t.home.manualSec3Title}
                  </h3>
                  <ul className="space-y-1 pl-3.5 list-disc marker:text-[#56B8C9]">
                    <li>
                      {t.home.manualSec3Item1Before}
                      <strong className="text-white">{t.home.manualSec3Item1Bold1}</strong>
                      {t.home.manualSec3Item1Mid}
                      <strong className="text-white">{t.home.manualSec3Item1Bold2}</strong>
                      {t.home.manualSec3Item1After}
                    </li>
                    <li>
                      {t.home.manualSec3Item2Before}
                      <strong className="text-white">{t.home.manualSec3Item2Bold1}</strong>
                      {t.home.manualSec3Item2Mid1}
                      <strong className="text-[#7BD3E2]">{t.home.manualSec3Item2VoteNobody}</strong>
                      {t.home.manualSec3Item2Mid2}
                      <strong className="text-[#7BD3E2]">{t.home.manualSec3Item2Nobody}</strong>
                      {t.home.manualSec3Item2After}
                    </li>
                    <li>
                      {t.home.manualSec3Item3Before}
                      <strong className="text-white">{t.home.manualSec3Item3Bold1}</strong>
                      {t.home.manualSec3Item3Mid}
                      <strong className="text-white">{t.home.manualSec3Item3Bold2}</strong>
                      {t.home.manualSec3Item3After}
                    </li>
                    <li>
                      {t.home.manualSec3Item4Before}
                      <strong className="text-white">{t.home.manualSec3Item4Bold1}</strong>
                      {t.home.manualSec3Item4Mid}
                      <strong className="text-white">{t.home.manualSec3Item4Bold2}</strong>
                      {t.home.manualSec3Item4After}
                    </li>
                    <li>
                      {t.home.manualSec3Item5Before}
                      <strong className="text-white">{t.home.manualSec3Item5Bold}</strong>
                      {t.home.manualSec3Item5After}
                    </li>
                  </ul>
                </div>

                <div className="space-y-1.5">
                  <h3 className="font-mono-code text-[11px] font-bold uppercase tracking-[0.16em] text-[#7BD3E2]">
                    {t.home.manualSec4Title}
                  </h3>
                  <ul className="space-y-1 pl-3.5 list-disc marker:text-[#56B8C9]">
                    <li>
                      <strong className="text-[#6FD3A6]">{t.home.manualSec4CivLabel}</strong>
                      {t.home.manualSec4CivBody}
                    </li>
                    <li>
                      <strong className="text-[#FF9B93]">{t.home.manualSec4InfLabel}</strong>
                      {t.home.manualSec4InfBody}
                    </li>
                  </ul>
                </div>

                <div className="space-y-1.5 pt-2 border-t border-[#56B8C9]/14">
                  <h3 className="font-mono-code text-[11px] font-bold uppercase tracking-[0.16em] text-[#F6CE82]">
                    {t.home.manualModesTitle}
                  </h3>
                  <p>
                    <strong className="text-white">{t.home.manualModeOnlineLabel}</strong>
                    {t.home.manualModeOnlineBody}
                  </p>
                  <p>
                    <strong className="text-white">{t.home.manualModeLocalLabel}</strong>
                    {t.home.manualModeLocalBody}
                  </p>
                </div>
              </div>
            )}
          </div>

          <button
            id="btn-mobile-deck-gallery"
            type="button"
            onClick={onOpenDeckGallery}
            className="md:hidden w-full px-4 py-3 rounded-xl bg-[#0E1622]/85 border border-[#D8A856]/30 flex items-center justify-between text-left text-xs font-medium text-[#EDF2F4] hover:border-[#D8A856] transition-colors"
          >
            <span className="inline-flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-[#D8A856]" />
              {t.home.deckFanBadge}
            </span>
            <span className="font-mono-code text-[10px] uppercase tracking-wider text-[#F6CE82]">
              {t.home.deckFanCta}
            </span>
          </button>

          <button
            id="btn-open-install-guide"
            type="button"
            onClick={() => setShowInstallModal(true)}
            className="w-full px-4 py-3 rounded-xl bg-[#0E1622]/75 border border-[#56B8C9]/18 flex items-center justify-between text-left text-xs font-medium text-[#B5C6D6] hover:text-white hover:border-[#56B8C9]/45 transition-colors"
          >
            <span className="inline-flex items-center gap-2">
              <Download className="w-4 h-4 text-[#56B8C9]" />
              {t.home.installButton}
            </span>
            <span className="font-mono-code text-[10px] uppercase tracking-wider text-[#7BD3E2]">
              {t.home.installButtonBadge}
            </span>
          </button>
        </div>

        {/* Right: Collector 2:3 Card Fan Matching the Site Design */}
        <div className="hidden md:flex md:col-span-5 justify-center items-center">
          <button
            id="btn-home-deck-gallery"
            type="button"
            onClick={onOpenDeckGallery}
            className="relative w-[244px] h-[366px] group focus:outline-none"
            title={t.home.deckFanTooltip}
          >
            <div
              aria-hidden="true"
              className="absolute -inset-6 rounded-full bg-[#56B8C9]/12 blur-3xl group-hover:bg-[#56B8C9]/20 transition-colors"
            />
            {/* Back Card Tilted Left */}
            <div className="absolute inset-0 rounded-2xl overflow-hidden shadow-2xl ring-1 ring-[#56B8C9]/38 -rotate-7 -translate-x-6 translate-y-2 transition-transform duration-500 group-hover:-rotate-11 group-hover:-translate-x-8">
              <img
                src={cardBackUrl || DEFAULT_CARD_BACK_ART}
                alt={t.deck.cardBack}
                className="w-full h-full object-cover"
              />
            </div>

            {/* Front Infiltrado Card Tilted Right */}
            <div className="absolute inset-0 rounded-2xl overflow-hidden shadow-[0_30px_65px_rgba(0,0,0,0.8)] ring-1 ring-[#D8A856]/35 rotate-4 translate-x-4 transition-transform duration-500 group-hover:rotate-7 group-hover:translate-x-7">
              <img
                src={spyArtUrl || DEFAULT_SPY_ART}
                alt={t.infiltrator}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#080D14]/96 via-[#080D14]/55 to-transparent p-4 text-left">
                <span className="font-mono-code text-[10px] uppercase tracking-[0.2em] text-[#7BD3E2]">
                  {t.home.deckFanBadge}
                </span>
                <p className="font-display text-sm font-semibold text-[#EDF2F4] mt-0.5">
                  {t.home.deckFanCta}
                </p>
              </div>
            </div>
          </button>
        </div>
      </section>

      {/* Footer */}
      <footer className="pt-4 border-t border-[#56B8C9]/12 flex flex-wrap items-center justify-between gap-2 text-[11px] text-[#93A6B8]/80">
        <span>{t.home.footerLeft}</span>
        <span className="font-mono-code text-[#7BD3E2]/85">{t.home.footerRight}</span>
      </footer>

      <InstallAppModal
        isOpen={showInstallModal}
        onClose={() => setShowInstallModal(false)}
        onDismissForever={handleDismissInstallForever}
      />
    </main>
  );
};
