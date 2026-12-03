"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { formatNPR } from "@/lib/format";

interface HeroProductItem {
  id: string;
  name: string;
  categoryLabel: string;
  price: number;
  image: string;
  floatClass: string;
  sizeClass: string;
  href: string;
}

const HERO_PRODUCTS: HeroProductItem[] = [
  {
    id: "prod-current-sticks",
    name: "Current Sticks",
    categoryLabel: "Snacks & Noodles",
    price: 50,
    image: "/images/hero-products/current.png",
    floatClass: "animate-hero-float-a",
    sizeClass: "h-28 w-24 sm:h-36 sm:w-28 lg:h-40 lg:w-32",
    href: "/products/prod-current-sticks",
  },
  {
    id: "prod-liquor-whisky",
    name: "Old Durbar Whisky",
    categoryLabel: "Liquor & Drinks",
    price: 2775,
    image: "/images/hero-products/whisky-bottle.png",
    floatClass: "animate-hero-float-b",
    sizeClass: "h-36 w-20 sm:h-44 sm:w-24 lg:h-48 lg:w-28",
    href: "/products/prod-liquor-whisky",
  },
  {
    id: "prod-butter-croissant",
    name: "Butter Croissants",
    categoryLabel: "Fresh Bakery",
    price: 160,
    image: "/images/hero-products/croissant.png",
    floatClass: "animate-hero-float-c",
    sizeClass: "h-24 w-36 sm:h-28 sm:w-44 lg:h-32 lg:w-48",
    href: "/products/prod-butter-croissant",
  },
  {
    id: "prod-farm-eggs",
    name: "Farm Fresh Eggs",
    categoryLabel: "Daily Essentials",
    price: 210,
    image: "/images/hero-products/farm-eggs.png",
    floatClass: "animate-hero-float-a",
    sizeClass: "h-24 w-32 sm:h-28 sm:w-40 lg:h-32 lg:w-44",
    href: "/products/prod-farm-eggs",
  },
  {
    id: "prod-pepsi-cold-drink",
    name: "Pepsi Chilled",
    categoryLabel: "Drinks & Tea",
    price: 50,
    image: "/images/hero-products/pepsi.png",
    floatClass: "animate-hero-float-b",
    sizeClass: "h-32 w-16 sm:h-40 sm:w-20 lg:h-44 lg:w-24",
    href: "/products/prod-pepsi-cold-drink",
  },
];

/**
 * Spatial depth positions arranged directly over the hero emerald-mint gradient.
 * Slot 0 stays prominently centered in front; slots 1–4 orbit smoothly around it.
 */
const SLOT_TRANSFORMS = [
  // Slot 0: Center spotlight
  {
    wrapper:
      "left-1/2 top-1/2 -translate-x-1/2 -translate-y-[46%] scale-110 z-30 opacity-100",
    shadow: "drop-shadow-[0_22px_26px_rgba(6,78,66,0.42)]",
  },
  // Slot 1: Upper-left floating
  {
    wrapper:
      "left-[14%] sm:left-[18%] top-[24%] -translate-x-1/2 -translate-y-1/2 scale-[0.78] -rotate-6 z-20 opacity-95",
    shadow: "drop-shadow-[0_14px_18px_rgba(6,78,66,0.3)]",
  },
  // Slot 2: Upper-right floating
  {
    wrapper:
      "left-[86%] sm:left-[82%] top-[24%] -translate-x-1/2 -translate-y-1/2 scale-[0.8] rotate-6 z-20 opacity-95",
    shadow: "drop-shadow-[0_14px_18px_rgba(6,78,66,0.3)]",
  },
  // Slot 3: Lower-left floating
  {
    wrapper:
      "left-[16%] sm:left-[20%] top-[74%] -translate-x-1/2 -translate-y-1/2 scale-[0.76] rotate-3 z-20 opacity-90",
    shadow: "drop-shadow-[0_12px_16px_rgba(6,78,66,0.28)]",
  },
  // Slot 4: Lower-right floating
  {
    wrapper:
      "left-[84%] sm:left-[80%] top-[74%] -translate-x-1/2 -translate-y-1/2 scale-[0.76] -rotate-3 z-20 opacity-90",
    shadow: "drop-shadow-[0_12px_16px_rgba(6,78,66,0.28)]",
  },
] as const;

export function HeroProductShowcase() {
  const [spotlightIndex, setSpotlightIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    if (isPaused) return;

    const timer = window.setInterval(() => {
      if (
        typeof window !== "undefined" &&
        window.matchMedia("(prefers-reduced-motion: reduce)").matches
      ) {
        return;
      }
      setSpotlightIndex((prev) => (prev + 1) % HERO_PRODUCTS.length);
    }, 3200);

    return () => window.clearInterval(timer);
  }, [isPaused]);

  const activeProduct = HERO_PRODUCTS[spotlightIndex];

  return (
    <div
      className="relative mx-auto flex h-[270px] w-full max-w-lg flex-col items-center justify-center select-none sm:h-[320px] lg:h-[345px]"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      onFocusCapture={() => setIsPaused(true)}
      onBlurCapture={() => setIsPaused(false)}
      aria-label="Featured floating products"
    >
      {/* Subtle lime/mint ambient glow blending behind the center spotlight product */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-1/2 h-48 w-48 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#A6F45B]/25 blur-3xl sm:h-60 sm:w-60"
      />

      {/* Transparent cutout product items orbiting seamlessly over the hero gradient */}
      <div className="relative h-full w-full">
        {HERO_PRODUCTS.map((product, idx) => {
          const total = HERO_PRODUCTS.length;
          const slotIndex = (idx - spotlightIndex + total) % total;
          const slot = SLOT_TRANSFORMS[slotIndex];
          const isSpotlight = slotIndex === 0;

          return (
            <Link
              key={product.id}
              href={product.href}
              aria-label={`View ${product.name} (${formatNPR(product.price)})`}
              className={`group absolute block rounded-full transition-all duration-700 ease-out focus-visible:ring-2 focus-visible:ring-[#A6F45B] ${slot.wrapper}`}
            >
              <div
                className={`relative ${product.floatClass} ${product.sizeClass} transition-transform duration-300 group-hover:scale-105`}
              >
                <Image
                  src={product.image}
                  alt={product.name}
                  fill
                  priority
                  sizes="(max-width: 640px) 150px, 200px"
                  className={`object-contain ${slot.shadow}`}
                />
              </div>

              {isSpotlight && (
                <span className="pointer-events-none absolute -bottom-5 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full bg-[#064E42]/90 px-3 py-1 text-[11px] font-bold tracking-tight text-[#EAF7F1] shadow-md backdrop-blur-sm">
                  {product.name} ·{" "}
                  <span className="text-[#A6F45B] tabular-nums">
                    {formatNPR(product.price)}
                  </span>
                </span>
              )}
            </Link>
          );
        })}
      </div>

      {/* Minimal dot controls to manually spotlight any product */}
      <div
        className="relative z-30 mt-2 flex items-center gap-1.5"
        role="tablist"
        aria-label="Select featured hero product"
      >
        {HERO_PRODUCTS.map((product, idx) => {
          const isActive = idx === spotlightIndex;
          return (
            <button
              key={product.id}
              type="button"
              role="tab"
              aria-selected={isActive}
              aria-label={`Spotlight ${product.name}`}
              onClick={() => setSpotlightIndex(idx)}
              className={`h-1.5 rounded-full transition-all duration-300 cursor-pointer ${
                isActive
                  ? "w-6 bg-[#064E42]"
                  : "w-1.5 bg-[#064E42]/30 hover:bg-[#064E42]/60"
              }`}
            />
          );
        })}
        <span className="sr-only">Currently featuring {activeProduct.name}</span>
      </div>
    </div>
  );
}
