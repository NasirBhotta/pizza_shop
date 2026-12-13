import {
  SAFE_MAPS_URL_RE,
  SAFE_ORDER_URL_RE,
  type BuildMode,
  type LocationInfo,
  type OrderingAdapterConfig,
} from '@contracts';

export interface ResolvedOrderingAction {
  readonly id: string;
  readonly type: OrderingAdapterConfig['type'];
  readonly label: string;
  readonly href: string | null;
  readonly disabled: boolean;
  readonly external: boolean;
  readonly helperReason?: string;
}

/**
 * Resolves a brand ordering channel safely.
 * In demo mode or for unverified channels, disables live external order submission
 * so testers and preview visitors never send accidental real orders.
 */
export function resolveOrderingAction(
  channel: OrderingAdapterConfig,
  buildMode: BuildMode,
  itemContext?: string,
): ResolvedOrderingAction {
  const isVerifiedLive = buildMode === 'production' && channel.verificationStatus === 'verified';
  const safeUrl = SAFE_ORDER_URL_RE.test(channel.destination);

  if (!safeUrl) {
    return {
      id: channel.id,
      type: channel.type,
      label: channel.label,
      href: null,
      disabled: true,
      external: false,
      helperReason: 'Blocked invalid destination URL scheme',
    };
  }

  if (!isVerifiedLive) {
    return {
      id: channel.id,
      type: channel.type,
      label: channel.label,
      href: null,
      disabled: true,
      external: false,
      helperReason: 'Demo mode — live ordering disabled pending verified brand number',
    };
  }

  let href = channel.destination;
  if (channel.type === 'whatsapp') {
    const baseText = channel.prefillTemplate ?? 'Hello, I would like to place an order.';
    const message = itemContext ? `${baseText} Item: ${itemContext}` : baseText;
    const sep = href.includes('?') ? '&' : '?';
    href = `${href}${sep}text=${encodeURIComponent(message)}`;
  }

  return {
    id: channel.id,
    type: channel.type,
    label: channel.label,
    href,
    disabled: false,
    external: channel.type !== 'phone',
  };
}

export function resolveMapsLink(location: LocationInfo, buildMode: BuildMode): string | null {
  if (buildMode !== 'production' || location.verificationStatus !== 'verified') return null;
  if (!location.mapsUrl || !SAFE_MAPS_URL_RE.test(location.mapsUrl)) return null;
  return location.mapsUrl;
}

