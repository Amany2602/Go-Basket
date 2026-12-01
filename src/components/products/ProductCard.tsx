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
    <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-[#EDF2EF] bg-white p-3.5 shadow-[0_6px_22px_-10px_rgba(8,122,88,0.14)] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#B8E3D2] hover:shadow-[0_12px_28px_-12px_rgba(8,122,88,0.22)]">
      <Link
        href={`/products/${product.id}`}
        className="relative mb-3 block aspect-[4/3] w-full overflow-hidden rounded-xl bg-white"
      >
        <ProductImage
          src={product.image}
          alt={product.name}
          priority={priority}
          className={`transition-transform duration-300 group-hover:scale-[1.04] ${
            !product.available ? "opacity-55 grayscale-[35%]" : ""
          }`}
        />

        {isRestrictedBlocked ? (
          <span className="absolute top-2 left-2 rounded-full bg-[#064E42] px-2.5 py-0.5 text-[10px] font-bold text-[#A6F45B]">
            21+ Preview
          </span>
        ) : product.isDemoData && product.badge ? (
          <span className="absolute top-2 left-2 rounded-full bg-[#EAF7F1] px-2.5 py-0.5 text-[10px] font-bold text-[#064E42]">
            {product.badge}
          </span>
        ) : null}

        {!product.available && (
          <span className="absolute inset-x-2 bottom-2 rounded-full bg-[#151515]/85 px-2.5 py-0.5 text-center text-[11px] font-semibold text-white">
            {copy.product.outOfStock}
          </span>
        )}
      </Link>

      <div className="flex flex-1 flex-col items-center text-center">
        <h3 className="text-sm font-bold leading-snug text-[#151515]">
          <Link
            href={`/products/${product.id}`}
            className="line-clamp-2 hover:text-[#087A58]"
          >
            {product.name}
          </Link>
        </h3>

        <p className="mt-0.5 text-[11px] font-medium text-[#777777]">
          {product.subcategory}
        </p>

        <div className="mt-2.5 flex flex-wrap items-baseline justify-center gap-x-1.5 gap-y-0.5">
          <span className="tabular-nums whitespace-nowrap text-base font-extrabold text-[#151515]">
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

        <div className="mt-auto w-full pt-3">
          {isRestrictedBlocked ? (
            <Link
              href={`/products/${product.id}`}
              className="inline-flex min-h-[40px] w-full items-center justify-center gap-1.5 rounded-full border border-[#B8E3D2] bg-[#EAF7F1] px-3 text-[11px] font-bold text-[#064E42] hover:bg-[#B8E3D2]/60"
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
              className="inline-flex min-h-[40px] w-full items-center justify-between rounded-full bg-[#064E42] px-1.5 text-white shadow-xs"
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
              className="inline-flex min-h-[40px] w-full items-center justify-center gap-1.5 rounded-full bg-[#F3F5F4] px-3 text-xs font-bold text-[#151515] transition hover:bg-[#087A58] hover:text-white active:scale-[0.98]"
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
