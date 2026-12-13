import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import { Anton, Bricolage_Grotesque, DM_Mono, Fraunces } from 'next/font/google';
import { getActiveBuildMode, loadValidatedBrand } from '@brands/registry';
import { emitThemeCss } from '@design-system';
import { ExperienceTierProvider } from '@engine';
import { buildRestaurantJsonLd, serializeJsonLdSafe } from '@integrations';
import './globals.css';

const anton = Anton({
  subsets: ['latin'],
  weight: '400',
  variable: '--font-anton',
  display: 'swap',
});

const bricolage = Bricolage_Grotesque({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700', '800'],
  variable: '--font-plus-jakarta',
  display: 'swap',
});

const fraunces = Fraunces({
  subsets: ['latin'],
  weight: ['600', '700', '800'],
  variable: '--font-fraunces',
  display: 'swap',
});

const dmMono = DM_Mono({
  subsets: ['latin'],
  weight: ['400', '500'],
  variable: '--font-space-mono',
  display: 'swap',
});

export function generateMetadata(): Metadata {
  const buildMode = getActiveBuildMode();
  const { bundle } = loadValidatedBrand();
  const { brand, assets } = bundle;
  const allowIndex = buildMode === 'production' && brand.seo.allowIndexing;
  const ogAsset = brand.seo.ogImageAssetId ? assets.assets[brand.seo.ogImageAssetId] : undefined;

  return {
    metadataBase: new URL(brand.seo.siteUrl),
    title: {
      default: brand.seo.defaultTitle,
      template: brand.seo.titleTemplate,
    },
    description: brand.seo.description,
    robots: allowIndex ? { index: true, follow: true } : { index: false, follow: false },
    openGraph: {
      title: brand.seo.defaultTitle,
      description: brand.seo.description,
      url: brand.seo.siteUrl,
      siteName: brand.displayName,
      locale: brand.locale,
      type: 'website',
      images: ogAsset
        ? [
            {
              url: ogAsset.desktop.src,
              width: ogAsset.desktop.width,
              height: ogAsset.desktop.height,
              alt: ogAsset.alt,
            },
          ]
        : undefined,
    },
  };
}

export default function RootLayout({ children }: { readonly children: ReactNode }) {
  const buildMode = getActiveBuildMode();
  const { bundle } = loadValidatedBrand();
  const themeCss = emitThemeCss(bundle.theme);
  const jsonLd = buildRestaurantJsonLd(bundle, buildMode);

  return (
    <html
      lang={bundle.brand.locale}
      dir={bundle.brand.dir}
      className={`${anton.variable} ${bricolage.variable} ${fraunces.variable} ${dmMono.variable}`}
    >
      <head>
        <style id="brand-theme" dangerouslySetInnerHTML={{ __html: themeCss }} />
        {jsonLd ? (
          <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{ __html: serializeJsonLdSafe(jsonLd) }}
          />
        ) : null}
      </head>
      <body data-brand={bundle.brand.brandId} data-build-mode={buildMode}>
        <a className="skip-link" href="#menu">
          Skip to menu
        </a>
        <ExperienceTierProvider brandDefaultIntensity={bundle.motion.defaultIntensity}>
          {children}
        </ExperienceTierProvider>
      </body>
    </html>
  );
}
