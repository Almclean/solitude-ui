import { useState } from 'react';
import {
  CrystalBadge,
  CrystalButton,
  CrystalCard,
  CrystalDialog,
  HouseOfElCrest,
  KryptonianGlyphString,
  useFortressToast,
} from '../../components';
import { FORTRESS_THEMES } from '../../tokens/fortressTokens';
import type { FortressThemeId } from '../../tokens/fortressTokens';

export interface HeroBannerProps {
  theme: FortressThemeId;
  onThemeChange: (next: FortressThemeId) => void;
}

export function HeroBanner({ theme, onThemeChange }: HeroBannerProps) {
  const [codexOpen, setCodexOpen] = useState(false);
  const { pushToast } = useFortressToast();

  const activeThemeMeta = FORTRESS_THEMES.find((t) => t.id === theme) ?? FORTRESS_THEMES[0];

  return (
    <section className="fortress-hero" aria-labelledby="main-content">
      <div style={{ display: 'flex', flexDirection: 'column', gap: '1.1rem' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.85rem', flexWrap: 'wrap' }}>
          <HouseOfElCrest size={52} />
          <CrystalBadge tone="arctic">SOLITUDE UI // DESIGN SYSTEM v1.0</CrystalBadge>
        </div>

        <h1 id="main-content" tabIndex={-1}>
          FORTRESS OF SOLITUDE DESIGN SYSTEM
        </h1>

        <KryptonianGlyphString text="HOUSE OF EL - ARCTIC SANCTUARY" size={16} showTranslation />

        <p style={{ fontSize: '1rem', maxWidth: '58ch' }}>
          A tactile architectural interface language grown from 1978 Donner Sunstone monoliths,
          James Gunn&apos;s 242 fiberglass-veined solar crystals, Zack Snyder&apos;s Liquid Geo
          bio-tech, and Silver Age / All-Star Superman cosmic machinery.
        </p>

        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem', paddingTop: '0.25rem' }}>
          <CrystalButton variant="solar" size="lg" onClick={() => setCodexOpen(true)}>
            Open Fortress Codex
          </CrystalButton>
          <CrystalButton
            variant="crystal"
            size="lg"
            onClick={() =>
              pushToast({
                title: 'Kelex Greeting Active',
                message: 'Arctic refraction relays synchronized across all 7 Fortress consoles.',
                tone: 'arctic',
              })
            }
          >
            Signal Kelex Caretaker
          </CrystalButton>
        </div>
      </div>

      <CrystalCard
        variant="sunstone"
        eyebrow="Polar Spectrum Calibration"
        title="Fortress Atmosphere Mode"
        headingAs="h2"
        kryptonianLabel={activeThemeMeta.kryptonianCode}
        headerAction={<CrystalBadge tone="solar">{activeThemeMeta.label}</CrystalBadge>}
      >
        <p style={{ fontSize: '0.88rem' }}>{activeThemeMeta.description}</p>
        <div
          style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}
          role="group"
          aria-label="Select Fortress Theme"
        >
          {FORTRESS_THEMES.map((item) => {
            const active = item.id === theme;
            return (
              <CrystalButton
                key={item.id}
                size="sm"
                variant={active ? 'solar' : 'crystal'}
                aria-pressed={active}
                onClick={() => onThemeChange(item.id)}
              >
                {item.label}
              </CrystalButton>
            );
          })}
        </div>
        <div className="tabular-mono" style={{ fontSize: '0.76rem', color: 'var(--text-muted)' }}>
          CANON REFERENCE: {activeThemeMeta.eraReference}
        </div>
      </CrystalCard>

      <CrystalDialog
        open={codexOpen}
        onClose={(rv) => {
          setCodexOpen(false);
          if (rv === 'confirm') {
            pushToast({
              title: 'Codex Authorization Logged',
              message: 'House of El archival seal acknowledged.',
              tone: 'solar',
            });
          }
        }}
        title="Kryptonian Sanctuary Codex"
        confirmLabel="Acknowledge Seal"
        cancelLabel="Close"
      >
        <p>
          Every surface in Solitude UI obeys four structural laws drawn from film &amp; comic canon:
        </p>
        <ul style={{ display: 'flex', flexDirection: 'column', gap: '0.45rem', paddingInlineStart: '1rem', listStyle: 'square' }}>
          <li>45-degree chamfered quartz cuts with unclipped keyboard focus rings.</li>
          <li>Fibrous internal crystal striations and top-edge polar specular sheen.</li>
          <li>Yellow Sun gold reserved for primary life-giving and vault-key actions.</li>
          <li>Native HTML overlays (&lt;dialog&gt;, [popover]) with full Forced Colors support.</li>
        </ul>
      </CrystalDialog>
    </section>
  );
}
