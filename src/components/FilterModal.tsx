"use client";

import React, { useState } from "react";
import { X, SlidersHorizontal, Check } from "lucide-react";
import { BRANDS, BODY_STYLES } from "@/data/cars";

interface FilterModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialBrand?: string;
  initialStyle?: string;
}

export default function FilterModal({
  isOpen,
  onClose,
  initialBrand = "",
  initialStyle = "",
}: FilterModalProps) {
  const [selectedBrand, setSelectedBrand] = useState(initialBrand);
  const [selectedStyle, setSelectedStyle] = useState(initialStyle);
  const [selectedFuel, setSelectedFuel] = useState("");
  const [sortOption, setSortOption] = useState("featured");
  const [maxPrice, setMaxPrice] = useState<number>(10000000);

  if (!isOpen) return null;

  const handleApply = () => {
    const params = new URLSearchParams();
    if (selectedBrand) params.set("brand", selectedBrand);
    if (selectedStyle) params.set("style", selectedStyle);
    if (selectedFuel) params.set("fuel", selectedFuel);
    if (sortOption) params.set("sort", sortOption);
    if (maxPrice < 10000000) params.set("maxPrice", maxPrice.toString());

    window.location.href = `/collections?${params.toString()}`;
    onClose();
  };

  const handleReset = () => {
    setSelectedBrand("");
    setSelectedStyle("");
    setSelectedFuel("");
    setSortOption("featured");
    setMaxPrice(10000000);
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4 animate-in fade-in duration-300">
      <div className="bg-zinc-950 text-white rounded-3xl max-w-2xl w-full max-h-[90vh] flex flex-col justify-between border border-zinc-800 shadow-2xl overflow-hidden">
        {/* Modal Header */}
        <div className="p-6 border-b border-zinc-800 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <SlidersHorizontal className="w-5 h-5 text-red-500" />
            <h3 className="text-xl font-bold font-urbanist">Filter Luxury Inventory</h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="w-9 h-9 rounded-full bg-zinc-900 hover:bg-white hover:text-black flex items-center justify-center transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-6 space-y-6 overflow-y-auto no-scrollbar">
          {/* Sort By */}
          <div>
            <label className="block text-xs uppercase tracking-wider text-zinc-400 font-bold mb-3">
              Sort Order
            </label>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
              {[
                { id: "featured", label: "Featured" },
                { id: "price_asc", label: "Price: Low to High" },
                { id: "price_desc", label: "Price: High to Low" },
                { id: "year_desc", label: "Newest First" },
              ].map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => setSortOption(opt.id)}
                  className={`py-2 px-3 rounded-xl text-xs font-semibold border transition-all text-center ${
                    sortOption === opt.id
                      ? "bg-white text-black border-white"
                      : "bg-zinc-900 text-zinc-300 border-zinc-800 hover:border-zinc-700"
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </div>

          {/* Filter by Brand */}
          <div>
            <label className="block text-xs uppercase tracking-wider text-zinc-400 font-bold mb-3">
              Select Brand
            </label>
            <div className="flex flex-wrap gap-2 max-h-36 overflow-y-auto no-scrollbar p-1">
              <button
                type="button"
                onClick={() => setSelectedBrand("")}
                className={`py-1.5 px-3.5 rounded-full text-xs font-semibold border transition-all ${
                  selectedBrand === ""
                    ? "bg-white text-black border-white"
                    : "bg-zinc-900 text-zinc-400 border-zinc-800 hover:text-white"
                }`}
              >
                All Brands
              </button>
              {BRANDS.map((brand) => (
                <button
                  key={brand}
                  type="button"
                  onClick={() => setSelectedBrand(brand)}
                  className={`py-1.5 px-3.5 rounded-full text-xs font-semibold border transition-all ${
                    selectedBrand.toLowerCase() === brand.toLowerCase()
                      ? "bg-white text-black border-white"
                      : "bg-zinc-900 text-zinc-400 border-zinc-800 hover:text-white"
                  }`}
                >
                  {brand}
                </button>
              ))}
            </div>
          </div>

          {/* Filter by Body Style */}
          <div>
            <label className="block text-xs uppercase tracking-wider text-zinc-400 font-bold mb-3">
              Body Style
            </label>
            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() => setSelectedStyle("")}
                className={`py-1.5 px-3.5 rounded-full text-xs font-semibold border transition-all ${
                  selectedStyle === ""
                    ? "bg-white text-black border-white"
                    : "bg-zinc-900 text-zinc-400 border-zinc-800 hover:text-white"
                }`}
              >
                All Styles
              </button>
              {BODY_STYLES.map((style) => (
                <button
                  key={style}
                  type="button"
                  onClick={() => setSelectedStyle(style)}
                  className={`py-1.5 px-3.5 rounded-full text-xs font-semibold border transition-all ${
                    selectedStyle.toLowerCase() === style.toLowerCase()
                      ? "bg-white text-black border-white"
                      : "bg-zinc-900 text-zinc-400 border-zinc-800 hover:text-white"
                  }`}
                >
                  {style}
                </button>
              ))}
            </div>
          </div>

          {/* Fuel Type */}
          <div>
            <label className="block text-xs uppercase tracking-wider text-zinc-400 font-bold mb-3">
              Fuel Type
            </label>
            <div className="flex flex-wrap gap-2">
              {["All", "Petrol", "Diesel", "Electric", "Hybrid"].map((fuel) => {
                const val = fuel === "All" ? "" : fuel;
                return (
                  <button
                    key={fuel}
                    type="button"
                    onClick={() => setSelectedFuel(val)}
                    className={`py-1.5 px-4 rounded-full text-xs font-semibold border transition-all ${
                      selectedFuel === val
                        ? "bg-white text-black border-white"
                        : "bg-zinc-900 text-zinc-400 border-zinc-800 hover:text-white"
                    }`}
                  >
                    {fuel}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Max Price Range Slider */}
          <div>
            <div className="flex justify-between items-center mb-2">
              <label className="text-xs uppercase tracking-wider text-zinc-400 font-bold">
                Max Price Budget
              </label>
              <span className="text-sm font-bold text-white font-inter">
                ₹ {(maxPrice / 100000).toFixed(0)} Lakhs
              </span>
            </div>
            <input
              type="range"
              min={2500000}
              max={10000000}
              step={250000}
              value={maxPrice}
              onChange={(e) => setMaxPrice(Number(e.target.value))}
              className="w-full h-2 bg-zinc-800 rounded-lg appearance-none cursor-pointer accent-white"
            />
            <div className="flex justify-between text-[11px] text-zinc-500 mt-1 font-inter">
              <span>₹ 25 L</span>
              <span>₹ 50 L</span>
              <span>₹ 75 L</span>
              <span>₹ 1 Cr+</span>
            </div>
          </div>
        </div>

        {/* Modal Footer Actions */}
        <div className="p-6 border-t border-zinc-800 flex items-center justify-between bg-zinc-900/50">
          <button
            type="button"
            onClick={handleReset}
            className="text-xs uppercase font-semibold text-zinc-400 hover:text-white tracking-wider"
          >
            Reset All
          </button>
          <button
            type="button"
            onClick={handleApply}
            className="bg-white hover:bg-zinc-200 text-black px-8 py-3 rounded-full font-bold text-sm transition-all duration-300 flex items-center gap-2"
          >
            <span>Apply Filters</span>
            <Check className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
}
