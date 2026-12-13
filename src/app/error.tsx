'use client';

export default function GlobalError({
  reset,
}: {
  readonly error: Error & { digest?: string };
  readonly reset: () => void;
}) {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center p-6 text-center">
      <h1
        className="mb-3 text-3xl font-bold"
        style={{ fontFamily: 'var(--font-display-family)' }}
      >
        Something went wrong
      </h1>
      <p className="mb-6 max-w-md text-sm opacity-80">
        Please try reloading this page or visit our menu directly.
      </p>
      <div className="flex gap-3">
        <button
          type="button"
          onClick={() => reset()}
          className="min-h-[44px] rounded-full px-6 text-sm font-bold"
          style={{
            backgroundColor: 'var(--color-brand-primary)',
            color: 'var(--color-ink-on-primary)',
          }}
        >
          Try Again
        </button>
        <a
          href="/menu"
          className="inline-flex min-h-[44px] items-center rounded-full border px-6 text-sm font-bold"
          style={{ borderColor: 'var(--color-border-stage)' }}
        >
          View Menu
        </a>
      </div>
    </main>
  );
}

