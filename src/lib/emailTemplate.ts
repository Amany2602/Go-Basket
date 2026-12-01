import { BUSINESS_CONFIG } from "@/config/business";
import { calculateDeliveryFee, formatNPR } from "@/lib/format";
import {
  escapeHtml,
  isValidHttpUrl,
  sanitizeLocationInput,
  sanitizeNotes,
  sanitizeText,
} from "@/lib/sanitize";
import { resolveAssetUrl } from "@/lib/whatsapp";
import type { BasketItem, CheckoutFormData } from "@/types";

export interface OrderEmailPayload {
  orderId: string;
  timestampLabel: string;
  originUrl?: string;
  customer: CheckoutFormData;
  items: readonly BasketItem[];
  subtotal: number;
}

export function buildVendorEmailSubject(orderId: string, customerName: string): string {
  const safeOrderId = sanitizeText(orderId, 40);
  const safeName = sanitizeText(customerName, 80);
  return `New Go Basket Order #${safeOrderId} from ${safeName}`;
}

export function buildVendorOrderEmailHtml(payload: OrderEmailPayload): string {
  const { orderId, timestampLabel, originUrl, customer, items, subtotal } = payload;
  const deliveryFee = calculateDeliveryFee(subtotal);
  const total = subtotal + deliveryFee;

  const safeName = escapeHtml(sanitizeText(customer.fullName, 100));
  const safePhone = escapeHtml(sanitizeText(customer.phone, 24));
  const safeArea = escapeHtml(sanitizeText(customer.area, 120));
  const safeAddress = escapeHtml(sanitizeText(customer.address, 220));
  const safeLandmark = escapeHtml(sanitizeText(customer.landmark, 200));
  const safeNotes = escapeHtml(sanitizeNotes(customer.instructions, 400));
  const cleanLocation = sanitizeLocationInput(customer.locationLink);
  const locationIsLink = isValidHttpUrl(cleanLocation);
  const safeLocation = escapeHtml(cleanLocation);
  const safeOrderId = escapeHtml(sanitizeText(orderId, 40));
  const safeTime = escapeHtml(sanitizeText(timestampLabel, 80));

  const itemRows = items
    .map((item) => {
      const label = item.variantLabel
        ? `${item.name} (${item.variantLabel})`
        : `${item.name} (${item.unitLabel})`;
      const safeLabel = escapeHtml(sanitizeText(label, 140));
      const productUrl = escapeHtml(
        resolveAssetUrl(`/products/${encodeURIComponent(item.productId)}`, originUrl)
      );
      const imageUrl = escapeHtml(resolveAssetUrl(item.image, originUrl));
      const lineTotal = item.price * item.quantity;

      return `
        <tr>
          <td style="padding:12px;border-bottom:1px solid #e6ece9;vertical-align:middle;">
            <table cellpadding="0" cellspacing="0" border="0">
              <tr>
                <td style="padding-right:12px;vertical-align:middle;">
                  <img src="${imageUrl}" alt="${safeLabel}" width="52" height="52" style="display:block;width:52px;height:52px;object-fit:cover;border-radius:8px;border:1px solid #e6ece9;" />
                </td>
                <td style="vertical-align:middle;">
                  <a href="${productUrl}" style="color:#064e42;font-weight:700;text-decoration:none;font-size:14px;">${safeLabel}</a>
                </td>
              </tr>
            </table>
          </td>
          <td style="padding:12px;border-bottom:1px solid #e6ece9;text-align:center;font-size:14px;color:#151515;">${item.quantity}</td>
          <td style="padding:12px;border-bottom:1px solid #e6ece9;text-align:right;font-size:14px;color:#151515;">${escapeHtml(formatNPR(item.price))}</td>
          <td style="padding:12px;border-bottom:1px solid #e6ece9;text-align:right;font-size:14px;font-weight:700;color:#064e42;">${escapeHtml(formatNPR(lineTotal))}</td>
        </tr>`;
    })
    .join("");

  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8" />
  <title>New ${escapeHtml(BUSINESS_CONFIG.brandName)} Order #${safeOrderId}</title>
</head>
<body style="margin:0;padding:24px;background-color:#f7f8f7;font-family:Arial,Helvetica,sans-serif;color:#151515;">
  <table width="100%" cellpadding="0" cellspacing="0" border="0" style="max-width:680px;margin:0 auto;background-color:#ffffff;border:1px solid #e6ece9;border-radius:16px;overflow:hidden;">
    <tr>
      <td style="background-color:#087a58;padding:24px 28px;color:#ffffff;">
        <p style="margin:0 0 6px;font-size:12px;font-weight:700;letter-spacing:0.08em;text-transform:uppercase;color:#a6f45b;">
          ${escapeHtml(BUSINESS_CONFIG.brandName)} • ${escapeHtml(BUSINESS_CONFIG.location.city)}
        </p>
        <h1 style="margin:0;font-size:22px;font-weight:800;">
          New Order #${safeOrderId}
        </h1>
        <p style="margin:6px 0 0;font-size:13px;color:#eaf7f1;">
          Placed on ${safeTime}
        </p>
      </td>
    </tr>
    <tr>
      <td style="padding:24px 28px;">
        <p style="margin:0 0 20px;font-size:15px;line-height:1.5;">
          Hey, you received a new order from <strong>${safeName}</strong>.
        </p>

        <h2 style="margin:0 0 10px;font-size:14px;text-transform:uppercase;letter-spacing:0.05em;color:#064e42;">
          Customer Profile
        </h2>
        <table width="100%" cellpadding="0" cellspacing="0" border="0" style="margin-bottom:24px;border:1px solid #e6ece9;border-radius:10px;border-collapse:collapse;">
          <tr>
            <td style="padding:10px 14px;border-bottom:1px solid #e6ece9;width:160px;font-size:13px;color:#5e6461;font-weight:700;">Customer Name</td>
            <td style="padding:10px 14px;border-bottom:1px solid #e6ece9;font-size:14px;color:#151515;">${safeName}</td>
          </tr>
          <tr>
            <td style="padding:10px 14px;border-bottom:1px solid #e6ece9;font-size:13px;color:#5e6461;font-weight:700;">Phone Number</td>
            <td style="padding:10px 14px;border-bottom:1px solid #e6ece9;font-size:14px;color:#151515;">${safePhone}</td>
          </tr>
          <tr>
            <td style="padding:10px 14px;border-bottom:1px solid #e6ece9;font-size:13px;color:#5e6461;font-weight:700;">Area / Street</td>
            <td style="padding:10px 14px;border-bottom:1px solid #e6ece9;font-size:14px;color:#151515;">${safeArea} — ${safeAddress}</td>
          </tr>
          <tr>
            <td style="padding:10px 14px;border-bottom:1px solid #e6ece9;font-size:13px;color:#5e6461;font-weight:700;">Landmark</td>
            <td style="padding:10px 14px;border-bottom:1px solid #e6ece9;font-size:14px;color:#151515;">${safeLandmark}</td>
          </tr>
          <tr>
            <td style="padding:10px 14px;border-bottom:1px solid #e6ece9;font-size:13px;color:#5e6461;font-weight:700;">Live Location</td>
            <td style="padding:10px 14px;border-bottom:1px solid #e6ece9;font-size:14px;">
              ${
                cleanLocation
                  ? locationIsLink
                    ? `<a href="${safeLocation}" style="color:#087a58;font-weight:700;">Open Google Maps Pin</a><br /><span style="font-size:12px;color:#5e6461;">${safeLocation}</span>`
                    : `<span style="color:#151515;">${safeLocation}</span>`
                  : `<span style="color:#777777;">Not provided</span>`
              }
            </td>
          </tr>
          ${
            safeNotes
              ? `<tr>
                  <td style="padding:10px 14px;font-size:13px;color:#5e6461;font-weight:700;">Delivery Notes</td>
                  <td style="padding:10px 14px;font-size:14px;color:#151515;">${safeNotes}</td>
                </tr>`
              : ""
          }
        </table>

        <h2 style="margin:0 0 10px;font-size:14px;text-transform:uppercase;letter-spacing:0.05em;color:#064e42;">
          Itemized Order
        </h2>
        <table width="100%" cellpadding="0" cellspacing="0" border="0" style="border:1px solid #e6ece9;border-collapse:collapse;">
          <thead>
            <tr style="background-color:#eaf7f1;">
              <th align="left" style="padding:10px 12px;font-size:12px;text-transform:uppercase;color:#064e42;">Product</th>
              <th align="center" style="padding:10px 12px;font-size:12px;text-transform:uppercase;color:#064e42;">Qty</th>
              <th align="right" style="padding:10px 12px;font-size:12px;text-transform:uppercase;color:#064e42;">Unit Price</th>
              <th align="right" style="padding:10px 12px;font-size:12px;text-transform:uppercase;color:#064e42;">Total</th>
            </tr>
          </thead>
          <tbody>
            ${itemRows}
          </tbody>
        </table>

        <table width="100%" cellpadding="0" cellspacing="0" border="0" style="margin-top:16px;">
          <tr>
            <td align="right" style="padding:4px 0;font-size:14px;color:#5e6461;">Subtotal:</td>
            <td align="right" style="padding:4px 0;width:140px;font-size:14px;font-weight:600;color:#151515;">${escapeHtml(formatNPR(subtotal))}</td>
          </tr>
          <tr>
            <td align="right" style="padding:4px 0;font-size:14px;color:#5e6461;">Delivery Fee:</td>
            <td align="right" style="padding:4px 0;width:140px;font-size:14px;font-weight:600;color:#087a58;">${
              deliveryFee === 0 ? "Free" : escapeHtml(formatNPR(deliveryFee))
            }</td>
          </tr>
          <tr>
            <td align="right" style="padding:10px 0 0;border-top:2px solid #e6ece9;font-size:16px;font-weight:800;color:#064e42;">Grand Total:</td>
            <td align="right" style="padding:10px 0 0;border-top:2px solid #e6ece9;width:140px;font-size:16px;font-weight:800;color:#064e42;">${escapeHtml(formatNPR(total))}</td>
          </tr>
        </table>
      </td>
    </tr>
  </table>
</body>
</html>`;
}
