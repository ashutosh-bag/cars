"use client";

import React, { useState } from "react";
import Link from "next/link";
import { BRANDS, BODY_STYLES } from "@/data/cars";
import { ChevronDown } from "lucide-react";
import { InstagramIcon, FacebookIcon, LinkedinIcon, TwitterIcon } from "./SocialIcons";

export default function Footer() {
  const [openAccordion, setOpenAccordion] = useState<string | null>(null);

  const toggleAccordion = (name: string) => {
    setOpenAccordion((prev) => (prev === name ? null : name));
  };

  const navLinks = [
    { name: "List Cars", href: "/list-cars" },
    { name: "Why Us", href: "/why-us" },
    { name: "Collections", href: "/collections" },
    { name: "Compare Cars", href: "/compare-cars" },
    { name: "About Us", href: "/about-us" },
    { name: "Contact Us", href: "/contact" },
    { name: "Testimonials", href: "/testimonials" },
  ];

  return (
    <footer className="bg-black text-white pt-16 sm:pt-24 pb-12 border-t border-zinc-900" id="footer">
      <div className="max-w-[1790px] mx-auto px-4 sm:px-8">
        {/* Main Footer Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 pb-16 border-b border-zinc-800">
          {/* Brand Info & BBT Association */}
          <div className="lg:col-span-4 flex flex-col justify-between">
            <div>
              <Link href="/" className="inline-block">
                <span className="text-3xl sm:text-4xl font-extrabold tracking-tighter text-white font-urbanist uppercase">
                  CARS<span className="text-red-500 font-bold">.</span>CO<span className="text-red-500 font-bold">.</span>IN
                </span>
              </Link>
              <p className="mt-4 text-sm sm:text-base text-zinc-400 font-light max-w-sm leading-relaxed">
                As a Big Boy Toyz company, Cars.co.in is dedicated to making luxury vehicles accessible and affordable for all.
              </p>

              <div className="mt-6 inline-flex items-center gap-3 px-4 py-2 rounded-xl bg-zinc-900 border border-zinc-800">
                <span className="text-xs uppercase tracking-widest text-zinc-400 font-inter">A venture of</span>
                <span className="text-sm font-black text-white tracking-tight uppercase">Big Boy Toyz</span>
              </div>
            </div>

            {/* Social Links */}
            <div className="mt-8 flex items-center gap-3">
              {[
                { name: "Instagram", href: "https://www.instagram.com/cars_co.in/", icon: InstagramIcon },
                { name: "Facebook", href: "https://www.facebook.com/p/Carscoin-100086585028640/", icon: FacebookIcon },
                { name: "LinkedIn", href: "https://www.linkedin.com/company/86441556/", icon: LinkedinIcon },
                { name: "Twitter", href: "https://x.com/cars_co_in", icon: TwitterIcon },
              ].map((item, idx) => {
                const Icon = item.icon;
                return (
                  <a
                    key={idx}
                    href={item.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-10 h-10 rounded-full border border-zinc-800 bg-zinc-900 flex items-center justify-center text-zinc-400 hover:text-white hover:border-white transition-all duration-300 hover:scale-110"
                    aria-label={item.name}
                  >
                    <Icon className="w-4 h-4" />
                  </a>
                );
              })}
            </div>
          </div>

          {/* Desktop Column 2: Cars.co.in World */}
          <div className="hidden lg:block lg:col-span-2 border-l border-zinc-800 pl-8">
            <h4 className="text-lg font-bold uppercase tracking-wider text-white mb-6 font-urbanist">
              Cars.co.in World
            </h4>
            <ul className="space-y-3 text-sm text-zinc-400 font-inter">
              {navLinks.map((link, idx) => (
                <li key={idx}>
                  <Link
                    href={link.href}
                    className="hover:text-white hover:translate-x-1 inline-block transition-transform"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Desktop Column 3: Styles */}
          <div className="hidden lg:block lg:col-span-2 border-l border-zinc-800 pl-8">
            <h4 className="text-lg font-bold uppercase tracking-wider text-white mb-6 font-urbanist">
              Styles
            </h4>
            <ul className="space-y-3 text-sm text-zinc-400 font-inter">
              {BODY_STYLES.map((style, idx) => (
                <li key={idx}>
                  <Link
                    href={`/collections?style=${encodeURIComponent(style)}`}
                    className="hover:text-white hover:translate-x-1 inline-block transition-transform"
                  >
                    {style}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Desktop Column 4: Brands */}
          <div className="hidden lg:block lg:col-span-4 border-l border-zinc-800 pl-8">
            <h4 className="text-lg font-bold uppercase tracking-wider text-white mb-6 font-urbanist">
              Brands
            </h4>
            <ul className="grid grid-cols-2 gap-y-2 text-sm text-zinc-400 font-inter">
              {BRANDS.map((brand, idx) => (
                <li key={idx}>
                  <Link
                    href={`/collections?brand=${encodeURIComponent(brand)}`}
                    className="hover:text-white hover:translate-x-1 inline-block transition-transform"
                  >
                    {brand}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Mobile Accordions */}
          <div className="lg:hidden col-span-1 md:col-span-2 space-y-3">
            {/* Accordion 1: World */}
            <div className="border border-zinc-800 rounded-2xl overflow-hidden bg-zinc-900/40">
              <button
                type="button"
                onClick={() => toggleAccordion("world")}
                className="w-full p-4 flex items-center justify-between font-bold text-left"
              >
                <span>Cars.co.in World</span>
                <ChevronDown
                  className={`w-5 h-5 transition-transform duration-300 ${
                    openAccordion === "world" ? "rotate-180" : ""
                  }`}
                />
              </button>
              {openAccordion === "world" && (
                <div className="p-4 pt-0 border-t border-zinc-800/50 space-y-2">
                  {navLinks.map((link, idx) => (
                    <Link
                      key={idx}
                      href={link.href}
                      className="block text-sm text-zinc-400 hover:text-white py-1"
                    >
                      {link.name}
                    </Link>
                  ))}
                </div>
              )}
            </div>

            {/* Accordion 2: Styles */}
            <div className="border border-zinc-800 rounded-2xl overflow-hidden bg-zinc-900/40">
              <button
                type="button"
                onClick={() => toggleAccordion("styles")}
                className="w-full p-4 flex items-center justify-between font-bold text-left"
              >
                <span>Styles</span>
                <ChevronDown
                  className={`w-5 h-5 transition-transform duration-300 ${
                    openAccordion === "styles" ? "rotate-180" : ""
                  }`}
                />
              </button>
              {openAccordion === "styles" && (
                <div className="p-4 pt-0 border-t border-zinc-800/50 grid grid-cols-2 gap-2">
                  {BODY_STYLES.map((style, idx) => (
                    <Link
                      key={idx}
                      href={`/collections?style=${encodeURIComponent(style)}`}
                      className="text-sm text-zinc-400 hover:text-white py-1"
                    >
                      {style}
                    </Link>
                  ))}
                </div>
              )}
            </div>

            {/* Accordion 3: Brands */}
            <div className="border border-zinc-800 rounded-2xl overflow-hidden bg-zinc-900/40">
              <button
                type="button"
                onClick={() => toggleAccordion("brands")}
                className="w-full p-4 flex items-center justify-between font-bold text-left"
              >
                <span>Brands</span>
                <ChevronDown
                  className={`w-5 h-5 transition-transform duration-300 ${
                    openAccordion === "brands" ? "rotate-180" : ""
                  }`}
                />
              </button>
              {openAccordion === "brands" && (
                <div className="p-4 pt-0 border-t border-zinc-800/50 grid grid-cols-2 gap-2 max-h-52 overflow-y-auto no-scrollbar">
                  {BRANDS.map((brand, idx) => (
                    <Link
                      key={idx}
                      href={`/collections?brand=${encodeURIComponent(brand)}`}
                      className="text-sm text-zinc-400 hover:text-white py-1"
                    >
                      {brand}
                    </Link>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Legal & Copyright Bottom Bar */}
        <div className="pt-8 flex flex-col md:flex-row items-center justify-between gap-4 text-xs sm:text-sm text-zinc-500 font-inter text-center md:text-left">
          <p>© {new Date().getFullYear()} CARSCO INDIA LTD. All Rights Reserved.</p>
          <div className="flex items-center gap-6">
            <Link href="/privacy-policy" className="hover:text-zinc-300 transition-colors">
              Privacy Policy
            </Link>
            <span>|</span>
            <Link href="/terms-and-conditions" className="hover:text-zinc-300 transition-colors">
              Terms & Conditions
            </Link>
            <span>|</span>
            <Link href="/refund-policy" className="hover:text-zinc-300 transition-colors">
              Refund Policy
            </Link>
          </div>
          <p className="text-zinc-600">Verified Luxury Marketplace</p>
        </div>
      </div>
    </footer>
  );
}
