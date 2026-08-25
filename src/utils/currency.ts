export type SupportedCurrency = 'USD' | 'EUR' | 'GBP' | 'CAD' | 'AUD' | 'MYR' | 'JPY' | 'AED';

export const CURRENCY_RATES: Record<SupportedCurrency, { symbol: string; rateFromUsd: number; name: string }> = {
  USD: { symbol: '$', rateFromUsd: 1.0, name: 'US Dollar' },
  EUR: { symbol: '€', rateFromUsd: 0.92, name: 'Euro' },
  GBP: { symbol: '£', rateFromUsd: 0.79, name: 'British Pound' },
  CAD: { symbol: 'CAD $', rateFromUsd: 1.37, name: 'Canadian Dollar' },
  AUD: { symbol: 'AUD $', rateFromUsd: 1.54, name: 'Australian Dollar' },
  MYR: { symbol: 'RM', rateFromUsd: 4.45, name: 'Malaysian Ringgit' },
  JPY: { symbol: '¥', rateFromUsd: 153.0, name: 'Japanese Yen' },
  AED: { symbol: 'AED', rateFromUsd: 3.67, name: 'UAE Dirham' },
};

export function formatTuition(amountUsd: number, currency: SupportedCurrency = 'USD'): string {
  if (amountUsd === 0) return 'Free / €0';
  const currencyInfo = CURRENCY_RATES[currency] || CURRENCY_RATES.USD;
  const converted = Math.round(amountUsd * currencyInfo.rateFromUsd);
  return `${currencyInfo.symbol}${converted.toLocaleString()}`;
}

export function formatTuitionRange(minUsd: number, maxUsd: number, currency: SupportedCurrency = 'USD'): string {
  if (minUsd === 0 && maxUsd === 0) return 'Free Tuition (100% Funded)';
  if (minUsd === 0) return `Free - ${formatTuition(maxUsd, currency)}/yr`;
  if (minUsd === maxUsd) return `${formatTuition(minUsd, currency)}/yr`;
  return `${formatTuition(minUsd, currency)} - ${formatTuition(maxUsd, currency)}/yr`;
}

export function calculateDaysLeft(deadlineStr: string): { days: number; label: string; isClosingSoon: boolean } {
  try {
    const deadline = new Date(deadlineStr);
    const now = new Date();
    const diffTime = deadline.getTime() - now.getTime();
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    
    if (isNaN(diffDays)) {
      return { days: 999, label: 'Rolling Admission', isClosingSoon: false };
    }
    if (diffDays < 0) {
      return { days: diffDays, label: 'Deadline Passed (Next Cycle Open)', isClosingSoon: false };
    }
    if (diffDays === 0) {
      return { days: 0, label: 'Deadline Today!', isClosingSoon: true };
    }
    if (diffDays <= 30) {
      return { days: diffDays, label: `${diffDays} days left`, isClosingSoon: true };
    }
    return { days: diffDays, label: `${diffDays} days left`, isClosingSoon: false };
  } catch {
    return { days: 999, label: 'Open Admission', isClosingSoon: false };
  }
}
