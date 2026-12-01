import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { getProductsBySection } from "@/data/products";
import { ProductCard } from "@/components/products/ProductCard";

export function MostSellingSection() {
  const curatedProducts = getProductsBySection("most-selling").slice(0, 10);

  return (
    <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-12">
      <div className="mb-6 flex items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-extrabold tracking-tight text-[#151515] sm:text-3xl">
            Most Selling Products
          </h2>
          <p className="mt-1 text-xs text-[#777777] sm:text-sm">
            Curated everyday favorites across our Janakpur store catalog.
          </p>
        </div>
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

      <div className="grid grid-cols-2 gap-3.5 sm:grid-cols-3 lg:grid-cols-5 lg:gap-4">
        {curatedProducts.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </section>
  );
}
