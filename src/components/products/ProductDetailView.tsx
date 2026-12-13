"use client";

import { useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  CheckCircle2,
  Lock,
  MessageCircle,
  Minus,
  Plus,
  ShieldAlert,
  ShoppingBasket,
  Truck,
} from "lucide-react";
import { BUSINESS_CONFIG } from "@/config/business";
import { useBasket } from "@/context/BasketContext";
import { getCategoryBySlug } from "@/data/categories";
import { getCopy } from "@/data/i18n";
import { isProductPurchasable } from "@/data/products";
import { formatNPR } from "@/lib/format";
import { buildProductInquiryUrl } from "@/lib/whatsapp";
import { ProductImage } from "@/components/products/ProductImage";
import { ProductCard } from "@/components/products/ProductCard";
import type { Product, ProductVariant } from "@/types";

interface ProductDetailViewProps {
  product: Product;
  relatedProducts: readonly Product[];
}

export function ProductDetailView({
  product,
  relatedProducts,
}: ProductDetailViewProps) {
  const { addItem, openDrawer, getItemQuantity } = useBasket();
  const copy = getCopy("en");
  const category = getCategoryBySlug(product.category);

  const [selectedVariant, setSelectedVariant] = useState<ProductVariant | undefined>(
    product.variants?.[0]
  );
  const [quantity, setQuantity] = useState(1);

  const activePrice = selectedVariant ? selectedVariant.price : product.price;
  const activeOriginalPrice = selectedVariant
    ? selectedVariant.originalPrice
    : product.originalPrice;
  const hasDiscount =
    typeof activeOriginalPrice === "number" && activeOriginalPrice > activePrice;

  const isRestrictedBlocked =
    (product.category === "liquor" || product.restrictedCategory) &&
    !BUSINESS_CONFIG.compliance.liquorSalesApproved;
  const purchasable = isProductPurchasable(product);
  const qtyAlreadyInBasket = getItemQuantity(product.id, selectedVariant?.id);

  const handleAdd = () => {
    if (!purchasable) return;
    addItem(product, selectedVariant, quantity);
    setQuantity(1);
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 sm:py-10">
      <nav aria-label="Breadcrumb" className="mb-6 text-xs text-[#777777]">
        <ol className="flex flex-wrap items-center gap-2">
          <li>
            <Link href="/" className="hover:text-[#FF3F5D] hover:underline">
              Home
            </Link>
          </li>
          <li aria-hidden="true">/</li>
          {category && (
            <>
              <li>
                <Link
                  href={`/categories/${category.slug}`}
                  className="hover:text-[#FF3F5D] hover:underline"
                >
                  {category.shortName}
                </Link>
              </li>
              <li aria-hidden="true">/</li>
            </>
          )}
          <li className="font-bold text-[#151515]">{product.name}</li>
        </ol>
      </nav>

      <div className="grid gap-8 rounded-3xl border border-[#E6ECE9] bg-white p-5 shadow-xs sm:p-8 lg:grid-cols-12 lg:gap-10">
        <div className="lg:col-span-6">
          <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl border border-[#E6ECE9] bg-[#F7F8F7]">
            <ProductImage
              src={product.image}
              alt={product.name}
              priority
              className={!product.available ? "opacity-65 grayscale-[25%]" : ""}
            />
            {hasDiscount && activeOriginalPrice && (
              <span className="absolute top-3 left-3 rounded-full bg-[#FFE1E6] px-3.5 py-1 text-xs font-extrabold text-[#C92343]">
                Save {formatNPR(activeOriginalPrice - activePrice)}
              </span>
            )}
          </div>
        </div>

        <div className="flex flex-col lg:col-span-6">
          <div className="mb-2 flex flex-wrap items-center gap-2">
            {category && (
              <Link
                href={`/categories/${category.slug}`}
                className="rounded-full bg-[#FFF0F2] px-3.5 py-1 text-xs font-bold text-[#C92343] hover:bg-[#FFD1DA]"
              >
                {category.name}
              </Link>
            )}
            <span className="rounded-full border border-[#E6ECE9] bg-white px-3 py-1 text-xs font-semibold text-[#777777]">
              {product.subcategory}
            </span>
            <span
              className={`inline-flex items-center gap-1 rounded-full px-3 py-1 text-xs font-bold ${
                isRestrictedBlocked
                  ? "bg-[#FFF0F2] text-[#C92343]"
                  : product.available
                    ? "bg-[#FFF0F2] text-[#FF3F5D]"
                    : "bg-[#FCE8E6] text-[#C62828]"
              }`}
            >
              {isRestrictedBlocked ? (
                <>
                  <Lock className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>21+ Compliance Pending</span>
                </>
              ) : (
                <>
                  <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{product.available ? copy.product.inStock : copy.product.outOfStock}</span>
                </>
              )}
            </span>
          </div>

          <h1 className="text-2xl font-extrabold tracking-tight text-[#151515] sm:text-3xl">
            {product.name}
          </h1>

          <p className="mt-1 text-sm font-medium text-[#777777]">
            Size / Unit: {selectedVariant ? selectedVariant.label : product.unitLabel}
          </p>

          <div className="mt-4 flex items-baseline gap-3">
            <span className="tabular-nums text-3xl font-extrabold text-[#151515]">
              {formatNPR(activePrice)}
            </span>
            {hasDiscount && activeOriginalPrice && (
              <span className="tabular-nums text-base text-[#777777] line-through">
                {formatNPR(activeOriginalPrice)}
              </span>
            )}
          </div>

          <p className="mt-4 text-sm leading-relaxed text-[#151515]/85 sm:text-base">
            {product.description}
          </p>

          {product.category === "liquor" && (
            <p className="mt-4 rounded-2xl border border-[#f0d5d8] bg-[#fff7f7] px-4 py-3 text-xs leading-5 text-[#70515a]">
              <strong className="text-[#C92343]">{BUSINESS_CONFIG.compliance.liquorMinimumAge}+ only.</strong>{" "}
              Age confirmation is required at checkout and may be verified at delivery.
            </p>
          )}

          {isRestrictedBlocked && (
            <div className="mt-5 flex items-start gap-3 rounded-2xl border border-[#FFD1DA] bg-[#FFF0F2] p-4 text-xs leading-relaxed text-[#C92343]">
              <ShieldAlert className="mt-0.5 h-5 w-5 shrink-0 text-[#FF3F5D]" aria-hidden="true" />
              <div>
                <p className="font-bold">Online Ordering Disabled Until Licensing Approval</p>
                <p className="mt-0.5">
                  {BUSINESS_CONFIG.compliance.liquorPendingNotice}
                </p>
              </div>
            </div>
          )}

          {product.variants && product.variants.length > 0 && (
            <div className="mt-6">
              <p className="mb-2 text-xs font-bold uppercase tracking-wider text-[#777777]">
                Select Option
              </p>
              <div
                className="flex flex-wrap gap-2.5"
                role="radiogroup"
                aria-label="Product options"
              >
                {product.variants.map((variant) => {
                  const selected = selectedVariant?.id === variant.id;
                  return (
                    <button
                      key={variant.id}
                      type="button"
                      role="radio"
                      aria-checked={selected}
                      onClick={() => setSelectedVariant(variant)}
                      className={`min-h-[44px] rounded-2xl border px-4 py-2 text-left text-sm transition ${
                        selected
                          ? "border-[#FF3F5D] bg-[#FFF0F2] font-extrabold text-[#C92343]"
                          : "border-[#E6ECE9] bg-white font-medium text-[#151515] hover:border-[#FF3F5D]"
                      }`}
                    >
                      <span className="block">{variant.label}</span>
                      <span className="tabular-nums text-xs text-[#FF3F5D]">
                        {formatNPR(variant.price)}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {!isRestrictedBlocked && (
            <div className="mt-6 flex flex-wrap items-center gap-3">
              <div className="inline-flex min-h-[48px] items-center rounded-full border border-[#E6ECE9] bg-[#F7F8F7]">
                <button
                  type="button"
                  onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                  disabled={!purchasable || quantity <= 1}
                  className="flex h-[48px] w-[44px] items-center justify-center rounded-l-full text-[#151515] hover:bg-[#FFF0F2] disabled:opacity-40"
                  aria-label={copy.product.decreaseQty}
                >
                  <Minus className="h-4 w-4" aria-hidden="true" />
                </button>
                <span className="tabular-nums min-w-[36px] text-center text-base font-extrabold text-[#151515]">
                  {quantity}
                </span>
                <button
                  type="button"
                  onClick={() => setQuantity((q) => Math.min(20, q + 1))}
                  disabled={!purchasable}
                  className="flex h-[48px] w-[44px] items-center justify-center rounded-r-full text-[#151515] hover:bg-[#FFF0F2] disabled:opacity-40"
                  aria-label={copy.product.increaseQty}
                >
                  <Plus className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>

              <button
                type="button"
                disabled={!purchasable}
                onClick={handleAdd}
                className="inline-flex min-h-[48px] flex-1 items-center justify-center gap-2 rounded-full bg-[#C92343] px-6 text-sm font-bold text-white transition hover:bg-[#FF3F5D] disabled:cursor-not-allowed disabled:bg-[#E6ECE9] disabled:text-[#777777]"
              >
                <ShoppingBasket className="h-5 w-5" aria-hidden="true" />
                <span>
                  {purchasable
                    ? `${copy.product.addToBasket} • ${formatNPR(activePrice * quantity)}`
                    : copy.product.outOfStock}
                </span>
              </button>
            </div>
          )}

          {qtyAlreadyInBasket > 0 && (
            <div className="mt-3 flex items-center justify-between rounded-2xl bg-[#FFF0F2] px-4 py-2.5 text-xs font-semibold text-[#C92343]">
              <span>
                You already have <strong>{qtyAlreadyInBasket}</strong> of this option in your basket.
              </span>
              <button
                type="button"
                onClick={openDrawer}
                className="font-extrabold underline hover:text-[#FF3F5D]"
              >
                View Basket
              </button>
            </div>
          )}

          <div className="mt-6 space-y-3 border-t border-[#E6ECE9] pt-5 text-xs text-[#777777]">
            <div className="flex items-start gap-2.5">
              <Truck className="mt-0.5 h-4 w-4 shrink-0 text-[#FF3F5D]" aria-hidden="true" />
              <span>{BUSINESS_CONFIG.delivery.feeDisclosureNote}</span>
            </div>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              {!isRestrictedBlocked && (
                <a
                  href={buildProductInquiryUrl(
                    product.name,
                    selectedVariant?.label ?? product.unitLabel
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-[#E6ECE9] bg-[#F7F8F7] px-4 text-xs font-bold text-[#151515] hover:border-[#FF3F5D]"
                >
                  <MessageCircle className="h-4 w-4 text-[#FF3F5D]" aria-hidden="true" />
                  <span>Ask about this item on WhatsApp</span>
                </a>
              )}

              <Link
                href="/shop"
                className="inline-flex min-h-[44px] items-center gap-1.5 text-xs font-bold text-[#FF3F5D] hover:underline"
              >
                <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Back to all products</span>
              </Link>
            </div>
          </div>
        </div>
      </div>

      {relatedProducts.length > 0 && (
        <section className="mt-12">
          <h2 className="mb-5 text-xl font-extrabold text-[#151515] sm:text-2xl">
            More from {category?.name ?? "Go Basket"}
          </h2>
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
            {relatedProducts.map((item) => (
              <ProductCard key={item.id} product={item} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
