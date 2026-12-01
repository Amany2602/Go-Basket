import Image from "next/image";
import Link from "next/link";
import { ChevronRight, Wine } from "lucide-react";
import { getPopularHomeCategories } from "@/data/categories";
import { PRODUCTS } from "@/data/products";

export function PopularCategories() {
  const categories = getPopularHomeCategories();

  return (
    <section className="mx-auto max-w-7xl px-4 pt-12 pb-6 sm:px-6">
      <div className="mb-6 flex items-center justify-between gap-4">
        <h2 className="text-2xl font-extrabold tracking-tight text-[#151515] sm:text-3xl">
          Popular Categories
        </h2>
        <Link
          href="/shop"
          className="inline-flex min-h-[42px] items-center gap-2 rounded-full bg-[#151515] pr-1.5 pl-4 text-xs font-bold text-white transition hover:bg-[#064E42] sm:text-sm"
        >
          <span>Show All</span>
          <span className="flex h-7 w-7 items-center justify-center rounded-full bg-white text-[#151515]">
            <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
          </span>
        </Link>
      </div>

      {/* 6 Pastel Category Cards matching Screenshot 1 */}
      <div className="grid grid-cols-2 gap-3.5 sm:grid-cols-3 lg:grid-cols-6 lg:gap-4">
        {categories.map((cat) => {
          const itemCount = PRODUCTS.filter((p) => p.category === cat.slug).length;
          return (
            <Link
              key={cat.slug}
              href={`/categories/${cat.slug}`}
              className={`group flex flex-col items-center rounded-2xl border p-4 text-center transition-all duration-200 hover:-translate-y-1 hover:shadow-md ${cat.pastelClass}`}
            >
              <div className="relative mb-3 aspect-square w-24 overflow-hidden rounded-2xl bg-white/80 shadow-xs sm:w-28">
                <Image
                  src={cat.image}
                  alt={cat.name}
                  fill
                  loading="eager"
                  sizes="120px"
                  className="object-cover transition-transform duration-300 group-hover:scale-105"
                />
                {cat.accentHighlight && (
                  <span className="absolute top-1.5 right-1.5 flex h-6 w-6 items-center justify-center rounded-full bg-[#087A58] text-[#A6F45B] shadow-xs">
                    <Wine className="h-3.5 w-3.5" aria-hidden="true" />
                  </span>
                )}
              </div>

              <h3 className="text-sm font-bold leading-snug text-[#151515]">
                {cat.name}
              </h3>
              <p className="mt-0.5 text-xs font-medium text-[#5E6461]">
                {cat.regulated
                  ? `${itemCount} Sample Items`
                  : `${itemCount} ${itemCount === 1 ? "Product" : "Products"}`}
              </p>
            </Link>
          );
        })}
      </div>
    </section>
  );
}
