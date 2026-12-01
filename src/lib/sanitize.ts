/**
 * Input sanitization, HTML escaping, and order ID helpers.
 */

const CONTROL_CHARS_RE = /[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g;

/**
 * Strips angle brackets, control chars, and normalizes spacing for plain-text payloads.
 */
export function sanitizeText(value: unknown, maxLength = 300): string {
  if (typeof value !== "string") return "";
  return value
    .replace(CONTROL_CHARS_RE, "")
    .replace(/[<>]/g, "")
    .replace(/\s+/g, " ")
    .trim()
    .slice(0, maxLength);
}

/**
 * Sanitizes multi-line delivery notes while preserving readable line breaks.
 */
export function sanitizeNotes(value: unknown, maxLength = 400): string {
  if (typeof value !== "string") return "";
  return value
    .replace(CONTROL_CHARS_RE, "")
    .replace(/[<>]/g, "")
    .trim()
    .slice(0, maxLength);
}

/**
 * Strict HTML entity escaping for safe interpolation into HTML emails.
 */
export function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

/**
 * Validates http/https URLs (rejects javascript:, data:, vbscript:, etc.).
 * If the customer enters plain text (e.g. a landmark note instead of a link),
 * returns sanitized plain text safely.
 */
export function sanitizeLocationInput(value: unknown): string {
  const cleaned = sanitizeText(value, 500);
  if (!cleaned) return "";

  if (/^(javascript|data|vbscript):/i.test(cleaned)) {
    return "";
  }

  if (/^https?:\/\//i.test(cleaned)) {
    try {
      const parsed = new URL(cleaned);
      if (parsed.protocol === "https:" || parsed.protocol === "http:") {
        return parsed.toString();
      }
      return "";
    } catch {
      return "";
    }
  }

  return cleaned;
}

export function isValidHttpUrl(value: string): boolean {
  if (!/^https?:\/\//i.test(value)) return false;
  try {
    const parsed = new URL(value);
    return parsed.protocol === "https:" || parsed.protocol === "http:";
  } catch {
    return false;
  }
}

export function formatGoogleMapsCoordsUrl(lat: number, lng: number): string {
  const safeLat = Number(lat.toFixed(6));
  const safeLng = Number(lng.toFixed(6));
  return `https://www.google.com/maps?q=${safeLat},${safeLng}`;
}

export function generateOrderId(date = new Date()): string {
  const yy = String(date.getFullYear()).slice(-2);
  const mm = String(date.getMonth() + 1).padStart(2, "0");
  const dd = String(date.getDate()).padStart(2, "0");
  const rand = Math.floor(1000 + Math.random() * 9000);
  return `GB-${yy}${mm}${dd}-${rand}`;
}

export function formatOrderTimestamp(date = new Date()): string {
  try {
    return new Intl.DateTimeFormat("en-US", {
      dateStyle: "medium",
      timeStyle: "short",
    }).format(date);
  } catch {
    return date.toISOString();
  }
}
