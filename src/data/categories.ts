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
    name: "Rice, Dal, Atta & Pantry",
    shortName: "Grocery",
    description:
      "Sona Mansuli, Jeera Masino & Long Rice, Chana/Masoor/Rahar/Urad Dal, Wheat Atta, Maida, Chiura, Sugar, Ghee, Oils, Potato, Onion & Chickpeas.",
    image: "/images/categories/grocery.jpg",
    pastelClass: "bg-[#EAF3FB] border-[#DCEAF7]",
  },
  {
    slug: "spices-puja",
    name: "Spices, Masalas & Puja",
    shortName: "Spices & Puja",
    description:
      "Turmeric, cumin seeds, coriander powder, red chili, black pepper, methi, fennel, ajwain, bay leaf, cinnamon & pickles.",
    image: "/images/categories/spices-puja.jpg",
    pastelClass: "bg-[#FFF7ED] border-[#FDE5C8]",
  },
  {
    slug: "snacks",
    name: "Noodles & Snacks",
    shortName: "Snacks",
    description:
      "Krish, Jackpot & Rumpum noodle cartons, Current sticks, Wai Wai, Kurkure, Mithila makhana & namkeen.",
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
    description: "Chilled Pepsi, Red Bull, mango lassi, Pahadi masala chai, coffee & bottled water.",
    image: "/images/categories/beverages.jpg",
    pastelClass: "bg-[#FBF4E4] border-[#F2E6CB]",
  },
  {
    slug: "daily-essentials",
    name: "Detergents, Home & Personal Care",
    shortName: "Household",
    description:
      "Detergent powder, laundry soap bar, Vim dishwash, Harpic, Dettol & Liril soaps, toothpastes & body care.",
    image: "/images/categories/daily-essentials.jpg",
    pastelClass: "bg-[#F7F8F7] border-[#E6ECE9]",
  },
  {
    slug: "convenience",
    name: "Convenience & Pan Corner",
    shortName: "Convenience",
    description: "Surya & Shikhar cigarette packs, pocket lighters, playing cards & utility candles.",
    image: "/images/categories/convenience.jpg",
    pastelClass: "bg-[#F4F3FF] border-[#E0DEFA]",
  },
];

export function getPopularHomeCategories(): Category[] {
  return [...CATEGORIES];
}

export function getCategoryBySlug(slug: string): Category | undefined {
  return CATEGORIES.find((c) => c.slug === slug);
}
