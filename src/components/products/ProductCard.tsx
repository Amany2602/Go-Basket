"use client";

import Link from "next/link";
import { Lock, Minus, Plus } from "lucide-react";
import { BUSINESS_CONFIG } from "@/config/business";
import { useBasket, buildBasketKey } from "@/context/BasketContext";
import { getCopy } from "@/data/i18n";
import { isProductPurchasable } from "@/data/products";
import { formatNPR } from "@/lib/format";
import { ProductImage } from "@/components/products/ProductImage";
import type { Product } from "@/types";

interface ProductCardProps {
  product: Product;
  priority?: boolean;
}

export function ProductCard({ product, priority = false }: ProductCardProps) {
  const { addItem, updateQuantity, getItemQuantity } = useBasket();
  const copy = getCopy("en");

  const defaultVariant = product.variants?.[0];
  const activePrice = defaultVariant ? defaultVariant.price : product.price;
  const activeOriginalPrice = defaultVariant
    ? defaultVariant.originalPrice
    : product.originalPrice;
  const basketKey = buildBasketKey(product.id, defaultVariant?.id);
  const qtyInBasket = getItemQuantity(product.id, defaultVariant?.id);

  const isRestrictedBlocked =
    (product.category === "liquor" || product.restrictedCategory) &&
    !BUSINESS_CONFIG.compliance.liquorSalesApproved;
  const purchasable = isProductPurchasable(product);

  const hasDiscount =
    typeof activeOriginalPrice === "number" && activeOriginalPrice > activePrice;

  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-[24px] border border-[#ece8e6] bg-white p-3 shadow-[0_8px_26px_-18px_rgba(48,43,67,.3)] transition-[transform,border-color,box-shadow] duration-200 hover:-translate-y-1 hover:border-[#efb2bd] hover:shadow-[0_20px_38px_-22px_rgba(120,54,68,.25)] sm:p-4">
      <Link
        href={`/products/${product.id}`}
        className="relative mb-3 block aspect-square w-full overflow-hidden rounded-[18px] bg-[linear-gradient(145deg,#fbf9f6,#fff1f2)]"
      >
        <ProductImage
          src={product.image}
          alt={product.name}
          priority={priority}
          className={`transition-transform duration-500 group-hover:scale-[1.07] ${
            !product.available ? "opacity-55 grayscale-[35%]" : ""
          }`}
        />

        {isRestrictedBlocked ? (
          <span className="absolute top-2 left-2 rounded-full bg-[#C92343] px-2.5 py-0.5 text-[10px] font-bold text-[#FFE1E6]">
            21+ Preview
          </span>
        ) : product.isDemoData && product.badge ? (
          <span className="absolute top-2 left-2 rounded-full bg-[#FFF0F2] px-2.5 py-0.5 text-[10px] font-bold text-[#C92343]">
            {product.badge}
          </span>
        ) : null}

        {product.category === "liquor" && !isRestrictedBlocked && (
          <span className="absolute top-2 right-2 rounded-full border border-white/80 bg-white/90 px-2 py-1 text-[9px] font-extrabold text-[#C92343] shadow-sm">
            {BUSINESS_CONFIG.compliance.liquorMinimumAge}+
          </span>
        )}

        {!product.available && (
          <span className="absolute inset-x-2 bottom-2 rounded-full bg-[#151515]/85 px-2.5 py-0.5 text-center text-[11px] font-semibold text-white">
            {copy.product.outOfStock}
          </span>
        )}
      </Link>

      <div className="flex flex-1 flex-col items-start text-left">
        <p className="mb-1 text-[9px] font-extrabold uppercase tracking-[.13em] text-[#a2747c] sm:text-[10px]">
          {product.subcategory}
        </p>
        <h3 className="min-h-9 text-[13px] font-extrabold leading-snug text-[#302b43] sm:text-sm">
          <Link
            href={`/products/${product.id}`}
            className="line-clamp-2 hover:text-[#FF3F5D]"
          >
            {product.name}
          </Link>
        </h3>

        <div className="mt-auto w-full border-t border-[#f0ecea] pt-2.5">
          <div className="flex flex-wrap items-baseline gap-x-1.5 gap-y-0.5">
          <span className="tabular-nums whitespace-nowrap text-base font-extrabold text-[#302b43]">
            {formatNPR(activePrice)}
          </span>
          <span className="whitespace-nowrap text-xs font-medium text-[#777777]">
            / {defaultVariant ? defaultVariant.label : product.unitLabel}
          </span>
          {hasDiscount && activeOriginalPrice && (
            <span className="tabular-nums whitespace-nowrap text-xs text-[#777777] line-through">
              {formatNPR(activeOriginalPrice)}
            </span>
          )}
          </div>
        </div>

        <div className="w-full pt-3">
          {isRestrictedBlocked ? (
            <Link
              href={`/products/${product.id}`}
              className="inline-flex min-h-[40px] w-full items-center justify-center gap-1.5 rounded-full border border-[#FFD1DA] bg-[#FFF0F2] px-3 text-[11px] font-bold text-[#C92343] hover:bg-[#FFD1DA]/60"
            >
              <Lock className="h-3 w-3 shrink-0" aria-hidden="true" />
              <span>Licensing Pending (21+)</span>
            </Link>
          ) : !purchasable ? (
            <button
              type="button"
              disabled
              className="min-h-[40px] w-full rounded-full bg-[#F7F8F7] px-3 text-xs font-semibold text-[#777777] cursor-not-allowed"
            >
              {copy.product.unavailable}
            </button>
          ) : qtyInBasket > 0 ? (
            <div
              className="inline-flex min-h-[40px] w-full items-center justify-between rounded-full bg-[#C92343] px-1.5 text-white shadow-xs"
              role="group"
              aria-label={`Quantity controls for ${product.name}`}
            >
              <button
                type="button"
                onClick={() => updateQuantity(basketKey, qtyInBasket - 1)}
                className="flex h-[34px] w-[34px] items-center justify-center rounded-full border border-white/25 hover:bg-white/15 active:scale-95 transition"
                aria-label={`${copy.product.decreaseQty} of ${product.name}`}
              >
                <Minus className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
              <span
                className="tabular-nums text-xs font-bold text-white"
                aria-live="polite"
              >
                {qtyInBasket}
              </span>
              <button
                type="button"
                onClick={() => updateQuantity(basketKey, qtyInBasket + 1)}
                className="flex h-[34px] w-[34px] items-center justify-center rounded-full border border-white/25 hover:bg-white/15 active:scale-95 transition"
                aria-label={`${copy.product.increaseQty} of ${product.name}`}
              >
                <Plus className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            </div>
          ) : (
            <button
              type="button"
              onClick={() => addItem(product, defaultVariant, 1)}
              className="inline-flex min-h-[42px] w-full items-center justify-center gap-1.5 rounded-full bg-[#FFF0F2] px-3 text-xs font-extrabold text-[#C92343] transition hover:bg-[#C92343] hover:text-white active:scale-[0.98]"
            >
              <Plus className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span>Add to Basket</span>
            </button>
          )}
        </div>
      </div>
    </article>
  );
}
