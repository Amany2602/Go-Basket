"use client";

import { useMemo, useRef, useState } from "react";
import Link from "next/link";
import {
  AlertCircle,
  ArrowLeft,
  Check,
  CheckCircle2,
  Copy,
  Crosshair,
  ExternalLink,
  Loader2,
  Mail,
  MapPin,
  MessageCircle,
  Minus,
  Plus,
  ShoppingBasket,
  Trash2,
} from "lucide-react";
import { BUSINESS_CONFIG } from "@/config/business";
import { useBasket } from "@/context/BasketContext";
import { getCopy } from "@/data/i18n";
import { formatNPR } from "@/lib/format";
import {
  formatGoogleMapsCoordsUrl,
  formatOrderTimestamp,
  generateOrderId,
  isValidHttpUrl,
  sanitizeLocationInput,
  sanitizeNotes,
  sanitizeText,
} from "@/lib/sanitize";
import {
  buildEmailOrderUrl,
  buildOrderWhatsAppMessage,
  buildWhatsAppOrderUrl,
} from "@/lib/whatsapp";
import { ProductImage } from "@/components/products/ProductImage";
import type { CheckoutFormData } from "@/types";

type FieldKey = keyof CheckoutFormData;

const INITIAL_FORM: CheckoutFormData = {
  fullName: "",
  phone: "",
  area: BUSINESS_CONFIG.delivery.zones[0]?.name ?? "",
  address: "",
  landmark: "",
  instructions: "",
  locationLink: "",
  adultAgeConfirmed: false,
};

const SUBMIT_DEBOUNCE_MS = 3000;

function validateField(key: FieldKey, value: string): string {
  const v = value.trim();
  if (key === "fullName") {
    if (!v) return "Please enter your full name.";
    if (v.length < 2) return "Name should be at least 2 characters.";
  }
  if (key === "phone") {
    if (!v) return "Please enter your mobile number.";
    const digits = v.replace(/[^\d]/g, "");
    const localDigits = digits.startsWith("977") ? digits.slice(3) : digits;
    if (!/^9[678]\d{8}$/.test(localDigits)) {
      return "Enter a valid 10-digit Nepalese mobile number (e.g., 98XXXXXXXX).";
    }
  }
  if (key === "area") {
    if (!v) return "Please select your neighborhood or area in Janakpur.";
  }
  if (key === "address") {
    if (!v) return "Please enter your street, tole, or house address.";
    if (v.length < 4) return "Please enter a clearer delivery address.";
  }
  if (key === "landmark") {
    if (!v) return "Please enter a nearby landmark (temple, chowk, school, or shop).";
  }
  if (key === "locationLink" && v) {
    if (/^(javascript|data|vbscript):/i.test(v)) {
      return "Please enter a valid Google Maps URL or plain landmark note.";
    }
  }
  return "";
}

export function CheckoutView() {
  const {
    items,
    hydrated,
    subtotal,
    deliveryFee,
    total,
    updateQuantity,
    removeItem,
    clearBasket,
    announceStatus,
  } = useBasket();

  const copy = getCopy("en");
  const [form, setForm] = useState<CheckoutFormData>(INITIAL_FORM);
  const [honeypot, setHoneypot] = useState("");
  const [touched, setTouched] = useState<Partial<Record<FieldKey, boolean>>>({});
  const [errors, setErrors] = useState<Partial<Record<FieldKey, string>>>({});
  const [adultAgeError, setAdultAgeError] = useState(false);

  const [geoStatus, setGeoStatus] = useState<
    "idle" | "locating" | "captured" | "denied" | "unsupported"
  >("idle");
  const [geoMessage, setGeoMessage] = useState("");

  const [isSubmitting, setIsSubmitting] = useState(false);
  const lastSubmitAtRef = useRef(0);

  const [preparedOrder, setPreparedOrder] = useState<{
    orderId: string;
    message: string;
    url: string;
    emailUrl: string;
    emailNotice: "pending" | "sent" | "fallback";
  } | null>(null);
  const [copiedMessage, setCopiedMessage] = useState(false);

  const nameRef = useRef<HTMLInputElement>(null);
  const phoneRef = useRef<HTMLInputElement>(null);
  const areaRef = useRef<HTMLSelectElement>(null);
  const addressRef = useRef<HTMLInputElement>(null);
  const landmarkRef = useRef<HTMLInputElement>(null);
  const locationRef = useRef<HTMLInputElement>(null);
  const adultAgeRef = useRef<HTMLInputElement>(null);

  const eligibleItems = useMemo(
    () =>
      items.filter(
        (item) =>
          BUSINESS_CONFIG.compliance.liquorSalesApproved ||
          (item.category !== "liquor" && !item.restrictedCategory)
      ),
    [items]
  );
  const hasAdultItems = eligibleItems.some(
    (item) => item.category === "liquor" || item.restrictedCategory
  );

  const liveMessagePreview = useMemo(() => {
    if (eligibleItems.length === 0) return "";
    return buildOrderWhatsAppMessage(eligibleItems, form, subtotal, {
      orderId: preparedOrder?.orderId ?? "PREVIEW",
    });
  }, [eligibleItems, form, subtotal, preparedOrder?.orderId]);

  const handleChange = (key: FieldKey, value: string) => {
    setForm((prev) => ({ ...prev, [key]: value }));
    if (key === "locationLink" && geoStatus === "captured") {
      setGeoStatus("idle");
      setGeoMessage("");
    }
    if (touched[key] || errors[key]) {
      const nextErr = validateField(key, value);
      setErrors((prev) => ({ ...prev, [key]: nextErr || undefined }));
    }
  };

  const handleBlur = (key: FieldKey) => {
    setTouched((prev) => ({ ...prev, [key]: true }));
    const err = validateField(key, String(form[key] ?? ""));
    setErrors((prev) => ({ ...prev, [key]: err || undefined }));
  };

  const handleCaptureLocation = () => {
    if (typeof navigator === "undefined" || !navigator.geolocation) {
      setGeoStatus("unsupported");
      setGeoMessage(
        "Geolocation is not supported in this browser. You can paste a Google Maps link or use the landmark field."
      );
      locationRef.current?.focus();
      return;
    }

    setGeoStatus("locating");
    setGeoMessage("Requesting your current GPS location...");

    navigator.geolocation.getCurrentPosition(
      (position) => {
        const { latitude, longitude } = position.coords;
        const mapsUrl = formatGoogleMapsCoordsUrl(latitude, longitude);
        setForm((prev) => ({ ...prev, locationLink: mapsUrl }));
        setGeoStatus("captured");
        setGeoMessage("GPS coordinates captured and ready for delivery.");
        announceStatus("Current location captured", "success");
      },
      (err) => {
        setGeoStatus("denied");
        const reason =
          err.code === err.PERMISSION_DENIED
            ? "Location permission was denied. Please paste a Google Maps link below or rely on your Janakpur landmark."
            : "Could not detect GPS coordinates right now. You can paste a Google Maps link manually.";
        setGeoMessage(reason);
        announceStatus("Location could not be captured", "warning");
      },
      {
        enableHighAccuracy: true,
        timeout: 10000,
        maximumAge: 60000,
      }
    );
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (eligibleItems.length === 0) return;

    if (hasAdultItems && !form.adultAgeConfirmed) {
      setAdultAgeError(true);
      adultAgeRef.current?.focus();
      announceStatus(`Please confirm you are at least ${BUSINESS_CONFIG.compliance.liquorMinimumAge} to order adult beverages.`, "warning");
      return;
    }

    // Honeypot & duplicate submission debounce guard
    if (honeypot.trim().length > 0) return;
    const now = Date.now();
    if (isSubmitting || now - lastSubmitAtRef.current < SUBMIT_DEBOUNCE_MS) {
      return;
    }

    const requiredKeys: FieldKey[] = [
      "fullName",
      "phone",
      "area",
      "address",
      "landmark",
    ];
    const nextErrors: Partial<Record<FieldKey, string>> = {};
    const nextTouched: Partial<Record<FieldKey, boolean>> = { ...touched };

    for (const k of requiredKeys) {
      nextTouched[k] = true;
      const err = validateField(k, String(form[k] ?? ""));
      if (err) nextErrors[k] = err;
    }

    const locErr = validateField("locationLink", form.locationLink);
    if (locErr) nextErrors.locationLink = locErr;

    setTouched(nextTouched);
    setErrors(nextErrors);

    const firstInvalidKey = [...requiredKeys, "locationLink" as FieldKey].find(
      (k) => Boolean(nextErrors[k])
    );
    if (firstInvalidKey) {
      const refMap: Record<
        string,
        React.RefObject<HTMLInputElement | HTMLSelectElement | null>
      > = {
        fullName: nameRef,
        phone: phoneRef,
        area: areaRef,
        address: addressRef,
        landmark: landmarkRef,
        locationLink: locationRef,
      };
      refMap[firstInvalidKey]?.current?.focus();
      announceStatus("Please check the highlighted delivery fields.", "warning");
      return;
    }

    lastSubmitAtRef.current = now;
    setIsSubmitting(true);
    setTimeout(() => setIsSubmitting(false), SUBMIT_DEBOUNCE_MS);

    const sanitizedCustomer: CheckoutFormData = {
      fullName: sanitizeText(form.fullName, 100),
      phone: sanitizeText(form.phone, 24),
      area: sanitizeText(form.area, 120),
      address: sanitizeText(form.address, 220),
      landmark: sanitizeText(form.landmark, 200),
      instructions: sanitizeNotes(form.instructions, 400),
      locationLink: sanitizeLocationInput(form.locationLink),
      adultAgeConfirmed: hasAdultItems && form.adultAgeConfirmed === true,
    };

    const orderId = generateOrderId();
    const timestampLabel = formatOrderTimestamp();
    const originUrl =
      typeof window !== "undefined" ? window.location.origin : "";

    const message = buildOrderWhatsAppMessage(
      eligibleItems,
      sanitizedCustomer,
      subtotal,
      {
        orderId,
        timestampLabel,
        originUrl,
      }
    );
    const url = buildWhatsAppOrderUrl(message);
    const emailUrl = BUSINESS_CONFIG.supportEmail.trim()
      ? buildEmailOrderUrl(message, sanitizedCustomer.fullName, orderId)
      : "";

    setPreparedOrder({
      orderId,
      message,
      url,
      emailUrl,
      emailNotice: "pending",
    });
    announceStatus(copy.checkout.whatsappGuidanceTitle, "info");
    // Treat handoff to WhatsApp as the order placement point and start a fresh basket.
    clearBasket(false);

    // 1. Trigger automated serverless vendor email simultaneously (never blocks WhatsApp)
    fetch("/api/orders/notify", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      keepalive: true,
      body: JSON.stringify({
        orderId,
        timestampLabel,
        originUrl,
        honeypot,
        customer: sanitizedCustomer,
        items: eligibleItems,
      }),
    })
      .then(async (res) => {
        const data = (await res.json().catch(() => ({}))) as { sent?: boolean };
        setPreparedOrder((prev) =>
          prev && prev.orderId === orderId
            ? { ...prev, emailNotice: data.sent ? "sent" : "fallback" }
            : prev
        );
      })
      .catch((err) => {
        console.warn("[Go Basket] Vendor email request failed:", err);
        setPreparedOrder((prev) =>
          prev && prev.orderId === orderId
            ? { ...prev, emailNotice: "fallback" }
            : prev
        );
      });

    // 2. Open WhatsApp synchronously in user gesture so popup blockers allow it
    window.open(url, "_blank", "noopener,noreferrer");
  };

  const handleCopyMessage = async () => {
    const textToCopy = preparedOrder?.message ?? liveMessagePreview;
    if (!textToCopy) return;
    try {
      await navigator.clipboard.writeText(textToCopy);
      setCopiedMessage(true);
      announceStatus("Order message copied to clipboard", "success");
      setTimeout(() => setCopiedMessage(false), 2500);
    } catch {
      announceStatus("Unable to copy automatically — please use Open WhatsApp.", "warning");
    }
  };

  if (!hydrated) {
    return (
      <div className="mx-auto max-w-6xl px-4 py-12 text-sm text-[#5E6461] sm:px-6">
        Loading your basket...
      </div>
    );
  }

  if (eligibleItems.length === 0 && !preparedOrder) {
    return (
      <div className="mx-auto max-w-2xl px-4 py-14 text-center sm:px-6">
        <div className="rounded-3xl border border-[#E6ECE9] bg-[#FFF0F2] px-6 py-12 shadow-xs">
          <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-[#FF3F5D] text-white">
            <ShoppingBasket className="h-8 w-8" aria-hidden="true" />
          </div>
          <h1 className="mb-2 text-2xl font-extrabold text-[#151515]">
            {copy.basket.emptyTitle}
          </h1>
          <p className="mx-auto mb-6 max-w-md text-sm text-[#5E6461]">
            Add groceries, fast food, bakery items, or household essentials to your basket before checking out.
          </p>
          <Link
            href="/shop"
            className="inline-flex min-h-[48px] items-center gap-2 rounded-full bg-[#C92343] px-7 text-sm font-bold text-white hover:bg-[#FF3F5D]"
          >
            <span>{copy.nav.continueShopping}</span>
          </Link>
        </div>
      </div>
    );
  }

  const locationIsUrl = isValidHttpUrl(form.locationLink.trim());

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 sm:py-10">
      <nav aria-label="Checkout progress" className="mb-8">
        <ol className="flex flex-wrap items-center gap-2 text-xs font-bold sm:gap-3 sm:text-sm">
          <li className="inline-flex items-center gap-2 rounded-full bg-[#FFF0F2] px-3.5 py-1.5 text-[#C92343]">
            <span className="flex h-5 w-5 items-center justify-center rounded-full bg-[#FF3F5D] text-[11px] text-white">
              1
            </span>
            <span>Shopping Basket</span>
          </li>
          <li aria-hidden="true" className="text-[#5E6461]">
            →
          </li>
          <li
            aria-current={!preparedOrder ? "step" : undefined}
            className="inline-flex items-center gap-2 rounded-full bg-[#C92343] px-3.5 py-1.5 text-white"
          >
            <span className="flex h-5 w-5 items-center justify-center rounded-full bg-[#FFE1E6] text-[11px] font-extrabold text-[#C92343]">
              2
            </span>
            <span>Delivery Details</span>
          </li>
          <li aria-hidden="true" className="text-[#5E6461]">
            →
          </li>
          <li
            aria-current={preparedOrder ? "step" : undefined}
            className={`inline-flex items-center gap-2 rounded-full px-3.5 py-1.5 ${
              preparedOrder
                ? "bg-[#FFE1E6] text-[#C92343]"
                : "border border-[#E6ECE9] bg-white text-[#5E6461]"
            }`}
          >
            <span
              className={`flex h-5 w-5 items-center justify-center rounded-full text-[11px] font-bold ${
                preparedOrder
                  ? "bg-[#C92343] text-white"
                  : "bg-[#E6ECE9] text-[#151515]"
              }`}
            >
              3
            </span>
            <span>WhatsApp Order</span>
          </li>
        </ol>
      </nav>

      <div className="mb-6">
        <Link
          href="/shop"
          className="mb-3 inline-flex items-center gap-1.5 text-xs font-bold text-[#FF3F5D] hover:underline"
        >
          <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Continue shopping</span>
        </Link>
        <h1 className="text-2xl font-extrabold tracking-tight text-[#151515] sm:text-3xl">
          {copy.checkout.title}
        </h1>
        <p className="mt-1.5 max-w-2xl text-sm text-[#5E6461] sm:text-base">
          {copy.checkout.subtitle}
        </p>
      </div>

      {preparedOrder && (
        <section
          aria-live="polite"
          className="mb-8 rounded-3xl border-2 border-[#FF3F5D] bg-[#FFF0F2] p-5 sm:p-6"
        >
          <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
            <div className="space-y-2">
              <div className="inline-flex items-center gap-2 text-sm font-extrabold text-[#C92343]">
                <CheckCircle2 className="h-5 w-5 text-[#FF3F5D]" aria-hidden="true" />
                <span>
                  Order #{preparedOrder.orderId} — {copy.checkout.whatsappGuidanceTitle}
                </span>
              </div>
              <p className="max-w-2xl text-sm leading-relaxed text-[#151515]">
                {copy.checkout.whatsappGuidanceBody}
              </p>
              <p className="text-xs font-medium text-[#C92343]">
                {preparedOrder.emailNotice === "sent"
                  ? `Email alert sent automatically to ${BUSINESS_CONFIG.supportEmail}.`
                  : preparedOrder.emailNotice === "pending"
                    ? "Sending store email notification..."
                    : "WhatsApp order is ready. You can also send a backup copy via Email below."}
              </p>
            </div>

            <div className="flex flex-wrap gap-2.5 shrink-0">
              <a
                href={preparedOrder.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[46px] items-center gap-2 rounded-full bg-[#C92343] px-6 text-sm font-bold text-white hover:bg-[#FF3F5D]"
              >
                <MessageCircle className="h-4 w-4 text-[#FFE1E6]" aria-hidden="true" />
                <span>Open WhatsApp Again</span>
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              </a>

              {preparedOrder.emailUrl && (
                <a
                  href={preparedOrder.emailUrl}
                  className="inline-flex min-h-[46px] items-center gap-2 rounded-full border border-[#FF3F5D]/30 bg-white px-5 text-xs font-bold text-[#C92343] hover:border-[#FF3F5D]"
                >
                  <Mail className="h-4 w-4 text-[#FF3F5D]" aria-hidden="true" />
                  <span>Send via Email</span>
                </a>
              )}

              <button
                type="button"
                onClick={handleCopyMessage}
                className="inline-flex min-h-[46px] items-center gap-2 rounded-full border border-[#FF3F5D]/30 bg-white px-4 text-xs font-bold text-[#C92343] hover:border-[#FF3F5D]"
              >
                {copiedMessage ? (
                  <>
                    <Check className="h-4 w-4 text-[#FF3F5D]" aria-hidden="true" />
                    <span>Copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-4 w-4" aria-hidden="true" />
                    <span>Copy Order Text</span>
                  </>
                )}
              </button>

              {eligibleItems.length > 0 && (
                <button
                  type="button"
                  onClick={() => clearBasket()}
                  className="inline-flex min-h-[46px] items-center rounded-full border border-[#E6ECE9] bg-white px-4 text-xs font-semibold text-[#5E6461] hover:text-[#151515]"
                >
                  I&apos;ve Sent It — Clear Basket
                </button>
              )}
            </div>
          </div>
        </section>
      )}

      <div className="grid gap-8 lg:grid-cols-12">
        <form
          onSubmit={handleSubmit}
          noValidate
          className="space-y-5 rounded-3xl border border-[#E6ECE9] bg-white p-5 sm:p-7 lg:col-span-7"
        >
          {/* Honeypot field for spam protection */}
          <div className="visually-hidden" aria-hidden="true">
            <label htmlFor="checkout-company-website">Company Website</label>
            <input
              id="checkout-company-website"
              name="companyWebsite"
              type="text"
              tabIndex={-1}
              autoComplete="off"
              value={honeypot}
              onChange={(e) => setHoneypot(e.target.value)}
            />
          </div>

          <h2 className="border-b border-[#E6ECE9] pb-3 text-lg font-extrabold text-[#151515]">
            Janakpur Delivery Details
          </h2>

          <div className="space-y-1.5">
            <label
              htmlFor="checkout-name"
              className="block text-sm font-bold text-[#151515]"
            >
              Customer Full Name <span className="text-[#C62828]" aria-hidden="true">*</span>
            </label>
            <input
              ref={nameRef}
              id="checkout-name"
              name="fullName"
              type="text"
              required
              maxLength={100}
              autoComplete="name"
              enterKeyHint="next"
              value={form.fullName}
              onChange={(e) => handleChange("fullName", e.target.value)}
              onBlur={() => handleBlur("fullName")}
              aria-invalid={errors.fullName ? "true" : "false"}
              aria-describedby={errors.fullName ? "err-name" : undefined}
              placeholder="e.g., Sita Jha or Ramesh Yadav"
              className={`min-h-[48px] w-full rounded-xl border px-3.5 text-base text-[#151515] placeholder:text-[#777777] ${
                errors.fullName
                  ? "border-[#C62828] bg-[#FFF5F5]"
                  : "border-[#D4DDD8] bg-white focus:border-[#FF3F5D]"
              }`}
            />
            {errors.fullName && (
              <p id="err-name" className="flex items-center gap-1.5 text-xs font-medium text-[#C62828]">
                <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                <span>{errors.fullName}</span>
              </p>
            )}
          </div>

          <div className="space-y-1.5">
            <label
              htmlFor="checkout-phone"
              className="block text-sm font-bold text-[#151515]"
            >
              Mobile Number (WhatsApp / Call){" "}
              <span className="text-[#C62828]" aria-hidden="true">*</span>
            </label>
            <p id="hint-phone" className="text-xs text-[#5E6461]">
              10-digit Nepal mobile number starting with 98 or 97.
            </p>
            <input
              ref={phoneRef}
              id="checkout-phone"
              name="phone"
              type="tel"
              inputMode="tel"
              required
              maxLength={20}
              autoComplete="tel"
              enterKeyHint="next"
              value={form.phone}
              onChange={(e) => handleChange("phone", e.target.value)}
              onBlur={() => handleBlur("phone")}
              aria-invalid={errors.phone ? "true" : "false"}
              aria-describedby={errors.phone ? "hint-phone err-phone" : "hint-phone"}
              placeholder="98XXXXXXXX"
              className={`min-h-[48px] w-full rounded-xl border px-3.5 text-base text-[#151515] placeholder:text-[#777777] ${
                errors.phone
                  ? "border-[#C62828] bg-[#FFF5F5]"
                  : "border-[#D4DDD8] bg-white focus:border-[#FF3F5D]"
              }`}
            />
            {errors.phone && (
              <p id="err-phone" className="flex items-center gap-1.5 text-xs font-medium text-[#C62828]">
                <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                <span>{errors.phone}</span>
              </p>
            )}
          </div>

          <div className="space-y-1.5">
            <label
              htmlFor="checkout-area"
              className="block text-sm font-bold text-[#151515]"
            >
              Area / Neighborhood in Janakpur{" "}
              <span className="text-[#C62828]" aria-hidden="true">*</span>
            </label>
            <select
              ref={areaRef}
              id="checkout-area"
              name="area"
              required
              value={form.area}
              onChange={(e) => handleChange("area", e.target.value)}
              onBlur={() => handleBlur("area")}
              aria-invalid={errors.area ? "true" : "false"}
              aria-describedby={errors.area ? "err-area" : undefined}
              className={`min-h-[48px] w-full rounded-xl border px-3.5 text-base text-[#151515] ${
                errors.area
                  ? "border-[#C62828] bg-[#FFF5F5]"
                  : "border-[#D4DDD8] bg-white focus:border-[#FF3F5D]"
              }`}
            >
              {BUSINESS_CONFIG.delivery.zones.map((zone) => (
                <option key={zone.id} value={zone.name}>
                  {zone.name}
                </option>
              ))}
            </select>
            {errors.area && (
              <p id="err-area" className="flex items-center gap-1.5 text-xs font-medium text-[#C62828]">
                <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                <span>{errors.area}</span>
              </p>
            )}
          </div>

          <div className="space-y-1.5">
            <label
              htmlFor="checkout-address"
              className="block text-sm font-bold text-[#151515]"
            >
              Delivery Street / Tole / House Address{" "}
              <span className="text-[#C62828]" aria-hidden="true">*</span>
            </label>
            <input
              ref={addressRef}
              id="checkout-address"
              name="address"
              type="text"
              required
              maxLength={220}
              autoComplete="street-address"
              enterKeyHint="next"
              value={form.address}
              onChange={(e) => handleChange("address", e.target.value)}
              onBlur={() => handleBlur("address")}
              aria-invalid={errors.address ? "true" : "false"}
              aria-describedby={errors.address ? "err-address" : undefined}
              placeholder="e.g., Ward 4, Vishwakarma Chowk, House #18"
              className={`min-h-[48px] w-full rounded-xl border px-3.5 text-base text-[#151515] placeholder:text-[#777777] ${
                errors.address
                  ? "border-[#C62828] bg-[#FFF5F5]"
                  : "border-[#D4DDD8] bg-white focus:border-[#FF3F5D]"
              }`}
            />
            {errors.address && (
              <p id="err-address" className="flex items-center gap-1.5 text-xs font-medium text-[#C62828]">
                <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                <span>{errors.address}</span>
              </p>
            )}
          </div>

          <div className="space-y-1.5">
            <label
              htmlFor="checkout-landmark"
              className="block text-sm font-bold text-[#151515]"
            >
              Nearby Landmark <span className="text-[#C62828]" aria-hidden="true">*</span>
            </label>
            <input
              ref={landmarkRef}
              id="checkout-landmark"
              name="landmark"
              type="text"
              required
              maxLength={200}
              enterKeyHint="next"
              value={form.landmark}
              onChange={(e) => handleChange("landmark", e.target.value)}
              onBlur={() => handleBlur("landmark")}
              aria-invalid={errors.landmark ? "true" : "false"}
              aria-describedby={errors.landmark ? "err-landmark" : undefined}
              placeholder="e.g., Near Janaki Mandir East Gate or opposite Pharmacy"
              className={`min-h-[48px] w-full rounded-xl border px-3.5 text-base text-[#151515] placeholder:text-[#777777] ${
                errors.landmark
                  ? "border-[#C62828] bg-[#FFF5F5]"
                  : "border-[#D4DDD8] bg-white focus:border-[#FF3F5D]"
              }`}
            />
            {errors.landmark && (
              <p id="err-landmark" className="flex items-center gap-1.5 text-xs font-medium text-[#C62828]">
                <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                <span>{errors.landmark}</span>
              </p>
            )}
          </div>

          {/* Client Live Location Capture (GPS + Manual Fallback) */}
          <div className="space-y-2.5 rounded-2xl border border-[#FFD1DA] bg-[#FFF0F2]/70 p-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <label
                  htmlFor="checkout-location"
                  className="block text-sm font-bold text-[#C92343]"
                >
                  Live Delivery Location Pin{" "}
                  <span className="text-xs font-normal text-[#5E6461]">(Optional)</span>
                </label>
                <p id="hint-location" className="text-xs text-[#5E6461]">
                  Share GPS pin or paste a Google Maps link to help our rider locate you quickly.
                </p>
              </div>

              <button
                type="button"
                onClick={handleCaptureLocation}
                disabled={geoStatus === "locating"}
                aria-label="Use my current location via browser GPS"
                className="inline-flex min-h-[42px] items-center gap-2 rounded-full bg-[#FF3F5D] px-4 text-xs font-bold text-white transition hover:bg-[#C92343] disabled:opacity-65"
              >
                {geoStatus === "locating" ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                    <span>Locating...</span>
                  </>
                ) : (
                  <>
                    <Crosshair className="h-4 w-4 text-[#FFE1E6]" aria-hidden="true" />
                    <span>Use My Current Location</span>
                  </>
                )}
              </button>
            </div>

            {geoStatus === "captured" && (
              <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl bg-white px-3 py-2 text-xs">
                <span className="inline-flex items-center gap-1.5 font-bold text-[#FF3F5D]">
                  <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
                  <span>Location Captured</span>
                </span>
                {locationIsUrl && (
                  <a
                    href={form.locationLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 font-semibold text-[#C92343] underline"
                  >
                    <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Preview on Google Maps</span>
                  </a>
                )}
              </div>
            )}

            {(geoStatus === "denied" || geoStatus === "unsupported") && geoMessage && (
              <p className="text-xs font-medium text-[#C92343]" role="status">
                {geoMessage}
              </p>
            )}

            <input
              ref={locationRef}
              id="checkout-location"
              name="locationLink"
              type="text"
              maxLength={400}
              value={form.locationLink}
              onChange={(e) => handleChange("locationLink", e.target.value)}
              onBlur={() => handleBlur("locationLink")}
              aria-invalid={errors.locationLink ? "true" : "false"}
              aria-describedby={
                errors.locationLink ? "hint-location err-location" : "hint-location"
              }
              placeholder="https://www.google.com/maps?q=... or extra pin instructions"
              className="min-h-[44px] w-full rounded-xl border border-[#D4DDD8] bg-white px-3.5 text-sm text-[#151515] placeholder:text-[#777777] focus:border-[#FF3F5D]"
            />
            {errors.locationLink && (
              <p id="err-location" className="flex items-center gap-1.5 text-xs font-medium text-[#C62828]">
                <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                <span>{errors.locationLink}</span>
              </p>
            )}
          </div>

          <div className="space-y-1.5">
            <label
              htmlFor="checkout-instructions"
              className="block text-sm font-bold text-[#151515]"
            >
              Delivery Notes <span className="text-xs font-normal text-[#5E6461]">(Optional)</span>
            </label>
            <textarea
              id="checkout-instructions"
              name="instructions"
              rows={3}
              maxLength={400}
              value={form.instructions}
              onChange={(e) => handleChange("instructions", e.target.value)}
              placeholder="e.g., Call on arrival at the main gate, please pack momo achar separately"
              className="w-full rounded-xl border border-[#D4DDD8] bg-white p-3.5 text-base text-[#151515] placeholder:text-[#777777] focus:border-[#FF3F5D]"
            />
          </div>

          {hasAdultItems && (
            <div className={`rounded-2xl border p-4 ${adultAgeError ? "border-[#C62828] bg-[#FFF5F5]" : "border-[#FFD1DA] bg-[#FFF0F2]/70"}`}>
              <label htmlFor="checkout-adult-age" className="flex cursor-pointer items-start gap-3 text-sm font-semibold text-[#302b43]">
                <input
                  ref={adultAgeRef}
                  id="checkout-adult-age"
                  type="checkbox"
                  checked={form.adultAgeConfirmed === true}
                  onChange={(event) => {
                    setForm((previous) => ({ ...previous, adultAgeConfirmed: event.target.checked }));
                    if (event.target.checked) setAdultAgeError(false);
                  }}
                  aria-invalid={adultAgeError}
                  aria-describedby={adultAgeError ? "checkout-adult-age-error" : "checkout-adult-age-help"}
                  className="mt-0.5 h-4 w-4 shrink-0 accent-[#C92343]"
                />
                <span>I confirm I am at least {BUSINESS_CONFIG.compliance.liquorMinimumAge} years old and understand my age may be checked at delivery.</span>
              </label>
              <p id={adultAgeError ? "checkout-adult-age-error" : "checkout-adult-age-help"} className={`ml-7 mt-2 text-xs leading-5 ${adultAgeError ? "font-semibold text-[#C62828]" : "text-[#716b70]"}`}>
                {adultAgeError ? "Please confirm your age to continue with these items." : "This confirmation is required when your basket includes adult beverages."}
              </p>
            </div>
          )}

          <div className="pt-2">
            <button
              type="submit"
              disabled={eligibleItems.length === 0 || isSubmitting}
              className="inline-flex min-h-[52px] w-full items-center justify-center gap-2.5 rounded-full bg-[#C92343] px-6 text-base font-bold text-white shadow-sm transition hover:bg-[#FF3F5D] active:scale-[0.99] disabled:cursor-not-allowed disabled:bg-[#E6ECE9] disabled:text-[#5E6461]"
            >
              <MessageCircle className="h-5 w-5 text-[#FFE1E6]" aria-hidden="true" />
              <span>
                {isSubmitting
                  ? "Preparing Order..."
                  : `Place Order via WhatsApp • ${formatNPR(total)}`}
              </span>
            </button>
            <p className="mt-2.5 text-center text-xs text-[#5E6461]">
              Your itemized order opens in WhatsApp for confirmation. A backup email alert is sent to the store when available. Press{" "}
              <strong>Send</strong> inside WhatsApp to confirm with our Janakpur shop.
            </p>
          </div>
        </form>

        <aside className="space-y-4 lg:col-span-5">
          <div className="rounded-3xl border border-[#E6ECE9] bg-[#F7F8F7] p-5 sm:p-6">
            <div className="mb-4 flex items-center justify-between border-b border-[#E6ECE9] pb-3">
              <h2 className="text-lg font-extrabold text-[#151515]">
                Order Summary
              </h2>
              <span className="rounded-full bg-[#FF3F5D] px-3 py-1 text-xs font-bold text-white">
                {eligibleItems.reduce((s, i) => s + i.quantity, 0)} items
              </span>
            </div>

            {eligibleItems.length > 0 ? (
              <ul className="space-y-3">
                {eligibleItems.map((item) => (
                  <li
                    key={item.key}
                    className="flex gap-3 rounded-2xl border border-[#E6ECE9] bg-white p-3"
                  >
                    <div className="relative h-16 w-16 shrink-0 overflow-hidden rounded-xl bg-[#F7F8F7]">
                      <ProductImage src={item.image} alt={item.name} />
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="flex items-start justify-between gap-2">
                        <p className="line-clamp-2 text-sm font-bold text-[#151515]">
                          {item.name}
                        </p>
                        <button
                          type="button"
                          onClick={() => removeItem(item.key)}
                          className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg text-[#5E6461] hover:bg-[#FFF0F2] hover:text-[#C62828]"
                          aria-label={`${copy.product.removeItem}: ${item.name}`}
                        >
                          <Trash2 className="h-4 w-4" aria-hidden="true" />
                        </button>
                      </div>
                      <p className="text-xs text-[#5E6461]">
                        {item.variantLabel ?? item.unitLabel} • {formatNPR(item.price)} each
                      </p>
                      <div className="mt-2 flex items-center justify-between">
                        <div className="inline-flex items-center rounded-full bg-[#C92343] px-1 text-white">
                          <button
                            type="button"
                            onClick={() => updateQuantity(item.key, item.quantity - 1)}
                            className="flex h-8 w-8 items-center justify-center rounded-full hover:bg-white/15"
                            aria-label={`${copy.product.decreaseQty} of ${item.name}`}
                          >
                            <Minus className="h-3.5 w-3.5" aria-hidden="true" />
                          </button>
                          <span className="tabular-nums min-w-[24px] text-center text-xs font-bold">
                            {item.quantity}
                          </span>
                          <button
                            type="button"
                            onClick={() => updateQuantity(item.key, item.quantity + 1)}
                            className="flex h-8 w-8 items-center justify-center rounded-full hover:bg-white/15"
                            aria-label={`${copy.product.increaseQty} of ${item.name}`}
                          >
                            <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                          </button>
                        </div>
                        <span className="tabular-nums text-sm font-extrabold text-[#151515]">
                          {formatNPR(item.price * item.quantity)}
                        </span>
                      </div>
                    </div>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="py-4 text-sm text-[#5E6461]">
                Your basket was cleared after preparing your WhatsApp order.
              </p>
            )}

            <dl className="mt-4 space-y-2 border-t border-[#E6ECE9] pt-4 text-sm">
              <div className="flex justify-between text-[#5E6461]">
                <dt>{copy.basket.subtotal}</dt>
                <dd className="tabular-nums font-semibold text-[#151515]">
                  {formatNPR(subtotal)}
                </dd>
              </div>
              <div className="flex justify-between text-[#5E6461]">
                <dt>{copy.basket.deliveryFee}</dt>
                <dd className="tabular-nums font-semibold text-[#FF3F5D]">
                  {deliveryFee === 0 ? copy.basket.freeDelivery : formatNPR(deliveryFee)}
                </dd>
              </div>
              <div className="flex justify-between border-t border-[#E6ECE9] pt-2.5 text-lg font-extrabold text-[#151515]">
                <dt>{copy.basket.total}</dt>
                <dd className="tabular-nums">{formatNPR(total)}</dd>
              </div>
            </dl>

            <p className="mt-3 rounded-2xl bg-white p-3 text-xs leading-relaxed text-[#5E6461]">
              {BUSINESS_CONFIG.delivery.feeDisclosureNote}
            </p>
          </div>
        </aside>
      </div>
    </div>
  );
}
