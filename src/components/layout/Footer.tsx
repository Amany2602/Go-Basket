import Link from "next/link";
import { Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { BUSINESS_CONFIG } from "@/config/business";
import { CATEGORIES } from "@/data/categories";
import { buildGeneralWhatsAppUrl } from "@/lib/whatsapp";
import { Logo } from "@/components/ui/Logo";

export function Footer() {
  const {
    socialLinks,
    location,
    delivery,
    contactPhoneDisplay,
    supportEmail,
    brandName,
  } = BUSINESS_CONFIG;
  const hasFacebook = Boolean(socialLinks.facebook.trim());
  const hasInstagram = Boolean(socialLinks.instagram.trim());
  const hasEmail = Boolean(supportEmail.trim());

  return (
    <footer
      id="footer-contact"
      className="mt-auto border-t border-[#E6ECE9] bg-white text-[#151515]"
    >
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-5">
          {/* Brand & Direct WhatsApp Callout */}
          <div className="space-y-4 lg:col-span-2">
            <Logo />
            <p className="max-w-sm text-xs leading-relaxed text-[#5E6461] sm:text-sm">
              {BUSINESS_CONFIG.shortDescription}
            </p>
            <div className="pt-1">
              <a
                href={buildGeneralWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center gap-2 rounded-full bg-[#087A58] px-5 text-xs font-bold text-white transition hover:bg-[#064E42]"
              >
                <MessageCircle className="h-4 w-4 text-[#A6F45B]" aria-hidden="true" />
                <span>Order &amp; Support on WhatsApp</span>
              </a>
            </div>
          </div>

          {/* Main Pages */}
          <div>
            <h2 className="mb-3.5 text-xs font-bold uppercase tracking-wider text-[#151515]">
              Main Pages
            </h2>
            <ul className="space-y-2 text-xs text-[#5E6461] sm:text-sm">
              <li>
                <Link href="/" className="hover:text-[#087A58] hover:underline">
                  Home
                </Link>
              </li>
              <li>
                <Link href="/shop" className="hover:text-[#087A58] hover:underline">
                  All Products
                </Link>
              </li>
              <li>
                <Link href="/checkout" className="hover:text-[#087A58] hover:underline">
                  WhatsApp Checkout
                </Link>
              </li>
              <li>
                <Link href="/#featured-promos" className="hover:text-[#087A58] hover:underline">
                  Featured Offers
                </Link>
              </li>
            </ul>
          </div>

          {/* Categories */}
          <div>
            <h2 className="mb-3.5 text-xs font-bold uppercase tracking-wider text-[#151515]">
              Categories
            </h2>
            <ul className="space-y-2 text-xs text-[#5E6461] sm:text-sm">
              {CATEGORIES.map((cat) => (
                <li key={cat.slug}>
                  <Link
                    href={`/categories/${cat.slug}`}
                    className="hover:text-[#087A58] hover:underline"
                  >
                    {cat.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact & Delivery Info */}
          <div id="faqs" className="space-y-2.5 text-xs text-[#5E6461] sm:text-sm">
            <h2 className="mb-3.5 text-xs font-bold uppercase tracking-wider text-[#151515]">
              Contact Information
            </h2>
            <div className="flex items-start gap-2">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#087A58]" aria-hidden="true" />
              <span>{location.streetAddress}</span>
            </div>
            <div className="flex items-center gap-2">
              <Phone className="h-4 w-4 shrink-0 text-[#087A58]" aria-hidden="true" />
              <span className="tabular-nums">{contactPhoneDisplay}</span>
            </div>
            {hasEmail && (
              <div className="flex items-center gap-2">
                <Mail className="h-4 w-4 shrink-0 text-[#087A58]" aria-hidden="true" />
                <a
                  href={`mailto:${supportEmail}`}
                  className="hover:text-[#087A58] hover:underline"
                >
                  {supportEmail}
                </a>
              </div>
            )}
            <p className="pt-1 text-xs leading-relaxed text-[#5E6461]">
              {delivery.feeDisclosureNote}
            </p>

            {(hasFacebook || hasInstagram) && (
              <div className="flex items-center gap-3 pt-2 text-xs font-semibold text-[#087A58]">
                {hasFacebook && (
                  <a
                    href={socialLinks.facebook}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:underline"
                  >
                    Facebook
                  </a>
                )}
                {hasInstagram && (
                  <a
                    href={socialLinks.instagram}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:underline"
                  >
                    Instagram
                  </a>
                )}
              </div>
            )}
          </div>
        </div>
      </div>

      <div className="border-t border-[#E6ECE9] px-4 py-4 text-xs text-[#5E6461] sm:px-6">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-2 sm:flex-row">
          <p>
            &copy; {new Date().getFullYear()} {brandName}. All rights reserved.
          </p>
          <p>Single-store local delivery in {location.city}, {location.province}.</p>
        </div>
      </div>
    </footer>
  );
}
