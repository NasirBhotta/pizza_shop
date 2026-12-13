import type { ReactNode } from 'react';
import type { SurfacePolarity } from '@contracts';

export function Container({
  children,
  className = '',
}: {
  readonly children: ReactNode;
  readonly className?: string;
}) {
  return (
    <div
      className={`mx-auto w-full px-4 sm:px-6 lg:px-12 ${className}`}
      style={{ maxWidth: 'var(--container-max)' }}
    >
      {children}
    </div>
  );
}

export function Section({
  id,
  surface,
  labelledBy,
  className = '',
  children,
}: {
  readonly id: string;
  readonly surface: SurfacePolarity;
  readonly labelledBy?: string;
  readonly className?: string;
  readonly children: ReactNode;
}) {
  return (
    <section
      id={id}
      data-surface={surface}
      aria-labelledby={labelledBy}
      className={`relative scroll-mt-[88px] ${className}`}
      style={{
        backgroundColor:
          surface === 'dark' ? 'var(--color-surface-stage)' : 'var(--color-surface-editorial)',
        color:
          surface === 'dark' ? 'var(--color-ink-on-stage)' : 'var(--color-ink-on-editorial)',
      }}
    >
      {children}
    </section>
  );
}

export function Eyebrow({
  children,
  surface = 'dark',
  className = '',
}: {
  readonly children: ReactNode;
  readonly surface?: SurfacePolarity;
  readonly className?: string;
}) {
  return (
    <span
      className={`inline-flex items-center gap-2 text-[12px] font-bold uppercase tracking-[0.14em] ${className}`}
      style={{
        fontFamily: 'var(--font-mono-family)',
        color:
          surface === 'dark'
            ? 'var(--color-brand-secondary)'
            : 'var(--color-brand-primary-hover)',
      }}
    >
      {children}
    </span>
  );
}

export function DisplayHeading({
  as = 'h2',
  id,
  children,
  className = '',
}: {
  readonly as?: 'h1' | 'h2' | 'h3';
  readonly id?: string;
  readonly children: ReactNode;
  readonly className?: string;
}) {
  const Tag = as;
  const sizeVar =
    as === 'h1' ? 'var(--type-hero)' : as === 'h2' ? 'var(--type-h2)' : 'var(--type-h3)';
  const leading = as === 'h1' ? '0.88' : as === 'h2' ? '1.03' : '1.18';
  return (
    <Tag
      id={id}
      className={`font-bold tracking-[-0.03em] ${className}`}
      style={{
        fontFamily: 'var(--font-display-family)',
        fontSize: sizeVar,
        lineHeight: leading,
      }}
    >
      {children}
    </Tag>
  );
}

export function BodyText({
  children,
  surface = 'dark',
  muted = false,
  className = '',
}: {
  readonly children: ReactNode;
  readonly surface?: SurfacePolarity;
  readonly muted?: boolean;
  readonly className?: string;
}) {
  const color =
    surface === 'dark'
      ? muted
        ? 'var(--color-ink-muted-stage)'
        : 'var(--color-ink-on-stage)'
      : muted
        ? 'var(--color-ink-muted-editorial)'
        : 'var(--color-ink-on-editorial)';
  return (
    <p
      className={`leading-[1.6] ${className}`}
      style={{ fontSize: 'var(--type-body)', color }}
    >
      {children}
    </p>
  );
}

