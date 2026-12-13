import { z } from 'zod';
import { MotionPresetParamsSchema, TransitionIdSchema } from './motion.schema';
import { SurfacePolaritySchema } from './theme.schema';

const BaseSectionShape = {
  id: z.string().regex(/^[a-z0-9-]+$/),
  enabled: z.boolean(),
  surface: SurfacePolaritySchema,
  portabilityLevel: z.enum(['A', 'B', 'C']),
  eyebrow: z.string().max(64).optional(),
  motion: MotionPresetParamsSchema.optional(),
  transitionOut: TransitionIdSchema.optional(),
};

const CtaSchema = z.object({
  label: z.string().min(2).max(28),
  href: z.string().min(1).max(120),
});

export const HeroOpeningSectionSchema = z.object({
  ...BaseSectionShape,
  type: z.literal('hero-opening'),
  headline: z.string().min(2).max(40),
  subtitle: z.string().min(6).max(180),
  heroAssetId: z.string().min(2),
  propAssetId: z.string().min(2).optional(),
  primaryCta: CtaSchema,
  secondaryCta: CtaSchema.optional(),
  showScrollHint: z.boolean().optional(),
});

export const ProductRevealSectionSchema = z.object({
  ...BaseSectionShape,
  type: z.literal('product-reveal'),
  headline: z.string().min(2).max(90),
  body: z.string().min(6).max(240),
  productAssetId: z.string().min(2),
  propAssetId: z.string().min(2).optional(),
  highlights: z
    .array(
      z.object({
        label: z.string().min(2).max(32),
        detail: z.string().min(2).max(100),
      }),
    )
    .min(1)
    .max(4),
});

export const ProductTransformationSectionSchema = z.object({
  ...BaseSectionShape,
  type: z.literal('product-transformation'),
  headline: z.string().min(2).max(90),
  body: z.string().min(6).max(240),
  beforeAssetId: z.string().min(2),
  afterAssetId: z.string().min(2),
  nextCueLabel: z.string().max(36).optional(),
  nextCueHref: z.string().max(80).optional(),
});

export const SignatureShowcaseSectionSchema = z.object({
  ...BaseSectionShape,
  type: z.literal('signature-showcase'),
  headline: z.string().min(2).max(80),
  featuredItemIds: z.array(z.string().min(2)).min(2).max(6),
  fullMenuHref: z.string().min(1).max(80),
});

export const MenuCatalogSectionSchema = z.object({
  ...BaseSectionShape,
  type: z.literal('menu-catalog'),
  headline: z.string().min(2).max(80),
  subtitle: z.string().max(180).optional(),
  showCategoryFilters: z.boolean(),
  columnsDesktop: z.union([z.literal(2), z.literal(3)]),
});

export const FeaturedOffersSectionSchema = z.object({
  ...BaseSectionShape,
  type: z.literal('featured-offers'),
  headline: z.string().min(2).max(80),
  subtitle: z.string().max(180).optional(),
  hideWhenEmpty: z.literal(true),
});

export const BrandStorySectionSchema = z.object({
  ...BaseSectionShape,
  type: z.literal('brand-story'),
  headline: z.string().min(2).max(90),
  narrativeParagraphs: z.array(z.string().min(8).max(340)).min(1).max(3),
  primaryAssetId: z.string().optional(),
  secondaryAssetId: z.string().optional(),
  pillars: z
    .array(
      z.object({
        title: z.string().min(2).max(48),
        body: z.string().min(4).max(160),
      }),
    )
    .min(1)
    .max(4),
});

export const OrderLocationSectionSchema = z.object({
  ...BaseSectionShape,
  type: z.literal('order-location'),
  headline: z.string().min(2).max(90),
  subtitle: z.string().min(6).max(220),
  showHours: z.boolean(),
  showSocials: z.boolean(),
});

export const CustomExtensionSectionSchema = z.object({
  ...BaseSectionShape,
  type: z.literal('custom-extension'),
  portabilityLevel: z.literal('C'),
  extensionKey: z.string().regex(/^[a-z0-9-]+:[a-z0-9-]+$/),
  headline: z.string().min(2).max(90),
  subtitle: z.string().max(200).optional(),
  assetIds: z.array(z.string().min(2)).min(1),
  params: z.record(
    z.string(),
    z.union([z.string(), z.number(), z.boolean(), z.array(z.string())]),
  ),
});

export const SectionConfigSchema = z.discriminatedUnion('type', [
  HeroOpeningSectionSchema,
  ProductRevealSectionSchema,
  ProductTransformationSectionSchema,
  SignatureShowcaseSectionSchema,
  MenuCatalogSectionSchema,
  FeaturedOffersSectionSchema,
  BrandStorySectionSchema,
  OrderLocationSectionSchema,
  CustomExtensionSectionSchema,
]);

export type HeroOpeningSectionConfig = z.infer<typeof HeroOpeningSectionSchema>;
export type ProductRevealSectionConfig = z.infer<typeof ProductRevealSectionSchema>;
export type ProductTransformationSectionConfig = z.infer<typeof ProductTransformationSectionSchema>;
export type SignatureShowcaseSectionConfig = z.infer<typeof SignatureShowcaseSectionSchema>;
export type MenuCatalogSectionConfig = z.infer<typeof MenuCatalogSectionSchema>;
export type FeaturedOffersSectionConfig = z.infer<typeof FeaturedOffersSectionSchema>;
export type BrandStorySectionConfig = z.infer<typeof BrandStorySectionSchema>;
export type OrderLocationSectionConfig = z.infer<typeof OrderLocationSectionSchema>;
export type CustomExtensionSectionConfig = z.infer<typeof CustomExtensionSectionSchema>;
export type SectionConfig = z.infer<typeof SectionConfigSchema>;

