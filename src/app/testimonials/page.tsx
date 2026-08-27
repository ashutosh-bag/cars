"use client";

import React from "react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import VideoTestimonials from "@/components/VideoTestimonials";
import SellerStories from "@/components/SellerStories";

export default function TestimonialsPage() {
  return (
    <main className="min-h-screen bg-[#0D0D0D] text-white">
      <Header />
      <div className="pt-24">
        <VideoTestimonials />
        <SellerStories />
      </div>
      <Footer />
    </main>
  );
}
