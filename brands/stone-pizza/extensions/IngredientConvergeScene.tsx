'use client';

import { DeliveryRide2D } from './DeliveryRide2D';
import { useRef } from 'react';
import type { BrandBundle, CustomExtensionSectionConfig } from '@contracts';
import { useScrollProgress } from '@engine';

const clamp01 = (v: number) => Math.max(0, Math.min(1, v));
const range = (p: number, a: number, b: number) => clamp01((p - a) / Math.max(0.0001, b - a));

const RIDE_STAGES = [
  { num: '01', label: 'Order', caption: 'You order.', sub: 'Pick your flavor & size in seconds.' },
  { num: '02', label: 'Bake', caption: 'We bake.', sub: 'Stone-baked hot at 450°C in Yadgar Plaza.' },
  { num: '03', label: 'Pack', caption: 'We pack.', sub: 'Locked inside our insulated thermal carrier.' },
  { num: '04', label: 'Ride', caption: 'We ride.', sub: 'Yadgar Plaza · Old Sargodha–Gujrat Rd · Phalia' },
  { num: '05', label: 'Door', caption: 'You eat.', sub: 'Piping hot Stone Pizza right at your doorstep.' },
] as const;

const STARS = [
  { left: '8%', top: '12%', size: 3, delay: '0s' },
  { left: '17%', top: '24%', size: 2, delay: '0.8s' },
  { left: '26%', top: '10%', size: 3, delay: '1.5s' },
  { left: '38%', top: '19%', size: 2, delay: '0.4s' },
  { left: '49%', top: '9%', size: 2.5, delay: '1.1s' },
  { left: '61%', top: '14%', size: 3, delay: '1.8s' },
  { left: '72%', top: '22%', size: 2, delay: '0.3s' },
  { left: '82%', top: '11%', size: 3, delay: '0.9s' },
  { left: '91%', top: '25%', size: 2, delay: '1.6s' },
] as const;

/** Scroll-driven delivery scene through Phalia. */
export function IngredientConvergeScene({
  config,
}: {
  readonly config: CustomExtensionSectionConfig;
  readonly bundle: BrandBundle;
}) {
  const trackRef = useRef<HTMLDivElement>(null);
  const { progress: p, enabled } = useScrollProgress(trackRef);

  const nightOpacity = enabled ? range(p, 0.08, 0.88) : 0.55;
  const sunDropVh = enabled ? range(p, 0.0, 0.76) * 30 : 12;
  const sunOpacity = enabled ? 1 - range(p, 0.0, 0.76) * 0.94 : 0.5;
  const moonOpacity = enabled ? range(p, 0.42, 0.86) : 0.85;
  const moonRiseVh = enabled ? (1 - range(p, 0.42, 0.86)) * 10 : 0;

  const activeIdx = !enabled
    ? 3
    : p < 0.20
      ? 0
      : p < 0.41
        ? 1
        : p < 0.63
          ? 2
          : p < 0.84
            ? 3
            : 4;

  const activeStage = RIDE_STAGES[activeIdx] ?? RIDE_STAGES[0];
  const deliveryArea =
    typeof config.params.deliveryArea === 'string'
      ? config.params.deliveryArea
      : activeStage.sub;

  const kmLeft = Math.max(0, (1 - range(p, 0.0, 0.90)) * 2.4).toFixed(1);
  const boxTempC = Math.round(92 - range(p, 0.0, 0.92) * 4);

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
        className={enabled ? 'relative h-[420vh]' : 'relative min-h-[100svh]'}
      >
        <div
          className={
            enabled
              ? 'sticky top-0 h-[100svh] w-full overflow-hidden'
              : 'relative min-h-[100svh] w-full overflow-hidden'
          }
        >
          {/* GOLDEN PUNJAB SUNSET SKY */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                'linear-gradient(180deg, #272042 0%, #7E3B56 36%, #DF6C47 64%, #FFBA6A 82%, #191412 100%)',
            }}
          />

          {/* DEEP SAPPHIRE-INDIGO PHALIA NIGHT SKY OVERLAY */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0"
            style={{
              opacity: nightOpacity,
              background:
                'linear-gradient(180deg, #050816 0%, #0E1533 44%, #251B36 74%, #14100E 100%)',
            }}
          />

          {/* TWINKLING NIGHT STARS */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 bottom-[42vh] top-0 z-[1]"
            style={{ opacity: moonOpacity }}
          >
            {STARS.map((st, idx) => (
              <span
                key={idx}
                className="anim-twinkle absolute rounded-full bg-[#FFF4DC]"
                style={{
                  left: st.left,
                  top: st.top,
                  width: `${st.size}px`,
                  height: `${st.size}px`,
                  boxShadow: '0 0 8px rgba(255, 244, 220, 0.8)',
                  animationDelay: st.delay,
                }}
              />
            ))}
          </div>

          {/* SETTING GOLDEN SUN */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute bottom-[36vh] left-[64%] z-[1] h-[22vmin] w-[22vmin] rounded-full will-change-transform"
            style={{
              background:
                'radial-gradient(circle, #FFF6D1 0%, #FFC266 48%, rgba(255, 136, 64, 0) 72%)',
              transform: `translate3d(0, ${sunDropVh.toFixed(2)}vh, 0)`,
              opacity: sunOpacity,
            }}
          />

          {/* RISING LUMINOUS FULL MOON WITH ATMOSPHERIC HALO */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute right-[12%] top-[35svh] z-[1] h-[9.5vmin] w-[9.5vmin] rounded-full will-change-transform md:top-[14svh]"
            style={{
              background:
                'radial-gradient(circle at 38% 36%, #FFFDF7 0%, #EFE2C8 72%, #D5C3A3 100%)',
              boxShadow:
                '0 0 48px 14px rgba(243, 232, 212, 0.28), 0 0 110px 34px rgba(130, 160, 255, 0.16)',
              opacity: moonOpacity,
              transform: `translate3d(0, ${moonRiseVh.toFixed(2)}vh, 0)`,
            }}
          />

          {/* Illustrated delivery ride */}
          <DeliveryRide2D progress={enabled ? p : 0.5} />

          {/* TOP 5-STAGE LIVE PROGRESS CHIPS */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-[84px] z-[6] flex justify-center gap-2 px-3"
          >
            {RIDE_STAGES.map((st, idx) => {
              const lit = idx <= activeIdx;
              return (
                <span
                  key={st.num}
                  className="inline-flex h-[34px] items-center gap-2 rounded-full px-3 text-[12px] font-bold uppercase tracking-[0.08em] transition-all duration-200 sm:px-4"
                  style={{
                    fontFamily: 'var(--font-space-mono)',
                    backgroundColor: lit ? '#FF6A2B' : 'rgba(20, 17, 15, 0.56)',
                    color: lit ? '#14110F' : '#F3E8D4',
                    border: lit
                      ? '1px solid #FF6A2B'
                      : '1px solid rgba(243, 232, 212, 0.28)',
                    boxShadow: lit ? '0 0 18px rgba(255, 106, 43, 0.38)' : 'none',
                  }}
                >
                  <span>{st.num}</span>
                  <span className="hidden sm:inline">{st.label}</span>
                </span>
              );
            })}
          </div>

          {/* MONUMENTAL DYNAMIC RIDE HEADLINE */}
          <div className="pointer-events-none absolute inset-x-0 top-[max(132px,16svh)] z-[5] px-[4vw] text-center">
            <h2
              id={`${config.id}-title`}
              className="m-0 uppercase leading-[0.88] tracking-[0.005em]"
              style={{
                fontFamily: 'var(--font-display-family)',
                fontSize: 'clamp(44px, min(12vw, 17svh), 168px)',
                color: '#F3E8D4',
                textShadow: '0 10px 42px rgba(0, 0, 0, 0.52)',
              }}
            >
              {activeStage.caption}
            </h2>
            <p
              className="mt-2.5 text-[12px] uppercase tracking-[0.13em] text-[#FFF1DC] sm:text-[13px]"
              style={{
                fontFamily: 'var(--font-space-mono)',
                textShadow: '0 2px 12px rgba(0, 0, 0, 0.6)',
              }}
            >
              {activeIdx === 3 ? `Delivery · ${deliveryArea}` : activeStage.sub}
            </p>
          </div>

          {/* LIVE BOTTOM-CENTER PHALIA DELIVERY TELEMETRY PILL */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 bottom-[3.2vh] z-[6] flex justify-center px-4"
          >
            <div
              className="inline-flex flex-wrap items-center justify-center gap-3 rounded-full border border-[#F3E8D4]/20 bg-[#14110F]/72 px-5 py-2 text-[11px] uppercase tracking-[0.13em] text-[#F3E8D4] backdrop-blur-md sm:gap-5 sm:text-[12px]"
              style={{ fontFamily: 'var(--font-space-mono)' }}
            >
              <span className="inline-flex items-center gap-2">
                <i
                  className="inline-block h-2 w-2 rounded-full bg-[#FF6A2B]"
                  style={{ boxShadow: '0 0 10px #FF6A2B' }}
                />
                <span>YADGAR PLAZA → YOUR DOOR</span>
              </span>
              <span className="text-[#BDAE97]">|</span>
              <span>
                DIST <strong className="text-[#FFB347]">{kmLeft} KM</strong>
              </span>
              <span className="hidden text-[#BDAE97] sm:inline">|</span>
              <span className="hidden sm:inline">
                BOX TEMP <strong className="text-[#FFB347]">{boxTempC}°C</strong>
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}


