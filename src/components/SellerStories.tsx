"use client";

import React from "react";
import Image from "next/image";
import { WRITTEN_REVIEWS } from "@/data/cars";
import { Trophy, Users, Star, Quote } from "lucide-react";

export default function SellerStories() {
  return (
    <section className="bg-[#0D0D0D] text-white py-20 sm:py-28 px-4 sm:px-8 border-t border-zinc-800">
      <div className="max-w-[1790px] mx-auto">
        {/* Header & Big Stats Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div data-aos="fade-up" data-aos-duration="600" className="lg:col-span-7">
            <div className="inline-block bg-[#202020] px-6 py-2 text-[#AEAEAE] text-xs sm:text-sm uppercase tracking-widest rounded-full mb-6 font-semibold">
              Stories Which We Love
            </div>
            <h2 className="text-3xl sm:text-5xl lg:text-6xl font-light tracking-tight leading-tight font-urbanist">
              Seller Stories From <b className="font-extrabold text-white">Our Customers</b>
            </h2>
            <p className="mt-4 text-base sm:text-xl text-zinc-400 font-light max-w-2xl">
              Real experiences shared by sellers who listed their cars and achieved unprecedented market results.
            </p>
          </div>

          {/* 2 Stats Blocks */}
          <div data-aos="fade-up" data-aos-delay="100" className="lg:col-span-5 grid grid-cols-2 gap-6 border-l border-zinc-800 pl-0 lg:pl-10">
            <div className="p-6 rounded-2xl bg-zinc-900/60 border border-zinc-800">
              <div className="flex items-center gap-2 text-red-500 mb-2">
                <Trophy className="w-5 h-5" />
                <span className="text-xs uppercase font-bold tracking-wider">Proven Track Record</span>
              </div>
              <h3 className="text-3xl sm:text-5xl font-black text-white font-inter">
                3.5 Lakh+
              </h3>
              <p className="text-sm sm:text-base text-zinc-400 mt-2 font-medium">
                Luxury Cars Sold Pan-India
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-zinc-900/60 border border-zinc-800">
              <div className="flex items-center gap-2 text-emerald-400 mb-2">
                <Users className="w-5 h-5" />
                <span className="text-xs uppercase font-bold tracking-wider">Client Trust</span>
              </div>
              <h3 className="text-3xl sm:text-5xl font-black text-white font-inter">
                5.7 Lakh+
              </h3>
              <p className="text-sm sm:text-base text-zinc-400 mt-2 font-medium">
                Esteemed Happy Clients
              </p>
            </div>
          </div>
        </div>

        {/* Stories Cards Grid */}
        <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-8">
          {WRITTEN_REVIEWS.map((review, idx) => (
            <div
              key={review.id}
              data-aos="fade-up"
              data-aos-delay={idx * 120}
              className="bg-[#161616] rounded-3xl p-6 sm:p-8 border border-zinc-800 flex flex-col justify-between hover:border-zinc-600 transition-all duration-300 shadow-xl group"
            >
              <div>
                {/* Vehicle Thumbnail */}
                <div className="relative aspect-[16/9] w-full rounded-2xl overflow-hidden mb-6 bg-zinc-800">
                  <Image
                    src={review.thumb}
                    alt={review.car}
                    fill
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute top-3 right-3 bg-black/70 backdrop-blur-md px-3 py-1 rounded-full text-xs font-semibold flex items-center gap-1 text-amber-400">
                    <Star className="w-3.5 h-3.5 fill-amber-400" />
                    <span>5.0 Verified</span>
                  </div>
                </div>

                <Quote className="w-8 h-8 text-red-500/80 mb-3" />

                <h4 className="text-lg sm:text-xl font-bold text-white mb-2">
                  {review.title}
                </h4>

                <p className="text-sm text-zinc-400 font-light leading-relaxed">
                  &ldquo;{review.text}&rdquo;
                </p>
              </div>

              {/* Author Meta */}
              <div className="mt-8 pt-6 border-t border-zinc-800 flex items-center gap-4">
                <div className="relative w-12 h-12 rounded-full overflow-hidden shrink-0 border border-white/20">
                  <Image
                    src={review.avatar}
                    alt={review.author}
                    fill
                    className="object-cover"
                  />
                </div>
                <div>
                  <h5 className="font-bold text-white text-base">
                    {review.author}
                  </h5>
                  <p className="text-xs text-zinc-400">
                    {review.car}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
