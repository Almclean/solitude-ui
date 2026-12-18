import { useState } from 'react';
import {
  CrystalAlert,
  CrystalBadge,
  CrystalButton,
  CrystalCard,
  CrystalProgressBar,
  CrystalSlider,
} from '../components';
import type { FortressThemeId } from '../tokens/fortressTokens';

export interface SolarChamberWidgetProps {
  onApplyTheme?: (theme: FortressThemeId) => void;
}

export function SolarChamberWidget({ onApplyTheme }: SolarChamberWidgetProps) {
  const [kelvin, setKelvin] = useState(5778);

  const isRedSun = kelvin < 4200;
  const isBlueStar = kelvin > 8500;
  const spectrumLabel = isRedSun
    ? 'Red Star (Rao Band)'
    : isBlueStar
      ? 'Blue Supergiant Overcharge'
      : 'Yellow Main-Sequence (Sol)';

  const absorptionPct = isRedSun
    ? Math.max(8, Math.round(((kelvin - 2800) / 1400) * 28))
    : isBlueStar
      ? 100
      : Math.min(98, Math.round(55 + ((kelvin - 4200) / 4300) * 43));

  const prismColor = isRedSun ? '#fb7185' : isBlueStar ? '#60a5fa' : '#f5c249';
  const suggestedTheme: FortressThemeId = isRedSun
    ? 'rao-alert'
    : isBlueStar
      ? 'arctic-twilight'
      : 'polar-sunstone';

  return (
    <CrystalCard
      variant="sunstone"
      eyebrow="2025 Gunn & All-Star Solar Array"
      title="Solar Healing Chamber"
      kryptonianLabel="SOL-5778"
      headerAction={
        <CrystalBadge tone={isRedSun ? 'rao' : isBlueStar ? 'arctic' : 'solar'}>
          {spectrumLabel}
        </CrystalBadge>
      }
      footer={
        <>
          <span className="tabular-mono" style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>
            SPECTRUM {kelvin}K
          </span>
          {onApplyTheme && (
            <CrystalButton
              variant={isRedSun ? 'phantom' : 'solar'}
              size="sm"
              onClick={() => onApplyTheme(suggestedTheme)}
            >
              Sync Fortress Theme
            </CrystalButton>
          )}
        </>
      }
    >
      <div style={{ display: 'grid', gridTemplateColumns: 'auto 1fr', gap: '1rem', alignItems: 'center' }}>
        <svg width="78" height="86" viewBox="0 0 78 86" aria-hidden="true">
          <polygon
            points="39,4 70,22 70,64 39,82 8,64 8,22"
            fill="color-mix(in oklab, var(--bg-recessed) 80%, transparent)"
            stroke={prismColor}
            strokeWidth="2.2"
          />
          <polygon
            points="39,14 58,43 39,72 20,43"
            fill={`color-mix(in oklab, ${prismColor} 38%, transparent)`}
            stroke={prismColor}
            strokeWidth="1.4"
          />
          <line x1="39" y1="4" x2="39" y2="82" stroke={prismColor} strokeOpacity="0.45" />
        </svg>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
          <div className="solar-spectrum-bar" aria-hidden="true" />
          <CrystalSlider
            label="Stellar Color Temperature"
            min={2800}
            max={11500}
            step={50}
            unit=" K"
            value={kelvin}
            onChange={setKelvin}
          />
        </div>
      </div>

      <CrystalProgressBar
        label="Kryptonian Cellular Absorption Rate"
        value={absorptionPct}
        tone={isRedSun ? 'rao' : isBlueStar ? 'biosphere' : 'solar'}
      />

      {isRedSun ? (
        <CrystalAlert tone="critical" title="Red Sun Attenuation Detected">
          Cellular solar reserves draining under Rao-band emission. Switch emitter back to 5,778K.
        </CrystalAlert>
      ) : (
        <CrystalAlert tone={isBlueStar ? 'info' : 'optimal'} title={isBlueStar ? 'Hyper-Solar Peak' : 'Optimal Yellow Sun Beam'}>
          {isBlueStar
            ? 'Blue-star wavelengths exceed nominal Sol baselines; supercharged healing active.'
            : '242 collector crystals focusing clean G2V sunlight across the central healing plinth.'}
        </CrystalAlert>
      )}
    </CrystalCard>
  );
}
