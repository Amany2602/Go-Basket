import { NextResponse } from "next/server";
import nodemailer from "nodemailer";
import { BUSINESS_CONFIG } from "@/config/business";
import {
  buildVendorEmailSubject,
  buildVendorOrderEmailHtml,
} from "@/lib/emailTemplate";
import {
  formatOrderTimestamp,
  generateOrderId,
  sanitizeLocationInput,
  sanitizeNotes,
  sanitizeText,
} from "@/lib/sanitize";
import { buildOrderWhatsAppMessage } from "@/lib/whatsapp";
import type { BasketItem, CheckoutFormData } from "@/types";

export const runtime = "nodejs";

interface NotifyRequestBody {
  orderId?: string;
  timestampLabel?: string;
  originUrl?: string;
  honeypot?: string;
  customer?: Partial<CheckoutFormData>;
  items?: BasketItem[];
}

function createSmtpTransporter() {
  const smtpHost = process.env.SMTP_HOST?.trim();
  const smtpUser = process.env.SMTP_USER?.trim();
  const smtpPass = process.env.SMTP_PASS?.trim();

  if (smtpHost && smtpUser && smtpPass) {
    const port = Number(process.env.SMTP_PORT || "465");
    const secure =
      process.env.SMTP_SECURE !== undefined
        ? process.env.SMTP_SECURE === "true"
        : port === 465;

    return {
      transporter: nodemailer.createTransport({
        host: smtpHost,
        port,
        secure,
        auth: { user: smtpUser, pass: smtpPass },
        connectionTimeout: 6000,
        socketTimeout: 8000,
      }),
      fromEmail: process.env.ORDER_FROM_EMAIL?.trim() || smtpUser,
      provider: "smtp" as const,
    };
  }

  const gmailUser = process.env.GMAIL_USER?.trim();
  const gmailPass = process.env.GMAIL_APP_PASSWORD?.trim();
  if (gmailUser && gmailPass) {
    return {
      transporter: nodemailer.createTransport({
        service: "gmail",
        auth: { user: gmailUser, pass: gmailPass },
        connectionTimeout: 6000,
        socketTimeout: 8000,
      }),
      fromEmail: process.env.ORDER_FROM_EMAIL?.trim() || gmailUser,
      provider: "gmail-nodemailer" as const,
    };
  }

  return null;
}

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as NotifyRequestBody;

    // Honeypot check: silently ignore automated bot submissions
    if (typeof body.honeypot === "string" && body.honeypot.trim().length > 0) {
      return NextResponse.json({ sent: false, skipped: true }, { status: 200 });
    }

    const rawItems = Array.isArray(body.items) ? body.items : [];
    const safeItems: BasketItem[] = rawItems
      .filter(
        (item): item is BasketItem =>
          Boolean(item) &&
          typeof item.productId === "string" &&
          typeof item.name === "string" &&
          typeof item.price === "number" &&
          Number.isFinite(item.price) &&
          item.price >= 0 &&
          typeof item.quantity === "number" &&
          Number.isInteger(item.quantity) &&
          item.quantity > 0 &&
          item.quantity <= 99 &&
          (BUSINESS_CONFIG.compliance.liquorSalesApproved ||
            (item.category !== "liquor" && !item.restrictedCategory))
      )
      .map((item) => ({
        ...item,
        name: sanitizeText(item.name, 140),
        unitLabel: sanitizeText(item.unitLabel, 60),
        variantLabel: item.variantLabel
          ? sanitizeText(item.variantLabel, 60)
          : undefined,
      }));

    if (safeItems.length === 0) {
      return NextResponse.json(
        { sent: false, error: "Basket cannot be empty." },
        { status: 400 }
      );
    }

    const rawCustomer = body.customer ?? {};
    const customer: CheckoutFormData = {
      fullName: sanitizeText(rawCustomer.fullName, 100),
      phone: sanitizeText(rawCustomer.phone, 24),
      area: sanitizeText(rawCustomer.area, 120),
      address: sanitizeText(rawCustomer.address, 220),
      landmark: sanitizeText(rawCustomer.landmark, 200),
      instructions: sanitizeNotes(rawCustomer.instructions, 400),
      locationLink: sanitizeLocationInput(rawCustomer.locationLink),
    };

    if (!customer.fullName || !customer.phone || !customer.address) {
      return NextResponse.json(
        { sent: false, error: "Missing required customer details." },
        { status: 400 }
      );
    }

    const orderId = sanitizeText(body.orderId, 40) || generateOrderId();
    const timestampLabel =
      sanitizeText(body.timestampLabel, 80) || formatOrderTimestamp();
    const originUrl = sanitizeLocationInput(body.originUrl);

    const subtotal = safeItems.reduce(
      (sum, item) => sum + item.price * item.quantity,
      0
    );

    const vendorEmail = (
      process.env.VENDOR_EMAIL || BUSINESS_CONFIG.supportEmail
    ).trim();

    if (!vendorEmail) {
      console.warn("[Go Basket] Skipping vendor email: no VENDOR_EMAIL configured.");
      return NextResponse.json({
        sent: false,
        skipped: true,
        reason: "Vendor email is not configured.",
      });
    }

    const subject = buildVendorEmailSubject(orderId, customer.fullName);
    const html = buildVendorOrderEmailHtml({
      orderId,
      timestampLabel,
      originUrl,
      customer,
      items: safeItems,
      subtotal,
    });
    const textFallback = buildOrderWhatsAppMessage(safeItems, customer, subtotal, {
      orderId,
      timestampLabel,
      originUrl,
    });

    const smtp = createSmtpTransporter();
    if (!smtp) {
      console.warn(
        "[Go Basket] Nodemailer skipped: configure GMAIL_USER + GMAIL_APP_PASSWORD (or SMTP_HOST/SMTP_USER/SMTP_PASS) in .env.local"
      );
      return NextResponse.json({
        sent: false,
        skipped: true,
        reason: "SMTP / Gmail credentials not configured in environment.",
      });
    }

    const info = await smtp.transporter.sendMail({
      from: `"${BUSINESS_CONFIG.brandName} Orders" <${smtp.fromEmail}>`,
      to: vendorEmail,
      subject,
      text: textFallback,
      html,
    });

    return NextResponse.json({
      sent: true,
      provider: smtp.provider,
      messageId: info.messageId,
    });
  } catch (error) {
    console.error("[Go Basket] Nodemailer send error:", error);
    return NextResponse.json({
      sent: false,
      reason: "Unable to send automated email right now.",
    });
  }
}
