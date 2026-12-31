"use client";
import { useState } from "react";
import Link from "next/link";
import { Film, Plus, Scale, ShoppingBag, Upload } from "lucide-react";
import { formatVoriWeight, money, products } from "@/data/products";
import { useStore } from "./Store";
import Photo from "./Photo";

type VideoItem = {
  id: string;
  title: string;
  description: string;
  videoUrl: string;
  posterUrl: string;
  productSlug: string;
};

function getYouTubeId(url: string): string | null {
  if (!url) return null;
  const m = url.match(
    /(?:youtube\.com\/(?:watch\?v=|embed\/|shorts\/)|youtu\.be\/)([A-Za-z0-9_-]{11})/
  );
  return m ? m[1] : null;
}

const initialVideos: VideoItem[] = [
  {
    id: "v-1",
    title: "22K Bridal Sitahar Craftsmanship",
    description: "Closer look at handcrafted 22K hallmark bridal gold necklace designs.",
    videoUrl: "https://www.youtube.com/watch?v=M5fpdecnjR8",
    posterUrl: products[0].images[0],
    productSlug: products[0].slug,
  },
  {
    id: "v-2",
    title: "Solitaire Diamond Ring Showcase",
    description: "IGI-certified natural solitaire ring in 18K hallmark gold.",
    videoUrl: "https://www.youtube.com/watch?v=BOrGozdiT7A",
    posterUrl: products[1].images[0],
    productSlug: products[1].slug,
  },
  {
    id: "v-3",
    title: "22K Gold & Diamond Bangles",
    description: "Traditional & modern crafted gold churi and bangles collection.",
    videoUrl: "https://www.youtube.com/watch?v=X-OhyMT8AaI",
    posterUrl: products[2].images[0],
    productSlug: products[2].slug,
  },
];

export default function VideoShowcase() {
  const [videos, setVideos] = useState<VideoItem[]>(initialVideos);
  const [showForm, setShowForm] = useState(false);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [videoUrl, setVideoUrl] = useState("");
  const [productSlug, setProductSlug] = useState(products[0].slug);
  const { add } = useStore();

  const handleFile = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setVideoUrl(URL.createObjectURL(file));
    if (!title) setTitle(file.name.replace(/\.[^.]+$/, ""));
  };

  const handleAdd = (e: React.FormEvent) => {
    e.preventDefault();
    if (!videoUrl) return;
    const prod = products.find((p) => p.slug === productSlug) ?? products[0];
    setVideos((prev) => [
      {
        id: `vid-${Date.now()}`,
        title: title || prod.name,
        description: description || prod.description,
        videoUrl,
        posterUrl: prod.images[0],
        productSlug: prod.slug,
      },
      ...prev,
    ]);
    setTitle("");
    setDescription("");
    setVideoUrl("");
    setShowForm(false);
  };

  return (
    <section id="video-showcase" className="sec scroll-mt-24">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10 border-b border-champagne pb-6">
        <div>
          <p className="text-xs uppercase tracking-widest text-gold mb-2 flex items-center gap-1.5">
            <Film size={14} /> Prova Jewellers Video Gallery
          </p>
          <h2 className="text-3xl md:text-4xl">Jewellery Videos</h2>
          <p className="text-sm opacity-75 mt-2">
            Watch live auto-playing jewellery showcases and add your favourite pieces directly to your bag.
          </p>
        </div>

        <button
          type="button"
          onClick={() => setShowForm((v) => !v)}
          className="btn px-5 py-3 text-xs shrink-0"
        >
          <Plus size={15} /> {showForm ? "Close Form" : "Upload / Add Video"}
        </button>
      </div>

      {showForm && (
        <form
          onSubmit={handleAdd}
          className="bg-white border border-gold/60 p-6 mb-10 grid sm:grid-cols-2 gap-4"
        >
          <label className="text-xs">
            Upload Video File (.mp4 / .webm / .mov)
            <span className="mt-1 flex items-center gap-2 field cursor-pointer">
              <Upload size={15} className="text-gold shrink-0" />
              <span className="truncate">
                {videoUrl.startsWith("blob:") ? "Video file ready ✓" : "Choose video from computer..."}
              </span>
              <input type="file" accept="video/*" onChange={handleFile} className="sr-only" />
            </span>
          </label>

          <label className="text-xs">
            Or Paste YouTube / Video URL
            <input
              type="url"
              placeholder="https://www.youtube.com/watch?v=... or .mp4 link"
              value={videoUrl.startsWith("blob:") ? "" : videoUrl}
              onChange={(e) => setVideoUrl(e.target.value)}
              className="field mt-1"
            />
          </label>

          <label className="text-xs">
            Video Title
            <input
              type="text"
              required
              placeholder="e.g. 22K Bridal Necklace Showcase"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="field mt-1"
            />
          </label>

          <label className="text-xs">
            Link Product (for Add to Bag)
            <select
              value={productSlug}
              onChange={(e) => setProductSlug(e.target.value)}
              className="field mt-1"
            >
              {products.map((p) => (
                <option key={p.slug} value={p.slug}>
                  {p.name} — {p.karat} ({money(p.price)})
                </option>
              ))}
            </select>
          </label>

          <label className="text-xs sm:col-span-2">
            Short Description (optional)
            <input
              type="text"
              placeholder="Describe the design, weight, or occasion..."
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              className="field mt-1"
            />
          </label>

          <div className="sm:col-span-2 flex justify-end">
            <button type="submit" disabled={!videoUrl} className="btn px-6 py-3 text-xs">
              Publish Video
            </button>
          </div>
        </form>
      )}

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {videos.map((v) => {
          const p = products.find((item) => item.slug === v.productSlug) ?? products[0];
          const ytId = getYouTubeId(v.videoUrl);

          return (
            <article
              key={v.id}
              className="bg-white border border-champagne flex flex-col overflow-hidden shadow-sm hover:border-gold transition"
            >
              <div className="aspect-video bg-ink relative">
                {ytId ? (
                  <iframe
                    src={`https://www.youtube.com/embed/${ytId}?autoplay=1&mute=1&loop=1&playlist=${ytId}&rel=0&playsinline=1`}
                    title={v.title}
                    allow="autoplay; encrypted-media; picture-in-picture"
                    allowFullScreen
                    className="w-full h-full border-0"
                  />
                ) : v.videoUrl ? (
                  <video
                    src={v.videoUrl}
                    poster={v.posterUrl || undefined}
                    autoPlay
                    loop
                    muted
                    playsInline
                    controls
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <Photo
                    src={v.posterUrl}
                    alt={v.title}
                    className="w-full h-full object-cover"
                  />
                )}
              </div>

              <div className="p-5 flex flex-col flex-1 gap-3">
                <div>
                  <h3 className="text-xl font-serif">{v.title}</h3>
                  <p className="text-xs opacity-70 mt-1">{v.description}</p>
                </div>

                <div className="mt-auto pt-3 border-t border-champagne space-y-3">
                  <div className="flex items-center gap-3">
                    <Photo
                      src={p.images[0]}
                      alt={p.name}
                      className="w-12 h-12 object-cover bg-champagne shrink-0"
                    />
                    <div className="min-w-0 flex-1">
                      <Link
                        href={`/product/${p.slug}`}
                        className="font-serif text-sm hover:text-gold block truncate"
                      >
                        {p.name}
                      </Link>
                      <p className="text-[11px] text-gold flex items-center gap-1">
                        <Scale size={11} /> {p.karat} · {p.weightGrams}g ({formatVoriWeight(p.weightGrams)})
                      </p>
                      <p className="text-sm font-medium">{money(p.price)}</p>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-2">
                    <Link href={`/product/${p.slug}`} className="btn2 px-3 py-2 text-xs">
                      Details
                    </Link>
                    <button
                      type="button"
                      onClick={() => add(p.slug, p.sizes[0])}
                      className="btn px-3 py-2 text-xs"
                    >
                      <ShoppingBag size={14} /> Add to Bag
                    </button>
                  </div>
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
