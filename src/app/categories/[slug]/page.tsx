import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CATEGORIES, getCategoryBySlug } from "@/data/categories";
import { CatalogExplorer } from "@/components/products/CatalogExplorer";

interface CategoryPageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return CATEGORIES.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({
  params,
}: CategoryPageProps): Promise<Metadata> {
  const { slug } = await params;
  const category = getCategoryBySlug(slug);
  if (!category) {
    return { title: "Category Not Found" };
  }
  return {
    title: category.name,
    description: `${category.description} Available at Go Basket in Janakpur.`,
  };
}

export default async function CategoryPage({ params }: CategoryPageProps) {
  const { slug } = await params;
  const category = getCategoryBySlug(slug);

  if (!category) {
    notFound();
  }

  return (
    <div>
      <div className="border-b border-[#E6ECE9] bg-[#EAF7F1]/60">
        <div className="no-scrollbar mx-auto flex max-w-7xl gap-2 overflow-x-auto px-4 py-3 sm:px-6">
          <Link
            href="/shop"
            className="inline-flex min-h-[38px] shrink-0 items-center rounded-full border border-[#E6ECE9] bg-white px-4 text-xs font-bold text-[#151515] hover:border-[#087A58]"
          >
            All Items
          </Link>
          {CATEGORIES.map((c) => {
            const active = c.slug === category.slug;
            return (
              <Link
                key={c.slug}
                href={`/categories/${c.slug}`}
                aria-current={active ? "page" : undefined}
                className={`inline-flex min-h-[38px] shrink-0 items-center rounded-full px-4 text-xs font-bold transition ${
                  active
                    ? "bg-[#064E42] text-white"
                    : "border border-[#E6ECE9] bg-white text-[#151515] hover:border-[#087A58]"
                }`}
              >
                {c.shortName}
              </Link>
            );
          })}
        </div>
      </div>

      <CatalogExplorer
        initialCategory={category.slug}
        heading={category.name}
        subheading={category.description}
        hideCategoryTabs
      />
    </div>
  );
}
