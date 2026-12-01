import Image from "next/image";
import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { BUSINESS_CONFIG } from "@/config/business";

export function FinalBasketBanner() {
  const { finalBanner } = BUSINESS_CONFIG;

  return (
    <section className="mx-auto max-w-7xl px-4 pt-6 pb-14 sm:px-6">
      <div className="overflow-hidden rounded-[28px] bg-gradient-to-r from-[#DCEEF9] via-[#EAF7F1] to-[#D9F2E7] p-6 shadow-sm sm:p-10 lg:p-12">
        <div className="grid items-center gap-8 lg:grid-cols-12">
          <div className="space-y-4 lg:col-span-6">
            <h2 className="heading-balance text-3xl font-extrabold leading-tight tracking-tight text-[#151515] sm:text-4xl">
              {finalBanner.headline}
            </h2>
            <p className="max-w-md text-sm leading-relaxed text-[#5E6461] sm:text-base">
              {finalBanner.description}
            </p>
            <div className="pt-2">
              <Link
                href={finalBanner.ctaHref}
                className="inline-flex min-h-[48px] items-center gap-3 rounded-full bg-[#064E42] pr-2 pl-6 text-sm font-bold text-white shadow-sm transition hover:bg-[#087A58]"
              >
                <span>{finalBanner.ctaLabel}</span>
                <span className="flex h-8 w-8 items-center justify-center rounded-full bg-white text-[#064E42]">
                  <ChevronRight className="h-4 w-4" aria-hidden="true" />
                </span>
              </Link>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="relative mx-auto aspect-[4/3] w-full max-w-md overflow-hidden rounded-2xl border-4 border-white/80 bg-white shadow-xl">
              <Image
                src="/images/hero-basket.jpg"
                alt="Overflowing Go Basket shopping basket with groceries and bakery products"
                fill
                loading="lazy"
                sizes="(max-width: 1024px) 100vw, 45vw"
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
