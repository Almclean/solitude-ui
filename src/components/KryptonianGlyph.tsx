import type { SVGProps } from 'react';

export interface HouseOfElCrestProps extends SVGProps<SVGSVGElement> {
  size?: number;
  variant?: 'solar' | 'ice' | 'monochrome';
}

/**
 * Geometric pentagonal crest of the House of El (Byrne / Donner / Gunn synthesis).
 */
export function HouseOfElCrest({
  size = 44,
  variant = 'solar',
  className,
  ...rest
}: HouseOfElCrestProps) {
  const strokeColor =
    variant === 'ice'
      ? 'var(--accent-ice)'
      : variant === 'monochrome'
        ? 'currentColor'
        : 'var(--accent-solar)';
  const ribbonColor =
    variant === 'ice'
      ? 'var(--accent-ice-strong)'
      : variant === 'monochrome'
        ? 'currentColor'
        : 'var(--accent-rao)';

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 56"
      fill="none"
      aria-hidden="true"
      className={className}
      {...rest}
    >
      <polygon
        points="14,6 50,6 60,19 32,51 4,19"
        fill="color-mix(in oklab, var(--bg-elevated) 75%, transparent)"
        stroke={strokeColor}
        strokeWidth="3.2"
        strokeLinejoin="miter"
      />
      <polygon
        points="17,11 47,11 53,19 32,44 11,19"
        stroke="var(--border-crystal)"
        strokeWidth="1"
        fill="none"
      />
      <path
        d="M21 15 L45 15 L49 20 L25 22 L20 26 L44 27 L47 32 L32 42 L17 33 L21 29 L38 30 L40 27 L16 25 L14 20 Z"
        fill={ribbonColor}
        stroke={strokeColor}
        strokeWidth="1.1"
        strokeLinejoin="miter"
      />
    </svg>
  );
}

/**
 * Angular Kryptonian glyph segments mapped across A-Z and 0-9,
 * inspired by the Georg Brewer / Smallville cipher aesthetic.
 */
const GLYPH_PATHS: Record<string, string> = {
  A: 'M4 20 L12 4 L20 20 M7 14 L17 14 M12 4 L12 10',
  B: 'M5 4 L15 4 L19 8 L14 12 L19 16 L15 20 L5 20 Z M5 12 L14 12',
  C: 'M18 6 L9 4 L4 12 L9 20 L18 18 M12 9 L12 15',
  D: 'M5 4 L14 4 L20 12 L14 20 L5 20 Z M9 9 L15 12 L9 15',
  E: 'M18 4 L6 4 L4 12 L6 20 L18 20 M4 12 L15 12',
  F: 'M18 4 L6 4 L6 20 M6 12 L15 12 M12 4 L16 8',
  G: 'M18 6 L10 4 L4 12 L10 20 L18 16 L18 12 L12 12',
  H: 'M5 4 L5 20 M19 4 L19 20 M5 12 L19 12 M9 7 L15 17',
  I: 'M7 4 L17 4 M12 4 L12 20 M7 20 L17 20 M9 12 L15 12',
  J: 'M8 4 L18 4 L18 15 L12 20 L6 16',
  K: 'M5 4 L5 20 M19 4 L9 12 L19 20 M5 12 L9 12',
  L: 'M6 4 L6 20 L18 20 M6 14 L12 20',
  M: 'M4 20 L4 5 L12 13 L20 5 L20 20 M12 13 L12 20',
  N: 'M5 20 L5 4 L19 20 L19 4 M9 12 L15 12',
  O: 'M12 4 L20 12 L12 20 L4 12 Z M12 8 L16 12 L12 16 L8 12 Z',
  P: 'M6 20 L6 4 L16 4 L19 9 L14 13 L6 13',
  Q: 'M12 4 L20 11 L12 19 L4 11 Z M13 13 L20 20',
  R: 'M6 20 L6 4 L16 4 L19 9 L13 13 L19 20 M6 13 L13 13',
  // S echoes the pentagonal House of El shield
  S: 'M6 4 L18 4 L21 9 L12 20 L3 9 Z M8 9 L16 9 L9 13 L15 15',
  T: 'M4 5 L20 5 M12 5 L12 20 M8 10 L16 10',
  U: 'M5 4 L5 15 L12 20 L19 15 L19 4 M9 12 L15 12',
  V: 'M4 4 L12 20 L20 4 M8 8 L12 15 L16 8',
  W: 'M4 4 L8 20 L12 11 L16 20 L20 4',
  X: 'M5 4 L19 20 M19 4 L5 20 M12 8 L12 16',
  Y: 'M4 4 L12 12 L20 4 M12 12 L12 20 M8 16 L16 16',
  Z: 'M5 5 L19 5 L5 19 L19 19 M9 12 L15 12',
  '0': 'M12 4 L19 9 L19 15 L12 20 L5 15 L5 9 Z M9 15 L15 9',
  '1': 'M9 7 L13 4 L13 20 M8 20 L18 20',
  '2': 'M6 8 L12 4 L18 8 L6 19 L18 19',
  '3': 'M6 5 L17 5 L12 11 L18 15 L12 20 L6 18',
  '4': 'M15 20 L15 4 L5 14 L19 14',
  '5': 'M17 5 L7 5 L6 11 L15 11 L18 15 L12 20 L6 18',
  '6': 'M16 4 L7 9 L5 16 L12 20 L18 16 L12 12 L6 14',
  '7': 'M5 5 L19 5 L10 20 M9 12 L16 12',
  '8': 'M12 4 L18 8 L12 12 L18 16 L12 20 L6 16 L12 12 L6 8 Z',
  '9': 'M12 4 L18 8 L12 13 L6 8 Z M18 8 L16 17 L9 20',
  '-': 'M6 12 L18 12',
};

export interface KryptonianGlyphProps {
  char: string;
  size?: number;
}

export function KryptonianGlyph({ char, size = 18 }: KryptonianGlyphProps) {
  const key = char.toUpperCase();
  const path = GLYPH_PATHS[key];

  if (!path) {
    return (
      <span
        aria-hidden="true"
        style={{ display: 'inline-block', width: size * 0.45 }}
      />
    );
  }

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
    >
      <path
        d={path}
        stroke="currentColor"
        strokeWidth="1.9"
        strokeLinecap="square"
        strokeLinejoin="miter"
      />
    </svg>
  );
}

export interface KryptonianGlyphStringProps {
  text: string;
  size?: number;
  showTranslation?: boolean;
  className?: string;
}

/**
 * Renders decorative geometric Kryptonian glyphs paired cleanly with
 * screen-reader or visible English text.
 */
export function KryptonianGlyphString({
  text,
  size = 16,
  showTranslation = false,
  className,
}: KryptonianGlyphStringProps) {
  return (
    <span
      className={className}
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        flexWrap: 'wrap',
        gap: '0.45rem',
      }}
    >
      <span
        aria-hidden="true"
        style={{
          display: 'inline-flex',
          alignItems: 'center',
          gap: '0.18rem',
          color: 'var(--accent-ice)',
        }}
      >
        {Array.from(text).map((ch, idx) => (
          <KryptonianGlyph key={`${ch}-${idx}`} char={ch} size={size} />
        ))}
      </span>
      {showTranslation ? (
        <span className="tabular-mono" style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>
          [{text}]
        </span>
      ) : (
        <span className="visually-hidden">{text}</span>
      )}
    </span>
  );
}
