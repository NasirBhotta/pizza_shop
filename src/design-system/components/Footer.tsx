import type { ReactNode } from 'react';
import { Container } from '../primitives/Layout';

/**
 * Architectural dark-stone footer with monumental hollow-outline brand wordmark,
 * clean navigation links, Back-to-Top button, and motion preference toggle.
 */
export function Footer({
  brandName,
  tagline,
  locationSummary,
  links,
  demoDisclaimer,
  motionControlSlot,
}: {
  readonly brandName: string;
  readonly tagline: string;
  readonly locationSummary: string;
  readonly links: readonly { readonly label: string; readonly href: string }[];
  readonly demoDisclaimer?: string;
  readonly motionControlSlot?: ReactNode;
}) {
  return (
    <footer
      data-surface="dark"
      className="relative overflow-hidden pb-10 pt-14"
      style={{
        backgroundColor: 'var(--color-surface-stage)',
        color: 'var(--color-ink-on-stage)',
        borderTop: '1px solid var(--color-border-stage)',
      }}
    >
      <Container>
        <div className="grid gap-10 md:grid-cols-12">
          <div className="md:col-span-5">
            <div
              className="mb-2 text-2xl uppercase tracking-wide"
              style={{ fontFamily: 'var(--font-display-family)' }}
            >
              {brandName}
            </div>
            <p className="mb-3 max-w-sm text-sm leading-relaxed" style={{ color: 'var(--color-ink-muted-stage)' }}>
              {tagline}
            </p>
            <p
              className="text-xs uppercase tracking-[0.12em]"
              style={{
                fontFamily: 'var(--font-mono-family)',
                color: 'var(--color-brand-secondary)',
              }}
            >
              {locationSummary}
            </p>
          </div>

          <div className="md:col-span-4">
            <div
              className="mb-3 text-xs font-bold uppercase tracking-[0.14em]"
              style={{
                fontFamily: 'var(--font-mono-family)',
                color: 'var(--color-ink-muted-stage)',
              }}
            >
              Explore
            </div>
            <ul className="grid grid-cols-2 gap-2 text-sm font-semibold">
              {links.map((l) => (
                <li key={l.href}>
                  <a
                    href={l.href}
                    className="inline-flex min-h-[36px] items-center opacity-85 transition-opacity hover:opacity-100"
                  >
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="flex flex-col items-start justify-between gap-4 md:col-span-3 md:items-end">
            <a
              href="#opening"
              className="inline-flex min-h-[44px] items-center gap-2 rounded-full px-5 text-xs font-extrabold transition-transform duration-150 hover:-translate-y-0.5"
              style={{
                backgroundColor: 'var(--color-brand-primary)',
                color: 'var(--color-ink-on-primary)',
              }}
            >
              <span aria-hidden="true">↑</span>
              <span>Back to top</span>
            </a>
            {motionControlSlot}
          </div>
        </div>
      </Container>

      {/* Monumental Hollow-Outline Architectural Wordmark (responsive SVG — zero clipping, WCAG clean) */}
      <div aria-hidden="true" className="mx-auto mt-12 w-full max-w-[1440px] px-4 select-none">
        <svg
          viewBox="0 0 1400 185"
          className="h-auto w-full overflow-visible"
          role="presentation"
        >
          <text
            x="700"
            y="156"
            textAnchor="middle"
            fill="none"
            stroke="rgba(243, 232, 212, 0.28)"
            strokeWidth="2.4"
            style={{
              fontFamily: 'var(--font-display-family)',
              fontSize: '168px',
              letterSpacing: '0.03em',
              textTransform: 'uppercase',
            }}
          >
            {brandName}
          </text>
        </svg>
      </div>

      <Container>
        <div
          className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t pt-5 text-xs"
          style={{
            borderColor: 'var(--color-border-stage)',
            color: 'var(--color-ink-muted-stage)',
          }}
        >
          <span>© {new Date().getFullYear()} {brandName}. All rights reserved.</span>
          {demoDisclaimer ? (
            <span role="status" className="max-w-xl text-left md:text-right">
              {demoDisclaimer}
            </span>
          ) : null}
        </div>
      </Container>
    </footer>
  );
}
