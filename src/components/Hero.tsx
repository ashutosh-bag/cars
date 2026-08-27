"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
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
    <section className="bg-[#DBDDDC] relative overflow-hidden">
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
              className="w-full h-auto object-cover min-h-[580px] lg:min-h-[750px] xl:min-h-[850px] max-h-[115vh]"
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
              className="w-full h-auto object-cover min-h-[580px] max-h-[100vh]"
            />
          </div>
        </div>

        {/* Desktop Overlay Content - Positioned cleanly in upper portion */}
        <div className="absolute top-0 left-0 text-center w-full h-full hidden md:flex flex-col justify-between pt-24 lg:pt-28 xl:pt-36 2xl:pt-44 pointer-events-none">
          <div className="max-w-5xl mx-auto px-4 w-full animate-fade-down pointer-events-auto">
            <h1 className="text-[#000000] text-center text-3xl sm:text-4xl lg:text-5xl xl:text-[5.5rem] font-normal leading-[1.15] font-urbanist tracking-tight">
              Your One-Stop Destination for Luxury Cars
            </h1>

            {/* Desktop Search Bar */}
            <form
              onSubmit={handleSearchSubmit}
              className="mt-6 lg:mt-8 bg-white rounded-full pl-6 py-1.5 pr-1.5 flex justify-between items-center sm:w-[85%] sm:mx-auto lg:w-[65%] xl:w-full xl:max-w-3xl border border-[#DCDCDC] shadow-xl transition-all focus-within:ring-2 focus-within:ring-black/20"
            >
              <div className="flex items-center flex-1">
                <span className="shrink-0 mr-3">
                  <Image
                    src="/images/search-icon.webp"
                    alt="Search"
                    width={20}
                    height={20}
                    className="w-4 h-4 sm:w-5 sm:h-5 object-contain"
                  />
                </span>
                <input
                  type="search"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search your dream car here.."
                  className="w-full py-1.5 outline-none border-0 bg-transparent text-[#000000] text-sm sm:text-base lg:text-lg font-light placeholder:text-[#767778]"
                />
              </div>

              <div className="w-max flex items-center gap-1 sm:gap-2">
                {onOpenFilter && (
                  <button
                    type="button"
                    aria-label="Filter Options"
                    onClick={onOpenFilter}
                    className="inline-flex items-center justify-center w-9 h-9 sm:w-11 sm:h-11 rounded-full hover:bg-black group transition-all duration-300 cursor-pointer"
                  >
                    <Image
                      src="/images/filter-icon-black.webp"
                      alt="Filter"
                      width={22}
                      height={22}
                      className="w-4 h-4 sm:w-5 sm:h-5 object-contain transition-all duration-300 group-hover:invert"
                    />
                  </button>
                )}

                <button
                  type="submit"
                  className="bg-[#010101] text-white font-medium text-xs sm:text-sm lg:text-base px-5 sm:px-8 py-2.5 sm:py-3 rounded-full transition-all duration-500 cursor-pointer hover:bg-[#191970] whitespace-nowrap"
                >
                  View Collection
                </button>
              </div>
            </form>
          </div>

          {/* Marquee Ticker at the bottom of hero - Transparent backdrop */}
          <div className="w-full overflow-hidden py-3 pb-6 pointer-events-auto">
            <div className="animate-marquee whitespace-nowrap flex items-center gap-8">
              {[...BRANDS, ...BRANDS].map((brand, index) => (
                <Link
                  key={index}
                  href={`/collections?brand=${encodeURIComponent(brand)}`}
                  className="text-black/70 hover:text-black text-xs sm:text-sm font-semibold uppercase tracking-widest px-3 transition-colors flex items-center gap-3 group"
                >
                  <span>{brand}</span>
                  <span className="w-1.5 h-1.5 rounded-full bg-black/40 group-hover:bg-red-600 transition-colors" />
                </Link>
              ))}
            </div>
          </div>
        </div>

        {/* Mobile Overlay Content */}
        <div className="flex md:hidden w-full h-full overflow-hidden flex-col justify-between pt-24 absolute top-0 left-0 z-10 animate-fade-up pointer-events-none">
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

          <div className="pointer-events-auto">
            <div className="px-6">
              <div className="flex w-full items-center justify-between mt-4 max-w-sm mx-auto gap-3 pb-4 border-b border-[#555555]">
                <Link
                  href="/collections"
                  className="bg-black flex-1 h-12 flex items-center justify-center text-center rounded-full text-white text-base font-medium px-6 transition-all hover:bg-[#333333]"
                >
                  View Collection
                </Link>
                {onOpenFilter && (
                  <button
                    type="button"
                    onClick={onOpenFilter}
                    className="w-12 h-12 bg-black flex items-center justify-center rounded-full transition-all hover:bg-[#333333] shrink-0"
                  >
                    <Image
                      src="/images/filter-icon-black.webp"
                      alt="Filter"
                      width={20}
                      height={20}
                      className="object-contain invert"
                    />
                  </button>
                )}
              </div>
            </div>

            {/* Mobile Marquee */}
            <div className="w-full overflow-hidden py-2.5">
              <div className="animate-marquee whitespace-nowrap flex items-center gap-6 text-[11px] text-black/70 font-semibold tracking-wider uppercase">
                {[...BRANDS, ...BRANDS].map((brand, idx) => (
                  <span key={idx} className="flex items-center gap-2">
                    <span>{brand}</span>
                    <span className="w-1 h-1 rounded-full bg-black/40" />
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
