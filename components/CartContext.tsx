'use client';

import React, { createContext, useContext, useState, useSyncExternalStore } from 'react';
import { WHISKEY_PRODUCTS, type WhiskeyProduct } from '@/data/whiskey';

export interface CartItem {
  product: WhiskeyProduct;
  quantity: number;
}

interface CartContextValue {
  items: CartItem[];
  isOpen: boolean;
  totalItems: number;
  subtotalPln: number;
  subtotalGbp: number;
  openCart: () => void;
  closeCart: () => void;
  addItem: (product: WhiskeyProduct, quantity?: number) => void;
  updateQuantity: (slug: string, quantity: number) => void;
  removeItem: (slug: string) => void;
  clearCart: () => void;
}

const CartContext = createContext<CartContextValue | null>(null);

const STORAGE_KEY = 'dwp_cart_v1';
const EMPTY_CART: CartItem[] = [];

let cachedRaw: string | null = null;
let cachedParsed: CartItem[] = EMPTY_CART;

function getCartSnapshot(): CartItem[] {
  if (typeof window === 'undefined') return EMPTY_CART;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (raw === cachedRaw) {
      return cachedParsed;
    }
    cachedRaw = raw;
    if (!raw) {
      cachedParsed = EMPTY_CART;
      return cachedParsed;
    }
    const parsed = JSON.parse(raw) as CartItem[];
    cachedParsed = Array.isArray(parsed) ? parsed : EMPTY_CART;
    return cachedParsed;
  } catch {
    return EMPTY_CART;
  }
}

function subscribeCart(callback: () => void): () => void {
  window.addEventListener('storage', callback);
  window.addEventListener('dwp-cart-updated', callback);
  return () => {
    window.removeEventListener('storage', callback);
    window.removeEventListener('dwp-cart-updated', callback);
  };
}

function writeCart(nextItems: CartItem[]) {
  try {
    const raw = JSON.stringify(nextItems);
    cachedRaw = raw;
    cachedParsed = nextItems;
    window.localStorage.setItem(STORAGE_KEY, raw);
    window.dispatchEvent(new Event('dwp-cart-updated'));
  } catch {
    // Ignore storage errors
  }
}

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [isOpen, setIsOpen] = useState(false);

  const items = useSyncExternalStore(
    subscribeCart,
    getCartSnapshot,
    () => EMPTY_CART
  );

  const addItem = (product: WhiskeyProduct, quantity = 1) => {
    const current = getCartSnapshot();
    const existing = current.find((i) => i.product.slug === product.slug);
    const next = existing
      ? current.map((i) =>
          i.product.slug === product.slug
            ? { ...i, quantity: i.quantity + quantity }
            : i
        )
      : [...current, { product, quantity }];
    writeCart(next);
    setIsOpen(true);
  };

  const updateQuantity = (slug: string, quantity: number) => {
    const current = getCartSnapshot();
    const next =
      quantity <= 0
        ? current.filter((i) => i.product.slug !== slug)
        : current.map((i) => (i.product.slug === slug ? { ...i, quantity } : i));
    writeCart(next);
  };

  const removeItem = (slug: string) => {
    const current = getCartSnapshot();
    writeCart(current.filter((i) => i.product.slug !== slug));
  };

  const clearCart = () => writeCart(EMPTY_CART);

  const totalItems = items.reduce((acc, item) => acc + item.quantity, 0);
  const subtotalPln = items.reduce(
    (acc, item) => acc + item.product.pricePln * item.quantity,
    0
  );
  const subtotalGbp = items.reduce((acc, item) => {
    const matched = WHISKEY_PRODUCTS.find((p) => p.slug === item.product.slug);
    const unitGbp =
      item.product.priceGbp ??
      matched?.priceGbp ??
      Math.round(item.product.pricePln * 0.1975 * 100) / 100;
    return acc + unitGbp * item.quantity;
  }, 0);

  return (
    <CartContext.Provider
      value={{
        items,
        isOpen,
        totalItems,
        subtotalPln,
        subtotalGbp,
        openCart: () => setIsOpen(true),
        closeCart: () => setIsOpen(false),
        addItem,
        updateQuantity,
        removeItem,
        clearCart,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) {
    throw new Error('useCart must be used within CartProvider');
  }
  return ctx;
}
