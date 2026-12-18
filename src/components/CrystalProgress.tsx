export interface CrystalProgressBarProps {
  label: string;
  value: number;
  max?: number;
  tone?: 'solar' | 'biosphere' | 'rao';
}

export function CrystalProgressBar({
  label,
  value,
  max = 100,
  tone = 'solar',
}: CrystalProgressBarProps) {
  const clamped = Math.max(0, Math.min(max, value));
  const pct = max > 0 ? Math.round((clamped / max) * 100) : 0;
  const toneClass = tone === 'solar' ? '' : `crystal-progress__fill--${tone}`;

  return (
    <div className="crystal-progress">
      <div className="crystal-progress__meta">
        <span>{label}</span>
        <span className="tabular-mono" style={{ color: 'var(--accent-ice)' }}>
          {pct}%
        </span>
      </div>
      <div
        className="crystal-progress__track"
        role="progressbar"
        aria-label={label}
        aria-valuenow={clamped}
        aria-valuemin={0}
        aria-valuemax={max}
      >
        <div className={`crystal-progress__fill ${toneClass}`.trim()} style={{ width: `${pct}%` }} />
      </div>
    </div>
  );
}

export interface CrystalRadialGaugeProps {
  label: string;
  value: number;
  unit?: string;
  tone?: 'ice' | 'solar' | 'biosphere' | 'rao' | 'phantom';
}

export function CrystalRadialGauge({
  label,
  value,
  unit = '%',
  tone = 'ice',
}: CrystalRadialGaugeProps) {
  const pct = Math.max(0, Math.min(100, value));
  const radius = 44;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (pct / 100) * circumference;

  const strokeVar =
    tone === 'solar'
      ? 'var(--accent-solar)'
      : tone === 'biosphere'
        ? 'var(--accent-biosphere)'
        : tone === 'rao'
          ? 'var(--accent-rao)'
          : tone === 'phantom'
            ? 'var(--accent-phantom)'
            : 'var(--accent-ice)';

  return (
    <figure className="crystal-gauge">
      <svg className="crystal-gauge__svg" viewBox="0 0 120 120" role="img" aria-label={`${label}: ${pct}${unit}`}>
        <polygon
          points="60,8 105,34 105,86 60,112 15,86 15,34"
          fill="none"
          stroke="var(--border-subtle)"
          strokeWidth="1.2"
        />
        <circle
          cx="60"
          cy="60"
          r={radius}
          fill="none"
          stroke="var(--bg-recessed)"
          strokeWidth="8"
        />
        <circle
          cx="60"
          cy="60"
          r={radius}
          fill="none"
          stroke={strokeVar}
          strokeWidth="8"
          strokeDasharray={circumference}
          strokeDashoffset={offset}
          strokeLinecap="butt"
          transform="rotate(-90 60 60)"
        />
        <text
          x="60"
          y="63"
          textAnchor="middle"
          fill="var(--text-primary)"
          fontFamily="var(--font-mono)"
          fontSize="18"
          fontWeight="700"
        >
          {Math.round(pct)}
          {unit}
        </text>
      </svg>
      <figcaption style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', textAlign: 'center' }}>
        {label}
      </figcaption>
    </figure>
  );
}
