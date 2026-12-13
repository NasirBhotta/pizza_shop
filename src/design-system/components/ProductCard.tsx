import type { ReactNode } from 'react';
import type { SurfacePolarity } from '@contracts';

export interface ProductCardProps {
  readonly name: string;
  readonly description: string;
  readonly formattedPrice: string;
  readonly available: boolean;
  readonly tags?: readonly string[];
  readonly mediaSlot?: ReactNode;
  readonly actionSlot?: ReactNode;
  readonly surface?: SurfacePolarity;
}

export function ProductCard({
  name,
  description,
  formattedPrice,
  available,
  tags,
  mediaSlot,
  actionSlot,
  surface = 'light',
}: ProductCardProps) {
  const isDark = surface === 'dark';
  return (
    <article
      data-available={available ? 'true' : 'false'}
      data-menu-card=""
      className="group flex flex-col overflow-hidden transition-all duration-300 hover:-translate-y-1.5 hover:shadow-2xl"
      style={{
        backgroundColor: isDark ? 'rgba(29, 24, 21, 0.88)' : 'var(--color-surface-card)',
        color: isDark ? 'var(--color-ink-on-stage)' : 'var(--color-ink-on-editorial)',
        borderRadius: 'var(--radius-card)',
        border: isDark
          ? '1px solid rgba(243, 232, 212, 0.14)'
          : '1px solid rgba(30, 43, 69, 0.08)',
        boxShadow: isDark
          ? '0 20px 44px rgba(0, 0, 0, 0.42)'
          : '0 14px 36px rgba(30, 43, 69, 0.07)',
        backdropFilter: isDark ? 'blur(12px)' : undefined,
      }}
    >
      {mediaSlot ? (
        <div className={`relative overflow-hidden ${available ? '' : 'opacity-70 grayscale'}`}>
          {mediaSlot}
          {tags && tags.length > 0 ? (
            <span
              className="absolute left-3.5 top-3.5 rounded-full px-3 py-1 text-[10px] font-extrabold uppercase tracking-[0.12em] shadow-sm"
              style={{
                backgroundColor: isDark ? 'rgba(20, 17, 15, 0.84)' : 'rgba(255, 252, 247, 0.94)',
                color: isDark ? 'var(--color-brand-secondary)' : 'var(--color-ink-on-editorial)',
                border: isDark ? '1px solid rgba(243, 232, 212, 0.16)' : 'none',
                backdropFilter: 'blur(6px)',
              }}
            >
              {tags[0]}
            </span>
          ) : null}
          {!available ? (
            <span
              className="absolute right-3.5 top-3.5 rounded-full px-3 py-1 text-[10px] font-extrabold uppercase tracking-[0.1em]"
              style={{
                backgroundColor: '#9F2417',
                color: '#FFFFFF',
              }}
            >
              Unavailable
            </span>
          ) : null}
        </div>
      ) : null}

      <div className="flex flex-1 flex-col p-5 sm:p-6">
        <div className="mb-2 flex items-baseline justify-between gap-3">
          <h3
            className="uppercase tracking-[0.015em]"
            style={{
              fontFamily: 'var(--font-display-family)',
              fontSize: 'clamp(1.4rem, 1.85vw, 1.75rem)',
              lineHeight: 1.05,
              color: isDark ? 'var(--color-ink-on-stage)' : 'var(--color-ink-on-editorial)',
            }}
          >
            {name}
          </h3>
          <span
            className="shrink-0 whitespace-nowrap rounded-full px-2.5 py-0.5 text-[11px] font-bold uppercase tracking-[0.06em]"
            style={{
              fontFamily: 'var(--font-mono-family)',
              backgroundColor: isDark ? 'rgba(255, 106, 43, 0.14)' : 'rgba(201, 71, 18, 0.1)',
              color: isDark ? 'var(--color-brand-secondary)' : 'var(--color-brand-primary-hover)',
            }}
          >
            {formattedPrice}
          </span>
        </div>

        <p
          className="mb-5 flex-1 text-sm leading-[1.6]"
          style={{
            color: isDark ? 'var(--color-ink-muted-stage)' : 'var(--color-ink-muted-editorial)',
          }}
        >
          {description}
        </p>

        {actionSlot ? <div className="mt-auto">{actionSlot}</div> : null}
      </div>
    </article>
  );
}
