import type { MetadataRoute } from 'next';
import { getActiveBuildMode, loadValidatedBrand } from '@brands/registry';

export default function robots(): MetadataRoute.Robots {
  const buildMode = getActiveBuildMode();
  const { bundle } = loadValidatedBrand();
  const allow = buildMode === 'production' && bundle.brand.seo.allowIndexing;

  if (!allow) {
    return {
      rules: [{ userAgent: '*', disallow: '/' }],
    };
  }

  return {
    rules: [{ userAgent: '*', allow: '/' }],
    sitemap: `${bundle.brand.seo.siteUrl}/sitemap.xml`,
  };
}

