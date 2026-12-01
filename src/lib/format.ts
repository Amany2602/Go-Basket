import { BUSINESS_CONFIG } from "@/config/business";

/**
 * Formats an NPR amount consistently, e.g. "NPR 850" or "NPR 1,250".
 */
export function formatNPR(amount: number): string {
  const safe = Number.isFinite(amount) ? Math.max(0, Math.round(amount)) : 0;
  return `${BUSINESS_CONFIG.currencySymbol} ${safe.toLocaleString("en-US")}`;
}

/**
 * Computes delivery fee from subtotal using central business rules.
 */
export function calculateDeliveryFee(subtotal: number): number {
  if (subtotal <= 0) return 0;
  const { baseFee, freeDeliveryThreshold } = BUSINESS_CONFIG.delivery;
  if (freeDeliveryThreshold !== null && subtotal >= freeDeliveryThreshold) {
    return 0;
  }
  return baseFee;
}

/**
 * Returns remaining NPR needed to unlock free delivery, or 0 if already unlocked / disabled.
 */
export function remainingForFreeDelivery(subtotal: number): number {
  const { freeDeliveryThreshold } = BUSINESS_CONFIG.delivery;
  if (freeDeliveryThreshold === null || subtotal <= 0) return 0;
  return Math.max(0, freeDeliveryThreshold - subtotal);
}
