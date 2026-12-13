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
  const isHome = pathname === "/";
  const router = useRouter();
  const { totalItems, openDrawer, hydrated } = useBasket();
  const copy = getCopy("en");

  const [query, setQuery] = useState("");
  const [searchFocused, setSearchFocused] = useState(false);
  const [catDropdownOpen, setCatDropdownOpen] = useState(false);
  const [menuOpenPathname, setMenuOpenPathname] = useState<string | null>(null);
  const [homeNavVisible, setHomeNavVisible] = useState(true);
  const [homeNavScrolled, setHomeNavScrolled] = useState(false);
  const mobileMenuOpen = menuOpenPathname === pathname;

  const searchWrapRef = useRef<HTMLDivElement>(null);
  const catWrapRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!isHome) return;
    let previousY = window.scrollY;
    const handleScroll = () => {
      const currentY = window.scrollY;
      setHomeNavScrolled(currentY > 24);
      if (mobileMenuOpen || currentY < 80) {
        setHomeNavVisible(true);
      } else if (Math.abs(currentY - previousY) > 5) {
        setHomeNavVisible(currentY < previousY);
      }
      previousY = currentY;
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [isHome, mobileMenuOpen]);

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

  if (isHome) {
    return (
      <header className={`fixed inset-x-0 top-0 z-40 transition-transform duration-300 ${homeNavVisible || mobileMenuOpen ? "translate-y-0" : "-translate-y-full"} ${homeNavScrolled ? "bg-white/90 shadow-[0_8px_28px_-20px_rgba(40,35,55,.45)] backdrop-blur-xl" : "bg-transparent"}`}>
        <div className="mx-auto flex max-w-[1440px] items-center justify-between gap-4 px-4 py-5 sm:px-8 sm:py-7 lg:px-12">
          <div className="shrink-0"><Logo /></div>
          <nav aria-label="Main navigation" className="home-nav-enter hidden items-center gap-9 rounded-full border border-white/75 bg-white/60 px-10 py-4 text-[15px] font-semibold text-[#302b43] shadow-[0_12px_35px_-24px_rgba(48,43,67,.4)] backdrop-blur-lg lg:flex">
            <a href="#home" aria-current="page" className="group relative py-1 text-[#FF3F5D]">Home<span className="absolute inset-x-0 -bottom-1 h-0.5 origin-left rounded-full bg-[#FF3F5D] transition-transform duration-300 scale-x-100" /></a>
            <a href="#popular-categories" className="group relative py-1 transition duration-200 hover:-translate-y-0.5 hover:text-[#FF3F5D]">Menu<span className="absolute inset-x-0 -bottom-1 h-0.5 origin-left scale-x-0 rounded-full bg-[#FF3F5D] transition-transform duration-300 group-hover:scale-x-100" /></a>
            <a href="#more-to-enjoy" className="group relative whitespace-nowrap py-1 transition duration-200 hover:-translate-y-0.5 hover:text-[#FF3F5D]">More to enjoy<span className="absolute inset-x-0 -bottom-1 h-0.5 origin-left scale-x-0 rounded-full bg-[#FF3F5D] transition-transform duration-300 group-hover:scale-x-100" /></a>
            <Link href="/shop" className="group relative py-1 transition duration-200 hover:-translate-y-0.5 hover:text-[#FF3F5D]">Shop<span className="absolute inset-x-0 -bottom-1 h-0.5 origin-left scale-x-0 rounded-full bg-[#FF3F5D] transition-transform duration-300 group-hover:scale-x-100" /></Link>
            <a href="#contact-us" className="group relative py-1 transition duration-200 hover:-translate-y-0.5 hover:text-[#FF3F5D]">Contact<span className="absolute inset-x-0 -bottom-1 h-0.5 origin-left scale-x-0 rounded-full bg-[#FF3F5D] transition-transform duration-300 group-hover:scale-x-100" /></a>
          </nav>
          <div className="flex shrink-0 items-center gap-2">
            <a href={buildGeneralWhatsAppUrl()} target="_blank" rel="noopener noreferrer" className="hidden min-h-11 items-center gap-2 rounded-full border border-white/70 bg-white/45 px-4 text-xs font-bold text-[#302b43] backdrop-blur-md transition hover:bg-white/80 sm:inline-flex">
              <MessageCircle className="h-4 w-4 text-[#E92F50]" aria-hidden="true" /> WhatsApp
            </a>
            <button type="button" onClick={openDrawer} className="inline-flex min-h-11 items-center gap-2 rounded-full bg-[#FF3F5D] px-4 text-xs font-bold text-white shadow-sm transition hover:bg-[#E92F50] sm:px-5" aria-label={`${copy.nav.openBasket}, ${hydrated ? totalItems : 0} items`}>
              <ShoppingBasket className="h-4 w-4" aria-hidden="true" /><span className="hidden sm:inline">Basket</span>
              <span className="tabular-nums inline-flex h-6 min-w-6 items-center justify-center rounded-full bg-white px-1.5 text-xs font-bold text-[#FF3F5D]">{hydrated ? totalItems : 0}</span>
            </button>
            <button type="button" onClick={() => setMenuOpenPathname((prev) => prev === pathname ? null : pathname)} className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/70 bg-white/55 text-[#302b43] backdrop-blur-md lg:hidden" aria-label={mobileMenuOpen ? "Close navigation menu" : "Open navigation menu"} aria-expanded={mobileMenuOpen} aria-controls="mobile-nav-panel">
              {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>
        {mobileMenuOpen && <nav id="mobile-nav-panel" aria-label="Mobile navigation" className="mx-4 grid gap-1 rounded-2xl border border-white/70 bg-white/95 p-3 shadow-lg backdrop-blur lg:hidden">
          <a href="#home" onClick={() => setMenuOpenPathname(null)} className="rounded-xl px-3 py-2.5 text-sm font-semibold text-[#302b43]">Home</a>
          <a href="#popular-categories" onClick={() => setMenuOpenPathname(null)} className="rounded-xl px-3 py-2.5 text-sm font-semibold text-[#302b43]">Menu</a>
          <a href="#more-to-enjoy" onClick={() => setMenuOpenPathname(null)} className="rounded-xl px-3 py-2.5 text-sm font-semibold text-[#302b43]">More to enjoy</a>
          <Link href="/shop" onClick={() => setMenuOpenPathname(null)} className="rounded-xl px-3 py-2.5 text-sm font-semibold text-[#302b43]">Shop</Link>
          <a href="#contact-us" onClick={() => setMenuOpenPathname(null)} className="rounded-xl px-3 py-2.5 text-sm font-semibold text-[#302b43]">Contact</a>
        </nav>}
      </header>
    );
  }

  return (
    <header className="sticky top-0 z-40 border-b border-[#e8ece7] bg-[#fffefa]/95 shadow-[0_4px_20px_-16px_rgba(18,55,39,.45)] backdrop-blur-xl">
      {/* Row 1: Location + Search (Left), Wordmark (Center), Basket & WhatsApp (Right) */}
      <div className="mx-auto flex max-w-[1440px] items-center justify-between gap-2 px-3 py-2.5 sm:px-6 sm:py-3 lg:grid lg:grid-cols-[1fr_auto_1fr] lg:gap-3">
        {/* Left: Mobile Menu + Mobile/Desktop Logo + Location Pill + Search */}
        <div className="flex min-w-0 items-center gap-2 sm:gap-2.5">
          <button
            type="button"
            onClick={() =>
              setMenuOpenPathname((prev) => (prev === pathname ? null : pathname))
            }
            className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#E6ECE9] bg-[#F7F8F7] text-[#151515] hover:border-[#FF3F5D] lg:hidden"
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
            <MapPin className="h-3.5 w-3.5 text-[#FF3F5D]" aria-hidden="true" />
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
                  className="h-10 w-full rounded-full border border-[#E6ECE9] bg-[#F7F8F7] pr-9 pl-9 text-xs font-medium text-[#151515] placeholder:text-[#777777] focus:border-[#FF3F5D] focus:bg-white sm:text-sm"
                />
                {query && (
                  <button
                    type="button"
                    onClick={() => {
                      setQuery("");
                      setSearchFocused(false);
                    }}
                    className="absolute top-1/2 right-2.5 -translate-y-1/2 rounded-full p-1 text-[#777777] hover:bg-[#FFF0F2]"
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
                          className="flex items-center justify-between gap-3 px-4 py-2.5 text-sm hover:bg-[#FFF0F2]"
                        >
                          <div className="min-w-0">
                            <p className="truncate font-semibold text-[#151515]">
                              {item.name}
                            </p>
                            <p className="text-xs text-[#777777]">
                              {item.unitLabel} • {item.subcategory}
                            </p>
                          </div>
                          <span className="tabular-nums shrink-0 font-bold text-[#FF3F5D]">
                            {formatNPR(item.price)}
                          </span>
                        </Link>
                      </li>
                    ))}
                    <li>
                      <Link
                        href={`/shop?q=${encodeURIComponent(query.trim())}`}
                        onClick={() => setSearchFocused(false)}
                        className="block bg-[#FFF0F2] px-4 py-2.5 text-center text-xs font-bold text-[#C92343] hover:bg-[#FFD1DA]"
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
                      className="font-semibold text-[#FF3F5D] underline"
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
            className="inline-flex min-h-[38px] items-center gap-1 rounded-full border border-[#FFD1DA] bg-[#FFF0F2] px-2.5 text-[11px] font-bold text-[#C92343] hover:bg-[#FFD1DA] sm:min-h-[40px] sm:gap-1.5 sm:px-3 sm:text-xs lg:hidden"
          >
            <Wine className="h-3.5 w-3.5 text-[#FF3F5D]" aria-hidden="true" />
            <span>Liquor</span>
          </Link>

          <a
            href={buildGeneralWhatsAppUrl()}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden min-h-[40px] items-center gap-1.5 rounded-full border border-[#E6ECE9] bg-white px-3.5 text-xs font-semibold text-[#151515] transition hover:border-[#FF3F5D] hover:text-[#FF3F5D] md:inline-flex"
          >
            <MessageCircle className="h-4 w-4 text-[#FF3F5D]" aria-hidden="true" />
            <span>WhatsApp</span>
          </a>

          <button
            type="button"
            onClick={openDrawer}
          className="inline-flex min-h-[42px] items-center gap-1.5 rounded-full border border-[#C92343] bg-[#C92343] px-2.5 text-xs font-bold tracking-wide text-white shadow-[0_5px_14px_-8px_rgba(11,91,67,.8)] transition hover:bg-[#FF3F5D] sm:gap-2 sm:px-3.5"
            aria-label={`${copy.nav.openBasket}, ${hydrated ? totalItems : 0} items`}
          >
            <ShoppingBasket className="h-4 w-4 text-[#FFE1E6]" aria-hidden="true" />
            <span className="hidden sm:inline uppercase">Basket</span>
            <span className="tabular-nums inline-flex h-6 min-w-6 items-center justify-center rounded-full bg-white px-1.5 text-xs font-bold text-[#C92343]">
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
              className="absolute top-1 right-1 h-8 rounded-full bg-[#C92343] px-3 text-xs font-bold text-white"
            >
              Go
            </button>
          </form>
        </search>
      </div>

      {/* Row 2: Two Pill Navigation Bars (FreshMart Screenshot 2) */}
      <div className="hidden border-t border-[#edf0eb] bg-[#fffefa]/75 py-2 lg:block">
        <div className="mx-auto flex max-w-[1440px] items-center justify-between gap-4 px-6">
          {/* Left Floating Nav Pill */}
          <nav
            aria-label="Primary categories"
            className="inline-flex items-center gap-1 rounded-full border border-[#e8ece7] bg-white/80 px-2 py-1"
          >
            <Link
              href="/shop"
              className={`rounded-full px-3 py-1.5 text-xs font-semibold transition ${pathname === "/shop"
                  ? "bg-[#FFF0F2] text-[#C92343]"
                  : "text-[#151515] hover:text-[#FF3F5D]"
                }`}
            >
              Shop
            </Link>

            <div className="relative" ref={catWrapRef}>
              <button
                type="button"
                onClick={() => setCatDropdownOpen((v) => !v)}
                aria-expanded={catDropdownOpen}
                className="inline-flex items-center gap-1 rounded-full px-3 py-1.5 text-xs font-semibold text-[#151515] hover:text-[#FF3F5D]"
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
                      className={`flex items-center justify-between rounded-xl px-3 py-2 text-xs font-semibold transition ${cat.slug === "liquor"
                          ? "bg-[#FFF0F2] text-[#C92343] hover:bg-[#FFD1DA]"
                          : "text-[#151515] hover:bg-[#F7F8F7]"
                        }`}
                    >
                      <span>{cat.name}</span>
                    </Link>
                  ))}
                </div>
              )}
            </div>

            <Link
              href="/#best-sellers"
              className="rounded-full px-3 py-1.5 text-xs font-semibold text-[#151515] hover:text-[#FF3F5D]"
            >
              Favorites
            </Link>
            <Link
              href="/categories/grocery"
              className={`rounded-full px-3 py-1.5 text-xs font-semibold transition ${pathname === "/categories/grocery"
                  ? "bg-[#FFF0F2] text-[#C92343]"
                  : "text-[#151515] hover:text-[#FF3F5D]"
                }`}
            >
              Grocery
            </Link>

            {/* Featured Liquor Nav Destination */}
            <Link
              href="/categories/liquor"
              className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs font-bold transition ${pathname === "/categories/liquor"
                  ? "border-[#FF3F5D] bg-[#FF3F5D] text-white"
                  : "border-[#FFD1DA] bg-[#FFF0F2] text-[#C92343] hover:border-[#FF3F5D] hover:bg-[#FFD1DA]/60"
                }`}
            >
              <Wine
                className={`h-3.5 w-3.5 ${pathname === "/categories/liquor" ? "text-[#FFE1E6]" : "text-[#FF3F5D]"
                  }`}
                aria-hidden="true"
              />
              <span>Liquor</span>
            </Link>

            <Link
              href="/categories/bakery"
              className={`rounded-full px-3 py-1.5 text-xs font-semibold transition ${pathname === "/categories/bakery"
                  ? "bg-[#FFF0F2] text-[#C92343]"
                  : "text-[#151515] hover:text-[#FF3F5D]"
                }`}
            >
              Bakery
            </Link>
            <Link
              href="/categories/fast-food"
              className={`rounded-full px-3 py-1.5 text-xs font-semibold transition ${pathname === "/categories/fast-food"
                  ? "bg-[#FFF0F2] text-[#C92343]"
                  : "text-[#151515] hover:text-[#FF3F5D]"
                }`}
            >
              Fast Food
            </Link>
            <Link
              href="/#contact-us"
              className="rounded-full px-3 py-1.5 text-xs font-semibold text-[#151515] hover:text-[#FF3F5D]"
            >
              About
            </Link>
          </nav>

          {/* Right Floating Help Pill */}
          <nav
            aria-label="Customer support"
            className="inline-flex items-center gap-1 rounded-full border border-[#e8ece7] bg-white/80 px-2.5 py-1"
          >
            <Link
              href="/#contact-us"
              className="rounded-full px-3 py-1.5 text-xs font-semibold text-[#151515] hover:text-[#FF3F5D]"
            >
              Contact
            </Link>
            <Link
              href="/#faqs"
              className="rounded-full px-3 py-1.5 text-xs font-semibold text-[#151515] hover:text-[#FF3F5D]"
            >
              FAQs
            </Link>
            <a
              href={buildGeneralWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-semibold text-[#FF3F5D] hover:bg-[#FFF0F2]"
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
              className="flex min-h-[44px] items-center rounded-xl px-3 text-sm font-semibold text-[#151515] hover:bg-[#FFF0F2]"
            >
              Home
            </Link>
            <Link
              href="/shop"
              className="flex min-h-[44px] items-center rounded-xl px-3 text-sm font-semibold text-[#151515] hover:bg-[#FFF0F2]"
            >
              Shop All Products
            </Link>
            <Link
              href="/categories/liquor"
              className="flex min-h-[44px] items-center justify-between rounded-xl bg-[#FFF0F2] px-3 text-sm font-bold text-[#C92343]"
            >
              <span className="inline-flex items-center gap-2">
                <Wine className="h-4 w-4 text-[#FF3F5D]" aria-hidden="true" />
                <span>Liquor &amp; Beverages</span>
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
              className="mt-1 flex min-h-[44px] items-center justify-center rounded-full bg-[#C92343] px-4 text-sm font-bold text-white"
            >
              Proceed to Checkout
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
}
