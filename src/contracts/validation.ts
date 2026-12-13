import { z } from 'zod';
import { BrandConfigSchema, type BuildMode } from './brand.schema';
import { ThemeConfigSchema } from './theme.schema';
import { ContentConfigSchema } from './content.schema';
import { AssetManifestSchema } from './asset.schema';
import { MotionConfigSchema } from './motion.schema';
import { SectionConfigSchema } from './section.schema';

export const BrandBundleSchema = z.object({
  brand: BrandConfigSchema,
  theme: ThemeConfigSchema,
  content: ContentConfigSchema,
  assets: AssetManifestSchema,
  motion: MotionConfigSchema,
  sections: z.array(SectionConfigSchema).min(2),
});

export type BrandBundle = z.infer<typeof BrandBundleSchema>;

export interface ValidationResult {
  readonly ok: boolean;
  readonly errors: readonly string[];
  readonly warnings: readonly string[];
}

function hexToRgb(hex: string): [number, number, number] | null {
  const m = /^#([0-9a-f]{6})$/i.exec(hex.trim());
  if (!m?.[1]) return null;
  const n = parseInt(m[1], 16);
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
}

function relativeLuminance([r, g, b]: [number, number, number]): number {
  const [rl = 0, gl = 0, bl = 0] = [r, g, b].map((v) => {
    const s = v / 255;
    return s <= 0.03928 ? s / 12.92 : Math.pow((s + 0.055) / 1.055, 2.4);
  });
  return 0.2126 * rl + 0.7152 * gl + 0.0722 * bl;
}

export function computeContrastRatio(hexA: string, hexB: string): number {
  const a = hexToRgb(hexA);
  const b = hexToRgb(hexB);
  if (!a || !b) return 0;
  const l1 = Math.max(relativeLuminance(a), relativeLuminance(b));
  const l2 = Math.min(relativeLuminance(a), relativeLuminance(b));
  return Number(((l1 + 0.05) / (l2 + 0.05)).toFixed(2));
}

export function validateBrandBundle(
  rawBundle: unknown,
  buildMode: BuildMode = 'demo',
  registeredExtensions: ReadonlySet<string> = new Set(),
): ValidationResult {
  const errors: string[] = [];
  const warnings: string[] = [];

  const parsed = BrandBundleSchema.safeParse(rawBundle);
  if (!parsed.success) {
    for (const issue of parsed.error.issues) {
      errors.push(`${issue.path.join('.') || 'root'}: ${issue.message}`);
    }
    return { ok: false, errors, warnings };
  }

  const bundle = parsed.data;
  const { brand, theme, content, assets, sections } = bundle;

  if (assets.brandId !== brand.brandId) {
    errors.push(`assets.brandId (${assets.brandId}) does not match brand.brandId (${brand.brandId})`);
  }

  // 1. Automated WCAG AA contrast checks on core surface/ink pairs
  const colors = theme.semantic.colors;
  const contrastPairs: Array<[string, string, string, number]> = [
    ['stage primary ink', colors.surfaceStage, colors.inkOnStage, 7.0],
    ['stage muted ink', colors.surfaceStage, colors.inkMutedOnStage, 4.5],
    ['editorial primary ink', colors.surfaceEditorial, colors.inkOnEditorial, 7.0],
    ['editorial muted ink', colors.surfaceEditorial, colors.inkMutedOnEditorial, 4.5],
    ['primary CTA ink', colors.brandPrimary, colors.inkOnPrimary, 4.5],
    ['primary CTA hover ink', colors.brandPrimaryHover, colors.inkOnPrimary, 4.5],
  ];
  for (const [label, bg, fg, minRatio] of contrastPairs) {
    const ratio = computeContrastRatio(bg, fg);
    if (ratio < minRatio) {
      errors.push(`WCAG contrast failure on ${label} (${bg} vs ${fg}): ${ratio}:1 < ${minRatio}:1`);
    }
  }

  // 2. Cross-reference asset IDs, category IDs, featured item IDs, and section uniqueness
  const assetMap = assets.assets;
  const categoryIds = new Set(content.categories.map((c) => c.id));
  const itemIds = new Set(content.items.map((i) => i.id));
  const seenSectionIds = new Set<string>();

  if (brand.seo.ogImageAssetId && !assetMap[brand.seo.ogImageAssetId]) {
    errors.push(`seo.ogImageAssetId references missing asset: ${brand.seo.ogImageAssetId}`);
  }
  if (brand.logo.primaryAssetId && !assetMap[brand.logo.primaryAssetId]) {
    errors.push(`logo.primaryAssetId references missing asset: ${brand.logo.primaryAssetId}`);
  }

  for (const item of content.items) {
    if (!categoryIds.has(item.categoryId)) {
      errors.push(`content.items.${item.id} references unknown categoryId: ${item.categoryId}`);
    }
    if (item.imageAssetId && !assetMap[item.imageAssetId]) {
      errors.push(`content.items.${item.id} references missing asset: ${item.imageAssetId}`);
    }
    if (
      buildMode === 'production' &&
      (item.verificationStatus !== 'verified' || item.basePrice.amountMinor === null)
    ) {
      errors.push(`Production gate blocked unverified or placeholder menu item: ${item.id}`);
    }
  }

  for (const offer of content.offers) {
    if (offer.imageAssetId && !assetMap[offer.imageAssetId]) {
      errors.push(`content.offers.${offer.id} references missing asset: ${offer.imageAssetId}`);
    }
    if (buildMode === 'production' && offer.active && offer.verificationStatus !== 'verified') {
      errors.push(`Production gate blocked unverified active offer: ${offer.id}`);
    }
  }

  for (const sec of sections) {
    if (seenSectionIds.has(sec.id)) {
      errors.push(`Duplicate section id detected: ${sec.id}`);
    }
    seenSectionIds.add(sec.id);

    if (sec.type === 'hero-opening') {
      if (!assetMap[sec.heroAssetId]) {
        errors.push(`Section ${sec.id} references missing heroAssetId: ${sec.heroAssetId}`);
      }
      if (sec.propAssetId && !assetMap[sec.propAssetId]) {
        errors.push(`Section ${sec.id} references missing propAssetId: ${sec.propAssetId}`);
      }
    }
    if (sec.type === 'product-reveal') {
      if (!assetMap[sec.productAssetId]) {
        errors.push(`Section ${sec.id} references missing productAssetId: ${sec.productAssetId}`);
      }
      if (sec.propAssetId && !assetMap[sec.propAssetId]) {
        errors.push(`Section ${sec.id} references missing propAssetId: ${sec.propAssetId}`);
      }
    }
    if (sec.type === 'product-transformation') {
      if (!assetMap[sec.beforeAssetId]) {
        errors.push(`Section ${sec.id} references missing beforeAssetId: ${sec.beforeAssetId}`);
      }
      if (!assetMap[sec.afterAssetId]) {
        errors.push(`Section ${sec.id} references missing afterAssetId: ${sec.afterAssetId}`);
      }
    }
    if (sec.type === 'signature-showcase') {
      for (const fid of sec.featuredItemIds) {
        if (!itemIds.has(fid)) {
          errors.push(`Section ${sec.id} references missing featuredItemId: ${fid}`);
        }
      }
    }
    if (sec.type === 'brand-story') {
      if (sec.primaryAssetId && !assetMap[sec.primaryAssetId]) {
        errors.push(`Section ${sec.id} references missing primaryAssetId: ${sec.primaryAssetId}`);
      }
      if (sec.secondaryAssetId && !assetMap[sec.secondaryAssetId]) {
        errors.push(`Section ${sec.id} references missing secondaryAssetId: ${sec.secondaryAssetId}`);
      }
    }
    if (sec.type === 'custom-extension') {
      if (registeredExtensions.size > 0 && !registeredExtensions.has(sec.extensionKey)) {
        errors.push(`Section ${sec.id} references unregistered extensionKey: ${sec.extensionKey}`);
      }
      for (const aid of sec.assetIds) {
        if (!assetMap[aid]) {
          errors.push(`Section ${sec.id} references missing extension assetId: ${aid}`);
        }
      }
    }
  }

  // 3. Strict Production [DEMO] Gate
  if (buildMode === 'production') {
    if (brand.location.verificationStatus !== 'verified') {
      errors.push(`Production gate blocked unverified location (${brand.location.verificationStatus})`);
    }
    for (const ch of brand.orderingChannels) {
      if (ch.verificationStatus !== 'verified') {
        errors.push(`Production gate blocked unverified ordering channel: ${ch.id}`);
      }
    }
    for (const [id, asset] of Object.entries(assetMap)) {
      if (
        asset.licenseStatus === 'conceptual-demo-only' ||
        asset.licenseStatus === 'unverified-blocked'
      ) {
        errors.push(`Production gate blocked non-cleared asset license on ${id}: ${asset.licenseStatus}`);
      }
    }
  } else if (brand.seo.allowIndexing) {
    warnings.push('Demo build overrides brand.seo.allowIndexing=true to enforce noindex.');
  }

  return { ok: errors.length === 0, errors, warnings };
}

