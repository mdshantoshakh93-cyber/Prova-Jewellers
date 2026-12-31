import { store } from "@/data/products";

export const metadata = { title: "About Us" };

export default function AboutPage() {
  return (
    <section className="sec max-w-3xl space-y-6">
      <h1 className="text-4xl">About {store.name}</h1>
      <p className="leading-relaxed">
        {store.name} brings together 22K &amp; 21K hallmark-certified gold, bridal heritage sets, and natural diamond jewellery in Dhaka. Every piece is weighed accurately in both grams and traditional Bangladeshi units (Vori, Ana, Rotti) with transparent making charges and 5% VAT.
      </p>
      <div className="grid sm:grid-cols-2 gap-4 pt-2">
        <div className="bg-white border border-champagne p-5">
          <h2 className="text-xl mb-2">Hallmark &amp; Purity Guarantee</h2>
          <p className="text-sm opacity-80">
            All 22K (91.6%), 21K (87.5%), and 18K (75.0%) gold ornaments carry BSTI/BAJUS hallmark certification and a purity warranty card.
          </p>
        </div>
        <div className="bg-white border border-champagne p-5">
          <h2 className="text-xl mb-2">Lifetime Exchange &amp; Polish</h2>
          <p className="text-sm opacity-80">
            Enjoy 100% gold value exchange against current market rates and complimentary ultrasonic cleaning at our Bashundhara City showroom.
          </p>
        </div>
      </div>
    </section>
  );
}
