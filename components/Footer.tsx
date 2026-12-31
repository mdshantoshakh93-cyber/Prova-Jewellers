import Link from "next/link";
import { Mail, MapPin, MessageCircle, Phone, ShieldCheck } from "lucide-react";
import { store } from "@/data/products";

export default function Footer() {
  return (
    <footer className="bg-ink text-champagne border-t border-gold/30">
      <div className="sec pb-12 grid gap-10 sm:grid-cols-2 lg:grid-cols-4 text-sm">
        <div className="space-y-3">
          <h2 className="text-3xl text-ivory">{store.name}</h2>
          <p className="text-xs leading-relaxed opacity-80">{store.tagline}</p>
          <p className="text-xs flex items-center gap-1.5 text-gold pt-1">
            <ShieldCheck size={15} /> 100% BSTI &amp; BAJUS Hallmark Certified
          </p>
        </div>

        <div className="flex flex-col gap-2.5">
          <h3 className="text-ivory text-base mb-1">Collections</h3>
          <Link href="/shop?category=Bridal%20Sets" className="opacity-80 hover:text-gold transition">
            Bridal &amp; Wedding Sets
          </Link>
          <Link href="/shop?category=22K%20Gold" className="opacity-80 hover:text-gold transition">
            22K Hallmark Gold
          </Link>
          <Link href="/shop?category=21K%20Gold" className="opacity-80 hover:text-gold transition">
            21K Hallmark Gold
          </Link>
          <Link href="/shop?category=Diamond%20Jewellery" className="opacity-80 hover:text-gold transition">
            Diamond Jewellery
          </Link>
          <Link href="/shop?category=Churi%20%26%20Bangles" className="opacity-80 hover:text-gold transition">
            Churi &amp; Bangles
          </Link>
        </div>

        <div className="flex flex-col gap-2.5">
          <h3 className="text-ivory text-base mb-1">Customer Care &amp; Tools</h3>
          <Link href="/videos" className="opacity-80 hover:text-gold transition">
            Jewellery Videos
          </Link>
          <Link href="/#gold-tools" className="opacity-80 hover:text-gold transition">
            Today&apos;s Gold Rate
          </Link>
          <Link href="/#gold-tools" className="opacity-80 hover:text-gold transition">
            Vori / Gram Converter &amp; Zakat
          </Link>
          <Link href="/about" className="opacity-80 hover:text-gold transition">
            Hallmark &amp; Exchange Policy
          </Link>
          <Link href="/reviews" className="opacity-80 hover:text-gold transition">
            Customer Reviews
          </Link>
          <Link href="/wishlist" className="opacity-80 hover:text-gold transition">
            Saved Wishlist
          </Link>
        </div>

        <div className="flex flex-col gap-2.5">
          <h3 className="text-ivory text-base mb-1">Showroom &amp; Contact</h3>
          <p className="text-xs opacity-80 flex items-start gap-2 leading-relaxed">
            <MapPin size={15} className="text-gold shrink-0 mt-0.5" />
            <span>{store.address}</span>
          </p>
          <a
            href={`tel:${store.phone.replace(/\s+/g, "")}`}
            className="text-xs opacity-80 hover:text-gold flex items-center gap-2"
          >
            <Phone size={14} className="text-gold shrink-0" /> {store.phone}
          </a>
          <a
            href={`https://wa.me/${store.whatsapp}`}
            target="_blank"
            rel="noopener"
            className="text-xs opacity-80 hover:text-gold flex items-center gap-2"
          >
            <MessageCircle size={14} className="text-gold shrink-0" /> WhatsApp Concierge
          </a>
          <a
            href={`mailto:${store.email}`}
            className="text-xs opacity-80 hover:text-gold flex items-center gap-2"
          >
            <Mail size={14} className="text-gold shrink-0" /> {store.email}
          </a>
          <p className="text-[11px] opacity-60 pt-1">{store.hours}</p>
        </div>
      </div>

      <div className="border-t border-champagne/15 py-5">
        <div className="wrap flex flex-col sm:flex-row items-center justify-between gap-3 text-xs opacity-70">
          <p>© {new Date().getFullYear()} {store.name}. All rights reserved.</p>
          <div className="flex flex-wrap items-center gap-3">
            <span className="border border-champagne/30 px-2 py-0.5">bKash</span>
            <span className="border border-champagne/30 px-2 py-0.5">Nagad</span>
            <span className="border border-champagne/30 px-2 py-0.5">Visa / Mastercard</span>
            <span className="border border-champagne/30 px-2 py-0.5">Cash on Delivery</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
