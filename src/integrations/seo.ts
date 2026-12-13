import type { BrandBundle, BuildMode } from '@contracts';

export function buildRestaurantJsonLd(
  bundle: BrandBundle,
  buildMode: BuildMode,
): Record<string, unknown> | null {
  // Never publish structured LocalBusiness schema in demo mode or for unverified locations
  if (buildMode !== 'production' || bundle.brand.location.verificationStatus !== 'verified') {
    return null;
  }

  const { brand, content } = bundle;
  const verifiedItems = content.items.filter(
    (item) => item.verificationStatus === 'verified' && item.basePrice.amountMinor !== null,
  );

  const schema: Record<string, unknown> = {
    '@context': 'https://schema.org',
    '@type': 'Restaurant',
    name: brand.displayName,
    description: brand.seo.description,
    url: brand.seo.siteUrl,
    servesCuisine: brand.seo.cuisineTypes ?? [],
    priceRange: brand.seo.priceRangeSymbol ?? '$$',
    address: {
      '@type': 'PostalAddress',
      streetAddress: brand.location.streetAddress,
      addressLocality: brand.location.city,
      addressRegion: brand.location.region,
      addressCountry: brand.location.country,
    },
  };

  if (brand.location.mapsUrl) schema.hasMap = brand.location.mapsUrl;

  const verifiedSocials = brand.socials
    .filter((s) => s.verificationStatus === 'verified')
    .map((s) => s.url);
  if (verifiedSocials.length > 0) schema.sameAs = verifiedSocials;

  if (verifiedItems.length > 0) {
    schema.hasMenu = {
      '@type': 'Menu',
      hasMenuSection: content.categories.map((cat) => ({
        '@type': 'MenuSection',
        name: cat.title,
        hasMenuItem: verifiedItems
          .filter((it) => it.categoryId === cat.id)
          .map((it) => ({
            '@type': 'MenuItem',
            name: it.name,
            description: it.description,
            offers: {
              '@type': 'Offer',
              priceCurrency: it.basePrice.currencyCode,
              price: (
                (it.basePrice.amountMinor ?? 0) /
                Math.pow(10, brand.currency.minorUnitDecimals)
              ).toFixed(brand.currency.minorUnitDecimals),
            },
          })),
      })),
    };
  }

  return schema;
}

export function serializeJsonLdSafe(data: Record<string, unknown>): string {
  return JSON.stringify(data).replace(/</g, '\\u003c');
}

