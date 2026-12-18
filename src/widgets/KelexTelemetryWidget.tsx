import { useState } from 'react';
import {
  CrystalBadge,
  CrystalButton,
  CrystalCard,
  CrystalProgressBar,
  CrystalTabs,
} from '../components';

interface CaretakerLog {
  id: string;
  unit: string;
  category: 'Archive' | 'Defense' | 'Biosphere';
  summary: string;
  time: string;
}

const INITIAL_LOGS: CaretakerLog[] = [
  {
    id: 'l-1',
    unit: 'Robot #4 (Gary)',
    category: 'Biosphere',
    summary: 'Polished 242 solar-collector resin spires along South Ridge.',
    time: '09:42 UTC',
  },
  {
    id: 'l-2',
    unit: 'Kelex-01',
    category: 'Archive',
    summary: 'Verified Jor-El crystal memory rod checksums with zero drift.',
    time: '09:18 UTC',
  },
  {
    id: 'l-3',
    unit: 'Kelex-01',
    category: 'Defense',
    summary: 'Confirmed Arctic perimeter snow-camouflage hologram active.',
    time: '08:55 UTC',
  },
];

export function KelexTelemetryWidget() {
  const [logs, setLogs] = useState<CaretakerLog[]>(INITIAL_LOGS);
  const [powerPct, setPowerPct] = useState(94);

  const runSweep = () => {
    const now = new Date();
    const hh = String(now.getUTCHours()).padStart(2, '0');
    const mm = String(now.getUTCMinutes()).padStart(2, '0');
    const ss = String(now.getUTCSeconds()).padStart(2, '0');

    setPowerPct((p) => (p >= 99 ? 94 : p + 1));
    setLogs((prev) => [
      {
        id: `sweep-${Date.now()}`,
        unit: 'Kelex-01 + Robot #4',
        category: 'Archive',
        summary: 'Completed full Fortress crystal resonance sweep. All relays nominal.',
        time: `${hh}:${mm}:${ss} UTC`,
      },
      ...prev.slice(0, 5),
    ]);
  };

  const renderLogList = (filter?: CaretakerLog['category']) => {
    const visible = filter ? logs.filter((l) => l.category === filter) : logs;
    return (
      <ul className="kelex-log-list" aria-label={`${filter ?? 'All'} caretaker logs`}>
        {visible.map((entry) => (
          <li key={entry.id} className="kelex-log-item">
            <div>
              <strong style={{ color: 'var(--text-primary)' }}>{entry.unit}</strong>:{' '}
              <span style={{ color: 'var(--text-secondary)' }}>{entry.summary}</span>
            </div>
            <span className="tabular-mono" style={{ color: 'var(--accent-ice)', whiteSpace: 'nowrap' }}>
              {entry.time}
            </span>
          </li>
        ))}
      </ul>
    );
  };

  return (
    <CrystalCard
      eyebrow="Byrne 1986 & 2025 Gunn Automatons"
      title="Kelex & Robot #4 Caretaker Console"
      kryptonianLabel="KELEX-4"
      headerAction={<CrystalBadge tone="biosphere">CARETAKERS ONLINE</CrystalBadge>}
      footer={
        <>
          <span className="tabular-mono" style={{ fontSize: '0.76rem', color: 'var(--text-muted)' }}>
            ACTIVE UNITS: KELEX-01, ROBOT #4, ROBOT #12
          </span>
          <CrystalButton variant="crystal" size="sm" onClick={runSweep}>
            Run Diagnostic Sweep
          </CrystalButton>
        </>
      }
    >
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: '0.85rem' }}>
        <CrystalProgressBar label="Geothermal Crystal Core" value={powerPct} tone="biosphere" />
        <CrystalProgressBar label="Holo-Camouflage Canopy" value={99} tone="solar" />
      </div>

      <CrystalTabs
        ariaLabel="Caretaker Log Categories"
        tabs={[
          { id: 'all', label: 'All Logs', content: renderLogList() },
          { id: 'archive', label: 'Archive', content: renderLogList('Archive') },
          { id: 'biosphere', label: 'Biosphere', content: renderLogList('Biosphere') },
          { id: 'defense', label: 'Defense', content: renderLogList('Defense') },
        ]}
      />
    </CrystalCard>
  );
}
