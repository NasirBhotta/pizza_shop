'use client';

import type { ButtonHTMLAttributes, ReactNode } from 'react';
import type { SurfacePolarity } from '@contracts';

export type ButtonVariant = 'primary' | 'ghost' | 'subtle';

interface SharedButtonProps {
  readonly variant?: ButtonVariant;
  readonly surface?: SurfacePolarity;
  readonly size?: 'sm' | 'md' | 'lg';
  readonly className?: string;
  readonly children: ReactNode;
}

function buttonClasses(size: 'sm' | 'md' | 'lg', className: string) {
  const pad =
    size === 'sm'
      ? 'min-h-[44px] px-4 text-sm'
      : size === 'lg'
        ? 'min-h-[50px] px-7 text-[15px]'
        : 'min-h-[46px] px-5 text-sm';
  return `inline-flex items-center justify-center gap-2 whitespace-nowrap font-bold tracking-[0.01em] transition-[transform,background-color,border-color,opacity] duration-150 active:scale-[0.97] disabled:cursor-not-allowed disabled:opacity-65 ${pad} ${className}`;
}

function buttonStyles(variant: ButtonVariant, surface: SurfacePolarity) {
  if (variant === 'primary') {
    return {
      borderRadius: 'var(--btn-radius)',
      backgroundColor: 'var(--color-brand-primary)',
      color: 'var(--color-ink-on-primary)',
    };
  }
  if (variant === 'ghost') {
    return {
      borderRadius: 'var(--btn-radius)',
      border:
        surface === 'dark'
          ? '1px solid rgba(246, 241, 233, 0.30)'
          : '1px solid rgba(24, 21, 18, 0.24)',
      color:
        surface === 'dark' ? 'var(--color-ink-on-stage)' : 'var(--color-ink-on-editorial)',
      backgroundColor:
        surface === 'dark' ? 'rgba(246, 241, 233, 0.05)' : 'rgba(24, 21, 18, 0.04)',
    };
  }
  return {
    borderRadius: 'var(--btn-radius)',
    backgroundColor: 'var(--color-surface-card)',
    color: 'var(--color-ink-on-editorial)',
    border: '1px solid var(--color-border-editorial)',
  };
}

export function ButtonLink({
  href,
  external = false,
  variant = 'primary',
  surface = 'dark',
  size = 'md',
  className = '',
  children,
}: SharedButtonProps & { readonly href: string; readonly external?: boolean }) {
  return (
    <a
      href={href}
      target={external ? '_blank' : undefined}
      rel={external ? 'noopener noreferrer' : undefined}
      className={buttonClasses(size, className)}
      style={buttonStyles(variant, surface)}
    >
      {children}
    </a>
  );
}

export function Button({
  variant = 'primary',
  surface = 'dark',
  size = 'md',
  className = '',
  children,
  type = 'button',
  ...rest
}: SharedButtonProps & Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'className' | 'children'>) {
  return (
    <button
      type={type}
      className={buttonClasses(size, className)}
      style={buttonStyles(variant, surface)}
      {...rest}
    >
      {children}
    </button>
  );
}

export function OrderButton({
  href,
  disabled,
  external,
  label,
  onDemoClick,
  size = 'lg',
  variant = 'primary',
  surface = 'dark',
  className = '',
}: {
  readonly href: string | null;
  readonly disabled: boolean;
  readonly external: boolean;
  readonly label: string;
  readonly onDemoClick?: () => void;
  readonly size?: 'sm' | 'md' | 'lg';
  readonly variant?: ButtonVariant;
  readonly surface?: SurfacePolarity;
  readonly className?: string;
}) {
  if (!disabled && href) {
    return (
      <ButtonLink
        href={href}
        external={external}
        size={size}
        variant={variant}
        surface={surface}
        className={className}
      >
        {label}
      </ButtonLink>
    );
  }
  return (
    <Button
      size={size}
      variant={variant}
      surface={surface}
      className={className}
      onClick={onDemoClick}
      aria-disabled={onDemoClick ? undefined : true}
      disabled={!onDemoClick}
    >
      {label}
    </Button>
  );
}

