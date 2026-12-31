import React, { useMemo, useState } from 'react';
import { X, Search, MapPin, ShieldAlert, Layers } from 'lucide-react';
import {
  CARD_BACK_ID,
  EXPANSAO_LOCATION_IDS,
  LOCATIONS,
  PRINCIPAL_LOCATION_IDS,
  SPY_CARD_ID,
} from '../data/locations';
import { useLanguage } from '../i18n/LanguageContext';
import { getLocalizedLocation, type LocalizedLocation } from '../i18n/locationsI18n';
import { LocationPosterArt } from './LocationPosterArt';

interface DeckGalleryModalProps {
  isOpen: boolean;
  onClose: () => void;
  customArtUrls: Record<string, string>;
}

type PackFilter = 'all' | 'principal' | 'expansao';

export const DeckGalleryModal: React.FC<DeckGalleryModalProps> = ({
  isOpen,
  onClose,
  customArtUrls,
}) => {
  const { lang, t } = useLanguage();
  const [packFilter, setPackFilter] = useState<PackFilter>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedLocationId, setSelectedLocationId] = useState<string | null>(null);
  const [showSpyPreview, setShowSpyPreview] = useState(false);

  const localizedLocations = useMemo(
    () => LOCATIONS.map((loc) => getLocalizedLocation(loc, lang)),
    [lang]
  );

  const filteredLocations = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return localizedLocations.filter((loc) => {
      if (packFilter !== 'all' && loc.pack !== packFilter) return false;
      if (!q) return true;
      return (
        loc.name.toLowerCase().includes(q) ||
        loc.categoryLabel.toLowerCase().includes(q) ||
        loc.roles.some((r) => r.name.toLowerCase().includes(q))
      );
    });
  }, [localizedLocations, packFilter, searchQuery]);

  const selectedLocation: LocalizedLocation | null = useMemo(
    () =>
      selectedLocationId
        ? localizedLocations.find((l) => l.id === selectedLocationId) ?? null
        : null,
    [localizedLocations, selectedLocationId]
  );

  if (!isOpen) return null;

  const showSpecialCards = packFilter === 'all' && !searchQuery.trim();

  return (
    <div
      className="fixed inset-0 z-50 bg-black/84 backdrop-blur-xs flex items-end sm:items-center justify-center p-0 sm:p-4"
      role="dialog"
      aria-modal="true"
      aria-label={t.deck.title}
      onClick={onClose}
    >
      <div
        className="w-full sm:max-w-5xl deco-panel rounded-t-2xl sm:rounded-2xl shadow-2xl h-[92dvh] sm:h-[88dvh] flex flex-col overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between px-4 sm:px-6 py-4 border-b border-[#56B8C9]/16 shrink-0">
          <div>
            <div className="flex items-center gap-2 flex-wrap">
              <Layers className="w-4 h-4 text-[#D8A856]" />
              <h2 className="font-display text-lg sm:text-xl font-bold text-[#EDF2F4]">
                {t.deck.title}
              </h2>
              <span className="font-mono-code text-[11px] font-semibold bg-[#56B8C9]/16 text-[#7BD3E2] border border-[#56B8C9]/30 px-2.5 py-0.5 rounded-full">
                {t.deck.locationsCount(LOCATIONS.length)}
              </span>
            </div>
            <p className="text-xs text-[#93A6B8] mt-1">
              {t.deck.subtitle(
                PRINCIPAL_LOCATION_IDS.length,
                EXPANSAO_LOCATION_IDS.length,
                LOCATIONS.length * 8
              )}
            </p>
          </div>
          <button
            id="btn-close-deck-gallery"
            type="button"
            onClick={onClose}
            aria-label={t.deck.closeAria}
            className="p-2 rounded-xl text-[#93A6B8] hover:text-[#EDF2F4] hover:bg-[#142030]"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Filter Bar */}
        <div className="px-4 sm:px-6 py-3 border-b border-[#56B8C9]/12 flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 shrink-0 bg-[#080D14]/45">
          <div className="relative flex-1 sm:max-w-xs">
            <Search className="w-4 h-4 text-[#93A6B8]/60 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={t.deck.searchPlaceholder}
              className="w-full rounded-xl bg-[#080D14] border border-[#56B8C9]/20 pl-9 pr-3.5 py-2 text-xs sm:text-sm text-[#EDF2F4] placeholder:text-[#93A6B8]/45 focus:outline-none focus:border-[#56B8C9]"
            />
          </div>

          <div className="flex items-center gap-1.5 flex-wrap">
            <button
              type="button"
              onClick={() => setPackFilter('all')}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors ${
                packFilter === 'all'
                  ? 'bg-[#56B8C9] text-[#071018]'
                  : 'bg-[#080D14] text-[#93A6B8] border border-[#56B8C9]/18 hover:text-white'
              }`}
            >
              {t.deck.filterAll(LOCATIONS.length)}
            </button>
            <button
              type="button"
              onClick={() => setPackFilter('principal')}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors ${
                packFilter === 'principal'
                  ? 'bg-[#56B8C9] text-[#071018]'
                  : 'bg-[#080D14] text-[#93A6B8] border border-[#56B8C9]/18 hover:text-white'
              }`}
            >
              {t.deck.filterMain(PRINCIPAL_LOCATION_IDS.length)}
            </button>
            <button
              type="button"
              onClick={() => setPackFilter('expansao')}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors ${
                packFilter === 'expansao'
                  ? 'bg-[#D8A856] text-[#080D14]'
                  : 'bg-[#080D14] text-[#93A6B8] border border-[#56B8C9]/18 hover:text-white'
              }`}
            >
              {t.deck.filterExpansion(EXPANSAO_LOCATION_IDS.length)}
            </button>
          </div>
        </div>

        {/* Scrollable Read-Only Cards Grid */}
        <div className="flex-1 overflow-y-auto px-4 sm:px-6 py-4 space-y-5">
          {showSpecialCards && (
            <section className="space-y-2.5">
              <p className="font-mono-code text-[10px] uppercase tracking-[0.2em] text-[#F6CE82]">
                {t.deck.specialCards}
              </p>
              <div className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-5 gap-3">
                <button
                  type="button"
                  onClick={() => setShowSpyPreview(true)}
                  className="group text-left rounded-xl overflow-hidden bg-[#080D14] border border-[#C9433B]/40 hover:border-[#E2554D] transition-all focus:outline-none"
                >
                  <div className="relative aspect-[2/3] overflow-hidden">
                    <LocationPosterArt
                      cardId={SPY_CARD_ID}
                      customUrl={customArtUrls[SPY_CARD_ID]}
                    />
                    <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#0A0405] via-[#0A0405]/85 to-transparent p-2.5 pt-8">
                      <span className="inline-flex items-center gap-1 font-mono-code text-[10px] font-bold uppercase tracking-wider text-[#FF9B93]">
                        <ShieldAlert className="w-3 h-3" />
                        {t.deck.hiddenRole}
                      </span>
                      <p className="font-display text-sm font-bold text-white leading-tight mt-0.5">
                        {t.infiltrator}
                      </p>
                    </div>
                  </div>
                </button>

                <div className="rounded-xl overflow-hidden bg-[#080D14] border border-[#56B8C9]/28">
                  <div className="relative aspect-[2/3] overflow-hidden">
                    <LocationPosterArt
                      cardId={CARD_BACK_ID}
                      customUrl={customArtUrls[CARD_BACK_ID]}
                    />
                    <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#05080E] via-[#05080E]/82 to-transparent p-2.5 pt-8">
                      <span className="font-mono-code text-[10px] font-bold uppercase tracking-wider text-[#7BD3E2]">
                        {t.deck.hiddenFace}
                      </span>
                      <p className="font-display text-sm font-bold text-white leading-tight mt-0.5">
                        {t.deck.cardBack}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </section>
          )}

          {/* Locations Grid */}
          <section className="space-y-2.5">
            <div className="flex items-center justify-between">
              <p className="font-mono-code text-[10px] uppercase tracking-[0.2em] text-[#7BD3E2] inline-flex items-center gap-1.5">
                <MapPin className="w-3.5 h-3.5" />
                {t.deck.availableLocations(filteredLocations.length, LOCATIONS.length)}
              </p>
            </div>

            {filteredLocations.length === 0 ? (
              <div className="rounded-xl bg-[#080D14]/70 border border-[#56B8C9]/14 p-8 text-center text-xs text-[#93A6B8]">
                {t.deck.noResults(searchQuery)}
              </div>
            ) : (
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3">
                {filteredLocations.map((loc) => (
                  <button
                    key={loc.id}
                    type="button"
                    onClick={() => setSelectedLocationId(loc.id)}
                    className="group text-left rounded-xl overflow-hidden bg-[#080D14] border border-[#56B8C9]/20 hover:border-[#D8A856]/70 transition-all hover:-translate-y-0.5 focus:outline-none"
                  >
                    <div className="relative aspect-[2/3] overflow-hidden">
                      <LocationPosterArt
                        cardId={loc.id}
                        customUrl={customArtUrls[loc.id]}
                      />
                      <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#050910] via-[#050910]/88 to-transparent p-2.5 pt-9">
                        <span className="font-mono-code text-[10px] font-semibold uppercase tracking-wider text-[#F6CE82] block">
                          {loc.categoryLabel}
                        </span>
                        <p className="font-display text-sm font-bold text-white leading-snug mt-0.5">
                          {loc.name}
                        </p>
                        <span className="text-[11px] text-[#B5C6D6] block mt-0.5">
                          {t.deck.rolesCount(loc.roles.length)}
                        </span>
                      </div>
                    </div>
                  </button>
                ))}
              </div>
            )}
          </section>
        </div>
      </div>

      {/* Read-Only Location Detail Lightbox */}
      {selectedLocation && (
        <div
          className="fixed inset-0 z-60 bg-black/86 backdrop-blur-xs flex items-center justify-center p-4"
          onClick={() => setSelectedLocationId(null)}
        >
          <div
            className="w-full max-w-2xl deco-panel rounded-2xl overflow-hidden shadow-2xl max-h-[88dvh] flex flex-col sm:flex-row"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="sm:w-56 shrink-0 bg-[#050910]">
              <div className="aspect-[2/3] w-44 sm:w-full mx-auto">
                <LocationPosterArt
                  cardId={selectedLocation.id}
                  customUrl={customArtUrls[selectedLocation.id]}
                />
              </div>
            </div>

            <div className="flex-1 p-5 overflow-y-auto flex flex-col">
              <div className="flex items-start justify-between gap-2 mb-3">
                <div>
                  <span className="font-mono-code text-[10px] font-bold uppercase tracking-[0.18em] text-[#F6CE82]">
                    {selectedLocation.categoryLabel} ·{' '}
                    {selectedLocation.pack === 'principal'
                      ? t.deck.packMain
                      : t.deck.packExpansion}
                  </span>
                  <h3 className="font-display text-xl font-bold text-white mt-0.5">
                    {selectedLocation.name}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setSelectedLocationId(null)}
                  aria-label={t.deck.closeAria}
                  className="p-1.5 rounded-lg text-[#93A6B8] hover:text-white hover:bg-[#142030]"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <p className="font-mono-code text-[10px] uppercase tracking-[0.18em] text-[#7BD3E2] mb-2">
                {t.deck.rolesOfLocation(selectedLocation.roles.length)}
              </p>

              <ul className="space-y-2">
                {selectedLocation.roles.map((role) => (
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

      {/* Read-Only Infiltrado Card Lightbox */}
      {showSpyPreview && (
        <div
          className="fixed inset-0 z-60 bg-black/86 backdrop-blur-xs flex items-center justify-center p-4"
          onClick={() => setShowSpyPreview(false)}
        >
          <div
            className="w-full max-w-sm deco-panel rounded-2xl overflow-hidden shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative aspect-[2/3] w-full">
              <LocationPosterArt
                cardId={SPY_CARD_ID}
                customUrl={customArtUrls[SPY_CARD_ID]}
              />
              <button
                type="button"
                onClick={() => setShowSpyPreview(false)}
                aria-label={t.deck.closeAria}
                className="absolute top-3 right-3 p-2 rounded-xl bg-[#0A0405]/85 border border-[#E2554D]/45 text-white hover:bg-[#C93830]"
              >
                <X className="w-4 h-4" />
              </button>
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#0A0405] via-[#0A0405]/92 to-transparent p-5 pt-14">
                <p className="font-mono-code text-[11px] font-bold uppercase tracking-[0.18em] text-[#FF9B93]">
                  {t.deck.secretRole}
                </p>
                <h3 className="font-display text-2xl font-bold text-white mt-0.5">
                  {t.infiltrator}
                </h3>
                <p className="text-xs text-[#F5E8E7] mt-1.5 leading-relaxed">
                  {t.infiltratorDesc}
                </p>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
