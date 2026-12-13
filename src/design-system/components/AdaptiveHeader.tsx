'use client';

import { useEffect, useRef, useState } from 'react';

export interface NavLinkItem {
  readonly id: string;
  readonly label: string;
  readonly href: string;
}

export interface AdaptiveHeaderProps {
  readonly brandShortName: string;
  readonly brandLogoSrc?: string;
  readonly links: readonly NavLinkItem[];
  readonly primaryActionLabel: string;
  readonly primaryActionHref: string;
}

/**
 * Compact dark-volcanic frosted glass floating pill + live 3px top ember scroll progress bar.
 * Stays sleek, legible, and cinematic over fire, night sky, macro food, and editorial surfaces.
 */
export function AdaptiveHeader({
  brandShortName,
  brandLogoSrc,
  links,
  primaryActionLabel,
  primaryActionHref,
}: AdaptiveHeaderProps) {
  const [activeId, setActiveId] = useState(links[0]?.id ?? '');
  const [scrollRatio, setScrollRatio] = useState(0);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    let ticking = false;
    const syncNav = () => {
      const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      setScrollRatio(Math.min(1, Math.max(0, window.scrollY / maxScroll)));

      let current = links[0]?.id ?? '';
      for (const item of links) {
        const targetId = item.href.startsWith('#') ? item.href.slice(1) : '';
        if (!targetId) continue;
        const el = document.getElementById(targetId);
        if (el && el.getBoundingClientRect().top <= window.innerHeight * 0.45) {
          current = item.id;
        }
      }
      setActiveId(current);
    };

    const onScroll = () => {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(() => {
          syncNav();
          ticking = false;
        });
      }
    };

    syncNav();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, [links]);

  useEffect(() => {
    if (!drawerOpen) return;
    closeRef.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setDrawerOpen(false);
        triggerRef.current?.focus();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [drawerOpen]);

  return (
    <>
      {/* Live 3px Top Ember Scroll Progress Bar */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-x-0 top-0 z-[120] h-[3px] origin-left"
        style={{
          backgroundColor: 'var(--color-brand-primary)',
          transform: `scaleX(${scrollRatio})`,
        }}
      />

      <header
        className="pointer-events-none fixed inset-x-0 top-0 z-[100] flex justify-center px-3 pt-3 sm:px-5 sm:pt-3.5"
        style={{ paddingTop: 'max(14px, env(safe-area-inset-top))' }}
      >
        <nav
          aria-label="Primary navigation"
          data-polarity="dark"
          className="pointer-events-auto flex w-auto max-w-[calc(100vw-24px)] items-center gap-1.5 rounded-full py-1.5 pl-4 pr-1.5 shadow-2xl sm:gap-2 sm:pl-5"
          style={{
            backgroundColor: 'rgba(22, 18, 15, 0.80)',
            color: 'var(--color-ink-on-stage)',
            border: '1px solid rgba(243, 232, 212, 0.16)',
            backdropFilter: 'blur(14px)',
          }}
        >
          <a
            href="#opening"
            className="inline-flex shrink-0 items-center gap-2 whitespace-nowrap pr-2 uppercase tracking-[0.05em]"
            style={{
              fontFamily: 'var(--font-display-family)',
              fontSize: '21px',
              color: 'var(--color-ink-on-stage)',
            }}
          >
            {brandLogoSrc ? (
              <img src={brandLogoSrc} alt="" width={22} height={22} className="h-5 w-5 object-contain" />
            ) : (
              <span
                className="inline-block h-2.5 w-2.5 rounded-full"
                aria-hidden="true"
                style={{
                  backgroundColor: 'var(--color-brand-primary)',
                  boxShadow: '0 0 12px var(--color-brand-primary)',
                }}
              />
            )}
            <span>{brandShortName}</span>
          </a>

          <div className="hidden items-center gap-0.5 text-[14px] font-medium md:flex">
            {links.map((item) => {
              const isActive = item.id === activeId;
              return (
                <a
                  key={item.id}
                  href={item.href}
                  className="inline-flex min-h-[42px] items-center rounded-full px-3.5 transition-colors duration-150 hover:bg-white/10"
                  style={{
                    color: isActive ? 'var(--color-brand-secondary)' : 'var(--color-ink-on-stage)',
                  }}
                >
                  {item.label}
                </a>
              );
            })}
          </div>

          <div className="flex shrink-0 items-center gap-1.5">
            <a
              href={primaryActionHref}
              className="inline-flex min-h-[42px] items-center justify-center whitespace-nowrap rounded-full px-5 text-sm font-bold transition-all duration-150 hover:brightness-110 active:scale-[0.97]"
              style={{
                backgroundColor: 'var(--color-brand-primary)',
                color: 'var(--color-ink-on-primary)',
              }}
            >
              {primaryActionLabel}
            </a>

            <button
              ref={triggerRef}
              type="button"
              aria-label="Open navigation menu"
              aria-expanded={drawerOpen}
              aria-controls="mobile-nav-drawer"
              onClick={() => setDrawerOpen(true)}
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border md:hidden"
              style={{
                borderColor: 'rgba(243, 232, 212, 0.2)',
                color: 'var(--color-ink-on-stage)',
              }}
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" aria-hidden="true">
                <line x1="3" y1="7" x2="21" y2="7" />
                <line x1="3" y1="12" x2="21" y2="12" />
                <line x1="3" y1="17" x2="21" y2="17" />
              </svg>
            </button>
          </div>
        </nav>
      </header>

      {drawerOpen ? (
        <div
          id="mobile-nav-drawer"
          role="dialog"
          aria-modal="true"
          aria-label="Mobile navigation"
          className="fixed inset-0 z-[150] flex justify-end md:hidden"
          style={{ backgroundColor: 'rgba(10, 8, 6, 0.72)', backdropFilter: 'blur(8px)' }}
          onClick={(e) => {
            if (e.target === e.currentTarget) {
              setDrawerOpen(false);
              triggerRef.current?.focus();
            }
          }}
        >
          <div
            className="flex h-full w-[min(86vw,340px)] flex-col justify-between p-6"
            style={{
              backgroundColor: 'var(--color-surface-stage)',
              color: 'var(--color-ink-on-stage)',
              borderLeft: '1px solid var(--color-border-stage)',
            }}
          >
            <div>
              <div className="mb-8 flex items-center justify-between">
                <span
                  className="text-2xl uppercase tracking-wide"
                  style={{ fontFamily: 'var(--font-display-family)' }}
                >
                  {brandShortName}
                </span>
                <button
                  ref={closeRef}
                  type="button"
                  aria-label="Close navigation menu"
                  onClick={() => {
                    setDrawerOpen(false);
                    triggerRef.current?.focus();
                  }}
                  className="flex h-11 w-11 items-center justify-center rounded-full border text-sm font-bold"
                  style={{ borderColor: 'var(--color-border-stage)' }}
                >
                  ✕
                </button>
              </div>
              <ul className="flex flex-col gap-2">
                {links.map((item) => (
                  <li key={item.id}>
                    <a
                      href={item.href}
                      onClick={() => setDrawerOpen(false)}
                      className="flex min-h-[52px] items-center rounded-2xl px-4 text-lg font-bold transition-colors hover:bg-white/10"
                      style={{ backgroundColor: 'rgba(243, 232, 212, 0.04)' }}
                    >
                      {item.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
            <a
              href={primaryActionHref}
              onClick={() => setDrawerOpen(false)}
              className="flex min-h-[52px] w-full items-center justify-center rounded-full text-base font-bold"
              style={{
                backgroundColor: 'var(--color-brand-primary)',
                color: 'var(--color-ink-on-primary)',
              }}
            >
              {primaryActionLabel}
            </a>
          </div>
        </div>
      ) : null}
    </>
  );
}
