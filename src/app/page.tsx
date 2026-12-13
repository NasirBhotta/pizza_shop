import { getActiveBuildMode, loadValidatedBrand } from '@brands/registry';
import { AdaptiveHeader, Footer, type NavLinkItem } from '@design-system';
import { ChapterRail, MotionPreferenceToggle, type ChapterItem } from '@engine';
import { SectionRegistry } from '@sections';
import { resolveAsset } from '@assets';

function deriveNavigation(
  sections: ReturnType<typeof loadValidatedBrand>['bundle']['sections'],
  hasOffers: boolean,
): NavLinkItem[] {
  const map: Record<string, string> = {
    reveal: 'Oven',
    signatures: 'Signatures',
    menu: 'Menu',
    ingredients: 'Delivery',
    offers: 'Deals',
    story: 'Story',
    order: 'Visit',
  };
  const seen = new Set<string>();
  const links: NavLinkItem[] = [];
  for (const s of sections) {
    if (!s.enabled) continue;
    if (s.type === 'featured-offers' && s.hideWhenEmpty && !hasOffers) continue;
    const label = map[s.id];
    if (label && !seen.has(label) && links.length < 4) {
      seen.add(label);
      links.push({ id: s.id, label, href: `#${s.id}` });
    }
  }
  return links;
}

function deriveChapters(
  sections: ReturnType<typeof loadValidatedBrand>['bundle']['sections'],
): ChapterItem[] {
  const targets = ['opening', 'reveal', 'signatures', 'menu', 'ingredients', 'order'];
  const labels: Record<string, string> = {
    opening: 'Stone Oven',
    reveal: 'Live Bake',
    signatures: 'Signatures',
    menu: 'Menu',
    ingredients: 'Phalia Delivery',
    order: 'Order Now',
  };
  return targets
    .filter((id) => sections.some((s) => s.id === id && s.enabled))
    .map((id) => ({ id, label: labels[id] ?? id }));
}

export default function HomePage() {
  const buildMode = getActiveBuildMode();
  const { bundle, extensions } = loadValidatedBrand();
  const activeOffers = bundle.content.offers.filter((o) => o.active);
  const navLinks = deriveNavigation(bundle.sections, activeOffers.length > 0);
  const chapters = deriveChapters(bundle.sections);
  const logoAsset = resolveAsset(bundle.assets, bundle.brand.logo.primaryAssetId);

  return (
    <>
      <AdaptiveHeader
        brandShortName={bundle.brand.shortName}
        brandLogoSrc={logoAsset?.desktopSrc}
        links={navLinks}
        primaryActionLabel="Order"
        primaryActionHref="#order"
      />

      {bundle.brand.features.enableDesktopChapterRail ? (
        <ChapterRail chapters={chapters} />
      ) : null}

      <main id="main-content">
        <SectionRegistry bundle={bundle} buildMode={buildMode} extensions={extensions} />
      </main>

      <Footer
        brandName={bundle.brand.displayName}
        tagline={bundle.brand.tagline}
        locationSummary={`${bundle.brand.location.city} · ${bundle.brand.location.country}`}
        links={[
          { label: 'Home', href: '/' },
          { label: 'Full Menu', href: '/menu' },
          { label: 'Visit & Order', href: '/visit' },
          ...navLinks.slice(0, 3).map((l) => ({ label: l.label, href: l.href })),
        ]}
        demoDisclaimer={buildMode === 'demo' ? bundle.brand.demoDisclaimer : undefined}
        motionControlSlot={
          bundle.brand.features.enableMotionToggleInFooter ? <MotionPreferenceToggle /> : null
        }
      />
    </>
  );
}

