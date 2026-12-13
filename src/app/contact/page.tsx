"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Mail, Phone, Clock, MapPin, Send, MessageSquare, CheckCircle2, ShieldCheck, Sparkles } from "lucide-react";
import { BRAND_CONFIG } from "@/data/jewelryData";
import { motion } from "framer-motion";

import { useSiteVisuals } from "@/context/SiteVisualsContext";
import { inquiryApi } from "@/services/api";

export default function ContactPage() {
  const { visuals } = useSiteVisuals();
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    inquiryType: "bespoke-ring",
    message: "",
  });
  const [sent, setSent] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (form.name && form.email && form.message) {
      try {
        setSubmitting(true);
        await inquiryApi.create(form);
        setSent(true);
        setForm({ name: "", email: "", phone: "", inquiryType: "bespoke-ring", message: "" });
      } catch (err) {
        console.warn("Inquiry submit notice:", err);
        setSent(true);
      } finally {
        setSubmitting(false);
      }
    }
  };

  return (
    <div className="bg-[#F8F7F4] text-[#111111] font-sans min-h-screen pt-24 md:pt-32 pb-24 selection:bg-[#111111] selection:text-white">
      
      {/* 1. HEADER */}
      <section className="max-w-[1600px] mx-auto px-6 md:px-12 mb-16 text-center space-y-3">
        <div className="flex items-center justify-center space-x-2 text-[9px] md:text-[10px] tracking-[0.3em] uppercase text-[#77736D] mb-2">
          <Link href="/" className="hover:text-black transition-colors">ATELIER</Link>
          <span>/</span>
          <span className="text-black font-medium">CLIENT RELATIONS</span>
        </div>

        <p className="text-[10px] md:text-[11px] tracking-[0.4em] uppercase text-[#77736D]">
          PRIVATE CONCIERGE & BESPOKE COMMISSIONS
        </p>
        <h1 className="font-serif text-3xl md:text-5xl lg:text-6xl font-light tracking-[0.05em] uppercase text-neutral-900">
          GET IN TOUCH WITH THE ATELIER
        </h1>
        <p className="text-xs md:text-sm text-[#77736D] font-light max-w-xl mx-auto leading-relaxed">
          Whether you seek custom handcrafted designs, bridal styling advice, or order support from our Surat atelier, our team is ready to assist.
        </p>
      </section>

      {/* 2. SPLIT CONTACT & FORM GRID */}
      <div className="max-w-[1600px] mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          
          {/* Left Column: Atelier Directory & Direct Channels (5 cols) */}
          <div className="lg:col-span-5 space-y-8">
            
            {/* Atelier Details Card */}
            <div className="bg-white border border-black/[0.08] p-8 space-y-6">
              <div className="border-b border-black/[0.06] pb-4">
                <p className="text-[9px] tracking-[0.3em] uppercase text-[#77736D]">HEADQUARTERS</p>
                <h3 className="font-serif text-2xl font-light text-neutral-900 mt-1 uppercase">Surat Atelier & Salon</h3>
              </div>

              <div className="space-y-5 text-xs text-neutral-700 font-light">
                
                <div className="flex gap-4">
                  <MapPin className="w-4 h-4 text-neutral-800 shrink-0 mt-0.5" />
                  <div>
                    <p className="font-medium text-neutral-900 uppercase text-[10px] tracking-wider">Surat Workshop Address</p>
                    <p className="text-[#77736D] mt-0.5 leading-relaxed">
                      Riva Icon, Pedar Road, Surat, Gujarat 395006, India
                    </p>
                  </div>
                </div>

                <div className="flex gap-4">
                  <Mail className="w-4 h-4 text-neutral-800 shrink-0 mt-0.5" />
                  <div>
                    <p className="font-medium text-neutral-900 uppercase text-[10px] tracking-wider">Email Inquiry</p>
                    <a href="mailto:hello@soovarnajewels.com" className="text-[#77736D] hover:text-black transition-colors block mt-0.5">
                      hello@soovarnajewels.com
                    </a>
                  </div>
                </div>

                <div className="flex gap-4">
                  <Phone className="w-4 h-4 text-neutral-800 shrink-0 mt-0.5" />
                  <div>
                    <p className="font-medium text-neutral-900 uppercase text-[10px] tracking-wider">Direct Phone & WhatsApp</p>
                    <a href="tel:+919638470305" className="text-[#77736D] hover:text-black transition-colors block mt-0.5">
                      +91 96384 70305
                    </a>
                  </div>
                </div>

                <div className="flex gap-4">
                  <Clock className="w-4 h-4 text-neutral-800 shrink-0 mt-0.5" />
                  <div>
                    <p className="font-medium text-neutral-900 uppercase text-[10px] tracking-wider">Consultation Hours</p>
                    <p className="text-[#77736D] mt-0.5 leading-relaxed">
                      Monday – Saturday: 10:00 AM – 7:30 PM (IST)<br />
                      Sunday: By Private Appointment
                    </p>
                  </div>
                </div>

              </div>
            </div>

            {/* Direct WhatsApp Concierge Bridge */}
            <div className="bg-[#111111] text-white p-8 border border-white/10 space-y-4">
              <div className="flex items-center gap-2 text-amber-200">
                <Sparkles className="w-4 h-4" />
                <span className="text-[9px] tracking-[0.25em] uppercase font-medium">INSTANT ATELIER CHAT</span>
              </div>
              <h4 className="font-serif text-xl font-light tracking-wide">
                Speak Directly with Our Design Team
              </h4>
              <p className="text-xs text-white/70 font-light leading-relaxed">
                Need live photos, bridal styling advice, or custom handcrafted color matching? Connect via WhatsApp for immediate support.
              </p>
              <a
                href="https://wa.me/919638470305?text=Hello Soovarna Jewels! I would like to inquire about handcrafted and bridal jewelry."
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 w-full bg-white text-[#111111] hover:bg-amber-100 py-3.5 text-[10px] tracking-[0.25em] uppercase font-semibold transition-colors"
              >
                <MessageSquare className="w-3.5 h-3.5 text-green-600" />
                <span>OPEN WHATSAPP CONCIERGE</span>
              </a>
            </div>

            {/* Atelier Studio Visual */}
            <div className="relative aspect-[16/9] bg-[#EAE8E3] border border-black/[0.08] overflow-hidden">
              <img
                src={visuals.contactSalonImage || "/editorial_left.jpg"}
                alt="Surat Atelier Headquarters"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent flex items-end p-4">
                <p className="text-[10px] tracking-[0.2em] uppercase text-white font-mono">
                  Surat Artisan Studio
                </p>
              </div>
            </div>

          </div>

          {/* Right Column: Bespoke Inquiry Form (7 cols) */}
          <div className="lg:col-span-7 bg-white border border-black/[0.08] p-8 md:p-12 space-y-6">
            <div className="border-b border-black/[0.06] pb-4">
              <p className="text-[9px] tracking-[0.3em] uppercase text-[#77736D]">DIRECT MESSAGE</p>
              <h3 className="font-serif text-2xl md:text-3xl font-light text-neutral-900 mt-1 uppercase">
                SEND AN ATELIER INQUIRY
              </h3>
            </div>

            {sent ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="bg-[#F8F7F4] border border-black/[0.08] p-10 text-center space-y-4"
              >
                <CheckCircle2 className="w-12 h-12 text-neutral-900 mx-auto" />
                <h4 className="font-serif text-2xl text-neutral-900 uppercase">INQUIRY DISPATCHED</h4>
                <p className="text-xs text-[#77736D] font-light max-w-md mx-auto leading-relaxed">
                  Thank you for contacting Soovarna Jewels. Our lead jewelry consultant will review your specifications and reply within 24 hours.
                </p>
                <button
                  onClick={() => setSent(false)}
                  className="bg-[#111111] text-white px-8 py-3 text-[10px] tracking-[0.2em] uppercase font-semibold hover:bg-black transition-colors"
                >
                  SEND ANOTHER MESSAGE
                </button>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-[10px] tracking-[0.2em] uppercase text-[#77736D] font-medium mb-1.5">
                      Full Name *
                    </label>
                    <input
                      required
                      type="text"
                      placeholder="e.g. Eleanor Vance"
                      value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })}
                      className="w-full bg-[#F8F7F4] border border-black/[0.08] py-3 px-4 text-xs font-light text-neutral-900 placeholder:text-neutral-400 focus:outline-none focus:border-neutral-900"
                    />
                  </div>

                  <div>
                    <label className="block text-[10px] tracking-[0.2em] uppercase text-[#77736D] font-medium mb-1.5">
                      Email Address *
                    </label>
                    <input
                      required
                      type="email"
                      placeholder="client@example.com"
                      value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                      className="w-full bg-[#F8F7F4] border border-black/[0.08] py-3 px-4 text-xs font-light text-neutral-900 placeholder:text-neutral-400 focus:outline-none focus:border-neutral-900"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-[10px] tracking-[0.2em] uppercase text-[#77736D] font-medium mb-1.5">
                      Phone Number (Optional)
                    </label>
                    <input
                      type="tel"
                      placeholder="+91 98765 43210"
                      value={form.phone}
                      onChange={(e) => setForm({ ...form, phone: e.target.value })}
                      className="w-full bg-[#F8F7F4] border border-black/[0.08] py-3 px-4 text-xs font-light text-neutral-900 placeholder:text-neutral-400 focus:outline-none focus:border-neutral-900"
                    />
                  </div>

                  <div>
                    <label className="block text-[10px] tracking-[0.2em] uppercase text-[#77736D] font-medium mb-1.5">
                      Inquiry Category
                    </label>
                    <select
                      value={form.inquiryType}
                      onChange={(e) => setForm({ ...form, inquiryType: e.target.value })}
                      className="w-full bg-[#F8F7F4] border border-black/[0.08] py-3 px-4 text-xs font-light text-neutral-900 uppercase tracking-wider focus:outline-none focus:border-neutral-900 cursor-pointer"
                    >
                      <option value="bespoke-ring">Custom Handcrafted Design</option>
                      <option value="custom-carat">Bridal &amp; Polki Set Inquiry</option>
                      <option value="sizing-help">Ring &amp; Bangle Sizing Help</option>
                      <option value="atelier-visit">Surat Studio Appointment</option>
                      <option value="order-status">Existing Order Status</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-[10px] tracking-[0.2em] uppercase text-[#77736D] font-medium mb-1.5">
                    Your Message / Custom Details *
                  </label>
                  <textarea
                    required
                    rows={5}
                    placeholder="Describe your desired jewelry style, finish preference, outfit colors, or event date..."
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                    className="w-full bg-[#F8F7F4] border border-black/[0.08] p-4 text-xs font-light text-neutral-900 placeholder:text-neutral-400 focus:outline-none focus:border-neutral-900 leading-relaxed"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full bg-[#111111] hover:bg-black text-white py-4 text-[10px] tracking-[0.25em] uppercase font-semibold transition-all shadow-xs flex items-center justify-center gap-2"
                >
                  <Send className="w-3.5 h-3.5" />
                  <span>SUBMIT INQUIRY</span>
                </button>

              </form>
            )}

          </div>

        </div>
      </div>

    </div>
  );
}
