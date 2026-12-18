import { useState } from 'react';
import {
  CrystalBadge,
  CrystalCard,
  CrystalSelect,
  CrystalSwitch,
} from '../components';

export function KandorMonitorWidget() {
  const [shieldActive, setShieldActive] = useState(true);
  const [lampSpectrum, setLampSpectrum] = useState('yellow-sol');

  const spireColor =
    lampSpectrum === 'rao-crimson'
      ? '#fb7185'
      : lampSpectrum === 'arctic-uv'
        ? '#7dd8ff'
        : '#f5c249';

  return (
    <CrystalCard
      eyebrow="Silver Age & S:TAS Biosphere"
      title="Bottle City of Kandor"
      kryptonianLabel="KANDOR"
      headerAction={
        <CrystalBadge tone={shieldActive ? 'biosphere' : 'rao'}>
          {shieldActive ? 'STASIS SEALED' : 'SHIELD STANDBY'}
        </CrystalBadge>
      }
      footer={
        <div
          className="tabular-mono"
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            gap: '1rem',
            fontSize: '0.76rem',
            color: 'var(--text-secondary)',
          }}
        >
          <span>POPULATION: 7,240,000</span>
          <span>SCALE: 1:100,000</span>
          <span>PRESSURE: 101.3 kPa</span>
        </div>
      }
    >
      <div className="kandor-dome-stage">
        <svg
          width="210"
          height="136"
          viewBox="0 0 210 136"
          role="img"
          aria-label={`Bottle City of Kandor under ${shieldActive ? 'active' : 'standby'} containment dome`}
        >
          {/* Bell-jar dome */}
          <path
            d="M35 106 L35 66 A70 60 0 0 1 175 66 L175 106 Z"
            fill={`color-mix(in oklab, ${spireColor} 12%, transparent)`}
            stroke={shieldActive ? 'var(--accent-ice)' : 'var(--accent-rao)'}
            strokeWidth={shieldActive ? '2.2' : '1.4'}
            strokeDasharray={shieldActive ? undefined : '5 4'}
          />
          {/* Miniature Krypton spires */}
          <polygon points="64,104 72,56 80,104" fill={spireColor} opacity="0.72" />
          <polygon points="84,104 94,38 104,104" fill={spireColor} opacity="0.92" />
          <polygon points="103,104 114,30 125,104" fill={spireColor} />
          <polygon points="124,104 134,52 144,104" fill={spireColor} opacity="0.8" />
          <polygon points="142,104 149,70 156,104" fill={spireColor} opacity="0.65" />
          {/* Pedestal */}
          <rect
            x="24"
            y="106"
            width="162"
            height="16"
            fill="var(--bg-elevated)"
            stroke="var(--border-crystal-strong)"
            strokeWidth="1.5"
          />
        </svg>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: '0.85rem', alignItems: 'end' }}>
        <CrystalSelect
          label="Biosphere Solar Lamp"
          value={lampSpectrum}
          onChange={(e) => setLampSpectrum(e.target.value)}
          options={[
            { value: 'yellow-sol', label: 'Yellow Sun (5,778K)' },
            { value: 'rao-crimson', label: 'Native Rao Simulation' },
            { value: 'arctic-uv', label: 'Arctic UV Sterilization' },
          ]}
        />
        <CrystalSwitch
          label="Containment Force-Field"
          checked={shieldActive}
          onChange={setShieldActive}
        />
      </div>
    </CrystalCard>
  );
}
