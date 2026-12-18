import { useEffect, useRef, useState } from 'react';
import { CrystalBadge, CrystalButton, CrystalCard } from '../components';

type GeoPresetId = 'crest' | 'rao' | 'spires' | 'scout';

interface GeoPreset {
  id: GeoPresetId;
  label: string;
  caption: string;
}

const GEO_PRESETS: GeoPreset[] = [
  { id: 'crest', label: 'House of El', caption: 'Heraldic pentagonal S-matrix' },
  { id: 'rao', label: 'Rao Orbit', caption: 'Krypton & twin moons orbital lock' },
  { id: 'spires', label: 'Arctic Spires', caption: 'Fortress crystalline ridge scan' },
  { id: 'scout', label: 'Scout Ship', caption: 'Ancient vessel hull geometry' },
];

function sampleHeightmap(preset: GeoPresetId, nx: number, ny: number): number {
  const dx = nx - 0.5;
  const dy = ny - 0.5;
  const dist = Math.hypot(dx, dy);

  if (preset === 'crest') {
    const insideDiamond = Math.abs(dx) * 1.45 + Math.abs(dy) * 1.15 < 0.42;
    const sWave = Math.abs(dy - Math.sin(dx * 7.5) * 0.14) < 0.085 && Math.abs(dx) < 0.25;
    if (sWave) return 0.96;
    if (insideDiamond) return 0.55;
    return 0.14;
  }

  if (preset === 'rao') {
    const core = Math.exp(-dist * dist * 24) * 0.98;
    const ring = Math.exp(-Math.pow(dist - 0.34, 2) * 140) * 0.68;
    return Math.min(1, core + ring + 0.1);
  }

  if (preset === 'spires') {
    const peaks =
      Math.max(
        0,
        1 - Math.abs(nx - 0.24) * 5.2 - Math.abs(ny - 0.52) * 2.1,
      ) * 0.85 +
      Math.max(
        0,
        1 - Math.abs(nx - 0.5) * 4.5 - Math.abs(ny - 0.4) * 1.8,
      ) * 1.0 +
      Math.max(
        0,
        1 - Math.abs(nx - 0.76) * 5.2 - Math.abs(ny - 0.55) * 2.2,
      ) * 0.78;
    return Math.min(1, peaks + 0.12);
  }

  // Scout Ship hull profile
  const hull = Math.exp(-(dx * dx * 18 + dy * dy * 48));
  const fin = Math.exp(-(Math.pow(dx + 0.22, 2) * 22 + Math.pow(dy, 2) * 120)) * 0.6;
  return Math.min(1, hull * 0.95 + fin + 0.1);
}

export function LiquidGeoDisplay() {
  const [preset, setPreset] = useState<GeoPresetId>('crest');
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const pointerRef = useRef<{ x: number; y: number; active: boolean }>({
    x: 0.5,
    y: 0.5,
    active: false,
  });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const cols = 26;
    const rows = 14;
    const heights = new Float32Array(cols * rows);
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let rafId = 0;

    const renderFrame = (time: number) => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const rect = canvas.getBoundingClientRect();
      const width = Math.max(300, Math.round(rect.width));
      const height = 230;

      if (canvas.width !== width * dpr || canvas.height !== height * dpr) {
        canvas.width = width * dpr;
        canvas.height = height * dpr;
      }

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, width, height);

      const cellW = width / (cols + 2);
      const cellH = height / (rows + 2);
      const phase = reducedMotion ? 0 : time * 0.0022;

      for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
          const nx = c / (cols - 1);
          const ny = r / (rows - 1);
          let target = sampleHeightmap(preset, nx, ny);

          if (!reducedMotion) {
            target += Math.sin(nx * 8 + phase) * Math.cos(ny * 6 - phase) * 0.04;
          }

          if (pointerRef.current.active) {
            const pDist = Math.hypot(nx - pointerRef.current.x, ny - pointerRef.current.y);
            if (pDist < 0.22) {
              target = Math.min(1, target + (1 - pDist / 0.22) * 0.45);
            }
          }

          const idx = r * cols + c;
          heights[idx] = reducedMotion ? target : heights[idx] + (target - heights[idx]) * 0.14;
          const h = Math.max(0.08, Math.min(1, heights[idx]));

          const px = (c + 1) * cellW;
          const basePy = (r + 1.35) * cellH;
          const colHeight = h * 26;
          const w = Math.max(4, cellW * 0.66);

          // Metallic ferrofluid column body
          const shade = Math.round(90 + h * 150);
          ctx.fillStyle = `rgb(${Math.round(shade * 0.72)}, ${Math.round(shade * 0.85)}, ${shade})`;
          ctx.fillRect(px - w / 2, basePy - colHeight, w, colHeight);

          // Specular top pin facet
          ctx.fillStyle = h > 0.7 ? '#9ce4ff' : '#cbd5e1';
          ctx.fillRect(px - w / 2, basePy - colHeight - 2, w, 2.5);
        }
      }

      if (!reducedMotion) {
        rafId = window.requestAnimationFrame(renderFrame);
      }
    };

    if (reducedMotion) {
      renderFrame(0);
    } else {
      rafId = window.requestAnimationFrame(renderFrame);
    }

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, [preset]);

  const activeMeta = GEO_PRESETS.find((p) => p.id === preset) ?? GEO_PRESETS[0];

  return (
    <CrystalCard
      variant="obsidian"
      eyebrow="2013 Man of Steel // Alex McDowell"
      title="Liquid Geo Ferrofluid Display"
      kryptonianLabel="BIO-GEO"
      headerAction={<CrystalBadge tone="arctic">PIN MATRIX 26×14</CrystalBadge>}
      footer={
        <>
          <span style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>{activeMeta.caption}</span>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.4rem' }}>
            {GEO_PRESETS.map((item) => (
              <CrystalButton
                key={item.id}
                size="sm"
                variant={item.id === preset ? 'solar' : 'obsidian'}
                aria-pressed={item.id === preset}
                onClick={() => setPreset(item.id)}
              >
                {item.label}
              </CrystalButton>
            ))}
          </div>
        </>
      }
    >
      <div className="liquid-geo-stage">
        <canvas
          ref={canvasRef}
          className="liquid-geo-canvas"
          role="img"
          aria-label={`Liquid Geo ferrofluid sculpture displaying ${activeMeta.label}: ${activeMeta.caption}`}
          onPointerMove={(e) => {
            const rect = e.currentTarget.getBoundingClientRect();
            pointerRef.current = {
              x: (e.clientX - rect.left) / rect.width,
              y: (e.clientY - rect.top) / rect.height,
              active: true,
            };
          }}
          onPointerLeave={() => {
            pointerRef.current.active = false;
          }}
        />
      </div>
    </CrystalCard>
  );
}
