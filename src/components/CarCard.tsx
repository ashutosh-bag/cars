"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Car } from "@/data/cars";
import { ChevronLeft, ChevronRight, Phone, MessageSquare, Share2, CheckCircle2, Gauge, Fuel, MapPin } from "lucide-react";

interface CarCardProps {
  car: Car;
}

export default function CarCard({ car }: CarCardProps) {
  const [currentImgIndex, setCurrentImgIndex] = useState(0);
  const [copied, setCopied] = useState(false);

  const images = car.gallery && car.gallery.length > 0 ? car.gallery : [car.thumbnail];

  const nextImage = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setCurrentImgIndex((prev) => (prev + 1) % images.length);
  };

  const prevImage = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setCurrentImgIndex((prev) => (prev - 1 + images.length) % images.length);
  };

  const handleShare = async (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    const url = typeof window !== "undefined" ? `${window.location.origin}/cars/${car.id}` : "";
    if (navigator.clipboard) {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  const whatsappMessage = encodeURIComponent(
    `Hello Cars.co.in, I am interested in inquiring about the ${car.title} (${car.registrationYear}) listed at ${car.price}. Please share more details.`
  );

  return (
    <div className="group bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 flex flex-col justify-between border border-zinc-200">
      {/* Image Gallery Header */}
      <div className="relative aspect-[4/3] w-full bg-zinc-100 overflow-hidden">
        <Link href={`/cars/${car.id}`} className="block w-full h-full">
          <Image
            src={images[currentImgIndex]}
            alt={car.title}
            fill
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            className="object-cover group-hover:scale-105 transition-transform duration-700"
            priority={false}
          />
        </Link>

        {/* Booked Ribbon */}
        {car.isBooked && (
          <div className="absolute top-3 left-3 bg-red-600 text-white text-xs font-bold uppercase tracking-wider px-3 py-1 rounded-full shadow-md z-10 animate-pulse">
            Booked
          </div>
        )}

        {/* Certified Badge */}
        {car.isCertified && !car.isBooked && (
          <div className="absolute top-3 left-3 bg-black/80 backdrop-blur-md text-white text-xs font-semibold px-3 py-1 rounded-full shadow-md z-10 flex items-center gap-1">
            <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
            <span>BBT Certified</span>
          </div>
        )}

        {/* Carousel Arrow Controls */}
        {images.length > 1 && (
          <>
            <button
              type="button"
              aria-label="Previous image"
              onClick={prevImage}
              className="absolute left-2 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-black/60 hover:bg-black text-white flex items-center justify-center transition-all opacity-0 group-hover:opacity-100 z-10"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              type="button"
              aria-label="Next image"
              onClick={nextImage}
              className="absolute right-2 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-black/60 hover:bg-black text-white flex items-center justify-center transition-all opacity-0 group-hover:opacity-100 z-10"
            >
              <ChevronRight className="w-4 h-4" />
            </button>

            {/* Dots Indicator */}
            <div className="absolute bottom-3 left-0 right-0 flex items-center justify-center gap-1.5 z-10 pointer-events-none">
              {images.map((_, idx) => (
                <span
                  key={idx}
                  className={`h-1.5 rounded-full transition-all ${
                    idx === currentImgIndex ? "w-5 bg-white shadow" : "w-1.5 bg-white/50"
                  }`}
                />
              ))}
            </div>
          </>
        )}
      </div>

      {/* Car Details Content */}
      <div className="p-5 sm:p-6 flex-1 flex flex-col justify-between">
        <div>
          {/* Reg Year Pill */}
          <div className="inline-block bg-black text-white text-xs font-medium px-3.5 py-1 rounded-full mb-3">
            Reg.Year : {car.registrationYear}
          </div>

          {/* Title & Price */}
          <Link href={`/cars/${car.id}`} className="block group/title">
            <h3 className="text-xl sm:text-2xl font-bold text-zinc-900 tracking-tight line-clamp-1 group-hover/title:text-[#191970] transition-colors">
              {car.title}
            </h3>
            <p className="text-2xl sm:text-3xl font-extrabold text-black mt-1 mb-4">
              {car.price}
            </p>
          </Link>

          {/* 3 Specs Grid (KM, Fuel, State) */}
          <div className="grid grid-cols-3 gap-2 py-3 border-y border-zinc-200 text-center font-inter">
            <div className="px-1 text-left">
              <div className="flex items-center gap-1 text-zinc-500 text-xs mb-0.5">
                <Gauge className="w-3.5 h-3.5" />
                <span className="truncate">Kilometers</span>
              </div>
              <p className="text-sm font-bold text-zinc-900">{car.kmDriven} km</p>
            </div>

            <div className="px-1 text-left border-l border-zinc-200">
              <div className="flex items-center gap-1 text-zinc-500 text-xs mb-0.5">
                <Fuel className="w-3.5 h-3.5" />
                <span>Fuel</span>
              </div>
              <p className="text-sm font-bold text-zinc-900">{car.fuelType}</p>
            </div>

            <div className="px-1 text-left border-l border-zinc-200">
              <div className="flex items-center gap-1 text-zinc-500 text-xs mb-0.5">
                <MapPin className="w-3.5 h-3.5" />
                <span>State</span>
              </div>
              <p className="text-sm font-bold text-zinc-900">{car.registrationState}</p>
            </div>
          </div>
        </div>

        {/* Action Buttons: Call, WhatsApp, Share */}
        <div className="mt-5 pt-2 flex items-center gap-2">
          <a
            href="tel:+919999999908"
            className="flex-1 bg-black hover:bg-[#191970] text-white py-3 px-4 rounded-lg font-semibold text-sm flex items-center justify-center gap-2 transition-all duration-300 group/btn"
          >
            <Phone className="w-4 h-4 group-hover/btn:scale-110 transition-transform" />
            <span>Call Cars.Co.In</span>
          </a>

          <a
            href={`https://wa.me/919999999908?text=${whatsappMessage}`}
            target="_blank"
            rel="noopener noreferrer"
            title="Chat on WhatsApp"
            className="w-11 h-11 rounded-lg bg-[#1BD741] hover:bg-[#16ba38] text-white flex items-center justify-center transition-all hover:scale-105 shrink-0"
          >
            <MessageSquare className="w-5 h-5 fill-white" />
          </a>

          <button
            type="button"
            onClick={handleShare}
            title={copied ? "Link Copied!" : "Share Listing"}
            className="w-11 h-11 rounded-lg border border-zinc-300 hover:bg-zinc-100 text-zinc-700 flex items-center justify-center transition-all relative shrink-0"
          >
            <Share2 className="w-4 h-4" />
            {copied && (
              <span className="absolute -top-8 left-1/2 -translate-x-1/2 bg-black text-white text-[10px] py-1 px-2 rounded shadow-md whitespace-nowrap">
                Copied!
              </span>
            )}
          </button>
        </div>
      </div>
    </div>
  );
}
