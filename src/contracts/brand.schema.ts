import { z } from 'zod';

export const BuildModeSchema = z.enum(['demo', 'production']);
export type BuildMode = z.infer<typeof BuildModeSchema>;

export const VerificationStatusSchema = z.enum([
  'verified',
  'demo-placeholder',
  'unverified-pending',
]);
export type VerificationStatus = z.infer<typeof VerificationStatusSchema>;

export const SAFE_ORDER_URL_RE = /^(https:\/\/|tel:\+?[0-9\-\s]{7,20}$)/;
export const SAFE_MAPS_URL_RE =
  /^https:\/\/(maps\.google\.com|www\.google\.com\/maps|maps\.app\.goo\.gl)\//;

export const OrderingChannelTypeSchema = z.enum([
  'whatsapp',
  'phone',
  'external-url',
  'reservation-url',
]);
export type OrderingChannelType = z.infer<typeof OrderingChannelTypeSchema>;

export const OrderingAdapterConfigSchema = z.object({
  id: z.string().min(2).max(40),
  type: OrderingChannelTypeSchema,
  label: z.string().min(2).max(36),
  destination: z
    .string()
    .regex(SAFE_ORDER_URL_RE, 'Ordering destination must use https:// or tel:'),
  prefillTemplate: z.string().max(240).optional(),
  primary: z.boolean(),
  verificationStatus: VerificationStatusSchema,
});
export type OrderingAdapterConfig = z.infer<typeof OrderingAdapterConfigSchema>;

export const DayCodeSchema = z.enum(['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun']);

export const OpeningHoursEntrySchema = z.object({
  days: z.array(DayCodeSchema).min(1),
  opens: z.string().regex(/^\d{2}:\d{2}$/),
  closes: z.string().regex(/^\d{2}:\d{2}$/),
  note: z.string().max(80).optional(),
});
export type OpeningHoursEntry = z.infer<typeof OpeningHoursEntrySchema>;

export const LocationInfoSchema = z.object({
  city: z.string().min(2).max(60),
  region: z.string().min(2).max(80),
  country: z.string().min(2).max(60),
  streetAddress: z.string().max(180).optional(),
  mapsUrl: z
    .string()
    .regex(SAFE_MAPS_URL_RE, 'Maps URL must use an allowlisted Google Maps HTTPS origin')
    .optional(),
  timezone: z.string().min(3).max(60),
  hours: z.array(OpeningHoursEntrySchema).optional(),
  verificationStatus: VerificationStatusSchema,
});
export type LocationInfo = z.infer<typeof LocationInfoSchema>;

export const SocialProfileSchema = z.object({
  platform: z.enum(['instagram', 'tiktok', 'facebook', 'youtube', 'x']),
  handle: z.string().min(1).max(60),
  url: z.string().regex(/^https:\/\//, 'Social link must use https://'),
  verificationStatus: VerificationStatusSchema,
});
export type SocialProfile = z.infer<typeof SocialProfileSchema>;

export const SeoConfigSchema = z.object({
  siteUrl: z.string().regex(/^https?:\/\//),
  defaultTitle: z.string().min(4).max(75),
  titleTemplate: z.string().min(2).max(80),
  description: z.string().min(10).max(175),
  ogImageAssetId: z.string().optional(),
  allowIndexing: z.boolean(),
  cuisineTypes: z.array(z.string().min(2).max(40)).optional(),
  priceRangeSymbol: z.enum(['$', '$$', '$$$', '$$$$']).optional(),
});
export type SeoConfig = z.infer<typeof SeoConfigSchema>;

export const BrandFeatureFlagsSchema = z.object({
  enableDesktopChapterRail: z.boolean(),
  enableMotionToggleInFooter: z.boolean(),
  enableOffersSection: z.boolean(),
  enableAnalytics: z.boolean(),
  enable3DExtensions: z.boolean(),
});
export type BrandFeatureFlags = z.infer<typeof BrandFeatureFlagsSchema>;

export const BrandConfigSchema = z.object({
  schemaVersion: z.literal('1.0.0'),
  brandId: z
    .string()
    .min(2)
    .max(40)
    .regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/, 'brandId must be lowercase kebab-case'),
  displayName: z.string().min(2).max(60),
  shortName: z.string().min(2).max(14, 'shortName must fit cleanly on 360px mobile headers'),
  tagline: z.string().min(4).max(150),
  locale: z.string().regex(/^[a-z]{2}(-[A-Z]{2})?$/),
  dir: z.enum(['ltr', 'rtl']),
  currency: z.object({
    code: z.string().regex(/^[A-Z]{3}$/),
    symbol: z.string().min(1).max(5),
    minorUnitDecimals: z.union([z.literal(0), z.literal(2)]),
  }),
  logo: z.object({
    primaryAssetId: z.string().optional(),
    lightAssetId: z.string().optional(),
    fallbackWordmark: z.string().min(2).max(24),
  }),
  location: LocationInfoSchema,
  orderingChannels: z.array(OrderingAdapterConfigSchema),
  socials: z.array(SocialProfileSchema),
  seo: SeoConfigSchema,
  features: BrandFeatureFlagsSchema,
  demoDisclaimer: z.string().max(260).optional(),
});
export type BrandConfig = z.infer<typeof BrandConfigSchema>;

