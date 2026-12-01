import type { Metadata } from "next";
import { Suspense } from "react";
import { CatalogExplorer } from "@/components/products/CatalogExplorer";
import { CATEGORIES } from "@/data/categories";
import type { CategorySlug } from "@/types";

export const metadata: Metadata = {
  title: "All Products",
  description:
    "Browse groceries, fast food, bakery items, snacks, beverages, and daily household essentials available at Go Basket in Janakpur.",
};

interface ShopPageProps {
  searchParams: Promise<{ q?: string; category?: string }>;
}

async function ShopContent({ searchParams }: ShopPageProps) {
  const params = await searchParams;
  const initialQuery = typeof params.q === "string" ? params.q : "";
  const validCategory = CATEGORIES.some((c) => c.slug === params.category)
    ? (params.category as CategorySlug)
    : "all";

  return (
    <CatalogExplorer
      initialCategory={validCategory}
      initialQuery={initialQuery}
      heading="All Store Products"
      subheading="Browse our Janakpur store catalog — add eligible items to your basket and send your order directly via WhatsApp."
    />
  );
}

export default function ShopPage({ searchParams }: ShopPageProps) {
  return (
    <Suspense
      fallback={
        <div className="mx-auto max-w-7xl px-4 py-12 text-sm text-[#777777] sm:px-6">
          Loading products...
        </div>
      }
    >
      <ShopContent searchParams={searchParams} />
    </Suspense>
  );
}
