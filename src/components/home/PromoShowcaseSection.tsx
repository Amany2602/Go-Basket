import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ChevronRight } from "lucide-react";
import { BUSINESS_CONFIG } from "@/config/business";

export function PromoShowcaseSection() {
  const { promoBanner, promoCards } = BUSINESS_CONFIG;

  return (
    <section
      id="featured-promos"
      className="mx-auto max-w-7xl space-y-6 px-4 py-8 sm:px-6 sm:py-10"
    >
      {/* Large Horizontal Sky-Blue & Mint Promotional Banner (Screenshot 4) */}
      <div className="relative overflow-hidden rounded-[28px] bg-gradient-to-r from-[#DCEEF9] via-[#E8F6F1] to-[#D9F2E7] p-6 shadow-sm sm:p-10">
        <div className="grid items-center gap-8 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <div className="relative mx-auto aspect-[4/3] w-full max-w-md overflow-hidden rounded-2xl border-4 border-white/80 bg-white shadow-lg">
              <Image
                src="/images/hero-basket.jpg"
                alt="Fresh produce, groceries, bread, and everyday essentials from Go Basket"
                fill
                loading="lazy"
                sizes="(max-width: 1024px) 100vw, 45vw"
                className="object-cover"
              />
            </div>
          </div>

          <div className="space-y-4 lg:col-span-6">
            <h2 className="heading-balance text-3xl font-extrabold leading-tight tracking-tight text-[#151515] sm:text-4xl">
              <span className="block">{promoBanner.headlineTop}</span>
              <span className="block">{promoBanner.headlineBottom}</span>
            </h2>
            <p className="max-w-md text-sm leading-relaxed text-[#5E6461] sm:text-base">
              {promoBanner.description}
            </p>
            <div className="pt-1">
              <Link
                href={promoBanner.ctaHref}
                className="inline-flex min-h-[46px] items-center gap-3 rounded-full bg-[#151515] pr-2 pl-6 text-sm font-bold text-white shadow-sm transition hover:bg-[#064E42]"
              >
                <span>{promoBanner.ctaLabel}</span>
                <span className="flex h-8 w-8 items-center justify-center rounded-full bg-white text-[#151515]">
                  <ChevronRight className="h-4 w-4" aria-hidden="true" />
                </span>
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Three Equal-Width Gradient Promotional Cards (Screenshot 4) */}
      <div className="grid gap-5 md:grid-cols-3">
        {promoCards.map((card) => (
          <Link
            key={card.id}
            href={card.href}
            className={`group flex flex-col justify-between overflow-hidden rounded-[24px] p-6 shadow-sm transition-all duration-200 hover:-translate-y-1 hover:shadow-lg ${card.gradientClass}`}
          >
            <h3
              className={`heading-balance text-lg font-extrabold uppercase leading-snug tracking-tight sm:text-xl ${card.textClass}`}
            >
              {card.title}
            </h3>

            <div className="my-5 flex justify-center">
              <div className="relative h-40 w-44 overflow-hidden rounded-[36%_64%_58%_42%/44%_42%_58%_56%] border-4 border-white/80 bg-white shadow-md transition-transform duration-300 group-hover:scale-105">
                <Image
                  src={card.image}
                  alt={card.title}
                  fill
                  loading="lazy"
                  sizes="200px"
                  className="object-cover"
                />
              </div>
            </div>

            <div className="flex items-end justify-between gap-3">
              <p className="text-xs font-medium leading-relaxed text-[#151515]/90 sm:text-sm">
                {card.description}
              </p>
              <span
                className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#151515] text-white transition-transform group-hover:translate-x-0.5"
                aria-hidden="true"
              >
                <ArrowRight className="h-4 w-4" />
              </span>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}
