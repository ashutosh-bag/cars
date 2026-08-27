"use client";

import React from "react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Link from "next/link";
import { ShieldCheck, Award, CheckCircle2, FileText, Wrench, ArrowRight } from "lucide-react";

export default function WhyUsPage() {
  const pillars = [
    {
      icon: ShieldCheck,
      title: "151+ Checkpoint Certification",
      desc: "Every vehicle undergoes an exhaustive technical inspection covering engine compression, transmission, structural integrity, electronics, and suspension.",
    },
    {
      icon: Award,
      title: "Big Boy Toyz Legacy",
      desc: "Backed by India's pioneer in luxury and exotic automobiles, bringing over 15+ years of unmatched trust, transparency, and reputation.",
    },
    {
      icon: FileText,
      title: "100% Verified History & RC Transfer",
      desc: "We verify complete service logs, insurance claims, and legal titles to guarantee non-accidental, non-flooded provenance with hassle-free RTO transfers.",
    },
    {
      icon: Wrench,
      title: "Comprehensive Warranty & Assistance",
      desc: "Drive with absolute peace of mind with 6-month engine and transmission warranty coverage and 24x7 pan-India roadside assistance.",
    },
  ];

  return (
    <main className="min-h-screen bg-[#0D0D0D] text-white">
      <Header />

      <div className="pt-32 pb-24 max-w-[1790px] mx-auto px-4 sm:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-block bg-[#202020] px-5 py-2 text-[#AEAEAE] text-xs uppercase tracking-widest rounded-full mb-4 font-semibold">
            The Cars.co.in Standard
          </div>
          <h1 className="text-4xl sm:text-6xl font-black tracking-tight text-white font-urbanist">
            Why Choose Cars.co.in?
          </h1>
          <p className="mt-4 text-base sm:text-xl text-zinc-400 font-light">
            We are redefining how pre-owned luxury vehicles are bought and sold across India with uncompromising standards.
          </p>
        </div>

        {/* 4 Core Pillars Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
          {pillars.map((item, idx) => {
            const Icon = item.icon;
            return (
              <div
                key={idx}
                className="p-8 sm:p-10 rounded-3xl bg-zinc-950 border border-zinc-800 shadow-2xl hover:border-zinc-700 transition-all group"
              >
                <div className="w-14 h-14 rounded-2xl bg-zinc-900 border border-zinc-800 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                  <Icon className="w-7 h-7 text-red-500" />
                </div>
                <h3 className="text-2xl font-bold text-white mb-3 font-urbanist">
                  {item.title}
                </h3>
                <p className="text-sm sm:text-base text-zinc-400 font-light leading-relaxed font-inter">
                  {item.desc}
                </p>
              </div>
            );
          })}
        </div>

        {/* Promise Checklist */}
        <div className="mt-20 bg-zinc-950 rounded-3xl p-8 sm:p-12 border border-zinc-800 max-w-5xl mx-auto">
          <h3 className="text-2xl sm:text-3xl font-bold font-urbanist text-center mb-8">
            Our 6-Point Luxury Vehicle Commitment
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm font-inter">
            {[
              "Zero Structural Frame Damage Guarantee",
              "100% Authentic Meter Reading Verified",
              "Complete Multi-Point Paint Depth Inspection",
              "Hassle-Free Doorstep Paperwork & Title Transfer",
              "Complimentary 6-Month Drivetrain Warranty",
              "Guaranteed Buyback & Exchange Assurance",
            ].map((text, idx) => (
              <div key={idx} className="flex items-center gap-3 p-3 bg-zinc-900/60 rounded-xl border border-zinc-800">
                <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0" />
                <span className="text-zinc-200">{text}</span>
              </div>
            ))}
          </div>

          <div className="mt-10 text-center">
            <Link
              href="/collections"
              className="inline-flex items-center gap-2 bg-white text-black px-8 py-4 rounded-full font-bold text-sm hover:bg-zinc-200 transition-colors"
            >
              <span>Explore Certified Collection</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </div>

      <Footer />
    </main>
  );
}
