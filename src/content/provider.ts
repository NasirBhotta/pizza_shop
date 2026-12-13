import type { BrandBundle, ContentConfig, ContentProvider } from '@contracts';

/**
 * Local file-backed ContentProvider for V1.
 * Keeps section callers async-ready for zero-rewrite migration to a future headless CMS.
 */
export class LocalBrandContentProvider implements ContentProvider {
  constructor(private readonly bundle: BrandBundle) {}

  async getContent(brandId: string): Promise<ContentConfig> {
    if (brandId !== this.bundle.brand.brandId) {
      throw new Error(`ContentProvider mismatch: requested "${brandId}", loaded "${this.bundle.brand.brandId}"`);
    }
    return this.bundle.content;
  }
}

