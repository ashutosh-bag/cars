"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Search, SlidersHorizontal, ArrowRight, ShieldCheck, Sparkles, Award } from "lucide-react";
import { BRANDS } from "@/data/cars";

interface HeroProps {
  onOpenFilter?: () => void;
}

export default function Hero({ onOpenFilter }: HeroProps) {
  const [searchQuery, setSearchQuery] = useState("");

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      window.location.href = `/collections?search=${encodeURIComponent(searchQuery)}`;
    } else {
      window.location.href = "/collections";
    }
  };

  return (
    <section className="relative min-h-[90vh] lg:min-h-screen bg-[#0D0D0D] flex flex-col justify-between pt-28 pb-12 overflow-hidden">
      {/* Background Graphic & Gradient Overlay */}
      <div className="absolute inset-0 z-0">
        <div
          className="absolute inset-0 bg-cover bg-center opacity-40 mix-blend-luminosity scale-105 transform duration-1000"
          style={{
            backgroundImage:
              "url('https://images.unsplash.com/photo-1617814076367-b759c7d7e738?q=80&w=2000&auto=format&fit=crop')",
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0D0D0D] via-[#0D0D0D]/60 to-[#0D0D0D]/90" />
      </div>

      {/* Floating Badges */}
      <div className="relative z-10 max-w-[1790px] mx-auto px-4 sm:px-8 w-full pt-10 sm:pt-16 flex flex-col items-center text-center">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 border border-white/20 backdrop-blur-md mb-6 animate-pulse">
          <Sparkles className="w-4 h-4 text-amber-400" />
          <span className="text-xs uppercase tracking-widest text-zinc-300 font-semibold">
            India&#39;s Most Trusted Luxury & Exotic Cars Portal
          </span>
        </div>

        {/* Hero Title */}
        <h1 className="text-4xl sm:text-6xl md:text-7xl lg:text-8xl font-light tracking-tight text-white max-w-5xl leading-[1.08] font-urbanist">
          Your One-Stop <br className="hidden sm:block" />
          <span className="font-extrabold uppercase bg-gradient-to-r from-white via-zinc-200 to-zinc-400 bg-clip-text text-transparent">
            Destination for Luxury Cars
          </span>
        </h1>

        <p className="mt-6 text-base sm:text-xl text-zinc-400 max-w-2xl font-light">
          Buy, sell, detail and upgrade verified pre-owned exotics with complete transparency and fair market valuation.
        </p>

        {/* Hero Search Bar & Filter Widget */}
        <div className="mt-10 w-full max-w-3xl">
          <form
            onSubmit={handleSearchSubmit}
            className="bg-white/95 rounded-full p-2 sm:p-2.5 pl-5 sm:pl-6 shadow-2xl flex items-center justify-between border border-zinc-200 gap-2 backdrop-blur-md transition-all focus-within:ring-2 focus-within:ring-white"
          >
            <div className="flex items-center gap-3 flex-1">
              <Search className="w-5 h-5 sm:w-6 sm:h-6 text-zinc-500 shrink-0" />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search BMW, Mercedes, Porsche, Convertible..."
                className="w-full bg-transparent text-black text-sm sm:text-lg font-light outline-none placeholder:text-zinc-400"
              />
            </div>

            <div className="flex items-center gap-1.5 sm:gap-2">
              {onOpenFilter && (
                <button
                  type="button"
                  onClick={onOpenFilter}
                  title="Open Filters"
                  className="w-10 h-10 sm:w-12 sm:h-12 rounded-full border border-zinc-300 hover:bg-black hover:text-white text-black flex items-center justify-center transition-all cursor-pointer"
                >
                  <SlidersHorizontal className="w-4 h-4 sm:w-5 sm:h-5" />
                </button>
              )}

              <button
                type="submit"
                className="bg-black hover:bg-[#191970] text-white font-medium text-xs sm:text-base px-5 sm:px-8 py-3 sm:py-3.5 rounded-full transition-all duration-300 flex items-center gap-2 whitespace-nowrap"
              >
                <span>View Collection</span>
                <ArrowRight className="w-4 h-4 hidden sm:inline-block" />
              </button>
            </div>
          </form>

          {/* Quick Filter Tags */}
          <div className="mt-4 flex flex-wrap items-center justify-center gap-2 text-xs text-zinc-400">
            <span className="text-zinc-500">Popular:</span>
            {["BMW M340i", "Mini Cooper", "Porsche 718", "Audi Q5", "Convertible", "SUV"].map((tag, idx) => (
              <Link
                key={idx}
                href={`/collections?search=${encodeURIComponent(tag)}`}
                className="px-3 py-1 rounded-full bg-white/5 hover:bg-white/20 text-zinc-300 hover:text-white transition-all border border-white/10"
              >
                {tag}
              </Link>
            ))}
          </div>
        </div>

        {/* Feature Highlights */}
        <div className="mt-12 grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-8 max-w-4xl text-left border-t border-white/10 pt-8 w-full">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center shrink-0">
              <ShieldCheck className="w-5 h-5 text-emerald-400" />
            </div>
            <div>
              <p className="text-white font-bold text-sm">151+ Checkpoints</p>
              <p className="text-xs text-zinc-400">Rigorous Quality Inspection</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center shrink-0">
              <Award className="w-5 h-5 text-amber-400" />
            </div>
            <div>
              <p className="text-white font-bold text-sm">BBT Certified</p>
              <p className="text-xs text-zinc-400">Guaranteed Authenticity</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center shrink-0">
              <Sparkles className="w-5 h-5 text-cyan-400" />
            </div>
            <div>
              <p className="text-white font-bold text-sm">Instant Valuation</p>
              <p className="text-xs text-zinc-400">Best Price in 24 Mins</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center shrink-0">
              <ArrowRight className="w-5 h-5 text-red-400" />
            </div>
            <div>
              <p className="text-white font-bold text-sm">Doorstep Delivery</p>
              <p className="text-xs text-zinc-400">Pan-India Logistics</p>
            </div>
          </div>
        </div>
      </div>

      {/* Infinite Brand Marquee Ticker */}
      <div className="relative z-10 w-full overflow-hidden mt-12 py-4 border-y border-white/10 bg-black/40 backdrop-blur-sm">
        <div className="animate-marquee whitespace-nowrap flex items-center gap-10">
          {[...BRANDS, ...BRANDS].map((brand, index) => (
            <Link
              key={index}
              href={`/collections?brand=${encodeURIComponent(brand)}`}
              className="text-zinc-400 hover:text-white text-sm sm:text-base font-medium uppercase tracking-widest px-4 transition-colors flex items-center gap-4 group"
            >
              <span>{brand}</span>
              <span className="w-1.5 h-1.5 rounded-full bg-red-600/80 group-hover:scale-150 transition-transform" />
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
