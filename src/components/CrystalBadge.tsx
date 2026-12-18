import type { ReactNode } from 'react';

export type CrystalBadgeTone =
  | 'arctic'
  | 'solar'
  | 'biosphere'
  | 'rao'
  | 'phantom'
  | 'neutral';

export interface CrystalBadgeProps {
  tone?: CrystalBadgeTone;
  children: ReactNode;
  className?: string;
}

function BadgeGlyph({ tone }: { tone: CrystalBadgeTone }) {
  switch (tone) {
    case 'solar':
      return (
        <svg width="12" height="12" viewBox="0 0 16 16" aria-hidden="true">
          <circle cx="8" cy="8" r="4" fill="var(--accent-solar)" />
          <path
            d="M8 1V3 M8 13V15 M1 8H3 M13 8H15"
            stroke="var(--accent-solar)"
            strokeWidth="1.8"
          />
        </svg>
      );
    case 'biosphere':
      return (
        <svg width="12" height="12" viewBox="0 0 16 16" aria-hidden="true">
          <path
            d="M3 8.5 L6.5 12 L13 4.5"
            fill="none"
            stroke="var(--accent-biosphere)"
            strokeWidth="2.1"
          />
        </svg>
      );
    case 'rao':
      return (
        <svg width="12" height="12" viewBox="0 0 16 16" aria-hidden="true">
          <polygon
            points="8,2 14.5,13.5 1.5,13.5"
            fill="none"
            stroke="var(--accent-rao)"
            strokeWidth="1.8"
          />
          <line x1="8" y1="6.5" x2="8" y2="10.2" stroke="var(--accent-rao)" strokeWidth="1.8" />
        </svg>
      );
    case 'phantom':
      return (
        <svg width="12" height="12" viewBox="0 0 16 16" aria-hidden="true">
          <polygon
            points="8,1.5 14.5,8 8,14.5 1.5,8"
            fill="none"
            stroke="var(--accent-phantom)"
            strokeWidth="1.8"
          />
        </svg>
      );
    case 'arctic':
      return (
        <svg width="12" height="12" viewBox="0 0 16 16" aria-hidden="true">
          <polygon
            points="8,1.5 13.5,5 13.5,11 8,14.5 2.5,11 2.5,5"
            fill="none"
            stroke="var(--accent-ice)"
            strokeWidth="1.8"
          />
        </svg>
      );
    default:
      return (
        <svg width="12" height="12" viewBox="0 0 16 16" aria-hidden="true">
          <rect
            x="4"
            y="4"
            width="8"
            height="8"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
          />
        </svg>
      );
  }
}

export function CrystalBadge({
  tone = 'arctic',
  children,
  className = '',
}: CrystalBadgeProps) {
  return (
    <span className={`crystal-badge crystal-badge--${tone} ${className}`.trim()}>
      <BadgeGlyph tone={tone} />
      <span>{children}</span>
    </span>
  );
}
