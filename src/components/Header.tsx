"use client";

import React, { useState } from "react";
import Link from "next/link";
import { HOTLINE_NUMBERS, BRANDS, BODY_STYLES } from "@/data/cars";
import { Search, X, ArrowRight, Phone } from "lucide-react";
import { InstagramIcon } from "./SocialIcons";

interface HeaderProps {
  onOpenFilter?: () => void;
}

export default function Header({ onOpenFilter }: HeaderProps) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isMobileSearchOpen, setIsMobileSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      window.location.href = `/collections?search=${encodeURIComponent(searchQuery)}`;
    }
  };

  return (
    <>
      <header className="absolute top-0 left-0 w-full z-40 bg-gradient-to-b from-black/80 via-black/40 to-transparent py-4 px-4 sm:px-8">
        <div className="max-w-[1790px] mx-auto flex items-center justify-between">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2 group">
            <div className="flex flex-col">
              <span className="text-2xl sm:text-3xl font-extrabold tracking-tighter text-white font-urbanist uppercase">
                CARS<span className="text-red-500 font-bold">.</span>CO<span className="text-red-500 font-bold">.</span>IN
              </span>
              <span className="text-[9px] tracking-[0.25em] text-[#999999] uppercase font-inter -mt-1 group-hover:text-white transition-colors">
                A Big Boy Toyz Company
              </span>
            </div>
          </Link>

          {/* Department Phone Numbers (Desktop) */}
          <div className="hidden xl:flex items-center justify-end text-xs font-inter border-r border-[#444444] pr-6 mr-6">
            {HOTLINE_NUMBERS.map((item, idx) => (
              <a
                key={idx}
                href={item.href}
                className="text-[#DDDDDD] hover:text-white px-3 py-1 border-l border-[#444444] transition-colors whitespace-nowrap flex items-center gap-1.5"
              >
                <span className="opacity-70">{item.label}:</span>
                <span className="font-semibold text-white">{item.phone}</span>
              </a>
            ))}
          </div>

          {/* Right Action Icons (Search, Filter, Hamburger) */}
          <div className="flex items-center gap-3">
            {/* Mobile Search Button */}
            <button
              type="button"
              aria-label="Search"
              onClick={() => setIsMobileSearchOpen(true)}
              className="md:hidden w-10 h-10 rounded-full border border-[#4B4B4B] bg-[#1D1A1B]/80 flex items-center justify-center text-white hover:bg-white hover:text-black transition-all"
            >
              <Search className="w-4 h-4" />
            </button>

            {/* Filter Trigger Button for desktop */}
            {onOpenFilter && (
              <button
                type="button"
                onClick={onOpenFilter}
                className="hidden md:flex items-center gap-2 px-4 py-2 rounded-full border border-white/20 bg-black/40 text-white text-xs uppercase tracking-wider hover:bg-white hover:text-black transition-all"
              >
                <Search className="w-3.5 h-3.5" />
                <span>Filters</span>
              </button>
            )}

            {/* Hamburger Menu Icon */}
            <button
              type="button"
              aria-label="Toggle Menu"
              onClick={() => setIsMenuOpen(true)}
              className="group w-11 h-11 rounded-full border border-[#4B4B4B] bg-[#1D1A1B] md:bg-transparent md:border-0 flex flex-col justify-center items-center gap-1.5 cursor-pointer hover:bg-white md:hover:bg-transparent transition-all p-2"
            >
              <span className="bg-white group-hover:bg-black md:group-hover:bg-white w-6 h-[2px] transition-all rounded-full" />
              <span className="bg-white group-hover:bg-black md:group-hover:bg-white w-4 self-end group-hover:w-6 md:group-hover:w-6 h-[2px] transition-all rounded-full" />
              <span className="bg-white group-hover:bg-black md:group-hover:bg-white w-6 h-[2px] transition-all rounded-full" />
            </button>
          </div>
        </div>
      </header>

      {/* Fullscreen Navigation Drawer */}
      <div
        className={`fixed inset-0 z-50 bg-[#0A0A0A] text-white transition-all duration-500 ease-in-out overflow-y-auto no-scrollbar ${
          isMenuOpen ? "opacity-100 pointer-events-auto translate-x-0" : "opacity-0 pointer-events-none translate-x-full"
        }`}
      >
        <div className="max-w-[1790px] mx-auto p-6 md:p-12 lg:p-16 min-h-screen flex flex-col justify-between relative">
          {/* Close Button */}
          <button
            type="button"
            aria-label="Close Menu"
            onClick={() => setIsMenuOpen(false)}
            className="absolute top-6 right-6 md:top-12 md:right-12 w-12 h-12 rounded-full border border-white/20 bg-white/5 flex items-center justify-center text-white hover:bg-white hover:text-black transition-all hover:scale-110"
          >
            <X className="w-6 h-6" />
          </button>

          {/* Top Logo & Call Hotline */}
          <div className="flex items-center justify-between border-b border-white/10 pb-8 pt-4">
            <Link href="/" onClick={() => setIsMenuOpen(false)} className="flex flex-col">
              <span className="text-3xl sm:text-4xl font-black tracking-tight text-white font-urbanist">
                CARS<span className="text-red-500">.</span>CO<span className="text-red-500">.</span>IN
              </span>
              <span className="text-xs tracking-widest text-[#888888] uppercase">Luxury Automotive Collective</span>
            </Link>
            <a
              href="tel:+919999999908"
              className="hidden sm:flex items-center gap-2 px-6 py-2.5 rounded-full bg-white text-black font-semibold hover:bg-zinc-200 transition-all text-sm"
            >
              <Phone className="w-4 h-4" />
              <span>Direct: 9999 9999 08</span>
            </a>
          </div>

          {/* Primary Navigation Links */}
          <div className="py-10 grid grid-cols-1 lg:grid-cols-12 gap-12">
            <div className="lg:col-span-6">
              <ul className="space-y-4">
                {[
                  { name: "Explore Collections", href: "/collections" },
                  { name: "List Cars", href: "/list-cars" },
                  { name: "Why Us", href: "/why-us" },
                  { name: "About Us", href: "/about-us" },
                  { name: "Contact Us", href: "/contact" },
                  { name: "Testimonials", href: "/testimonials" },
                ].map((link, idx) => (
                  <li key={idx}>
                    <Link
                      href={link.href}
                      onClick={() => setIsMenuOpen(false)}
                      className="group flex items-center justify-between text-3xl sm:text-5xl lg:text-6xl font-light tracking-tight text-[#E5E5E5] hover:text-white hover:translate-x-3 transition-all duration-300 py-2 border-b border-white/5"
                    >
                      <span>{link.name}</span>
                      <ArrowRight className="w-8 h-8 opacity-0 group-hover:opacity-100 -translate-x-4 group-hover:translate-x-0 transition-all duration-300 text-white" />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Brands & Styles Catalog Columns */}
            <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-8 border-t lg:border-t-0 lg:border-l border-white/10 lg:pl-12 pt-8 lg:pt-0">
              <div>
                <h6 className="text-xl sm:text-2xl font-bold uppercase tracking-wider mb-6 text-white border-b border-white/10 pb-3">
                  Brands
                </h6>
                <div className="grid grid-cols-2 gap-x-4 gap-y-2 max-h-[340px] overflow-y-auto no-scrollbar pr-2">
                  {BRANDS.map((brand, idx) => (
                    <Link
                      key={idx}
                      href={`/collections?brand=${encodeURIComponent(brand)}`}
                      onClick={() => setIsMenuOpen(false)}
                      className="text-sm sm:text-base text-[#AAAAAA] hover:text-white hover:translate-x-1 transition-all py-1"
                    >
                      {brand}
                    </Link>
                  ))}
                </div>
              </div>

              <div>
                <h6 className="text-xl sm:text-2xl font-bold uppercase tracking-wider mb-6 text-white border-b border-white/10 pb-3">
                  Body Styles
                </h6>
                <div className="space-y-2">
                  {BODY_STYLES.map((style, idx) => (
                    <Link
                      key={idx}
                      href={`/collections?style=${encodeURIComponent(style)}`}
                      onClick={() => setIsMenuOpen(false)}
                      className="block text-sm sm:text-base text-[#AAAAAA] hover:text-white hover:translate-x-1 transition-all py-1"
                    >
                      {style}
                    </Link>
                  ))}
                </div>

                <div className="mt-8 pt-6 border-t border-white/10">
                  <span className="text-xs uppercase text-[#888888] tracking-widest block mb-3">Connect with us</span>
                  <a
                    href="https://www.instagram.com/cars_co.in/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-sm text-[#CCCCCC] hover:text-white hover:underline"
                  >
                    <InstagramIcon className="w-4 h-4 text-pink-500" />
                    <span>@cars_co.in on Instagram</span>
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Drawer Bottom Bar */}
          <div className="border-t border-white/10 pt-6 flex flex-wrap items-center justify-between gap-4 text-xs text-[#777777]">
            <p>© {new Date().getFullYear()} CARSCO INDIA LTD. As a Big Boy Toyz company.</p>
            <div className="flex items-center gap-6">
              <Link href="/privacy-policy" className="hover:text-white transition-colors">Privacy Policy</Link>
              <Link href="/terms-and-conditions" className="hover:text-white transition-colors">Terms of Service</Link>
            </div>
          </div>
        </div>
      </div>

      {/* Mobile Search Overlay Modal */}
      {isMobileSearchOpen && (
        <div className="fixed inset-0 z-50 bg-black/95 flex flex-col justify-start p-6 pt-16 animate-in fade-in duration-300">
          <button
            type="button"
            onClick={() => setIsMobileSearchOpen(false)}
            className="self-end w-10 h-10 rounded-full border border-white/30 flex items-center justify-center text-white mb-6"
          >
            <X className="w-5 h-5" />
          </button>
          <form onSubmit={handleSearchSubmit} className="w-full space-y-4">
            <div className="relative flex items-center bg-zinc-900 rounded-full border border-zinc-700 px-5 py-4">
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search Your Dream Car (e.g. BMW, Porsche)..."
                className="w-full bg-transparent text-white text-base outline-none pr-8 placeholder:text-zinc-500"
                autoFocus
              />
              <Search className="w-5 h-5 text-zinc-400" />
            </div>
            <button
              type="submit"
              className="w-full py-4 bg-white text-black font-semibold rounded-full hover:bg-zinc-200 transition-all text-center uppercase tracking-wider text-sm"
            >
              View Collection
            </button>
          </form>
        </div>
      )}
    </>
  );
}
