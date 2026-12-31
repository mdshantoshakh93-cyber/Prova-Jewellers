"use client";
import Photo from "./Photo";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { MessageCircle, Scale, ShieldCheck, Sparkles } from "lucide-react";
import {
  Product,
  formatVoriWeight,
  getPriceBreakdown,
  money,
  store,
} from "@/data/products";
import { useStore } from "./Store";

export default function ProductDetails({ p }: { p: Product }) {
  const [pic, setPic] = useState(0);
  const [size, setSize] = useState(p.sizes[0]);
  const [q, setQ] = useState(1);
  const [zoom, setZoom] = useState(false);
  const [pos, setPos] = useState("50% 50%");
  const { add, toggle, wish } = useStore();
  const router = useRouter();

  const voriText = formatVoriWeight(p.weightGrams);
  const breakdown = getPriceBreakdown(p);

  const askWhatsApp = () => {
    const msg = `Assalamu Alaikum ${store.name}, I'm interested in ${p.name} (SKU: ${p.sku}, ${p.karat}, ${p.weightGrams}g / ${voriText}, Size: ${size}, Price: ${money(p.price)}).`;
    window.open(`https://wa.me/${store.whatsapp}?text=${encodeURIComponent(msg)}`, "_blank", "noopener");
  };

  return (
    <section className="sec grid md:grid-cols-2 gap-10 items-start">
      <div>
        <button
          aria-label="Toggle zoom"
          className="block w-full overflow-hidden aspect-square cursor-zoom-in bg-champagne/30 border border-champagne"
          onClick={() => setZoom(!zoom)}
          onPointerMove={(e) => {
            const r = e.currentTarget.getBoundingClientRect();
            setPos(`${((e.clientX - r.left) / r.width) * 100}% ${((e.clientY - r.top) / r.height) * 100}%`);
          }}
        >
          <Photo
            src={p.images[pic]}
            alt={p.name}
            style={{ transformOrigin: pos, transform: zoom ? "scale(2.2)" : "none" }}
            className="w-full h-full object-cover transition-transform"
          />
        </button>
        <div className="flex gap-2 mt-3">
          {p.images.map((s, i) => (
            <button
              key={s}
              aria-label={`Image ${i + 1}`}
              onClick={() => setPic(i)}
              className={`border-2 ${i === pic ? "border-gold" : "border-transparent"}`}
            >
              <Photo src={s} alt="" className="w-20 h-20 object-cover" />
            </button>
          ))}
        </div>
      </div>

      <div className="flex flex-col items-start gap-4">
        <div className="flex flex-wrap items-center gap-2 text-xs">
          <span className="bg-ink text-champagne px-2.5 py-1 uppercase tracking-wider">
            {p.karat} {p.hallmark ? "· Hallmark Certified" : ""}
          </span>
          <span className="border border-gold text-gold px-2.5 py-1">SKU: {p.sku}</span>
        </div>

        <h1 className="text-3xl md:text-4xl">{p.name}</h1>

        <div className="flex items-baseline gap-3">
          <span className="text-3xl font-serif">{money(p.price)}</span>
          {p.was && <s className="text-base opacity-55">{money(p.was)}</s>}
        </div>

        <p className="text-sm leading-relaxed opacity-85">{p.description}</p>

        {/* Gold Weight & Price Breakdown Box */}
        <div className="w-full bg-white border border-champagne p-4 space-y-2 text-sm">
          <div className="flex items-center justify-between border-b border-champagne pb-2">
            <span className="font-serif text-base flex items-center gap-2">
              <Scale size={16} className="text-gold" /> Gold Weight &amp; Price Breakdown
            </span>
            <span className="text-xs text-gold font-medium">
              {p.weightGrams}g ({voriText})
            </span>
          </div>
          <div className="flex justify-between text-xs">
            <span className="opacity-70">Purity / Karat</span>
            <span>{p.karat}</span>
          </div>
          <div className="flex justify-between text-xs">
            <span className="opacity-70">Metal Value ({p.weightGrams}g)</span>
            <span>{money(breakdown.goldValue)}</span>
          </div>
          <div className="flex justify-between text-xs">
            <span className="opacity-70">Making Charge</span>
            <span>{money(breakdown.makingCharge)}</span>
          </div>
          {breakdown.stoneCost > 0 && (
            <div className="flex justify-between text-xs">
              <span className="opacity-70">Diamond / Stone Value</span>
              <span>{money(breakdown.stoneCost)}</span>
            </div>
          )}
          <div className="flex justify-between text-xs">
            <span className="opacity-70">Govt. VAT ({p.vatPercent}%)</span>
            <span>{money(breakdown.vatAmount)}</span>
          </div>
          <div className="flex justify-between border-t border-champagne pt-2 font-medium">
            <span>Total Payable</span>
            <span className="text-gold">{money(p.price)}</span>
          </div>
        </div>

        <div className="grid sm:grid-cols-2 gap-3 w-full">
          <label className="text-xs">
            Size
            <select className="field mt-1" value={size} onChange={(e) => setSize(e.target.value)}>
              {p.sizes.map((s) => (
                <option key={s}>{s}</option>
              ))}
            </select>
          </label>
          <label className="text-xs">
            Quantity
            <input
              type="number"
              min={1}
              className="field mt-1"
              value={q}
              onChange={(e) => setQ(Math.max(1, Math.floor(+e.target.value) || 1))}
            />
          </label>
        </div>

        <div className="flex flex-wrap gap-3 w-full pt-1">
          <button type="button" className="btn flex-1" onClick={() => add(p.slug, size, q)}>
            Add to Bag
          </button>
          <button
            type="button"
            className="btn2 flex-1"
            onClick={() => {
              add(p.slug, size, q, false);
              router.push("/checkout");
            }}
          >
            Buy Now
          </button>
        </div>

        <div className="flex flex-wrap gap-3 w-full">
          <button type="button" className="btn2 flex-1 text-xs py-2.5" onClick={askWhatsApp}>
            <MessageCircle size={15} /> Ask on WhatsApp
          </button>
          <button
            type="button"
            className="btn2 flex-1 text-xs py-2.5"
            onClick={() => toggle(p.slug)}
          >
            {wish.includes(p.slug) ? "Saved in Wishlist" : "Save to Wishlist"}
          </button>
        </div>

        <div className="w-full grid sm:grid-cols-2 gap-2 pt-2 text-xs opacity-75">
          <p className="flex items-center gap-1.5">
            <ShieldCheck size={15} className="text-gold" /> BSTI / BAJUS Hallmark Certified
          </p>
          <p className="flex items-center gap-1.5">
            <Sparkles size={15} className="text-gold" /> Free Lifetime Polish &amp; Exchange
          </p>
        </div>
      </div>
    </section>
  );
}
