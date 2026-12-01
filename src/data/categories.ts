import type { Category } from "@/types";

export const CATEGORIES: readonly Category[] = [
  {
    slug: "liquor",
    name: "Liquor & Beverages",
    shortName: "Liquor",
    description:
      "Chilled local beers, whiskies, Khukuri rum, Himalayan vodkas & fruit wines available in Janakpur.",
    image: "/images/categories/liquor.jpg",
    pastelClass: "bg-gradient-to-b from-[#D8F3E8] to-[#EAF7F1] border-[#9CD8C1]",
    accentHighlight: true,
  },
  {
    slug: "grocery",
    name: "Grocery Essentials",
    shortName: "Grocery",
    description: "Rice, lentils, cooking oil, cow ghee, fresh produce, dry fruits, dairy & eggs.",
    image: "/images/categories/grocery.jpg",
    pastelClass: "bg-[#EAF3FB] border-[#DCEAF7]",
  },
  {
    slug: "snacks",
    name: "Snacks & Noodles",
    shortName: "Snacks",
    description: "Current sticks, Wai Wai noodles, Kurkure, Mithila makhana, kettle chips & namkeen.",
    image: "/images/categories/snacks.jpg",
    pastelClass: "bg-[#F0ECFB] border-[#E4DDF7]",
  },
  {
    slug: "chocolates-sweets",
    name: "Chocolates & Sweets",
    shortName: "Chocolates",
    description: "Cadbury Silk, Snickers, Haldiram's Soan Papdi, Dark Fantasy, Oreo & Nutella.",
    image: "/images/categories/chocolates-sweets.jpg",
    pastelClass: "bg-[#FDF2F8] border-[#F6DCEB]",
  },
  {
    slug: "bakery",
    name: "Bakery & Biscuits",
    shortName: "Bakery",
    description: "Fresh milk bread, butter croissants, celebration cakes, cupcakes & cookies.",
    image: "/images/categories/bakery.jpg",
    pastelClass: "bg-[#FCECF1] border-[#F6DCE4]",
  },
  {
    slug: "fast-food",
    name: "Fast Food & Frozen",
    shortName: "Fast Food",
    description: "Steamed momos, hot chowmein, crispy burgers, frozen fries & party packs.",
    image: "/images/categories/fast-food.jpg",
    pastelClass: "bg-[#EAF7F0] border-[#D6EFE2]",
  },
  {
    slug: "beverages",
    name: "Drinks, Tea & Coffee",
    shortName: "Beverages",
    description: "Chilled Pepsi, Red Bull, fruit juices, mango lassi, Pahadi masala chai, coffee & water.",
    image: "/images/categories/beverages.jpg",
    pastelClass: "bg-[#FBF4E4] border-[#F2E6CB]",
  },
  {
    slug: "personal-care",
    name: "Personal Care",
    shortName: "Personal Care",
    description: "Dettol & Liril soaps, Closeup & Colgate toothpastes, Dove shampoo & Vaseline.",
    image: "/images/categories/personal-care.jpg",
    pastelClass: "bg-[#EEF6FF] border-[#D9E9FC]",
  },
  {
    slug: "daily-essentials",
    name: "Household Care",
    shortName: "Household",
    description: "Vim dishwash, Tide laundry detergent, Harpic cleaner & kitchen paper towels.",
    image: "/images/categories/daily-essentials.jpg",
    pastelClass: "bg-[#F7F8F7] border-[#E6ECE9]",
  },
  {
    slug: "spices-puja",
    name: "Spices, Pickles & Puja",
    shortName: "Spices & Puja",
    description: "Everest & Century masalas, Pahadi Akabare achar, tomato ketchup & incense sticks.",
    image: "/images/categories/spices-puja.jpg",
    pastelClass: "bg-[#FFF7ED] border-[#FDE5C8]",
  },
];

export function getPopularHomeCategories(): Category[] {
  return [...CATEGORIES];
}

export function getCategoryBySlug(slug: string): Category | undefined {
  return CATEGORIES.find((c) => c.slug === slug);
}
