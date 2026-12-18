# 💎 Solitude UI — Fortress of Solitude Design System

> *"Grown from Arctic quartz, not bolted together from generic dark-mode templates."*

[![React 19](https://img.shields.io/badge/React-19-61dafb?style=flat-square&logo=react&logoColor=040b14)](https://react.dev)
[![TypeScript](https://img.shields.io/badge/TypeScript-Strict-3178c6?style=flat-square&logo=typescript&logoColor=white)](https://www.typescriptlang.org)
[![Zero UI Deps](https://img.shields.io/badge/UI%20Dependencies-Zero-f5c249?style=flat-square)](./package.json)
[![Accessibility](https://img.shields.io/badge/WCAG%202.1%20AA-Verified-34d399?style=flat-square)](#-accessibility--modern-web-standards)
[![License: MIT](https://img.shields.io/badge/License-MIT-7dd8ff?style=flat-square)](./LICENSE)
[![Buy Me a Coffee](https://img.shields.io/badge/Buy%20Me%20a%20Coffee-Support%20Al-f5c249?style=flat-square&logo=buymeacoffee&logoColor=040b14)](https://buymeacoffee.com/alistaim)

**Solitude UI** is a React + TypeScript + modern CSS design system and interactive command-deck showcase modeled after **Superman's Fortress of Solitude** across nearly 50 years of films and comics — from Richard Donner's 1978 ice-crystal cathedral and Zack Snyder's *Man of Steel* ferrofluid bio-tech to *All-Star Superman*'s cosmic museum and James Gunn's 2025 solar-healing crystal spires.

No Tailwind bloat. No third-party UI kits. Just 45° chamfered quartz geometry, internal fiberglass crystal striations, native HTML top-layer overlays, and seven interactive Kryptonian consoles you can actually play with.

![Solitude UI Hero in Arctic Twilight](docs/screenshots/hero-arctic-twilight.png)

---

## ✨ Three Fortress Atmospheres

Switch the entire Sanctuary's refraction profile at runtime with `data-theme`:

| `arctic-twilight` *(Default Dark)* | `polar-sunstone` *(Light Mode)* | `rao-alert` *(Red Sun Protocol)* |
|---|---|---|
| Glacial abyss `#040b14`, cyan ice refraction, and Yellow Sun gold focal actuators | Sun-drenched alabaster quartz (`#edf5fb`) contrasted with dark `obsidian` Liquid Geo panels | Crimson Rao spectrum lock for Phantom Zone breaches and red solar interference |

<table>
  <tr>
    <td><img src="docs/screenshots/polar-sunstone-light.png" alt="Solitude UI in Polar Sunstone light mode showing Liquid Geo and Solar Healing Chamber" /></td>
    <td><img src="docs/screenshots/rao-alert-sanctuary.png" alt="Solitude UI in Rao Alert crimson mode showing Dwarf-Star Key and Kelex Console" /></td>
  </tr>
</table>

---

## 🎬 Canonical Film & Comic Lineage

Every surface, control, and widget traces directly to Superman visual canon:

| Era / Source | Iconic Reference | How Solitude UI Translates It |
|---|---|---|
| **1978 *Superman* & 2006 *Superman Returns*** (Richard Donner / John Barry) | Grown Arctic crystal monoliths & physical memory rods | 45° chamfered quartz polygons, polar rim highlights, and the 6-slot **Sunstone Memory Rod Console** |
| **2025 *Superman*** (James Gunn / Beth Mickle) | 242 fiberglass-veined resin crystals, solar healing & Robot #4 | Diagonal internal crystal veining across cards, Yellow Sun gold CTAs, **Solar Healing Chamber** & **Kelex + Robot #4** telemetry |
| **2013 *Man of Steel*** (Zack Snyder / Alex McDowell) | Liquid Geo bio-tech & obsidian-silver pin reliefs | High-contrast dark `obsidian` surface variant & live `<canvas>` **Liquid Geo Ferrofluid Display** |
| **Silver Age, John Byrne (*Man of Steel* 1986), *S:TAS* & *All-Star Superman*** | Bottle City of Kandor, Phantom Zone prism, 500,000-ton key & Smallville cipher | **Kandor Monitor**, **Phantom Zone Containment**, **Dwarf-Star Vault Key**, House of El crest & **A–Z / 0–9 Kryptonian Cipher** glyphs |

---

## 🛸 Seven Interactive Fortress Consoles (Widgets)

Open the showcase studio (`npm run dev`) to operate the full Command Deck:

1. **Sunstone Memory Rod Console** — Seat any of 6 physical crystal rods (*Jor-El*, *Codex*, *Sol Core*, *Kandor*, *Phantom*, *K-Vault*) to project holographic excerpts, coordinates, and live harmonic bars.
2. **Liquid Geo Ferrofluid Display** — Interactive `26×14` HTML5 `<canvas>` pin-matrix sculpture morphing smoothly between *House of El*, *Rao Orbit*, *Arctic Spires*, and *Scout Ship* with pointer ripple physics.
3. **Solar Healing Chamber** — Tune stellar temperature from `2,800K` (Red Rao attenuation alert) through `5,778K` (Yellow Sol optimal healing) up to `11,500K` (Blue Supergiant overcharge) — and sync the global Fortress theme.
4. **Bottle City of Kandor** — Miniature glowing Krypton spires inside a protective bell-jar dome with force-field switch and solar lamp spectrum selector.
5. **Phantom Zone Containment** — Hovering null-space diamond prism, seal integrity radial gauge, inmate manifest, and modal-confirmed containment cycle.
6. **500,000-Ton Dwarf-Star Vault Key** — Sculptural degenerate-matter vault key that unseals the Inner Armory and fires Fortress toast notifications.
7. **Kelex & Robot #4 Caretaker Console** — Geothermal/camouflage telemetry, keyboard-navigable log filter tabs, and live diagnostic sweeps.

![Fortress Command Deck Widgets](docs/screenshots/widgets-sunstone-geo.png)

---

## 🧩 Core Crystal Components

Zero external component libraries — built cleanly with React 19 + layered modern CSS (`@layer reset, tokens, base, theme, components, widgets, utilities`):

- **Identity & Glyphs**: `HouseOfElCrest`, `KryptonianGlyph`, `KryptonianGlyphString` *(including an interactive live Kryptonian Cipher Translator where `S` mirrors the House of El crest!)*
- **Surfaces & Signaling**: `CrystalCard` (`monolith`, `sunstone`, `obsidian`, `recessed`), `CrystalButton` (`solar`, `crystal`, `obsidian`, `phantom`, `ghost`), `CrystalBadge`, `CrystalAlert`
- **Recessed Crystal Form Controls**: `CrystalTextField`, `CrystalTextarea`, `CrystalSelect`, faceted `CrystalSwitch`, `CrystalCheckbox`, diamond `CrystalRadioGroup`, and hexagonal Sunstone `CrystalSlider`
- **Navigation, Data & Top-Layer Overlays**: `CrystalTabs`, `CrystalProgressBar`, `CrystalRadialGauge`, sortable `CrystalTable`, native `<dialog>` `CrystalDialog`, anchored `[popover="auto"]` `CrystalPopover`, and focus-aware `[popover="manual"]` `CrystalToastProvider` / `useFortressToast`

![Core Crystal Components Showcase](docs/screenshots/components-showcase.png)

### Example Usage

```tsx
import {
  CrystalButton,
  CrystalCard,
  CrystalBadge,
  CrystalToastProvider,
  useFortressToast,
} from './src/components';

function ConsoleCard() {
  const { pushToast } = useFortressToast();

  return (
    <CrystalCard
      variant="sunstone"
      eyebrow="Polar Zenith Array"
      title="Solar Collector Matrix"
      kryptonianLabel="SOL-5778"
      headerAction={<CrystalBadge tone="biosphere">OPTIMAL</CrystalBadge>}
    >
      <p>242 crystal spires aligned for maximum Yellow Sun refraction.</p>
      <CrystalButton
        variant="solar"
        onClick={() =>
          pushToast({
            title: 'Alignment Locked',
            message: 'Solar healing chamber operating at 98% flux.',
            tone: 'solar',
          })
        }
      >
        Engage Solar Focus
      </CrystalButton>
    </CrystalCard>
  );
}
```

---

## ♿ Accessibility & Modern Web Standards

Crystal sci-fi UIs usually sacrifice usability for glow effects. **Solitude UI** was audited across all three themes and a `375×812` mobile viewport:

- **WCAG 2.1 AA Contrast Verified**: `>= 4.5:1` across normal text, card eyebrows, solar buttons, and dark `obsidian` cards even in `polar-sunstone` light mode (`oklab` `color-mix()` tokens + scoped obsidian surface tokens).
- **Unclipped Keyboard Focus Rings**: Chamfered polygons live on `::before` / `::after` layers so `:focus-visible` outlines (`2px solid`, `3px` offset) are never clipped.
- **Native Top-Layer Semantics**: Real `<dialog>` (`showModal()`, `closedby="any"` + pointer-bounds fallback, `overscroll-behavior: contain`) and native `[popover]` with CSS Anchor Positioning + `beforetoggle` JS fallback.
- **Zero Mobile Reflow Overflow**: Verified `0px` horizontal overflow at `375×812`, coarse-pointer `44px` touch targets, `prefers-reduced-motion` support, and `@media (forced-colors: active)` Windows High Contrast support.

---

## 🚀 Quick Start

```sh
git clone https://github.com/Almclean/solitude-ui.git
cd solitude-ui
npm install
npm run dev
```

Build and typecheck:

```sh
npm run typecheck
npm run build
```

---

## ☕ Support

If you enjoy **Solitude UI** and want to support Alistair McLean's work:

<a href="https://buymeacoffee.com/alistaim" target="_blank" rel="noopener noreferrer">
  <img src="https://cdn.buymeacoffee.com/buttons/v2/default-yellow.png" alt="Buy Me A Coffee — Support Alistair McLean" height="48" />
</a>

---

## 📄 License & Note

Released under the [MIT License](./LICENSE).

*This is an unofficial, fan-made open-source design system inspired by Superman comics and films. Superman, the Fortress of Solitude, and related characters are trademarks of DC Comics / Warner Bros.*
