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
      <div className="relative">
        {/* Banner Images */}
        <div className="h-full w-full">
          {/* Desktop Banner Image from cars.co.in */}
          <div className="hidden md:block relative w-full h-[85vh] min-h-[600px] max-h-[115vh]">
            <Image
              src="https://cars.co.in/images/homepage/hp-banner-desktop.jpg"
              alt="Luxury Cars Banner"
              fill
              priority
              sizes="100vw"
              className="object-cover w-full h-full"
            />
          </div>

          {/* Mobile Banner Image from cars.co.in */}
          <div className="block md:hidden relative w-full h-[78vh] min-h-[520px]">
            <Image
              src="https://cars.co.in/images/homepage/hp-banner-mobile.jpg"
              alt="Luxury Cars Mobile Banner"
              fill
              priority
              sizes="100vw"
              className="object-cover w-full h-full"
            />
          </div>
        </div>

        {/* Desktop Overlay Content */}
        <div className="absolute top-0 left-0 text-center w-full h-full hidden md:flex flex-col justify-between pt-24 lg:pt-32 xl:pt-40 2xl:pt-48">
          <div className="max-w-6xl mx-auto px-4 w-full animate-fade-down">
            <h1 className="text-[#000000] text-center text-3xl sm:text-4xl lg:text-5xl xl:text-6xl font-normal leading-[1.2] font-urbanist tracking-tight">
              Your One-Stop Destination for Luxury Cars
            </h1>

            {/* Desktop Search Bar */}
            <form
              onSubmit={handleSearchSubmit}
              className="mt-6 sm:mt-8 bg-white rounded-full pl-6 py-2 pr-2 flex justify-between items-center sm:w-[85%] sm:mx-auto lg:w-[70%] xl:w-full xl:max-w-4xl border border-[#DCDCDC] shadow-2xl transition-all focus-within:ring-2 focus-within:ring-black/10"
            >
              <div className="flex items-center flex-1">
                <span className="shrink-0 mr-3">
                  <Image
                    src="https://cars.co.in/images/search-icon.webp"
                    alt="Search"
                    width={22}
                    height={22}
                    className="w-4 h-4 sm:w-5 sm:h-5 object-contain"
                  />
                </span>
                <input
                  type="search"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search your dream car here.."
                  className="w-full py-2 outline-none border-0 bg-transparent text-[#000000] text-sm sm:text-lg lg:text-xl font-light placeholder:text-[#767778]"
                />
              </div>

              <div className="w-max flex items-center gap-2">
                {onOpenFilter && (
                  <button
                    type="button"
                    aria-label="Filter Options"
                    onClick={onOpenFilter}
                    className="inline-flex items-center justify-center w-10 h-10 sm:w-12 sm:h-12 rounded-full hover:bg-black group transition-all duration-300 cursor-pointer"
                  >
                    <Image
                      src="https://cars.co.in/images/filter-icon-black.webp"
                      alt="Filter"
                      width={24}
                      height={24}
                      className="w-5 h-5 object-contain transition-all duration-300 group-hover:invert"
                    />
                  </button>
                )}

                <button
                  type="submit"
                  className="bg-[#010101] text-white font-medium text-xs sm:text-base lg:text-lg px-5 sm:px-8 lg:px-10 py-3 sm:py-3.5 rounded-full transition-all duration-500 cursor-pointer hover:bg-[#191970] whitespace-nowrap"
                >
                  View Collection
                </button>
              </div>
            </form>
          </div>

          {/* Marquee Ticker at the bottom of hero */}
          <div className="w-full overflow-hidden py-4 border-t border-black/10 bg-white/40 backdrop-blur-sm">
            <div className="animate-marquee whitespace-nowrap flex items-center gap-8">
              {[...BRANDS, ...BRANDS].map((brand, index) => (
                <Link
                  key={index}
                  href={`/collections?brand=${encodeURIComponent(brand)}`}
                  className="text-black/80 hover:text-black text-sm sm:text-base font-medium uppercase tracking-widest px-4 transition-colors flex items-center gap-4 group"
                >
                  <span>{brand}</span>
                  <span className="w-1.5 h-1.5 rounded-full bg-red-600 group-hover:scale-150 transition-transform" />
                </Link>
              ))}
            </div>
          </div>
        </div>

        {/* Mobile Overlay Content */}
        <div className="flex md:hidden w-full h-full overflow-hidden flex-col justify-between pt-24 absolute top-0 left-0 z-10 animate-fade-up">
          <div className="text-[#1F1F1F] text-center px-6">
            <div className="text-2xl font-medium">Your One-Stop</div>
            <div className="text-4xl font-extrabold uppercase leading-[1.1] tracking-tight">
              Destination
            </div>
            <div className="text-2xl font-medium flex gap-3 items-center justify-center my-1">
              <span className="w-12 h-[1px] bg-[#1F1F1F]" />
              <span>for</span>
              <span className="w-12 h-[1px] bg-[#1F1F1F]" />
            </div>
            <div className="text-4xl font-extrabold uppercase leading-[1.1] tracking-tight">
              Luxury Cars
            </div>
          </div>

          <div>
            <div className="px-6">
              <div className="flex w-full items-center justify-between mt-6 max-w-sm mx-auto gap-3 pb-6 border-b border-[#555555]">
                <Link
                  href="/collections"
                  className="bg-black flex-1 h-14 flex items-center justify-center text-center rounded-full text-white text-lg font-medium px-6 transition-all hover:bg-[#333333]"
                >
                  View Collection
                </Link>
                {onOpenFilter && (
                  <button
                    type="button"
                    onClick={onOpenFilter}
                    className="w-14 h-14 bg-black flex items-center justify-center rounded-full transition-all hover:bg-[#333333] shrink-0"
                  >
                    <Image
                      src="https://cars.co.in/images/filter-icon-black.webp"
                      alt="Filter"
                      width={22}
                      height={22}
                      className="object-contain invert"
                    />
                  </button>
                )}
              </div>
            </div>

            {/* Mobile Marquee */}
            <div className="w-full overflow-hidden py-3 bg-black/5">
              <div className="animate-marquee whitespace-nowrap flex items-center gap-6 text-xs text-black/70 font-semibold tracking-wider uppercase">
                {[...BRANDS, ...BRANDS].map((brand, idx) => (
                  <span key={idx} className="flex items-center gap-3">
                    <span>{brand}</span>
                    <span className="w-1 h-1 rounded-full bg-red-600" />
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
