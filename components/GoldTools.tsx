"use client";
import { useState } from "react";
import { Calculator, Coins, Scale } from "lucide-react";
import { KaratKey, VORI_IN_GRAMS, goldRates, money } from "@/data/products";

export default function GoldTools() {
  const [tab, setTab] = useState<"converter" | "zakat">("converter");

  // Converter state
  const [karat, setKarat] = useState<KaratKey>("22K");
  const [grams, setGrams] = useState<string>("11.664");
  const [vori, setVori] = useState<string>("1");
  const [ana, setAna] = useState<string>("0");
  const [rotti, setRotti] = useState<string>("0");

  // Zakat state (Nisab = 7.5 Vori = 87.48g)
  const [zKarat, setZKarat] = useState<KaratKey>("22K");
  const [zVori, setZVori] = useState<string>("8");

  const updateFromGrams = (gStr: string) => {
    setGrams(gStr);
    const g = parseFloat(gStr);
    if (isNaN(g) || g < 0) return;
    const totalRotti = Math.round((g / VORI_IN_GRAMS) * 96);
    const v = Math.floor(totalRotti / 96);
    const a = Math.floor((totalRotti % 96) / 6);
    const r = totalRotti % 6;
    setVori(String(v));
    setAna(String(a));
    setRotti(String(r));
  };

  const updateFromVoriParts = (vStr: string, aStr: string, rStr: string) => {
    setVori(vStr);
    setAna(aStr);
    setRotti(rStr);
    const v = parseFloat(vStr) || 0;
    const a = parseFloat(aStr) || 0;
    const r = parseFloat(rStr) || 0;
    const totalGrams = (v + a / 16 + r / 96) * VORI_IN_GRAMS;
    setGrams(totalGrams > 0 ? totalGrams.toFixed(3) : "0");
  };

  const currentGrams = Math.max(0, parseFloat(grams) || 0);
  const estimatedGoldPrice = currentGrams * goldRates[karat].perGram;

  const zakatGrams = Math.max(0, (parseFloat(zVori) || 0) * VORI_IN_GRAMS);
  const zakatEligible = zakatGrams >= 7.5 * VORI_IN_GRAMS;
  const zakatTotalValue = zakatGrams * goldRates[zKarat].perGram;
  const zakatPayable = zakatEligible ? zakatTotalValue * 0.025 : 0;

  return (
    <section id="gold-tools" className="sec scroll-mt-24">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
        <div>
          <p className="text-xs uppercase tracking-widest text-gold mb-2">
            Transparent Bangladesh Gold Pricing
          </p>
          <h2 className="text-3xl md:text-4xl">Today&apos;s Gold Rate &amp; Calculators</h2>
        </div>
        <p className="text-xs opacity-70">1 Vori = 11.664 Grams = 16 Ana = 96 Rotti</p>
      </div>

      {/* Live Gold Rate Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 mb-10">
        {(Object.keys(goldRates) as KaratKey[]).map((k) => {
          const item = goldRates[k];
          return (
            <div
              key={k}
              className="bg-white border border-champagne p-5 flex flex-col gap-1 hover:border-gold transition"
            >
              <div className="flex items-center justify-between">
                <span className="text-xs uppercase tracking-wider text-gold font-medium">
                  {k} Gold
                </span>
                <Coins size={16} className="text-gold" />
              </div>
              <p className="font-serif text-2xl mt-1">{money(item.perVori)}</p>
              <p className="text-xs opacity-70">per Vori (11.664g)</p>
              <p className="text-xs pt-2 mt-2 border-t border-champagne/70">
                {money(item.perGram)} <span className="opacity-65">/ gram · {item.purity}</span>
              </p>
            </div>
          );
        })}
      </div>

      {/* Interactive Converter & Zakat Calculator */}
      <div className="bg-white border border-champagne p-6 md:p-8">
        <div className="flex flex-wrap gap-2 border-b border-champagne pb-4 mb-6">
          <button
            type="button"
            onClick={() => setTab("converter")}
            className={`px-4 py-2 text-sm flex items-center gap-2 transition ${
              tab === "converter" ? "bg-ink text-ivory" : "bg-ivory text-ink border border-champagne"
            }`}
          >
            <Scale size={16} /> Gold Weight &amp; Price Converter
          </button>
          <button
            type="button"
            onClick={() => setTab("zakat")}
            className={`px-4 py-2 text-sm flex items-center gap-2 transition ${
              tab === "zakat" ? "bg-ink text-ivory" : "bg-ivory text-ink border border-champagne"
            }`}
          >
            <Calculator size={16} /> Gold Zakat Calculator
          </button>
        </div>

        {tab === "converter" ? (
          <div className="grid md:grid-cols-[1.3fr_1fr] gap-8 items-center">
            <div className="space-y-4">
              <div className="grid sm:grid-cols-2 gap-3">
                <label className="text-xs">
                  Select Purity (Karat)
                  <select
                    className="field mt-1"
                    value={karat}
                    onChange={(e) => setKarat(e.target.value as KaratKey)}
                  >
                    {(Object.keys(goldRates) as KaratKey[]).map((k) => (
                      <option key={k} value={k}>
                        {goldRates[k].label}
                      </option>
                    ))}
                  </select>
                </label>
                <label className="text-xs">
                  Weight in Grams (g)
                  <input
                    type="number"
                    step="0.01"
                    min="0"
                    className="field mt-1"
                    value={grams}
                    onChange={(e) => updateFromGrams(e.target.value)}
                  />
                </label>
              </div>

              <div className="grid grid-cols-3 gap-3">
                <label className="text-xs">
                  Vori (ভরি)
                  <input
                    type="number"
                    min="0"
                    className="field mt-1"
                    value={vori}
                    onChange={(e) => updateFromVoriParts(e.target.value, ana, rotti)}
                  />
                </label>
                <label className="text-xs">
                  Ana (আনা)
                  <input
                    type="number"
                    min="0"
                    max="15"
                    className="field mt-1"
                    value={ana}
                    onChange={(e) => updateFromVoriParts(vori, e.target.value, rotti)}
                  />
                </label>
                <label className="text-xs">
                  Rotti (রতি)
                  <input
                    type="number"
                    min="0"
                    max="5"
                    className="field mt-1"
                    value={rotti}
                    onChange={(e) => updateFromVoriParts(vori, ana, e.target.value)}
                  />
                </label>
              </div>
            </div>

            <div className="bg-ivory border border-gold/50 p-6 space-y-2">
              <p className="text-xs uppercase tracking-wider text-gold">Estimated Gold Value</p>
              <p className="font-serif text-3xl md:text-4xl">{money(estimatedGoldPrice)}</p>
              <p className="text-xs opacity-75">
                {currentGrams.toFixed(3)}g of {goldRates[karat].label}
              </p>
              <p className="text-[11px] opacity-60 pt-2 border-t border-champagne">
                * Making charge &amp; 5% Govt. VAT are added separately per design.
              </p>
            </div>
          </div>
        ) : (
          <div className="grid md:grid-cols-[1.3fr_1fr] gap-8 items-center">
            <div className="grid sm:grid-cols-2 gap-4">
              <label className="text-xs">
                Gold Karat Owned
                <select
                  className="field mt-1"
                  value={zKarat}
                  onChange={(e) => setZKarat(e.target.value as KaratKey)}
                >
                  {(Object.keys(goldRates) as KaratKey[]).map((k) => (
                    <option key={k} value={k}>
                      {goldRates[k].label}
                    </option>
                  ))}
                </select>
              </label>
              <label className="text-xs">
                Total Gold Weight (in Vori)
                <input
                  type="number"
                  step="0.25"
                  min="0"
                  className="field mt-1"
                  value={zVori}
                  onChange={(e) => setZVori(e.target.value)}
                />
              </label>
              <p className="sm:col-span-2 text-xs opacity-70">
                Nisab threshold for gold Zakat is <strong>7.5 Vori (87.48 grams)</strong> held for one lunar year. Zakat rate is <strong>2.5%</strong>.
              </p>
            </div>

            <div className="bg-ivory border border-gold/50 p-6 space-y-2">
              <p className="text-xs uppercase tracking-wider text-gold">
                {zakatEligible ? "Zakat Payable (2.5%)" : "Below Nisab Threshold"}
              </p>
              <p className="font-serif text-3xl md:text-4xl">{money(zakatPayable)}</p>
              <p className="text-xs opacity-75">
                Total Asset Value: {money(zakatTotalValue)} ({zakatGrams.toFixed(2)}g)
              </p>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
