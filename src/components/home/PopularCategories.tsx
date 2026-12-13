import Image from "next/image";
import Link from "next/link";
import { ChevronRight, Wine } from "lucide-react";
import { getPopularHomeCategories } from "@/data/categories";
import { PRODUCTS } from "@/data/products";

export function PopularCategories() {
  const categories = getPopularHomeCategories();

  return (
    <section id="popular-categories" className="mx-auto max-w-7xl scroll-mt-28 px-4 pt-8 pb-8 sm:px-6 sm:pt-10 sm:pb-10">
      <div className="mb-7 flex items-end justify-between gap-4">
        <div>
          <p className="mb-2 text-[11px] font-extrabold uppercase tracking-[.16em] text-[#FF3F5D]">Shop your way</p>
          <h2 className="text-2xl font-extrabold tracking-tight text-[#302b43] sm:text-3xl">Browse departments</h2>
          <p className="mt-1.5 text-sm text-[#77737c]">Everyday essentials and local favorites, all in one basket.</p>
        </div>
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

      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5 lg:gap-4">
        {categories.map((cat) => {
          const itemCount = PRODUCTS.filter((p) => p.category === cat.slug).length;
          return (
            <Link
              key={cat.slug}
              href={`/categories/${cat.slug}`}
              className="group overflow-hidden rounded-[22px] border border-[#ece8e6] bg-white text-left shadow-[0_8px_24px_-18px_rgba(48,43,67,.35)] transition duration-300 hover:-translate-y-1 hover:border-[#f1bac3] hover:shadow-[0_18px_36px_-22px_rgba(120,54,68,.28)]"
            >
              <div className="relative aspect-[1.42/1] w-full overflow-hidden bg-[#f8f6f3]">
                <Image
                  src={cat.image}
                  alt={cat.name}
                  fill
                  loading="lazy"
                  sizes="(max-width: 640px) 48vw, (max-width: 1024px) 32vw, 19vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#201b24]/45 via-transparent to-transparent opacity-80" />
                {cat.accentHighlight && (
                  <span className="absolute right-2.5 top-2.5 flex h-8 w-8 items-center justify-center rounded-full border border-white/60 bg-white/90 text-[#FF3F5D] shadow-sm backdrop-blur">
                    <Wine className="h-3.5 w-3.5" aria-hidden="true" />
                  </span>
                )}
              </div>

              <div className="flex items-center justify-between gap-2 px-3.5 py-3.5 sm:px-4">
                <div className="min-w-0"><h3 className="line-clamp-1 text-xs font-extrabold leading-snug text-[#302b43] sm:text-sm">{cat.name}</h3><p className="mt-1 text-[10px] font-medium text-[#858089] sm:text-xs">{itemCount} {itemCount === 1 ? "item" : "items"}</p></div>
                <ChevronRight className="h-4 w-4 shrink-0 text-[#b4aeb4] transition-transform group-hover:translate-x-1 group-hover:text-[#FF3F5D]" aria-hidden="true" />
              </div>
            </Link>
          );
        })}
      </div>
    </section>
  );
}
