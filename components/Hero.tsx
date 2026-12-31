"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import {
  ChevronLeft,
  ChevronRight,
  Scale,
  ShieldCheck,
  ShoppingBag,
  Sparkles,
} from "lucide-react";
import { formatVoriWeight, money, products } from "@/data/products";
import { useStore } from "./Store";
import Photo from "./Photo";

const featuredSlides = products.slice(0, 5);

export default function Hero() {
  const [idx, setIdx] = useState(0);
  const [paused, setPaused] = useState(false);
  const { add } = useStore();

  useEffect(() => {
    if (paused) return;
    const timer = setInterval(() => {
      setIdx((prev) => (prev + 1) % featuredSlides.length);
    }, 3500);
    return () => clearInterval(timer);
  }, [paused]);

  const current = featuredSlides[idx];
  const prev = () => setIdx((i) => (i - 1 + featuredSlides.length) % featuredSlides.length);
  const next = () => setIdx((i) => (i + 1) % featuredSlides.length);

  return (
    <section
      className="relative overflow-hidden text-ivory"
      style={{
        backgroundColor: "#090806",
        backgroundImage: [
          "radial-gradient(circle at 18% 22%, rgba(168, 132, 63, 0.24) 0%, transparent 45%)",
          "radial-gradient(circle at 82% 70%, rgba(235, 221, 192, 0.16) 0%, transparent 48%)",
          "radial-gradient(circle at 50% 100%, rgba(168, 132, 63, 0.14) 0%, transparent 55%)",
          "repeating-linear-gradient(125deg, rgba(168, 132, 63, 0.04) 0px, rgba(168, 132, 63, 0.04) 1px, transparent 1px, transparent 36px)",
        ].join(", "),
      }}
    >
      {/* Subtle top-bottom golden hairline */}
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-gold/60 to-transparent" />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-gold/40 to-transparent" />

      <div className="wrap relative grid md:grid-cols-[1.15fr_1fr] gap-12 items-center py-14 md:py-20">
        <div>
          <span className="inline-flex items-center gap-2 border border-gold/40 bg-gold/10 px-3 py-1 text-[11px] uppercase tracking-[0.22em] text-champagne mb-5">
            <Sparkles size={12} className="text-gold" /> Prova Jewellers · Dhaka
          </span>

          <h1 className="text-5xl sm:text-6xl lg:text-7xl leading-[1.04]">
            Purity in every gram, crafted for generations
          </h1>

          <p className="mt-6 max-w-md text-base sm:text-lg text-champagne/85">
            22K &amp; 21K hallmark certified gold and IGI diamond pieces with transparent Vori/Gram weight and making-charge breakdown.
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              href="/shop"
              className="btn bg-champagne text-ink hover:bg-gold hover:text-ivory"
            >
              Shop Collection
            </Link>
            <Link href="/#gold-tools" className="btn border border-champagne/60 hover:border-gold">
              Today&apos;s Gold Rate
            </Link>
          </div>

          <div className="mt-8 pt-6 border-t border-champagne/20 grid grid-cols-3 gap-4 text-xs text-champagne/80 max-w-lg">
            <span className="flex items-center gap-1.5">
              <ShieldCheck size={15} className="text-gold shrink-0" /> 100% Hallmark
            </span>
            <span className="flex items-center gap-1.5">
              <Scale size={15} className="text-gold shrink-0" /> Exact Weight
            </span>
            <span className="flex items-center gap-1.5">
              <Sparkles size={15} className="text-gold shrink-0" /> Lifetime Exchange
            </span>
          </div>
        </div>

        {/* Auto-scrolling Arch Jewellery Showcase Card */}
        <div
          className="px-3 pt-3"
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
        >
          <div className="arch relative w-full aspect-[3/4] overflow-hidden bg-ink/80 shadow-2xl">
            {featuredSlides.map((item, i) => (
              <div
                key={item.slug}
                className={`absolute inset-0 transition-all duration-700 ${
                  i === idx ? "opacity-100 scale-100" : "opacity-0 scale-105 pointer-events-none"
                }`}
              >
                <Photo
                  src={item.images[0]}
                  alt={item.name}
                  className="w-full h-full object-cover"
                />
              </div>
            ))}

            {/* Top Karat pill */}
            <div className="absolute top-6 left-1/2 -translate-x-1/2 z-10 bg-ink/80 backdrop-blur-md border border-gold/40 px-3.5 py-1 text-[11px] uppercase tracking-widest text-champagne whitespace-nowrap">
              {current.karat} · {current.weightGrams}g ({formatVoriWeight(current.weightGrams)})
            </div>

            {/* Prev / Next arrows */}
            <button
              type="button"
              onClick={prev}
              aria-label="Previous jewellery"
              className="absolute left-3 top-1/2 -translate-y-1/2 z-10 bg-ink/60 hover:bg-gold text-ivory p-2 rounded-full backdrop-blur transition"
            >
              <ChevronLeft size={18} />
            </button>
            <button
              type="button"
              onClick={next}
              aria-label="Next jewellery"
              className="absolute right-3 top-1/2 -translate-y-1/2 z-10 bg-ink/60 hover:bg-gold text-ivory p-2 rounded-full backdrop-blur transition"
            >
              <ChevronRight size={18} />
            </button>

            {/* Bottom glassmorphic info + quick Add to Bag */}
            <div className="absolute inset-x-0 bottom-0 z-10 bg-gradient-to-t from-black/90 via-black/70 to-transparent p-5 pt-12">
              <div className="flex items-end justify-between gap-3">
                <div className="min-w-0">
                  <Link
                    href={`/product/${current.slug}`}
                    className="font-serif text-lg sm:text-xl text-ivory hover:text-gold transition block truncate"
                  >
                    {current.name}
                  </Link>
                  <p className="text-sm text-champagne font-medium mt-0.5">
                    {money(current.price)}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => add(current.slug, current.sizes[0])}
                  className="bg-champagne hover:bg-gold text-ink hover:text-ivory px-3.5 py-2 text-xs font-medium flex items-center gap-1.5 shrink-0 transition"
                >
                  <ShoppingBag size={14} /> Add
                </button>
              </div>

              {/* Progress dots */}
              <div className="flex items-center justify-center gap-1.5 mt-4">
                {featuredSlides.map((s, i) => (
                  <button
                    key={s.slug}
                    type="button"
                    aria-label={`Show ${s.name}`}
                    onClick={() => setIdx(i)}
                    className={`h-1.5 rounded-full transition-all ${
                      i === idx ? "w-6 bg-gold" : "w-1.5 bg-champagne/40 hover:bg-champagne/80"
                    }`}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
