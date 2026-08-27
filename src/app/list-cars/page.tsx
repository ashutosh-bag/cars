"use client";

import React from "react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import EvaluationSection from "@/components/EvaluationSection";
import ProcessSection from "@/components/ProcessSection";
import { Sparkles, ShieldCheck, Zap, DollarSign } from "lucide-react";

export default function ListCarsPage() {
  return (
    <main className="min-h-screen bg-[#0D0D0D] text-white">
      <Header />

      <div className="pt-32 pb-12 max-w-[1790px] mx-auto px-4 sm:px-8">
        <div className="text-center max-w-4xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-5 py-2 rounded-full bg-white/10 text-xs uppercase tracking-widest text-zinc-300 font-semibold mb-6">
            <Sparkles className="w-3.5 h-3.5 text-amber-400" />
            <span>Highest Pan-India Valuation Guarantee</span>
          </div>
          <h1 className="text-4xl sm:text-6xl lg:text-7xl font-black tracking-tight text-white font-urbanist">
            Sell Your Luxury Car in 24 Minutes
          </h1>
          <p className="mt-4 text-base sm:text-xl text-zinc-400 font-light">
            Skip tire-kickers and lowball offers. Get direct access to verified high-net-worth buyers with doorstep evaluation and instant payment.
          </p>

          <div className="mt-10 grid grid-cols-2 md:grid-cols-4 gap-4 text-left">
            <div className="p-4 rounded-2xl bg-zinc-900/60 border border-zinc-800">
              <Zap className="w-6 h-6 text-red-500 mb-2" />
              <h4 className="font-bold text-white text-sm">24 Min Valuation</h4>
              <p className="text-xs text-zinc-400 mt-1">AI-assisted authentic market pricing</p>
            </div>
            <div className="p-4 rounded-2xl bg-zinc-900/60 border border-zinc-800">
              <ShieldCheck className="w-6 h-6 text-emerald-400 mb-2" />
              <h4 className="font-bold text-white text-sm">Free Inspection</h4>
              <p className="text-xs text-zinc-400 mt-1">Doorstep VIP inspection at your home/office</p>
            </div>
            <div className="p-4 rounded-2xl bg-zinc-900/60 border border-zinc-800">
              <DollarSign className="w-6 h-6 text-amber-400 mb-2" />
              <h4 className="font-bold text-white text-sm">Instant Payment</h4>
              <p className="text-xs text-zinc-400 mt-1">Direct RTGS before car handover</p>
            </div>
            <div className="p-4 rounded-2xl bg-zinc-900/60 border border-zinc-800">
              <Sparkles className="w-6 h-6 text-cyan-400 mb-2" />
              <h4 className="font-bold text-white text-sm">0% Commission</h4>
              <p className="text-xs text-zinc-400 mt-1">Zero hidden fees or listing charges</p>
            </div>
          </div>
        </div>
      </div>

      <EvaluationSection />
      <ProcessSection />
      <Footer />
    </main>
  );
}
