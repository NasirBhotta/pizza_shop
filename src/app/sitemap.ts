import type { MetadataRoute } from 'next';
import { getActiveBuildMode, loadValidatedBrand } from '@brands/registry';

export default function sitemap(): MetadataRoute.Sitemap {
  const buildMode = getActiveBuildMode();
  const { bundle } = loadValidatedBrand();
  const allow = buildMode === 'production' && bundle.brand.seo.allowIndexing;
  if (!allow) return [];

  const base = bundle.brand.seo.siteUrl.replace(/\/$/, '');
  return [
    { url: `${base}/`, changeFrequency: 'weekly', priority: 1 },
    { url: `${base}/menu`, changeFrequency: 'weekly', priority: 0.9 },
    { url: `${base}/visit`, changeFrequency: 'monthly', priority: 0.8 },
  ];
}

