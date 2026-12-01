import type { DeliveryZone, LocaleCode } from "@/types";

export interface PromoCardConfig {
  id: string;
  title: string;
  description: string;
  href: string;
  image: string;
  gradientClass: string;
  textClass: string;
}

export interface BusinessConfig {
  brandName: string;
  tagline: string;
  shortDescription: string;
  defaultLocale: LocaleCode;
  supportedLocales: readonly LocaleCode[];
  currencyCode: string;
  currencySymbol: string;
  /**
   * IMPORTANT: Replace with your actual store WhatsApp number (digits only, with country code 977).
   * Example: "9779812345678"
   */
  whatsappNumber: string;
  contactPhoneDisplay: string;
  supportEmail: string;
  location: {
    city: string;
    province: string;
    country: string;
    streetAddress: string;
    serviceAreaLabel: string;
  };
  delivery: {
    baseFee: number;
    /**
     * Set to null if no free-delivery threshold is confirmed yet, or a positive NPR amount.
     */
    freeDeliveryThreshold: number | null;
    feeDisclosureNote: string;
    availabilityNote: string;
    zones: readonly DeliveryZone[];
  };
  /**
   * Large promotional banner + three promotional cards (Screenshot 4).
   * Configurable here without changing UI layout code.
   */
  promoBanner: {
    headlineTop: string;
    headlineBottom: string;
    description: string;
    ctaLabel: string;
    ctaHref: string;
  };
  promoCards: readonly PromoCardConfig[];
  finalBanner: {
    headline: string;
    description: string;
    ctaLabel: string;
    ctaHref: string;
  };
  /**
   * Regulated Category Compliance Switch.
   * Keep `liquorSalesApproved: false` until Nepalese excise/retail licensing,
   * age-verification, and local delivery compliance are officially confirmed.
   */
  compliance: {
    liquorSalesApproved: boolean;
    liquorMinimumAge: number;
    liquorPendingNotice: string;
    liquorActiveNotice: string;
  };
  socialLinks: {
    facebook: string;
    instagram: string;
  };
}

export const BUSINESS_CONFIG: BusinessConfig = {
  brandName: "Go Basket",
  tagline: "Everything You Love. Delivered Conveniently.",
  shortDescription:
    "Single-store online grocery, liquor, fast food, bakery, snacks, and everyday essentials delivery serving Janakpur, Madhesh Pradesh.",
  defaultLocale: "en",
  supportedLocales: ["en", "ne", "mai"],
  currencyCode: "NPR",
  currencySymbol: "NPR",
  whatsappNumber: "9779840786008",
  contactPhoneDisplay: "+977 984-0786008",
  supportEmail: "gobasketn@gmail.com",
  location: {
    city: "Janakpur",
    province: "Madhesh Pradesh",
    country: "Nepal",
    streetAddress: "Janakpurdham, Madhesh Pradesh, Nepal",
    serviceAreaLabel: "Janakpur Local Store",
  },
  delivery: {
    baseFee: 50,
    freeDeliveryThreshold: null,
    feeDisclosureNote:
      "Standard local delivery fee: NPR 50 within Janakpur. Final confirmation is shared by our store on WhatsApp.",
    availabilityNote:
      "Orders are confirmed directly by our Janakpur shop on WhatsApp after you press Send.",
    zones: [
      { id: "janaki-mandir", name: "Janaki Mandir & Central Bazaar" },
      { id: "ramanand-chowk", name: "Ramanand Chowk" },
      { id: "shiva-chowk", name: "Shiva Chowk & Station Road" },
      { id: "pidari-chowk", name: "Pidari Chowk" },
      { id: "zero-mile", name: "Zero Mile & Mujelia" },
      { id: "mills-area", name: "Mills Area & Bhanu Chowk" },
      { id: "other", name: "Other Area in Janakpur" },
    ],
  },
  promoBanner: {
    headlineTop: "Everything You Love.",
    headlineBottom: "Delivered Conveniently.",
    description:
      "Explore groceries, bakery favorites, snacks, food and beverages in one place — packed fresh from our Janakpur store.",
    ctaLabel: "Explore Go Basket",
    ctaHref: "/shop",
  },
  promoCards: [
    {
      id: "promo-essentials",
      title: "Discover Your Everyday Essentials",
      description:
        "Stock up on rice, lentils, cooking oil, dairy, eggs, and household care.",
      href: "/categories/grocery",
      image: "/images/categories/grocery.jpg",
      gradientClass: "bg-gradient-to-b from-[#087A58] via-[#4EA68B] to-[#EAF7F1]",
      textClass: "text-white",
    },
    {
      id: "promo-featured",
      title: "Explore Our Featured Products",
      description:
        "Browse handpicked bakery bakes, hot fast food, and tea-time snacks.",
      href: "/shop",
      image: "/images/categories/bakery.jpg",
      gradientClass: "bg-gradient-to-b from-[#D75470] via-[#EDA1B1] to-[#FCEFF3]",
      textClass: "text-white",
    },
    {
      id: "promo-basket",
      title: "Your Favorite Products, All in One Basket",
      description:
        "Combine everyday shopping items and send one easy order on WhatsApp.",
      href: "/categories/fast-food",
      image: "/images/promo-home.jpg",
      gradientClass: "bg-gradient-to-b from-[#F4DF4D] via-[#F9EE95] to-[#FFFDF2]",
      textClass: "text-[#151515]",
    },
  ],
  finalBanner: {
    headline: "Ready to Fill Your Basket?",
    description:
      "Your everyday essentials and favorites are just a few clicks away — browse our Janakpur store and order directly via WhatsApp.",
    ctaLabel: "Start Shopping",
    ctaHref: "/shop",
  },
  compliance: {
    liquorSalesApproved: false,
    liquorMinimumAge: 21,
    liquorPendingNotice:
      "Liquor & alcoholic beverages catalog is staged for preview only. Online ordering and checkout remain disabled until Nepalese retail licensing, age verification, and delivery compliance are confirmed.",
    liquorActiveNotice:
      "Available strictly to eligible adults aged 21+ with valid government ID verification upon delivery in Janakpur.",
  },
  socialLinks: {
    facebook: "",
    instagram: "",
  },
};
