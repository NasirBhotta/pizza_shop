'use client';

import { useRef, useState } from 'react';
import type { BrandBundle, BuildMode, MenuCatalogSectionConfig } from '@contracts';
import {
  Button,
  ButtonLink,
  CategoryNavigation,
  Container,
  Dialog,
  DisplayHeading,
  Eyebrow,
  ProductCard,
  Section,
} from '@design-system';
import { resolveAsset, ResponsivePicture } from '@assets';
import { formatMoney } from '@content';
import { useScrollProgress } from '@engine';
import { resolveOrderingAction } from '@integrations';

/**
 * ACT IV — Parallax-Watermark Dark Volcanic Restaurant Menu (Level A Universal).
 * Features a giant hollow-outline parallax background word that sweeps smoothly on scroll,
 * interactive category filter pills, rich dark-glass dish cards, and safe preview ordering.
 */
export function MenuCatalogSection({
  config,
  bundle,
  buildMode,
}: {
  readonly config: MenuCatalogSectionConfig;
  readonly bundle: BrandBundle;
  readonly buildMode: BuildMode;
}) {
  const sectionRef = useRef<HTMLDivElement>(null);
  const { progress: p, enabled } = useScrollProgress(sectionRef);
  const [activeCategory, setActiveCategory] = useState<string>('all');
  const [demoModalItem, setDemoModalItem] = useState<string | null>(null);

  const sortedCategories = [...bundle.content.categories].sort((a, b) => a.order - b.order);
  const pillItems = [
    { id: 'all', label: 'All Items' },
    ...sortedCategories.map((c) => ({ id: c.id, label: c.title })),
  ];

  const visibleItems =
    activeCategory === 'all'
      ? bundle.content.items
      : bundle.content.items.filter((it) => it.categoryId === activeCategory);

  const activeCategoryLabel =
    activeCategory === 'all'
      ? 'MENU'
      : (sortedCategories.find((c) => c.id === activeCategory)?.title.split(' ')[0]?.toUpperCase() ??
        'MENU');

  const primaryChannel =
    bundle.brand.orderingChannels.find((c) => c.primary) ?? bundle.brand.orderingChannels[0];

  const gridCols =
    config.columnsDesktop === 2
      ? 'grid-cols-1 md:grid-cols-2'
      : 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3';

  const isDark = config.surface === 'dark';
  const watermarkShift = enabled ? (p - 0.5) * 26 : 0;

  return (
    <Section
      id={config.id}
      surface={config.surface}
      labelledBy={`${config.id}-title`}
      className="relative overflow-hidden py-24 lg:py-32"
    >
      {/* Subtle Volcanic Radial Hearth Light + Giant Hollow Parallax Watermark Word */}
      {isDark ? (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background: 'radial-gradient(75% 55% at 50% 25%, #2a211b 0%, #14110F 72%)',
          }}
        />
      ) : null}

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-10 overflow-hidden text-center uppercase leading-none select-none"
        style={{
          fontFamily: 'var(--font-display-family)',
          fontSize: 'clamp(120px, 26vw, 440px)',
          color: 'transparent',
          WebkitTextStroke: isDark
            ? '2px rgba(255, 106, 43, 0.22)'
            : '2px rgba(20, 17, 15, 0.08)',
          transform: `translate3d(${watermarkShift.toFixed(2)}vw, 0, 0)`,
        }}
      >
        {activeCategoryLabel}
      </div>

      <div ref={sectionRef} className="relative z-10">
        <Container>
          <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
            <div>
              {config.eyebrow ? <Eyebrow surface={config.surface}>{config.eyebrow}</Eyebrow> : null}
              <DisplayHeading as="h2" id={`${config.id}-title`} className="mt-2 uppercase">
                {config.headline}
              </DisplayHeading>
            </div>
            {config.subtitle ? (
              <p
                className="max-w-md text-sm font-medium leading-relaxed"
                style={{
                  color: isDark
                    ? 'var(--color-ink-muted-stage)'
                    : 'var(--color-ink-muted-editorial)',
                }}
              >
                {config.subtitle}
              </p>
            ) : null}
          </div>

          {config.showCategoryFilters ? (
            <div className="mb-10">
              <CategoryNavigation
                categories={pillItems}
                activeId={activeCategory}
                onSelect={setActiveCategory}
                surface={config.surface}
              />
            </div>
          ) : null}

          <div className={`grid gap-7 ${gridCols}`}>
            {visibleItems.map((item) => {
              const asset = resolveAsset(bundle.assets, item.imageAssetId);
              const priceLabel = formatMoney(
                item.basePrice,
                bundle.brand.currency,
                bundle.brand.locale,
              );
              const resolvedOrder = primaryChannel
                ? resolveOrderingAction(primaryChannel, buildMode, item.name)
                : null;

              return (
                <ProductCard
                  key={item.id}
                  surface={config.surface}
                  name={item.name}
                  description={item.description}
                  formattedPrice={priceLabel}
                  available={item.available}
                  tags={item.tags}
                  mediaSlot={
                    asset ? (
                      <ResponsivePicture
                        asset={asset}
                        imgClassName="transition-transform duration-500 group-hover:scale-[1.06]"
                      />
                    ) : null
                  }
                  actionSlot={
                    !item.available ? (
                      <Button variant="subtle" surface={config.surface} size="sm" disabled className="w-full">
                        Unavailable
                      </Button>
                    ) : resolvedOrder && !resolvedOrder.disabled && resolvedOrder.href ? (
                      <ButtonLink
                        href={resolvedOrder.href}
                        external={resolvedOrder.external}
                        variant="primary"
                        size="sm"
                        className="w-full"
                      >
                        Order Now →
                      </ButtonLink>
                    ) : (
                      <Button
                        variant="primary"
                        size="sm"
                        className="w-full"
                        onClick={() => setDemoModalItem(item.name)}
                      >
                        Order {item.name} →
                      </Button>
                    )
                  }
                />
              );
            })}
          </div>
        </Container>
      </div>

      <Dialog
        open={Boolean(demoModalItem)}
        title={`${bundle.brand.displayName} — Order Preview`}
        onClose={() => setDemoModalItem(null)}
      >
        <p className="mb-3">
          Selected item: <strong style={{ color: 'var(--color-ink-on-stage)' }}>{demoModalItem}</strong>
        </p>
        <p className="mb-4">
          Preview mode for <strong>{bundle.brand.displayName}</strong> ({bundle.brand.location.streetAddress}).
          Call <strong>0344-7564771</strong> / <strong>0340-1481424</strong> or complete the Order
          Builder below. Live WhatsApp submission activates upon owner launch approval.
        </p>
        <Button variant="primary" size="sm" onClick={() => setDemoModalItem(null)}>
          Got it
        </Button>
      </Dialog>
    </Section>
  );
}
