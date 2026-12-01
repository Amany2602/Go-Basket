"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowRight, ShoppingBasket } from "lucide-react";
import { useBasket } from "@/context/BasketContext";
import { formatNPR } from "@/lib/format";

export function MobileBasketBar() {
  const pathname = usePathname();
  const { hydrated, totalItems, total, openDrawer } = useBasket();

  if (!hydrated || totalItems === 0 || pathname === "/checkout") {
    return null;
  }

  return (
    <div className="fixed inset-x-3 bottom-3 z-30 md:hidden">
      <div className="flex items-center justify-between gap-3 rounded-full border border-[#087A58]/30 bg-[#064E42] p-2 text-white shadow-2xl">
        <button
          type="button"
          onClick={openDrawer}
          className="flex min-h-[44px] flex-1 items-center gap-3 rounded-full px-2 text-left"
          aria-label={`View basket with ${totalItems} items, total ${formatNPR(total)}`}
        >
          <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#A6F45B] text-[#064E42]">
            <ShoppingBasket className="h-5 w-5" aria-hidden="true" />
          </span>
          <div className="leading-tight">
            <span className="block text-xs font-medium text-[#EAF7F1]">
              {totalItems} {totalItems === 1 ? "item" : "items"}
            </span>
            <span className="tabular-nums block text-sm font-extrabold text-white">
              {formatNPR(total)}{" "}
              <span className="text-[11px] font-normal text-[#B8E3D2]">incl. delivery</span>
            </span>
          </div>
        </button>

        <Link
          href="/checkout"
          className="inline-flex min-h-[44px] shrink-0 items-center gap-1.5 rounded-full bg-[#A6F45B] px-5 text-xs font-extrabold text-[#064E42] active:scale-95"
        >
          <span>Checkout</span>
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </Link>
      </div>
    </div>
  );
}
