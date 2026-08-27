"use client";

import React, { useState } from "react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { CARS_DATA } from "@/data/cars";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";

export default function CompareCarsPage() {
  const [car1Id, setCar1Id] = useState(CARS_DATA[0].id);
  const [car2Id, setCar2Id] = useState(CARS_DATA[1].id);

  const car1 = CARS_DATA.find((c) => c.id === car1Id) || CARS_DATA[0];
  const car2 = CARS_DATA.find((c) => c.id === car2Id) || CARS_DATA[1];

  return (
    <main className="min-h-screen bg-[#0D0D0D] text-white">
      <Header />

      <div className="pt-32 pb-24 max-w-[1790px] mx-auto px-4 sm:px-8 font-inter">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-block bg-[#202020] px-5 py-2 text-[#AEAEAE] text-xs uppercase tracking-widest rounded-full mb-4 font-semibold">
            Vehicle Comparison
          </div>
          <h1 className="text-4xl sm:text-6xl font-black tracking-tight text-white font-urbanist">
            Compare Luxury Cars
          </h1>
          <p className="mt-4 text-base sm:text-xl text-zinc-400 font-light">
            Compare technical specifications, price points, and features side-by-side.
          </p>
        </div>

        {/* Vehicle Selectors & Comparison Matrix */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
          {/* Car 1 */}
          <div className="bg-zinc-950 p-6 rounded-3xl border border-zinc-800 space-y-6 shadow-2xl">
            <div>
              <label className="text-xs uppercase text-zinc-500 font-bold block mb-2">
                Select Vehicle 1
              </label>
              <select
                value={car1Id}
                onChange={(e) => setCar1Id(e.target.value)}
                className="w-full bg-zinc-900 border border-zinc-700 rounded-xl p-3 text-sm text-white outline-none"
              >
                {CARS_DATA.map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.title} ({c.price})
                  </option>
                ))}
              </select>
            </div>

            <div className="relative aspect-[16/10] rounded-2xl overflow-hidden bg-zinc-900">
              <Image src={car1.thumbnail} alt={car1.title} fill className="object-cover" />
            </div>

            <div className="space-y-3 text-sm">
              <div className="flex justify-between py-2 border-b border-zinc-800">
                <span className="text-zinc-500">Price</span>
                <span className="font-bold text-white text-lg">{car1.price}</span>
              </div>
              <div className="flex justify-between py-2 border-b border-zinc-800">
                <span className="text-zinc-500">Registration Year</span>
                <span className="font-semibold text-white">{car1.registrationYear}</span>
              </div>
              <div className="flex justify-between py-2 border-b border-zinc-800">
                <span className="text-zinc-500">Kilometers</span>
                <span className="font-semibold text-white">{car1.kmDriven} km</span>
              </div>
              <div className="flex justify-between py-2 border-b border-zinc-800">
                <span className="text-zinc-500">Fuel Type</span>
                <span className="font-semibold text-white">{car1.fuelType}</span>
              </div>
              <div className="flex justify-between py-2 border-b border-zinc-800">
                <span className="text-zinc-500">Engine</span>
                <span className="font-semibold text-white">{car1.specs?.engine || "2.0L Turbo"}</span>
              </div>
              <div className="flex justify-between py-2 border-b border-zinc-800">
                <span className="text-zinc-500">Power</span>
                <span className="font-semibold text-white">{car1.specs?.power || "258 hp"}</span>
              </div>
            </div>

            <Link
              href={`/cars/${car1.id}`}
              className="w-full py-3.5 bg-white text-black font-bold rounded-xl text-sm block text-center hover:bg-zinc-200 transition-colors"
            >
              View Full Details
            </Link>
          </div>

          {/* Car 2 */}
          <div className="bg-zinc-950 p-6 rounded-3xl border border-zinc-800 space-y-6 shadow-2xl">
            <div>
              <label className="text-xs uppercase text-zinc-500 font-bold block mb-2">
                Select Vehicle 2
              </label>
              <select
                value={car2Id}
                onChange={(e) => setCar2Id(e.target.value)}
                className="w-full bg-zinc-900 border border-zinc-700 rounded-xl p-3 text-sm text-white outline-none"
              >
                {CARS_DATA.map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.title} ({c.price})
                  </option>
                ))}
              </select>
            </div>

            <div className="relative aspect-[16/10] rounded-2xl overflow-hidden bg-zinc-900">
              <Image src={car2.thumbnail} alt={car2.title} fill className="object-cover" />
            </div>

            <div className="space-y-3 text-sm">
              <div className="flex justify-between py-2 border-b border-zinc-800">
                <span className="text-zinc-500">Price</span>
                <span className="font-bold text-white text-lg">{car2.price}</span>
              </div>
              <div className="flex justify-between py-2 border-b border-zinc-800">
                <span className="text-zinc-500">Registration Year</span>
                <span className="font-semibold text-white">{car2.registrationYear}</span>
              </div>
              <div className="flex justify-between py-2 border-b border-zinc-800">
                <span className="text-zinc-500">Kilometers</span>
                <span className="font-semibold text-white">{car2.kmDriven} km</span>
              </div>
              <div className="flex justify-between py-2 border-b border-zinc-800">
                <span className="text-zinc-500">Fuel Type</span>
                <span className="font-semibold text-white">{car2.fuelType}</span>
              </div>
              <div className="flex justify-between py-2 border-b border-zinc-800">
                <span className="text-zinc-500">Engine</span>
                <span className="font-semibold text-white">{car2.specs?.engine || "3.0L Turbo"}</span>
              </div>
              <div className="flex justify-between py-2 border-b border-zinc-800">
                <span className="text-zinc-500">Power</span>
                <span className="font-semibold text-white">{car2.specs?.power || "387 hp"}</span>
              </div>
            </div>

            <Link
              href={`/cars/${car2.id}`}
              className="w-full py-3.5 bg-white text-black font-bold rounded-xl text-sm block text-center hover:bg-zinc-200 transition-colors"
            >
              View Full Details
            </Link>
          </div>
        </div>
      </div>

      <Footer />
    </main>
  );
}
