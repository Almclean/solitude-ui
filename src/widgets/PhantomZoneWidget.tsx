import { useState } from 'react';
import {
  CrystalBadge,
  CrystalButton,
  CrystalCard,
  CrystalDialog,
  CrystalRadialGauge,
  useFortressToast,
} from '../components';

const INMATES = [
  { name: 'Dru-Zod', rank: 'Military Guild', status: 'Stasis Locked' },
  { name: 'Ursa', rank: 'Black Zero', status: 'Stasis Locked' },
  { name: 'Faora-Ul', rank: 'Sub-Commander', status: 'Stasis Locked' },
  { name: 'Jax-Ur', rank: 'Ex-Science Guild', status: 'Stasis Locked' },
];

export function PhantomZoneWidget() {
  const [integrity, setIntegrity] = useState(98);
  const [confirmOpen, setConfirmOpen] = useState(false);
  const { pushToast } = useFortressToast();

  const handleClose = (rv: string) => {
    setConfirmOpen(false);
    if (rv === 'confirm') {
      setIntegrity(100);
      pushToast({
        title: 'Phantom Zone Seal Cycled',
        message: 'Dimensional rhomboid harmonics recalibrated to 100% containment integrity.',
        tone: 'biosphere',
      });
    }
  };

  return (
    <>
      <CrystalCard
        eyebrow="1978 Donner & Smallville Projector"
        title="Phantom Zone Containment"
        kryptonianLabel="ZOD-LOCK"
        headerAction={<CrystalBadge tone="phantom">PHASE LOCKED</CrystalBadge>}
        footer={
          <>
            <span className="tabular-mono" style={{ fontSize: '0.76rem', color: 'var(--text-muted)' }}>
              BOUNDARY: NULL-DIMENSION 04
            </span>
            <CrystalButton variant="phantom" size="sm" onClick={() => setConfirmOpen(true)}>
              Cycle Containment Seal
            </CrystalButton>
          </>
        }
      >
        <div className="phantom-layout">
          <div className="phantom-void-stage">
            <div className="phantom-prism phantom-prism--active" aria-hidden="true">
              <div style={{ transform: 'rotate(-45deg)', textAlign: 'center' }}>
                <div className="tabular-mono" style={{ fontSize: '0.75rem', color: '#e9d5ff' }}>
                  NULL-PLANE
                </div>
                <div className="tabular-mono" style={{ fontSize: '0.85rem', fontWeight: 700, color: '#ffffff' }}>
                  4 INMATES
                </div>
              </div>
            </div>
          </div>

          <CrystalRadialGauge label="Seal Integrity" value={integrity} tone="phantom" />
        </div>

        <ul
          aria-label="Phantom Zone Inmate Manifest"
          style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(170px, 1fr))', gap: '0.5rem' }}
        >
          {INMATES.map((inmate) => (
            <li
              key={inmate.name}
              style={{
                padding: '0.45rem 0.65rem',
                background: 'var(--bg-recessed)',
                border: '1px solid var(--border-subtle)',
                fontSize: '0.8rem',
              }}
            >
              <strong style={{ color: 'var(--text-primary)' }}>{inmate.name}</strong>
              <div style={{ color: 'var(--text-muted)', fontSize: '0.78rem' }}>
                {inmate.rank} • {inmate.status}
              </div>
            </li>
          ))}
        </ul>
      </CrystalCard>

      <CrystalDialog
        open={confirmOpen}
        onClose={handleClose}
        title="Confirm Phantom Zone Seal Cycle"
        confirmLabel="Recalibrate Prism"
        cancelLabel="Cancel"
        confirmVariant="phantom"
      >
        <p>
          Cycling the dimensional rhomboid temporarily pulses containment resonance across Null-Space
          Sector 04. Confirm authorization before initiating recalibration.
        </p>
      </CrystalDialog>
    </>
  );
}
