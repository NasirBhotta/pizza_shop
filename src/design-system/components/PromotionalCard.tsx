import type { ReactNode } from 'react';

export interface PromotionalCardProps {
  readonly featured?: boolean;
  readonly badge?: string;
  readonly title: string;
  readonly description: string;
  readonly formattedPrice: string;
  readonly includedItems: readonly string[];
  readonly validityTerms?: string;
  readonly mediaSlot?: ReactNode;
  readonly actionSlot?: ReactNode;
}

export function PromotionalCard({
  featured = false,
  badge,
  title,
  description,
  formattedPrice,
  includedItems,
  validityTerms,
  mediaSlot,
  actionSlot,
}: PromotionalCardProps) {
  const dark = featured;
  return (
    <article
      data-surface={dark ? 'dark' : 'light'}
      className={`overflow-hidden ${featured ? 'grid gap-6 lg:grid-cols-12 lg:items-center' : 'flex flex-col'}`}
      style={{
        backgroundColor: dark ? 'var(--color-surface-stage)' : 'var(--color-surface-card)',
        color: dark ? 'var(--color-ink-on-stage)' : 'var(--color-ink-on-editorial)',
        borderRadius: 'var(--radius-panel)',
        border: dark
          ? '1px solid var(--color-border-stage)'
          : '1px solid var(--color-border-editorial)',
      }}
    >
      {mediaSlot ? (
        <div className={featured ? 'lg:col-span-6' : ''}>{mediaSlot}</div>
      ) : null}

      <div className={`flex flex-1 flex-col p-6 sm:p-8 ${featured && mediaSlot ? 'lg:col-span-6' : 'lg:col-span-12'}`}>
        {badge ? (
          <span
            className="mb-3 inline-flex w-fit rounded-full px-3 py-1 text-[11px] font-bold uppercase tracking-[0.12em]"
            style={{
              fontFamily: 'var(--font-mono-family)',
              backgroundColor: dark ? 'rgba(232,155,60,0.16)' : 'rgba(217,78,31,0.12)',
              color: dark ? 'var(--color-brand-secondary)' : 'var(--color-brand-primary-hover)',
            }}
          >
            {badge}
          </span>
        ) : null}

        <div className="mb-2 flex flex-wrap items-baseline justify-between gap-3">
          <h3
            className="text-2xl font-bold sm:text-3xl"
            style={{ fontFamily: 'var(--font-display-family)' }}
          >
            {title}
          </h3>
          <span
            className="font-bold tabular-nums"
            style={{
              fontFamily: 'var(--font-mono-family)',
              color: dark ? 'var(--color-brand-secondary)' : 'var(--color-brand-primary-hover)',
            }}
          >
            {formattedPrice}
          </span>
        </div>

        <p
          className="mb-4 text-sm leading-relaxed"
          style={{
            color: dark ? 'var(--color-ink-muted-stage)' : 'var(--color-ink-muted-editorial)',
          }}
        >
          {description}
        </p>

        <ul className="mb-5 grid gap-1.5 text-sm">
          {includedItems.map((line) => (
            <li key={line} className="flex items-center gap-2">
              <span
                aria-hidden="true"
                className="inline-block h-1.5 w-1.5 rounded-full"
                style={{ backgroundColor: 'var(--color-brand-primary)' }}
              />
              <span>{line}</span>
            </li>
          ))}
        </ul>

        {validityTerms ? (
          <p
            className="mb-5 text-xs"
            style={{
              fontFamily: 'var(--font-mono-family)',
              color: dark ? 'var(--color-ink-muted-stage)' : 'var(--color-ink-muted-editorial)',
            }}
          >
            {validityTerms}
          </p>
        ) : null}

        {actionSlot ? <div className="mt-auto">{actionSlot}</div> : null}
      </div>
    </article>
  );
}

