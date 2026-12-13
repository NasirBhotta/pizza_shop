'use client';

import { useRef } from 'react';
import type { BrandBundle, ProductRevealSectionConfig } from '@contracts';
import { resolveAsset, ResponsivePicture } from '@assets';
import { useScrollProgress } from '@engine';

const clamp01 = (v: number) => Math.max(0, Math.min(1, v));
const range = (p: number, a: number, b: number) => clamp01((p - a) / Math.max(0.0001, b - a));
const easeOut = (t: number) => 1 - Math.pow(1 - t, 3);

const KILN_SPARKS = [
  { left: '16%', d: '4.6s', s: '4px', dx: '18px', delay: '-0.8s' },
  { left: '32%', d: '5.4s', s: '3px', dx: '-16px', delay: '-2.4s' },
  { left: '54%', d: '4.2s', s: '5px', dx: '22px', delay: '-1.5s' },
  { left: '72%', d: '5.8s', s: '3px', dx: '-20px', delay: '-3.1s' },
  { left: '84%', d: '4.9s', s: '4px', dx: '14px', delay: '-0.3s' },
] as const;

/**
 * ACT II — LIVE BAKE ON SEASONED CAST-IRON STONE TAWA (300vh Continuous Scroll Film).
 * - Photorealistic hammered seasoned cast-iron / volcanic basalt tawa pan with forged side loop handles
 *   and glowing molten under-rim kiln reflection (NO flat CSS grey circle!)
 * - Whole 360° organic-crust pizza slides in 3D perspective onto the sizzling tawa floor,
 *   crisping and deepening in golden warmth with soft atmospheric heat-vapor clouds & kiln sparks
 */
export function ProductRevealSection({
  config,
  bundle,
}: {
  readonly config: ProductRevealSectionConfig;
  readonly bundle: BrandBundle;
}) {
  const trackRef = useRef<HTMLDivElement>(null);
  const { progress: p, enabled } = useScrollProgress(trackRef);
  const asset = resolveAsset(bundle.assets, config.productAssetId);
  const tawaAsset = config.propAssetId
    ? resolveAsset(bundle.assets, config.propAssetId)
    : undefined;

  // Continuous scroll-choreographed baking physics
  const slideT = enabled ? easeOut(range(p, 0.0, 0.28)) : 1;
  const bakeT = enabled ? range(p, 0.24, 0.92) : 1;

  const tiltXDeg = enabled ? 20 - bakeT * 12 : 8;
  const pizzaXvw = (1 - slideT) * 38;
  const pizzaRot = (1 - slideT) * -140 + bakeT * 36;
  const pizzaBright = 0.80 + bakeT * 0.30;
  const pizzaSat = 0.84 + bakeT * 0.34;
  const pizzaContrast = 0.96 + bakeT * 0.14;
  const ringOffset = 301.6 * (1 - bakeT);
  const vaporOpacity = enabled ? range(p, 0.32, 0.78) : 0.85;
  const emberGlow = 0.25 + bakeT * 0.75;

  const lit1 = enabled ? range(p, 0.04, 0.22) : 1;
  const lit2 = enabled ? range(p, 0.28, 0.46) : 1;
  const lit3 = enabled ? range(p, 0.52, 0.72) : 1;

  const bakeSeconds = Math.round(bakeT * 90);
  const clockStr = `${String(Math.floor(bakeSeconds / 60)).padStart(2, '0')}:${String(bakeSeconds % 60).padStart(2, '0')}`;
  const tempC = Math.round(220 + bakeT * 230);

  const lines = [
    { title: 'Baked on stone.', detail: config.highlights[0]?.detail ?? '', lit: lit1 },
    { title: 'Topped your way.', detail: config.highlights[1]?.detail ?? '', lit: lit2 },
    { title: 'Out the door hot.', detail: config.highlights[2]?.detail ?? '', lit: lit3 },
  ];

  const activeLineIdx = p < 0.32 ? 0 : p < 0.58 ? 1 : 2;

  return (
    <section
      id={config.id}
      data-surface="dark"
      aria-labelledby={`${config.id}-title`}
      className="relative text-[#F3E8D4]"
    >
      <div
        ref={trackRef}
        data-scene-progress={Math.round(p * 100)}
        className={enabled ? 'relative h-[300vh]' : 'relative min-h-[100svh]'}
      >
        <div
          className={
            enabled
              ? 'sticky top-0 flex h-[100svh] w-full items-center overflow-hidden'
              : 'relative flex min-h-[100svh] w-full items-center overflow-hidden py-24'
          }
          style={{
            background:
              'radial-gradient(120% 90% at 50% 110%, #ff7a2f 0%, #b73a12 40%, #240c06 90%)',
          }}
        >
          {/* Subtle Dark Brick Oven Vault Vignette */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                'radial-gradient(95% 85% at 55% 52%, transparent 45%, rgba(12, 6, 4, 0.62) 100%)',
            }}
          />

          <div className="relative z-[2] mx-auto grid w-full max-w-[1360px] items-center gap-8 px-[6vw] py-14 lg:grid-cols-12 lg:gap-10">
            {/* LEFT — 3 MONUMENTAL IGNITING LINES */}
            <div className="lg:col-span-7">
              {config.eyebrow ? (
                <p
                  className="mb-4 text-[12px] uppercase tracking-[0.16em] text-[#FFD7A3]"
                  style={{ fontFamily: 'var(--font-space-mono)' }}
                >
                  {config.eyebrow}
                </p>
              ) : null}

              <h2 id={`${config.id}-title`} className="sr-only">
                {config.headline}
              </h2>

              <div className="space-y-2 sm:space-y-3">
                {lines.map((line) => (
                  <div
                    key={line.title}
                    className="uppercase leading-[0.91] tracking-[0.005em] transition-colors duration-150"
                    style={{
                      fontFamily: 'var(--font-display-family)',
                      fontSize: 'clamp(44px, 7.4vw, 128px)',
                      color: `rgba(243, 232, 212, ${(0.20 + line.lit * 0.80).toFixed(2)})`,
                    }}
                  >
                    {line.title}
                  </div>
                ))}
              </div>

              <p className="mt-6 max-w-md text-base font-medium leading-relaxed text-[#FFF0DB] sm:text-lg">
                {lines[activeLineIdx]?.detail || config.body}
              </p>
            </div>

            {/* RIGHT — PHOTOREALISTIC SEASONED CAST-IRON TAWA + 3D PERSPECTIVE WHOLE PIZZA + LIVE THERMAL GLOW */}
            <div className="flex flex-col items-center lg:col-span-5">
              <div
                className="relative aspect-square w-[min(78vw,360px)] sm:w-[min(45vw,475px)]"
                style={{ perspective: '1150px' }}
              >
                {/* Rising Kiln Sparks around the hot tawa */}
                {KILN_SPARKS.map((sp, idx) => (
                  <span
                    key={idx}
                    aria-hidden="true"
                    className="anim-ember pointer-events-none absolute bottom-[12%] z-[5] rounded-full"
                    style={
                      {
                        left: sp.left,
                        width: sp.s,
                        height: sp.s,
                        backgroundColor: '#FFD07A',
                        boxShadow: '0 0 10px 2px rgba(255, 130, 40, 0.9)',
                        opacity: emberGlow,
                        '--d': sp.d,
                        '--dx': sp.dx,
                        animationDelay: sp.delay,
                      } as React.CSSProperties
                    }
                  />
                ))}

                {/* Outer Precision Bake-Clock Ring */}
                <svg
                  viewBox="0 0 100 100"
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-[-3%] z-[4] h-[106%] w-[106%] -rotate-90"
                >
                  <circle
                    cx="50"
                    cy="50"
                    r="48.2"
                    fill="none"
                    stroke="rgba(243, 232, 212, 0.16)"
                    strokeWidth="1.1"
                    strokeDasharray="2 3"
                  />
                  <circle
                    cx="50"
                    cy="50"
                    r="48.2"
                    fill="none"
                    stroke="#FFB347"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                    strokeDasharray="301.6"
                    strokeDashoffset={ringOffset.toFixed(1)}
                  />
                </svg>

                {/* Soft Volumetric Atmospheric Heat-Vapor Plumes (NO cartoon squiggle lines!) */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-[14%] -top-[14%] z-[5] h-[38%]"
                  style={{ opacity: vaporOpacity }}
                >
                  <div
                    className="anim-steam absolute bottom-0 left-[12%] h-28 w-28 rounded-full blur-2xl"
                    style={{
                      background:
                        'radial-gradient(circle, rgba(255, 242, 224, 0.34) 0%, rgba(255, 200, 150, 0) 72%)',
                    }}
                  />
                  <div
                    className="anim-steam absolute bottom-2 left-[38%] h-32 w-32 rounded-full blur-2xl"
                    style={{
                      animationDelay: '-1.1s',
                      background:
                        'radial-gradient(circle, rgba(255, 245, 230, 0.38) 0%, rgba(255, 190, 140, 0) 74%)',
                    }}
                  />
                  <div
                    className="anim-steam absolute bottom-0 right-[12%] h-24 w-24 rounded-full blur-2xl"
                    style={{
                      animationDelay: '-2.1s',
                      background:
                        'radial-gradient(circle, rgba(255, 238, 216, 0.30) 0%, rgba(255, 180, 130, 0) 70%)',
                    }}
                  />
                </div>

                {/* 3D-TILTED SEASONED CAST-IRON / STONE TAWA & WHOLE 360° PIZZA */}
                <div
                  className="relative h-full w-full will-change-transform"
                  style={{
                    transformStyle: 'preserve-3d',
                    transform: `rotateX(${tiltXDeg.toFixed(1)}deg)`,
                  }}
                >
                  {/* Molten Kiln Ember Rim Reflection Underneath the Heavy Cast-Iron Tawa */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-[8%] rounded-full blur-2xl"
                    style={{
                      opacity: emberGlow,
                      background:
                        'radial-gradient(circle at 50% 62%, rgba(255, 132, 42, 0.85) 0%, rgba(255, 74, 18, 0.45) 58%, transparent 78%)',
                    }}
                  />

                  {/* Photorealistic Hammered Seasoned Cast-Iron Tawa with Forged Side Loop Handles */}
                  {tawaAsset ? (
                    <div
                      aria-hidden="true"
                      className="absolute inset-0 z-[1]"
                      style={{
                        filter: 'drop-shadow(0 30px 44px rgba(0, 0, 0, 0.82))',
                      }}
                    >
                      <ResponsivePicture
                        asset={tawaAsset}
                        transparent
                        className="h-full w-full"
                      />
                    </div>
                  ) : (
                    <div
                      aria-hidden="true"
                      className="absolute inset-[6%] z-[1] rounded-full bg-[#241E1B] shadow-2xl"
                    />
                  )}

                  {/* True 360° Organic-Crust Whole Pizza Resting Naturally Inside the Seasoned Tawa */}
                  <div
                    className="absolute inset-[13.5%] z-[2] will-change-transform"
                    style={{
                      transform: `translate3d(${pizzaXvw.toFixed(2)}vw, 0, 10px) rotate(${pizzaRot.toFixed(1)}deg)`,
                      opacity: Math.max(0.08, slideT),
                      filter: `brightness(${pizzaBright.toFixed(2)}) contrast(${pizzaContrast.toFixed(2)}) saturate(${pizzaSat.toFixed(2)}) drop-shadow(0 14px 18px rgba(0, 0, 0, 0.88))`,
                    }}
                  >
                    <ResponsivePicture
                      asset={asset}
                      transparent
                      className="h-full w-full"
                    />
                    {/* Subtle Live Kiln Fire Specular Sheen Across Melted Cheese */}
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-[6%] rounded-full mix-blend-screen"
                      style={{
                        opacity: (bakeT * 0.28).toFixed(2),
                        background:
                          'radial-gradient(circle at 46% 68%, rgba(255, 176, 76, 0.58) 0%, transparent 64%)',
                      }}
                    />
                  </div>
                </div>
              </div>

              {/* Live Cast-Iron Tawa Temperature & Bake Clock Readout */}
              <div
                className="mt-6 inline-flex items-center gap-3 rounded-full border border-[#F3E8D4]/20 bg-[#14110F]/55 px-5 py-2 text-center text-[12px] uppercase tracking-[0.14em] text-[#FFE8C8] backdrop-blur-md"
                style={{ fontFamily: 'var(--font-space-mono)' }}
              >
                <span
                  aria-hidden="true"
                  className="h-2 w-2 rounded-full bg-[#FF6A2B]"
                  style={{ boxShadow: '0 0 10px #FF6A2B' }}
                />
                <span>
                  CAST-IRON TAWA <strong className="text-white">{tempC}°C</strong> · BAKE CLOCK{' '}
                  <strong className="text-white">{clockStr}</strong>
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
