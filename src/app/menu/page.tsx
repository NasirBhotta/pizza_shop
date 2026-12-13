import type { Metadata } from 'next';
import { getActiveBuildMode, loadValidatedBrand } from '@brands/registry';
import { AdaptiveHeader, Footer } from '@design-system';
import { MenuCatalogSection } from '@sections';

export const metadata: Metadata = {
  title: 'Menu',
};

/**
 * Direct HTTP 200 deep-link route for WhatsApp/social menu sharing
 * (resolving Kingston's Phase 01 direct-route 404 defect).
 */
export default function MenuPage() {
  const buildMode = getActiveBuildMode();
  const { bundle } = loadValidatedBrand();
  const menuSection = bundle.sections.find((s) => s.type === 'menu-catalog');

  return (
    <>
      <AdaptiveHeader
        brandShortName={bundle.brand.shortName}
        links={[
          { id: 'home', label: 'Home', href: '/' },
          { id: 'menu', label: 'Menu', href: '/menu' },
          { id: 'visit', label: 'Visit', href: '/visit' },
        ]}
        primaryActionLabel="Order"
        primaryActionHref="/visit"
      />
      <main id="main-content" className="pt-16">
        {menuSection && menuSection.type === 'menu-catalog' ? (
          <MenuCatalogSection config={menuSection} bundle={bundle} buildMode={buildMode} />
        ) : null}
      </main>
      <Footer
        brandName={bundle.brand.displayName}
        tagline={bundle.brand.tagline}
        locationSummary={`${bundle.brand.location.city} · ${bundle.brand.location.country}`}
        links={[
          { label: 'Home', href: '/' },
          { label: 'Menu', href: '/menu' },
          { label: 'Visit & Order', href: '/visit' },
        ]}
        demoDisclaimer={buildMode === 'demo' ? bundle.brand.demoDisclaimer : undefined}
      />
    </>
  );
}

