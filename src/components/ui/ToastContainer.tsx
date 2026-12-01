"use client";

import { CheckCircle2, Info, X } from "lucide-react";
import { useBasket } from "@/context/BasketContext";

export function ToastContainer() {
  const { toasts, dismissToast, liveAnnouncement } = useBasket();

  return (
    <>
      <div aria-live="polite" aria-atomic="true" className="visually-hidden">
        {liveAnnouncement}
      </div>

      <div
        role="region"
        aria-label="Basket notifications"
        className="pointer-events-none fixed right-4 bottom-20 z-50 flex max-w-sm flex-col gap-2 sm:bottom-6"
      >
        {toasts.map((toast) => (
          <div
            key={toast.id}
            className="pointer-events-auto flex items-center justify-between gap-3 rounded-2xl border border-[#B8E3D2] bg-[#064E42] px-4 py-3 text-sm font-medium text-white shadow-xl transition-all duration-200"
          >
            <div className="flex items-center gap-2.5">
              {toast.tone === "success" ? (
                <CheckCircle2 className="h-4 w-4 shrink-0 text-[#A6F45B]" aria-hidden="true" />
              ) : (
                <Info className="h-4 w-4 shrink-0 text-[#A6F45B]" aria-hidden="true" />
              )}
              <span>{toast.text}</span>
            </div>
            <button
              type="button"
              onClick={() => dismissToast(toast.id)}
              className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-lg text-white/80 hover:bg-white/15 hover:text-white"
              aria-label="Dismiss notification"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        ))}
      </div>
    </>
  );
}
