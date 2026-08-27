"use client";

import React from "react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

export default function PrivacyPolicyPage() {
  return (
    <main className="min-h-screen bg-[#0D0D0D] text-white">
      <Header />
      <div className="pt-32 pb-20 max-w-4xl mx-auto px-4 sm:px-8 font-inter">
        <h1 className="text-4xl font-extrabold mb-8 font-urbanist">Privacy Policy</h1>
        <div className="space-y-6 text-zinc-400 text-sm leading-relaxed">
          <p>
            At RideMitra India Ltd (RideMitra), accessible from https://ridemitra.com, one of our main priorities is the privacy of our visitors. This Privacy Policy document contains types of information that is collected and recorded by RideMitra and how we use it.
          </p>
          <h2 className="text-xl font-bold text-white font-urbanist">Information We Collect</h2>
          <p>
            When you inquire about luxury vehicles, request a free valuation, or list your car, we may ask for your contact information, including items such as name, email address, and telephone number.
          </p>
          <h2 className="text-xl font-bold text-white font-urbanist">How We Use Your Information</h2>
          <p>
            We use the information we collect to provide, operate, and maintain our automotive marketplace, facilitate vehicle inspections, generate AI valuations, and connect you with certified luxury car specialists.
          </p>
        </div>
      </div>
      <Footer />
    </main>
  );
}
