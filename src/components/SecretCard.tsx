import React, { useState } from 'react';
import { Eye, EyeOff, Hand, ShieldAlert } from 'lucide-react';
import { LOCATION_BY_ID, SPY_CARD_ID, CARD_BACK_ID } from '../data/locations';
import { useLanguage } from '../i18n/LanguageContext';
import { getLocalizedAssignment, getLocalizedLocation } from '../i18n/locationsI18n';
import type { RoleAssignment } from '../types/game';
import { LocationPosterArt } from './LocationPosterArt';

interface SecretCardProps {
  assignment: RoleAssignment;
  customArtUrls: Record<string, string>;
  onSpyGuessClick?: () => void;
}

export const SecretCard: React.FC<SecretCardProps> = ({
  assignment,
  customArtUrls,
  onSpyGuessClick,
}) => {
  const { lang, t } = useLanguage();
  const [holdMode, setHoldMode] = useState(false);
  const [isHolding, setIsHolding] = useState(false);
  const [isToggledOpen, setIsToggledOpen] = useState(false);

  const isRevealed = holdMode ? isHolding : isToggledOpen;
  const baseLoc = assignment.locationId ? LOCATION_BY_ID[assignment.locationId] : null;
  const location = baseLoc ? getLocalizedLocation(baseLoc, lang) : null;
  const localizedRole = getLocalizedAssignment(assignment, lang);

  const handlePointerDown = (e: React.PointerEvent) => {
    if (!holdMode) return;
    e.currentTarget.setPointerCapture(e.pointerId);
    setIsHolding(true);
  };

  const handlePointerEnd = () => {
    if (!holdMode) return;
    setIsHolding(false);
  };

  const handleCardClick = () => {
    if (holdMode) return;
    setIsToggledOpen((prev) => !prev);
  };

  const frontCardId = assignment.isSpy ? SPY_CARD_ID : location?.id ?? CARD_BACK_ID;

  return (
    <div className="flex flex-col items-center w-full">
      {/* Subtle Ambient Aura Behind Card */}
      <div className="relative w-full max-w-[300px] sm:max-w-[320px] flex justify-center">
        <div
          aria-hidden="true"
          className={`pointer-events-none absolute -inset-4 rounded-3xl blur-2xl transition-all duration-500 ${
            isRevealed
              ? assignment.isSpy
                ? 'bg-[#C9433B]/28 opacity-100'
                : 'bg-[#56B8C9]/22 opacity-100'
              : 'bg-[#2A6E7E]/16 opacity-70'
          }`}
        />

        {/* 2:3 Physical Card Container — Clean Smooth 180° Flip */}
        <div
          id="secret-card-interactive"
          role="button"
          tabIndex={0}
          aria-pressed={isRevealed}
          aria-label={isRevealed ? t.card.hideAria : t.card.revealAria}
          onPointerDown={handlePointerDown}
          onPointerUp={handlePointerEnd}
          onPointerCancel={handlePointerEnd}
          onPointerLeave={handlePointerEnd}
          onClick={handleCardClick}
          onKeyDown={(e) => {
            if (e.key === ' ' || e.key === 'Enter') {
              e.preventDefault();
              if (holdMode) setIsHolding((v) => !v);
              else setIsToggledOpen((v) => !v);
            }
          }}
          className="card-perspective relative w-full aspect-[2/3] select-none touch-none focus:outline-none group"
        >
          <div className={`card-inner ${isRevealed ? 'is-flipped' : ''}`}>
            {/* HIDDEN FACE (Art Deco Eye Card Back) */}
            <div className="card-face shadow-[0_26px_60px_rgba(0,0,0,0.78)] ring-1 ring-[#56B8C9]/40">
              <LocationPosterArt
                cardId={CARD_BACK_ID}
                customUrl={customArtUrls[CARD_BACK_ID]}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#05080E] via-transparent to-[#05080E]/60 flex flex-col justify-between p-4">
                <div className="flex items-center justify-between">
                  <span className="font-mono-code text-[11px] font-bold uppercase tracking-[0.18em] text-[#9CE7F5] bg-[#060B12]/95 border border-[#56B8C9]/45 px-3 py-1 rounded-md shadow">
                    {t.card.sealedDossier}
                  </span>
                  <span className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-[#060B12]/92 border border-[#56B8C9]/40 text-[#9CE7F5]">
                    <EyeOff className="w-4 h-4" />
                  </span>
                </div>

                <div className="bg-[#060B12]/96 rounded-xl px-4 py-3.5 text-center border border-[#56B8C9]/40 shadow-xl">
                  <p className="font-display text-lg font-bold text-white leading-tight">
                    {holdMode ? t.card.holdToSee : t.card.tapToFlip}
                  </p>
                  <p className="text-xs font-medium text-[#D5E3EC] mt-1">
                    {holdMode ? t.card.releaseToHideHint : t.card.onlyYouHint}
                  </p>
                </div>
              </div>
            </div>

            {/* REVEALED FACE (High-Contrast Text Plaque over 2:3 Artwork) */}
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
                  <div className="flex items-center justify-between">
                    <span className="inline-flex items-center gap-1.5 font-mono-code text-[11px] font-bold uppercase tracking-[0.16em] bg-[#C93830] text-white px-3 py-1 rounded-md shadow-lg">
                      <ShieldAlert className="w-3.5 h-3.5" />
                      {t.card.secretIdentity}
                    </span>
                  </div>

                  <div className="bg-[#0C0506]/96 rounded-xl p-4 border border-[#E2554D]/55 shadow-2xl text-left">
                    <p className="font-mono-code text-[11px] font-bold uppercase tracking-[0.18em] text-[#FF9B93]">
                      {t.card.youAreThe}
                    </p>
                    <h3 className="font-display text-2xl sm:text-[26px] font-bold text-white tracking-tight leading-tight mt-0.5">
                      {t.infiltrator}
                    </h3>
                    <p className="text-[13px] font-medium text-[#F5E8E7] leading-snug mt-2">
                      {localizedRole.description}
                    </p>
                  </div>
                </div>
              ) : (
                <div className="absolute inset-0 bg-gradient-to-t from-[#050910] via-[#050910]/25 to-[#050910]/60 flex flex-col justify-between p-3.5">
                  <div className="flex items-center justify-end">
                    <span className="font-mono-code text-[11px] font-bold uppercase tracking-[0.14em] bg-[#060B12]/95 border border-[#E5B869]/45 text-[#F6CE82] px-2.5 py-1 rounded-md shadow">
                      {t.civilian}
                    </span>
                  </div>

                  <div className="bg-[#060B12]/96 rounded-xl p-3.5 sm:p-4 border border-[#56B8C9]/45 shadow-2xl text-left">
                    <p className="font-mono-code text-[11px] font-bold uppercase tracking-[0.16em] text-[#F6CE82]">
                      {t.card.secretLocation}
                    </p>
                    <h3 className="font-display text-xl font-bold text-white leading-tight mt-0.5">
                      {location?.name}
                    </h3>

                    <div className="mt-2.5 pt-2.5 border-t border-[#56B8C9]/28">
                      <p className="font-mono-code text-[11px] font-bold uppercase tracking-[0.16em] text-[#9CE7F5]">
                        {t.card.yourRole}
                      </p>
                      <p className="text-base font-bold text-white mt-0.5 leading-snug">
                        {localizedRole.role}
                      </p>
                      {localizedRole.description && (
                        <p className="text-[13px] font-medium text-[#E5EFF6] leading-snug mt-1">
                          {localizedRole.description}
                        </p>
                      )}
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Explicit Reveal / Flip Action Button + Privacy Mode Toggle */}
      <div className="mt-4 w-full max-w-[300px] sm:max-w-[320px] flex flex-col gap-2.5">
        <button
          id="btn-reveal-card"
          type="button"
          onPointerDown={handlePointerDown}
          onPointerUp={handlePointerEnd}
          onPointerCancel={handlePointerEnd}
          onPointerLeave={handlePointerEnd}
          onClick={handleCardClick}
          className={`w-full py-3.5 px-4 rounded-xl font-semibold text-sm flex items-center justify-center gap-2 transition-all select-none touch-none ${
            isRevealed
              ? 'bg-[#142030] text-white border border-[#56B8C9]/35 hover:bg-[#1A293D]'
              : 'bg-gradient-to-r from-[#3A9EB0] to-[#56B8C9] text-[#071018] shadow-[0_8px_24px_rgba(86,184,201,0.28)] hover:brightness-110 active:scale-[0.99]'
          }`}
        >
          {isRevealed ? (
            <>
              <EyeOff className="w-4 h-4" />
              {holdMode ? t.card.releaseToHide : t.card.hideMyCard}
            </>
          ) : (
            <>
              {holdMode ? <Hand className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              {holdMode ? t.card.holdToSeeCard : t.card.seeMyCard}
            </>
          )}
        </button>

        <div
          className={`flex flex-wrap items-center gap-x-4 gap-y-2 px-1 ${
            assignment.isSpy && isRevealed && onSpyGuessClick
              ? 'justify-between'
              : 'justify-center'
          }`}
        >
          <button
            id="btn-toggle-privacy-mode"
            type="button"
            onClick={() => {
              setHoldMode((prev) => !prev);
              setIsHolding(false);
              setIsToggledOpen(false);
            }}
            className="text-xs text-[#B5C6D6] hover:text-white transition-colors inline-flex items-center gap-1.5 whitespace-nowrap underline underline-offset-4 decoration-[#56B8C9]/40"
          >
            {holdMode ? (
              <>
                <Eye className="w-3.5 h-3.5 text-[#56B8C9]" />
                {t.card.useSimpleTap}
              </>
            ) : (
              <>
                <Hand className="w-3.5 h-3.5 text-[#F6CE82]" />
                {t.card.holdMode}
              </>
            )}
          </button>

          {assignment.isSpy && isRevealed && onSpyGuessClick && (
            <button
              id="btn-spy-guess-shortcut"
              type="button"
              onClick={onSpyGuessClick}
              className="text-xs font-bold text-[#FF9B93] hover:text-white whitespace-nowrap transition-colors"
            >
              {t.card.guessLocationArrow}
            </button>
          )}
        </div>
      </div>
    </div>
  );
};
