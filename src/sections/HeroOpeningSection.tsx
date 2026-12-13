'use client';

import { useRef } from 'react';
import type { BrandBundle, HeroOpeningSectionConfig } from '@contracts';
import { resolveAsset, ResponsivePicture } from '@assets';
import { MotionPreferenceToggle, useScrollProgress } from '@engine';

const EMBERS = [
  { left: '14%', d: '7s', s: '4px', dx: '32px', delay: '-1s' },
  { left: '24%', d: '9s', s: '3px', dx: '-22px', delay: '-5s' },
  { left: '34%', d: '6.2s', s: '5px', dx: '26px', delay: '-3s' },
  { left: '43%', d: '8.2s', s: '3px', dx: '-30px', delay: '-6s' },
  { left: '52%', d: '7.5s', s: '4px', dx: '18px', delay: '-2s' },
  { left: '61%', d: '10s', s: '3px', dx: '-28px', delay: '-7s' },
  { left: '70%', d: '6.6s', s: '5px', dx: '34px', delay: '-4s' },
  { left: '79%', d: '8.8s', s: '4px', dx: '-18px', delay: '-8s' },
  { left: '86%', d: '7.2s', s: '3px', dx: '22px', delay: '-2.5s' },
  { left: '20%', d: '8.5s', s: '4px', dx: '16px', delay: '-4.2s' },
] as const;

// Precomputed arch voussoir brick angles around the stone oven mouth (cx=400, cy=430, r=244)
const ARCH_VOUSSOIRS = Array.from({ length: 15 }, (_, i) => {
  const deg = -180 + i * (180 / 14);
  const rad = (deg * Math.PI) / 180;
  const x1 = 400 + Math.cos(rad) * 228;
  const y1 = 430 + Math.sin(rad) * 184;
  const x2 = 400 + Math.cos(rad) * 268;
  const y2 = 430 + Math.sin(rad) * 218;
  return { x1: x1.toFixed(1), y1: y1.toFixed(1), x2: x2.toFixed(1), y2: y2.toFixed(1) };
});

const clamp01 = (v: number) => Math.max(0, Math.min(1, v));
const range = (p: number, a: number, b: number) => clamp01((p - a) / Math.max(0.0001, b - a));
const easeIn = (t: number) => t * t;
const easeOut = (t: number) => 1 - (1 - t) * (1 - t);

/**
 * ACT I — THE 3D WOODEN PEEL LAUNCH & BRICK STONE HEARTH PORTAL (320vh Continuous Scroll Film).
 * - True 360° organic-crust transparent overhead pizza resting on a handcrafted oak wooden peel
 *   in 3D perspective (zero fake circle crop, zero border ring!)
 * - As you scroll: the oak peel tilts in 3D space (rotateX 14deg -> 54deg), thrusts toward the
 *   brick masonry oven arch, launches the spinning whole pizza onto the glowing coal-lit hearth
 *   deck, and pulls back out while the oven zooms scale 1 -> 8.2 into the fire
 */
export function HeroOpeningSection({
  config,
  bundle,
}: {
  readonly config: HeroOpeningSectionConfig;
  readonly bundle: BrandBundle;
}) {
  const trackRef = useRef<HTMLDivElement>(null);
  const { progress: p, enabled } = useScrollProgress(trackRef);
  const heroAsset = resolveAsset(bundle.assets, config.heroAssetId);
  const peelAsset = config.propAssetId
    ? resolveAsset(bundle.assets, config.propAssetId)
    : undefined;

  const words = config.headline.trim().split(/\s+/);
  const wordLeft = words[0] ?? config.headline;
  const wordRight = words.slice(1).join(' ') || bundle.brand.location.city;

  const splitT = enabled ? range(p, 0, 0.48) : 0;
  const metaOut = enabled ? 1 - range(p, 0.0, 0.14) : 1;
  const ovenZoom = enabled ? 1 + easeIn(range(p, 0.0, 1.0)) * 7.2 : 1;

  // 3D Baker's Peel Launch Choreography:
  // 0..0.34: Peel + Pizza tilt forward into 3D depth toward the oven mouth
  // 0.34..0.84: Peel pulls back downward out of frame while Pizza glides & spins into the fire!
  const thrustT = enabled ? easeOut(range(p, 0.0, 0.36)) : 0;
  const releaseT = enabled ? easeIn(range(p, 0.32, 0.84)) : 0;

  const tiltXDeg = enabled ? 13 + thrustT * 34 + releaseT * 10 : 12;
  const pizzaYvh = thrustT * 12 + releaseT * 24;
  const pizzaScale = 1 - thrustT * 0.18 - releaseT * 0.54;
  const pizzaRotZ = enabled ? p * 260 : 0;
  const pizzaOpacity = enabled ? 1 - range(p, 0.68, 0.88) : 1;

  // Peel moves with pizza during thrust, then retracts cleanly downward (`+48vh`) on release!
  const peelRetractVh = releaseT * 56;
  const peelOpacity = enabled ? 1 - range(p, 0.44, 0.68) : 1;

  const fireFlash = enabled ? easeOut(range(p, 0.58, 0.98)) : 0;

  return (
    <section
      id={config.id}
      data-surface="dark"
      aria-labelledby={`${config.id}-title`}
      className="relative bg-[#14110F] text-[#F3E8D4]"
    >
      <div
        ref={trackRef}
        data-scene-progress={Math.round(p * 100)}
        className={enabled ? 'relative h-[320vh]' : 'relative min-h-[100svh]'}
      >
        <div
          className={
            enabled
              ? 'sticky top-0 h-[100svh] w-full overflow-hidden'
              : 'relative min-h-[100svh] w-full overflow-hidden'
          }
        >
          {/* Textured Dark Brick Hearth Wall + Upward Kiln Glow */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                'radial-gradient(90% 72% at 50% 100%, rgba(255, 106, 43, 0.34), transparent 66%), repeating-linear-gradient(0deg, transparent 0 58px, rgba(0, 0, 0, 0.44) 58px 60px), repeating-linear-gradient(90deg, transparent 0 118px, rgba(0, 0, 0, 0.30) 118px 120px), #191411',
            }}
          />

          {/* Live Rising Glowing Ember Sparks */}
          {EMBERS.map((em, idx) => (
            <span
              key={idx}
              aria-hidden="true"
              className="anim-ember pointer-events-none absolute -bottom-3 z-[2] rounded-full"
              style={
                {
                  left: em.left,
                  width: em.s,
                  height: em.s,
                  backgroundColor: '#FFB347',
                  boxShadow: '0 0 10px 2px rgba(255, 140, 50, 0.85)',
                  '--d': em.d,
                  '--dx': em.dx,
                  animationDelay: em.delay,
                } as React.CSSProperties
              }
            />
          ))}

          {/* 3D-SHADED TERRACOTTA BRICK MASONRY STONE DOME OVEN */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute bottom-0 left-1/2 z-[1] origin-[50%_78%] will-change-transform"
            style={{
              width: 'min(90vw, 860px)',
              transform: `translate3d(-50%, 0, 0) scale(${ovenZoom.toFixed(3)})`,
            }}
          >
            <svg viewBox="0 0 800 700" className="block h-auto w-full">
              <defs>
                <radialGradient id="spOvMouth" cx="50%" cy="82%" r="72%">
                  <stop offset="0" stopColor="#FFF0B8" />
                  <stop offset="0.28" stopColor="#FF9636" />
                  <stop offset="0.68" stopColor="#C23610" />
                  <stop offset="1" stopColor="#380E06" />
                </radialGradient>
                <radialGradient id="spOvHalo" cx="50%" cy="54%" r="52%">
                  <stop offset="0" stopColor="#FF7A2B" stopOpacity="0.68" />
                  <stop offset="1" stopColor="#FF7A2B" stopOpacity="0" />
                </radialGradient>
                <linearGradient id="spOvDome" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0" stopColor="#49392F" />
                  <stop offset="0.55" stopColor="#2B211B" />
                  <stop offset="1" stopColor="#18120F" />
                </linearGradient>
                <linearGradient id="spArchBrick" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0" stopColor="#6E4730" />
                  <stop offset="1" stopColor="#3D261A" />
                </linearGradient>
                <linearGradient id="spBasaltSill" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0" stopColor="#5C4A3E" />
                  <stop offset="0.3" stopColor="#2F2621" />
                  <stop offset="1" stopColor="#161210" />
                </linearGradient>
              </defs>

              {/* Ambient Warm Kiln Halo */}
              <ellipse cx="400" cy="550" rx="560" ry="430" fill="url(#spOvHalo)" />

              {/* Outer Terracotta & Volcanic Stone Dome Shell */}
              <path
                d="M34 700 V340 Q34 72 400 72 Q766 72 766 340 V700 Z"
                fill="url(#spOvDome)"
                stroke="#5B473B"
                strokeWidth="3.5"
              />
              {/* Concentric Masonry Courses */}
              <path
                d="M84 700 V352 Q84 126 400 126 Q716 126 716 352 V700"
                fill="none"
                stroke="#120D0A"
                strokeOpacity="0.55"
                strokeWidth="2.5"
              />
              <path
                d="M128 700 V382 Q128 184 400 184 Q672 184 672 382 V700"
                fill="none"
                stroke="#120D0A"
                strokeOpacity="0.45"
                strokeWidth="2"
              />

              {/* Radial Terracotta Arch Brick Collar Surrounding the Mouth */}
              <path
                d="M134 672 V430 Q134 212 400 212 Q666 212 666 430 V672 Z"
                fill="url(#spArchBrick)"
                stroke="#23140D"
                strokeWidth="3"
              />
              {/* Radial Voussoir Mortar Joints */}
              {ARCH_VOUSSOIRS.map((v, i) => (
                <line
                  key={i}
                  x1={v.x1}
                  y1={v.y1}
                  x2={v.x2}
                  y2={v.y2}
                  stroke="#1E110B"
                  strokeWidth="2.4"
                  opacity="0.72"
                />
              ))}
              {/* Vertical Jamb Mortar Lines */}
              {[470, 520, 570, 620].map((y) => (
                <g key={y} stroke="#1E110B" strokeWidth="2.4" opacity="0.7">
                  <line x1="134" y1={y} x2="172" y2={y} />
                  <line x1="628" y1={y} x2="666" y2={y} />
                </g>
              ))}

              {/* Deep 3D Oven Interior Vault & Glowing Firebox */}
              <path
                d="M172 672 V430 Q172 248 400 248 Q628 248 628 430 V672 Z"
                fill="url(#spOvMouth)"
                stroke="#8F4F28"
                strokeWidth="5"
              />

              {/* Perspective Stone Baking Deck Floor Inside the Oven */}
              <polygon
                points="174,672 226,596 574,596 626,672"
                fill="#3E1C0E"
                stroke="#FF8C38"
                strokeOpacity="0.35"
                strokeWidth="1.5"
              />

              {/* Glowing Wood-Coal Ember Bed Along Rear Hearth */}
              <ellipse cx="400" cy="602" rx="165" ry="16" fill="#FF5E1A" opacity="0.78" />
              <ellipse cx="400" cy="600" rx="120" ry="8" fill="#FFE08C" opacity="0.85" />

              {/* Live Flickering Multi-Layered Oven Flames */}
              <g className="anim-flame">
                <path
                  d="M276 625 Q258 530 318 474 Q334 522 368 504 Q356 432 410 376 Q430 456 472 496 Q484 456 510 436 Q550 518 518 625 Z"
                  fill="#FF9E3D"
                  opacity="0.92"
                />
              </g>
              <g className="anim-flame" style={{ animationDelay: '-0.42s' }}>
                <path
                  d="M334 625 Q326 565 370 528 Q388 566 410 548 Q418 510 446 492 Q476 564 460 625 Z"
                  fill="#FFF2C6"
                />
              </g>

              {/* Heavy Beveled Dark Basalt Hearth Ledge / Sill */}
              <rect
                x="110"
                y="666"
                width="580"
                height="34"
                rx="4"
                fill="url(#spBasaltSill)"
                stroke="#7A5A46"
                strokeWidth="1.5"
              />
              <line
                x1="120"
                y1="668"
                x2="680"
                y2="668"
                stroke="#FFB36B"
                strokeOpacity="0.45"
                strokeWidth="2"
              />
            </svg>
          </div>

          {/* Cinematic Edge Vignette */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 z-[2]"
            style={{
              background:
                'radial-gradient(120% 90% at 50% 45%, transparent 38%, rgba(10, 8, 6, 0.86) 100%)',
            }}
          />

          {/* Top Left Location Meta */}
          <div
            className="pointer-events-none absolute left-[6vw] top-[88px] z-[4] flex items-center gap-3 text-[12px] uppercase tracking-[0.12em] text-[#BDAE97]"
            style={{
              fontFamily: 'var(--font-space-mono)',
              opacity: metaOut,
            }}
          >
            <span>
              {config.eyebrow ?? `${bundle.brand.location.city}, ${bundle.brand.location.country}`}
            </span>
            <i className="hidden h-px w-9 bg-[#BDAE97]/60 sm:block" aria-hidden="true" />
            <span className="hidden sm:inline">Dine-In · Takeaway · Delivery</span>
          </div>

          {/* MONUMENTAL SPLIT DISPLAY HEADLINE — STONE flies Left, PIZZA (hollow stroke) flies Right */}
          <h1
            id={`${config.id}-title`}
            className="pointer-events-none absolute inset-x-0 top-[14vh] z-[3] m-0 uppercase leading-[0.88] tracking-[0.005em] select-none sm:top-[13vh]"
            style={{
              fontFamily: 'var(--font-display-family)',
              fontSize: 'clamp(84px, 21vw, 330px)',
            }}
          >
            <span
              className="block whitespace-nowrap pl-[4vw] will-change-transform"
              style={{
                color: '#F3E8D4',
                transform: `translate3d(${(-splitT * 70).toFixed(2)}vw, 0, 0)`,
                opacity: 1 - splitT,
              }}
            >
              {wordLeft}
            </span>
            <span
              className="block whitespace-nowrap pr-[4vw] text-right will-change-transform"
              style={{
                color: 'transparent',
                WebkitTextStroke: '2.5px #F3E8D4',
                transform: `translate3d(${(splitT * 70).toFixed(2)}vw, 0, 0)`,
                opacity: 1 - splitT,
              }}
            >
              {wordRight}
            </span>
          </h1>

          {/* 3D PERSPECTIVE OAK PIZZA PEEL + TRUE 360° ORGANIC-CRUST OVERHEAD PIZZA */}
          <div
            className="pointer-events-none absolute left-1/2 top-[45vh] z-[4] will-change-transform"
            style={{
              width: 'min(54vw, 338px)',
              perspective: '1150px',
              transform: `translate3d(-50%, calc(-50% + ${pizzaYvh.toFixed(2)}vh), 0) scale(${pizzaScale.toFixed(3)})`,
              opacity: pizzaOpacity,
            }}
          >
            <div
              className="relative aspect-square w-full will-change-transform"
              style={{
                transformStyle: 'preserve-3d',
                transform: `rotateX(${tiltXDeg.toFixed(1)}deg)`,
              }}
            >
              {/* Handcrafted Roasted-Oak Wooden Pizza Peel Paddle underneath the pizza */}
              {peelAsset ? (
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute left-1/2 top-[-3%] w-[104%] will-change-transform"
                  style={{
                    transform: `translate3d(-50%, ${peelRetractVh.toFixed(1)}vh, -10px)`,
                    opacity: peelOpacity,
                    filter:
                      'drop-shadow(0 28px 36px rgba(0, 0, 0, 0.84)) drop-shadow(0 -4px 20px rgba(255, 118, 43, 0.30))',
                  }}
                >
                  <ResponsivePicture
                    asset={peelAsset}
                    transparent
                    className="block h-auto w-full"
                  />
                </div>
              ) : null}

              {/* True 360° Organic-Crust Whole Stone-Baked Pizza (NO circle crop, NO border ring!) */}
              <div
                className="relative z-[2] h-full w-full will-change-transform"
                style={{
                  transform: `rotate(${pizzaRotZ.toFixed(1)}deg)`,
                  filter:
                    'drop-shadow(0 16px 22px rgba(0, 0, 0, 0.86)) drop-shadow(0 -4px 18px rgba(255, 128, 48, 0.28))',
                }}
              >
                <ResponsivePicture
                  asset={heroAsset}
                  transparent
                  className="h-full w-full"
                />
              </div>
            </div>
          </div>

          {/* Bottom Bar: Tagline + Ember CTA + Animated Scroll Cue */}
          <div
            className="absolute inset-x-[6vw] bottom-[5vh] z-[5] flex flex-wrap items-center justify-between gap-4"
            style={{
              opacity: metaOut,
              pointerEvents: metaOut > 0.15 ? 'auto' : 'none',
            }}
          >
            <p className="m-0 max-w-[26ch] text-lg font-medium leading-[1.28] text-[#F3E8D4] sm:text-2xl">
              {config.subtitle}
            </p>

            <div className="flex flex-wrap items-center gap-2 sm:gap-5">
              <a
                href={config.primaryCta.href}
                className="inline-flex min-h-[48px] items-center justify-center rounded-full px-5 text-base font-bold transition-all duration-150 hover:brightness-110 sm:px-7"
                style={{
                  backgroundColor: 'var(--color-brand-primary)',
                  color: 'var(--color-ink-on-primary)',
                }}
              >
                {config.primaryCta.label}
              </a>

              {!enabled ? <MotionPreferenceToggle /> : config.showScrollHint ? (
                <div
                  aria-hidden="true"
                  className="hidden items-center gap-3 text-[12px] uppercase tracking-[0.14em] text-[#BDAE97] sm:flex"
                  style={{ fontFamily: 'var(--font-space-mono)' }}
                >
                  <span className="anim-cue-line block h-11 w-px bg-[#F3E8D4]" />
                  <span>Scroll into the oven</span>
                </div>
              ) : null}
            </div>
          </div>

          {/* Seamless Blazing Fire Flash Transition Overlay into Act II */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 z-[6]"
            style={{
              opacity: fireFlash,
              background:
                'radial-gradient(120% 90% at 50% 110%, #ff7a2f 0%, #b73a12 40%, #2a0f08 90%)',
            }}
          />
        </div>
      </div>
    </section>
  );
}
