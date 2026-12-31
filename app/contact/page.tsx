import { store } from "@/data/products";

export const metadata = { title: "Contact" };

export default function ContactPage() {
  return (
    <section className="sec max-w-3xl space-y-6">
      <h1 className="text-4xl">Contact {store.name}</h1>
      <p className="opacity-85">
        Visit our Dhaka showroom or reach out on WhatsApp for custom bridal orders, gold weight inquiries, or insured delivery.
      </p>
      <div className="bg-white border border-champagne p-6 space-y-2 text-sm">
        <p>
          <strong>Showroom:</strong> {store.address}
        </p>
        <p>
          <strong>Phone:</strong> {store.phone}
        </p>
        <p>
          <strong>Email:</strong> {store.email}
        </p>
        <p>
          <strong>Hours:</strong> {store.hours}
        </p>
      </div>
      <div className="flex flex-wrap gap-3">
        <a className="btn" href={`https://wa.me/${store.whatsapp}`} target="_blank" rel="noopener">
          Message on WhatsApp
        </a>
        <a className="btn2" href={`mailto:${store.email}`}>
          Send an Email
        </a>
      </div>
    </section>
  );
}
