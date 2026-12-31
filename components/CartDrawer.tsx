"use client";
import { useEffect, useRef } from "react";
import Link from "next/link";
import { X, ShoppingBag, MessageCircle, Scale } from "lucide-react";
import Photo from "./Photo";
import { useStore } from "./Store";
import { useLines } from "./Cart";
import { formatVoriWeight, money, store } from "@/data/products";

export default function CartDrawer() {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const { drawerOpen, setDrawerOpen, setQty } = useStore();
  const { lines, total } = useLines();

  const totalGrams = lines.reduce((sum, l) => sum + l.p.weightGrams * l.qty, 0);

  useEffect(() => {
    const d = dialogRef.current;
    if (!d) return;
    if (drawerOpen && !d.open) {
      d.showModal();
    } else if (!drawerOpen && d.open) {
      d.close();
    }
  }, [drawerOpen]);

  useEffect(() => {
    const d = dialogRef.current;
    if (!d) return;
    const onClose = () => {
      d.returnValue = "";
      setDrawerOpen(false);
    };
    d.addEventListener("close", onClose);

    // Fallback light-dismiss for browsers without native closedby="any"
    if (!("closedBy" in HTMLDialogElement.prototype)) {
      let pressedOutside = false;
      const outside = (e: PointerEvent) => {
        const r = d.getBoundingClientRect();
        return e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom;
      };
      const onDown = (e: PointerEvent) => {
        pressedOutside = outside(e);
      };
      const onUp = (e: PointerEvent) => {
        if (pressedOutside && outside(e)) d.close();
      };
      d.addEventListener("pointerdown", onDown);
      d.addEventListener("pointerup", onUp);
      return () => {
        d.removeEventListener("close", onClose);
        d.removeEventListener("pointerdown", onDown);
        d.removeEventListener("pointerup", onUp);
      };
    }

    return () => d.removeEventListener("close", onClose);
  }, [setDrawerOpen]);

  const sendWhatsApp = () => {
    const items = lines.map(
      (l) =>
        `• ${l.qty}x ${l.p.name} (${l.p.karat}, ${l.p.weightGrams}g / ${formatVoriWeight(
          l.p.weightGrams
        )}, Size: ${l.size}) = ${money(l.p.price * l.qty)}`
    );
    const text = [
      `Assalamu Alaikum ${store.name}, I would like to order:`,
      ...items,
      `Total Gold Weight: ${totalGrams.toFixed(2)}g (${formatVoriWeight(totalGrams)})`,
      `Grand Total (incl. 5% VAT): ${money(total)}`,
    ].join("\n");
    window.open(`https://wa.me/${store.whatsapp}?text=${encodeURIComponent(text)}`, "_blank", "noopener");
  };

  return (
    <dialog
      ref={dialogRef}
      {...({ closedby: "any" } as Record<string, string>)}
      aria-labelledby="cart-drawer-title"
      className="m-0 ml-auto h-dvh max-h-dvh w-full max-w-md bg-ivory text-ink p-0 shadow-2xl border-l border-champagne open:flex open:flex-col"
    >
      <div className="flex items-center justify-between border-b border-champagne px-6 py-4 bg-white">
        <div className="flex items-center gap-2">
          <ShoppingBag size={18} className="text-gold" />
          <h1 id="cart-drawer-title" className="text-xl font-serif">
            Your Jewellery Bag ({lines.reduce((a, l) => a + l.qty, 0)})
          </h1>
        </div>
        <button
          type="button"
          onClick={() => setDrawerOpen(false)}
          aria-label="Close bag"
          className="p-2 hover:bg-champagne/40 rounded-full transition"
        >
          <X size={20} />
        </button>
      </div>

      <div className="flex-1 overflow-y-auto px-6 py-4 divide-y divide-champagne">
        {!lines.length ? (
          <div className="py-16 text-center space-y-4">
            <ShoppingBag size={36} className="mx-auto text-gold/60" />
            <p className="text-sm opacity-75">Your bag is currently empty.</p>
            <Link
              href="/shop"
              onClick={() => setDrawerOpen(false)}
              className="btn"
            >
              Explore Collections
            </Link>
          </div>
        ) : (
          lines.map((l) => (
            <div key={l.slug + l.size} className="flex gap-4 py-4">
              <Photo
                src={l.p.images[0]}
                alt={l.p.name}
                className="w-20 h-24 object-cover bg-champagne shrink-0"
              />
              <div className="flex-1 min-w-0">
                <div className="flex items-start justify-between gap-2">
                  <Link
                    href={`/product/${l.slug}`}
                    onClick={() => setDrawerOpen(false)}
                    className="font-serif text-base hover:text-gold truncate"
                  >
                    {l.p.name}
                  </Link>
                  <button
                    type="button"
                    onClick={() => setQty(l.i, 0)}
                    className="text-xs underline opacity-60 hover:opacity-100 shrink-0"
                  >
                    Remove
                  </button>
                </div>
                <p className="text-xs text-gold font-normal mt-0.5">
                  {l.p.karat} · {l.p.weightGrams}g ({formatVoriWeight(l.p.weightGrams)})
                </p>
                <p className="text-xs opacity-70 mt-0.5">Size: {l.size}</p>
                <div className="flex items-center justify-between mt-3">
                  <div className="inline-flex items-center border border-champagne bg-white">
                    <button
                      type="button"
                      aria-label="Decrease quantity"
                      onClick={() => setQty(l.i, l.qty - 1)}
                      className="px-2.5 py-1 text-sm hover:bg-champagne/40"
                    >
                      −
                    </button>
                    <span className="px-3 text-xs">{l.qty}</span>
                    <button
                      type="button"
                      aria-label="Increase quantity"
                      onClick={() => setQty(l.i, l.qty + 1)}
                      className="px-2.5 py-1 text-sm hover:bg-champagne/40"
                    >
                      +
                    </button>
                  </div>
                  <p className="text-sm font-medium">{money(l.p.price * l.qty)}</p>
                </div>
              </div>
            </div>
          ))
        )}
      </div>

      {lines.length > 0 && (
        <div className="border-t border-champagne bg-white px-6 py-5 space-y-3">
          <div className="flex items-center justify-between text-xs bg-ivory border border-champagne px-3 py-2">
            <span className="flex items-center gap-1.5">
              <Scale size={14} className="text-gold" /> Total Net Weight
            </span>
            <span className="font-medium">
              {totalGrams.toFixed(2)}g ({formatVoriWeight(totalGrams)})
            </span>
          </div>
          <div className="flex items-center justify-between text-base font-medium">
            <span>Estimated Total (incl. 5% VAT)</span>
            <span className="font-serif text-xl">{money(total)}</span>
          </div>
          <div className="grid grid-cols-2 gap-2 pt-1">
            <Link
              href="/checkout"
              onClick={() => setDrawerOpen(false)}
              className="btn w-full px-3"
            >
              Checkout
            </Link>
            <button
              type="button"
              onClick={sendWhatsApp}
              className="btn2 w-full px-3"
            >
              <MessageCircle size={15} /> WhatsApp
            </button>
          </div>
          <Link
            href="/cart"
            onClick={() => setDrawerOpen(false)}
            className="block text-center text-xs underline opacity-75 hover:opacity-100"
          >
            View full bag page
          </Link>
        </div>
      )}
    </dialog>
  );
}
