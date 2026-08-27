"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { VIDEO_TESTIMONIALS } from "@/data/cars";
import { Star, Play, ChevronLeft, ChevronRight, ArrowRight, Pause } from "lucide-react";

export default function VideoTestimonials() {
  const [playingId, setPlayingId] = useState<string | null>(null);
  const [currentIndex, setCurrentIndex] = useState(0);

  const togglePlay = (id: string) => {
    setPlayingId((prev) => (prev === id ? null : id));
  };

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev > 0 ? prev - 1 : Math.max(0, VIDEO_TESTIMONIALS.length - 3)));
  };

  const handleNext = () => {
    setCurrentIndex((prev) => (prev + 3 < VIDEO_TESTIMONIALS.length ? prev + 1 : 0));
  };

  return (
    <section className="bg-[#0D0D0D] text-white py-20 sm:py-28 px-4 sm:px-8 overflow-hidden">
      <div className="max-w-[1790px] mx-auto">
        {/* Section Header */}
        <div data-aos="fade-up" data-aos-duration="600" className="text-center max-w-4xl mx-auto">
          <div className="inline-block bg-[#202020] px-6 py-2 text-[#AEAEAE] text-xs sm:text-sm uppercase tracking-widest rounded-full mb-6 font-semibold">
            Testimonials
          </div>
          <h2 className="text-3xl sm:text-5xl lg:text-6xl font-light tracking-tight leading-tight font-urbanist">
            Hear from customers about their luxurious, <br className="hidden md:block" />
            smooth, <b className="font-extrabold text-white">and hassle-free rides.</b>
          </h2>

          {/* 5-Star Reviews Bar */}
          <div
            data-aos="fade-up"
            data-aos-delay="100"
            className="hidden lg:flex items-center justify-between max-w-3xl mx-auto mt-10 p-2 pl-8 rounded-full border border-zinc-700 bg-zinc-900/60 backdrop-blur-md"
          >
            <div className="flex items-center gap-3">
              <div className="flex items-center text-amber-400">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 fill-amber-400" />
                ))}
              </div>
              <p className="text-sm sm:text-base text-zinc-300 font-medium">
                Explore what our 10,000+ satisfied clients have to say!
              </p>
            </div>
            <Link
              href="/testimonials"
              className="bg-white hover:bg-[#191970] text-black hover:text-white px-8 py-3.5 rounded-full font-semibold text-sm transition-all duration-300 flex items-center gap-2"
            >
              <span>Read More Reviews</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>

        {/* Video Slider */}
        <div data-aos="fade-up" data-aos-delay="150" className="mt-14 relative">
          {/* Desktop Arrow Controls */}
          <div className="flex items-center justify-end gap-3 mb-6">
            <button
              type="button"
              aria-label="Previous slide"
              onClick={handlePrev}
              className="w-12 h-12 rounded-full bg-[#222222] hover:bg-white hover:text-black flex items-center justify-center transition-all cursor-pointer text-white border border-white/10"
            >
              <ChevronLeft className="w-6 h-6" />
            </button>
            <button
              type="button"
              aria-label="Next slide"
              onClick={handleNext}
              className="w-12 h-12 rounded-full bg-[#222222] hover:bg-white hover:text-black flex items-center justify-center transition-all cursor-pointer text-white border border-white/10"
            >
              <ChevronRight className="w-6 h-6" />
            </button>
          </div>

          {/* Cards Grid / Carousel */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {VIDEO_TESTIMONIALS.slice(currentIndex, currentIndex + 3).map((item) => {
              const isPlaying = playingId === item.id;
              return (
                <div
                  key={item.id}
                  className="relative aspect-[3/4] rounded-3xl overflow-hidden group bg-zinc-900 border border-zinc-800 shadow-2xl transition-all duration-500 hover:border-zinc-600"
                >
                  {/* Thumbnail / Video Simulation */}
                  <Image
                    src={item.thumbnail}
                    alt={item.client}
                    fill
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className={`object-cover transition-transform duration-700 ${
                      isPlaying ? "scale-110 blur-sm" : "group-hover:scale-105"
                    }`}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent" />

                  {/* Playing Indicator */}
                  {isPlaying && (
                    <div className="absolute inset-0 flex flex-col items-center justify-center p-6 text-center z-20 bg-black/70 backdrop-blur-sm animate-in fade-in">
                      <p className="text-lg sm:text-xl font-medium text-white italic mb-4">
                        &ldquo;{item.quote}&rdquo;
                      </p>
                      <button
                        type="button"
                        onClick={() => togglePlay(item.id)}
                        className="px-6 py-2 rounded-full bg-red-600 text-white font-semibold text-xs uppercase tracking-wider flex items-center gap-2 hover:bg-red-700 transition-all"
                      >
                        <Pause className="w-3.5 h-3.5" />
                        <span>Pause Story</span>
                      </button>
                    </div>
                  )}

                  {/* Card Bottom Meta */}
                  <div className="absolute bottom-0 left-0 right-0 p-6 z-10">
                    <div className="flex items-end justify-between gap-4">
                      <div>
                        <h4 className="text-xl sm:text-2xl font-bold text-white tracking-tight">
                          {item.client}
                        </h4>
                        <span className="text-xs sm:text-sm text-zinc-400 font-inter">
                          {item.car}
                        </span>
                      </div>

                      <button
                        type="button"
                        aria-label="Play video"
                        onClick={() => togglePlay(item.id)}
                        className="w-12 h-12 rounded-full bg-red-600/90 hover:bg-red-600 text-white flex items-center justify-center transition-all duration-300 hover:scale-110 shadow-lg shrink-0 cursor-pointer"
                      >
                        {isPlaying ? <Pause className="w-5 h-5" /> : <Play className="w-5 h-5 fill-white ml-0.5" />}
                      </button>
                    </div>

                    {/* Progress Bar */}
                    <div className="w-full h-1 bg-zinc-700 rounded-full mt-4 overflow-hidden">
                      <div
                        className={`h-full bg-red-500 transition-all duration-500 ${
                          isPlaying ? "w-full animate-pulse" : "w-0 group-hover:w-1/3"
                        }`}
                      />
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Mobile Read More CTA */}
        <div className="mt-10 lg:hidden text-center">
          <Link
            href="/testimonials"
            className="inline-flex items-center gap-2 bg-white text-black px-8 py-4 rounded-full font-semibold text-sm hover:bg-zinc-200 transition-all"
          >
            <span>Read More Reviews</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}
