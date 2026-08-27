"use client";

import React, { useState } from "react";
import Image from "next/image";
import { SlidersHorizontal } from "lucide-react";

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
    <section className="bg-[#EAEAEA] relative overflow-hidden">
      <div className="relative w-full">
        {/* Banner Images */}
        <div className="w-full relative">
          {/* Desktop Banner Image */}
          <div className="hidden md:block w-full">
            <Image
              src="/images/homepage/hp-banner-desktop.jpg"
              alt="Luxury Cars Banner"
              width={3840}
              height={2674}
              priority
              className="w-full h-auto object-cover min-h-[600px] lg:min-h-[740px] xl:min-h-[820px]"
            />
          </div>

          {/* Mobile Banner Image */}
          <div className="block md:hidden w-full">
            <Image
              src="/images/homepage/hp-banner-mobile.jpg"
              alt="Luxury Cars Mobile Banner"
              width={1080}
              height={1920}
              priority
              className="w-full h-auto object-cover min-h-[580px]"
            />
          </div>
        </div>

        {/* Desktop Overlay Content - Crisp and elevated above the car */}
        <div className="absolute top-0 left-0 text-center w-full h-full hidden md:flex flex-col justify-start pt-20 sm:pt-24 md:pt-28 lg:pt-32 pointer-events-none">
          <div className="max-w-4xl mx-auto px-4 w-full animate-fade-down pointer-events-auto">
            {/* Title - Clean single line */}
            <h1 className="text-[#0A0A0A] text-center text-3xl sm:text-4xl lg:text-[3.2rem] font-normal leading-tight font-urbanist tracking-tight">
              Your One-Stop Destination for Luxury Cars
            </h1>

            {/* Desktop Search Pill Bar */}
            <form
              onSubmit={handleSearchSubmit}
              className="mt-5 lg:mt-6 bg-white rounded-full pl-6 py-1.5 pr-1.5 flex justify-between items-center w-full max-w-2xl lg:max-w-2xl mx-auto border border-[#E0E0E0] shadow-xl hover:shadow-2xl transition-all focus-within:ring-2 focus-within:ring-black/15"
            >
              <div className="flex items-center flex-1">
                <span className="shrink-0 mr-3">
                  <Image
                    src="/images/search-icon.webp"
                    alt="Search"
                    width={18}
                    height={18}
                    className="w-4 h-4 object-contain opacity-80"
                  />
                </span>
                <input
                  type="search"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search your dream car here.."
                  className="w-full py-1.5 outline-none border-0 bg-transparent text-[#000000] text-sm sm:text-base font-light placeholder:text-[#888888]"
                />
              </div>

              <div className="w-max flex items-center gap-1.5">
                {onOpenFilter && (
                  <button
                    type="button"
                    aria-label="Filter Options"
                    onClick={onOpenFilter}
                    className="inline-flex items-center justify-center w-9 h-9 sm:w-10 sm:h-10 rounded-full hover:bg-zinc-100 text-black transition-colors cursor-pointer"
                  >
                    <SlidersHorizontal className="w-4 h-4 text-zinc-700" />
                  </button>
                )}

                <button
                  type="submit"
                  className="bg-[#000000] text-white font-medium text-xs sm:text-sm px-6 sm:px-7 py-2.5 sm:py-3 rounded-full transition-all duration-300 cursor-pointer hover:bg-[#222222] whitespace-nowrap shadow-sm"
                >
                  View Collection
                </button>
              </div>
            </form>
          </div>
        </div>

        {/* Mobile Overlay Content */}
        <div className="flex md:hidden w-full h-full overflow-hidden flex-col justify-between pt-20 absolute top-0 left-0 z-10 animate-fade-up pointer-events-none">
          <div className="text-[#1F1F1F] text-center px-6 pointer-events-auto">
            <div className="text-xl font-medium">Your One-Stop</div>
            <div className="text-3xl font-extrabold uppercase leading-[1.1] tracking-tight">
              Destination
            </div>
            <div className="text-xl font-medium flex gap-3 items-center justify-center my-1">
              <span className="w-10 h-[1px] bg-[#1F1F1F]" />
              <span>for</span>
              <span className="w-10 h-[1px] bg-[#1F1F1F]" />
            </div>
            <div className="text-3xl font-extrabold uppercase leading-[1.1] tracking-tight">
              Luxury Cars
            </div>
          </div>

          <div className="pointer-events-auto pb-6">
            <div className="px-6">
              <div className="flex w-full items-center justify-between mt-4 max-w-sm mx-auto gap-3 pb-4 border-b border-[#555555]">
                <button
                  type="button"
                  onClick={() => (window.location.href = "/collections")}
                  className="bg-black flex-1 h-12 flex items-center justify-center text-center rounded-full text-white text-base font-medium px-6 transition-all hover:bg-[#333333]"
                >
                  View Collection
                </button>
                {onOpenFilter && (
                  <button
                    type="button"
                    onClick={onOpenFilter}
                    className="w-12 h-12 bg-black flex items-center justify-center rounded-full transition-all hover:bg-[#333333] shrink-0 text-white"
                  >
                    <SlidersHorizontal className="w-5 h-5 text-white" />
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
