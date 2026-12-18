import { useState } from 'react';
import {
  CrystalAlert,
  CrystalBadge,
  CrystalButton,
  CrystalCard,
  CrystalCheckbox,
  CrystalDialog,
  CrystalPopover,
  CrystalProgressBar,
  CrystalRadialGauge,
  CrystalRadioGroup,
  CrystalSelect,
  CrystalSlider,
  CrystalSwitch,
  CrystalTable,
  CrystalTabs,
  CrystalTextarea,
  CrystalTextField,
  useFortressToast,
} from '../../components';
import type { CrystalColumn } from '../../components';

interface ArchiveArtifact {
  id: string;
  name: string;
  origin: string;
  containment: 'Optimal' | 'Guarded' | 'Lead-Sealed';
  massTons: number;
}

const ARCHIVE_ROWS: ArchiveArtifact[] = [
  { id: 'a1', name: 'Bottle City of Kandor', origin: 'Brainiac Vessel', containment: 'Optimal', massTons: 0.4 },
  { id: 'a2', name: 'Dwarf-Star Vault Key', origin: 'Fortress Forge', containment: 'Optimal', massTons: 500000 },
  { id: 'a3', name: 'Phantom Zone Projector', origin: 'Krypton Science Guild', containment: 'Guarded', massTons: 1.8 },
  { id: 'a4', name: 'Synthetic Kryptonite Sample', origin: 'Metropolis Lab 19', containment: 'Lead-Sealed', massTons: 0.02 },
  { id: 'a5', name: 'Sun-Eater Containment Sphere', origin: 'Cosmic Menagerie', containment: 'Guarded', massTons: 42.5 },
];

const ARCHIVE_COLUMNS: CrystalColumn<ArchiveArtifact>[] = [
  { key: 'name', header: 'Artifact', sortable: true },
  { key: 'origin', header: 'Origin', sortable: true },
  {
    key: 'containment',
    header: 'Containment',
    sortable: true,
    render: (row) => (
      <CrystalBadge
        tone={
          row.containment === 'Optimal'
            ? 'biosphere'
            : row.containment === 'Guarded'
              ? 'phantom'
              : 'rao'
        }
      >
        {row.containment}
      </CrystalBadge>
    ),
  },
  { key: 'massTons', header: 'Mass (Tons)', sortable: true, numeric: true },
];

export function ComponentsSection() {
  const [loadingBtn, setLoadingBtn] = useState(false);
  const [sectorName, setSectorName] = useState('Arctic Perimeter 07');
  const [sectorMode, setSectorMode] = useState('sol-focus');
  const [notes, setNotes] = useState('All sunstone conduits operating within polar refraction tolerances.');
  const [camoActive, setCamoActive] = useState(true);
  const [leadLining, setLeadLining] = useState(true);
  const [protocol, setProtocol] = useState('sentinel');
  const [refraction, setRefraction] = useState(82);
  const [dialogOpen, setDialogOpen] = useState(false);
  const { pushToast } = useFortressToast();

  return (
    <section id="components" className="fortress-section" aria-labelledby="components-heading">
      <div className="fortress-section__head">
        <div>
          <span className="crystal-card__eyebrow">02 // PRIMITIVES &amp; CONTROLS</span>
          <h2 id="components-heading">Core Crystal Components</h2>
        </div>
        <CrystalBadge tone="solar">KEYBOARD &amp; TOP-LAYER READY</CrystalBadge>
      </div>

      <div className="fortress-grid-2">
        {/* Buttons & Badges & Alerts */}
        <CrystalCard
          eyebrow="Actuators & Signaling"
          title="Faceted Buttons, Badges & Alerts"
        >
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.6rem' }}>
            <CrystalButton variant="solar">Solar Primary</CrystalButton>
            <CrystalButton variant="crystal">Crystal Secondary</CrystalButton>
            <CrystalButton variant="obsidian">Liquid Obsidian</CrystalButton>
            <CrystalButton variant="phantom">Rao Protocol</CrystalButton>
            <CrystalButton variant="ghost">Ghost</CrystalButton>
            <CrystalButton
              variant="crystal"
              loading={loadingBtn}
              onClick={() => {
                setLoadingBtn(true);
                window.setTimeout(() => setLoadingBtn(false), 1200);
              }}
            >
              {loadingBtn ? 'Syncing...' : 'Test Pulse'}
            </CrystalButton>
          </div>

          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
            <CrystalBadge tone="arctic">Arctic Link</CrystalBadge>
            <CrystalBadge tone="solar">Solar Peak</CrystalBadge>
            <CrystalBadge tone="biosphere">Biosphere OK</CrystalBadge>
            <CrystalBadge tone="phantom">Null-Space</CrystalBadge>
            <CrystalBadge tone="rao">Red Sun Alert</CrystalBadge>
          </div>

          <CrystalAlert tone="optimal" title="Sunstone Refraction Nominal">
            Polar zenith angle captures 96% incident solar flux across 242 spires.
          </CrystalAlert>
          <CrystalAlert tone="warning" title="Solar Flare Window Incoming">
            Switch Kandor biosphere dome to UV shielding before 18:00 UTC.
          </CrystalAlert>
        </CrystalCard>

        {/* Native Top-Layer Overlays: Dialog, Popover, Toast */}
        <CrystalCard
          eyebrow="Top-Layer Primitives"
          title="Native Modal Dialog, Anchored Popover & Toasts"
        >
          <p style={{ fontSize: '0.88rem' }}>
            Built with native <code>&lt;dialog&gt;</code> (<code>showModal()</code>,{' '}
            <code>closedby=&quot;any&quot;</code>), native <code>popover=&quot;auto&quot;</code>, and a
            focus-aware <code>popover=&quot;manual&quot;</code> notification region.
          </p>

          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.7rem' }}>
            <CrystalButton variant="solar" onClick={() => setDialogOpen(true)}>
              Launch Native Modal
            </CrystalButton>

            <CrystalPopover
              triggerLabel="Inspect Crystal Specs"
              triggerVariant="crystal"
              title="Sunstone Quartz Spec"
            >
              <p style={{ fontSize: '0.82rem' }}>
                Refractive index 1.544 • Fiberglass-reinforced resin core • Top-layer native popover
                with CSS Anchor Positioning and progressive fallback.
              </p>
            </CrystalPopover>

            <CrystalButton
              variant="obsidian"
              onClick={() =>
                pushToast({
                  title: 'Telemetry Snapshot Saved',
                  message: 'Crystal checksum committed to Jor-El archive.',
                  tone: 'biosphere',
                })
              }
            >
              Trigger Fortress Toast
            </CrystalButton>
          </div>

          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '1.25rem', alignItems: 'center', paddingTop: '0.5rem' }}>
            <CrystalRadialGauge label="Solar Flux" value={refraction} tone="solar" />
            <CrystalRadialGauge label="Shield Grid" value={96} tone="ice" />
            <div style={{ flex: 1, minWidth: '180px', display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <CrystalProgressBar label="Crystal Resonance" value={refraction} tone="solar" />
              <CrystalProgressBar label="Arctic Cloaking" value={96} tone="biosphere" />
            </div>
          </div>
        </CrystalCard>

        {/* Form Controls */}
        <CrystalCard
          eyebrow="Recessed Crystal Inputs"
          title="Fields, Switches, Checkboxes & Sliders"
        >
          <div className="fortress-grid-2">
            <CrystalTextField
              label="Sector Designation"
              value={sectorName}
              hint="Identifies the Arctic perimeter array"
              onChange={(e) => setSectorName(e.target.value)}
            />
            <CrystalSelect
              label="Refraction Array Mode"
              value={sectorMode}
              onChange={(e) => setSectorMode(e.target.value)}
              options={[
                { value: 'sol-focus', label: 'Yellow Sun Convergence' },
                { value: 'camo-veil', label: 'Blizzard Camouflage Veil' },
                { value: 'deep-archive', label: 'Silent Archive Standby' },
              ]}
            />
          </div>

          <CrystalTextarea
            label="Caretaker Field Log"
            rows={2}
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
          />

          <div className="fortress-grid-2">
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
              <CrystalSwitch
                label="Blizzard Hologram Cloak"
                checked={camoActive}
                onChange={setCamoActive}
              />
              <CrystalCheckbox
                label="Engage Lead Vault Shielding"
                checked={leadLining}
                onChange={setLeadLining}
              />
              <CrystalSlider
                label="Crystal Refraction Angle"
                min={20}
                max={100}
                unit="%"
                value={refraction}
                onChange={setRefraction}
              />
            </div>
            <CrystalRadioGroup
              legend="Fortress Defense Posture"
              value={protocol}
              onChange={setProtocol}
              options={[
                { value: 'sentinel', label: 'Sentinel (Passive Scan)' },
                { value: 'sanctuary', label: 'Sanctuary (Key Seal)' },
                { value: 'lockdown', label: 'Omega Lockdown' },
              ]}
            />
          </div>
        </CrystalCard>

        {/* Tabs & Sortable Table */}
        <CrystalCard
          eyebrow="Navigation & Structured Telemetry"
          title="Crystal Tabs & Sortable Vault Inventory"
        >
          <CrystalTabs
            ariaLabel="Fortress Component Views"
            tabs={[
              {
                id: 'inventory',
                label: 'Vault Inventory',
                content: (
                  <CrystalTable
                    caption="Fortress Trophy & Containment Registry"
                    rows={ARCHIVE_ROWS}
                    columns={ARCHIVE_COLUMNS}
                  />
                ),
              },
              {
                id: 'a11y',
                label: 'Accessibility Notes',
                content: (
                  <p style={{ fontSize: '0.88rem' }}>
                    Arrow keys navigate tabs via roving <code>tabIndex</code>. Table columns expose
                    <code>aria-sort</code> state and tabular-numeral alignment.
                  </p>
                ),
              },
            ]}
          />
        </CrystalCard>
      </div>

      <CrystalDialog
        open={dialogOpen}
        onClose={(rv) => {
          setDialogOpen(false);
          if (rv === 'confirm') {
            pushToast({
              title: 'Array Alignment Updated',
              message: `Sector ${sectorName} set to ${refraction}% refraction.`,
              tone: 'solar',
            });
          }
        }}
        title="Verify Sunstone Alignment"
        confirmLabel="Commit Alignment"
        cancelLabel="Cancel"
      >
        <p>
          Commit refraction calibration of <strong>{refraction}%</strong> for{' '}
          <strong>{sectorName}</strong>?
        </p>
      </CrystalDialog>
    </section>
  );
}
