'use client';

import { useState } from 'react';
import type { ResolvedAsset } from './resolver';

export interface ResponsivePictureProps {
  readonly asset: ResolvedAsset | null;
  readonly className?: string;
  readonly imgClassName?: string;
  readonly sizes?: string;
  readonly objectPosition?: string;
  readonly transparent?: boolean;
}

/**
 * Art-directed responsive <picture> reserving intrinsic aspect-ratio (CLS = 0)
 * and gracefully degrading to surface tone + alt caption if media fails to load.
 */
export function ResponsivePicture({
  asset,
  className = '',
  imgClassName = '',
  objectPosition = 'center',
  transparent = false,
}: ResponsivePictureProps) {
  const [failed, setFailed] = useState(false);

  if (!asset) {
    return (
      <div
        className={`relative overflow-hidden ${className}`}
        style={{ backgroundColor: 'var(--color-surface-stage-elevated)' }}
        aria-hidden="true"
      />
    );
  }

  const isLcp = asset.priority === 'eager-lcp';
  const isAboveFold = asset.priority === 'above-fold';

  return (
    <div
      className={`relative ${transparent ? 'overflow-visible' : 'overflow-hidden'} ${className}`}
      style={{
        aspectRatio: asset.aspectRatio,
        backgroundColor: transparent && !failed ? 'transparent' : asset.fallbackColor,
      }}
    >
      {failed ? (
        <div
          className="flex h-full w-full items-center justify-center p-6 text-center text-xs uppercase tracking-widest opacity-80"
          role={asset.decorative ? undefined : 'img'}
          aria-label={asset.decorative ? undefined : asset.alt}
          style={{ color: 'var(--color-ink-muted-stage)' }}
        >
          {asset.decorative ? null : asset.alt}
        </div>
      ) : (
        <picture className="block h-full w-full">
          {asset.mobileSrc ? (
            <source media="(max-width: 767px)" srcSet={asset.mobileSrc} />
          ) : null}
          <img
            src={asset.desktopSrc}
            alt={asset.alt}
            width={asset.desktopWidth}
            height={asset.desktopHeight}
            loading={isLcp || isAboveFold ? 'eager' : 'lazy'}
            decoding={isLcp ? 'sync' : 'async'}
            fetchPriority={isLcp ? 'high' : 'auto'}
            onError={() => setFailed(true)}
            className={`h-full w-full ${transparent ? 'object-contain' : 'object-cover'} ${imgClassName}`}
            style={{ objectPosition }}
          />
        </picture>
      )}
    </div>
  );
}

