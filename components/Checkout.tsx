"use client";
import Link from "next/link";
import { formatVoriWeight, money, store } from "@/data/products";
import { useStore } from "./Store";
import { useLines } from "./Cart";

export default function Checkout() {
  const { lines, total, totalGrams } = useLines();
  const { ready } = useStore();
  if (!ready) return <p className="sec">Loading your order...</p>;
  if (!lines.length)
    return (
      <div className="sec">
        <Link href="/shop" className="btn">
          Nothing to check out. Shop now
        </Link>
      </div>
    );

  const send = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const f = Array.from(new FormData(e.currentTarget)).map(([k, v]) => `${k}: ${v}`);
    const items = lines.map(
      (l) =>
        `${l.qty} × ${l.p.name} (${l.p.karat}, ${l.p.weightGrams}g, Size ${l.size}) = ${money(
          l.p.price * l.qty
        )}`
    );
    window.open(
      `https://wa.me/${store.whatsapp}?text=${encodeURIComponent(
        [
          `New Order — ${store.name}`,
          ...items,
          `Total Gold Weight: ${totalGrams.toFixed(2)}g (${formatVoriWeight(totalGrams)})`,
          `Grand Total: ${money(total)}`,
          ...f,
        ].join("\n")
      )}`,
      "_blank",
      "noopener"
    );
  };

  return (
    <section className="sec grid md:grid-cols-2 gap-10">
      <form onSubmit={send} className="grid gap-3">
        <h1 className="text-4xl mb-2">Checkout</h1>
        <input name="Full name" required placeholder="Full Name" className="field" />
        <input name="Phone" required type="tel" placeholder="Mobile Number (e.g. 017...)" className="field" />
        <input name="Email" type="email" placeholder="Email (optional)" className="field" />
        <select name="Delivery Option" className="field" defaultValue="Insured Dhaka Home Delivery">
          <option>Insured Dhaka Home Delivery</option>
          <option>Showroom Pickup (Bashundhara City, Dhaka)</option>
          <option>Outside Dhaka Insured Courier</option>
        </select>
        <select name="Payment Preference" className="field" defaultValue="Cash on Delivery / Showroom">
          <option>Cash on Delivery / Showroom</option>
          <option>bKash / Nagad</option>
          <option>Visa / Mastercard / Bank Transfer</option>
        </select>
        <input name="Address" required placeholder="Delivery Address & Area" className="field" />
        <button className="btn mt-2">Confirm Order on WhatsApp</button>
        <p className="text-xs opacity-70">
          No online payment is charged now. Our Prova Jewellers team will verify hallmark certificate &amp; confirm delivery with you on WhatsApp.
        </p>
      </form>

      <aside className="bg-white border border-champagne p-6 h-fit">
        <h2 className="text-2xl mb-4">Order Summary</h2>
        <div className="divide-y divide-champagne">
          {lines.map((l) => (
            <div key={l.i} className="flex justify-between py-2.5 text-sm">
              <div>
                <p className="font-medium">
                  {l.qty} × {l.p.name}
                </p>
                <p className="text-xs opacity-65">
                  {l.p.karat} · {l.p.weightGrams}g · Size {l.size}
                </p>
              </div>
              <span>{money(l.p.price * l.qty)}</span>
            </div>
          ))}
        </div>
        <div className="border-t border-gold mt-4 pt-3 space-y-1 text-sm">
          <p className="flex justify-between opacity-75">
            <span>Total Gold Weight</span>
            <span>
              {totalGrams.toFixed(2)}g ({formatVoriWeight(totalGrams)})
            </span>
          </p>
          <p className="flex justify-between text-lg font-medium pt-1">
            <span>Grand Total (incl. 5% VAT)</span>
            <span className="text-gold">{money(total)}</span>
          </p>
        </div>
      </aside>
    </section>
  );
}
