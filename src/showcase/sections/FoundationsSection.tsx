import { useState } from 'react';
import {
  CrystalBadge,
  CrystalCard,
  CrystalTextField,
  KryptonianGlyphString,
} from '../../components';
import { CORE_COLOR_TOKENS, LORE_REFERENCES } from '../../tokens/fortressTokens';

export function FoundationsSection() {
  const [cipherText, setCipherText] = useState('KAL-EL 1978');

  return (
    <section id="foundations" className="fortress-section" aria-labelledby="foundations-heading">
      <div className="fortress-section__head">
        <div>
          <span className="crystal-card__eyebrow">01 // CANON &amp; TOKENS</span>
          <h2 id="foundations-heading">Foundations, Lore Canon &amp; Kryptonian Cipher</h2>
        </div>
        <CrystalBadge tone="arctic">WCAG AA/AAA + FORCED COLORS</CrystalBadge>
      </div>

      {/* Movie & Comic Lore Matrix */}
      <div className="fortress-grid-2">
        {LORE_REFERENCES.map((ref) => (
          <CrystalCard
            key={ref.id}
            eyebrow={ref.era}
            title={ref.artifact}
            footer={
              <CrystalBadge tone="neutral">{ref.source}</CrystalBadge>
            }
          >
            <p style={{ fontSize: '0.88rem' }}>{ref.uiTranslation}</p>
          </CrystalCard>
        ))}
      </div>

      {/* Color Token Swatches */}
      <CrystalCard
        eyebrow="4-Tier CSS Custom Properties"
        title="Mineral & Stellar Color System"
        kryptonianLabel="COLOR-SPEC"
      >
        <div className="swatch-grid">
          {CORE_COLOR_TOKENS.map((token) => (
            <div key={token.cssVar} className="swatch-tile">
              <div
                className="swatch-chip"
                style={{ backgroundColor: `var(${token.cssVar})` }}
                aria-hidden="true"
              />
              <strong style={{ fontSize: '0.85rem', color: 'var(--text-primary)' }}>
                {token.name}
              </strong>
              <code style={{ fontSize: '0.78rem', color: 'var(--accent-ice)' }}>{token.cssVar}</code>
              <span style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>{token.role}</span>
              <span className="tabular-mono" style={{ fontSize: '0.76rem', color: 'var(--text-muted)' }}>
                {token.contrastNote}
              </span>
            </div>
          ))}
        </div>
      </CrystalCard>

      {/* Surface Materials + Live Kryptonian Cipher Translator */}
      <div className="fortress-grid-2">
        <CrystalCard
          eyebrow="Material Specimens"
          title="Four Fortress Architectural Surfaces"
        >
          <div className="fortress-grid-2">
            <CrystalCard variant="monolith" title="Monolith Quartz" headingAs="h4">
              <p style={{ fontSize: '0.8rem' }}>Frosted glass, diagonal resin striations, polar bevel.</p>
            </CrystalCard>
            <CrystalCard variant="sunstone" title="Sunstone Gold" headingAs="h4">
              <p style={{ fontSize: '0.8rem' }}>Solar-charged crystal border for primary focal decks.</p>
            </CrystalCard>
            <CrystalCard variant="obsidian" title="Liquid Obsidian" headingAs="h4">
              <p style={{ fontSize: '0.8rem' }}>
                Dark ferrofluid bio-slate from 2013 Man of Steel.
              </p>
            </CrystalCard>
            <CrystalCard variant="recessed" title="Recessed Well" headingAs="h4">
              <p style={{ fontSize: '0.8rem' }}>Carved crystal socket for inputs, slots &amp; telemetry.</p>
            </CrystalCard>
          </div>
        </CrystalCard>

        <CrystalCard
          eyebrow="Georg Brewer / Smallville Transliteration"
          title="Interactive Kryptonian Cipher Translator"
          kryptonianLabel="CIPHER"
        >
          <CrystalTextField
            label="Enter English / Alphanumeric Phrase"
            value={cipherText}
            maxLength={28}
            hint="Supports A–Z, 0–9, and hyphen. Note: 'S' mirrors the House of El pentagonal crest."
            onChange={(e) => setCipherText(e.target.value)}
          />
          <div
            style={{
              padding: '1rem',
              background: 'var(--bg-recessed)',
              border: '1px solid var(--border-crystal)',
              minHeight: '4.5rem',
              display: 'flex',
              alignItems: 'center',
            }}
          >
            <KryptonianGlyphString
              text={cipherText || 'EL'}
              size={24}
              showTranslation
            />
          </div>
        </CrystalCard>
      </div>
    </section>
  );
}
