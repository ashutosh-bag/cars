"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Play, Check, ArrowRight, Shield, Zap, Users, Sparkles } from "lucide-react";

export default function ProcessSection() {
  const [isVideoModalOpen, setIsVideoModalOpen] = useState(false);

  const steps = [
    {
      num: "01",
      title: "Outright Sale to End User",
      desc: "Connect directly with qualified premium buyers without middlemen or unnecessary delays.",
      icon: Shield,
    },
    {
      num: "02",
      title: "Best Offer in 24 Minutes",
      desc: "Our proprietary AI valuation algorithm delivers competitive, transparent quotes in record time.",
      icon: Zap,
    },
    {
      num: "03",
      title: "10k+ Satisfied Customers",
      desc: "Pan-India trusted network with top-tier customer satisfaction ratings.",
      icon: Users,
    },
    {
      num: "04",
      title: "Hassle Free Processing",
      desc: "End-to-end documentation, RC transfer, and instant secure bank transfers handled completely by us.",
      icon: Sparkles,
    },
  ];

  return (
    <section className="bg-[#0D0D0D] text-white py-20 sm:py-28 px-4 sm:px-8 border-t border-zinc-800">
      <div className="max-w-[1790px] mx-auto">
        {/* Main Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Left: Video Showcase Card */}
          <div data-aos="fade-right" data-aos-duration="700" className="lg:col-span-5 relative">
            <div className="relative aspect-[4/5] rounded-3xl overflow-hidden border border-zinc-800 shadow-2xl group">
              <Image
                src="https://images.unsplash.com/photo-1542282088-72c9c27ed0cd?q=80&w=1200&auto=format&fit=crop"
                alt="Process Video Showcase"
                fill
                sizes="(max-width: 1024px) 100vw, 40vw"
                className="object-cover group-hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />

              {/* Play Button Overlay */}
              <button
                type="button"
                aria-label="Watch Listing Process Video"
                onClick={() => setIsVideoModalOpen(true)}
                className="absolute inset-0 m-auto w-20 h-20 rounded-full bg-red-600/90 hover:bg-red-600 text-white flex items-center justify-center transition-all duration-300 hover:scale-110 shadow-2xl cursor-pointer"
              >
                <Play className="w-8 h-8 fill-white ml-1" />
              </button>

              <div className="absolute bottom-6 left-6 right-6">
                <span className="text-xs uppercase tracking-widest text-red-400 font-bold font-inter">
                  Watch Walkthrough
                </span>
                <p className="text-lg font-bold text-white mt-1">
                  How our 4-Step Instant Listing & Handover Works
                </p>
              </div>
            </div>
          </div>

          {/* Right: Section Info & 4 Steps */}
          <div data-aos="fade-left" data-aos-duration="700" className="lg:col-span-7">
            <div className="inline-block bg-[#202020] px-6 py-2 text-[#AEAEAE] text-xs sm:text-sm uppercase tracking-widest rounded-full mb-6 font-semibold">
              The Process
            </div>

            <h2 className="text-3xl sm:text-5xl lg:text-6xl font-light tracking-tight leading-tight font-urbanist">
              Selling your luxury car for the best price? <br />
              <b className="font-extrabold text-white">List your car @ RideMitra</b>
            </h2>

            <p className="mt-4 text-base sm:text-xl text-zinc-400 font-light max-w-2xl">
              Sell your luxury car quickly and hassle-free in just four easy steps, with transparent process, fair pricing, and complete support throughout.
            </p>

            {/* 4 Steps List */}
            <div className="mt-10 space-y-4">
              {steps.map((step, idx) => {
                const IconComponent = step.icon;
                return (
                  <div
                    key={idx}
                    data-aos="fade-up"
                    data-aos-delay={idx * 80}
                    className="p-5 rounded-2xl bg-zinc-900/50 hover:bg-zinc-900 border border-zinc-800/80 hover:border-zinc-700 transition-all duration-300 flex items-start gap-5 group"
                  >
                    <span className="text-2xl sm:text-3xl font-extrabold text-zinc-600 group-hover:text-red-500 transition-colors font-inter">
                      {step.num} /
                    </span>
                    <div className="flex-1">
                      <div className="flex items-center gap-2">
                        <IconComponent className="w-5 h-5 text-red-500" />
                        <h4 className="text-lg sm:text-xl font-bold text-white">
                          {step.title}
                        </h4>
                      </div>
                      <p className="mt-1 text-sm text-zinc-400 font-inter font-light">
                        {step.desc}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Sold Count Highlight Banner */}
        <div
          data-aos="fade-up"
          data-aos-duration="600"
          className="mt-16 bg-[#191970] rounded-3xl p-6 sm:p-10 flex flex-col md:flex-row items-center justify-between gap-6 shadow-2xl border border-blue-900/50"
        >
          <div className="flex flex-col sm:flex-row items-center gap-6 text-center sm:text-left">
            <div className="w-16 h-16 rounded-full bg-white/10 flex items-center justify-center shrink-0">
              <Check className="w-8 h-8 text-emerald-400" />
            </div>
            <div>
              <h3 className="text-2xl sm:text-4xl font-extrabold text-white tracking-tight">
                We have sold 3,024+ cars already
              </h3>
              <p className="text-sm sm:text-base text-blue-200 mt-1">
                Join thousands of luxury car owners who trusted our streamlined evaluation and direct sale channel.
              </p>
            </div>
          </div>

          <Link
            href="/list-cars"
            className="bg-black hover:bg-white hover:text-black text-white px-8 sm:px-12 py-4 rounded-full font-bold text-sm sm:text-base transition-all duration-300 shadow-xl whitespace-nowrap flex items-center gap-2 shrink-0"
          >
            <span>List Your Car</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>

      {/* Video Modal Simulation */}
      {isVideoModalOpen && (
        <div className="fixed inset-0 z-50 bg-black/90 flex items-center justify-center p-4">
          <div className="bg-zinc-900 p-6 rounded-3xl max-w-2xl w-full text-center border border-zinc-700">
            <h3 className="text-2xl font-bold mb-4">RideMitra Selling Process Video</h3>
            <p className="text-zinc-400 mb-6 text-sm">
              Our specialists inspect your car on-site, verify 151 checkpoints, generate an instant valuation, and execute secure RTGS payment within minutes.
            </p>
            <button
              type="button"
              onClick={() => setIsVideoModalOpen(false)}
              className="bg-white text-black px-6 py-2.5 rounded-full font-semibold text-sm hover:bg-zinc-200"
            >
              Close Video
            </button>
          </div>
        </div>
      )}
    </section>
  );
}
