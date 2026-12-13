import type { BrandConfig, MoneyAmount, OpeningHoursEntry } from '@contracts';

export function formatMoney(
  money: MoneyAmount,
  currency: BrandConfig['currency'],
  locale: string,
): string {
  if (money.amountMinor === null) {
    return money.displayPlaceholder ?? `${currency.code} [TBD]`;
  }
  const major = money.amountMinor / Math.pow(10, currency.minorUnitDecimals);
  try {
    return new Intl.NumberFormat(locale, {
      style: 'currency',
      currency: money.currencyCode,
      minimumFractionDigits: currency.minorUnitDecimals,
      maximumFractionDigits: currency.minorUnitDecimals,
    }).format(major);
  } catch {
    return `${currency.symbol} ${major.toFixed(currency.minorUnitDecimals)}`;
  }
}

export function formatOpeningHours(entry: OpeningHoursEntry): string {
  const days =
    entry.days.length === 7
      ? 'Daily'
      : entry.days.length > 2
        ? `${entry.days[0]} – ${entry.days[entry.days.length - 1]}`
        : entry.days.join(', ');
  const base = `${days}: ${entry.opens} – ${entry.closes}`;
  return entry.note ? `${base} (${entry.note})` : base;
}

