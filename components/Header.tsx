"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { Heart, Menu, ShoppingBag, X } from "lucide-react";
import { useStore } from "./Store";
import { goldRates, money, store } from "@/data/products";

const nav = [
  ["Home", "/"],
  ["Collections", "/#collections"],
  ["Shop", "/shop"],
  ["Videos", "/videos"],
  ["Gold Rate & Tools", "/#gold-tools"],
  ["About Us", "/about"],
  ["Contact", "/contact"],
];

export default function Header() {
  const [open, set] = useState(false);
  const { cart, wish, setDrawerOpen } = useStore();
  const path = usePathname();
  useEffect(() => set(false), [path]);
  const n = cart.reduce((a, l) => a + l.qty, 0);

  const links = nav.map(([t, h]) => (
    <Link key={h} href={h} onClick={() => set(false)} className="py-2 hover:text-gold transition">
      {t}
    </Link>
  ));

  return (
    <header className="sticky top-0 z-20 bg-ivory/95 backdrop-blur border-b border-champagne">
      <div className="bg-ink text-champagne text-center text-[11px] sm:text-xs py-2 px-4 flex flex-wrap items-center justify-center gap-x-4 gap-y-1">
        <span>
          <strong className="text-gold font-medium">Today&apos;s Gold Rate:</strong> 22K {money(goldRates["22K"].perVori)}/Vori
        </span>
        <span className="hidden sm:inline opacity-40">|</span>
        <span className="hidden sm:inline">21K {money(goldRates["21K"].perVori)}/Vori</span>
        <span className="hidden md:inline opacity-40">|</span>
        <span className="hidden md:inline">18K {money(goldRates["18K"].perVori)}/Vori</span>
        <Link href="/#gold-tools" className="underline text-gold hover:text-ivory">
          Calculator
        </Link>
      </div>

      <div className="wrap flex items-center justify-between h-16">
        <button
          className="lg:hidden p-1"
          aria-label="Menu"
          aria-expanded={open}
          onClick={() => set(!open)}
        >
          {open ? <X /> : <Menu />}
        </button>

        <Link href="/" className="font-serif text-2xl tracking-tight">
          {store.name}
        </Link>

        <nav className="hidden lg:flex gap-7 text-sm">{links}</nav>

        <div className="flex items-center gap-4 text-sm">
          <Link href="/wishlist" aria-label="Wishlist" className="flex items-center gap-1 hover:text-gold">
            <Heart size={19} />
            <span>{wish.length}</span>
          </Link>
          <button
            type="button"
            onClick={() => setDrawerOpen(true)}
            aria-label="Open jewellery bag"
            className="flex items-center gap-1.5 bg-ink text-ivory px-3 py-1.5 text-xs hover:bg-gold transition"
          >
            <ShoppingBag size={16} />
            <span>Bag ({n})</span>
          </button>
        </div>
      </div>

      {open && <nav className="lg:hidden flex flex-col px-5 pb-4 border-t border-champagne">{links}</nav>}
    </header>
  );
}
