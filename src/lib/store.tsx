import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from "react";
import { PRODUCTS, type Product, type Variant } from "@/data/products";

export type CartLine = { productId: string; variantId: string; qty: number };

type StoreValue = {
  cart: CartLine[];
  addToCart: (productId: string, variantId: string, qty?: number) => void;
  removeFromCart: (variantId: string) => void;
  setQty: (variantId: string, qty: number) => void;
  clearCart: () => void;
  cartCount: number;
  cartLines: { product: Product; variant: Variant; qty: number }[];
  subtotal: number;
  compare: string[];
  toggleCompare: (productId: string) => void;
  clearCompare: () => void;
  theme: "dark" | "light";
  toggleTheme: () => void;
};

const StoreContext = createContext<StoreValue | null>(null);

const readLS = <T,>(key: string, fallback: T): T => {
  if (typeof window === "undefined") return fallback;
  try {
    const raw = window.localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
};

export function StoreProvider({ children }: { children: ReactNode }) {
  const [cart, setCart] = useState<CartLine[]>([]);
  const [compare, setCompare] = useState<string[]>([]);
  const [theme, setTheme] = useState<"dark" | "light">("dark");

  useEffect(() => {
    setCart(readLS<CartLine[]>("dz.cart", []));
    setCompare(readLS<string[]>("dz.compare", []));
    setTheme(readLS<"dark" | "light">("dz.theme", "dark"));
  }, []);

  useEffect(() => {
    window.localStorage.setItem("dz.cart", JSON.stringify(cart));
  }, [cart]);
  useEffect(() => {
    window.localStorage.setItem("dz.compare", JSON.stringify(compare));
  }, [compare]);
  useEffect(() => {
    window.localStorage.setItem("dz.theme", JSON.stringify(theme));
    document.documentElement.classList.toggle("dark", theme === "dark");
  }, [theme]);

  const addToCart = useCallback((productId: string, variantId: string, qty = 1) => {
    setCart((prev) => {
      const existing = prev.find((l) => l.variantId === variantId);
      if (existing) return prev.map((l) => (l.variantId === variantId ? { ...l, qty: l.qty + qty } : l));
      return [...prev, { productId, variantId, qty }];
    });
  }, []);

  const removeFromCart = useCallback((variantId: string) => {
    setCart((prev) => prev.filter((l) => l.variantId !== variantId));
  }, []);

  const setQty = useCallback((variantId: string, qty: number) => {
    setCart((prev) =>
      qty <= 0
        ? prev.filter((l) => l.variantId !== variantId)
        : prev.map((l) => (l.variantId === variantId ? { ...l, qty } : l)),
    );
  }, []);

  const toggleCompare = useCallback((productId: string) => {
    setCompare((prev) =>
      prev.includes(productId) ? prev.filter((id) => id !== productId) : [...prev, productId].slice(-4),
    );
  }, []);

  const cartLines = useMemo(
    () =>
      cart.flatMap((line) => {
        const product = PRODUCTS.find((p) => p.id === line.productId);
        const variant = product?.variants.find((v) => v.id === line.variantId);
        return product && variant ? [{ product, variant, qty: line.qty }] : [];
      }),
    [cart],
  );

  const value: StoreValue = {
    cart,
    addToCart,
    removeFromCart,
    setQty,
    clearCart: () => setCart([]),
    cartCount: cart.reduce((s, l) => s + l.qty, 0),
    cartLines,
    subtotal: cartLines.reduce((s, l) => s + l.variant.price * l.qty, 0),
    compare,
    toggleCompare,
    clearCompare: () => setCompare([]),
    theme,
    toggleTheme: () => setTheme((t) => (t === "dark" ? "light" : "dark")),
  };

  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>;
}

export function useStore() {
  const ctx = useContext(StoreContext);
  if (!ctx) throw new Error("useStore must be used inside StoreProvider");
  return ctx;
}
