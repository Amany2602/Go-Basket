import Link from "next/link";
import { ArrowRight, MapPin } from "lucide-react";
import { HeroProductShowcase } from "@/components/home/HeroProductShowcase";

export function HeroSection() {
  return (
    <section className="relative mx-auto min-h-svh max-w-[1560px] px-3 pt-[76px] pb-3 sm:px-6 sm:pt-[96px] sm:pb-4 lg:pt-[112px]">
      <div className="relative isolate flex min-h-[calc(100svh-92px)] flex-col justify-center overflow-hidden rounded-[30px] border border-white/80 bg-[#fffefa] shadow-[0_28px_90px_-48px_rgba(53,42,64,.3)] sm:min-h-[calc(100svh-116px)] sm:rounded-[42px] lg:min-h-[calc(100svh-132px)]">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_85%_8%,rgba(255,218,226,.8),transparent_38%),radial-gradient(ellipse_at_12%_100%,rgba(202,246,226,.82),transparent_42%),linear-gradient(110deg,#fffdf5_0%,#fbfcff_52%,#fff4f6_100%)]" />

        <div id="home" className="relative mx-auto grid w-full max-w-[1360px] flex-1 items-center gap-0 px-5 py-5 sm:px-9 sm:py-7 lg:grid-cols-[.94fr_1.06fr] lg:px-12 lg:py-8">
          <div className="relative z-20 order-1 max-w-[620px] pt-3 lg:order-1 lg:pt-0">
            <div className="mb-6 inline-flex items-center gap-2 rounded-full bg-[#FFF0F2] px-4 py-2.5 text-xs font-semibold text-[#E92F50] sm:text-sm">
              <MapPin className="h-4 w-4" /> Go Basket · Janakpur
            </div>
            <h1 className="heading-balance max-w-[650px] text-[2.8rem] font-extrabold leading-[1.02] tracking-[-.06em] text-[#302b43] sm:text-6xl lg:text-[5rem]">
              Your local store,
              <br />at your <span className="text-[#FF3F5D]">door.</span>
            </h1>
            <p className="mt-6 max-w-[530px] text-sm leading-7 text-[#57545d] sm:text-lg sm:leading-8">
              Groceries, bakery favorites, quick bites and everyday essentials, delivered across Janakpur.
            </p>
            <div className="mt-7 flex flex-wrap items-center gap-3">
              <Link href="/shop" className="inline-flex min-h-12 items-center gap-3 rounded-full bg-[#FF3F5D] px-6 text-sm font-bold text-white shadow-[0_12px_28px_-14px_rgba(244,64,93,.75)] transition hover:-translate-y-0.5 hover:bg-[#E92F50]">
                Shop now <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
            <div className="mt-8 flex items-center gap-2 text-xs font-semibold text-[#66636b] sm:text-sm">
              <span className="flex h-7 w-7 items-center justify-center rounded-full bg-white text-[#FF3F5D] shadow-sm"><MapPin className="h-4 w-4" /></span>
              Serving Janakpur and nearby neighborhoods
            </div>
          </div>

          <div className="relative order-2 flex min-h-[300px] items-center justify-center sm:min-h-[360px] lg:order-2 lg:min-h-0">
            <div className="absolute left-1/2 top-1/2 h-[84%] w-[84%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,#fff1d6_0%,rgba(255,241,214,.4)_48%,transparent_72%)]" />
            <div className="absolute left-1/2 top-1/2 h-[76%] w-[76%] -translate-x-1/2 -translate-y-1/2 rounded-full border border-white/90" />
            <div className="relative z-10 w-full max-w-[650px] scale-[1.03] sm:scale-110 lg:scale-[1.16]">
              <HeroProductShowcase />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
