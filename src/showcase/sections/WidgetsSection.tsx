import { CrystalBadge } from '../../components';
import type { FortressThemeId } from '../../tokens/fortressTokens';
import {
  DwarfStarKeyWidget,
  KandorMonitorWidget,
  KelexTelemetryWidget,
  LiquidGeoDisplay,
  PhantomZoneWidget,
  SolarChamberWidget,
  SunstoneConsole,
} from '../../widgets';

export interface WidgetsSectionProps {
  onApplyTheme: (theme: FortressThemeId) => void;
}

export function WidgetsSection({ onApplyTheme }: WidgetsSectionProps) {
  return (
    <section id="widgets" className="fortress-section" aria-labelledby="widgets-heading">
      <div className="fortress-section__head">
        <div>
          <span className="crystal-card__eyebrow">03 // SIGNATURE CONSOLES</span>
          <h2 id="widgets-heading">Fortress Command Deck Widgets</h2>
        </div>
        <CrystalBadge tone="biosphere">7 INTERACTIVE CONSOLES</CrystalBadge>
      </div>

      {/* Full-width centerpiece: 1978 Sunstone Memory Rod Console */}
      <SunstoneConsole />

      <div className="fortress-grid-2">
        <LiquidGeoDisplay />
        <SolarChamberWidget onApplyTheme={onApplyTheme} />
      </div>

      <div className="fortress-grid-2">
        <KandorMonitorWidget />
        <PhantomZoneWidget />
      </div>

      <div className="fortress-grid-2">
        <DwarfStarKeyWidget />
        <KelexTelemetryWidget />
      </div>
    </section>
  );
}
