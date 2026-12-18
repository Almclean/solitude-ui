import { useEffect, useState } from 'react';
import {
  CrystalButton,
  CrystalLinkButton,
  CrystalToastProvider,
  HouseOfElCrest,
  useFortressToast,
} from '../components';
import { FORTRESS_THEMES } from '../tokens/fortressTokens';
import type { FortressThemeId } from '../tokens/fortressTokens';
import { HeroBanner } from './sections/HeroBanner';
import { FoundationsSection } from './sections/FoundationsSection';
import { ComponentsSection } from './sections/ComponentsSection';
import { WidgetsSection } from './sections/WidgetsSection';

const BUY_ME_A_COFFEE_URL = 'https://buymeacoffee.com/alistaim';

function CoffeeCupIcon() {
  return (
    <svg
      width="15"
      height="15"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="square"
      strokeLinejoin="miter"
      aria-hidden="true"
    >
      <path d="M4 9h12v6.5L13.5 18h-7L4 15.5V9Z" />
      <path d="M16 10.5h2.5L20 12v1.5L18.5 15H16" />
      <path d="M7.5 5.5 8.5 3.5" />
      <path d="M11.5 5.5 12.5 3.5" />
      <path d="M3 21h14" />
    </svg>
  );
}

function FortressStudioContent() {
  const [theme, setTheme] = useState<FortressThemeId>('arctic-twilight');
  const { pushToast } = useFortressToast();

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
  }, [theme]);

  const handleThemeSwitch = (next: FortressThemeId) => {
    setTheme(next);
    const meta = FORTRESS_THEMES.find((t) => t.id === next);
    if (meta) {
      pushToast({
        title: `Atmosphere: ${meta.label}`,
        message: `Switched Fortress refraction profile (${meta.eraReference}).`,
        tone: next === 'rao-alert' ? 'rao' : next === 'polar-sunstone' ? 'solar' : 'arctic',
      });
    }
  };

  return (
    <>
      <a href="#main-content" className="skip-link">
        Skip to Fortress Console
      </a>

      <header className="fortress-topbar">
        <div className="fortress-shell fortress-topbar__inner">
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem' }}>
            <HouseOfElCrest size={30} />
            <span
              style={{
                fontFamily: 'var(--font-display)',
                fontWeight: 700,
                letterSpacing: '0.08em',
                fontSize: '0.95rem',
              }}
            >
              SOLITUDE UI
            </span>
          </div>

          <nav className="fortress-nav" aria-label="Fortress Design System Sections">
            <a href="#foundations">Foundations</a>
            <a href="#components">Components</a>
            <a href="#widgets">Widgets</a>
          </nav>

          <div className="fortress-topbar__actions">
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.35rem' }} role="group" aria-label="Quick Theme Switcher">
              {FORTRESS_THEMES.map((item) => (
                <CrystalButton
                  key={item.id}
                  size="sm"
                  variant={theme === item.id ? 'solar' : 'ghost'}
                  aria-pressed={theme === item.id}
                  onClick={() => handleThemeSwitch(item.id)}
                >
                  {item.label}
                </CrystalButton>
              ))}
            </div>

            <CrystalLinkButton
              href={BUY_ME_A_COFFEE_URL}
              target="_blank"
              rel="noopener noreferrer"
              size="sm"
              variant="crystal"
              leadingIcon={<CoffeeCupIcon />}
              aria-label="Buy me a coffee — Support Alistair McLean (opens in a new tab)"
            >
              Buy me a coffee
            </CrystalLinkButton>
          </div>
        </div>
      </header>

      <main className="fortress-shell">
        <HeroBanner theme={theme} onThemeChange={handleThemeSwitch} />
        <FoundationsSection />
        <ComponentsSection />
        <WidgetsSection onApplyTheme={handleThemeSwitch} />
      </main>

      <footer className="fortress-shell fortress-footer">
        <div className="fortress-footer__meta">
          <div>
            <strong>Solitude UI</strong> — Kryptonian Arctic Sanctuary Design System
          </div>
          <div className="tabular-mono">
            CANON SYNTHESIS: 1978 DONNER • BYRNE 1986 • S:TAS • ALL-STAR • MAN OF STEEL 2013 • SUPERMAN 2025
          </div>
        </div>

        <CrystalLinkButton
          href={BUY_ME_A_COFFEE_URL}
          target="_blank"
          rel="noopener noreferrer"
          size="sm"
          variant="solar"
          leadingIcon={<CoffeeCupIcon />}
          aria-label="Buy me a coffee — Support Alistair McLean (opens in a new tab)"
        >
          Buy me a coffee
        </CrystalLinkButton>
      </footer>
    </>
  );
}

export function App() {
  return (
    <CrystalToastProvider>
      <FortressStudioContent />
    </CrystalToastProvider>
  );
}
