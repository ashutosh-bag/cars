"use client";

import React from "react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

export default function TermsPage() {
  return (
    <main className="min-h-screen bg-[#0D0D0D] text-white">
      <Header />
      <div className="pt-32 pb-20 max-w-4xl mx-auto px-4 sm:px-8 font-inter">
        <h1 className="text-4xl font-extrabold mb-8 font-urbanist">Terms & Conditions</h1>
        <div className="space-y-6 text-zinc-400 text-sm leading-relaxed">
          <p>
            Welcome to Cars.co.in. By accessing or using our platform, you agree to comply with and be bound by the following terms and conditions of use.
          </p>
          <h2 className="text-xl font-bold text-white font-urbanist">Vehicle Listings & Descriptions</h2>
          <p>
            All luxury vehicles listed on Cars.co.in undergo 151+ checkpoint verification. While we strive to provide complete accuracy, vehicle availability and specs are subject to final physical inspection and confirmation.
          </p>
        </div>
      </div>
      <Footer />
    </main>
  );
}
