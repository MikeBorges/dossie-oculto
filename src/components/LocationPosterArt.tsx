import React from 'react';
import {
  DEFAULT_CARD_BACK_ART,
  DEFAULT_SPY_ART,
  LOCATION_BY_ID,
} from '../data/locations';
import { useLanguage } from '../i18n/LanguageContext';
import { getLocalizedLocation } from '../i18n/locationsI18n';
import type { LocationScenario } from '../types/game';

interface LocationPosterArtProps {
  cardId: string;
  customUrl?: string;
  className?: string;
  showFrameLabel?: boolean;
}

/**
 * Renders any 2:3 card face (one of the 30 scenarios, Infiltrator card, or Card Back).
 * Priority:
 * 1) User-uploaded 2:3 artwork (IndexedDB or Supabase Storage URL)
 * 2) Generated high-res vintage artwork in /public/cards/
 * 3) Handcrafted mid-century geometric travel poster SVG unique to each scenario
 */
export const LocationPosterArt: React.FC<LocationPosterArtProps> = ({
  cardId,
  customUrl,
  className = '',
  showFrameLabel = false,
}) => {
  const { lang, t } = useLanguage();
  const [failedSrc, setFailedSrc] = React.useState<string | null>(null);

  if (cardId === 'card-back') {
    const src = customUrl || DEFAULT_CARD_BACK_ART;
    return (
      <div className={`relative w-full h-full overflow-hidden bg-[#161513] ${className}`}>
        <img
          src={src}
          alt={t.card.sealedDossier}
          className="w-full h-full object-cover select-none pointer-events-none"
          draggable={false}
        />
      </div>
    );
  }

  if (cardId === 'spy') {
    const src = customUrl || DEFAULT_SPY_ART;
    return (
      <div className={`relative w-full h-full overflow-hidden bg-[#171412] ${className}`}>
        <img
          src={src}
          alt={t.infiltrator}
          className="w-full h-full object-cover select-none pointer-events-none"
          draggable={false}
        />
      </div>
    );
  }

  const baseLocation = LOCATION_BY_ID[cardId];
  const location = baseLocation ? getLocalizedLocation(baseLocation, lang) : undefined;
  const resolvedImage = customUrl || baseLocation?.defaultArtUrl;

  if (resolvedImage && failedSrc !== resolvedImage) {
    return (
      <div className={`relative w-full h-full overflow-hidden bg-[#1b1916] ${className}`}>
        <img
          src={resolvedImage}
          alt={location?.name ?? t.card.secretLocation}
          onError={() => setFailedSrc(resolvedImage)}
          className="w-full h-full object-cover select-none pointer-events-none"
          draggable={false}
        />
        {showFrameLabel && location && (
          <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#05080F] via-[#05080F]/90 to-transparent px-3 pb-3 pt-12">
            <span className="block font-mono-code text-[11px] font-bold tracking-[0.14em] text-[#9CE7F5]">
              {location.categoryLabel.toUpperCase()}
            </span>
            <span className="block font-display text-[15px] font-bold text-white leading-snug mt-0.5 drop-shadow">
              {location.name}
            </span>
          </div>
        )}
      </div>
    );
  }

  if (!location) {
    return <div className={`w-full h-full bg-[#1E1C19] ${className}`} />;
  }

  return (
    <div className={`relative w-full h-full overflow-hidden select-none ${className}`}>
      <MidCenturyPosterSvg location={location} />
      {showFrameLabel && (
        <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#12110F]/95 via-[#12110F]/60 to-transparent px-3 pb-3 pt-10">
          <span className="block font-mono-code text-[10px] tracking-[0.18em] text-[#C99A49]">
            {location.categoryLabel.toUpperCase()}
          </span>
          <span className="block font-display text-sm font-semibold text-[#F2ECE1] leading-tight mt-0.5">
            {location.name}
          </span>
        </div>
      )}
    </div>
  );
};

function MidCenturyPosterSvg({ location }: { location: LocationScenario }) {
  const [bg, accent, cream] = location.palette;

  return (
    <svg
      viewBox="0 0 240 360"
      className="w-full h-full block"
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      aria-label={location.name}
    >
      {/* Archival cream border frame */}
      <rect width="240" height="360" fill={cream} />
      <rect x="10" y="10" width="220" height="340" fill={bg} />

      {/* Subtle architectural corner lines */}
      <rect
        x="18"
        y="18"
        width="204"
        height="324"
        fill="none"
        stroke={accent}
        strokeOpacity="0.4"
        strokeWidth="1"
      />

      {/* Atmospheric backdrop glow circle */}
      <circle cx="120" cy="145" r="76" fill={accent} fillOpacity="0.16" />
      <circle cx="120" cy="145" r="52" fill={cream} fillOpacity="0.1" />

      {/* Unique geometric poster motif per scenario */}
      <g>{renderMotif(location.motif, accent, cream, bg)}</g>

      {/* Subtle horizon divider */}
      <line x1="34" y1="252" x2="206" y2="252" stroke={accent} strokeOpacity="0.55" strokeWidth="1" />

      {/* Dossier index stamp */}
      <text
        x="120"
        y="44"
        textAnchor="middle"
        fill={cream}
        fillOpacity="0.72"
        fontSize="9"
        fontFamily="JetBrains Mono, monospace"
        letterSpacing="3"
      >
        ARQUIVO Nº {String(location.number).padStart(2, '0')}
      </text>

      {/* Decorative brass diamond */}
      <polygon points="120,247 125,252 120,257 115,252" fill={accent} />
    </svg>
  );
}

function renderMotif(
  motif: LocationScenario['motif'],
  accent: string,
  cream: string,
  bg: string
) {
  switch (motif) {
    case 'prison':
      return (
        <>
          <rect x="64" y="84" width="112" height="148" fill="none" stroke={cream} strokeWidth="2.5" />
          {[84, 102, 120, 138, 156].map((x) => (
            <line key={x} x1={x} y1="84" x2={x} y2="232" stroke={cream} strokeWidth="3" />
          ))}
          <rect x="60" y="138" width="120" height="16" fill={accent} />
          <circle cx="120" cy="146" r="5" fill={bg} />
        </>
      );
    case 'hospital':
      return (
        <>
          <circle cx="120" cy="150" r="58" fill={cream} fillOpacity="0.92" />
          <rect x="108" y="112" width="24" height="76" rx="3" fill={accent} />
          <rect x="82" y="138" width="76" height="24" rx="3" fill={accent} />
          <path d="M40 225 H88 L100 202 L114 238 L128 196 L140 225 H200" fill="none" stroke={cream} strokeWidth="2.5" />
        </>
      );
    case 'restaurant':
      return (
        <>
          <path d="M62 192 C62 146 178 146 178 192 Z" fill={accent} />
          <circle cx="120" cy="142" r="9" fill={cream} />
          <rect x="52" y="194" width="136" height="8" rx="4" fill={cream} />
          <path d="M90 100 Q96 86 90 74 M120 94 Q126 80 120 68 M150 100 Q156 86 150 74" fill="none" stroke={cream} strokeWidth="2" strokeOpacity="0.7" />
        </>
      );
    case 'supermarket':
      return (
        <>
          <path d="M62 114 H80 L94 186 H166 L180 128 H84" fill="none" stroke={cream} strokeWidth="3.5" strokeLinejoin="round" />
          <circle cx="106" cy="204" r="9" fill={accent} />
          <circle cx="154" cy="204" r="9" fill={accent} />
          <rect x="104" y="138" width="22" height="36" fill={accent} fillOpacity="0.85" />
          <rect x="132" y="148" width="24" height="26" fill={cream} fillOpacity="0.8" />
        </>
      );
    case 'garage':
      return (
        <>
          <circle cx="120" cy="150" r="52" fill="none" stroke={accent} strokeWidth="10" strokeDasharray="16 8" />
          <circle cx="120" cy="150" r="26" fill={cream} />
          <circle cx="120" cy="150" r="10" fill={bg} />
          <rect x="114" y="78" width="12" height="144" rx="4" fill={cream} fillOpacity="0.22" transform="rotate(45 120 150)" />
        </>
      );
    case 'mall':
      return (
        <>
          <path d="M56 226 V126 L120 82 L184 126 V226 Z" fill="none" stroke={cream} strokeWidth="2.5" />
          <path d="M84 226 V154 A36 36 0 0 1 156 154 V226" fill={accent} fillOpacity="0.82" />
          <line x1="56" y1="154" x2="184" y2="154" stroke={cream} strokeWidth="2" />
          <line x1="120" y1="82" x2="120" y2="226" stroke={bg} strokeWidth="2.5" />
        </>
      );
    case 'stadium':
      return (
        <>
          <ellipse cx="120" cy="170" rx="74" ry="44" fill="none" stroke={cream} strokeWidth="3" />
          <ellipse cx="120" cy="170" rx="48" ry="26" fill={accent} fillOpacity="0.3" stroke={accent} strokeWidth="2" />
          <line x1="120" y1="126" x2="120" y2="214" stroke={cream} strokeWidth="2" />
          <circle cx="120" cy="170" r="10" fill="none" stroke={cream} strokeWidth="2" />
          <line x1="68" y1="112" x2="86" y2="132" stroke={accent} strokeWidth="3" />
          <line x1="172" y1="112" x2="154" y2="132" stroke={accent} strokeWidth="3" />
        </>
      );
    case 'amusement':
      return (
        <>
          <circle cx="120" cy="146" r="56" fill="none" stroke={cream} strokeWidth="3" />
          <circle cx="120" cy="146" r="34" fill="none" stroke={accent} strokeWidth="2" />
          {[0, 45, 90, 135].map((deg) => (
            <line
              key={deg}
              x1="120"
              y1="90"
              x2="120"
              y2="202"
              stroke={cream}
              strokeWidth="1.5"
              transform={`rotate(${deg} 120 146)`}
            />
          ))}
          <path d="M90 226 L120 146 L150 226" fill="none" stroke={accent} strokeWidth="4" />
          <circle cx="120" cy="146" r="7" fill={cream} />
        </>
      );
    case 'rock':
      return (
        <>
          <polygon points="132,76 84,158 118,158 104,228 162,140 124,140" fill={accent} />
          <circle cx="120" cy="152" r="64" fill="none" stroke={cream} strokeOpacity="0.45" strokeWidth="1.5" strokeDasharray="6 6" />
        </>
      );
    case 'cinema':
      return (
        <>
          <circle cx="96" cy="120" r="24" fill="none" stroke={cream} strokeWidth="3" />
          <circle cx="148" cy="120" r="24" fill="none" stroke={cream} strokeWidth="3" />
          <circle cx="96" cy="120" r="6" fill={accent} />
          <circle cx="148" cy="120" r="6" fill={accent} />
          <rect x="76" y="148" width="90" height="52" rx="6" fill={accent} />
          <polygon points="166,162 200,144 200,204 166,186" fill={cream} fillOpacity="0.85" />
        </>
      );
    case 'gym':
      return (
        <>
          <rect x="52" y="144" width="136" height="12" rx="4" fill={cream} />
          <rect x="64" y="114" width="16" height="72" rx="4" fill={accent} />
          <rect x="160" y="114" width="16" height="72" rx="4" fill={accent} />
          <rect x="46" y="126" width="12" height="48" rx="3" fill={cream} fillOpacity="0.8" />
          <rect x="182" y="126" width="12" height="48" rx="3" fill={cream} fillOpacity="0.8" />
        </>
      );
    case 'studio':
      return (
        <>
          <rect x="62" y="138" width="116" height="82" rx="4" fill={cream} />
          <polygon points="62,138 178,138 172,110 56,110" fill={accent} />
          <line x1="84" y1="110" x2="96" y2="138" stroke={bg} strokeWidth="6" />
          <line x1="116" y1="110" x2="128" y2="138" stroke={bg} strokeWidth="6" />
          <line x1="148" y1="110" x2="160" y2="138" stroke={bg} strokeWidth="6" />
          <line x1="76" y1="168" x2="164" y2="168" stroke={bg} strokeWidth="2" />
          <line x1="76" y1="192" x2="140" y2="192" stroke={bg} strokeWidth="2" />
        </>
      );
    case 'library':
      return (
        <>
          <rect x="58" y="96" width="22" height="128" rx="2" fill={accent} />
          <rect x="86" y="108" width="24" height="116" rx="2" fill={cream} fillOpacity="0.9" />
          <rect x="116" y="88" width="26" height="136" rx="2" fill={accent} fillOpacity="0.72" />
          <rect x="148" y="114" width="22" height="110" rx="2" fill={cream} fillOpacity="0.78" transform="rotate(-7 159 170)" />
          <line x1="48" y1="226" x2="192" y2="226" stroke={cream} strokeWidth="3" />
        </>
      );
    case 'farm':
      return (
        <>
          <circle cx="164" cy="108" r="22" fill={accent} />
          <polygon points="58,154 120,104 182,154 170,224 70,224" fill={cream} fillOpacity="0.92" />
          <rect x="102" y="172" width="36" height="52" fill={bg} />
          <line x1="102" y1="172" x2="138" y2="224" stroke={accent} strokeWidth="2.5" />
          <line x1="138" y1="172" x2="102" y2="224" stroke={accent} strokeWidth="2.5" />
        </>
      );
    case 'hotel':
      return (
        <>
          <circle cx="120" cy="122" r="26" fill="none" stroke={accent} strokeWidth="7" />
          <rect x="115" y="148" width="10" height="74" fill={cream} />
          <rect x="125" y="186" width="22" height="9" fill={accent} />
          <rect x="125" y="204" width="16" height="9" fill={accent} />
          <circle cx="120" cy="122" r="8" fill={cream} />
        </>
      );
    case 'train':
      return (
        <>
          <rect x="78" y="92" width="84" height="106" rx="18" fill={cream} />
          <rect x="92" y="108" width="56" height="36" rx="6" fill={bg} />
          <circle cx="98" cy="172" r="8" fill={accent} />
          <circle cx="142" cy="172" r="8" fill={accent} />
          <line x1="74" y1="226" x2="96" y2="198" stroke={accent} strokeWidth="4" />
          <line x1="166" y1="226" x2="144" y2="198" stroke={accent} strokeWidth="4" />
          <line x1="80" y1="214" x2="160" y2="214" stroke={cream} strokeWidth="3" />
        </>
      );
    case 'wedding':
      return (
        <>
          <circle cx="102" cy="154" r="36" fill="none" stroke={accent} strokeWidth="6" />
          <circle cx="138" cy="154" r="36" fill="none" stroke={cream} strokeWidth="6" />
          <polygon points="120,92 130,108 120,120 110,108" fill={cream} />
        </>
      );
    default:
      return (
        <>
          <polygon points="120,86 172,150 120,214 68,150" fill="none" stroke={accent} strokeWidth="3" />
          <circle cx="120" cy="150" r="24" fill={cream} />
        </>
      );
  }
}
