import type { ComponentType } from 'react';
import type {
  BrandBundle,
  BuildMode,
  CustomExtensionSectionConfig,
  SectionConfig,
} from '@contracts';
import { HeroOpeningSection } from './HeroOpeningSection';
import { ProductRevealSection } from './ProductRevealSection';
import { ProductTransformationSection } from './ProductTransformationSection';
import { SignatureShowcaseSection } from './SignatureShowcaseSection';
import { MenuCatalogSection } from './MenuCatalogSection';
import { FeaturedOffersSection } from './FeaturedOffersSection';
import { BrandStorySection } from './BrandStorySection';
import { OrderLocationSection } from './OrderLocationSection';
import { SectionErrorBoundary } from './SectionErrorBoundary';

export interface ExtensionComponentProps {
  readonly config: CustomExtensionSectionConfig;
  readonly bundle: BrandBundle;
  readonly buildMode: BuildMode;
}

export type ExtensionRegistryMap = Readonly<
  Record<string, ComponentType<ExtensionComponentProps>>
>;

export function renderSection(
  section: SectionConfig,
  bundle: BrandBundle,
  buildMode: BuildMode,
  extensions: ExtensionRegistryMap = {},
) {
  if (!section.enabled) return null;

  const content = (() => {
    switch (section.type) {
      case 'hero-opening':
        return <HeroOpeningSection config={section} bundle={bundle} />;
      case 'product-reveal':
        return <ProductRevealSection config={section} bundle={bundle} />;
      case 'product-transformation':
        return <ProductTransformationSection config={section} bundle={bundle} />;
      case 'signature-showcase':
        return <SignatureShowcaseSection config={section} bundle={bundle} buildMode={buildMode} />;
      case 'menu-catalog':
        return <MenuCatalogSection config={section} bundle={bundle} buildMode={buildMode} />;
      case 'featured-offers':
        return <FeaturedOffersSection config={section} bundle={bundle} />;
      case 'brand-story':
        return <BrandStorySection config={section} bundle={bundle} />;
      case 'order-location':
        return <OrderLocationSection config={section} bundle={bundle} buildMode={buildMode} />;
      case 'custom-extension': {
        const Ext = extensions[section.extensionKey];
        if (!Ext) return null;
        return <Ext config={section} bundle={bundle} buildMode={buildMode} />;
      }
      default: {
        const _exhaustive: never = section;
        void _exhaustive;
        return null;
      }
    }
  })();

  if (!content) return null;

  return (
    <SectionErrorBoundary key={section.id} sectionId={section.id}>
      {content}
    </SectionErrorBoundary>
  );
}

export function SectionRegistry({
  bundle,
  buildMode,
  extensions = {},
}: {
  readonly bundle: BrandBundle;
  readonly buildMode: BuildMode;
  readonly extensions?: ExtensionRegistryMap;
}) {
  return (
    <>
      {bundle.sections.map((section) => renderSection(section, bundle, buildMode, extensions))}
    </>
  );
}

