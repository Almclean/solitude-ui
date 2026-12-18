export type FortressThemeId = 'arctic-twilight' | 'polar-sunstone' | 'rao-alert';

export interface FortressThemeMeta {
  id: FortressThemeId;
  label: string;
  kryptonianCode: string;
  eraReference: string;
  description: string;
}

export const FORTRESS_THEMES: FortressThemeMeta[] = [
  {
    id: 'arctic-twilight',
    label: 'Arctic Twilight',
    kryptonianCode: 'KAL-EL',
    eraReference: '1978 Donner & 2013 Man of Steel',
    description:
      'Glacial abyss depths, translucent ice-quartz facets, and Yellow Sun gold focal actuators.',
  },
  {
    id: 'polar-sunstone',
    label: 'Polar Sunstone',
    kryptonianCode: 'SOL-EL',
    eraReference: '2025 Gunn & All-Star Superman',
    description:
      'Sun-drenched polar alabaster crystal capturing solar radiation for healing and restoration.',
  },
  {
    id: 'rao-alert',
    label: 'Rao Alert',
    kryptonianCode: 'RAO-09',
    eraReference: 'Red Sun Emergency Protocol',
    description:
      'Crimson Rao spectrum lock activated during Phantom Zone breaches or red solar interference.',
  },
];

export interface LoreReference {
  id: string;
  era: string;
  source: string;
  artifact: string;
  uiTranslation: string;
  tokenAccent: string;
}

export const LORE_REFERENCES: LoreReference[] = [
  {
    id: 'donner-1978',
    era: '1978 / 2006 Film',
    source: 'Superman: The Movie & Superman Returns',
    artifact: 'John Barry Crystal Palace & Sunstone Memory Console',
    uiTranslation:
      '45-degree chamfered quartz monoliths, recessed console slots, physical glowing crystal rods, and specular top-edge refraction.',
    tokenAccent: 'var(--accent-ice)',
  },
  {
    id: 'gunn-2025',
    era: '2025 Film',
    source: 'Superman (James Gunn / Beth Mickle)',
    artifact: '242 Fiberglass-Veined Resin Crystals & Solar Chamber',
    uiTranslation:
      'Internal fibrous crystalline striations in backgrounds, warm Yellow Sun healing gold CTAs, and Robot #4 / Kelex caretaker consoles.',
    tokenAccent: 'var(--accent-solar)',
  },
  {
    id: 'snyder-2013',
    era: '2013 Film',
    source: 'Man of Steel (Alex McDowell)',
    artifact: 'Liquid Geo Bio-Tech & Obsidian-Silver Pin Matrix',
    uiTranslation:
      'Interactive ferrofluid heightmap pin-matrix canvas, dark liquid obsidian card variants, and sculptural morphing reliefs.',
    tokenAccent: 'var(--text-secondary)',
  },
  {
    id: 'comics-silver-allstar',
    era: 'Silver Age / 1986 / 2006 Comics',
    source: 'All-Star Superman, John Byrne & S:TAS',
    artifact: 'Kandor Dome, 500,000-Ton Key & Smallville Cipher',
    uiTranslation:
      'Biosphere stasis monitor, heavy gold Dwarf-Star vault lock, Phantom Zone prism containment, and angular Kryptonian glyphs.',
    tokenAccent: 'var(--accent-biosphere)',
  },
];

export interface ColorTokenSpec {
  name: string;
  cssVar: string;
  role: string;
  contrastNote: string;
}

export const CORE_COLOR_TOKENS: ColorTokenSpec[] = [
  {
    name: 'Canvas Abyss',
    cssVar: '--bg-canvas',
    role: 'Primary page backdrop',
    contrastNote: 'Base layer',
  },
  {
    name: 'Quartz Monolith',
    cssVar: '--bg-surface-solid',
    role: 'Card & console body',
    contrastNote: '>= 12:1 with Primary Text',
  },
  {
    name: 'Recessed Well',
    cssVar: '--bg-recessed',
    role: 'Inputs, slots & wells',
    contrastNote: '>= 3:1 boundary contrast',
  },
  {
    name: 'Primary Crystal Text',
    cssVar: '--text-primary',
    role: 'Headings & key values',
    contrastNote: 'WCAG AAA (> 13:1)',
  },
  {
    name: 'Refraction Ice',
    cssVar: '--accent-ice',
    role: 'Crystal borders & telemetry',
    contrastNote: '>= 4.5:1 on surface',
  },
  {
    name: 'Yellow Sun Gold',
    cssVar: '--accent-solar',
    role: 'Primary solar CTAs & key',
    contrastNote: '>= 8:1 with button text',
  },
  {
    name: 'Kandor Biosphere',
    cssVar: '--accent-biosphere',
    role: 'Optimal stasis & life signs',
    contrastNote: 'Paired with check/orb icon',
  },
  {
    name: 'Rao Crimson',
    cssVar: '--accent-rao',
    role: 'Red sun & breach alerts',
    contrastNote: 'Paired with warning icon',
  },
  {
    name: 'Phantom Violet',
    cssVar: '--accent-phantom',
    role: 'Dimensional containment',
    contrastNote: 'Paired with prism icon',
  },
];
