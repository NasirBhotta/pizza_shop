import type { ComponentType } from 'react';
import {
  validateBrandBundle,
  type BrandBundle,
  type BuildMode,
  type CustomExtensionSectionConfig,
} from '@contracts';
import { stonePizzaBundle } from './stone-pizza';
import { IngredientConvergeScene } from './stone-pizza/extensions/IngredientConvergeScene';
import { demoCafeBundle } from './demo-cafe';

export type BrandExtensionProps = {
  readonly config: CustomExtensionSectionConfig;
  readonly bundle: BrandBundle;
  readonly buildMode: BuildMode;
};

export interface RegisteredBrandEntry {
  readonly bundle: BrandBundle;
  readonly extensions: Readonly<Record<string, ComponentType<BrandExtensionProps>>>;
}

const BRAND_REGISTRY: Readonly<Record<string, RegisteredBrandEntry>> = {
  'stone-pizza': {
    bundle: stonePizzaBundle,
    extensions: {
      'stone-pizza:ingredient-converge': IngredientConvergeScene,
    },
  },
  'demo-cafe': {
    bundle: demoCafeBundle,
    extensions: {},
  },
};

export function listRegisteredBrandIds(): readonly string[] {
  return Object.keys(BRAND_REGISTRY);
}

export function getActiveBuildMode(): BuildMode {
  return process.env.BUILD_MODE === 'production' ? 'production' : 'demo';
}

export function getActiveBrandId(): string {
  return process.env.BRAND_ID || 'stone-pizza';
}

export function loadValidatedBrand(
  brandId: string = getActiveBrandId(),
  buildMode: BuildMode = getActiveBuildMode(),
): RegisteredBrandEntry {
  const entry = BRAND_REGISTRY[brandId];
  if (!entry) {
    throw new Error(
      `Unknown BRAND_ID="${brandId}". Allowlisted brands: ${listRegisteredBrandIds().join(', ')}`,
    );
  }

  const extKeys = new Set(Object.keys(entry.extensions));
  const result = validateBrandBundle(entry.bundle, buildMode, extKeys);
  if (!result.ok) {
    throw new Error(
      `Brand validation failed for "${brandId}" (mode=${buildMode}):\n- ${result.errors.join('\n- ')}`,
    );
  }

  return entry;
}

