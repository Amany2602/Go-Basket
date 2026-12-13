"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import {
  ArrowRight,
  Minus,
  Plus,
  ShoppingBasket,
  Trash2,
  X,
} from "lucide-react";
import { useBasket } from "@/context/BasketContext";
import { getCopy } from "@/data/i18n";
import { formatNPR } from "@/lib/format";
import { ProductImage } from "@/components/products/ProductImage";

export function BasketDrawer() {
  const {
    items,
    totalItems,
    subtotal,
    deliveryFee,
    total,
    isDrawerOpen,
    closeDrawer,
    updateQuantity,
    removeItem,
    clearBasket,
  } = useBasket();

  const copy = getCopy("en");
  const dialogRef = useRef<HTMLDialogElement>(null);
  const pointerDownOutside = useRef(false);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (isDrawerOpen && !dialog.open) {
      dialog.showModal();
    } else if (!isDrawerOpen && dialog.open) {
      dialog.close();
    }
  }, [isDrawerOpen]);

  const isOutsideDialog = (e: React.PointerEvent<HTMLDialogElement>) => {
    const dialog = dialogRef.current;
    if (!dialog) return false;
    const rect = dialog.getBoundingClientRect();
    return (
      e.clientX < rect.left ||
      e.clientX > rect.right ||
      e.clientY < rect.top ||
      e.clientY > rect.bottom
    );
  };

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby="basket-drawer-title"
      onClose={() => closeDrawer()}
      onCancel={(e) => {
        e.preventDefault();
        closeDrawer();
      }}
      onPointerDown={(e) => {
        pointerDownOutside.current = isOutsideDialog(e);
      }}
      onPointerUp={(e) => {
        if (pointerDownOutside.current && isOutsideDialog(e)) {
          closeDrawer();
        }
        pointerDownOutside.current = false;
      }}
      className="m-0 ml-auto h-[100dvh] max-h-none w-full max-w-md border-l border-[#E6ECE9] bg-[#F7F8F7] p-0 text-[#151515] shadow-2xl"
    >
      <div className="flex h-full flex-col">
        {/* Drawer Header */}
        <div className="flex items-center justify-between border-b border-[#E92F50] bg-[#FF3F5D] px-5 py-4 text-white">
          <div className="flex items-center gap-2.5">
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#FFE1E6] text-[#C92343]">
              <ShoppingBasket className="h-5 w-5" aria-hidden="true" />
            </span>
            <div>
              <h1 id="basket-drawer-title" className="text-base font-bold text-white">
                {copy.basket.title}
              </h1>
              <p className="text-xs text-[#FFF0F2]">
                {totalItems} {totalItems === 1 ? "item" : "items"} in basket
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={closeDrawer}
            className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/20 bg-[#C92343] text-white hover:bg-white/15"
            aria-label="Close shopping basket"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        {/* Drawer Content */}
        <div className="flex-1 overflow-y-auto px-5 py-4">
          {items.length === 0 ? (
            <div className="flex h-full flex-col items-center justify-center py-12 text-center">
              <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-[#FFF0F2] text-[#FF3F5D]">
                <ShoppingBasket className="h-8 w-8" aria-hidden="true" />
              </div>
              <h2 className="mb-2 text-lg font-extrabold text-[#151515]">
                {copy.basket.emptyTitle}
              </h2>
              <p className="mb-6 max-w-xs text-sm text-[#777777]">
                {copy.basket.emptyBody}
              </p>
              <Link
                href="/shop"
                onClick={closeDrawer}
                className="inline-flex min-h-[46px] items-center gap-2 rounded-full bg-[#C92343] px-6 text-sm font-bold text-white hover:bg-[#FF3F5D]"
              >
                <span>{copy.nav.continueShopping}</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          ) : (
            <div className="space-y-3">
              <div className="flex justify-end">
                <button
                  type="button"
                  onClick={() => clearBasket()}
                  className="text-xs font-semibold text-[#777777] underline hover:text-[#C62828]"
                >
                  {copy.basket.clearBasket}
                </button>
              </div>
              <ul className="space-y-3">
                {items.map((item) => (
                  <li
                    key={item.key}
                    className="flex gap-3 rounded-2xl border border-[#E6ECE9] bg-white p-3"
                  >
                    <div className="relative h-20 w-20 shrink-0 overflow-hidden rounded-xl bg-[#F7F8F7]">
                      <ProductImage src={item.image} alt={item.name} />
                    </div>
                    <div className="flex min-w-0 flex-1 flex-col justify-between">
                      <div className="flex items-start justify-between gap-2">
                        <div className="min-w-0">
                          <Link
                            href={`/products/${item.productId}`}
                            onClick={closeDrawer}
                            className="line-clamp-2 text-sm font-bold text-[#151515] hover:text-[#FF3F5D]"
                          >
                            {item.name}
                          </Link>
                          <p className="text-xs text-[#777777]">
                            {item.variantLabel ?? item.unitLabel} • {formatNPR(item.price)}
                          </p>
                        </div>
                        <button
                          type="button"
                          onClick={() => removeItem(item.key)}
                          className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg text-[#777777] hover:bg-[#FFF0F2] hover:text-[#C62828]"
                          aria-label={`${copy.product.removeItem}: ${item.name}`}
                        >
                          <Trash2 className="h-4 w-4" aria-hidden="true" />
                        </button>
                      </div>

                      <div className="mt-2 flex items-center justify-between gap-2">
                        <div className="inline-flex min-h-[38px] items-center rounded-full bg-[#C92343] px-1 text-white">
                          <button
                            type="button"
                            onClick={() => updateQuantity(item.key, item.quantity - 1)}
                            className="flex h-[32px] w-[32px] items-center justify-center rounded-full hover:bg-white/15"
                            aria-label={`${copy.product.decreaseQty} of ${item.name}`}
                          >
                            <Minus className="h-3.5 w-3.5" aria-hidden="true" />
                          </button>
                          <span className="tabular-nums min-w-[26px] text-center text-xs font-bold">
                            {item.quantity}
                          </span>
                          <button
                            type="button"
                            onClick={() => updateQuantity(item.key, item.quantity + 1)}
                            className="flex h-[32px] w-[32px] items-center justify-center rounded-full hover:bg-white/15"
                            aria-label={`${copy.product.increaseQty} of ${item.name}`}
                          >
                            <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                          </button>
                        </div>

                        <span className="tabular-nums text-sm font-extrabold text-[#151515]">
                          {formatNPR(item.price * item.quantity)}
                        </span>
                      </div>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>

        {/* Drawer Footer */}
        {items.length > 0 && (
          <div className="border-t border-[#E6ECE9] bg-white px-5 py-4">
            <dl className="mb-4 space-y-1.5 text-sm">
              <div className="flex justify-between text-[#777777]">
                <dt>{copy.basket.subtotal}</dt>
                <dd className="tabular-nums font-semibold text-[#151515]">
                  {formatNPR(subtotal)}
                </dd>
              </div>
              <div className="flex justify-between text-[#777777]">
                <dt>{copy.basket.deliveryFee}</dt>
                <dd className="tabular-nums font-semibold text-[#FF3F5D]">
                  {deliveryFee === 0 ? copy.basket.freeDelivery : formatNPR(deliveryFee)}
                </dd>
              </div>
              <div className="flex justify-between border-t border-[#E6ECE9] pt-2 text-base font-extrabold text-[#151515]">
                <dt>{copy.basket.total}</dt>
                <dd className="tabular-nums">{formatNPR(total)}</dd>
              </div>
            </dl>

            <div className="grid gap-2">
              <Link
                href="/checkout"
                onClick={closeDrawer}
                className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-full bg-[#C92343] px-5 text-sm font-bold text-white transition hover:bg-[#FF3F5D]"
              >
                <span>{copy.basket.proceedToCheckout}</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link
                href="/shop"
                onClick={closeDrawer}
                className="inline-flex min-h-[42px] w-full items-center justify-center rounded-full border border-[#E6ECE9] bg-[#F7F8F7] px-4 text-xs font-bold text-[#151515] hover:bg-[#FFF0F2]"
              >
                {copy.nav.continueShopping}
              </Link>
            </div>
          </div>
        )}
      </div>
    </dialog>
  );
}
