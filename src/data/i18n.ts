import type { LocaleCode } from "@/types";

export interface CopyDictionary {
  nav: {
    home: string;
    shopAll: string;
    categories: string;
    checkout: string;
    searchPlaceholder: string;
    searchLabel: string;
    openBasket: string;
    continueShopping: string;
  };
  hero: {
    badge: string;
    headlineTop: string;
    headlineHighlight: string;
    subheadline: string;
    primaryCta: string;
    secondaryCta: string;
  };
  product: {
    addToBasket: string;
    outOfStock: string;
    inStock: string;
    unavailable: string;
    viewDetails: string;
    decreaseQty: string;
    increaseQty: string;
    removeItem: string;
  };
  basket: {
    title: string;
    emptyTitle: string;
    emptyBody: string;
    subtotal: string;
    deliveryFee: string;
    freeDelivery: string;
    total: string;
    proceedToCheckout: string;
    clearBasket: string;
  };
  checkout: {
    title: string;
    subtitle: string;
    orderViaWhatsapp: string;
    whatsappGuidanceTitle: string;
    whatsappGuidanceBody: string;
  };
}

/**
 * UI string dictionary structured by locale so Nepali ("ne") and Maithili ("mai")
 * translations can be plugged in later without rewriting components.
 */
export const UI_COPY: Record<LocaleCode, CopyDictionary> = {
  en: {
    nav: {
      home: "Home",
      shopAll: "Shop",
      categories: "Categories",
      checkout: "Checkout",
      searchPlaceholder: "Search rice, momo, bread, snacks...",
      searchLabel: "Search products by name or category",
      openBasket: "Open shopping basket",
      continueShopping: "Continue Shopping",
    },
    hero: {
      badge: "Janakpur's Local Store • Direct WhatsApp Ordering",
      headlineTop: "Everything You Need.",
      headlineHighlight: "In One Basket.",
      subheadline:
        "From everyday groceries to delicious food and fresh bakery favorites, shop conveniently with Go Basket in Janakpur.",
      primaryCta: "Explore Products",
      secondaryCta: "Browse Categories",
    },
    product: {
      addToBasket: "Add to Basket",
      outOfStock: "Currently Unavailable",
      inStock: "Available",
      unavailable: "Out of Stock",
      viewDetails: "View details",
      decreaseQty: "Decrease quantity",
      increaseQty: "Increase quantity",
      removeItem: "Remove item",
    },
    basket: {
      title: "Your Basket",
      emptyTitle: "Your basket is empty",
      emptyBody:
        "Add groceries, warm bakery items, snacks, or fast food from our Janakpur shop to get started.",
      subtotal: "Subtotal",
      deliveryFee: "Delivery Fee",
      freeDelivery: "Free",
      total: "Total",
      proceedToCheckout: "Proceed to Checkout",
      clearBasket: "Clear basket",
    },
    checkout: {
      title: "Delivery Details & WhatsApp Order",
      subtitle:
        "No account or online payment needed. Fill in your Janakpur delivery details and send your basket directly to our shop on WhatsApp.",
      orderViaWhatsapp: "Order via WhatsApp",
      whatsappGuidanceTitle: "Your order message is ready in WhatsApp",
      whatsappGuidanceBody:
        "Your order message is ready in WhatsApp. Please press Send to share it with Go Basket. We will confirm your order shortly.",
    },
  },
  ne: {
    nav: {
      home: "गृहपृष्ठ",
      shopAll: "सबै सामान",
      categories: "श्रेणीहरू",
      checkout: "चेकआउट",
      searchPlaceholder: "चामल, मःम, रोटी, दूध वा खाजा खोज्नुहोस्...",
      searchLabel: "सामान वा श्रेणी खोज्नुहोस्",
      openBasket: "बास्केट खोल्नुहोस्",
      continueShopping: "किनमेल जारी राख्नुहोस्",
    },
    hero: {
      badge: "जनकपुरको स्थानीय पसल • सजिलो WhatsApp अर्डर",
      headlineTop: "तपाईंको दैनिक आवश्यकता,",
      headlineHighlight: "एउटै बास्केटमा।",
      subheadline:
        "गो बास्केटबाट किराना सामान, ताजा बेकरी, फास्ट फुड र दैनिक घरायसी सामानहरू जनकपुरमा सजिलै मगाउनुहोस्।",
      primaryCta: "सामान हेर्नुहोस्",
      secondaryCta: "श्रेणीहरू हेर्नुहोस्",
    },
    product: {
      addToBasket: "बास्केटमा थप्नुहोस्",
      outOfStock: "हाल उपलब्ध छैन",
      inStock: "उपलब्ध छ",
      unavailable: "स्टक सकिएको",
      viewDetails: "विवरण हेर्नुहोस्",
      decreaseQty: "संख्या घटाउनुहोस्",
      increaseQty: "संख्या बढाउनुहोस्",
      removeItem: "हटाउनुहोस्",
    },
    basket: {
      title: "तपाईंको बास्केट",
      emptyTitle: "तपाईंको बास्केट खाली छ",
      emptyBody: "अर्डर सुरु गर्न सामानहरू बास्केटमा थप्नुहोस्।",
      subtotal: "उप-जम्मा",
      deliveryFee: "डेलिभरी शुल्क",
      freeDelivery: "निःशुल्क",
      total: "जम्मा रकम",
      proceedToCheckout: "चेकआउटमा जानुहोस्",
      clearBasket: "बास्केट खाली गर्नुहोस्",
    },
    checkout: {
      title: "डेलिभरी विवरण र WhatsApp अर्डर",
      subtitle: "आफ्नो ठेगाना भर्नुहोस् र सिधै WhatsApp मार्फत अर्डर पठाउनुहोस्।",
      orderViaWhatsapp: "WhatsApp मार्फत अर्डर गर्नुहोस्",
      whatsappGuidanceTitle: "तपाईंको अर्डर सन्देश WhatsApp मा तयार छ",
      whatsappGuidanceBody:
        "तपाईंको अर्डर सन्देश WhatsApp मा तयार छ। कृपया Go Basket लाई पठाउन Send थिच्नुहोस्। हामी छिट्टै तपाईंको अर्डर पुष्टि गर्नेछौं।",
    },
  },
  mai: {
    nav: {
      home: "मुख्य पृष्ठ",
      shopAll: "सभ सामान",
      categories: "श्रेणी",
      checkout: "चेकआउट",
      searchPlaceholder: "चाउर, मोमो, ब्रेड वा नाश्ता खोजू...",
      searchLabel: "सामान खोजू",
      openBasket: "बास्केट खोलू",
      continueShopping: "किनमेल जारी राखू",
    },
    hero: {
      badge: "जनकपुरक अपन दोकान • WhatsApp सँ आसान ऑर्डर",
      headlineTop: "अहाँक हर जरूरत,",
      headlineHighlight: "एकहि बास्केट मे।",
      subheadline:
        "गो बास्केट सँ किराना, बेकरी, फास्ट फूड आ घरक जरूरी सामान जनकपुर मे सीधा मंगाउ।",
      primaryCta: "सामान देखू",
      secondaryCta: "श्रेणी देखू",
    },
    product: {
      addToBasket: "बास्केट मे राखू",
      outOfStock: "एखन उपलब्ध नहि अछि",
      inStock: "उपलब्ध अछि",
      unavailable: "उपलब्ध नहि",
      viewDetails: "विवरण देखू",
      decreaseQty: "मात्रा घटाउ",
      increaseQty: "मात्रा बढ़ाउ",
      removeItem: "हटाउ",
    },
    basket: {
      title: "अहाँक बास्केट",
      emptyTitle: "अहाँक बास्केट खाली अछि",
      emptyBody: "ऑर्डर करबाक लेल अपन पसंदक सामान बास्केट मे जोड़ू।",
      subtotal: "उप-जोड़",
      deliveryFee: "डिलीवरी शुल्क",
      freeDelivery: "निःशुल्क",
      total: "कुल रकम",
      proceedToCheckout: "चेकआउट करू",
      clearBasket: "बास्केट खाली करू",
    },
    checkout: {
      title: "डिलीवरी विवरण आ WhatsApp ऑर्डर",
      subtitle: "अपन जनकपुरक पता भरू आ WhatsApp सँ सीधा ऑर्डर पठाउ।",
      orderViaWhatsapp: "WhatsApp सँ ऑर्डर करू",
      whatsappGuidanceTitle: "अहाँक ऑर्डर संदेश WhatsApp मे तैयार अछि",
      whatsappGuidanceBody:
        "अहाँक ऑर्डर संदेश WhatsApp मे तैयार अछि। कृपया Go Basket के पठेबाक लेल Send दबाउ। हम सभ शीघ्र ऑर्डर कन्फर्म करब।",
    },
  },
};

export function getCopy(locale: LocaleCode = "en"): CopyDictionary {
  return UI_COPY[locale] ?? UI_COPY.en;
}
