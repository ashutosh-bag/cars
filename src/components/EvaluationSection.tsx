"use client";

import React, { useState } from "react";
import Image from "next/image";
import { CheckCircle2, UploadCloud, Send, Quote, ChevronLeft, ChevronRight, Check } from "lucide-react";
import { WRITTEN_REVIEWS } from "@/data/cars";

export default function EvaluationSection() {
  const [formData, setFormData] = useState({
    fullName: "",
    mobile: "",
    email: "",
    brandModel: "",
    year: "",
    fuel: "",
    state: "",
    message: "",
  });

  const [images, setImages] = useState<string[]>([]);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [quoteIndex, setQuoteIndex] = useState(0);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      const fakeUrl = URL.createObjectURL(file);
      if (images.length < 4) {
        setImages([...images, fakeUrl]);
      }
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSubmitted(true);
    }, 1200);
  };

  const usps = [
    "Enjoy Free Doorstep Car Pickup and Inspection",
    "List Your Car with Complete Transparency",
    "Receive the Best Market Price for Cars",
    "We Handle All Paperwork, Stress-Free Process",
  ];

  const currentReview = WRITTEN_REVIEWS[quoteIndex];

  return (
    <section className="bg-white text-black py-20 sm:py-28 px-4 sm:px-8 overflow-hidden">
      <div className="max-w-[1790px] mx-auto">
        {/* Section Title & Description */}
        <div data-aos="fade-up" data-aos-duration="600" className="max-w-4xl">
          <div className="inline-block bg-zinc-100 px-5 py-1.5 text-zinc-600 text-xs sm:text-sm uppercase tracking-widest rounded-full mb-4 font-semibold">
            Sell With Confidence
          </div>
          <h2 className="text-3xl sm:text-5xl lg:text-6xl font-light tracking-tight text-zinc-950 font-urbanist">
            What happens when you <br />
            <b className="font-extrabold text-black">List your car with us</b>
          </h2>
          <p className="mt-4 text-base sm:text-xl text-zinc-600 font-light">
            When you sell your car with us, enjoy a fast, hassle-free process, fair valuation, instant payment, and support every step, making car selling simple and secure.
          </p>
        </div>

        {/* 4 USPs with Red Badges */}
        <div data-aos="fade-up" data-aos-delay="100" className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 border-y border-zinc-200 py-8">
          {usps.map((usp, idx) => (
            <div key={idx} className="flex items-center gap-3 p-3">
              <div className="w-8 h-8 rounded-full bg-red-50 flex items-center justify-center shrink-0">
                <CheckCircle2 className="w-5 h-5 text-red-600" />
              </div>
              <span className="text-sm sm:text-base font-semibold text-zinc-800">
                {usp}
              </span>
            </div>
          ))}
        </div>

        {/* Form & Testimonial Quote Side-by-Side */}
        <div data-aos="fade-up" data-aos-delay="150" className="mt-14 grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Left / Top: Interactive Evaluation Form */}
          <div className="lg:col-span-7 bg-[#F4F4F4] rounded-3xl p-6 sm:p-10 border border-zinc-200 shadow-xl">
            <h3 className="text-2xl sm:text-3xl font-extrabold text-black tracking-tight font-urbanist">
              Get free car evaluation
            </h3>
            <p className="text-sm text-zinc-500 mt-1 mb-8">
              Fill in your luxury vehicle details to receive an authentic valuation report within 24 minutes.
            </p>

            {isSubmitted ? (
              <div className="p-8 bg-emerald-50 rounded-2xl border border-emerald-200 text-center animate-in fade-in">
                <div className="w-16 h-16 bg-emerald-500 text-white rounded-full flex items-center justify-center mx-auto mb-4">
                  <Check className="w-8 h-8" />
                </div>
                <h4 className="text-2xl font-bold text-emerald-950">
                  Evaluation Request Received!
                </h4>
                <p className="text-emerald-800 mt-2 text-sm max-w-md mx-auto">
                  Thank you, <b>{formData.fullName || "valued client"}</b>. Our senior car valuation specialist will contact you on <b>{formData.mobile || "your number"}</b> within 24 minutes.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setIsSubmitted(false);
                    setFormData({
                      fullName: "",
                      mobile: "",
                      email: "",
                      brandModel: "",
                      year: "",
                      fuel: "",
                      state: "",
                      message: "",
                    });
                    setImages([]);
                  }}
                  className="mt-6 px-6 py-2.5 bg-black text-white rounded-full text-xs uppercase font-bold tracking-wider hover:bg-zinc-800"
                >
                  Submit Another Vehicle
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                {/* 3 Columns: Name, Mobile, Email */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div>
                    <input
                      type="text"
                      name="fullName"
                      required
                      value={formData.fullName}
                      onChange={handleInputChange}
                      placeholder="Full Name *"
                      className="w-full bg-transparent border-b border-zinc-400 py-3 text-base text-black placeholder:text-zinc-500 outline-none focus:border-black transition-colors"
                    />
                  </div>
                  <div>
                    <input
                      type="tel"
                      name="mobile"
                      required
                      value={formData.mobile}
                      onChange={handleInputChange}
                      placeholder="Mobile Number *"
                      className="w-full bg-transparent border-b border-zinc-400 py-3 text-base text-black placeholder:text-zinc-500 outline-none focus:border-black transition-colors"
                    />
                  </div>
                  <div>
                    <input
                      type="email"
                      name="email"
                      required
                      value={formData.email}
                      onChange={handleInputChange}
                      placeholder="Email Address *"
                      className="w-full bg-transparent border-b border-zinc-400 py-3 text-base text-black placeholder:text-zinc-500 outline-none focus:border-black transition-colors"
                    />
                  </div>
                </div>

                {/* 4 Columns: Brand Model, Year, Fuel, State */}
                <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
                  <div>
                    <input
                      type="text"
                      name="brandModel"
                      required
                      value={formData.brandModel}
                      onChange={handleInputChange}
                      placeholder="Brand & Model (e.g. BMW 330Li)"
                      className="w-full bg-transparent border-b border-zinc-400 py-3 text-base text-black placeholder:text-zinc-500 outline-none focus:border-black transition-colors"
                    />
                  </div>
                  <div>
                    <input
                      type="number"
                      name="year"
                      required
                      value={formData.year}
                      onChange={handleInputChange}
                      placeholder="Reg. Year (e.g. 2022)"
                      className="w-full bg-transparent border-b border-zinc-400 py-3 text-base text-black placeholder:text-zinc-500 outline-none focus:border-black transition-colors"
                    />
                  </div>
                  <div>
                    <input
                      type="text"
                      name="fuel"
                      required
                      value={formData.fuel}
                      onChange={handleInputChange}
                      placeholder="Fuel (Petrol / Diesel / EV)"
                      className="w-full bg-transparent border-b border-zinc-400 py-3 text-base text-black placeholder:text-zinc-500 outline-none focus:border-black transition-colors"
                    />
                  </div>
                  <div>
                    <input
                      type="text"
                      name="state"
                      required
                      value={formData.state}
                      onChange={handleInputChange}
                      placeholder="Reg. State (e.g. DL / MH)"
                      className="w-full bg-transparent border-b border-zinc-400 py-3 text-base text-black placeholder:text-zinc-500 outline-none focus:border-black transition-colors"
                    />
                  </div>
                </div>

                {/* Photo Upload Slots */}
                <div>
                  <label className="block text-xs uppercase tracking-wider text-zinc-600 font-semibold mb-2">
                    Upload Car Photos (Front, Rear, Interior, Odometer - Max 4)
                  </label>
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                    {[0, 1, 2, 3].map((slotIdx) => {
                      const img = images[slotIdx];
                      return (
                        <div
                          key={slotIdx}
                          className="relative aspect-video sm:aspect-square rounded-xl border border-dashed border-zinc-400 bg-white/70 hover:bg-white flex flex-col items-center justify-center text-center p-2 overflow-hidden group cursor-pointer transition-all"
                        >
                          {img ? (
                            <Image
                              src={img}
                              alt={`Car preview ${slotIdx + 1}`}
                              fill
                              className="object-cover"
                            />
                          ) : (
                            <label className="w-full h-full flex flex-col items-center justify-center cursor-pointer">
                              <UploadCloud className="w-6 h-6 text-zinc-400 group-hover:text-black mb-1" />
                              <span className="text-[11px] text-zinc-500 group-hover:text-black">
                                Photo {slotIdx + 1}
                              </span>
                              <input
                                type="file"
                                accept="image/*"
                                onChange={handleImageUpload}
                                className="hidden"
                              />
                            </label>
                          )}
                        </div>
                      );
                    })}
                  </div>
                </div>

                {/* Message Textarea */}
                <div>
                  <textarea
                    name="message"
                    rows={2}
                    value={formData.message}
                    onChange={handleInputChange}
                    placeholder="Additional details (Condition, Expected price, Service history)..."
                    className="w-full bg-transparent border-b border-zinc-400 py-3 text-base text-black placeholder:text-zinc-500 outline-none focus:border-black transition-colors resize-none"
                  />
                </div>

                {/* Submit Button */}
                <div className="flex justify-end pt-2">
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="bg-black hover:bg-[#191970] text-white px-10 py-4 rounded-full font-bold text-base transition-all duration-300 shadow-lg hover:scale-105 flex items-center gap-2 cursor-pointer disabled:opacity-50"
                  >
                    {isSubmitting ? (
                      <span>Calculating Valuation...</span>
                    ) : (
                      <>
                        <span>Submit For Instant Valuation</span>
                        <Send className="w-4 h-4" />
                      </>
                    )}
                  </button>
                </div>
              </form>
            )}
          </div>

          {/* Right / Bottom: Quotes & Reviews Slider */}
          <div className="lg:col-span-5 flex flex-col justify-between h-full bg-zinc-950 text-white rounded-3xl p-8 sm:p-10 shadow-2xl border border-zinc-800">
            <div>
              <div className="flex items-center justify-between mb-8">
                <Quote className="w-12 h-12 text-red-500" />
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() =>
                      setQuoteIndex((prev) =>
                        prev > 0 ? prev - 1 : WRITTEN_REVIEWS.length - 1
                      )
                    }
                    className="w-9 h-9 rounded-full border border-white/20 hover:bg-white hover:text-black flex items-center justify-center transition-colors"
                  >
                    <ChevronLeft className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      setQuoteIndex((prev) =>
                        prev + 1 < WRITTEN_REVIEWS.length ? prev + 1 : 0
                      )
                    }
                    className="w-9 h-9 rounded-full border border-white/20 hover:bg-white hover:text-black flex items-center justify-center transition-colors"
                  >
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              </div>

              <h4 className="text-xl sm:text-2xl font-bold tracking-tight text-white mb-4">
                &ldquo;{currentReview.title}&rdquo;
              </h4>
              <p className="text-sm sm:text-base text-zinc-400 font-light leading-relaxed">
                {currentReview.text}
              </p>
            </div>

            <div className="mt-8 pt-6 border-t border-zinc-800 flex items-center gap-4">
              <div className="relative w-14 h-14 rounded-full overflow-hidden shrink-0 border border-white/20">
                <Image
                  src={currentReview.avatar}
                  alt={currentReview.author}
                  fill
                  className="object-cover"
                />
              </div>
              <div>
                <h5 className="font-bold text-white text-base sm:text-lg">
                  {currentReview.author}
                </h5>
                <p className="text-xs text-red-400 font-medium">
                  {currentReview.car}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
