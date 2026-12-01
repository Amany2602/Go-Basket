"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  ChevronDown,
  HelpCircle,
  MapPin,
  Menu,
  MessageCircle,
  Search,
  ShoppingBasket,
  Wine,
  X,
} from "lucide-react";
import { BUSINESS_CONFIG } from "@/config/business";
import { useBasket } from "@/context/BasketContext";
import { CATEGORIES } from "@/data/categories";
import { getCopy } from "@/data/i18n";
import { PRODUCTS } from "@/data/products";
import { formatNPR } from "@/lib/format";
import { buildGeneralWhatsAppUrl } from "@/lib/whatsapp";
import { Logo } from "@/components/ui/Logo";

export function Header() {
  const pathname = usePathname();
  const router = useRouter();
  const { totalItems, openDrawer, hydrated } = useBasket();
  const copy = getCopy("en");

  const [query, setQuery] = useState("");
  const [searchFocused, setSearchFocused] = useState(false);
  const [catDropdownOpen, setCatDropdownOpen] = useState(false);
  const [menuOpenPathname, setMenuOpenPathname] = useState<string | null>(null);
  const mobileMenuOpen = menuOpenPathname === pathname;

  const searchWrapRef = useRef<HTMLDivElement>(null);
  const catWrapRef = useRef<HTMLDivElement>(null);

  const suggestions = useMemo(() => {
    const trimmed = query.trim().toLowerCase();
    if (!trimmed) return [];
    return PRODUCTS.filter((p) => {
      if (
        p.restrictedCategory &&
        !BUSINESS_CONFIG.compliance.liquorSalesApproved
      ) {
        // Still allow viewing restricted sample item via search if user searches liquor, or keep searchable
      }
      const cat = CATEGORIES.find((c) => c.slug === p.category);
      return (
        p.name.toLowerCase().includes(trimmed) ||
        p.subcategory.toLowerCase().includes(trimmed) ||
        p.category.toLowerCase().includes(trimmed) ||
        (cat?.name.toLowerCase().includes(trimmed) ?? false)
      );
    }).slice(0, 6);
  }, [query]);

  useEffect(() => {
    const onOutside = (e: MouseEvent) => {
      if (
        searchWrapRef.current &&
        !searchWrapRef.current.contains(e.target as Node)
      ) {
        setSearchFocused(false);
      }
      if (
        catWrapRef.current &&
        !catWrapRef.current.contains(e.target as Node)
      ) {
        setCatDropdownOpen(false);
      }
    };
    document.addEventListener("mousedown", onOutside);
    return () => document.removeEventListener("mousedown", onOutside);
  }, []);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const q = query.trim();
    setSearchFocused(false);
    if (q) {
      router.push(`/shop?q=${encodeURIComponent(q)}`);
    } else {
      router.push("/shop");
    }
  };

  return (
    <header className="sticky top-0 z-40 border-b border-[#E6ECE9] bg-white/95 backdrop-blur-md">
      {/* Row 1: Location + Search (Left), Wordmark (Center), Basket & WhatsApp (Right) */}
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-2 px-3 py-2.5 sm:px-6 sm:py-3 lg:grid lg:grid-cols-[1fr_auto_1fr] lg:gap-3">
        {/* Left: Mobile Menu + Mobile/Desktop Logo + Location Pill + Search */}
        <div className="flex min-w-0 items-center gap-2 sm:gap-2.5">
          <button
            type="button"
            onClick={() =>
              setMenuOpenPathname((prev) => (prev === pathname ? null : pathname))
            }
            className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#E6ECE9] bg-[#F7F8F7] text-[#151515] hover:border-[#087A58] lg:hidden"
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-nav-panel"
            aria-label={mobileMenuOpen ? "Close navigation menu" : "Open navigation menu"}
          >
            {mobileMenuOpen ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>

          <div className="shrink-0 lg:hidden">
            <Logo />
          </div>

          <div className="hidden items-center gap-1.5 rounded-full border border-[#E6ECE9] bg-[#F7F8F7] px-3 py-2 text-xs font-semibold text-[#151515] xl:inline-flex">
            <MapPin className="h-3.5 w-3.5 text-[#087A58]" aria-hidden="true" />
            <span>{BUSINESS_CONFIG.location.city}</span>
          </div>

          {/* Search input */}
          <div ref={searchWrapRef} className="relative hidden flex-1 max-w-xs lg:block">
            <search>
              <form onSubmit={handleSearchSubmit} className="relative">
                <label htmlFor="header-search" className="visually-hidden">
                  {copy.nav.searchLabel}
                </label>
                <Search
                  className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[#777777]"
                  aria-hidden="true"
                />
                <input
                  id="header-search"
                  type="search"
                  value={query}
                  onChange={(e) => {
                    setQuery(e.target.value);
                    setSearchFocused(true);
                  }}
                  onFocus={() => setSearchFocused(true)}
                  placeholder="Search grocery, liquor, bakery..."
                  enterKeyHint="search"
                  autoComplete="off"
                  className="h-10 w-full rounded-full border border-[#E6ECE9] bg-[#F7F8F7] pr-9 pl-9 text-xs font-medium text-[#151515] placeholder:text-[#777777] focus:border-[#087A58] focus:bg-white sm:text-sm"
                />
                {query && (
                  <button
                    type="button"
                    onClick={() => {
                      setQuery("");
                      setSearchFocused(false);
                    }}
                    className="absolute top-1/2 right-2.5 -translate-y-1/2 rounded-full p-1 text-[#777777] hover:bg-[#EAF7F1]"
                    aria-label="Clear search"
                  >
                    <X className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                )}
              </form>
            </search>

            {searchFocused && query.trim().length > 0 && (
              <div
                className="absolute top-full left-0 z-50 mt-2 w-80 overflow-hidden rounded-2xl border border-[#E6ECE9] bg-white shadow-xl"
                role="region"
                aria-label="Search suggestions"
              >
                {suggestions.length > 0 ? (
                  <ul className="divide-y divide-[#E6ECE9]">
                    {suggestions.map((item) => (
                      <li key={item.id}>
                        <Link
                          href={`/products/${item.id}`}
                          onClick={() => setSearchFocused(false)}
                          className="flex items-center justify-between gap-3 px-4 py-2.5 text-sm hover:bg-[#EAF7F1]"
                        >
                          <div className="min-w-0">
                            <p className="truncate font-semibold text-[#151515]">
                              {item.name}
                            </p>
                            <p className="text-xs text-[#777777]">
                              {item.unitLabel} • {item.subcategory}
                            </p>
                          </div>
                          <span className="tabular-nums shrink-0 font-bold text-[#087A58]">
                            {formatNPR(item.price)}
                          </span>
                        </Link>
                      </li>
                    ))}
                    <li>
                      <Link
                        href={`/shop?q=${encodeURIComponent(query.trim())}`}
                        onClick={() => setSearchFocused(false)}
                        className="block bg-[#EAF7F1] px-4 py-2.5 text-center text-xs font-bold text-[#064E42] hover:bg-[#B8E3D2]"
                      >
                        View all results for &ldquo;{query.trim()}&rdquo;
                      </Link>
                    </li>
                  </ul>
                ) : (
                  <div className="px-4 py-4 text-center text-sm text-[#777777]">
                    No products found for &ldquo;{query.trim()}&rdquo;.{" "}
                    <button
                      type="button"
                      onClick={() => setQuery("")}
                      className="font-semibold text-[#087A58] underline"
                    >
                      Clear
                    </button>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>

        {/* Center: Go Basket Wordmark on Desktop */}
        <div className="hidden justify-self-center lg:block">
          <Logo />
        </div>

        {/* Right: Liquor Quick Shortcut (mobile) + WhatsApp + Basket */}
        <div className="flex shrink-0 items-center justify-end gap-1.5 sm:gap-3">
          <Link
            href="/categories/liquor"
            className="inline-flex min-h-[38px] items-center gap-1 rounded-full border border-[#B8E3D2] bg-[#EAF7F1] px-2.5 text-[11px] font-bold text-[#064E42] hover:bg-[#B8E3D2] sm:min-h-[40px] sm:gap-1.5 sm:px-3 sm:text-xs lg:hidden"
          >
            <Wine className="h-3.5 w-3.5 text-[#087A58]" aria-hidden="true" />
            <span>Liquor</span>
          </Link>

          <a
            href={buildGeneralWhatsAppUrl()}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden min-h-[40px] items-center gap-1.5 rounded-full border border-[#E6ECE9] bg-white px-3.5 text-xs font-semibold text-[#151515] transition hover:border-[#087A58] hover:text-[#087A58] md:inline-flex"
          >
            <MessageCircle className="h-4 w-4 text-[#087A58]" aria-hidden="true" />
            <span>WhatsApp</span>
          </a>

          <button
            type="button"
            onClick={openDrawer}
            className="inline-flex min-h-[40px] items-center gap-1.5 rounded-full border border-[#E6ECE9] bg-white px-2.5 text-xs font-bold tracking-wide text-[#151515] shadow-xs transition hover:border-[#087A58] sm:min-h-[42px] sm:gap-2 sm:px-3.5"
            aria-label={`${copy.nav.openBasket}, ${hydrated ? totalItems : 0} items`}
          >
            <ShoppingBasket className="h-4 w-4 text-[#087A58]" aria-hidden="true" />
            <span className="hidden sm:inline uppercase">Basket</span>
            <span className="tabular-nums inline-flex h-6 min-w-6 items-center justify-center rounded-full bg-[#087A58] px-1.5 text-xs font-bold text-white">
              {hydrated ? totalItems : 0}
            </span>
          </button>
        </div>
      </div>

      {/* Mobile Search Bar */}
      <div className="border-t border-[#E6ECE9] px-4 py-2 lg:hidden">
        <search>
          <form onSubmit={handleSearchSubmit} className="relative">
            <label htmlFor="mobile-header-search" className="visually-hidden">
              {copy.nav.searchLabel}
            </label>
            <Search
              className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[#777777]"
              aria-hidden="true"
            />
            <input
              id="mobile-header-search"
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={copy.nav.searchPlaceholder}
              enterKeyHint="search"
              className="h-10 w-full rounded-full border border-[#E6ECE9] bg-[#F7F8F7] pr-16 pl-10 text-sm text-[#151515] placeholder:text-[#777777]"
            />
            <button
              type="submit"
              className="absolute top-1 right-1 h-8 rounded-full bg-[#064E42] px-3 text-xs font-bold text-white"
            >
              Go
            </button>
          </form>
        </search>
      </div>

      {/* Row 2: Two Pill Navigation Bars (FreshMart Screenshot 2) */}
      <div className="hidden border-t border-[#F0F3F1] bg-white/80 py-2 lg:block">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-6">
          {/* Left Floating Nav Pill */}
          <nav
            aria-label="Primary categories"
            className="inline-flex items-center gap-1 rounded-full border border-[#E6ECE9] bg-white px-2 py-1 shadow-[0_4px_14px_-6px_rgba(8,122,88,0.12)]"
          >
            <Link
              href="/shop"
              className={`rounded-full px-3 py-1.5 text-xs font-semibold transition ${
                pathname === "/shop"
                  ? "bg-[#EAF7F1] text-[#064E42]"
                  : "text-[#151515] hover:text-[#087A58]"
              }`}
            >
              Shop
            </Link>

            <div className="relative" ref={catWrapRef}>
              <button
                type="button"
                onClick={() => setCatDropdownOpen((v) => !v)}
                aria-expanded={catDropdownOpen}
                className="inline-flex items-center gap-1 rounded-full px-3 py-1.5 text-xs font-semibold text-[#151515] hover:text-[#087A58]"
              >
                <span>Categories</span>
                <ChevronDown className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
              {catDropdownOpen && (
                <div className="absolute top-full left-0 z-50 mt-2 w-60 rounded-2xl border border-[#E6ECE9] bg-white p-2 shadow-xl">
                  {CATEGORIES.map((cat) => (
                    <Link
                      key={cat.slug}
                      href={`/categories/${cat.slug}`}
                      onClick={() => setCatDropdownOpen(false)}
                      className={`flex items-center justify-between rounded-xl px-3 py-2 text-xs font-semibold transition ${
                        cat.slug === "liquor"
                          ? "bg-[#EAF7F1] text-[#064E42] hover:bg-[#B8E3D2]"
                          : "text-[#151515] hover:bg-[#F7F8F7]"
                      }`}
                    >
                      <span>{cat.name}</span>
                      {cat.regulated && (
                        <span className="rounded-full bg-[#A6F45B] px-2 py-0.5 text-[10px] font-bold text-[#064E42]">
                          21+
                        </span>
                      )}
                    </Link>
                  ))}
                </div>
              )}
            </div>

            <Link
              href="/#featured-promos"
              className="rounded-full px-3 py-1.5 text-xs font-semibold text-[#151515] hover:text-[#087A58]"
            >
              Deals
            </Link>
            <Link
              href="/categories/grocery"
              className={`rounded-full px-3 py-1.5 text-xs font-semibold transition ${
                pathname === "/categories/grocery"
                  ? "bg-[#EAF7F1] text-[#064E42]"
                  : "text-[#151515] hover:text-[#087A58]"
              }`}
            >
              Grocery
            </Link>

            {/* Featured Liquor Nav Destination */}
            <Link
              href="/categories/liquor"
              className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs font-bold transition ${
                pathname === "/categories/liquor"
                  ? "border-[#087A58] bg-[#087A58] text-white"
                  : "border-[#B8E3D2] bg-[#EAF7F1] text-[#064E42] hover:border-[#087A58] hover:bg-[#B8E3D2]/60"
              }`}
            >
              <Wine
                className={`h-3.5 w-3.5 ${
                  pathname === "/categories/liquor" ? "text-[#A6F45B]" : "text-[#087A58]"
                }`}
                aria-hidden="true"
              />
              <span>Liquor</span>
            </Link>

            <Link
              href="/categories/bakery"
              className={`rounded-full px-3 py-1.5 text-xs font-semibold transition ${
                pathname === "/categories/bakery"
                  ? "bg-[#EAF7F1] text-[#064E42]"
                  : "text-[#151515] hover:text-[#087A58]"
              }`}
            >
              Bakery
            </Link>
            <Link
              href="/categories/fast-food"
              className={`rounded-full px-3 py-1.5 text-xs font-semibold transition ${
                pathname === "/categories/fast-food"
                  ? "bg-[#EAF7F1] text-[#064E42]"
                  : "text-[#151515] hover:text-[#087A58]"
              }`}
            >
              Fast Food
            </Link>
            <Link
              href="/#footer-contact"
              className="rounded-full px-3 py-1.5 text-xs font-semibold text-[#151515] hover:text-[#087A58]"
            >
              About
            </Link>
          </nav>

          {/* Right Floating Help Pill */}
          <nav
            aria-label="Customer support"
            className="inline-flex items-center gap-1 rounded-full border border-[#E6ECE9] bg-white px-2.5 py-1 shadow-[0_4px_14px_-6px_rgba(8,122,88,0.12)]"
          >
            <Link
              href="/#footer-contact"
              className="rounded-full px-3 py-1.5 text-xs font-semibold text-[#151515] hover:text-[#087A58]"
            >
              Contact
            </Link>
            <Link
              href="/#faqs"
              className="rounded-full px-3 py-1.5 text-xs font-semibold text-[#151515] hover:text-[#087A58]"
            >
              FAQs
            </Link>
            <a
              href={buildGeneralWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-semibold text-[#087A58] hover:bg-[#EAF7F1]"
            >
              <HelpCircle className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Help &amp; Support</span>
            </a>
          </nav>
        </div>
      </div>

      {/* Mobile Nav Drawer */}
      {mobileMenuOpen && (
        <div
          id="mobile-nav-panel"
          className="border-t border-[#E6ECE9] bg-white px-4 py-4 lg:hidden"
        >
          <nav aria-label="Mobile navigation" className="grid gap-1">
            <Link
              href="/"
              className="flex min-h-[44px] items-center rounded-xl px-3 text-sm font-semibold text-[#151515] hover:bg-[#EAF7F1]"
            >
              Home
            </Link>
            <Link
              href="/shop"
              className="flex min-h-[44px] items-center rounded-xl px-3 text-sm font-semibold text-[#151515] hover:bg-[#EAF7F1]"
            >
              Shop All Products
            </Link>
            <Link
              href="/categories/liquor"
              className="flex min-h-[44px] items-center justify-between rounded-xl bg-[#EAF7F1] px-3 text-sm font-bold text-[#064E42]"
            >
              <span className="inline-flex items-center gap-2">
                <Wine className="h-4 w-4 text-[#087A58]" aria-hidden="true" />
                <span>Liquor &amp; Beverages</span>
              </span>
              <span className="rounded-full bg-[#A6F45B] px-2 py-0.5 text-[10px] font-bold">
                21+
              </span>
            </Link>
            <div className="my-1 grid grid-cols-2 gap-1 border-t border-[#E6ECE9] pt-2">
              {CATEGORIES.filter((c) => c.slug !== "liquor").map((cat) => (
                <Link
                  key={cat.slug}
                  href={`/categories/${cat.slug}`}
                  className="flex min-h-[40px] items-center rounded-lg px-3 text-xs font-semibold text-[#151515] hover:bg-[#F7F8F7]"
                >
                  {cat.shortName}
                </Link>
              ))}
            </div>
            <Link
              href="/checkout"
              className="mt-1 flex min-h-[44px] items-center justify-center rounded-full bg-[#064E42] px-4 text-sm font-bold text-white"
            >
              Proceed to Checkout
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
}
