"use client";

import React, { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  Sparkles,
  Bell,
  CheckCircle2,
  MessageCircle,
  ArrowRight,
  RotateCcw,
  Gem,
  ShieldCheck,
  Award,
} from "lucide-react";

interface ComingSoonStateProps {
  selectionLabel?: string;
  previewImage?: string;
  onReset?: () => void;
  resetLabel?: string;
  compact?: boolean;
}

const EXPLORE_LINKS = [
  { label: "ALL JEWELRY", href: "/collections/all-jewelry" },
  { label: "HANDCRAFTED", href: "/collections/handcrafted" },
  { label: "BRIDAL & POLKI", href: "/collections/bridal" },
  { label: "STATEMENT", href: "/collections/statement" },
  { label: "RINGS", href: "/collections/rings" },
  { label: "BRACELETS", href: "/collections/bracelets" },
  { label: "EARRINGS", href: "/collections/earrings" },
  { label: "NECKLACES", href: "/collections/necklaces" },
];

function resolvePreviewImage(selectionLabel?: string, explicitImage?: string): string {
  if (explicitImage && explicitImage.startsWith("/")) return explicitImage;
  const text = (selectionLabel || "").toLowerCase();
  if (text.includes("ring")) return "/ENGAGEMENT RINGS.jpg";
  if (text.includes("earring")) return "/DIAMOND EARRINGS.jpg";
  if (text.includes("bracelet")) return "/bracelet_product.jpg";
  if (text.includes("necklace") || text.includes("pendant")) return "/necklace_product.jpg";
  if (text.includes("statement")) return "/earrings_product.jpg";
  if (text.includes("bridal") || text.includes("polki")) return "/001.jpg";
  if (text.includes("handcraft")) return "/editorial_left.jpg";
  return "/THE VOYAGE COLLECTION.jpg";
}

export default function ComingSoonState({
  selectionLabel,
  previewImage,
  onReset,
  resetLabel = "RESET SELECTION",
  compact = false,
}: ComingSoonStateProps) {
  const [email, setEmail] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [notified, setNotified] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");

  const displaySelection = selectionLabel?.trim() || "CURATED ATELIER SELECTION";
  const heroImage = resolvePreviewImage(selectionLabel, previewImage);

  const whatsappHref = `https://wa.me/919638470305?text=${encodeURIComponent(
    `Hello Soovarna Atelier! I noticed "${displaySelection}" is Coming Soon and would love to inquire about availability or place a bespoke commission.`
  )}`;

  const handleNotifySubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim() || submitting) return;

    setSubmitting(true);
    setErrorMsg("");

    try {
      const res = await fetch("/api/inquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: "Atelier Preview Guest",
          email: email.trim(),
          phone: "N/A",
          inquiryType: "coming-soon-waitlist",
          message: `Private launch notification request for: ${displaySelection}`,
        }),
      });

      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        throw new Error(data.message || "Unable to register notification right now.");
      }

      setNotified(true);
      setEmail("");
    } catch (err: any) {
      setErrorMsg(err?.message || "Please enter a valid email address.");
    } finally {
      setSubmitting(false);
    }
  };

  if (compact) {
    return (
      <div className="bg-[#F8F7F4] border border-black/[0.08] p-8 text-center space-y-5">
        <div className="inline-flex items-center gap-2 px-3.5 py-1 bg-white border border-amber-700/20 text-[9px] tracking-[0.28em] uppercase text-amber-900 font-medium">
          <Sparkles className="w-3 h-3 text-amber-600" />
          <span>ATELIER LAUNCH • COMING SOON</span>
        </div>

        <div className="space-y-2">
          <h4 className="font-serif text-2xl text-neutral-900 font-light tracking-wide uppercase">
            {displaySelection}
          </h4>
          <p className="text-xs text-[#77736D] font-light max-w-md mx-auto leading-relaxed">
            No pieces are listed for this selection yet. Our Surat artisans are crafting upcoming creations—request private early access or commission a bespoke piece.
          </p>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-3 pt-1">
          <a
            href={whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 bg-[#111111] text-white px-5 py-2.5 text-[10px] tracking-[0.22em] uppercase font-medium hover:bg-black transition-colors"
          >
            <MessageCircle className="w-3.5 h-3.5 text-amber-300" />
            <span>BESPOKE INQUIRY</span>
          </a>
          {onReset && (
            <button
              type="button"
              onClick={onReset}
              className="inline-flex items-center gap-2 border border-black/[0.15] text-neutral-900 px-5 py-2.5 text-[10px] tracking-[0.22em] uppercase font-medium hover:bg-white transition-colors cursor-pointer"
            >
              <RotateCcw className="w-3 h-3" />
              <span>{resetLabel}</span>
            </button>
          )}
        </div>
      </div>
    );
  }

  return (
    <motion.section
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      className="bg-white border border-black/[0.08] overflow-hidden shadow-xs"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12">
        {/* LEFT PANEL: Obsidian Editorial Preview Showcase */}
        <div className="lg:col-span-5 relative min-h-[340px] lg:min-h-[540px] bg-[#111111] overflow-hidden flex flex-col justify-between p-8 md:p-10 text-white">
          <motion.img
            src={heroImage}
            alt={displaySelection}
            initial={{ scale: 1.08 }}
            animate={{ scale: 1 }}
            transition={{ duration: 2.2, ease: [0.22, 1, 0.36, 1] }}
            className="absolute inset-0 w-full h-full object-cover opacity-55"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0B0B0B] via-[#0B0B0B]/55 to-[#0B0B0B]/35" />

          {/* Top Logo & Status */}
          <div className="relative z-10 flex items-center justify-between gap-4">
            <img
              src="/soovarna-logo-light.png"
              alt="Soovarna Jewels"
              className="h-7 md:h-8 w-auto object-contain opacity-95"
            />
            <span className="inline-flex items-center gap-2 px-3 py-1 bg-white/10 backdrop-blur-md border border-white/15 text-[9px] tracking-[0.25em] uppercase text-amber-200">
              <span className="w-1.5 h-1.5 rounded-full bg-amber-300 animate-pulse" />
              PREVIEW
            </span>
          </div>

          {/* Bottom Atelier Craftsmanship Progress */}
          <div className="relative z-10 space-y-5 mt-12">
            <div className="space-y-2">
              <p className="text-[9px] tracking-[0.35em] uppercase text-amber-200/90 font-medium">
                IN THE SURAT ATELIER
              </p>
              <h4 className="font-serif text-2xl md:text-3xl font-light tracking-wide leading-snug text-white">
                Crafted to Perfection Before Unveiling
              </h4>
              <p className="text-xs text-white/70 font-light leading-relaxed max-w-sm">
                Every creation undergoes artisan sculpting, hand-finishing, and anti-tarnish quality inspection prior to release.
              </p>
            </div>

            {/* Animated Shimmer Crafting Bar */}
            <div className="space-y-2 pt-2">
              <div className="flex items-center justify-between text-[9px] tracking-[0.22em] uppercase text-white/60">
                <span>CURATION IN PROGRESS</span>
                <span className="text-amber-200">PRIVATE DROP</span>
              </div>
              <div className="h-[2px] w-full bg-white/15 overflow-hidden relative">
                <motion.div
                  initial={{ x: "-100%" }}
                  animate={{ x: "200%" }}
                  transition={{ duration: 2.6, repeat: Infinity, ease: "easeInOut" }}
                  className="h-full w-1/2 bg-gradient-to-r from-transparent via-amber-300 to-transparent"
                />
              </div>
            </div>
          </div>
        </div>

        {/* RIGHT PANEL: Coming Soon Details, Waitlist & Concierge */}
        <div className="lg:col-span-7 relative p-8 sm:p-10 md:p-14 flex flex-col justify-between bg-gradient-to-br from-white via-white to-[#F8F7F4]">
          {/* Subtle Gold Corner Accent */}
          <div className="pointer-events-none absolute top-5 right-5 w-10 h-10 border-t border-r border-amber-700/20 hidden sm:block" />

          <div className="space-y-7">
            {/* Eyebrow */}
            <div className="flex flex-wrap items-center gap-3">
              <span className="inline-flex items-center gap-2 px-3.5 py-1.5 bg-[#F8F7F4] border border-amber-700/20 text-[9px] md:text-[10px] tracking-[0.3em] uppercase text-neutral-900 font-medium">
                <Sparkles className="w-3 h-3 text-amber-600" />
                <span>COMING SOON</span>
              </span>
              {selectionLabel && (
                <span className="text-[10px] tracking-[0.25em] uppercase text-[#77736D] font-medium">
                  {selectionLabel}
                </span>
              )}
            </div>

            {/* Main Heading */}
            <div className="space-y-3">
              <h3 className="font-serif text-3xl sm:text-4xl md:text-[42px] text-neutral-900 font-light tracking-[0.04em] uppercase leading-[1.12]">
                EXQUISITE PIECES{" "}
                <span className="italic font-normal text-amber-900/90">ARRIVING SOON</span>
              </h3>
              <p className="text-xs md:text-sm text-[#77736D] font-light leading-relaxed max-w-xl">
                Our ready-to-ship vault for{" "}
                <span className="text-neutral-900 font-medium">{displaySelection.toLowerCase()}</span>{" "}
                is currently being curated. Reserve early private access below or commission a made-to-order piece with our master jewelers.
              </p>
            </div>

            {/* 3 Atelier Pillars */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-1">
              <div className="bg-[#F8F7F4] border border-black/[0.06] p-3.5 flex items-start gap-2.5">
                <Award className="w-4 h-4 text-amber-700 shrink-0 mt-0.5 stroke-[1.5]" />
                <div>
                  <p className="text-[10px] tracking-[0.18em] uppercase font-semibold text-neutral-900">
                    Hand-Finished
                  </p>
                  <p className="text-[11px] text-[#77736D] font-light mt-0.5">
                    Tarnish-Resistant Polish
                  </p>
                </div>
              </div>

              <div className="bg-[#F8F7F4] border border-black/[0.06] p-3.5 flex items-start gap-2.5">
                <Gem className="w-4 h-4 text-amber-700 shrink-0 mt-0.5 stroke-[1.5]" />
                <div>
                  <p className="text-[10px] tracking-[0.18em] uppercase font-semibold text-neutral-900">
                    Artisan Craft
                  </p>
                  <p className="text-[11px] text-[#77736D] font-light mt-0.5">
                    Tailored to Your Style
                  </p>
                </div>
              </div>

              <div className="bg-[#F8F7F4] border border-black/[0.06] p-3.5 flex items-start gap-2.5">
                <ShieldCheck className="w-4 h-4 text-amber-700 shrink-0 mt-0.5 stroke-[1.5]" />
                <div>
                  <p className="text-[10px] tracking-[0.18em] uppercase font-semibold text-neutral-900">
                    First Access
                  </p>
                  <p className="text-[11px] text-[#77736D] font-light mt-0.5">
                    VIP Preview Notification
                  </p>
                </div>
              </div>
            </div>

            {/* Private Preview Notification Form */}
            <div className="bg-[#F8F7F4] border border-black/[0.07] p-5 space-y-3">
              <div className="flex items-center justify-between">
                <p className="text-[10px] tracking-[0.25em] uppercase text-neutral-900 font-semibold">
                  JOIN THE PRIVATE LAUNCH LIST
                </p>
                <span className="text-[9px] tracking-[0.2em] uppercase text-[#77736D]">
                  PRIORITY INVITE
                </span>
              </div>

              {notified ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.97 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="bg-white border border-emerald-700/20 px-4 py-3.5 flex items-center gap-2.5 text-xs text-emerald-900 font-light"
                >
                  <CheckCircle2 className="w-4 h-4 text-emerald-700 shrink-0" />
                  <span>
                    Thank you. You will be notified first when <strong>{displaySelection}</strong> launches.
                  </span>
                </motion.div>
              ) : (
                <form onSubmit={handleNotifySubmit} className="space-y-2">
                  <div className="flex flex-col sm:flex-row gap-2.5">
                    <input
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="Enter your email for first-access invite..."
                      className="flex-1 bg-white border border-black/[0.12] px-4 py-3 text-xs text-neutral-900 placeholder:text-neutral-400 focus:outline-none focus:border-neutral-900"
                    />
                    <button
                      type="submit"
                      disabled={submitting}
                      className="bg-[#111111] hover:bg-black disabled:opacity-60 text-white px-6 py-3 text-[10px] tracking-[0.25em] uppercase font-semibold transition-colors inline-flex items-center justify-center gap-2 shrink-0 cursor-pointer"
                    >
                      <Bell className="w-3.5 h-3.5 text-amber-300" />
                      <span>{submitting ? "SAVING..." : "NOTIFY ME"}</span>
                    </button>
                  </div>
                  {errorMsg && (
                    <p className="text-[11px] text-rose-700 font-light">{errorMsg}</p>
                  )}
                </form>
              )}
            </div>

            {/* Primary Concierge Actions */}
            <div className="flex flex-wrap items-center gap-3">
              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2.5 bg-[#111111] hover:bg-black text-white px-6 py-3.5 text-[10px] tracking-[0.22em] uppercase font-semibold transition-colors"
              >
                <MessageCircle className="w-3.5 h-3.5 text-amber-300" />
                <span>REQUEST CUSTOM PIECE</span>
              </a>

              {onReset && (
                <button
                  type="button"
                  onClick={onReset}
                  className="inline-flex items-center gap-2 border border-black/[0.15] bg-white hover:bg-[#F8F7F4] text-neutral-900 px-6 py-3.5 text-[10px] tracking-[0.22em] uppercase font-semibold transition-colors cursor-pointer"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>{resetLabel}</span>
                </button>
              )}

              <Link
                href="/contact"
                className="inline-flex items-center gap-2 text-[10px] tracking-[0.22em] uppercase font-semibold text-neutral-700 hover:text-black px-3 py-3 transition-colors"
              >
                <span>BOOK CONSULTATION</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>

          {/* Bottom Collection Quick-Links */}
          <div className="pt-8 mt-8 border-t border-black/[0.06] space-y-3">
            <p className="text-[9px] tracking-[0.28em] uppercase text-[#77736D]">
              EXPLORE OTHER COLLECTIONS
            </p>
            <div className="flex flex-wrap gap-2">
              {EXPLORE_LINKS.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="px-3.5 py-1.5 bg-[#F8F7F4] hover:bg-[#111111] hover:text-white border border-black/[0.06] text-[9px] tracking-[0.2em] uppercase text-neutral-700 transition-colors"
                >
                  {item.label}
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>
    </motion.section>
  );
}
