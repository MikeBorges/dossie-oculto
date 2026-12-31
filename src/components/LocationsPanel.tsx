import React, { useMemo, useState } from 'react';
import {
  Search,
  LayoutGrid,
  List,
  Eye,
  Crosshair,
  X,
  RotateCcw,
} from 'lucide-react';
import { LOCATIONS } from '../data/locations';
import { useLanguage } from '../i18n/LanguageContext';
import { getLocalizedLocation, type LocalizedLocation } from '../i18n/locationsI18n';
import { LocationPosterArt } from './LocationPosterArt';

interface LocationsPanelProps {
  enabledLocationIds: string[];
  customArtUrls: Record<string, string>;
  isSpy: boolean;
  canSpyGuess: boolean;
  onSpyGuessLocation: (locationId: string) => void;
}

export const LocationsPanel: React.FC<LocationsPanelProps> = ({
  enabledLocationIds,
  customArtUrls,
  isSpy,
  canSpyGuess,
  onSpyGuessLocation,
}) => {
  const { lang, t } = useLanguage();
  const [search, setSearch] = useState('');
  const [viewMode, setViewMode] = useState<'list' | 'cards'>('cards');
  const [ruledOut, setRuledOut] = useState<Record<string, boolean>>({});
  const [inspectLocationId, setInspectLocationId] = useState<string | null>(null);
  const [guessMode, setGuessMode] = useState(false);
  const [confirmGuessLocId, setConfirmGuessLocId] = useState<string | null>(null);

  const activeLocations = useMemo(() => {
    const activeSet = new Set(enabledLocationIds);
    return LOCATIONS.filter((loc) => activeSet.has(loc.id)).map((loc) =>
      getLocalizedLocation(loc, lang)
    );
  }, [enabledLocationIds, lang]);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    if (!q) return activeLocations;
    return activeLocations.filter(
      (loc) =>
        loc.name.toLowerCase().includes(q) ||
        loc.categoryLabel.toLowerCase().includes(q)
    );
  }, [activeLocations, search]);

  const inspectLocation: LocalizedLocation | null = useMemo(
    () =>
      inspectLocationId
        ? activeLocations.find((l) => l.id === inspectLocationId) ?? null
        : null,
    [activeLocations, inspectLocationId]
  );

  const confirmGuessLoc: LocalizedLocation | null = useMemo(
    () =>
      confirmGuessLocId
        ? activeLocations.find((l) => l.id === confirmGuessLocId) ?? null
        : null,
    [activeLocations, confirmGuessLocId]
  );

  const ruledOutCount = Object.values(ruledOut).filter(Boolean).length;

  const toggleRuledOut = (id: string) => {
    setRuledOut((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <div className="flex flex-col h-full">
      {/* Panel Header */}
      <div className="flex items-center justify-between gap-2 mb-3">
        <div>
          <h2 className="font-display text-lg font-semibold text-[#EDF2F4]">
            {t.locations.title} ({activeLocations.length})
          </h2>
          <p className="text-xs text-[#93A6B8]">
            {guessMode ? t.locations.subtitleGuess : t.locations.subtitleNormal}
          </p>
        </div>

        <div className="flex items-center gap-1 bg-[#080D14] p-1 rounded-xl border border-[#56B8C9]/18 shrink-0">
          <button
            type="button"
            onClick={() => setViewMode('list')}
            aria-label={t.locations.listViewAria}
            className={`p-1.5 rounded-lg transition-colors ${
              viewMode === 'list'
                ? 'bg-[#142030] text-[#7BD3E2]'
                : 'text-[#93A6B8]/70 hover:text-[#EDF2F4]'
            }`}
          >
            <List className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={() => setViewMode('cards')}
            aria-label={t.locations.cardsViewAria}
            className={`p-1.5 rounded-lg transition-colors ${
              viewMode === 'cards'
                ? 'bg-[#142030] text-[#7BD3E2]'
                : 'text-[#93A6B8]/70 hover:text-[#EDF2F4]'
            }`}
          >
            <LayoutGrid className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Infiltrado Guess Action Banner */}
      {isSpy && canSpyGuess && (
        <div className="mb-3 rounded-xl bg-[#C9433B]/15 border border-[#C9433B]/40 p-3 flex items-center justify-between gap-3">
          <div className="min-w-0">
            <p className="text-xs font-semibold text-[#EDF2F4]">
              {guessMode ? t.locations.selectSecretBelow : t.locations.figuredItOut}
            </p>
            <p className="text-[11px] text-[#C7B7B5]">
              {guessMode ? t.locations.guessHintActive : t.locations.guessHintIdle}
            </p>
          </div>
          <button
            id="btn-toggle-spy-guess"
            type="button"
            onClick={() => setGuessMode((v) => !v)}
            className={`shrink-0 px-3 py-2 rounded-lg text-xs font-semibold inline-flex items-center gap-1.5 transition-colors ${
              guessMode
                ? 'bg-[#142030] text-[#EDF2F4]'
                : 'bg-[#C9433B] text-[#EDF2F4] hover:bg-[#D85048]'
            }`}
          >
            <Crosshair className="w-3.5 h-3.5" />
            {guessMode ? t.locations.cancel : t.locations.guessLocation}
          </button>
        </div>
      )}

      {/* Search + Clear Marks */}
      <div className="flex items-center gap-2 mb-3">
        <div className="relative flex-1">
          <Search className="w-4 h-4 text-[#93A6B8]/55 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            type="search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder={t.locations.searchPlaceholder}
            className="w-full rounded-xl bg-[#080D14] border border-[#56B8C9]/18 pl-9 pr-3 py-2 text-sm text-[#EDF2F4] placeholder:text-[#93A6B8]/45 focus:outline-none focus:border-[#56B8C9]"
          />
        </div>
        {ruledOutCount > 0 && (
          <button
            type="button"
            onClick={() => setRuledOut({})}
            title={t.locations.clearMarks(ruledOutCount)}
            className="p-2 rounded-xl bg-[#080D14] border border-[#56B8C9]/18 text-[#93A6B8] hover:text-[#EDF2F4]"
          >
            <RotateCcw className="w-4 h-4" />
          </button>
        )}
      </div>

      {/* Locations List or 2:3 Cards Grid */}
      {filtered.length === 0 ? (
        <p className="text-xs text-[#93A6B8] text-center py-6">
          {t.locations.noResults(search)}
        </p>
      ) : viewMode === 'list' ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
          {filtered.map((loc) => {
            const isMarked = Boolean(ruledOut[loc.id]);
            return (
              <div
                key={loc.id}
                className={`flex items-center justify-between gap-2 rounded-xl px-3 py-2.5 border transition-colors ${
                  guessMode
                    ? 'bg-[#142030] border-[#C9433B]/50 hover:border-[#C9433B]'
                    : isMarked
                      ? 'bg-[#080D14]/45 border-[#56B8C9]/8 opacity-45'
                      : 'bg-[#080D14]/85 border-[#56B8C9]/14 hover:border-[#56B8C9]/40'
                }`}
              >
                <button
                  type="button"
                  onClick={() =>
                    guessMode ? setConfirmGuessLocId(loc.id) : toggleRuledOut(loc.id)
                  }
                  className="flex-1 flex items-center gap-2.5 text-left min-w-0"
                >
                  <span
                    className={`text-sm font-medium truncate ${
                      isMarked && !guessMode
                        ? 'line-through text-[#93A6B8]'
                        : 'text-[#EDF2F4]'
                    }`}
                  >
                    {loc.name}
                  </span>
                </button>

                <button
                  type="button"
                  onClick={() => setInspectLocationId(loc.id)}
                  aria-label={t.locations.viewRolesAria}
                  className="p-1.5 rounded-lg text-[#93A6B8]/75 hover:text-[#7BD3E2] hover:bg-[#142030] shrink-0"
                >
                  <Eye className="w-3.5 h-3.5" />
                </button>
              </div>
            );
          })}
        </div>
      ) : (
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
          {filtered.map((loc) => {
            const isMarked = Boolean(ruledOut[loc.id]);
            return (
              <div
                key={loc.id}
                onClick={() =>
                  guessMode ? setConfirmGuessLocId(loc.id) : toggleRuledOut(loc.id)
                }
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    if (guessMode) setConfirmGuessLocId(loc.id);
                    else toggleRuledOut(loc.id);
                  }
                }}
                className={`relative aspect-[2/3] rounded-xl overflow-hidden border transition-all ${
                  guessMode
                    ? 'border-[#C9433B]/75 ring-1 ring-[#C9433B]/45'
                    : isMarked
                      ? 'border-[#56B8C9]/10 opacity-35 grayscale'
                      : 'border-[#56B8C9]/22 hover:border-[#56B8C9]/65'
                }`}
              >
                <LocationPosterArt
                  cardId={loc.id}
                  customUrl={customArtUrls[loc.id]}
                  showFrameLabel
                />
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    setInspectLocationId(loc.id);
                  }}
                  aria-label={t.locations.viewRolesAria}
                  className="absolute top-2 right-2 p-1.5 rounded-lg bg-[#080D14]/85 border border-[#56B8C9]/25 text-[#EDF2F4]/90 hover:text-[#7BD3E2]"
                >
                  <Eye className="w-3.5 h-3.5" />
                </button>
              </div>
            );
          })}
        </div>
      )}

      {/* Inspect Location 2:3 Lightbox */}
      {inspectLocation && (
        <div
          className="fixed inset-0 z-50 bg-black/84 backdrop-blur-xs flex items-center justify-center p-4"
          onClick={() => setInspectLocationId(null)}
        >
          <div
            className="w-full max-w-sm deco-panel rounded-2xl overflow-hidden shadow-2xl max-h-[90dvh] flex flex-col"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative aspect-[2/3] max-h-[44dvh] w-full bg-[#080D14] shrink-0">
              <LocationPosterArt
                cardId={inspectLocation.id}
                customUrl={customArtUrls[inspectLocation.id]}
              />
              <button
                type="button"
                onClick={() => setInspectLocationId(null)}
                aria-label={t.locations.close}
                className="absolute top-3 right-3 p-2 rounded-full bg-[#080D14]/85 border border-[#56B8C9]/25 text-[#EDF2F4]"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="p-4 flex-1 overflow-y-auto">
              <p className="font-mono-code text-[10px] uppercase tracking-[0.2em] text-[#7BD3E2]">
                {inspectLocation.categoryLabel}
              </p>
              <h3 className="font-display text-xl font-bold text-[#EDF2F4] mt-0.5">
                {inspectLocation.name}
              </h3>
              <p className="text-xs text-[#93A6B8] mt-1">{inspectLocation.tagline}</p>

              <div className="mt-3 pt-3 border-t border-[#56B8C9]/16">
                <p className="font-mono-code text-[10px] uppercase tracking-wider text-[#D8A856] mb-2">
                  {t.locations.rolesPossible(inspectLocation.roles.length)}
                </p>
                <ul className="space-y-1.5 max-h-48 overflow-y-auto pr-1">
                  {inspectLocation.roles.map((role) => (
                    <li
                      key={role.name}
                      className="text-[11px] bg-[#080D14]/90 px-2.5 py-2 rounded-lg border border-[#56B8C9]/14 leading-relaxed"
                    >
                      <span className="font-semibold text-[#EDF2F4]">{role.name}:</span>{' '}
                      <span className="text-[#93A6B8]">{role.description}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Infiltrado Guess Confirmation Dialog */}
      {confirmGuessLoc && (
        <div
          className="fixed inset-0 z-50 bg-black/82 backdrop-blur-xs flex items-center justify-center p-4"
          onClick={() => setConfirmGuessLocId(null)}
        >
          <div
            className="w-full max-w-sm deco-panel rounded-2xl p-5 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <p className="font-mono-code text-[10px] uppercase tracking-[0.2em] text-[#EB7B73]">
              {t.locations.confirmModalEyebrow}
            </p>
            <h3 className="font-display text-xl font-bold text-[#EDF2F4] mt-1">
              {confirmGuessLoc.name}?
            </h3>
            <p className="text-xs text-[#93A6B8] mt-2 leading-relaxed">
              {t.locations.confirmModalBody}
            </p>

            <div className="flex items-center justify-end gap-2.5 mt-5">
              <button
                type="button"
                onClick={() => setConfirmGuessLocId(null)}
                className="px-4 py-2.5 rounded-xl bg-[#142030] text-[#EDF2F4] text-xs font-semibold"
              >
                {t.locations.back}
              </button>
              <button
                type="button"
                onClick={() => {
                  const id = confirmGuessLoc.id;
                  setConfirmGuessLocId(null);
                  setGuessMode(false);
                  onSpyGuessLocation(id);
                }}
                className="px-4 py-2.5 rounded-xl bg-[#C9433B] text-[#EDF2F4] text-xs font-semibold hover:bg-[#D85048]"
              >
                {t.locations.confirmGuess}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
