import React, { useState } from 'react';
import { ServiceIconKey } from '../data/siteData';

/**
 * Consistent single-stroke architectural line-icon family (1.5px stroke)
 * across all eight crane rental and heavy lifting services.
 */
export function ServiceLineIcon({
  type,
  className = 'w-5 h-5',
}: {
  type: ServiceIconKey;
  className?: string;
}) {
  const props = {
    viewBox: '0 0 24 24',
    fill: 'none',
    stroke: 'currentColor',
    strokeWidth: 1.5,
    strokeLinecap: 'square' as const,
    strokeLinejoin: 'miter' as const,
    className,
    'aria-hidden': true,
  };

  switch (type) {
    case 'construction':
      return (
        <svg {...props}>
          <path d="M4 21h16" />
          <path d="M7 21V4l12 4" />
          <path d="M7 9h8" />
          <path d="M17 7.4V14" />
          <rect x="14" y="14" width="6" height="4" />
        </svg>
      );
    case 'machinery':
      return (
        <svg {...props}>
          <path d="M12 3v5" />
          <path d="M9 8h6l3 4H6l3-4Z" />
          <rect x="5" y="12" width="14" height="7" />
          <circle cx="12" cy="15.5" r="1.5" />
          <path d="M3 21h18" />
        </svg>
      );
    case 'loading':
      return (
        <svg {...props}>
          <path d="M3 18h14" />
          <circle cx="6.5" cy="19.5" r="1.5" />
          <circle cx="14.5" cy="19.5" r="1.5" />
          <path d="M17 18h4v-4l-2-2h-2" />
          <path d="M10 3v5" />
          <rect x="6" y="8" width="8" height="6" />
        </svg>
      );
    case 'structural':
      return (
        <svg {...props}>
          <path d="M3 19h18" />
          <path d="M5 19V7h14v12" />
          <path d="M5 13h14" />
          <path d="M5 7l7 6 7-6" />
          <path d="M12 3v4" />
        </svg>
      );
    case 'relocation':
      return (
        <svg {...props}>
          <rect x="4" y="10" width="7" height="7" />
          <path d="M7.5 10V5h9v5" />
          <path d="M14 14h6m-2-2 2 2-2 2" />
          <path d="M3 20h18" />
        </svg>
      );
    case 'infrastructure':
      return (
        <svg {...props}>
          <path d="M2 13h20" />
          <path d="M6 13v7M18 13v7" />
          <path d="M6 13c2-4 10-4 12 0" />
          <path d="M12 4v6" />
          <path d="M9 10h6" />
        </svg>
      );
    case 'warehouse':
      return (
        <svg {...props}>
          <path d="M3 10 12 4l9 6v10H3V10Z" />
          <path d="M8 20v-7h8v7" />
          <path d="M12 9v4" />
        </svg>
      );
    case 'positioning':
      return (
        <svg {...props}>
          <path d="M12 3v4" />
          <path d="M8 7h8v6H8V7Z" />
          <path d="M4 18h16" />
          <path d="M12 13v5" />
          <path d="M9.5 15.5 12 18l2.5-2.5" />
        </svg>
      );
  }
}

/**
 * Brand architectural monogram mark inspired by a diagonal crane boom and plumb line.
 */
export function BrandMark({ className = 'w-7 h-7' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 32 32"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      <rect x="1.5" y="1.5" width="29" height="29" stroke="currentColor" strokeWidth="1.2" opacity="0.55" />
      <path d="M7 25V9L25 5" stroke="#B69E6E" strokeWidth="2" />
      <path d="M7 14L20 6" stroke="currentColor" strokeWidth="1.2" opacity="0.7" />
      <path d="M22 6V19" stroke="#D4C09C" strokeWidth="1.4" />
      <path d="M19.5 19H24.5L22 23.5L19.5 19Z" fill="#B69E6E" />
      <path d="M5 25H13" stroke="currentColor" strokeWidth="1.8" />
    </svg>
  );
}

/**
 * Crane boom-inspired diagonal architectural divider between major sections.
 */
export function BoomDivider({
  tone = 'light',
  angleLabel = '42° BOOM AXIS',
}: {
  tone?: 'light' | 'dark' | 'champagne';
  angleLabel?: string;
}) {
  const strokeMain = tone === 'dark' ? '#D4C09C' : '#7C6E4C';
  const strokeAccent = '#B69E6E';
  const textCol = tone === 'dark' ? 'text-[#D4C09C]/75' : 'text-[#7C6E4C]';

  return (
    <div className="relative w-full overflow-hidden py-3 select-none" aria-hidden="true">
      <div className="max-w-[1440px] mx-auto px-6 lg:px-12 flex items-center gap-4">
        <span className={`font-mono-tech text-[11px] tracking-[0.18em] whitespace-nowrap ${textCol}`}>
          {angleLabel}
        </span>
        <svg className="w-full h-7 flex-1" viewBox="0 0 1000 28" preserveAspectRatio="none">
          <line x1="0" y1="14" x2="360" y2="14" stroke={strokeMain} strokeOpacity="0.3" strokeWidth="1" />
          <polyline
            points="360,14 410,4 455,24 500,4 545,24 590,14"
            fill="none"
            stroke={strokeAccent}
            strokeWidth="1.25"
          />
          <line x1="360" y1="4" x2="590" y2="4" stroke={strokeAccent} strokeOpacity="0.45" strokeWidth="0.8" />
          <line x1="360" y1="24" x2="590" y2="24" stroke={strokeAccent} strokeOpacity="0.45" strokeWidth="0.8" />
          <line x1="590" y1="14" x2="1000" y2="14" stroke={strokeMain} strokeOpacity="0.3" strokeWidth="1" />
        </svg>
        <span className={`font-mono-tech text-[11px] tracking-[0.14em] whitespace-nowrap hidden sm:inline ${textCol}`}>
          DATUM · 00
        </span>
      </div>
    </div>
  );
}

/**
 * Technical blueprint line illustration for Section 02 & Section 10.
 */
export function TechnicalCraneBlueprint({
  variant = 'elevation',
  className = 'w-full h-auto',
}: {
  variant?: 'elevation' | 'positioning' | 'faq';
  className?: string;
}) {
  if (variant === 'positioning') {
    return (
      <svg viewBox="0 0 420 180" fill="none" className={className} aria-hidden="true">
        {/* Measurement datum lines */}
        <line x1="16" y1="156" x2="404" y2="156" stroke="#7C6E4C" strokeWidth="1" strokeDasharray="3 4" />
        <line x1="68" y1="24" x2="68" y2="156" stroke="#B69E6E" strokeWidth="0.9" strokeOpacity="0.6" />
        {/* Crane base & diagonal boom */}
        <rect x="44" y="138" width="52" height="18" stroke="#755179" strokeWidth="1.4" />
        <line x1="68" y1="138" x2="292" y2="30" stroke="#755179" strokeWidth="1.8" />
        <line x1="78" y1="138" x2="292" y2="38" stroke="#B69E6E" strokeWidth="1.1" />
        {/* Lattice bracing */}
        <path d="M110 120l14-2 8-14 14-2 8-14 14-2 8-14 14-2 8-14" stroke="#B69E6E" strokeWidth="0.9" />
        {/* Lifting radius arc */}
        <path d="M168 156 A 100 100 0 0 0 132 76" stroke="#B69E6E" strokeWidth="1" strokeDasharray="4 3" />
        {/* Vertical hoist cable & suspended load */}
        <line x1="292" y1="30" x2="292" y2="96" stroke="#755179" strokeWidth="1.4" />
        <line x1="286" y1="96" x2="298" y2="96" stroke="#B69E6E" strokeWidth="1.6" />
        <path d="M292 96 L266 116 M292 96 L318 116" stroke="#7C6E4C" strokeWidth="1" />
        <rect x="260" y="116" width="64" height="24" stroke="#755179" strokeWidth="1.4" fill="#D4C09C" fillOpacity="0.22" />
        {/* Landing target guide */}
        <line x1="252" y1="156" x2="332" y2="156" stroke="#B69E6E" strokeWidth="2" />
        <line x1="292" y1="140" x2="292" y2="154" stroke="#B69E6E" strokeWidth="1" strokeDasharray="2 2" />
        {/* Coordinate labels */}
        <text x="150" y="148" fill="#7C6E4C" fontSize="9" fontFamily="IBM Plex Mono, monospace">
          WORKING RADIUS
        </text>
        <text x="304" y="72" fill="#755179" fontSize="9" fontFamily="IBM Plex Mono, monospace">
          PLUMB AXIS
        </text>
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 380 260" fill="none" className={className} aria-hidden="true">
      {/* Subtle architectural coordinate frame */}
      <rect x="8" y="8" width="364" height="244" stroke="#B69E6E" strokeOpacity="0.35" strokeWidth="1" />
      <line x1="8" y1="220" x2="372" y2="220" stroke="#7C6E4C" strokeOpacity="0.45" strokeWidth="1" />
      {/* Vertical tower mast */}
      <rect x="78" y="46" width="24" height="174" stroke="#755179" strokeWidth="1.4" />
      <path d="M78 66l24 18M102 66l-24 18M78 102l24 18M102 102l-24 18M78 138l24 18M102 138l-24 18M78 174l24 18M102 174l-24 18" stroke="#B69E6E" strokeWidth="0.9" />
      {/* Counter-jib & main boom */}
      <path d="M24 62L90 36L336 62" stroke="#755179" strokeWidth="1.5" />
      <line x1="24" y1="62" x2="336" y2="62" stroke="#755179" strokeWidth="1.5" />
      <rect x="28" y="62" width="24" height="16" fill="#755179" fillOpacity="0.18" stroke="#755179" strokeWidth="1.2" />
      {/* Trolley & hoist cables */}
      <rect x="242" y="62" width="22" height="8" fill="#B69E6E" />
      <line x1="249" y1="70" x2="249" y2="146" stroke="#755179" strokeWidth="1.2" />
      <line x1="257" y1="70" x2="257" y2="146" stroke="#755179" strokeWidth="1.2" />
      {/* Hook block & load frame */}
      <rect x="245" y="146" width="16" height="12" stroke="#B69E6E" strokeWidth="1.4" />
      <path d="M253 158 L226 178 M253 158 L280 178" stroke="#7C6E4C" strokeWidth="1" />
      <rect x="220" y="178" width="66" height="22" stroke="#755179" strokeWidth="1.4" fill="#D4C09C" fillOpacity="0.25" />
      {/* Dimension arrows */}
      <line x1="102" y1="236" x2="253" y2="236" stroke="#B69E6E" strokeWidth="1" />
      <circle cx="102" cy="236" r="2" fill="#B69E6E" />
      <circle cx="253" cy="236" r="2" fill="#B69E6E" />
      <text x="148" y="247" fill="#7C6E4C" fontSize="8.5" fontFamily="IBM Plex Mono, monospace">
        OPERATING REACH
      </text>
      <text x="20" y="26" fill="#7C6E4C" fontSize="8.5" fontFamily="IBM Plex Mono, monospace">
        SCHEMATIC · ILLUSTRATIVE ONLY
      </text>
    </svg>
  );
}

/**
 * Distinct animated blueprint overlay SVG for the 8 services in Section 03.
 */
export function ServiceSchematicOverlay({ serviceNumber }: { serviceNumber: string }) {
  return (
    <svg
      viewBox="0 0 220 110"
      fill="none"
      className="w-44 sm:w-52 h-auto text-[#D4C09C]"
      aria-hidden="true"
    >
      <rect x="1" y="1" width="218" height="108" stroke="currentColor" strokeOpacity="0.28" strokeWidth="1" />
      {serviceNumber === '01' && (
        <>
          <line x1="24" y1="92" x2="196" y2="92" stroke="currentColor" strokeOpacity="0.4" />
          <rect x="128" y="34" width="52" height="58" stroke="currentColor" strokeOpacity="0.55" />
          <line x1="44" y1="92" x2="112" y2="18" stroke="#B69E6E" strokeWidth="1.5" />
          <line x1="112" y1="18" x2="112" y2="54" stroke="#D4C09C" strokeWidth="1.2" strokeDasharray="3 2" />
          <rect x="98" y="54" width="28" height="14" stroke="#B69E6E" strokeWidth="1.3" />
        </>
      )}
      {serviceNumber === '02' && (
        <>
          <line x1="20" y1="22" x2="200" y2="22" stroke="#B69E6E" strokeWidth="1.4" />
          <line x1="110" y1="22" x2="110" y2="48" stroke="currentColor" strokeDasharray="3 2" />
          <path d="M110 48L82 62M110 48L138 62" stroke="#B69E6E" />
          <rect x="76" y="62" width="68" height="28" stroke="currentColor" strokeWidth="1.3" />
          <circle cx="110" cy="76" r="6" stroke="#B69E6E" />
        </>
      )}
      {serviceNumber === '03' && (
        <>
          <rect x="24" y="74" width="76" height="14" stroke="currentColor" strokeOpacity="0.6" />
          <circle cx="40" cy="92" r="4" stroke="currentColor" />
          <circle cx="84" cy="92" r="4" stroke="currentColor" />
          <path d="M62 60 Q112 18 162 64" stroke="#B69E6E" strokeWidth="1.3" strokeDasharray="4 3" />
          <rect x="136" y="68" width="54" height="22" stroke="#D4C09C" strokeWidth="1.3" />
        </>
      )}
      {serviceNumber === '04' && (
        <>
          <path d="M40 90V36H180V90" stroke="currentColor" strokeOpacity="0.45" />
          <polygon points="62,48 158,48 144,68 76,68" stroke="#B69E6E" strokeWidth="1.4" />
          <path d="M76 68L98 48L110 68L122 48L144 68" stroke="#D4C09C" strokeWidth="1" />
          <line x1="110" y1="14" x2="110" y2="48" stroke="#B69E6E" strokeDasharray="3 2" />
        </>
      )}
      {serviceNumber === '05' && (
        <>
          <rect x="26" y="58" width="44" height="32" stroke="currentColor" strokeOpacity="0.45" strokeDasharray="3 2" />
          <path d="M76 46 H142" stroke="#B69E6E" strokeWidth="1.5" />
          <path d="M135 40 L144 46 L135 52" stroke="#B69E6E" strokeWidth="1.5" />
          <rect x="148" y="58" width="46" height="32" stroke="#D4C09C" strokeWidth="1.4" />
        </>
      )}
      {serviceNumber === '06' && (
        <>
          <line x1="18" y1="62" x2="202" y2="62" stroke="#B69E6E" strokeWidth="1.6" />
          <rect x="46" y="62" width="14" height="34" stroke="currentColor" strokeOpacity="0.6" />
          <rect x="160" y="62" width="14" height="34" stroke="currentColor" strokeOpacity="0.6" />
          <line x1="80" y1="22" x2="80" y2="56" stroke="#D4C09C" strokeDasharray="3 2" />
          <line x1="140" y1="22" x2="140" y2="56" stroke="#D4C09C" strokeDasharray="3 2" />
        </>
      )}
      {serviceNumber === '07' && (
        <>
          <path d="M24 44 L110 20 L196 44 V92 H24 Z" stroke="currentColor" strokeOpacity="0.45" />
          <rect x="64" y="64" width="38" height="28" stroke="#B69E6E" strokeWidth="1.3" />
          <rect x="118" y="64" width="38" height="28" stroke="#D4C09C" strokeWidth="1.3" />
          <line x1="110" y1="20" x2="110" y2="56" stroke="#B69E6E" strokeDasharray="2 2" />
        </>
      )}
      {serviceNumber === '08' && (
        <>
          <line x1="110" y1="14" x2="110" y2="94" stroke="#B69E6E" strokeWidth="1" strokeDasharray="3 3" />
          <rect x="76" y="34" width="68" height="28" stroke="#D4C09C" strokeWidth="1.4" />
          <line x1="56" y1="84" x2="164" y2="84" stroke="currentColor" strokeWidth="1.4" />
          <path d="M104 68 L110 76 L116 68" stroke="#B69E6E" strokeWidth="1.4" />
        </>
      )}
    </svg>
  );
}

/**
 * Resilient editorial image component implementing the Zero-Broken-Image Policy.
 */
export function EditorialImage({
  src,
  alt,
  className = '',
  imgClassName = '',
  loading = 'lazy',
}: {
  src: string;
  alt: string;
  className?: string;
  imgClassName?: string;
  loading?: 'eager' | 'lazy';
}) {
  const [failed, setFailed] = useState(false);

  return (
    <div className={`relative overflow-hidden bg-[#462D4A] ${className}`}>
      {!failed ? (
        <img
          src={src}
          alt={alt}
          loading={loading}
          referrerPolicy="no-referrer"
          onError={() => setFailed(true)}
          className={`w-full h-full object-cover ${imgClassName}`}
        />
      ) : (
        <div className="w-full h-full min-h-[240px] bg-gradient-to-br from-[#462D4A] via-[#755179] to-[#2C1B30] flex flex-col items-center justify-center p-8 text-center">
          <BrandMark className="w-10 h-10 text-[#D4C09C] mb-3" />
          <span className="font-mono-tech text-xs tracking-wider text-[#D4C09C]/90 max-w-xs">
            {alt}
          </span>
        </div>
      )}
    </div>
  );
}
