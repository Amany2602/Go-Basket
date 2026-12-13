import Link from "next/link";
import { ArrowRight, CakeSlice, ShoppingBasket, Utensils } from "lucide-react";
import { BUSINESS_CONFIG } from "@/config/business";

export function FinalBasketBanner() {
  const { finalBanner } = BUSINESS_CONFIG;

  return (
    <section className="mx-auto max-w-7xl px-4 pb-10 pt-2 sm:px-6 sm:pb-12">
      <div className="relative isolate overflow-hidden rounded-[30px] bg-[#302b43] px-6 py-9 text-white shadow-[0_24px_70px_-38px_rgba(48,43,67,.48)] sm:rounded-[36px] sm:px-10 sm:py-12 lg:px-14">
        <div aria-hidden="true" className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_88%_12%,rgba(255,111,133,.42),transparent_34%),radial-gradient(ellipse_at_12%_110%,rgba(172,142,255,.24),transparent_42%)]" />
        <div className="grid items-center gap-8 lg:grid-cols-[1.1fr_.9fr]">
          <div className="max-w-2xl">
            <p className="mb-3 text-[11px] font-extrabold uppercase tracking-[.16em] text-[#ff9aaa]">Your local basket starts here</p>
            <h2 className="heading-balance text-3xl font-extrabold leading-tight tracking-tight sm:text-4xl">{finalBanner.headline}</h2>
            <p className="mt-4 max-w-xl text-sm leading-7 text-white/70 sm:text-base">{finalBanner.description}</p>
            <Link href={finalBanner.ctaHref} className="mt-7 inline-flex min-h-12 items-center gap-3 rounded-full bg-[#FF3F5D] px-6 text-sm font-extrabold text-white shadow-lg shadow-[#fa405d]/20 transition hover:-translate-y-0.5 hover:bg-[#E92F50]">
              {finalBanner.ctaLabel}<ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
          <div className="grid grid-cols-3 gap-3 sm:gap-4">
            {[
              { label: "Daily groceries", icon: ShoppingBasket, tone: "bg-[#fff0f2] text-[#c92343]" },
              { label: "Bakery & cakes", icon: CakeSlice, tone: "bg-[#fff2e7] text-[#a95632]" },
              { label: "Food & drinks", icon: Utensils, tone: "bg-[#f2edff] text-[#7156b2]" },
            ].map(({ label, icon: Icon, tone }) => (
              <div key={label} className="flex min-h-28 flex-col items-center justify-center gap-3 rounded-[22px] border border-white/10 bg-white/[.07] px-2 text-center backdrop-blur sm:min-h-32 sm:rounded-[26px]">
                <span className={`flex h-11 w-11 items-center justify-center rounded-2xl ${tone}`}><Icon className="h-5 w-5" aria-hidden="true" /></span>
                <span className="text-[10px] font-bold leading-snug text-white/85 sm:text-xs">{label}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
