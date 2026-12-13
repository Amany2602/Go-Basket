"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { ArrowUpRight, Pause, Play, Sparkles } from "lucide-react";
import { PRODUCTS } from "@/data/products";
import { getCategoryBySlug } from "@/data/categories";
import { formatNPR } from "@/lib/format";
import { BUSINESS_CONFIG } from "@/config/business";

const HERO_PRODUCT_IDS = [
  "prod-liquor-whisky",
  "prod-truffle-cake",
  "prod-black-oak",
  "prod-vanilla-cupcakes",
  "prod-khukuri-rum",
  "prod-kings-hill-wine",
  "prod-farm-eggs",
  "prod-milk-bread",
  "prod-pepsi-cold-drink",
  "prod-rice-5kg",
  "prod-chana-dal",
  "prod-nescafe-coffee",
  "prod-gorkha-beer",
  "prod-coca-cola",
  "prod-mineral-water",
  "prod-challenger-whisky",
] as const;

const VISIBLE_PRODUCT_COUNT = 6;

export function HeroProductShowcase() {
  const featuredProducts = HERO_PRODUCT_IDS.map((id) =>
    PRODUCTS.find((product) => product.id === id)
  ).filter((product) => product && product.available);
  const [rotationIndex, setRotationIndex] = useState(0);
  const [rotationPaused, setRotationPaused] = useState(false);
  const [interactionPaused, setInteractionPaused] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(true);

  useEffect(() => {
    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    const syncMotionPreference = () => setReducedMotion(mediaQuery.matches);
    syncMotionPreference();
    mediaQuery.addEventListener("change", syncMotionPreference);
    return () => mediaQuery.removeEventListener("change", syncMotionPreference);
  }, []);

  useEffect(() => {
    if (reducedMotion || rotationPaused || interactionPaused || featuredProducts.length <= VISIBLE_PRODUCT_COUNT) return;

    const intervalId = window.setInterval(() => {
      if (document.visibilityState === "visible") {
        setRotationIndex((current) => (current + 1) % featuredProducts.length);
      }
    }, 3000);

    return () => window.clearInterval(intervalId);
  }, [featuredProducts.length, interactionPaused, reducedMotion, rotationPaused]);

  const visibleProducts = Array.from(
    { length: Math.min(VISIBLE_PRODUCT_COUNT, featuredProducts.length) },
    (_, index) => featuredProducts[(rotationIndex + index) % featuredProducts.length]
  );

  return (
    <div className="relative mx-auto w-full max-w-[650px] py-5 sm:py-8">
      <div aria-hidden="true" className="pointer-events-none absolute inset-[8%] rounded-full bg-[radial-gradient(circle,rgba(255,201,169,.38),rgba(255,228,232,.2)_42%,transparent_72%)]" />
      <div aria-hidden="true" className="premium-twinkle absolute left-[13%] top-[19%] h-2 w-2 rounded-full bg-[#ff8b9d] shadow-[0_0_18px_5px_rgba(255,63,93,.25)]" />
      <div aria-hidden="true" className="premium-twinkle-delayed absolute right-[14%] bottom-[19%] h-1.5 w-1.5 rounded-full bg-[#f4c942] shadow-[0_0_16px_4px_rgba(244,201,66,.3)]" />
      <div aria-hidden="true" className="pointer-events-none absolute left-1/2 top-1/2 aspect-square w-[88%] -translate-x-1/2 -translate-y-1/2 rounded-full border border-white/80" />
      <div aria-hidden="true" className="pointer-events-none absolute left-1/2 top-1/2 aspect-square w-[70%] -translate-x-1/2 -translate-y-1/2 rounded-full border border-[#ffb3bf]/45" />
      <div className="absolute right-[8%] top-[5%] z-20 flex items-center gap-1.5 rounded-full border border-white/80 bg-white/75 px-3 py-1.5 text-[10px] font-bold uppercase tracking-[.14em] text-[#9b5363] shadow-sm backdrop-blur sm:right-[9%] sm:top-[3%] sm:text-[11px]">
        <Sparkles className="h-3.5 w-3.5 text-[#fa405d]" aria-hidden="true" /> Little luxuries
      </div>

      <div
        className="relative z-10 grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-3"
        onMouseEnter={() => setInteractionPaused(true)}
        onMouseLeave={() => setInteractionPaused(false)}
        onFocusCapture={() => setInteractionPaused(true)}
        onBlurCapture={(event) => {
          if (!event.currentTarget.contains(event.relatedTarget as Node | null)) {
            setInteractionPaused(false);
          }
        }}
        aria-label="Featured Go Basket products, rotating every three seconds"
      >
        {visibleProducts.map((product) => {
          if (!product) return null;
          const price = product.variants?.[0]?.price ?? product.price;
          const categoryLabel = product.category === "liquor"
            ? `${BUSINESS_CONFIG.compliance.liquorMinimumAge}+ · ${product.subcategory}`
            : getCategoryBySlug(product.category)?.shortName ?? "Store Pick";
          return (
            <Link
              key={product.id}
              href={`/products/${product.id}`}
              className={`group relative flex h-[166px] flex-col overflow-hidden rounded-[20px] border border-white/85 bg-white/95 p-2.5 shadow-[0_12px_30px_-24px_rgba(72,44,53,.35)] transition-[transform,border-color,box-shadow] duration-200 hover:-translate-y-1 hover:border-[#ff9bab] hover:shadow-[0_18px_36px_-24px_rgba(158,49,75,.24)] sm:h-[194px] sm:rounded-[24px] sm:p-3 md:h-[204px]`}
            >
              <div className="flex h-full flex-col">
              <div className="relative mb-2 flex min-h-0 flex-1 items-center justify-center overflow-hidden rounded-[14px] bg-[linear-gradient(145deg,#fff8f5,#fff0f3)] sm:rounded-[17px]">
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_70%,rgba(255,205,185,.35),transparent_60%)]" />
                <Image
                  src={product.image}
                  alt={product.name}
                  fill
                  sizes="(max-width: 640px) 42vw, (max-width: 1024px) 28vw, 180px"
                  loading={rotationIndex === 0 ? "eager" : "lazy"}
                  className="relative z-10 object-contain p-2 transition-transform duration-200 group-hover:scale-[1.04] sm:p-3"
                />
                <span className="absolute right-2 top-2 z-20 rounded-full border border-white/70 bg-white/85 px-2 py-1 text-[9px] font-bold text-[#ac5c6d] shadow-sm sm:text-[10px]">
                  {categoryLabel}
                </span>
              </div>
              <div className="flex items-center justify-between gap-1.5 px-0.5">
                <div className="min-w-0">
                  <p className="line-clamp-1 text-[10px] font-extrabold text-[#302b43] sm:text-xs">{product.name}</p>
                  <p className="mt-0.5 text-[10px] font-bold text-[#fa405d] sm:text-[11px]">{formatNPR(price)}</p>
                </div>
                <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#fff0f2] text-[#fa405d] transition group-hover:bg-[#fa405d] group-hover:text-white sm:h-8 sm:w-8">
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </span>
              </div>
              </div>
            </Link>
          );
        })}
      </div>
      <div className="relative z-10 mt-3 flex items-center justify-center gap-2 text-[#8b7780] sm:mt-4">
        <p className="text-center text-[10px] font-medium tracking-wide sm:text-xs">
          A rotating taste of what Go Basket brings to your door
        </p>
        {!reducedMotion && (
          <button
            type="button"
            onClick={() => setRotationPaused((paused) => !paused)}
            className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-white/80 bg-white/65 text-[#9b5363] transition hover:bg-white"
            aria-label={rotationPaused ? "Resume featured product rotation" : "Pause featured product rotation"}
            title={rotationPaused ? "Resume rotation" : "Pause rotation"}
          >
            {rotationPaused ? <Play className="h-3 w-3" aria-hidden="true" /> : <Pause className="h-3 w-3" aria-hidden="true" />}
          </button>
        )}
      </div>
    </div>
  );
}
