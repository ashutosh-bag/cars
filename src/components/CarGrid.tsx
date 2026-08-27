"use client";

import React, { useState } from "react";
import Link from "next/link";
import { CARS_DATA } from "@/data/cars";
import CarCard from "./CarCard";
import { ArrowRight, Sparkles } from "lucide-react";

export default function CarGrid() {
  const [selectedBrand, setSelectedBrand] = useState<string>("All");

  const categories = ["All", "BMW", "Mini", "Mercedes-Benz", "Porsche", "Audi"];

  const filteredCars =
    selectedBrand === "All"
      ? CARS_DATA
      : CARS_DATA.filter((car) => car.brand.toLowerCase() === selectedBrand.toLowerCase());

  return (
    <section className="bg-[#F3F3F3] text-black py-16 sm:py-24 px-4 sm:px-8 overflow-hidden">
      <div className="max-w-[1790px] mx-auto">
        {/* Section Header */}
        <div
          data-aos="fade-up"
          data-aos-duration="600"
          className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-zinc-300 pb-8"
        >
          <div>
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-zinc-500 mb-2 font-inter">
              <Sparkles className="w-4 h-4 text-[#191970]" />
              <span>Verified Pre-Owned Inventory</span>
            </div>
            <h2 className="text-3xl sm:text-5xl lg:text-6xl font-light tracking-tight text-zinc-950 font-urbanist">
              Explore latest <b className="font-extrabold">additions</b>
            </h2>
          </div>

          {/* Filter Pills */}
          <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-2 md:pb-0">
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedBrand(cat)}
                className={`px-5 py-2.5 rounded-full text-xs sm:text-sm font-semibold tracking-wide transition-all whitespace-nowrap cursor-pointer ${
                  selectedBrand === cat
                    ? "bg-black text-white shadow-md scale-105"
                    : "bg-white text-zinc-700 hover:bg-zinc-200 border border-zinc-300"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Cars Grid with Staggered AOS Animations */}
        <div className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredCars.map((car, idx) => (
            <div
              key={car.id}
              data-aos="fade-up"
              data-aos-duration="600"
              data-aos-delay={(idx % 3) * 120}
            >
              <CarCard car={car} />
            </div>
          ))}
        </div>

        {/* Bottom CTA */}
        <div data-aos="fade-up" data-aos-duration="600" className="mt-16 text-center">
          <Link
            href="/collections"
            className="inline-flex items-center gap-3 bg-black hover:bg-[#191970] text-white px-10 py-5 rounded-full font-semibold text-base sm:text-lg transition-all duration-300 shadow-xl hover:scale-105"
          >
            <span>Explore All 180+ Exotic Cars</span>
            <ArrowRight className="w-5 h-5" />
          </Link>
        </div>
      </div>
    </section>
  );
}
