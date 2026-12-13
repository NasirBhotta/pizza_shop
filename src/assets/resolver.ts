import type { AssetDefinition, AssetManifest } from '@contracts';

export interface ResolvedAsset {
  readonly id: string;
  readonly alt: string;
  readonly decorative: boolean;
  readonly aspectRatio: string;
  readonly priority: AssetDefinition['priority'];
  readonly desktopSrc: string;
  readonly desktopWidth: number;
  readonly desktopHeight: number;
  readonly mobileSrc?: string;
  readonly mobileWidth?: number;
  readonly mobileHeight?: number;
  readonly fallbackColor: string;
  readonly fallbackSrc?: string;
  readonly licenseStatus: AssetDefinition['licenseStatus'];
}

export function resolveAsset(
  manifest: AssetManifest,
  assetId: string | undefined,
): ResolvedAsset | null {
  if (!assetId) return null;
  const def = manifest.assets[assetId];
  if (!def) return null;

  const fallbackDef = def.fallbackAssetId ? manifest.assets[def.fallbackAssetId] : undefined;

  return {
    id: def.id,
    alt: def.decorative ? '' : def.alt,
    decorative: def.decorative,
    aspectRatio: def.aspectRatio,
    priority: def.priority,
    desktopSrc: def.desktop.src,
    desktopWidth: def.desktop.width,
    desktopHeight: def.desktop.height,
    mobileSrc: def.mobile?.src,
    mobileWidth: def.mobile?.width,
    mobileHeight: def.mobile?.height,
    fallbackColor: def.fallbackColor ?? '#1C1815',
    fallbackSrc: fallbackDef?.desktop.src,
    licenseStatus: def.licenseStatus,
  };
}

