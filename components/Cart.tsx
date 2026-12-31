"use client";
import Photo from "./Photo";
import Link from "next/link";
import { products, money, formatVoriWeight } from "@/data/products";
import { useStore } from "./Store";

export function useLines() {
  const { cart } = useStore();
  const lines = cart
    .map((l, i) => ({ ...l, i, p: products.find((p) => p.slug === l.slug)! }))
    .filter((l) => l.p);
  return {
    lines,
    total: lines.reduce((a, l) => a + l.p.price * l.qty, 0),
    totalGrams: lines.reduce((a, l) => a + l.p.weightGrams * l.qty, 0),
  };
}

export default function Cart() {
  const { lines, total, totalGrams } = useLines();
  const { setQty, ready } = useStore();
  if (!ready) return <p className="sec">Loading your jewellery bag...</p>;

  return (
    <section className="sec max-w-3xl">
      <h1 className="text-4xl mb-6">Your Jewellery Bag</h1>
      {!lines.length ? (
        <Link href="/shop" className="btn">
          Your bag is empty. Shop now
        </Link>
      ) : (
        <>
          {lines.map((l) => (
            <div key={l.slug + l.size} className="flex gap-4 border-b border-champagne py-4">
              <Photo src={l.p.images[0]} alt={l.p.name} className="w-20 h-24 object-cover bg-champagne" />
              <div className="flex-1">
                <Link href={`/product/${l.slug}`} className="font-serif text-lg hover:text-gold">
                  {l.p.name}
                </Link>
                <p className="text-xs text-gold mt-0.5">
                  {l.p.karat} · {l.p.weightGrams}g ({formatVoriWeight(l.p.weightGrams)})
                </p>
                <p className="text-xs opacity-70">Size: {l.size}</p>
                <div className="flex items-center gap-3 mt-2">
                  <button
                    aria-label="Decrease"
                    onClick={() => setQty(l.i, l.qty - 1)}
                    className="px-2 border border-champagne bg-white"
                  >
                    −
                  </button>
                  <span className="text-sm">{l.qty}</span>
                  <button
                    aria-label="Increase"
                    onClick={() => setQty(l.i, l.qty + 1)}
                    className="px-2 border border-champagne bg-white"
                  >
                    +
                  </button>
                  <button onClick={() => setQty(l.i, 0)} className="text-xs underline ml-2">
                    Remove
                  </button>
                </div>
              </div>
              <p className="font-medium">{money(l.p.price * l.qty)}</p>
            </div>
          ))}
          <div className="text-right py-5 space-y-1">
            <p className="text-sm opacity-75">
              Total Net Weight: {totalGrams.toFixed(2)}g ({formatVoriWeight(totalGrams)})
            </p>
            <p className="text-xl font-serif">Total (incl. 5% VAT): {money(total)}</p>
            <p className="text-xs opacity-60">Delivery &amp; showroom pickup confirmed during checkout.</p>
          </div>
          <Link href="/checkout" className="btn">
            Proceed to Checkout
          </Link>
        </>
      )}
    </section>
  );
}
