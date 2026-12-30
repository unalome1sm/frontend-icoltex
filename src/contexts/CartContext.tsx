"use client";

import { createContext, useContext, useState, useCallback, useEffect, useSyncExternalStore, type ReactNode } from "react";

export type CartItem = {
  id: string;
  productId: string;
  nombre: string;
  imageUrl?: string;
  precioMetro: number;
  quantity: number;
  measure: "metro" | "rollo" | "peso";
  color?: string;
};

type CartContextValue = {
  items: CartItem[];
  isOpen: boolean;
  isHydrated: boolean;
  addItem: (item: Omit<CartItem, "id">, options?: { open?: boolean }) => void;
  removeItem: (id: string) => void;
  updateQuantity: (id: string, quantity: number) => void;
  clearCart: () => void;
  openCart: () => void;
  closeCart: () => void;
  itemCount: number;
  subtotal: number;
};

const CART_STORAGE_KEY = "icoltex_cart";

const CartContext = createContext<CartContextValue | null>(null);

function generateCartItemId(): string {
  return `cart-${Date.now()}-${Math.random().toString(36).slice(2, 9)}`;
}

function sameLine(a: CartItem, b: Omit<CartItem, "id">): boolean {
  return (
    a.productId === b.productId &&
    a.measure === b.measure &&
    (a.color ?? "") === (b.color ?? "")
  );
}

function loadCartFromStorage(): CartItem[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = localStorage.getItem(CART_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw) as CartItem[];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function saveCartToStorage(items: CartItem[]) {
  if (typeof window === "undefined") return;
  try {
    localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(items));
  } catch {
    // ignore
  }
}

type CartSnapshot = { items: CartItem[]; isHydrated: boolean };

const SERVER_CART_SNAPSHOT: CartSnapshot = { items: [], isHydrated: false };

function getServerCartSnapshot(): CartSnapshot {
  return SERVER_CART_SNAPSHOT;
}

/** In-memory source of truth; storage is read once and written on each change. */
function createCartStore() {
  let snapshot: CartSnapshot | null = null;
  const listeners = new Set<() => void>();

  function getSnapshot(): CartSnapshot {
    if (!snapshot) snapshot = { items: loadCartFromStorage(), isHydrated: true };
    return snapshot;
  }

  function subscribe(listener: () => void) {
    listeners.add(listener);
    return () => {
      listeners.delete(listener);
    };
  }

  function setItems(next: CartItem[]) {
    snapshot = { items: next, isHydrated: true };
    saveCartToStorage(next);
    listeners.forEach((listener) => listener());
  }

  function updateItems(updater: (prev: CartItem[]) => CartItem[]) {
    setItems(updater(getSnapshot().items));
  }

  function clearItems() {
    setItems([]);
  }

  function persist() {
    saveCartToStorage(getSnapshot().items);
  }

  return { getSnapshot, subscribe, updateItems, clearItems, persist };
}

export function CartProvider({ children }: { children: ReactNode }) {
  const [store] = useState(createCartStore);
  const { items, isHydrated } = useSyncExternalStore(
    store.subscribe,
    store.getSnapshot,
    getServerCartSnapshot,
  );
  const [isOpen, setIsOpen] = useState(false);
  const { updateItems: setItems, clearItems: clearCart } = store;

  useEffect(() => {
    if (isHydrated) store.persist();
  }, [store, isHydrated]);

  const addItem = useCallback((item: Omit<CartItem, "id">, options?: { open?: boolean }) => {
    setItems((prev) => {
      const existing = prev.find((i) => sameLine(i, item));
      if (existing) {
        return prev.map((i) =>
          i.id === existing.id
            ? { ...i, quantity: i.quantity + item.quantity, precioMetro: item.precioMetro, imageUrl: item.imageUrl ?? i.imageUrl, nombre: item.nombre }
            : i
        );
      }
      return [...prev, { ...item, id: generateCartItemId() }];
    });
    if (options?.open !== false) setIsOpen(true);
  }, [setItems]);

  const removeItem = useCallback((id: string) => {
    setItems((prev) => prev.filter((i) => i.id !== id));
  }, [setItems]);

  const updateQuantity = useCallback((id: string, quantity: number) => {
    if (quantity < 1) return;
    setItems((prev) =>
      prev.map((i) => (i.id === id ? { ...i, quantity } : i))
    );
  }, [setItems]);

  const openCart = useCallback(() => setIsOpen(true), []);
  const closeCart = useCallback(() => setIsOpen(false), []);

  /** Distinct cart lines (not meters/kg sum). */
  const itemCount = items.length;
  const subtotal = items.reduce((acc, i) => acc + i.precioMetro * i.quantity, 0);

  return (
    <CartContext.Provider
      value={{
        items,
        isOpen,
        isHydrated,
        addItem,
        removeItem,
        updateQuantity,
        clearCart,
        openCart,
        closeCart,
        itemCount,
        subtotal,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) {
    throw new Error("useCart must be used within CartProvider");
  }
  return ctx;
}
