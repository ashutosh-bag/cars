"use client";

import React from "react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Image from "next/image";
import Link from "next/link";
import { Sparkles, Trophy, Users, ShieldCheck, ArrowRight } from "lucide-react";

export default function AboutUsPage() {
  return (
    <main className="min-h-screen bg-[#0D0D0D] text-white">
      <Header />

      <div className="pt-32 pb-24 max-w-[1790px] mx-auto px-4 sm:px-8">
        <div className="text-center max-w-4xl mx-auto mb-16">
          <div className="inline-block bg-[#202020] px-5 py-2 text-[#AEAEAE] text-xs uppercase tracking-widest rounded-full mb-4 font-semibold">
            About RideMitra
          </div>
          <h1 className="text-4xl sm:text-6xl lg:text-7xl font-black tracking-tight text-white font-urbanist">
            Democratizing Luxury Mobility in India
          </h1>
          <p className="mt-4 text-base sm:text-xl text-zinc-400 font-light">
            A specialized venture by Big Boy Toyz, RideMitra India Ltd is on a mission to make owning and selling premium exotic automobiles as seamless and transparent as modern commerce.
          </p>
        </div>

        {/* Hero Visual Banner */}
        <div className="relative aspect-[21/9] w-full rounded-3xl overflow-hidden mb-16 border border-zinc-800 shadow-2xl">
          <Image
            src="https://images.unsplash.com/photo-1503376780353-7e6692767b70?q=80&w=2000&auto=format&fit=crop"
            alt="Luxury Fleet"
            fill
            className="object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
          <div className="absolute bottom-8 left-8 right-8 flex flex-col sm:flex-row items-start sm:items-end justify-between gap-4">
            <div>
              <span className="text-xs uppercase tracking-widest text-red-500 font-bold font-inter">
                Excellence in Motion
              </span>
              <h3 className="text-2xl sm:text-4xl font-extrabold text-white font-urbanist mt-1">
                India&apos;s Premier Exotic Fleet
              </h3>
            </div>
            <Link
              href="/collections"
              className="bg-white text-black px-6 py-3 rounded-full font-bold text-xs uppercase tracking-wider hover:bg-zinc-200 transition-colors flex items-center gap-2"
            >
              <span>Explore Fleet</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>

        {/* 3 Core Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="p-8 rounded-3xl bg-zinc-950 border border-zinc-800">
            <Trophy className="w-8 h-8 text-amber-400 mb-4" />
            <h3 className="text-4xl font-black text-white font-inter">15+ Years</h3>
            <p className="text-sm text-zinc-400 mt-2 font-inter">
              Automotive leadership backed by Big Boy Toyz legacy
            </p>
          </div>
          <div className="p-8 rounded-3xl bg-zinc-950 border border-zinc-800">
            <Users className="w-8 h-8 text-cyan-400 mb-4" />
            <h3 className="text-4xl font-black text-white font-inter">10,000+</h3>
            <p className="text-sm text-zinc-400 mt-2 font-inter">
              Delighted clients driving their dream luxury machines
            </p>
          </div>
          <div className="p-8 rounded-3xl bg-zinc-950 border border-zinc-800">
            <ShieldCheck className="w-8 h-8 text-emerald-400 mb-4" />
            <h3 className="text-4xl font-black text-white font-inter">151+ Checkpoints</h3>
            <p className="text-sm text-zinc-400 mt-2 font-inter">
              Industry-standard rigorous multi-point technical verification
            </p>
          </div>
        </div>
      </div>

      <Footer />
    </main>
  );
}
