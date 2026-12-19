import { FREE_SHIPPING } from './siteConfig';
import { formatMoney } from './money';

export type FreeShippingStatus =
  | { free: true }
  | { free: false; remaining: string | null };

/**
 * Mirrors Shopify's shipping rule for the cart nudges: free from
 * FREE_SHIPPING.thresholdUsd. The threshold is in USD and Shopify converts it
 * at checkout, so for other currencies the exact local figure isn't known
 * here and only bundles (priced above it in every market) are called free.
 */
export function freeShippingStatus(subtotal: string, currency: string, hasBundle: boolean): FreeShippingStatus {
  if (hasBundle) return { free: true };
  if (currency !== 'USD') return { free: false, remaining: null };
  const remaining = FREE_SHIPPING.thresholdUsd - Number.parseFloat(subtotal || '0');
  return remaining <= 0 ? { free: true } : { free: false, remaining: formatMoney(remaining, 'USD') };
}
