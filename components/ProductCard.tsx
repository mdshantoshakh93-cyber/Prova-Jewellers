"use client";
import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { Eye, Heart, Scale, ShieldCheck, ShoppingBag, X } from "lucide-react";
import Photo from "./Photo";
import {
  Product,
  formatVoriWeight,
  getPriceBreakdown,
  money,
} from "@/data/products";
import { useStore } from "./Store";

export default function ProductCard({ p }: { p: Product }) {
  const { add, wish, toggle } = useStore();
  const [quickOpen, setQuickOpen] = useState(false);
  const [size, setSize] = useState(p.sizes[0]);
  const dialogRef = useRef<HTMLDialogElement>(null);

  const on = wish.includes(p.slug);
  const url = `/product/${p.slug}`;
  const voriText = formatVoriWeight(p.weightGrams);
  const breakdown = getPriceBreakdown(p);

  useEffect(() => {
    const d = dialogRef.current;
    if (!d) return;
    if (quickOpen && !d.open) d.showModal();
    else if (!quickOpen && d.open) d.close();
  }, [quickOpen]);

  useEffect(() => {
    const d = dialogRef.current;
    if (!d) return;
    const onClose = () => {
      d.returnValue = "";
      setQuickOpen(false);
    };
    d.addEventListener("close", onClose);
    if (!("closedBy" in HTMLDialogElement.prototype)) {
      let pressedOutside = false;
      const outside = (e: PointerEvent) => {
        const r = d.getBoundingClientRect();
        return e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom;
      };
      const onDown = (e: PointerEvent) => {
        pressedOutside = outside(e);
      };
      const onUp = (e: PointerEvent) => {
        if (pressedOutside && outside(e)) d.close();
      };
      d.addEventListener("pointerdown", onDown);
      d.addEventListener("pointerup", onUp);
      return () => {
        d.removeEventListener("close", onClose);
        d.removeEventListener("pointerdown", onDown);
        d.removeEventListener("pointerup", onUp);
      };
    }
    return () => d.removeEventListener("close", onClose);
  }, []);

  return (
    <>
      <article className="group flex flex-col bg-white border border-champagne/80 hover:border-gold transition duration-300 shadow-sm hover:shadow-md">
        <div className="relative overflow-hidden bg-champagne/30 aspect-[4/5]">
          <Link href={url} className="block h-full w-full">
            <Photo
              src={p.images[0]}
              alt={p.name}
              loading="lazy"
              className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
            />
            {p.images[1] && (
              <Photo
                src={p.images[1]}
                alt=""
                loading="lazy"
                className="absolute inset-0 h-full w-full object-cover opacity-0 transition duration-500 group-hover:opacity-100"
              />
            )}
          </Link>

          <div className="absolute left-2.5 top-2.5 flex flex-col items-start gap-1.5">
            <span className="bg-ink/90 text-champagne px-2.5 py-1 text-[11px] tracking-wider uppercase">
              {p.karat} {p.hallmark ? "· Hallmark" : ""}
            </span>
            {p.badge && (
              <span className="bg-gold text-ivory px-2.5 py-0.5 text-[11px] tracking-wide">
                {p.badge}
              </span>
            )}
          </div>

          <button
            type="button"
            onClick={() => toggle(p.slug)}
            aria-label="Wishlist"
            aria-pressed={on}
            className="absolute right-2.5 top-2.5 bg-ivory/95 hover:bg-white p-2 rounded-full shadow-sm transition"
          >
            <Heart size={17} className={on ? "text-gold" : "text-ink"} fill={on ? "currentColor" : "none"} />
          </button>

          <button
            type="button"
            onClick={() => setQuickOpen(true)}
            className="absolute inset-x-3 bottom-3 bg-ivory/95 hover:bg-ink hover:text-ivory text-ink py-2 text-xs tracking-wide uppercase flex items-center justify-center gap-1.5 opacity-0 translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 transition duration-300 shadow"
          >
            <Eye size={14} /> Quick View &amp; Price Breakdown
          </button>
        </div>

        <div className="p-4 flex flex-col flex-1 text-left gap-2">
          <div className="flex items-center justify-between text-[11px] uppercase tracking-wider text-ink/60">
            <span>{p.sku}</span>
            <span className="flex items-center gap-1 text-gold font-medium">
              <Scale size={12} /> {p.weightGrams}g ({voriText})
            </span>
          </div>

          <Link href={url} className="font-serif text-lg leading-snug hover:text-gold transition">
            {p.name}
          </Link>

          <div className="flex items-baseline gap-2 mt-0.5">
            <span className="text-lg font-medium text-ink">{money(p.price)}</span>
            {p.was && (
              <>
                <s className="text-xs opacity-50">{money(p.was)}</s>
                <span className="text-xs text-gold font-medium">
                  {Math.round((1 - p.price / p.was) * 100)}% off
                </span>
              </>
            )}
          </div>
          <p className="text-[11px] opacity-60">Incl. making charge &amp; 5% VAT</p>

          <div className="mt-auto pt-3 grid grid-cols-2 gap-2">
            <Link href={url} className="btn2 px-3 py-2.5 text-xs">
              Details
            </Link>
            <button
              type="button"
              className="btn px-3 py-2.5 text-xs"
              onClick={() => add(p.slug, p.sizes[0])}
            >
              <ShoppingBag size={14} /> Add to Bag
            </button>
          </div>
        </div>
      </article>

      <dialog
        ref={dialogRef}
        {...({ closedby: "any" } as Record<string, string>)}
        aria-labelledby={`qv-${p.slug}`}
        className="m-auto w-[92vw] max-w-2xl bg-ivory text-ink p-0 border border-champagne shadow-2xl"
      >
        <div className="grid sm:grid-cols-2">
          <div className="relative bg-champagne/30 aspect-square sm:aspect-auto">
            <Photo src={p.images[0]} alt={p.name} className="h-full w-full object-cover" />
            <span className="absolute left-3 top-3 bg-ink text-champagne px-2.5 py-1 text-xs">
              {p.karat} {p.hallmark ? "Hallmark" : ""}
            </span>
          </div>
          <div className="p-6 flex flex-col gap-3">
            <div className="flex items-start justify-between gap-2">
              <div>
                <p className="text-[11px] uppercase tracking-wider opacity-60">{p.sku}</p>
                <h1 id={`qv-${p.slug}`} className="text-2xl font-serif">
                  {p.name}
                </h1>
              </div>
              <button
                type="button"
                onClick={() => setQuickOpen(false)}
                aria-label="Close quick view"
                className="p-1.5 hover:bg-champagne/50 rounded-full"
              >
                <X size={18} />
              </button>
            </div>

            <div className="bg-white border border-champagne p-3 text-xs space-y-1.5">
              <div className="flex justify-between">
                <span className="opacity-70">Net Gold Weight</span>
                <span className="font-medium">
                  {p.weightGrams}g ({voriText})
                </span>
              </div>
              <div className="flex justify-between">
                <span className="opacity-70">Metal Value</span>
                <span>{money(breakdown.goldValue)}</span>
              </div>
              <div className="flex justify-between">
                <span className="opacity-70">Making Charge</span>
                <span>{money(breakdown.makingCharge)}</span>
              </div>
              {breakdown.stoneCost > 0 && (
                <div className="flex justify-between">
                  <span className="opacity-70">Diamond / Stone</span>
                  <span>{money(breakdown.stoneCost)}</span>
                </div>
              )}
              <div className="flex justify-between">
                <span className="opacity-70">Govt. VAT ({p.vatPercent}%)</span>
                <span>{money(breakdown.vatAmount)}</span>
              </div>
              <div className="flex justify-between border-t border-champagne pt-1.5 text-sm font-medium">
                <span>Total Price</span>
                <span className="text-gold">{money(p.price)}</span>
              </div>
            </div>

            <label className="text-xs">
              Select Size
              <select
                className="field mt-1 py-2"
                value={size}
                onChange={(e) => setSize(e.target.value)}
              >
                {p.sizes.map((s) => (
                  <option key={s}>{s}</option>
                ))}
              </select>
            </label>

            <div className="flex items-center gap-1.5 text-[11px] text-ink/70">
              <ShieldCheck size={14} className="text-gold shrink-0" />
              100% Hallmark Certified · Lifetime Exchange Guarantee
            </div>

            <div className="mt-auto grid grid-cols-2 gap-2 pt-2">
              <button
                type="button"
                className="btn px-3 py-2.5 text-xs"
                onClick={() => {
                  setQuickOpen(false);
                  add(p.slug, size);
                }}
              >
                <ShoppingBag size={14} /> Add to Bag
              </button>
              <Link
                href={url}
                onClick={() => setQuickOpen(false)}
                className="btn2 px-3 py-2.5 text-xs"
              >
                Full Details
              </Link>
            </div>
          </div>
        </div>
      </dialog>
    </>
  );
}
