'use client';

import type { SurfacePolarity } from '@contracts';

export interface CategoryPillItem {
  readonly id: string;
  readonly label: string;
}

export function CategoryNavigation({
  categories,
  activeId,
  onSelect,
  surface = 'light',
}: {
  readonly categories: readonly CategoryPillItem[];
  readonly activeId: string;
  readonly onSelect: (id: string) => void;
  readonly surface?: SurfacePolarity;
}) {
  const isDark = surface === 'dark';
  return (
    <div
      role="group"
      aria-label="Menu categories"
      className="flex snap-x snap-mandatory gap-2.5 overflow-x-auto pb-2 pr-4 [-webkit-overflow-scrolling:touch]"
    >
      {categories.map((cat) => {
        const active = cat.id === activeId;
        return (
          <button
            key={cat.id}
            type="button"
            aria-pressed={active}
            onClick={() => onSelect(cat.id)}
            className="min-h-[44px] shrink-0 snap-start whitespace-nowrap rounded-full px-5 text-sm font-bold transition-all duration-150"
            style={
              isDark
                ? {
                    backgroundColor: active
                      ? 'var(--color-brand-primary)'
                      : 'rgba(29, 24, 21, 0.85)',
                    color: active ? 'var(--color-ink-on-primary)' : 'var(--color-ink-on-stage)',
                    border: active
                      ? '1px solid var(--color-brand-primary)'
                      : '1px solid rgba(243, 232, 212, 0.18)',
                  }
                : {
                    backgroundColor: active
                      ? 'var(--color-ink-on-editorial)'
                      : 'var(--color-surface-card)',
                    color: active ? 'var(--color-surface-card)' : 'var(--color-ink-on-editorial)',
                    border: active
                      ? '1px solid var(--color-ink-on-editorial)'
                      : '1px solid var(--color-border-editorial)',
                  }
            }
          >
            {cat.label}
          </button>
        );
      })}
    </div>
  );
}
