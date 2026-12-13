'use client';

import { useCallback, useMemo, useRef, useState } from 'react';
import type { BrandBundle, BuildMode, SignatureShowcaseSectionConfig } from '@contracts';
import { formatMoney } from '@content';
import { resolveAsset, ResponsivePicture } from '@assets';
import { useSceneLifecycle } from '@engine';

/**
 * Scene 03 — Full-Bleed Edge-to-Edge Signature Showcase (Level B Configurable).
 * Modeled directly on Kingston's iconic CANADA full-bleed showcase:
 * - 100svh edge-to-edge rich macro food backdrop with smooth cross-zoom transition
 * - Bottom-left vibrant orange pill tag, HUGE condensed cream headline, crisp description & CTA
 * - Bottom-right 4 crisp vertical portrait photo thumbnails + vibrant orange "+ ALL MENU" tile
 */
export function SignatureShowcaseSection({
  config,
  bundle,
}: {
  readonly config: SignatureShowcaseSectionConfig;
  readonly bundle: BrandBundle;
  readonly buildMode?: BuildMode;
}) {
  const rootRef = useRef<HTMLDivElement>(null);
  const featuredItems = useMemo(
    () =>
      config.featuredItemIds
        .map((id) => bundle.content.items.find((item) => item.id === id))
        .filter((item): item is NonNullable<typeof item> => Boolean(item)),
    [config.featuredItemIds, bundle.content.items],
  );

  const [activeIndex, setActiveIndex] = useState(0);
  const activeItem = featuredItems[activeIndex] ?? featuredItems[0];

  useSceneLifecycle(rootRef, config.motion, ({ gsap, ScrollTrigger }) => {
    const bg = rootRef.current?.querySelector('[data-sig-stage]');
    if (!bg) return;
    gsap.fromTo(
      bg,
      { scale: 1.09 },
      {
        scale: 1.0,
        ease: 'none',
        scrollTrigger: {
          trigger: rootRef.current,
          start: 'top bottom',
          end: 'bottom top',
          scrub: 0.45,
        },
      },
    );
    ScrollTrigger.refresh();
  });

  const handleKeyDown = useCallback(
    (e: React.KeyboardEvent, idx: number) => {
      if (featuredItems.length === 0) return;
      if (e.key === 'ArrowRight' || e.key === 'ArrowDown') {
        e.preventDefault();
        setActiveIndex((idx + 1) % featuredItems.length);
      } else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') {
        e.preventDefault();
        setActiveIndex((idx - 1 + featuredItems.length) % featuredItems.length);
      }
    },
    [featuredItems.length],
  );

  if (!activeItem) return null;
  const activeAsset = resolveAsset(bundle.assets, activeItem.imageAssetId);
  const priceText = formatMoney(activeItem.basePrice, bundle.brand.currency, bundle.brand.locale);

  return (
    <section
      id={config.id}
      data-surface="dark"
      aria-labelledby={`${config.id}-title`}
      className="relative flex min-h-[100svh] items-end overflow-hidden bg-[#1B1310] text-[#FFF7EA]"
    >
      <div ref={rootRef} className="relative flex min-h-[100svh] w-full items-end">
        {/* Full-bleed Cross-Zooming Food Photography Backdrop */}
        <div
          data-sig-stage=""
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 overflow-hidden"
        >
          <div
            key={activeItem.id}
            className="h-full w-full transition-all duration-500 ease-out"
          >
            <ResponsivePicture
              asset={activeAsset}
              className="h-full w-full"
              imgClassName="h-full w-full object-cover"
            />
          </div>
          <div
            className="absolute inset-0"
            style={{
              background:
                'linear-gradient(180deg, rgba(16, 24, 40, 0.14) 0%, rgba(16, 24, 40, 0.34) 48%, rgba(14, 21, 35, 0.88) 100%)',
            }}
          />
          <div
            className="absolute inset-0"
            style={{
              background:
                'radial-gradient(65% 75% at 15% 88%, rgba(14, 21, 35, 0.78) 0%, rgba(14, 21, 35, 0) 68%)',
            }}
          />
        </div>

        {/* Content & Bottom-Right Thumbnail Dock */}
        <div className="relative z-10 mx-auto w-full max-w-[1360px] px-5 pb-12 pt-32 sm:px-8 lg:px-14 lg:pb-16">
          <div className="grid items-end gap-8 lg:grid-cols-12">
            {/* Bottom-Left Monumental Dish Spotlight */}
            <div
              role="tabpanel"
              id={`sig-panel-${activeItem.id}`}
              aria-labelledby={`sig-tab-${activeItem.id}`}
              className="lg:col-span-6"
            >
              <span
                className="inline-flex items-center rounded-full px-4 py-1 text-[11px] font-extrabold uppercase tracking-[0.14em]"
                style={{
                  backgroundColor: '#FF6A2B',
                  color: '#14110F',
                }}
              >
                {activeItem.tags?.[0] ?? config.eyebrow ?? 'SIGNATURE'}
              </span>

              <h2
                id={`${config.id}-title`}
                className="mt-3 uppercase tracking-[-0.015em]"
                style={{
                  fontFamily: 'var(--font-display-family)',
                  fontSize: 'clamp(3.6rem, 8.8vw, 7.6rem)',
                  lineHeight: 0.9,
                  color: '#FAF0E2',
                  textShadow: '0 8px 28px rgba(0, 0, 0, 0.42)',
                }}
              >
                {activeItem.name}
              </h2>

              <p className="mt-3 max-w-md text-base font-medium leading-relaxed text-[#F4EAE0] sm:text-lg">
                {activeItem.description}
              </p>

              <div className="mt-6 flex flex-wrap items-center gap-3.5">
                <a
                  href="#order"
                  className="inline-flex min-h-[48px] items-center gap-2 rounded-full px-6 text-sm font-extrabold shadow-lg transition-transform duration-150 hover:scale-[1.03]"
                  style={{
                    backgroundColor: '#FF6A2B',
                    color: '#14110F',
                  }}
                >
                  <span>Order {activeItem.name}</span>
                  <span aria-hidden="true">→</span>
                </a>
                <span
                  className="rounded-full px-4 py-2 text-xs font-bold uppercase tracking-[0.12em]"
                  style={{
                    backgroundColor: 'rgba(255, 247, 237, 0.14)',
                    color: '#FFF7ED',
                    backdropFilter: 'blur(8px)',
                  }}
                >
                  {priceText}
                </span>
              </div>
            </div>

            {/* Bottom-Right Vertical Portrait Photo Thumbnails + Vibrant Red "+ALL" Card */}
            <div className="lg:col-span-6 lg:justify-self-end">
              <div className="flex items-end gap-2.5 overflow-x-auto pb-1 sm:gap-3">
                <div
                  role="tablist"
                  aria-label={config.headline}
                  className="flex items-end gap-2.5 sm:gap-3"
                >
                  {featuredItems.map((item, idx) => {
                    const selected = idx === activeIndex;
                    const thumbAsset = resolveAsset(bundle.assets, item.imageAssetId);
                    return (
                      <button
                        key={item.id}
                        id={`sig-tab-${item.id}`}
                        type="button"
                        role="tab"
                        aria-selected={selected}
                        aria-controls={`sig-panel-${item.id}`}
                        tabIndex={selected ? 0 : -1}
                        onClick={() => setActiveIndex(idx)}
                        onKeyDown={(e) => handleKeyDown(e, idx)}
                        className="group relative h-[112px] w-[84px] shrink-0 overflow-hidden rounded-2xl text-left transition-all duration-250 sm:h-[132px] sm:w-[100px]"
                        style={{
                          transform: selected ? 'translateY(-8px) scale(1.04)' : 'translateY(0)',
                          border: selected
                            ? '2.5px solid #FF6A2B'
                            : '1.5px solid rgba(243, 232, 212, 0.3)',
                          boxShadow: selected
                            ? '0 16px 32px rgba(0, 0, 0, 0.5)'
                            : '0 8px 18px rgba(0, 0, 0, 0.3)',
                        }}
                      >
                        <ResponsivePicture
                          asset={thumbAsset}
                          className="h-full w-full"
                          imgClassName="h-full w-full object-cover transition-transform duration-300 group-hover:scale-110"
                        />
                        <span
                          aria-hidden="true"
                          className="absolute inset-0"
                          style={{
                            background:
                              'linear-gradient(180deg, rgba(0,0,0,0) 40%, rgba(14,21,35,0.88) 100%)',
                          }}
                        />
                        <span className="absolute inset-x-1.5 bottom-2 block truncate text-center text-[10px] font-extrabold uppercase tracking-[0.06em] text-white">
                          {item.name}
                        </span>
                      </button>
                    );
                  })}
                </div>

                {/* Vibrant Red "+ ALL MENU" Action Tile (Sibling outside tablist for strict ARIA!) */}
                <a
                  href={config.fullMenuHref}
                  className="flex h-[112px] w-[84px] shrink-0 flex-col items-center justify-center rounded-2xl text-center shadow-lg transition-transform duration-200 hover:-translate-y-1.5 sm:h-[132px] sm:w-[100px]"
                  style={{
                    backgroundColor: '#FF6A2B',
                    color: '#14110F',
                    border: '1.5px solid rgba(255, 247, 234, 0.45)',
                  }}
                >
                  <span
                    className="text-2xl leading-none sm:text-3xl"
                    style={{ fontFamily: 'var(--font-display-family)' }}
                  >
                    +{bundle.content.items.length}
                  </span>
                  <span className="mt-1 text-[10px] font-extrabold uppercase tracking-[0.12em]">
                    FULL MENU
                  </span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
