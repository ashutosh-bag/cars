"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { X, ArrowRight, Sparkles } from "lucide-react";

export default function StickyBar() {
  const [isVisible, setIsVisible] = useState(false);
  const [isDismissed, setIsDismissed] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 450 && !isDismissed) {
        setIsVisible(true);
      } else {
        setIsVisible(false);
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, [isDismissed]);

  if (!isVisible || isDismissed) return null;

  return (
    <aside
      aria-label="Quick Car Listing"
      className="fixed bottom-6 left-1/2 -translate-x-1/2 z-40 w-[95%] max-w-4xl animate-in slide-in-from-bottom-8 duration-500"
    >
      <div className="bg-white/95 backdrop-blur-md rounded-2xl sm:rounded-full p-4 sm:p-3 sm:pl-6 shadow-2xl border border-zinc-200 flex flex-col sm:flex-row items-center justify-between gap-4 text-black relative">
        {/* Dismiss button */}
        <button
          type="button"
          aria-label="Dismiss sticky listing bar"
          onClick={() => setIsDismissed(true)}
          className="absolute -top-2 -right-2 sm:top-2 sm:right-3 w-7 h-7 rounded-full bg-black text-white hover:bg-zinc-800 flex items-center justify-center transition-colors shadow-md z-10"
        >
          <X className="w-4 h-4" />
        </button>

        {/* Left Side: Thumbnail & Text */}
        <div className="flex items-center gap-4 w-full sm:w-auto">
          <div className="relative w-16 h-12 rounded-xl overflow-hidden bg-zinc-100 shrink-0 hidden sm:block">
            <Image
              src="https://cdn.bigboytoyz.com/products/ad2a3b04-f1e8-4d05-ac35-1fefcf0ddbb8.jpeg"
              alt="Car Thumbnail"
              fill
              className="object-cover"
            />
          </div>
          <div>
            <div className="flex items-center gap-1.5 text-xs text-red-600 font-bold uppercase tracking-wider">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Instant AI Valuation</span>
            </div>
            <h4 className="text-base sm:text-lg font-extrabold text-black font-urbanist leading-tight">
              <b>List Your Car</b> Effortlessly.
            </h4>
            <p className="text-xs text-zinc-500 hidden md:block">
              Sell in 24 mins with doorstep inspection & zero commission
            </p>
          </div>
        </div>

        {/* Right CTA Button */}
        <div className="flex items-center gap-3 w-full sm:w-auto justify-end">
          <Link
            href="/list-cars"
            className="w-full sm:w-auto bg-black hover:bg-[#191970] text-white px-6 sm:px-8 py-3 rounded-full font-bold text-xs sm:text-sm transition-all duration-300 flex items-center justify-center gap-2 whitespace-nowrap shadow-md"
          >
            <span>List Your Car</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </aside>
  );
}
