export const store = {
  name: "Prova Jewellers",
  tagline: "Hallmark Certified Gold & Diamond Jewellery Since 2012",
  currency: "BDT",
  whatsapp: "8801700000000",
  phone: "+880 1700-000000",
  email: "care@provajewellers.com",
  address: "Level 4, Block B, Shop 28–30, Bashundhara City Shopping Complex, Dhaka",
  hours: "Sat – Thu: 10:30 AM – 8:30 PM (Closed Tuesday)",
};

export type KaratKey = "22K" | "21K" | "18K" | "Sonaton";

export const VORI_IN_GRAMS = 11.664;

export const goldRates: Record<
  KaratKey,
  { label: string; perVori: number; perGram: number; purity: string }
> = {
  "22K": {
    label: "22K Hallmark Gold",
    perVori: 142500,
    perGram: Math.round(142500 / VORI_IN_GRAMS),
    purity: "91.6% Pure Gold",
  },
  "21K": {
    label: "21K Hallmark Gold",
    perVori: 136000,
    perGram: Math.round(136000 / VORI_IN_GRAMS),
    purity: "87.5% Pure Gold",
  },
  "18K": {
    label: "18K Hallmark Gold",
    perVori: 116500,
    perGram: Math.round(116500 / VORI_IN_GRAMS),
    purity: "75.0% Pure Gold",
  },
  Sonaton: {
    label: "Traditional (Sonaton)",
    perVori: 96000,
    perGram: Math.round(96000 / VORI_IN_GRAMS),
    purity: "Traditional Craft",
  },
};

export const money = (n: number) =>
  "৳" + new Intl.NumberFormat("en-BD", { maximumFractionDigits: 0 }).format(Math.round(n));

export function gramsToVoriParts(grams: number) {
  const totalPoints = Math.round((grams / VORI_IN_GRAMS) * 16 * 6 * 10);
  const vori = Math.floor(totalPoints / 960);
  const remAfterVori = totalPoints % 960;
  const ana = Math.floor(remAfterVori / 60);
  const remAfterAna = remAfterVori % 60;
  const rotti = Math.floor(remAfterAna / 10);
  const point = remAfterAna % 10;
  return { vori, ana, rotti, point };
}

export function formatVoriWeight(grams: number): string {
  const { vori, ana, rotti } = gramsToVoriParts(grams);
  const parts: string[] = [];
  if (vori > 0) parts.push(`${vori} Vori`);
  if (ana > 0) parts.push(`${ana} Ana`);
  if (rotti > 0) parts.push(`${rotti} Rotti`);
  return parts.length ? parts.join(" ") : `${grams.toFixed(2)}g`;
}

const u = (id: string) =>
  `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=900&q=80`;

export const img = {
  ring: u("1605100804763-247f67b3557e"),
  necklace: u("1599643478518-a784e5dc4c8f"),
  earrings: u("1535632066927-ab7c9ab60908"),
  bracelet: u("1611591437281-460bfbe1220a"),
  gold: u("1515562141207-7a88fb7ce338"),
};

export const categories = [
  "22K Gold",
  "21K Gold",
  "Diamond Jewellery",
  "Bridal Sets",
  "Necklaces",
  "Churi & Bangles",
  "Rings",
  "Chains",
  "Earrings",
  "Pendants",
  "Silver Jewellery",
];

export type Product = {
  slug: string;
  sku: string;
  name: string;
  karat: KaratKey | "18K Diamond" | "925 Silver";
  weightGrams: number;
  makingCharge: number;
  stoneCost?: number;
  vatPercent: number;
  hallmark: boolean;
  price: number;
  was?: number;
  badge?: "New Arrival" | "Bestseller" | "Bridal Pick";
  images: string[];
  categories: string[];
  sizes: string[];
  description: string;
};

export function getPriceBreakdown(p: Product) {
  let goldValue = 0;
  if (p.karat === "22K" || p.karat === "21K" || p.karat === "18K" || p.karat === "Sonaton") {
    goldValue = Math.round(p.weightGrams * goldRates[p.karat].perGram);
  } else if (p.karat === "18K Diamond") {
    goldValue = Math.round(p.weightGrams * goldRates["18K"].perGram);
  } else {
    goldValue = Math.round(p.weightGrams * 240); // 925 Silver per gram
  }
  const stoneCost = p.stoneCost ?? 0;
  const subtotal = goldValue + p.makingCharge + stoneCost;
  const vatAmount = Math.round((subtotal * p.vatPercent) / 100);
  const total = subtotal + vatAmount;
  return { goldValue, makingCharge: p.makingCharge, stoneCost, vatAmount, total };
}

function makeProduct(input: {
  sku: string;
  name: string;
  karat: Product["karat"];
  weightGrams: number;
  makingCharge: number;
  stoneCost?: number;
  image: string;
  cats: string;
  sizes: string;
  description: string;
  badge?: Product["badge"];
  discountPercent?: number;
}): Product {
  const draft: Product = {
    slug: input.name.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, ""),
    sku: input.sku,
    name: input.name,
    karat: input.karat,
    weightGrams: input.weightGrams,
    makingCharge: input.makingCharge,
    stoneCost: input.stoneCost,
    vatPercent: 5,
    hallmark: input.karat !== "925 Silver",
    price: 0,
    badge: input.badge,
    images: [...new Set([input.image, img.gold])],
    categories: input.cats.split(","),
    sizes: input.sizes.split(","),
    description: input.description,
  };
  const { total } = getPriceBreakdown(draft);
  draft.price = total;
  if (input.discountPercent) {
    draft.was = Math.round(total / (1 - input.discountPercent / 100));
  }
  return draft;
}

export const products: Product[] = [
  makeProduct({
    sku: "PJ-NL-101",
    name: "Rani Heritage Bridal Sitahar",
    karat: "22K",
    weightGrams: 29.16, // 2.5 Vori (2 Vori 8 Ana)
    makingCharge: 24500,
    image: img.gold,
    cats: "22K Gold,Bridal Sets,Necklaces",
    sizes: "16 in,18 in,20 in",
    description:
      "Handcrafted 22K hallmark bridal sitahar with intricate filigree work, designed for Bangladeshi wedding ceremonies.",
    badge: "Bridal Pick",
  }),
  makeProduct({
    sku: "PJ-RG-102",
    name: "Solene Diamond Solitaire Ring",
    karat: "18K Diamond",
    weightGrams: 4.37, // 6 Ana
    makingCharge: 9500,
    stoneCost: 68000,
    image: img.ring,
    cats: "Diamond Jewellery,Rings,Bridal Sets",
    sizes: "10,12,14,16,18",
    description:
      "IGI-certified natural solitaire diamond set in 18K hallmark gold with a sleek comfort-fit band.",
    badge: "Bestseller",
  }),
  makeProduct({
    sku: "PJ-BG-103",
    name: "Ananda 22K Gold Churi Pair",
    karat: "22K",
    weightGrams: 17.5, // 1.5 Vori
    makingCharge: 15500,
    image: img.bracelet,
    cats: "22K Gold,Churi & Bangles,Bridal Sets",
    sizes: "2.4,2.6,2.8",
    description:
      "Classic rounded 22K gold churi pair with fine laser-cut floral detailing and BSTI hallmark stamp.",
    badge: "Bestseller",
    discountPercent: 6,
  }),
  makeProduct({
    sku: "PJ-PD-104",
    name: "Meridian 21K Gold Locket",
    karat: "21K",
    weightGrams: 5.83, // 8 Ana
    makingCharge: 6200,
    image: img.necklace,
    cats: "21K Gold,Pendants,Necklaces",
    sizes: "16 in,18 in",
    description:
      "Minimal 21K hallmark gold pendant crafted for everyday elegance and gifting.",
    badge: "New Arrival",
    discountPercent: 8,
  }),
  makeProduct({
    sku: "PJ-ER-105",
    name: "Celeste Diamond Jhumka Drops",
    karat: "18K Diamond",
    weightGrams: 7.29, // 10 Ana
    makingCharge: 11000,
    stoneCost: 42000,
    image: img.earrings,
    cats: "Diamond Jewellery,Earrings",
    sizes: "Standard",
    description:
      "Light-catching diamond drop earrings with secure screw-back lock for effortless evening wear.",
    badge: "Bestseller",
  }),
  makeProduct({
    sku: "PJ-CH-106",
    name: "Nawab 22K Rope Gold Chain",
    karat: "22K",
    weightGrams: 11.66, // 1 Vori
    makingCharge: 11500,
    image: img.gold,
    cats: "22K Gold,Chains,Necklaces",
    sizes: "18 in,20 in,22 in",
    description:
      "Solid 1 Vori 22K hallmark rope chain with double-safety box clasp, suitable for men and women.",
    badge: "New Arrival",
  }),
  makeProduct({
    sku: "PJ-NL-107",
    name: "Etoile Bridal Diamond Necklace",
    karat: "18K Diamond",
    weightGrams: 16.04, // 1 Vori 6 Ana
    makingCharge: 22000,
    stoneCost: 145000,
    image: img.necklace,
    cats: "Diamond Jewellery,Necklaces,Bridal Sets",
    sizes: "16 in,18 in",
    description:
      "Graduated natural diamond bridal necklace crafted in 18K hallmark gold for milestone celebrations.",
    discountPercent: 5,
  }),
  makeProduct({
    sku: "PJ-RG-108",
    name: "Zara 21K Daily Gold Ring",
    karat: "21K",
    weightGrams: 2.92, // 4 Ana
    makingCharge: 3800,
    image: img.ring,
    cats: "21K Gold,Rings",
    sizes: "10,12,14,16",
    description:
      "Lightweight 4 Ana 21K hallmark gold ring with satin-matte edges, ideal for daily wear.",
    badge: "New Arrival",
  }),
  makeProduct({
    sku: "PJ-BR-109",
    name: "Luna 925 Sterling Bracelet",
    karat: "925 Silver",
    weightGrams: 14.0,
    makingCharge: 2200,
    image: img.bracelet,
    cats: "Silver Jewellery,Churi & Bangles",
    sizes: "Small,Medium,Large",
    description:
      "Rhodium-plated 925 sterling silver wrist bracelet with anti-tarnish finish.",
  }),
];

export const reviews = [
  [
    "Nusrat Jahan",
    5,
    "18 Dec 2026",
    "Bought my bridal sitahar from Prova Jewellers. Exact weight and transparent making charge!",
  ],
  [
    "Tanvir Ahmed",
    5,
    "04 Dec 2026",
    "The gold weight breakdown in Vori & Ana made comparing prices super easy. Highly trusted.",
  ],
  [
    "Farhana Kabir",
    5,
    "21 Nov 2026",
    "Ordered a 22K churi pair via WhatsApp—hallmark certificate and packaging were top notch.",
  ],
] as const;
