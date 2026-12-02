export type LocaleCode = "en" | "ne" | "mai";

export type CategorySlug =
  | "liquor"
  | "grocery"
  | "produce-veg"
  | "snacks"
  | "chocolates-sweets"
  | "bakery"
  | "fast-food"
  | "beverages"
  | "personal-care"
  | "daily-essentials"
  | "spices-puja"
  | "convenience";

export interface Category {
  slug: CategorySlug;
  name: string;
  shortName: string;
  description: string;
  image: string;
  pastelClass: string;
  accentHighlight?: boolean;
  /**
   * Regulated categories (such as liquor) remain non-purchasable until
   * Nepalese licensing, age-verification, and delivery rules are confirmed.
   */
  regulated?: boolean;
}

export interface ProductVariant {
  id: string;
  label: string;
  price: number;
  originalPrice?: number;
  available?: boolean;
}

export type MerchandisingSection =
  | "popular"
  | "featured-today"
  | "best-seller"
  | "most-selling"
  | "favorites"
  | "bakery"
  | "essentials"
  | "snacks";

export interface EligibilityRestriction {
  complianceCategory: "liquor";
  minimumAge: number;
  requiresIdVerification: boolean;
  disclaimer: string;
}

export interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  originalPrice?: number;
  unitLabel: string;
  category: CategorySlug;
  subcategory: string;
  image: string;
  available: boolean;
  isDemoData?: boolean;
  badge?: string;
  promoLabel?: string;
  sections?: MerchandisingSection[];
  variants?: ProductVariant[];
  restrictedCategory?: boolean;
  eligibilityRestriction?: EligibilityRestriction;
}

export interface BasketItem {
  key: string; // product.id + (variantId ? `::${variantId}` : "")
  productId: string;
  name: string;
  variantId?: string;
  variantLabel?: string;
  unitLabel: string;
  price: number;
  originalPrice?: number;
  image: string;
  category: CategorySlug;
  quantity: number;
  restrictedCategory?: boolean;
}

export interface CheckoutFormData {
  fullName: string;
  phone: string;
  address: string;
  area: string;
  landmark: string;
  instructions: string;
  locationLink: string;
  adultAgeConfirmed?: boolean;
}

export interface DeliveryZone {
  id: string;
  name: string;
  note?: string;
}
