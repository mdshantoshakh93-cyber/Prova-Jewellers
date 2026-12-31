import Photo from "@/components/Photo";
import Link from "next/link";
import Hero from "@/components/Hero";
import ProductGrid from "@/components/ProductGrid";
import GoldTools from "@/components/GoldTools";
import VideoShowcase from "@/components/VideoShowcase";
import Reviews from "@/components/Reviews";
import Newsletter from "@/components/Newsletter";
import { products, img } from "@/data/products";

const H = ({ t }: { t: string }) => <h2 className="text-3xl md:text-4xl mb-8">{t}</h2>;

export default function Home() {
  return (
    <>
      <Hero />

      <section id="collections" className="sec scroll-mt-28">
        <H t="Featured collections" />
        <div className="grid md:grid-cols-4 md:grid-rows-2 gap-3 md:h-[38rem]">
          {[
            ["Bridal Sets", img.gold],
            ["22K Gold", img.bracelet],
            ["Diamond Jewellery", img.ring],
          ].map(([c, s], i) => (
            <Link
              key={c}
              href={`/shop?category=${encodeURIComponent(c)}`}
              className={`group relative overflow-hidden h-72 md:h-full ${
                i === 0 ? "md:col-span-2 md:row-span-2" : "md:col-span-2"
              }`}
            >
              <Photo
                src={s}
                alt={c}
                className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
              />
              <span className="absolute inset-x-0 bottom-0 bg-ink/75 text-ivory p-5 font-serif text-2xl">
                {c}
              </span>
            </Link>
          ))}
        </div>
      </section>

      <section className="sec pt-4">
        <H t="Bestsellers & Bridal Picks" />
        <ProductGrid items={products.filter((p) => p.badge === "Bestseller" || p.badge === "Bridal Pick")} />
      </section>

      <GoldTools />

      <section className="sec pt-4">
        <H t="New arrivals" />
        <ProductGrid items={products.filter((p) => p.badge === "New Arrival")} />
      </section>

      <section className="bg-ink text-champagne text-center py-20 px-5">
        <p className="text-xs uppercase tracking-widest text-gold mb-2">Prova Bridal Atelier</p>
        <h2 className="text-3xl md:text-5xl mb-6">The Wedding Edit</h2>
        <Link className="btn bg-champagne text-ink hover:bg-gold hover:text-ivory" href="/shop?category=Bridal%20Sets">
          Explore Bridal Sets
        </Link>
      </section>

      <VideoShowcase />

      <section className="sec">
        <H t="Why choose Prova Jewellers" />
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {[
            ["Transparent Weight", "Every piece lists exact grams, Vori/Ana/Rotti, making charge, and 5% VAT upfront."],
            ["Hallmark Certified", "22K, 21K, and 18K gold tested and stamped for guaranteed purity."],
            ["Lifetime Exchange", "100% value exchange & free lifetime ultrasonic polish at our Dhaka showroom."],
            ["WhatsApp Concierge", "Confirm sizing, custom orders, or insured Dhaka delivery directly on WhatsApp."],
          ].map(([a, b]) => (
            <div key={a} className="border-t border-gold pt-4">
              <h3 className="text-xl mb-2">{a}</h3>
              <p className="text-sm opacity-80">{b}</p>
            </div>
          ))}
        </div>
      </section>

      <Reviews />
      <Newsletter />
    </>
  );
}
