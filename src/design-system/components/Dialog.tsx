'use client';

import { useEffect, useRef, type ReactNode } from 'react';

export function Dialog({
  open,
  title,
  onClose,
  children,
}: {
  readonly open: boolean;
  readonly title: string;
  readonly onClose: () => void;
  readonly children: ReactNode;
}) {
  const closeBtnRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    const prev = document.activeElement as HTMLElement | null;
    closeBtnRef.current?.focus();

    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => {
      window.removeEventListener('keydown', onKey);
      prev?.focus();
    };
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-[160] flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="engine-dialog-title"
      style={{ backgroundColor: 'rgba(0, 0, 0, 0.72)', backdropFilter: 'blur(6px)' }}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div
        className="w-full max-w-md p-6 shadow-2xl"
        style={{
          backgroundColor: 'var(--color-surface-stage-elevated)',
          color: 'var(--color-ink-on-stage)',
          border: '1px solid var(--color-border-stage)',
          borderRadius: 'var(--radius-panel)',
        }}
      >
        <div className="mb-3 flex items-start justify-between gap-4">
          <h2
            id="engine-dialog-title"
            className="text-xl font-bold"
            style={{ fontFamily: 'var(--font-display-family)' }}
          >
            {title}
          </h2>
          <button
            ref={closeBtnRef}
            type="button"
            onClick={onClose}
            aria-label="Close dialog"
            className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border text-sm font-bold"
            style={{ borderColor: 'var(--color-border-stage)' }}
          >
            ✕
          </button>
        </div>
        <div className="text-sm leading-relaxed" style={{ color: 'var(--color-ink-muted-stage)' }}>
          {children}
        </div>
      </div>
    </div>
  );
}

