import type { BrandBundle, FeaturedOffersSectionConfig } from '@contracts';
import {
  ButtonLink,
  Container,
  DisplayHeading,
  Eyebrow,
  PromotionalCard,
  Section,
} from '@design-system';
import { resolveAsset, ResponsivePicture } from '@assets';
import { formatMoney } from '@content';

/**
 * Scene 06 — Conditional Offers & Combos (Level B Configurable).
 * Seamless warm-cream editorial continuation (no harsh horizontal borders).
 */
export function FeaturedOffersSection({
  config,
  bundle,
}: {
  readonly config: FeaturedOffersSectionConfig;
  readonly bundle: BrandBundle;
}) {
  const activeOffers = bundle.content.offers.filter((o) => o.active);
  if (config.hideWhenEmpty && activeOffers.length === 0) return null;

  const [featuredOffer, ...secondaryOffers] = activeOffers;
  if (!featuredOffer) return null;

  return (
    <Section
      id={config.id}
      surface={config.surface}
      labelledBy={`${config.id}-title`}
      className="pb-24 pt-6 lg:pb-32"
    >
      <Container>
        <div className="mb-8">
          {config.eyebrow ? <Eyebrow surface={config.surface}>{config.eyebrow}</Eyebrow> : null}
          <DisplayHeading as="h2" id={`${config.id}-title`} className="mt-2 uppercase">
            {config.headline}
          </DisplayHeading>
          {config.subtitle ? (
            <p className="mt-2 max-w-xl text-sm font-medium" style={{ color: 'var(--color-ink-muted-editorial)' }}>
              {config.subtitle}
            </p>
          ) : null}
        </div>

        <div className="grid gap-6">
          <PromotionalCard
            featured
            badge={featuredOffer.badge}
            title={featuredOffer.title}
            description={featuredOffer.description}
            formattedPrice={formatMoney(
              featuredOffer.price,
              bundle.brand.currency,
              bundle.brand.locale,
            )}
            includedItems={featuredOffer.includedItems}
            validityTerms={featuredOffer.validityTerms}
            mediaSlot={
              featuredOffer.imageAssetId ? (
                <ResponsivePicture asset={resolveAsset(bundle.assets, featuredOffer.imageAssetId)} />
              ) : null
            }
            actionSlot={
              <ButtonLink href="#order" variant="primary" size="lg">
                Build Your Platter Order →
              </ButtonLink>
            }
          />

          {secondaryOffers.length > 0 ? (
            <div className="grid gap-6 md:grid-cols-2">
              {secondaryOffers.map((offer) => (
                <PromotionalCard
                  key={offer.id}
                  badge={offer.badge}
                  title={offer.title}
                  description={offer.description}
                  formattedPrice={formatMoney(
                    offer.price,
                    bundle.brand.currency,
                    bundle.brand.locale,
                  )}
                  includedItems={offer.includedItems}
                  validityTerms={offer.validityTerms}
                  actionSlot={
                    <ButtonLink href="#order" variant="primary" size="sm">
                      Order Platter →
                    </ButtonLink>
                  }
                />
              ))}
            </div>
          ) : null}
        </div>
      </Container>
    </Section>
  );
}
