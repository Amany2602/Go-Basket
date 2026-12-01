import type { Category } from "@/types";

export const CATEGORIES: readonly Category[] = [
  {
    slug: "liquor",
    name: "Liquor & Beverages",
    shortName: "Liquor",
    description:
      "Beer, whisky, vodka, wine & spirits (regulated 21+ compliance category).",
    image: "/images/categories/liquor.jpg",
    pastelClass: "bg-gradient-to-b from-[#D8F3E8] to-[#EAF7F1] border-[#9CD8C1]",
    accentHighlight: true,
    regulated: true,
  },
  {
    slug: "grocery",
    name: "Grocery Essentials",
    shortName: "Grocery",
    description: "Rice, lentils, cooking oil, fresh produce, dairy & eggs.",
    image: "/images/categories/grocery.jpg",
    pastelClass: "bg-[#EAF3FB] border-[#DCEAF7]",
  },
  {
    slug: "snacks",
    name: "Snacks",
    shortName: "Snacks",
    description: "Roasted Mithila makhana, kettle chips & savory bhujia.",
    image: "/images/categories/snacks.jpg",
    pastelClass: "bg-[#F0ECFB] border-[#E4DDF7]",
  },
  {
    slug: "bakery",
    name: "Bakery",
    shortName: "Bakery",
    description: "Fresh milk bread, butter croissants, cakes & cupcakes.",
    image: "/images/categories/bakery.jpg",
    pastelClass: "bg-[#FCECF1] border-[#F6DCE4]",
  },
  {
    slug: "fast-food",
    name: "Fast Food",
    shortName: "Fast Food",
    description: "Steamed momos, hot chowmein, crispy burgers & fries.",
    image: "/images/categories/fast-food.jpg",
    pastelClass: "bg-[#EAF7F0] border-[#D6EFE2]",
  },
  {
    slug: "beverages",
    name: "Soft Drinks & Juices",
    shortName: "Beverages",
    description: "Fresh mango lassi, orange juice, chai & chilled coffee.",
    image: "/images/categories/beverages.jpg",
    pastelClass: "bg-[#FBF4E4] border-[#F2E6CB]",
  },
  {
    slug: "daily-essentials",
    name: "Daily Essentials",
    shortName: "Daily Essentials",
    description: "Dishwash gel, herbal soaps, paper towels & personal care.",
    image: "/images/categories/daily-essentials.jpg",
    pastelClass: "bg-[#F7F8F7] border-[#E6ECE9]",
  },
];

export function getPopularHomeCategories(): Category[] {
  return CATEGORIES.slice(0, 6);
}

export function getCategoryBySlug(slug: string): Category | undefined {
  return CATEGORIES.find((c) => c.slug === slug);
}
