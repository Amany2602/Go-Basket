"use client";

import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  useSyncExternalStore,
} from "react";
import { calculateDeliveryFee } from "@/lib/format";
import { isProductPurchasable } from "@/data/products";
import type { BasketItem, Product, ProductVariant } from "@/types";

const STORAGE_KEY = "gobasket_cart_v1";
const EMPTY_ITEMS: BasketItem[] = [];

export interface ToastMessage {
  id: string;
  text: string;
  tone: "success" | "info" | "warning";
}

interface BasketContextValue {
  items: BasketItem[];
  hydrated: boolean;
  totalItems: number;
  subtotal: number;
  deliveryFee: number;
  total: number;
  isDrawerOpen: boolean;
  openDrawer: () => void;
  closeDrawer: () => void;
  addItem: (product: Product, variant?: ProductVariant, qty?: number) => void;
  updateQuantity: (key: string, nextQty: number) => void;
  removeItem: (key: string) => void;
  clearBasket: () => void;
  getItemQuantity: (productId: string, variantId?: string) => number;
  toasts: ToastMessage[];
  dismissToast: (id: string) => void;
  announceStatus: (text: string, tone?: ToastMessage["tone"]) => void;
  liveAnnouncement: string;
}

const BasketContext = createContext<BasketContextValue | null>(null);

export function buildBasketKey(productId: string, variantId?: string): string {
  return variantId ? `${productId}::${variantId}` : productId;
}

let cachedRaw: string | null = null;
let cachedParsed: BasketItem[] = EMPTY_ITEMS;
const listeners = new Set<() => void>();

function readBasketSnapshot(): BasketItem[] {
  if (typeof window === "undefined") return EMPTY_ITEMS;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (raw === cachedRaw) return cachedParsed;
    cachedRaw = raw;
    if (!raw) {
      cachedParsed = EMPTY_ITEMS;
      return cachedParsed;
    }
    const parsed = JSON.parse(raw);
    if (Array.isArray(parsed)) {
      cachedParsed = parsed.filter(
        (entry): entry is BasketItem =>
          Boolean(entry) &&
          typeof entry.key === "string" &&
          typeof entry.productId === "string" &&
          typeof entry.name === "string" &&
          typeof entry.price === "number" &&
          entry.price >= 0 &&
          typeof entry.quantity === "number" &&
          entry.quantity > 0
      );
      return cachedParsed;
    }
  } catch {
    // Ignore malformed storage entries
  }
  cachedParsed = EMPTY_ITEMS;
  return cachedParsed;
}

function writeBasketSnapshot(nextItems: BasketItem[]) {
  if (typeof window === "undefined") return;
  try {
    const raw = JSON.stringify(nextItems);
    cachedRaw = raw;
    cachedParsed = nextItems;
    window.localStorage.setItem(STORAGE_KEY, raw);
  } catch {
    // Ignore storage quota errors
  }
  listeners.forEach((cb) => cb());
}

function subscribeBasket(callback: () => void) {
  listeners.add(callback);
  const onStorage = (e: StorageEvent) => {
    if (e.key === STORAGE_KEY) callback();
  };
  window.addEventListener("storage", onStorage);
  return () => {
    listeners.delete(callback);
    window.removeEventListener("storage", onStorage);
  };
}

const emptySubscribe = () => () => {};

export function BasketProvider({ children }: { children: React.ReactNode }) {
  const items = useSyncExternalStore(
    subscribeBasket,
    readBasketSnapshot,
    () => EMPTY_ITEMS
  );
  const hydrated = useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false
  );

  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const [toasts, setToasts] = useState<ToastMessage[]>([]);
  const [liveAnnouncement, setLiveAnnouncement] = useState("");
  const toastTimers = useRef<Map<string, ReturnType<typeof setTimeout>>>(new Map());

  useEffect(() => {
    const timers = toastTimers.current;
    return () => {
      timers.forEach((timer) => clearTimeout(timer));
      timers.clear();
    };
  }, []);

  const dismissToast = useCallback((id: string) => {
    const existing = toastTimers.current.get(id);
    if (existing) {
      clearTimeout(existing);
      toastTimers.current.delete(id);
    }
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  const announceStatus = useCallback(
    (text: string, tone: ToastMessage["tone"] = "success") => {
      const id = `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
      setLiveAnnouncement("");
      requestAnimationFrame(() => {
        setLiveAnnouncement(text);
      });
      setToasts((prev) => [...prev.slice(-2), { id, text, tone }]);
      const timer = setTimeout(() => {
        setToasts((prev) => prev.filter((t) => t.id !== id));
        toastTimers.current.delete(id);
      }, 3200);
      toastTimers.current.set(id, timer);
    },
    []
  );

  const addItem = useCallback(
    (product: Product, variant?: ProductVariant, qty = 1) => {
      if (!isProductPurchasable(product) || qty <= 0) {
        if (product.restrictedCategory) {
          announceStatus(
            "Restricted item cannot be added until licensing & age verification are enabled.",
            "warning"
          );
        }
        return;
      }
      const activeVariant = variant ?? product.variants?.[0];
      const key = buildBasketKey(product.id, activeVariant?.id);
      const price = activeVariant ? activeVariant.price : product.price;
      const originalPrice = activeVariant
        ? activeVariant.originalPrice
        : product.originalPrice;

      const current = readBasketSnapshot();
      const idx = current.findIndex((item) => item.key === key);
      let next: BasketItem[];
      if (idx >= 0) {
        next = [...current];
        next[idx] = { ...next[idx], quantity: next[idx].quantity + qty };
      } else {
        next = [
          ...current,
          {
            key,
            productId: product.id,
            name: product.name,
            variantId: activeVariant?.id,
            variantLabel: activeVariant?.label,
            unitLabel: product.unitLabel,
            price,
            originalPrice,
            image: product.image,
            category: product.category,
            quantity: qty,
            restrictedCategory: product.restrictedCategory,
          },
        ];
      }
      writeBasketSnapshot(next);

      const label = activeVariant ? `${product.name} (${activeVariant.label})` : product.name;
      announceStatus(`${label} added to basket`, "success");
    },
    [announceStatus]
  );

  const updateQuantity = useCallback(
    (key: string, nextQty: number) => {
      const current = readBasketSnapshot();
      const existing = current.find((i) => i.key === key);
      if (!existing) return;
      if (nextQty <= 0) {
        writeBasketSnapshot(current.filter((i) => i.key !== key));
        announceStatus(`${existing.name} removed from basket`, "info");
        return;
      }
      const safeQty = Math.min(99, Math.floor(nextQty));
      writeBasketSnapshot(
        current.map((i) => (i.key === key ? { ...i, quantity: safeQty } : i))
      );
      announceStatus(`Updated ${existing.name} quantity to ${safeQty}`, "info");
    },
    [announceStatus]
  );

  const removeItem = useCallback(
    (key: string) => {
      const current = readBasketSnapshot();
      const existing = current.find((i) => i.key === key);
      if (!existing) return;
      writeBasketSnapshot(current.filter((i) => i.key !== key));
      announceStatus(`${existing.name} removed from basket`, "info");
    },
    [announceStatus]
  );

  const clearBasket = useCallback(() => {
    writeBasketSnapshot([]);
    announceStatus("Basket cleared", "info");
  }, [announceStatus]);

  const getItemQuantity = useCallback(
    (productId: string, variantId?: string) => {
      if (variantId) {
        return items.find((i) => i.key === buildBasketKey(productId, variantId))?.quantity ?? 0;
      }
      return items
        .filter((i) => i.productId === productId)
        .reduce((sum, i) => sum + i.quantity, 0);
    },
    [items]
  );

  const totalItems = useMemo(
    () => items.reduce((sum, item) => sum + item.quantity, 0),
    [items]
  );

  const subtotal = useMemo(
    () => items.reduce((sum, item) => sum + item.price * item.quantity, 0),
    [items]
  );

  const deliveryFee = useMemo(() => calculateDeliveryFee(subtotal), [subtotal]);
  const total = subtotal + deliveryFee;

  const openDrawer = useCallback(() => setIsDrawerOpen(true), []);
  const closeDrawer = useCallback(() => setIsDrawerOpen(false), []);

  const value = useMemo<BasketContextValue>(
    () => ({
      items,
      hydrated,
      totalItems,
      subtotal,
      deliveryFee,
      total,
      isDrawerOpen,
      openDrawer,
      closeDrawer,
      addItem,
      updateQuantity,
      removeItem,
      clearBasket,
      getItemQuantity,
      toasts,
      dismissToast,
      announceStatus,
      liveAnnouncement,
    }),
    [
      items,
      hydrated,
      totalItems,
      subtotal,
      deliveryFee,
      total,
      isDrawerOpen,
      openDrawer,
      closeDrawer,
      addItem,
      updateQuantity,
      removeItem,
      clearBasket,
      getItemQuantity,
      toasts,
      dismissToast,
      announceStatus,
      liveAnnouncement,
    ]
  );

  return <BasketContext.Provider value={value}>{children}</BasketContext.Provider>;
}

export function useBasket(): BasketContextValue {
  const ctx = useContext(BasketContext);
  if (!ctx) {
    throw new Error("useBasket must be used within a BasketProvider");
  }
  return ctx;
}
