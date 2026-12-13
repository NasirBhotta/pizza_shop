'use client';

import { useEffect, useState } from 'react';

export interface ChapterItem {
  readonly id: string;
  readonly label: string;
}

/**
 * Crisp luminous frosted-white chapter progress rail (desktop >=1200px).
 * Matches Kingston's clean floating vertical dot pill with vibrant active dot.
 */
export function ChapterRail({ chapters }: { readonly chapters: readonly ChapterItem[] }) {
  const [activeId, setActiveId] = useState(chapters[0]?.id ?? '');

  useEffect(() => {
    if (chapters.length === 0) return;
    let ticking = false;
    const update = () => {
      let current = chapters[0]?.id ?? '';
      for (const ch of chapters) {
        const el = document.getElementById(ch.id);
        if (el && el.getBoundingClientRect().top <= window.innerHeight * 0.45) {
          current = ch.id;
        }
      }
      setActiveId(current);
    };
    const onScroll = () => {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(() => {
          update();
          ticking = false;
        });
      }
    };
    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [chapters]);

  if (chapters.length < 2) return null;

  return (
    <aside
      aria-label="Page chapters"
      className="fixed right-5 top-1/2 z-[80] hidden -translate-y-1/2 flex-col gap-3 rounded-full px-2.5 py-3.5 xl:flex"
      style={{
        backgroundColor: 'rgba(20, 17, 15, 0.76)',
        border: '1px solid rgba(243, 232, 212, 0.16)',
        boxShadow: '0 12px 32px rgba(0, 0, 0, 0.42)',
        backdropFilter: 'blur(12px)',
      }}
    >
      {chapters.map((ch) => {
        const active = ch.id === activeId;
        return (
          <a
            key={ch.id}
            href={`#${ch.id}`}
            aria-label={ch.label}
            aria-current={active ? 'location' : undefined}
            title={ch.label}
            className="block h-2.5 w-2.5 rounded-full transition-all duration-200"
            style={{
              backgroundColor: active
                ? 'var(--color-brand-primary)'
                : 'rgba(243, 232, 212, 0.28)',
              transform: active ? 'scale(1.45)' : 'scale(1)',
              boxShadow: active ? '0 0 12px var(--color-brand-primary)' : 'none',
            }}
          />
        );
      })}
    </aside>
  );
}
