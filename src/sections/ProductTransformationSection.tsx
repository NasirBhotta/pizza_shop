'use client';

import { useRef } from 'react';
import type { BrandBundle, ProductTransformationSectionConfig } from '@contracts';
import { ButtonLink, Container, DisplayHeading, Eyebrow, Section } from '@design-system';
import { resolveAsset, ResponsivePicture } from '@assets';
import { useSceneLifecycle } from '@engine';

/**
 * Scene 04 — Product Transformation (Level B Configurable).
 * Hybrid studio cross-dissolve resolving craft layers into the finished dish.
 * Mobile & Reduced Motion show the finished dish cleanly with zero scroll pinning.
 */
export function ProductTransformationSection({
  config,
  bundle,
}: {
  readonly config: ProductTransformationSectionConfig;
  readonly bundle: BrandBundle;
}) {
  const rootRef = useRef<HTMLDivElement>(null);
  const beforeAsset = resolveAsset(bundle.assets, config.beforeAssetId);
  const afterAsset = resolveAsset(bundle.assets, config.afterAssetId);

  const { tier } = useSceneLifecycle(rootRef, config.motion, ({ gsap, preset }) => {
    const beforeLayer = rootRef.current?.querySelector('[data-transform-before]');
    const afterLayer = rootRef.current?.querySelector('[data-transform-after]');
    if (!beforeLayer || !afterLayer) return;

    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: rootRef.current,
        start: 'top 72%',
        end: 'center 35%',
        scrub: typeof preset.scrub === 'number' ? preset.scrub : 0.35,
      },
    });

    tl.fromTo(beforeLayer, { opacity: 1, scale: 0.96 }, { opacity: 0, scale: 1.0, ease: 'none' }, 0)
      .fromTo(afterLayer, { opacity: 0, scale: 0.97 }, { opacity: 1, scale: 1.02, ease: 'none' }, 0.15)
      .to(afterLayer, { scale: 1.0, ease: 'none', duration: 0.25 });
  });

  return (
    <Section
      id={config.id}
      surface={config.surface}
      labelledBy={`${config.id}-title`}
      className="border-t py-16 lg:py-24"
    >
      <div ref={rootRef}>
        <Container>
          <div className="mx-auto max-w-4xl text-center">
            {config.eyebrow ? <Eyebrow surface={config.surface}>{config.eyebrow}</Eyebrow> : null}
            <DisplayHeading as="h2" id={`${config.id}-title`} className="mt-3 mb-4">
              {config.headline}
            </DisplayHeading>
            <p
              className="mx-auto mb-10 max-w-xl text-base leading-relaxed"
              style={{ color: 'var(--color-ink-muted-stage)' }}
            >
              {config.body}
            </p>

            <div
              className="relative mx-auto overflow-hidden shadow-2xl"
              style={{
                borderRadius: 'var(--radius-panel)',
                border: '1px solid rgba(232, 155, 60, 0.26)',
                boxShadow: '0 30px 70px rgba(0, 0, 0, 0.58)',
              }}
            >
              {tier === 'full' ? (
                <div data-transform-before="" className="pointer-events-none absolute inset-0 z-10">
                  <ResponsivePicture asset={beforeAsset} />
                </div>
              ) : null}
              <div data-transform-after="" className="relative z-20">
                <ResponsivePicture asset={afterAsset} />
              </div>
            </div>

            {config.nextCueLabel && config.nextCueHref ? (
              <div className="mt-8">
                <ButtonLink href={config.nextCueHref} variant="ghost" surface={config.surface} size="md">
                  {config.nextCueLabel}
                </ButtonLink>
              </div>
            ) : null}
          </div>
        </Container>
      </div>
    </Section>
  );
}

