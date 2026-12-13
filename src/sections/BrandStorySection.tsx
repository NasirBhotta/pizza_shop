import type { BrandBundle, BrandStorySectionConfig } from '@contracts';
import { Container, DisplayHeading, Eyebrow, Section } from '@design-system';
import { resolveAsset, ResponsivePicture } from '@assets';

/**
 * Scene 07 — Brand Experience & Packaging Editorial (Level B Configurable).
 * Degrades cleanly if venue interior photography is absent (never fabricates stock venues).
 */
export function BrandStorySection({
  config,
  bundle,
}: {
  readonly config: BrandStorySectionConfig;
  readonly bundle: BrandBundle;
}) {
  const primaryAsset = resolveAsset(bundle.assets, config.primaryAssetId);
  const secondaryAsset = resolveAsset(bundle.assets, config.secondaryAssetId);

  return (
    <Section
      id={config.id}
      surface={config.surface}
      labelledBy={`${config.id}-title`}
      className="border-t py-16 lg:py-24"
    >
      <Container>
        <div className="grid items-center gap-10 lg:grid-cols-12">
          <div className={primaryAsset ? 'lg:col-span-6' : 'lg:col-span-12'}>
            {config.eyebrow ? <Eyebrow surface={config.surface}>{config.eyebrow}</Eyebrow> : null}
            <DisplayHeading as="h2" id={`${config.id}-title`} className="mt-3 mb-5">
              {config.headline}
            </DisplayHeading>
            <div className="mb-8 grid gap-4">
              {config.narrativeParagraphs.map((para, i) => (
                <p
                  key={i}
                  className="text-base leading-relaxed"
                  style={{ color: 'var(--color-ink-muted-editorial)' }}
                >
                  {para}
                </p>
              ))}
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              {config.pillars.map((pillar) => (
                <div
                  key={pillar.title}
                  className="rounded-2xl p-5"
                  style={{
                    backgroundColor: 'var(--color-surface-card)',
                    border: '1px solid var(--color-border-editorial)',
                  }}
                >
                  <h3
                    className="mb-1.5 text-lg font-bold"
                    style={{ fontFamily: 'var(--font-display-family)' }}
                  >
                    {pillar.title}
                  </h3>
                  <p className="text-sm" style={{ color: 'var(--color-ink-muted-editorial)' }}>
                    {pillar.body}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {primaryAsset ? (
            <div className="grid gap-4 sm:grid-cols-2 lg:col-span-6">
              <div
                className={`overflow-hidden shadow-lg ${secondaryAsset ? '' : 'sm:col-span-2'}`}
                style={{
                  borderRadius: 'var(--radius-panel)',
                  border: '1px solid var(--color-border-editorial)',
                }}
              >
                <ResponsivePicture asset={primaryAsset} />
              </div>
              {secondaryAsset ? (
                <div
                  className="overflow-hidden shadow-lg sm:mt-8"
                  style={{
                    borderRadius: 'var(--radius-panel)',
                    border: '1px solid var(--color-border-editorial)',
                  }}
                >
                  <ResponsivePicture asset={secondaryAsset} />
                </div>
              ) : null}
            </div>
          ) : null}
        </div>
      </Container>
    </Section>
  );
}

