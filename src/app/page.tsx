"use client";

import React, { useState } from "react";
import Header from "@/components/Header";
import Hero from "@/components/Hero";
import CarGrid from "@/components/CarGrid";
import VideoTestimonials from "@/components/VideoTestimonials";
import ProcessSection from "@/components/ProcessSection";
import EvaluationSection from "@/components/EvaluationSection";
import SellerStories from "@/components/SellerStories";
import StickyBar from "@/components/StickyBar";
import FilterModal from "@/components/FilterModal";
import Footer from "@/components/Footer";

export default function Home() {
  const [isFilterModalOpen, setIsFilterModalOpen] = useState(false);

  return (
    <main className="min-h-screen bg-[#0D0D0D] text-white selection:bg-white selection:text-black">
      {/* Top Header */}
      <Header onOpenFilter={() => setIsFilterModalOpen(true)} />

      {/* Hero Section with Live Search & Brand Ticker */}
      <Hero onOpenFilter={() => setIsFilterModalOpen(true)} />

      {/* Explore Latest Additions (Inventory Showcase) */}
      <CarGrid />

      {/* Video Customer Testimonials Slider */}
      <VideoTestimonials />

      {/* 4-Step Listing & Handover Process */}
      <ProcessSection />

      {/* Sell Car Free Evaluation Form & Quotes */}
      <EvaluationSection />

      {/* Seller Stories & Statistics */}
      <SellerStories />

      {/* Scroll-Triggered Floating Sticky Listing Bar */}
      <StickyBar />

      {/* Filter Modal */}
      <FilterModal
        isOpen={isFilterModalOpen}
        onClose={() => setIsFilterModalOpen(false)}
      />

      {/* Comprehensive Footer */}
      <Footer />
    </main>
  );
}
