import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { getProductsBySection } from "@/data/products";
import { ProductCard } from "@/components/products/ProductCard";

export function TodaysFeaturedPicks() {
  const featured = getProductsBySection("featured-today").slice(0, 10);

  return (
    <section className="relative py-8 sm:py-10">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="mb-6 flex items-center justify-between gap-4">
          <div><p className="mb-2 text-[11px] font-extrabold uppercase tracking-[.16em] text-[#FF3F5D]">Picked for your basket</p><h2 className="text-2xl font-extrabold tracking-tight text-[#302b43] sm:text-3xl">Today&apos;s featured picks</h2><p className="mt-1.5 text-sm text-[#77737c]">A few favorites to get your shopping started.</p></div>
          <Link
            href="/shop"
            className="inline-flex min-h-[42px] items-center gap-2 rounded-full bg-[#151515] pr-1.5 pl-4 text-xs font-bold text-white transition hover:bg-[#C92343] sm:text-sm"
          >
            <span>Show All</span>
            <span className="flex h-7 w-7 items-center justify-center rounded-full bg-white text-[#151515]">
              <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
            </span>
          </Link>
        </div>

        <div className="grid grid-cols-2 gap-3.5 sm:grid-cols-3 lg:grid-cols-5 lg:gap-4">
          {featured.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>
    </section>
  );
}
