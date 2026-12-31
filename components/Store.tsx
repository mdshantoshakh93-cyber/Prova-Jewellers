"use client";
import { createContext, useContext, useEffect, useState } from "react";

export type Line = { slug: string; size: string; qty: number };

type StoreState = {
  cart: Line[];
  wish: string[];
  ready: boolean;
  drawerOpen: boolean;
  setDrawerOpen: (v: boolean) => void;
  add: (s: string, size: string, q?: number, openDrawer?: boolean) => void;
  setQty: (i: number, q: number) => void;
  toggle: (s: string) => void;
  clear: () => void;
};

const C = createContext<StoreState>(null!);
export const useStore = () => useContext(C);

export function StoreProvider({ children }: { children: React.ReactNode }) {
  const [cart, setCart] = useState<Line[]>([]);
  const [wish, setWish] = useState<string[]>([]);
  const [ready, setReady] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);

  useEffect(() => {
    try {
      const d = JSON.parse(localStorage.getItem("prova_jewellers") || "{}");
      setCart(Array.isArray(d.cart) ? d.cart : []);
      setWish(Array.isArray(d.wish) ? d.wish : []);
    } catch {}
    setReady(true);
  }, []);

  useEffect(() => {
    if (ready) {
      try {
        localStorage.setItem("prova_jewellers", JSON.stringify({ cart, wish }));
      } catch {}
    }
  }, [cart, wish, ready]);

  const add = (slug: string, size: string, q = 1, openDrawer = true) => {
    setCart((c) =>
      c.some((l) => l.slug === slug && l.size === size)
        ? c.map((l) => (l.slug === slug && l.size === size ? { ...l, qty: l.qty + q } : l))
        : [...c, { slug, size, qty: q }]
    );
    if (openDrawer) setDrawerOpen(true);
  };

  const setQty = (i: number, q: number) =>
    setCart((c) => (q < 1 ? c.filter((_, n) => n !== i) : c.map((l, n) => (n === i ? { ...l, qty: q } : l))));

  const toggle = (s: string) =>
    setWish((w) => (w.includes(s) ? w.filter((x) => x !== s) : [...w, s]));

  return (
    <C.Provider
      value={{
        cart,
        wish,
        ready,
        drawerOpen,
        setDrawerOpen,
        add,
        setQty,
        toggle,
        clear: () => setCart([]),
      }}
    >
      {children}
    </C.Provider>
  );
}
