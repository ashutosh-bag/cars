"use client";

import React from "react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

export default function RefundPolicyPage() {
  return (
    <main className="min-h-screen bg-[#0D0D0D] text-white">
      <Header />
      <div className="pt-32 pb-20 max-w-4xl mx-auto px-4 sm:px-8 font-inter">
        <h1 className="text-4xl font-extrabold mb-8 font-urbanist">Refund & Booking Policy</h1>
        <div className="space-y-6 text-zinc-400 text-sm leading-relaxed">
          <p>
            At Cars.co.in, we ensure complete confidence when booking or buying pre-owned luxury vehicles.
          </p>
          <h2 className="text-xl font-bold text-white font-urbanist">Token Booking Amounts</h2>
          <p>
            Online reservation tokens and vehicle holding deposits are 100% refundable if the vehicle does not match the 151+ inspection checkpoint report during your physical inspection.
          </p>
        </div>
      </div>
      <Footer />
    </main>
  );
}
