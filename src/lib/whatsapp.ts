import { BUSINESS_CONFIG } from "@/config/business";
import { calculateDeliveryFee, formatNPR } from "@/lib/format";
import {
  formatOrderTimestamp,
  generateOrderId,
  sanitizeLocationInput,
  sanitizeNotes,
  sanitizeText,
} from "@/lib/sanitize";
import type { BasketItem, CheckoutFormData } from "@/types";

export interface OrderMessageOptions {
  orderId?: string;
  timestampLabel?: string;
  originUrl?: string;
}

function normalizeOrigin(originUrl?: string): string {
  const raw =
    originUrl?.trim() ||
    (typeof window !== "undefined" ? window.location.origin : "") ||
    process.env.NEXT_PUBLIC_SITE_URL ||
    "";
  return raw.replace(/\/+$/, "");
}

export function resolveAssetUrl(pathOrUrl: string, originUrl?: string): string {
  if (/^https?:\/\//i.test(pathOrUrl)) return pathOrUrl;
  const cleanPath = pathOrUrl.startsWith("/") ? pathOrUrl : `/${pathOrUrl}`;
  const origin = normalizeOrigin(originUrl);
  return origin ? `${origin}${cleanPath}` : cleanPath;
}

export function buildOrderWhatsAppMessage(
  items: readonly BasketItem[],
  customer: CheckoutFormData,
  subtotal: number,
  options: OrderMessageOptions = {}
): string {
  const deliveryFee = calculateDeliveryFee(subtotal);
  const total = subtotal + deliveryFee;
  const orderId = options.orderId ?? generateOrderId();
  const timestampLabel = options.timestampLabel ?? formatOrderTimestamp();

  const fullName = sanitizeText(customer.fullName, 100);
  const phone = sanitizeText(customer.phone, 24);
  const area = sanitizeText(customer.area, 120);
  const address = sanitizeText(customer.address, 220);
  const landmark = sanitizeText(customer.landmark, 200);
  const instructions = sanitizeNotes(customer.instructions, 400);
  const locationLink = sanitizeLocationInput(customer.locationLink);

  const lines: string[] = [
    `*${BUSINESS_CONFIG.brandName} — New Order #${orderId}*`,
    `Date & Time: ${timestampLabel}`,
    "",
    "*CUSTOMER DETAILS*",
    `Name: ${fullName}`,
    `Phone: ${phone}`,
    `Area: ${area}`,
    `Delivery Address: ${address}`,
    `Landmark: ${landmark}`,
  ];

  if (customer.adultAgeConfirmed && items.some((item) => item.category === "liquor" || item.restrictedCategory)) {
    lines.push(`Adult beverage age confirmation: Customer confirms they meet the ${BUSINESS_CONFIG.compliance.liquorMinimumAge}+ age requirement.`);
  }

  if (locationLink) {
    lines.push(`Live Location / Pin: ${locationLink}`);
  }
  if (instructions) {
    lines.push(`Delivery Notes: ${instructions}`);
  }

  lines.push("", "*ORDER ITEMS*");

  items.forEach((item, index) => {
    const itemName = item.variantLabel
      ? `${item.name} (${item.variantLabel})`
      : `${item.name} (${item.unitLabel})`;
    const itemSubtotal = item.price * item.quantity;
    const productUrl = resolveAssetUrl(
      `/products/${encodeURIComponent(item.productId)}`,
      options.originUrl
    );
    const imageUrl = resolveAssetUrl(item.image, options.originUrl);

    lines.push(`${index + 1}. ${itemName}`);
    lines.push(
      `   Qty: ${item.quantity} × ${formatNPR(item.price)} = ${formatNPR(itemSubtotal)}`
    );
    lines.push(`   Product Link: ${productUrl}`);
    lines.push(`   Image Link: ${imageUrl}`);
    lines.push("");
  });

  lines.push("*ORDER SUMMARY*");
  lines.push(`Subtotal: ${formatNPR(subtotal)}`);
  lines.push(
    `Delivery Fee: ${
      deliveryFee === 0 ? "NPR 0 (Free Delivery)" : formatNPR(deliveryFee)
    }`
  );
  lines.push(`*GRAND TOTAL: ${formatNPR(total)}*`);
  lines.push("");
  lines.push("Please confirm my order. Thank you!");

  return lines.join("\n");
}

export function buildWhatsAppOrderUrl(message: string): string {
  const cleanDigits = BUSINESS_CONFIG.whatsappNumber.replace(/[^\d]/g, "");
  return `https://wa.me/${cleanDigits}?text=${encodeURIComponent(message)}`;
}

export function buildEmailOrderUrl(
  message: string,
  customerName?: string,
  orderId?: string
): string {
  const email = BUSINESS_CONFIG.supportEmail.trim();
  const safeName = sanitizeText(customerName ?? "", 80);
  const subject = orderId
    ? `New Go Basket Order #${orderId}${safeName ? ` from ${safeName}` : ""}`
    : safeName
      ? `Go Basket Order — ${safeName}`
      : `New Order — ${BUSINESS_CONFIG.brandName}`;
  return `mailto:${email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(message)}`;
}

export function buildProductInquiryUrl(
  productName: string,
  unitLabel: string
): string {
  const msg = `Hello ${BUSINESS_CONFIG.brandName}! I have a quick question about ${productName} (${unitLabel}).`;
  return buildWhatsAppOrderUrl(msg);
}

export function buildGeneralWhatsAppUrl(): string {
  const msg = `Hello ${BUSINESS_CONFIG.brandName}! I would like to inquire about ordering in ${BUSINESS_CONFIG.location.city}.`;
  return buildWhatsAppOrderUrl(msg);
}
