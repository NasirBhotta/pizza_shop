import type { Metadata } from 'next';
import { getActiveBuildMode, loadValidatedBrand } from '@brands/registry';
import { AdaptiveHeader, Footer } from '@design-system';
import { OrderLocationSection } from '@sections';

export const metadata: Metadata = {
  title: 'Visit & Order',
};

/**
 * Direct HTTP 200 deep-link route for location, hours, and ordering actions.
 */
export default function VisitPage() {
  const buildMode = getActiveBuildMode();
  const { bundle } = loadValidatedBrand();
  const orderSection = bundle.sections.find((s) => s.type === 'order-location');

  return (
    <>
      <AdaptiveHeader
        brandShortName={bundle.brand.shortName}
        links={[
          { id: 'home', label: 'Home', href: '/' },
          { id: 'menu', label: 'Menu', href: '/menu' },
          { id: 'visit', label: 'Visit', href: '/visit' },
        ]}
        primaryActionLabel="Menu"
        primaryActionHref="/menu"
      />
      <main id="main-content" className="pt-16">
        {orderSection && orderSection.type === 'order-location' ? (
          <OrderLocationSection config={orderSection} bundle={bundle} buildMode={buildMode} />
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

