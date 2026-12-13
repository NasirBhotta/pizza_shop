import { z } from 'zod';
import { VerificationStatusSchema } from './brand.schema';

export const MoneyAmountSchema = z.object({
  amountMinor: z.number().int().nonnegative().nullable(),
  currencyCode: z.string().regex(/^[A-Z]{3}$/),
  displayPlaceholder: z.string().max(24).optional(),
});
export type MoneyAmount = z.infer<typeof MoneyAmountSchema>;

export const ProductVariantSchema = z.object({
  id: z.string().min(1).max(40),
  label: z.string().min(1).max(40),
  price: MoneyAmountSchema,
  available: z.boolean(),
});
export type ProductVariant = z.infer<typeof ProductVariantSchema>;

export const MenuCategorySchema = z.object({
  id: z.string().min(2).max(40),
  slug: z.string().regex(/^[a-z0-9-]+$/),
  title: z.string().min(2).max(40),
  description: z.string().max(160).optional(),
  order: z.number().int().nonnegative(),
});
export type MenuCategory = z.infer<typeof MenuCategorySchema>;

export const MenuItemSchema = z.object({
  id: z.string().min(2).max(50),
  categoryId: z.string().min(2).max(40),
  name: z.string().min(2).max(60),
  description: z.string().min(4).max(220),
  imageAssetId: z.string().optional(),
  basePrice: MoneyAmountSchema,
  variants: z.array(ProductVariantSchema).optional(),
  tags: z.array(z.string().min(1).max(24)).optional(),
  featured: z.boolean(),
  available: z.boolean(),
  verificationStatus: VerificationStatusSchema,
});
export type MenuItem = z.infer<typeof MenuItemSchema>;

export const OfferComboSchema = z.object({
  id: z.string().min(2).max(50),
  title: z.string().min(2).max(64),
  badge: z.string().max(28).optional(),
  description: z.string().min(4).max(220),
  includedItems: z.array(z.string().min(2).max(60)).min(1),
  price: MoneyAmountSchema,
  imageAssetId: z.string().optional(),
  validityTerms: z.string().max(160).optional(),
  featured: z.boolean(),
  active: z.boolean(),
  verificationStatus: VerificationStatusSchema,
});
export type OfferCombo = z.infer<typeof OfferComboSchema>;

export const FaqItemSchema = z.object({
  id: z.string().min(2).max(40),
  question: z.string().min(4).max(160),
  answer: z.string().min(4).max(400),
});
export type FaqItem = z.infer<typeof FaqItemSchema>;

export const TestimonialItemSchema = z.object({
  id: z.string().min(2).max(40),
  quote: z.string().min(4).max(280),
  authorName: z.string().min(2).max(60),
  sourceLabel: z.string().min(2).max(60),
  verificationStatus: VerificationStatusSchema,
});
export type TestimonialItem = z.infer<typeof TestimonialItemSchema>;

export const ContentConfigSchema = z.object({
  schemaVersion: z.literal('1.0.0'),
  categories: z.array(MenuCategorySchema).min(1),
  items: z.array(MenuItemSchema).min(1),
  offers: z.array(OfferComboSchema),
  faqs: z.array(FaqItemSchema),
  testimonials: z.array(TestimonialItemSchema),
});
export type ContentConfig = z.infer<typeof ContentConfigSchema>;

export interface ContentProvider {
  getContent(brandId: string, locale: string): Promise<ContentConfig>;
}

