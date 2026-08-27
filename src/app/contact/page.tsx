"use client";

import React, { useState } from "react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { HOTLINE_NUMBERS } from "@/data/cars";
import { Phone, Mail, MapPin, Send, Check } from "lucide-react";

export default function ContactPage() {
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    department: "Buy Pre-Owned Car",
    message: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <main className="min-h-screen bg-[#0D0D0D] text-white">
      <Header />

      <div className="pt-32 pb-24 max-w-[1790px] mx-auto px-4 sm:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-block bg-[#202020] px-5 py-2 text-[#AEAEAE] text-xs uppercase tracking-widest rounded-full mb-4 font-semibold">
            Get In Touch
          </div>
          <h1 className="text-4xl sm:text-6xl font-black tracking-tight text-white font-urbanist">
            Contact RideMitra
          </h1>
          <p className="mt-4 text-base sm:text-xl text-zinc-400 font-light">
            Connect directly with our dedicated department executives for buying, selling, detailing, and servicing inquiries.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 max-w-6xl mx-auto items-start">
          {/* Left: Department Hotlines */}
          <div className="lg:col-span-5 bg-zinc-950 p-8 rounded-3xl border border-zinc-800 space-y-6 shadow-2xl">
            <h3 className="text-2xl font-bold font-urbanist text-white mb-6">
              Department Hotlines
            </h3>

            <div className="space-y-3 font-inter">
              {HOTLINE_NUMBERS.map((item, idx) => (
                <a
                  key={idx}
                  href={item.href}
                  className="p-4 rounded-2xl bg-zinc-900/70 hover:bg-zinc-900 border border-zinc-800/80 hover:border-zinc-700 transition-all flex items-center justify-between group"
                >
                  <div>
                    <span className="text-xs uppercase text-zinc-500 font-bold block">
                      {item.label}
                    </span>
                    <span className="text-base font-bold text-white group-hover:text-red-400 transition-colors">
                      {item.phone}
                    </span>
                  </div>
                  <div className="w-9 h-9 rounded-full bg-white/10 group-hover:bg-red-600 group-hover:text-white flex items-center justify-center transition-colors">
                    <Phone className="w-4 h-4" />
                  </div>
                </a>
              ))}
            </div>

            <div className="pt-6 border-t border-zinc-800 space-y-3 text-sm text-zinc-400 font-inter">
              <div className="flex items-center gap-3">
                <Mail className="w-5 h-5 text-red-500 shrink-0" />
                <span>support@ridemitra.com</span>
              </div>
              <div className="flex items-center gap-3">
                <MapPin className="w-5 h-5 text-red-500 shrink-0" />
                <span>Gurugram, New Delhi NCR, Mumbai, Hyderabad, India</span>
              </div>
            </div>
          </div>

          {/* Right: Message Form */}
          <div className="lg:col-span-7 bg-zinc-950 p-8 sm:p-10 rounded-3xl border border-zinc-800 shadow-2xl">
            <h3 className="text-2xl font-bold font-urbanist text-white mb-2">
              Send an Inquiry
            </h3>
            <p className="text-sm text-zinc-400 mb-8 font-inter">
              Leave your details below and a luxury consultant will reach out shortly.
            </p>

            {submitted ? (
              <div className="p-8 bg-emerald-950/40 border border-emerald-800/60 rounded-2xl text-center space-y-3 animate-in fade-in">
                <div className="w-12 h-12 bg-emerald-500 text-white rounded-full flex items-center justify-center mx-auto">
                  <Check className="w-6 h-6" />
                </div>
                <h4 className="text-xl font-bold text-white">Message Sent!</h4>
                <p className="text-sm text-zinc-300">
                  Thank you, <b>{formData.name}</b>. We have assigned your request to our team.
                </p>
                <button
                  type="button"
                  onClick={() => setSubmitted(false)}
                  className="mt-4 px-6 py-2 bg-white text-black rounded-full font-bold text-xs uppercase"
                >
                  Send Another Message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4 font-inter">
                <div>
                  <input
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    placeholder="Full Name *"
                    className="w-full bg-zinc-900 border border-zinc-800 rounded-xl px-4 py-3 text-sm text-white placeholder:text-zinc-500 outline-none focus:border-white"
                  />
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <input
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    placeholder="Email Address *"
                    className="w-full bg-zinc-900 border border-zinc-800 rounded-xl px-4 py-3 text-sm text-white placeholder:text-zinc-500 outline-none focus:border-white"
                  />
                  <input
                    type="tel"
                    required
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    placeholder="Phone Number *"
                    className="w-full bg-zinc-900 border border-zinc-800 rounded-xl px-4 py-3 text-sm text-white placeholder:text-zinc-500 outline-none focus:border-white"
                  />
                </div>
                <div>
                  <select
                    value={formData.department}
                    onChange={(e) => setFormData({ ...formData, department: e.target.value })}
                    className="w-full bg-zinc-900 border border-zinc-800 rounded-xl px-4 py-3 text-sm text-white outline-none"
                  >
                    <option value="Buy Pre-Owned Car">Buying a Luxury Car</option>
                    <option value="Sell Car Valuation">Selling My Car (Instant Valuation)</option>
                    <option value="Car Detailing">Car Detailing & Ceramic Coating</option>
                    <option value="Service & Maintenance">Servicing & Upgrades</option>
                  </select>
                </div>
                <div>
                  <textarea
                    rows={4}
                    required
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    placeholder="Tell us what you're looking for..."
                    className="w-full bg-zinc-900 border border-zinc-800 rounded-xl px-4 py-3 text-sm text-white placeholder:text-zinc-500 outline-none focus:border-white resize-none"
                  />
                </div>
                <button
                  type="submit"
                  className="w-full py-4 bg-white hover:bg-zinc-200 text-black font-bold rounded-xl text-sm uppercase tracking-wider transition-colors flex items-center justify-center gap-2"
                >
                  <span>Submit Inquiry</span>
                  <Send className="w-4 h-4" />
                </button>
              </form>
            )}
          </div>
        </div>
      </div>

      <Footer />
    </main>
  );
}
