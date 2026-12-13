"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  Lock,
  Mail,
  ShieldCheck,
  Eye,
  EyeOff,
  ArrowRight,
  AlertCircle,
  CheckCircle2,
  Sparkles,
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { authApi } from "@/services/api";

export default function AdminLoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("admin@soovarnajewels.com");
  const [password, setPassword] = useState("SoovarnaAdmin2026!");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");
  const [successMessage, setSuccessMessage] = useState("");

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage("");
    setSuccessMessage("");
    setLoading(true);

    try {
      const res = await authApi.login({
        email: email.trim(),
        password: password.trim(),
      });

      if (res && res.success && res.user) {
        if (res.user.role !== "admin") {
          setErrorMessage("Administrator access is required to sign in.");
          return;
        }
        setSuccessMessage("Signed in. Opening your workspace...");
        setTimeout(() => {
          router.push("/admin");
        }, 500);
      } else {
        setErrorMessage(
          res?.message || "Incorrect email or password. Please check your credentials."
        );
      }
    } catch (err: any) {
      setErrorMessage(
        err.message || "Unable to connect to the authentication service."
      );
    } finally {
      setLoading(false);
    }
  };

  const handleQuickFill = () => {
    setEmail("admin@soovarnajewels.com");
    setPassword("SoovarnaAdmin2026!");
    setErrorMessage("");
  };

  return (
    <div className="min-h-screen bg-[#141311] flex items-center justify-center p-4 sm:p-6 font-sans relative overflow-hidden">
      {/* Subtle warm radial glow */}
      <div className="pointer-events-none absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[560px] h-[560px] bg-amber-400/10 rounded-full blur-[140px]" />

      <motion.div
        initial={{ opacity: 0, y: 16, scale: 0.98 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
        className="relative w-full max-w-md bg-white rounded-2xl border border-stone-200 p-8 sm:p-10 shadow-2xl space-y-7 z-10"
      >
        {/* Header */}
        <div className="text-center space-y-3">
          <img
            src="/soovarna-logo.png"
            alt="Soovarna Jewels"
            className="h-11 w-auto object-contain mx-auto"
          />
          <div>
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-50 border border-amber-200/80 text-[11px] font-medium text-amber-900">
              <Sparkles className="w-3 h-3 text-amber-600" />
              Admin Workspace
            </span>
          </div>
          <p className="text-sm text-stone-500 leading-relaxed">
            Sign in to manage products, orders, inquiries, and storefront visuals.
          </p>
        </div>

        {/* Feedback */}
        <AnimatePresence>
          {errorMessage && (
            <motion.div
              initial={{ opacity: 0, y: -6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              className="bg-rose-50 border border-rose-200 text-rose-800 px-4 py-3 text-xs rounded-xl flex items-start gap-2.5"
            >
              <AlertCircle className="w-4 h-4 text-rose-500 shrink-0 mt-0.5" />
              <span>{errorMessage}</span>
            </motion.div>
          )}

          {successMessage && (
            <motion.div
              initial={{ opacity: 0, y: -6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              className="bg-emerald-50 border border-emerald-200 text-emerald-800 px-4 py-3 text-xs rounded-xl flex items-center gap-2.5"
            >
              <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
              <span>{successMessage}</span>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Quick Fill Helper */}
        <div className="bg-stone-50 border border-stone-200/80 p-3.5 rounded-xl flex items-center justify-between text-xs">
          <div className="space-y-0.5">
            <span className="font-medium text-stone-800 block">Default Admin Account</span>
            <span className="text-stone-500 text-[11px]">admin@soovarnajewels.com</span>
          </div>
          <button
            type="button"
            onClick={handleQuickFill}
            className="px-3 py-1.5 bg-white hover:bg-stone-100 text-stone-800 border border-stone-200 rounded-lg text-xs font-medium transition-colors cursor-pointer"
          >
            Fill
          </button>
        </div>

        {/* Form */}
        <form onSubmit={handleLogin} className="space-y-4">
          <div>
            <label className="block text-xs font-medium text-stone-700 mb-1.5">
              Email Address
            </label>
            <div className="relative">
              <input
                required
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="admin@soovarnajewels.com"
                className="w-full bg-stone-50 border border-stone-200 rounded-xl py-3 pl-10 pr-4 text-sm text-stone-900 placeholder:text-stone-400 focus:bg-white focus:outline-none focus:border-stone-900 transition-colors"
              />
              <Mail className="w-4 h-4 text-stone-400 absolute left-3.5 top-3.5" />
            </div>
          </div>

          <div>
            <label className="block text-xs font-medium text-stone-700 mb-1.5">
              Password
            </label>
            <div className="relative">
              <input
                required
                type={showPassword ? "text" : "password"}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full bg-stone-50 border border-stone-200 rounded-xl py-3 pl-10 pr-10 text-sm text-stone-900 placeholder:text-stone-400 focus:bg-white focus:outline-none focus:border-stone-900 transition-colors"
              />
              <Lock className="w-4 h-4 text-stone-400 absolute left-3.5 top-3.5" />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3.5 top-3.5 text-stone-400 hover:text-stone-700 transition-colors cursor-pointer"
                aria-label={showPassword ? "Hide password" : "Show password"}
              >
                {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              </button>
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-[#141311] hover:bg-black text-white py-3.5 rounded-xl text-sm font-medium transition-all flex items-center justify-center gap-2 disabled:opacity-70 shadow-sm mt-2 cursor-pointer"
          >
            {loading ? (
              <span>Signing in...</span>
            ) : (
              <>
                <span>Sign In to Admin</span>
                <ArrowRight className="w-4 h-4" />
              </>
            )}
          </button>
        </form>

        {/* Footer */}
        <div className="pt-4 border-t border-stone-100 flex items-center justify-between text-xs text-stone-500">
          <span className="inline-flex items-center gap-1.5">
            <ShieldCheck className="w-4 h-4 text-emerald-600" />
            Protected Admin Access
          </span>
          <Link href="/" className="text-stone-700 hover:text-black font-medium underline">
            Back to Store
          </Link>
        </div>
      </motion.div>
    </div>
  );
}
