"use client";

import React, { useState, use } from "react";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import CarCard from "@/components/CarCard";
import { CARS_DATA } from "@/data/cars";
import {
  Phone,
  MessageSquare,
  Share2,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  ShieldCheck,
  Calculator,
  ArrowLeft,
  FileCheck,
  Sparkles,
  Gauge,
  Fuel,
  MapPin,
  Calendar,
  User,
  Palette,
} from "lucide-react";

export default function CarDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const resolvedParams = use(params);
  const car = CARS_DATA.find((c) => c.id === resolvedParams.id);

  const [activeImageIndex, setActiveImageIndex] = useState(0);
  const [downPaymentPercent, setDownPaymentPercent] = useState(20);
  const [tenureYears, setTenureYears] = useState(5);
  const [copied, setCopied] = useState(false);
  const [isBookModalOpen, setIsBookModalOpen] = useState(false);

  if (!car) {
    notFound();
  }

  const gallery = car.gallery && car.gallery.length > 0 ? car.gallery : [car.thumbnail];

  // EMI Calculator logic
  const loanAmount = car.priceRaw * (1 - downPaymentPercent / 100);
  const interestRate = 0.095; // 9.5% annual
  const monthlyRate = interestRate / 12;
  const totalMonths = tenureYears * 12;
  const monthlyEmi = Math.round(
    (loanAmount * monthlyRate * Math.pow(1 + monthlyRate, totalMonths)) /
      (Math.pow(1 + monthlyRate, totalMonths) - 1)
  );

  const similarCars = CARS_DATA.filter((c) => c.id !== car.id).slice(0, 3);

  const handleShare = async () => {
    if (typeof window !== "undefined" && navigator.clipboard) {
      await navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  const whatsappMessage = encodeURIComponent(
    `Hello Cars.co.in, I am interested in booking / inquiring about the ${car.title} (ID: ${car.id}) priced at ${car.price}. Please connect me with the specialist.`
  );

  return (
    <main className="min-h-screen bg-[#0D0D0D] text-white">
      <Header />

      <div className="pt-28 pb-20 max-w-[1790px] mx-auto px-4 sm:px-8">
        {/* Breadcrumb Navigation */}
        <div className="flex items-center gap-2 text-xs text-zinc-400 font-inter mb-6">
          <Link href="/" className="hover:text-white transition-colors">
            Home
          </Link>
          <span>/</span>
          <Link href="/collections" className="hover:text-white transition-colors">
            Collections
          </Link>
          <span>/</span>
          <span className="text-zinc-200 font-semibold truncate">{car.title}</span>
        </div>

        <Link
          href="/collections"
          className="inline-flex items-center gap-2 text-sm text-zinc-400 hover:text-white mb-8 transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Collection</span>
        </Link>

        {/* Top Product Section: Gallery & Summary Card */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          {/* Left / Top: High-Res Image Showcase */}
          <div className="lg:col-span-7 space-y-4">
            <div className="relative aspect-[16/10] w-full rounded-3xl overflow-hidden bg-zinc-900 border border-zinc-800 shadow-2xl">
              <Image
                src={gallery[activeImageIndex]}
                alt={car.title}
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 60vw"
                className="object-cover transition-all duration-500"
              />

              {/* Badges */}
              <div className="absolute top-4 left-4 flex items-center gap-2">
                {car.isBooked ? (
                  <span className="bg-red-600 text-white text-xs uppercase font-bold px-3.5 py-1 rounded-full shadow-lg">
                    Booked
                  </span>
                ) : (
                  <span className="bg-black/80 backdrop-blur-md text-white text-xs font-semibold px-3.5 py-1 rounded-full shadow-lg flex items-center gap-1.5 border border-white/10">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                    <span>BBT 151+ Certified</span>
                  </span>
                )}
              </div>

              {/* Prev / Next controls */}
              {gallery.length > 1 && (
                <>
                  <button
                    type="button"
                    onClick={() =>
                      setActiveImageIndex((prev) =>
                        prev > 0 ? prev - 1 : gallery.length - 1
                      )
                    }
                    className="absolute left-4 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-black/70 hover:bg-black text-white flex items-center justify-center transition-all cursor-pointer shadow-lg"
                  >
                    <ChevronLeft className="w-5 h-5" />
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      setActiveImageIndex((prev) =>
                        prev + 1 < gallery.length ? prev + 1 : 0
                      )
                    }
                    className="absolute right-4 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-black/70 hover:bg-black text-white flex items-center justify-center transition-all cursor-pointer shadow-lg"
                  >
                    <ChevronRight className="w-5 h-5" />
                  </button>
                </>
              )}
            </div>

            {/* Thumbnail Strip */}
            {gallery.length > 1 && (
              <div className="flex items-center gap-3 overflow-x-auto no-scrollbar pb-2">
                {gallery.map((img, idx) => (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => setActiveImageIndex(idx)}
                    className={`relative w-24 h-16 rounded-xl overflow-hidden shrink-0 border-2 transition-all cursor-pointer ${
                      activeImageIndex === idx
                        ? "border-white scale-105 shadow-md"
                        : "border-zinc-800 opacity-60 hover:opacity-100"
                    }`}
                  >
                    <Image src={img} alt="" fill className="object-cover" />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Right: Quick Purchase / Enquiry Panel */}
          <div className="lg:col-span-5 bg-zinc-950 rounded-3xl p-6 sm:p-10 border border-zinc-800 shadow-2xl flex flex-col justify-between">
            <div>
              <div className="inline-block bg-white/10 text-zinc-300 text-xs font-semibold px-3 py-1 rounded-full mb-3">
                Reg. Year: {car.registrationYear}
              </div>

              <h1 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight font-urbanist">
                {car.title}
              </h1>

              <div className="mt-4 flex items-baseline gap-3">
                <span className="text-3xl sm:text-5xl font-black text-white font-inter">
                  {car.price}
                </span>
                <span className="text-xs text-zinc-400 uppercase font-semibold">
                  (All Inclusive)
                </span>
              </div>

              {/* Key Specs Pills */}
              <div className="mt-8 grid grid-cols-3 gap-3 p-4 bg-zinc-900/60 rounded-2xl border border-zinc-800/80 text-center font-inter">
                <div className="text-left">
                  <div className="flex items-center gap-1.5 text-zinc-400 text-xs mb-1">
                    <Gauge className="w-4 h-4 text-red-500" />
                    <span>Driven</span>
                  </div>
                  <p className="text-base font-bold text-white">{car.kmDriven} km</p>
                </div>
                <div className="text-left border-l border-zinc-800 pl-3">
                  <div className="flex items-center gap-1.5 text-zinc-400 text-xs mb-1">
                    <Fuel className="w-4 h-4 text-red-500" />
                    <span>Fuel</span>
                  </div>
                  <p className="text-base font-bold text-white">{car.fuelType}</p>
                </div>
                <div className="text-left border-l border-zinc-800 pl-3">
                  <div className="flex items-center gap-1.5 text-zinc-400 text-xs mb-1">
                    <MapPin className="w-4 h-4 text-red-500" />
                    <span>State</span>
                  </div>
                  <p className="text-base font-bold text-white">{car.registrationState}</p>
                </div>
              </div>

              {/* Detailed Spec Badges */}
              <div className="mt-4 space-y-2 text-sm font-inter text-zinc-300">
                <div className="flex justify-between py-2 border-b border-zinc-800">
                  <span className="text-zinc-500 flex items-center gap-2">
                    <Palette className="w-4 h-4" /> Exterior Color
                  </span>
                  <span className="font-semibold text-white">{car.exterior_color}</span>
                </div>
                <div className="flex justify-between py-2 border-b border-zinc-800">
                  <span className="text-zinc-500 flex items-center gap-2">
                    <User className="w-4 h-4" /> Ownership
                  </span>
                  <span className="font-semibold text-white">{car.ownership} Owner</span>
                </div>
                <div className="flex justify-between py-2 border-b border-zinc-800">
                  <span className="text-zinc-500 flex items-center gap-2">
                    <Calendar className="w-4 h-4" /> Reg. Year
                  </span>
                  <span className="font-semibold text-white">{car.registrationYear}</span>
                </div>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="mt-8 space-y-3">
              <button
                type="button"
                onClick={() => setIsBookModalOpen(true)}
                className="w-full py-4 bg-white hover:bg-zinc-200 text-black font-extrabold rounded-xl text-base uppercase tracking-wider transition-all duration-300 shadow-xl flex items-center justify-center gap-2"
              >
                <Sparkles className="w-4 h-4 text-amber-500" />
                <span>Book Vehicle Online</span>
              </button>

              <div className="grid grid-cols-3 gap-2">
                <a
                  href="tel:+919999999908"
                  className="col-span-2 py-3.5 bg-black hover:bg-[#191970] text-white border border-zinc-700 rounded-xl font-bold text-sm flex items-center justify-center gap-2 transition-all"
                >
                  <Phone className="w-4 h-4" />
                  <span>Call Cars.Co.In</span>
                </a>

                <a
                  href={`https://wa.me/919999999908?text=${whatsappMessage}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="py-3.5 bg-[#1BD741] hover:bg-[#16ba38] text-white rounded-xl font-bold text-sm flex items-center justify-center transition-all"
                >
                  <MessageSquare className="w-5 h-5 fill-white" />
                </a>
              </div>

              <button
                type="button"
                onClick={handleShare}
                className="w-full py-2.5 text-xs uppercase font-semibold text-zinc-400 hover:text-white flex items-center justify-center gap-1.5 transition-colors"
              >
                <Share2 className="w-3.5 h-3.5" />
                <span>{copied ? "Link Copied to Clipboard!" : "Share This Vehicle"}</span>
              </button>
            </div>
          </div>
        </div>

        {/* Technical Specifications & 151 Checklist */}
        <div className="mt-16 grid grid-cols-1 lg:grid-cols-12 gap-12">
          {/* Technical Specifications */}
          <div className="lg:col-span-7 bg-zinc-950 rounded-3xl p-8 sm:p-10 border border-zinc-800">
            <h3 className="text-2xl font-bold font-urbanist text-white mb-6">
              Technical Specifications
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 font-inter text-sm">
              <div className="p-4 bg-zinc-900 rounded-2xl border border-zinc-800">
                <span className="text-xs uppercase text-zinc-500 font-bold block mb-1">
                  Engine & Displacement
                </span>
                <p className="text-white font-semibold">
                  {car.specs?.engine || "2.0L Turbocharged 4-Cylinder"}
                </p>
              </div>
              <div className="p-4 bg-zinc-900 rounded-2xl border border-zinc-800">
                <span className="text-xs uppercase text-zinc-500 font-bold block mb-1">
                  Transmission
                </span>
                <p className="text-white font-semibold">
                  {car.specs?.transmission || "8-Speed Automatic"}
                </p>
              </div>
              <div className="p-4 bg-zinc-900 rounded-2xl border border-zinc-800">
                <span className="text-xs uppercase text-zinc-500 font-bold block mb-1">
                  Max Power Output
                </span>
                <p className="text-white font-semibold">
                  {car.specs?.power || "258 HP @ 5000 RPM"}
                </p>
              </div>
              <div className="p-4 bg-zinc-900 rounded-2xl border border-zinc-800">
                <span className="text-xs uppercase text-zinc-500 font-bold block mb-1">
                  Peak Torque
                </span>
                <p className="text-white font-semibold">
                  {car.specs?.torque || "400 Nm @ 1550 RPM"}
                </p>
              </div>
              <div className="p-4 bg-zinc-900 rounded-2xl border border-zinc-800">
                <span className="text-xs uppercase text-zinc-500 font-bold block mb-1">
                  Seating Capacity
                </span>
                <p className="text-white font-semibold">
                  {car.specs?.seating || 5} Persons
                </p>
              </div>
              <div className="p-4 bg-zinc-900 rounded-2xl border border-zinc-800">
                <span className="text-xs uppercase text-zinc-500 font-bold block mb-1">
                  Drivetrain
                </span>
                <p className="text-white font-semibold">Rear-Wheel / All-Wheel Drive</p>
              </div>
            </div>

            {/* 151 Checkpoints Guarantee */}
            <div className="mt-8 pt-8 border-t border-zinc-800">
              <div className="flex items-center gap-3 mb-4">
                <ShieldCheck className="w-6 h-6 text-emerald-400" />
                <h4 className="text-lg font-bold text-white">
                  151+ Checkpoints Quality Assurance
                </h4>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-zinc-400 font-inter">
                {[
                  "Non-Accidental Structure Guarantee",
                  "Original Genuine Odometer Reading",
                  "No Water Logging or Flood History",
                  "Full Electronic Diagnostic Scan",
                  "Transmission & Suspension Inspected",
                  "Complete RTO & Insurance Verified",
                ].map((item, idx) => (
                  <div key={idx} className="flex items-center gap-2 py-1">
                    <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* EMI Calculator */}
          <div className="lg:col-span-5 bg-zinc-950 rounded-3xl p-8 sm:p-10 border border-zinc-800 flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-2 mb-6">
                <Calculator className="w-5 h-5 text-red-500" />
                <h3 className="text-2xl font-bold font-urbanist text-white">
                  Estimated Monthly EMI
                </h3>
              </div>

              {/* Monthly EMI Result */}
              <div className="p-6 bg-zinc-900 rounded-2xl border border-zinc-800 text-center mb-8">
                <span className="text-xs uppercase text-zinc-400 font-semibold block mb-1 font-inter">
                  Starting Monthly Payment
                </span>
                <h4 className="text-4xl sm:text-5xl font-black text-white font-inter">
                  ₹ {monthlyEmi.toLocaleString("en-IN")}
                </h4>
                <p className="text-xs text-zinc-500 mt-2 font-inter">
                  @ 9.5% p.a. interest rate for {tenureYears} years
                </p>
              </div>

              {/* Down payment slider */}
              <div className="space-y-6 font-inter text-sm">
                <div>
                  <div className="flex justify-between text-xs text-zinc-400 mb-2 font-semibold">
                    <span>Down Payment ({downPaymentPercent}%)</span>
                    <span className="text-white">
                      ₹ {Math.round(car.priceRaw * (downPaymentPercent / 100)).toLocaleString("en-IN")}
                    </span>
                  </div>
                  <input
                    type="range"
                    min={10}
                    max={80}
                    step={5}
                    value={downPaymentPercent}
                    onChange={(e) => setDownPaymentPercent(Number(e.target.value))}
                    className="w-full h-2 bg-zinc-800 rounded-lg appearance-none cursor-pointer accent-white"
                  />
                </div>

                {/* Tenure slider */}
                <div>
                  <div className="flex justify-between text-xs text-zinc-400 mb-2 font-semibold">
                    <span>Loan Duration</span>
                    <span className="text-white">{tenureYears} Years</span>
                  </div>
                  <input
                    type="range"
                    min={1}
                    max={7}
                    step={1}
                    value={tenureYears}
                    onChange={(e) => setTenureYears(Number(e.target.value))}
                    className="w-full h-2 bg-zinc-800 rounded-lg appearance-none cursor-pointer accent-white"
                  />
                </div>
              </div>
            </div>

            <button
              type="button"
              onClick={() => setIsBookModalOpen(true)}
              className="mt-8 w-full py-4 bg-zinc-900 hover:bg-zinc-800 border border-zinc-700 text-white font-bold rounded-xl text-xs uppercase tracking-wider transition-colors"
            >
              Apply For Low-Interest Auto Loan
            </button>
          </div>
        </div>

        {/* Similar Cars Slider */}
        <div className="mt-20 border-t border-zinc-800 pt-16">
          <h3 className="text-3xl sm:text-4xl font-black text-white font-urbanist mb-8">
            Similar Luxury Vehicles
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {similarCars.map((c) => (
              <CarCard key={c.id} car={c} />
            ))}
          </div>
        </div>
      </div>

      {/* Booking / Enquiry Modal */}
      {isBookModalOpen && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4">
          <div className="bg-zinc-950 p-8 rounded-3xl border border-zinc-800 max-w-md w-full text-center space-y-4">
            <FileCheck className="w-12 h-12 text-emerald-400 mx-auto" />
            <h3 className="text-2xl font-bold text-white">Reserve {car.title}</h3>
            <p className="text-sm text-zinc-400">
              To hold this vehicle or schedule an executive VIP doorstep inspection, connect directly with our luxury consultant.
            </p>
            <div className="pt-4 space-y-3">
              <a
                href="tel:+919999999908"
                className="w-full py-3.5 bg-white text-black font-bold rounded-xl text-sm block hover:bg-zinc-200"
              >
                Call: 9999 9999 08
              </a>
              <button
                type="button"
                onClick={() => setIsBookModalOpen(false)}
                className="w-full py-3 bg-zinc-900 text-zinc-400 font-semibold rounded-xl text-xs uppercase"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}

      <Footer />
    </main>
  );
}
