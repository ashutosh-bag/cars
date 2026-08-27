"use client";

import React, { useState, useEffect, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import CarCard from "@/components/CarCard";
import FilterModal from "@/components/FilterModal";
import { CARS_DATA, BRANDS, BODY_STYLES } from "@/data/cars";
import { Search, SlidersHorizontal, RotateCcw, Sparkles } from "lucide-react";

function CollectionsContent() {
  const searchParams = useSearchParams();

  const [search, setSearch] = useState(searchParams.get("search") || "");
  const [selectedBrand, setSelectedBrand] = useState(searchParams.get("brand") || "");
  const [selectedStyle, setSelectedStyle] = useState(searchParams.get("style") || "");
  const [selectedFuel, setSelectedFuel] = useState(searchParams.get("fuel") || "");
  const [sortOption, setSortOption] = useState(searchParams.get("sort") || "featured");
  const [maxPrice, setMaxPrice] = useState(Number(searchParams.get("maxPrice")) || 10000000);
  const [isFilterModalOpen, setIsFilterModalOpen] = useState(false);

  useEffect(() => {
    const qSearch = searchParams.get("search");
    const qBrand = searchParams.get("brand");
    const qStyle = searchParams.get("style");
    const qFuel = searchParams.get("fuel");
    if (qSearch !== null) setSearch(qSearch);
    if (qBrand !== null) setSelectedBrand(qBrand);
    if (qStyle !== null) setSelectedStyle(qStyle);
    if (qFuel !== null) setSelectedFuel(qFuel);
  }, [searchParams]);

  // Filtering logic
  const filteredCars = CARS_DATA.filter((car) => {
    if (search.trim()) {
      const q = search.toLowerCase();
      const matchTitle = car.title.toLowerCase().includes(q);
      const matchBrand = car.brand.toLowerCase().includes(q);
      const matchStyle = car.style.toLowerCase().includes(q);
      if (!matchTitle && !matchBrand && !matchStyle) return false;
    }

    if (selectedBrand && car.brand.toLowerCase() !== selectedBrand.toLowerCase()) {
      return false;
    }

    if (selectedStyle && car.style.toLowerCase() !== selectedStyle.toLowerCase()) {
      return false;
    }

    if (selectedFuel && car.fuelType.toLowerCase() !== selectedFuel.toLowerCase()) {
      return false;
    }

    if (car.priceRaw > maxPrice) {
      return false;
    }

    return true;
  }).sort((a, b) => {
    if (sortOption === "price_asc") return a.priceRaw - b.priceRaw;
    if (sortOption === "price_desc") return b.priceRaw - a.priceRaw;
    if (sortOption === "year_desc") return Number(b.registrationYear) - Number(a.registrationYear);
    return 0;
  });

  const handleReset = () => {
    setSearch("");
    setSelectedBrand("");
    setSelectedStyle("");
    setSelectedFuel("");
    setSortOption("featured");
    setMaxPrice(10000000);
  };

  return (
    <div className="min-h-screen bg-[#0D0D0D] text-white pt-28 pb-16">
      <div className="max-w-[1790px] mx-auto px-4 sm:px-8">
        {/* Page Header */}
        <div className="border-b border-zinc-800 pb-8">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 text-xs uppercase tracking-widest text-zinc-300 font-semibold mb-4">
            <Sparkles className="w-3.5 h-3.5 text-amber-400" />
            <span>Over 180+ Exotic Vehicles In Stock</span>
          </div>
          <h1 className="text-4xl sm:text-6xl font-black tracking-tight text-white font-urbanist">
            Explore Luxury Inventory
          </h1>
          <p className="mt-3 text-zinc-400 text-base sm:text-lg max-w-2xl font-light">
            Browse verified pre-owned luxury and sports cars certified through 151+ technical checkpoint inspections.
          </p>
        </div>

        {/* Search & Filter Bar */}
        <div className="mt-8 flex flex-col md:flex-row items-stretch md:items-center justify-between gap-4 bg-zinc-900/60 p-4 rounded-2xl border border-zinc-800">
          <div className="relative flex-1">
            <Search className="w-5 h-5 text-zinc-400 absolute left-4 top-1/2 -translate-y-1/2" />
            <input
              type="search"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search by model, brand, style (e.g. BMW, Convertible)..."
              className="w-full bg-zinc-950 border border-zinc-700 rounded-full pl-12 pr-4 py-3 text-sm text-white placeholder:text-zinc-500 outline-none focus:border-white transition-colors"
            />
          </div>

          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setIsFilterModalOpen(true)}
              className="px-5 py-3 rounded-full bg-zinc-800 hover:bg-zinc-700 text-white text-xs uppercase font-bold tracking-wider flex items-center gap-2 transition-colors shrink-0"
            >
              <SlidersHorizontal className="w-4 h-4 text-red-500" />
              <span>Filter Options</span>
            </button>

            {(search || selectedBrand || selectedStyle || selectedFuel || maxPrice < 10000000) && (
              <button
                type="button"
                onClick={handleReset}
                className="px-4 py-3 rounded-full bg-zinc-800/60 hover:bg-zinc-800 text-zinc-400 hover:text-white text-xs uppercase font-bold tracking-wider flex items-center gap-1.5 transition-colors"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>Reset</span>
              </button>
            )}
          </div>
        </div>

        {/* Quick Brand Pills */}
        <div className="mt-4 flex items-center gap-2 overflow-x-auto no-scrollbar pb-2">
          <button
            type="button"
            onClick={() => setSelectedBrand("")}
            className={`px-4 py-1.5 rounded-full text-xs font-semibold whitespace-nowrap transition-all ${
              selectedBrand === ""
                ? "bg-white text-black font-bold"
                : "bg-zinc-900 text-zinc-400 hover:text-white border border-zinc-800"
            }`}
          >
            All Brands
          </button>
          {BRANDS.map((brand) => (
            <button
              key={brand}
              type="button"
              onClick={() => setSelectedBrand(brand === selectedBrand ? "" : brand)}
              className={`px-4 py-1.5 rounded-full text-xs font-semibold whitespace-nowrap transition-all ${
                selectedBrand.toLowerCase() === brand.toLowerCase()
                  ? "bg-white text-black font-bold"
                  : "bg-zinc-900 text-zinc-400 hover:text-white border border-zinc-800"
              }`}
            >
              {brand}
            </button>
          ))}
        </div>

        {/* Active Filters Summary */}
        <div className="mt-6 flex items-center justify-between text-xs text-zinc-400 font-inter">
          <span>
            Showing <b>{filteredCars.length}</b> verified vehicles
          </span>
          <div className="flex items-center gap-2">
            <span>Sort by:</span>
            <select
              value={sortOption}
              onChange={(e) => setSortOption(e.target.value)}
              className="bg-zinc-900 border border-zinc-800 rounded-lg px-2.5 py-1 text-white text-xs outline-none"
            >
              <option value="featured">Featured</option>
              <option value="price_asc">Price: Low to High</option>
              <option value="price_desc">Price: High to Low</option>
              <option value="year_desc">Newest Reg. Year</option>
            </select>
          </div>
        </div>

        {/* Cars Grid / Empty State */}
        {filteredCars.length > 0 ? (
          <div className="mt-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredCars.map((car) => (
              <CarCard key={car.id} car={car} />
            ))}
          </div>
        ) : (
          <div className="mt-16 text-center py-20 bg-zinc-900/40 rounded-3xl border border-zinc-800 max-w-xl mx-auto">
            <h3 className="text-2xl font-bold text-white mb-2">No Matching Vehicles Found</h3>
            <p className="text-zinc-400 text-sm mb-6 max-w-md mx-auto">
              We couldn&apos;t find any cars matching your filter criteria. Try adjusting your search query or reset filters.
            </p>
            <button
              type="button"
              onClick={handleReset}
              className="px-8 py-3 bg-white text-black rounded-full font-bold text-sm hover:bg-zinc-200 transition-colors"
            >
              Clear All Filters
            </button>
          </div>
        )}
      </div>

      <FilterModal
        isOpen={isFilterModalOpen}
        onClose={() => setIsFilterModalOpen(false)}
        initialBrand={selectedBrand}
        initialStyle={selectedStyle}
      />
    </div>
  );
}

export default function CollectionsPage() {
  return (
    <main className="min-h-screen bg-[#0D0D0D]">
      <Header />
      <Suspense fallback={<div className="text-center py-32 text-white">Loading Inventory...</div>}>
        <CollectionsContent />
      </Suspense>
      <Footer />
    </main>
  );
}
