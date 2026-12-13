import { z } from 'zod';

export const AssetKindSchema = z.enum([
  'image',
  'svg',
  'video',
  'font',
  'texture',
  'model-3d',
]);
export type AssetKind = z.infer<typeof AssetKindSchema>;

export const AssetLicenseStatusSchema = z.enum([
  'client-owned-verified',
  'original-shoot-cleared',
  'open-license-cleared',
  'engine-shared-owned',
  'conceptual-demo-only',
  'unverified-blocked',
]);
export type AssetLicenseStatus = z.infer<typeof AssetLicenseStatusSchema>;

export const AssetVariantSchema = z.object({
  src: z
    .string()
    .min(2)
    .regex(/^(\/(brands|shared)\/|https:\/\/)/, 'Asset src must be brand-isolated local path or HTTPS'),
  width: z.number().int().positive(),
  height: z.number().int().positive(),
  format: z.enum(['avif', 'webp', 'jpeg', 'png', 'svg', 'woff2', 'mp4', 'glb']),
  maxBytesBudgetKb: z.number().positive().optional(),
});
export type AssetVariant = z.infer<typeof AssetVariantSchema>;

export const AssetDefinitionSchema = z
  .object({
    id: z.string().min(2).max(40),
    kind: AssetKindSchema,
    decorative: z.boolean(),
    alt: z.string().max(180),
    aspectRatio: z.string().min(3).max(20),
    priority: z.enum(['eager-lcp', 'above-fold', 'lazy']),
    desktop: AssetVariantSchema,
    mobile: AssetVariantSchema.optional(),
    fallbackColor: z.string().regex(/^#[0-9a-fA-F]{6}$/).optional(),
    fallbackAssetId: z.string().optional(),
    licenseStatus: AssetLicenseStatusSchema,
    attribution: z.string().max(160).optional(),
  })
  .superRefine((val, ctx) => {
    if (!val.decorative && val.alt.trim().length < 5) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        path: ['alt'],
        message: `Non-decorative asset "${val.id}" requires descriptive alt text (>= 5 chars)`,
      });
    }
  });
export type AssetDefinition = z.infer<typeof AssetDefinitionSchema>;

export const AssetManifestSchema = z.object({
  schemaVersion: z.literal('1.0.0'),
  brandId: z.string().min(2).max(40),
  assets: z.record(z.string(), AssetDefinitionSchema),
});
export type AssetManifest = z.infer<typeof AssetManifestSchema>;

