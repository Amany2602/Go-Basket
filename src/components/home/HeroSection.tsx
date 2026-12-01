import Image from "next/image";
import Link from "next/link";
import { ChevronRight, Sparkles } from "lucide-react";
import { HeroProductShowcase } from "@/components/home/HeroProductShowcase";
import { BUSINESS_CONFIG } from "@/config/business";
import { formatNPR } from "@/lib/format";

export function HeroSection() {
  const featuredPrice = 1325;
  const featuredOriginal = 1390;

  return (
    <section className="mx-auto max-w-7xl px-4 pt-4 sm:px-6">
      <div className="relative overflow-hidden rounded-[24px] bg-gradient-to-b from-[#075C49] via-[#087A58] to-[#B8E3D2] px-4 pt-6 pb-7 shadow-[0_18px_45px_-20px_rgba(6,78,66,0.35)] sm:rounded-[28px] sm:px-10 sm:pt-10 sm:pb-10 lg:min-h-[500px] lg:px-12">
        {/* Angled Lime Store Pill Badge near top right (Screenshot 2) */}
        <div className="mb-2 flex justify-end pr-2 lg:absolute lg:top-8 lg:right-20 lg:z-20 lg:pr-0">
          <span className="inline-block -rotate-6 rounded-full bg-[#A6F45B] px-3.5 py-1 text-[11px] font-extrabold tracking-tight text-[#064E42] shadow-sm sm:-rotate-12 sm:px-4 sm:py-1.5 sm:text-xs">
            {BUSINESS_CONFIG.location.serviceAreaLabel}
          </span>
        </div>

        {/* Oversized Lime-Green Background Display Wordmark (Screenshot 1 & 2) */}
        <div className="relative z-10 select-none text-center">
          <h1 className="font-display text-[3rem] font-bold leading-[0.9] tracking-tight text-[#A6F45B] sm:text-[6.2rem] md:text-[7.5rem] lg:text-[10.2rem]">
            {BUSINESS_CONFIG.brandName}
          </h1>

          {/* Small decorative lime 4-point sparkles */}
          <Sparkles
            className="pointer-events-none absolute -bottom-2 left-[10%] hidden h-6 w-6 text-[#A6F45B] sm:block"
            aria-hidden="true"
          />
          <Sparkles
            className="pointer-events-none absolute -bottom-2 right-[12%] hidden h-6 w-6 text-[#A6F45B] sm:block"
            aria-hidden="true"
          />
        </div>

        {/* Main Hero Row: Lower-Left Copy/CTA, Center Basket Visual, Lower-Right Floating Product Card */}
        <div className="relative z-20 mt-4 grid items-end gap-6 lg:-mt-10 lg:grid-cols-12">
          {/* Lower-Left Copy & Dark Green Pill CTA */}
          <div className="order-2 space-y-5 lg:order-1 lg:col-span-4 lg:pb-4">
            <p className="max-w-xs rounded-2xl bg-[#EAF7F1]/90 p-3.5 text-sm font-semibold leading-relaxed text-[#064E42] sm:text-base lg:rounded-none lg:bg-transparent lg:p-0 lg:font-medium lg:text-[#151515]">
              Your everyday favorites, groceries, food and beverages — conveniently available in one basket.
            </p>

            <div>
              <Link
                href="/shop"
                className="inline-flex min-h-[48px] items-center gap-3 rounded-full bg-[#064E42] pr-2 pl-6 text-sm font-bold text-white shadow-md transition hover:bg-[#075C49] active:scale-[0.98]"
              >
                <span>Shop Now</span>
                <span className="flex h-8 w-8 items-center justify-center rounded-full bg-white text-[#064E42]">
                  <ChevronRight className="h-4 w-4" aria-hidden="true" />
                </span>
              </Link>
            </div>
          </div>

          {/* Center-Foreground Transparent Floating Products (Product-only automated motion) */}
          <div className="order-1 flex justify-center lg:order-2 lg:col-span-5">
            <HeroProductShowcase />
          </div>

          {/* Lower-Right Floating Featured Product Card (Screenshot 1 & 2) */}
          <div className="order-3 flex justify-center lg:col-span-3 lg:justify-end">
            <Link
              href="/products/prod-rice-5kg"
              className="group w-full max-w-[230px] overflow-hidden rounded-2xl border border-white/70 bg-gradient-to-b from-[#E3F3FC] to-white p-3.5 shadow-lg transition hover:-translate-y-0.5 hover:shadow-xl"
            >
              <div className="relative mx-auto mb-3 aspect-[4/3] w-full overflow-hidden rounded-xl bg-white">
                <Image
                  src="/images/products/rice-5kg.jpg"
                  alt="Lal Qilla 507 Gold Basmati Rice 5 kg"
                  fill
                  sizes="220px"
                  className="object-contain p-1.5 transition-transform duration-300 group-hover:scale-105"
                />
              </div>
              <p className="text-sm font-bold text-[#151515]">
                Lal Qilla Basmati Rice (5 kg)
              </p>
              <div className="mt-1 flex items-baseline justify-between">
                <span className="tabular-nums text-base font-extrabold text-[#064E42]">
                  {formatNPR(featuredPrice)}
                </span>
                <span className="tabular-nums text-xs text-[#777777] line-through">
                  {formatNPR(featuredOriginal)}
                </span>
              </div>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
