import Link from "next/link";
import { ArrowUpRight, Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { BUSINESS_CONFIG } from "@/config/business";
import { CATEGORIES } from "@/data/categories";
import { buildGeneralWhatsAppUrl } from "@/lib/whatsapp";
import { Logo } from "@/components/ui/Logo";

const footerCategorySlugs = ["grocery", "snacks", "fast-food", "bakery", "beverages", "liquor"];

export function Footer() {
  const { location, delivery, contactPhoneDisplay, supportEmail, brandName } = BUSINESS_CONFIG;
  const phoneHref = contactPhoneDisplay.replace(/[^\d+]/g, "");
  const footerCategories = footerCategorySlugs
    .map((slug) => CATEGORIES.find((category) => category.slug === slug))
    .filter((category): category is (typeof CATEGORIES)[number] => Boolean(category));

  return (
    <footer id="footer-contact" className="mt-auto scroll-mt-24 overflow-hidden bg-[#24202e] text-white">
      <div className="mx-auto max-w-7xl px-4 pt-8 sm:px-6 sm:pt-12">
        <div className="relative isolate overflow-hidden rounded-[26px] border border-white/10 bg-[#332a39] px-5 py-6 sm:rounded-[30px] sm:px-8 sm:py-8">
          <div aria-hidden="true" className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_95%_0%,rgba(255,63,93,.24),transparent_42%),radial-gradient(ellipse_at_5%_110%,rgba(255,203,173,.12),transparent_36%)]" />
          <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
            <div className="max-w-xl">
              <p className="text-[10px] font-extrabold uppercase tracking-[.18em] text-[#ff9aaa]">From your local store</p>
              <h2 className="mt-2 text-xl font-extrabold tracking-tight sm:text-2xl">Everyday needs, little treats, one basket.</h2>
              <p className="mt-2 text-sm leading-6 text-white/65">Browse Go Basket Janakpur and send your order directly to our team.</p>
            </div>
            <Link href="/shop" className="inline-flex min-h-12 shrink-0 items-center justify-center gap-2 rounded-full bg-[#FF3F5D] px-5 text-sm font-extrabold text-white shadow-lg shadow-black/10 transition hover:-translate-y-0.5 hover:bg-[#e92f50]">
              Browse the store <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>

        <div className="grid gap-x-8 gap-y-10 py-11 sm:grid-cols-2 lg:grid-cols-[1.35fr_.8fr_1fr_1.2fr] lg:gap-12 lg:py-14">
          <div>
            <div className="inline-flex rounded-xl bg-white px-3 py-2"><Logo /></div>
            <p className="mt-4 max-w-xs text-sm leading-6 text-white/65">{BUSINESS_CONFIG.shortDescription}</p>
            <a href={buildGeneralWhatsAppUrl()} target="_blank" rel="noopener noreferrer" className="mt-5 inline-flex min-h-11 items-center gap-2 rounded-full border border-white/15 bg-white/[.06] px-4 text-xs font-bold text-white transition hover:border-[#ff8395]/50 hover:bg-white/10">
              <MessageCircle className="h-4 w-4 text-[#ff8395]" aria-hidden="true" /> Order &amp; support on WhatsApp
            </a>
          </div>

          <nav aria-label="Footer pages">
            <h2 className="text-[11px] font-extrabold uppercase tracking-[.16em] text-white/45">Explore</h2>
            <ul className="mt-4 space-y-3 text-sm">
              {[
                ["Home", "/"],
                ["Shop all products", "/shop"],
                ["Food & bakery menu", "/#more-to-enjoy"],
                ["About Go Basket", "/#about-us"],
                ["FAQs", "/#faqs"],
                ["Contact us", "/#contact-us"],
              ].map(([label, href]) => (
                <li key={label}><Link href={href} className="text-white/70 transition hover:text-white">{label}</Link></li>
              ))}
            </ul>
          </nav>

          <nav aria-label="Shop categories">
            <h2 className="text-[11px] font-extrabold uppercase tracking-[.16em] text-white/45">Shop departments</h2>
            <ul className="mt-4 space-y-3 text-sm">
              {footerCategories.map((category) => (
                <li key={category.slug}><Link href={`/categories/${category.slug}`} className="text-white/70 transition hover:text-white">{category.shortName}</Link></li>
              ))}
              <li><Link href="/shop" className="inline-flex items-center gap-1 font-bold text-[#ff9aaa] transition hover:text-white">All departments <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" /></Link></li>
            </ul>
          </nav>

          <div>
            <h2 className="text-[11px] font-extrabold uppercase tracking-[.16em] text-white/45">Get in touch</h2>
            <ul className="mt-4 space-y-4 text-sm text-white/70">
              <li className="flex items-start gap-3"><MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#ff8395]" aria-hidden="true" /><span>{location.streetAddress}</span></li>
              <li><a href={`tel:${phoneHref}`} className="flex items-center gap-3 transition hover:text-white"><Phone className="h-4 w-4 shrink-0 text-[#ff8395]" aria-hidden="true" /><span className="tabular-nums">{contactPhoneDisplay}</span></a></li>
              <li><a href={`mailto:${supportEmail}`} className="flex items-center gap-3 transition hover:text-white"><Mail className="h-4 w-4 shrink-0 text-[#ff8395]" aria-hidden="true" /><span className="break-all">{supportEmail}</span></a></li>
              <li><a href={buildGeneralWhatsAppUrl()} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-10 items-center gap-2 rounded-full bg-white/[.08] px-4 text-xs font-bold text-white transition hover:bg-white/[.14]"><MessageCircle className="h-4 w-4 text-[#ff8395]" aria-hidden="true" /> Message the store</a></li>
            </ul>
            <p className="mt-4 max-w-xs text-xs leading-5 text-white/45">{delivery.feeDisclosureNote}</p>
          </div>
        </div>

        <div className="flex flex-col gap-2 border-t border-white/10 py-5 text-xs text-white/45 sm:flex-row sm:items-center sm:justify-between">
          <p>&copy; {new Date().getFullYear()} {brandName}. All rights reserved.</p>
          <p>Locally serving {location.city}, {location.province}, Nepal.</p>
        </div>
      </div>
    </footer>
  );
}
