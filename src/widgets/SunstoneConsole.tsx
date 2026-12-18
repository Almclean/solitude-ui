import { useState } from 'react';
import {
  CrystalBadge,
  CrystalButton,
  CrystalCard,
  KryptonianGlyphString,
} from '../components';

interface MemoryRod {
  id: string;
  label: string;
  code: string;
  color: string;
  era: string;
  coordinates: string;
  excerpt: string;
  harmonics: number[];
}

const MEMORY_RODS: MemoryRod[] = [
  {
    id: 'jor-el',
    label: 'Jor-El',
    code: 'EL-01',
    color: '#e2f4ff',
    era: '1978 Donner / Returns',
    coordinates: '2813-SECTOR // RAO-IV',
    excerpt:
      '“Live as one of them, Kal-El, to discover where your strength and your power are needed. Always hold in your heart the pride of your special heritage.”',
    harmonics: [42, 78, 95, 64, 88, 52, 73, 91, 46, 68],
  },
  {
    id: 'codex',
    label: 'Codex',
    code: 'GEN-7',
    color: '#38bdf8',
    era: '2013 Man of Steel',
    coordinates: 'KRYPTONOPOLIS // VAULT-0',
    excerpt:
      'Genetic archive of twenty-eight galaxies. Houses ancestral Kryptonian lineages encoded within living bio-crystalline matrices.',
    harmonics: [86, 54, 72, 92, 60, 84, 48, 76, 94, 62],
  },
  {
    id: 'solar',
    label: 'Sol Core',
    code: 'SOL-G2',
    color: '#f5c249',
    era: '2025 Gunn / All-Star',
    coordinates: 'SOL-SYSTEM // 5778K',
    excerpt:
      'Photonic resonance array calibrated for Arctic zenith refraction. Channels concentrated yellow-spectrum radiation for cellular recovery.',
    harmonics: [95, 88, 92, 79, 96, 85, 90, 82, 94, 89],
  },
  {
    id: 'kandor',
    label: 'Kandor',
    code: 'KND-9',
    color: '#34d399',
    era: 'Silver Age / S:TAS',
    coordinates: 'BIOSPHERE // 1:100K',
    excerpt:
      'Atmospheric stasis telemetry for the shrunken capital city. Biosphere equilibrium holding steady at 101.3 kPa under sunstone dome.',
    harmonics: [58, 66, 74, 68, 72, 64, 70, 62, 69, 65],
  },
  {
    id: 'phantom',
    label: 'Phantom',
    code: 'PZN-4',
    color: '#a78bfa',
    era: '1978 / Smallville',
    coordinates: 'NULL-SPACE // PHASE-0',
    excerpt:
      'Dimensional boundary harmonic lock. Continuous prism rotation isolates non-Euclidean stasis pockets from Earth-space.',
    harmonics: [34, 91, 28, 88, 41, 95, 30, 84, 45, 79],
  },
  {
    id: 'vault',
    label: 'K-Vault',
    code: 'KRY-X',
    color: '#fb7185',
    era: 'Byrne / Tower of Fate',
    coordinates: 'SUB-LEVEL 9 // LEAD-SEAL',
    excerpt:
      'Lead-lined containment registry monitoring synthetic and meteoritic Kryptonite isotopes recovered across Metropolis.',
    harmonics: [62, 48, 83, 39, 91, 51, 77, 44, 86, 55],
  },
];

export function SunstoneConsole() {
  const [activeId, setActiveId] = useState<string>(MEMORY_RODS[0].id);
  const activeRod = MEMORY_RODS.find((r) => r.id === activeId) ?? MEMORY_RODS[0];
  const activeIndex = MEMORY_RODS.findIndex((r) => r.id === activeRod.id);

  const cycleNext = () => {
    const next = MEMORY_RODS[(activeIndex + 1) % MEMORY_RODS.length];
    setActiveId(next.id);
  };

  return (
    <CrystalCard
      eyebrow="1978 Donner & 2006 Returns Console"
      title="Sunstone Memory Rod Console"
      kryptonianLabel={activeRod.code}
      headerAction={<CrystalBadge tone="arctic">6 CRYSTALS READY</CrystalBadge>}
      footer={
        <>
          <span className="tabular-mono" style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>
            SLOT {activeIndex + 1}/6 • {activeRod.coordinates}
          </span>
          <CrystalButton variant="crystal" size="sm" onClick={cycleNext}>
            Cycle Next Rod
          </CrystalButton>
        </>
      }
    >
      <div className="sunstone-console">
        <div className="sunstone-console__deck" role="group" aria-label="Sunstone memory crystal slots">
          {MEMORY_RODS.map((rod) => {
            const isSeated = rod.id === activeRod.id;
            return (
              <button
                key={rod.id}
                type="button"
                className="sunstone-rod"
                aria-pressed={isSeated}
                style={{ '--rod-color': rod.color } as React.CSSProperties}
                onClick={() => setActiveId(rod.id)}
              >
                <span className="sunstone-rod__crystal" aria-hidden="true" />
                <span className="sunstone-rod__label">{rod.label}</span>
              </button>
            );
          })}
        </div>

        <div
          className="sunstone-hologram"
          style={{ '--holo-color': activeRod.color } as React.CSSProperties}
          aria-live="polite"
        >
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '0.5rem' }}>
            <KryptonianGlyphString text={activeRod.code} size={15} showTranslation />
            <span className="tabular-mono" style={{ fontSize: '0.78rem', color: 'var(--text-secondary)' }}>
              {activeRod.era}
            </span>
          </div>

          <h4 style={{ fontSize: '1.05rem', color: 'var(--text-primary)' }}>
            Projection: {activeRod.label} Archive
          </h4>

          <p style={{ fontSize: '0.88rem', color: 'var(--text-secondary)' }}>{activeRod.excerpt}</p>

          <div>
            <div
              className="tabular-mono"
              style={{ fontSize: '0.78rem', color: 'var(--text-secondary)', marginBottom: '0.3rem' }}
            >
              CRYSTAL RESONANCE HARMONICS
            </div>
            <div className="sunstone-harmonics" aria-hidden="true">
              {activeRod.harmonics.map((h, i) => (
                <span
                  key={`${activeRod.id}-h-${i}`}
                  className="sunstone-harmonics__bar"
                  style={{ height: `${h}%` }}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </CrystalCard>
  );
}
