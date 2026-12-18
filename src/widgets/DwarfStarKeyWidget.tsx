import { useState } from 'react';
import {
  CrystalBadge,
  CrystalButton,
  CrystalCard,
  useFortressToast,
} from '../components';

export function DwarfStarKeyWidget() {
  const [unlocked, setUnlocked] = useState(false);
  const { pushToast } = useFortressToast();

  const toggleVault = () => {
    const next = !unlocked;
    setUnlocked(next);
    pushToast({
      title: next ? 'Vault Door Unsealed' : 'Vault Door Locked',
      message: next
        ? '500,000-ton Dwarf-Star Alloy Key engaged. Inner Armory accessible.'
        : 'Magnetic crystal tumblers engaged. Fortress Sanctuary sealed.',
      tone: next ? 'solar' : 'arctic',
    });
  };

  return (
    <CrystalCard
      variant="sunstone"
      eyebrow="All-Star Superman // Silver Age"
      title="500,000-Ton Dwarf-Star Vault Key"
      kryptonianLabel="VAULT-EL"
      headerAction={
        <CrystalBadge tone={unlocked ? 'solar' : 'biosphere'}>
          {unlocked ? 'VAULT UNSEALED' : 'SANCTUARY SEALED'}
        </CrystalBadge>
      }
      footer={
        <>
          <span className="tabular-mono" style={{ fontSize: '0.76rem', color: 'var(--text-muted)' }}>
            MASS: 500,000 TONS • ALLOY: WHITE DWARF MATTER
          </span>
          <CrystalButton variant={unlocked ? 'crystal' : 'solar'} size="sm" onClick={toggleVault}>
            {unlocked ? 'Engage Vault Lock' : 'Lift Key & Unseal'}
          </CrystalButton>
        </>
      }
    >
      <div className="dwarf-star-stage">
        <svg
          width="240"
          height="110"
          viewBox="0 0 240 110"
          role="img"
          aria-label={`Dwarf-Star alloy vault key currently ${unlocked ? 'engaged and unlocked' : 'resting in locked cradle'}`}
        >
          {/* Key bow (House of El ring) */}
          <polygon
            points="32,25 68,25 80,45 50,86 20,45"
            fill="color-mix(in oklab, var(--accent-solar) 22%, var(--bg-elevated))"
            stroke="var(--accent-solar)"
            strokeWidth="3"
          />
          <polygon
            points="39,36 61,36 67,46 50,70 33,46"
            fill="none"
            stroke="var(--accent-solar-strong)"
            strokeWidth="1.5"
          />
          {/* Key shaft */}
          <rect
            x="78"
            y="47"
            width={unlocked ? 128 : 112}
            height="12"
            fill="var(--accent-solar)"
            stroke="var(--accent-solar-strong)"
            strokeWidth="1.5"
          />
          {/* Key teeth */}
          <polygon points="154,59 166,59 166,80 154,74" fill="var(--accent-solar)" />
          <polygon points="174,59 186,59 186,84 174,78" fill="var(--accent-solar-strong)" />
          <polygon points="194,59 206,59 206,76 194,72" fill="var(--accent-solar)" />
          {/* Tumbler indicator */}
          <circle
            cx="218"
            cy="53"
            r="10"
            fill="none"
            stroke={unlocked ? 'var(--accent-solar)' : 'var(--accent-biosphere)'}
            strokeWidth="2.5"
            strokeDasharray={unlocked ? undefined : '4 3'}
          />
        </svg>
      </div>
      <p style={{ fontSize: '0.86rem' }}>
        Compressed degenerate star matter forged into an arrow-shaped monolith too dense for any
        unenhanced intruder to lift.
      </p>
    </CrystalCard>
  );
}
