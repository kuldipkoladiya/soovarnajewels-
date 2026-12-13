"use client";

import React, { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { Eye, EyeOff, ArrowRight, Lock, Mail, User as UserIcon, CheckCircle2, ShieldCheck } from "lucide-react";

import { authApi } from "@/services/api";

export default function LoginPage() {
  const [isLogin, setIsLogin] = useState(true);
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");
  const [authenticatedUser, setAuthenticatedUser] = useState<any>(null);
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    rememberMe: false,
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage("");
    setLoading(true);

    try {
      if (isLogin) {
        const res = await authApi.login({
          email: form.email.trim(),
          password: form.password.trim(),
        });

        if (res && res.success && res.user) {
          setAuthenticatedUser(res.user);
          setSuccess(true);
        } else {
          setErrorMessage(res?.message || "Invalid email or password. Please check your credentials.");
        }
      } else {
        const res = await authApi.register({
          name: form.name.trim(),
          email: form.email.trim(),
          password: form.password.trim(),
        });

        if (res && res.success && res.user) {
          setAuthenticatedUser(res.user);
          setSuccess(true);
        } else {
          setErrorMessage(res?.message || "Registration failed. Please check your details.");
        }
      }
    } catch (err: any) {
      console.error("Auth Error:", err);
      setErrorMessage(err.message || "Failed to communicate with authentication service.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#F8F7F4] flex items-center justify-center pt-28 md:pt-36 pb-24 px-4 sm:px-6 lg:px-8 font-sans selection:bg-[#111111] selection:text-white">
      <div className="max-w-5xl w-full bg-white border border-black/[0.08] shadow-2xl overflow-hidden grid grid-cols-1 lg:grid-cols-12 min-h-[660px]">
        
        {/* Left Side: Luxury Editorial Image & Brand Showcase (5 cols) */}
        <div className="lg:col-span-5 relative hidden lg:block bg-[#111111] overflow-hidden">
          <img
            src="/login.jpg"
            alt="Soovarna Jewels Private Client Vault"
            className="w-full h-full object-cover opacity-90 transition-transform duration-[2000ms] hover:scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/40 to-black/20" />
          
          <div className="absolute inset-0 p-10 flex flex-col justify-between text-white z-10">
            <div>
              <Link href="/" className="inline-block hover:opacity-80 transition-opacity">
                <img
                  src="/soovarna-logo-light.png"
                  alt="Soovarna Jewels"
                  className="h-10 w-auto object-contain"
                />
              </Link>
              <p className="text-[8px] tracking-[0.4em] uppercase text-white/70 mt-2">ATELIER PRIVÉ</p>
            </div>

            <div className="space-y-4">
              <div className="flex items-center gap-2 text-white/90">
                <ShieldCheck className="w-4 h-4 text-amber-300" />
                <span className="text-[10px] tracking-[0.2em] uppercase font-medium">Exclusive Client Access</span>
              </div>
              <h3 className="font-serif text-2xl font-light tracking-wide leading-snug">
                Step into a world of timeless craftsmanship & private jewelry vaults.
              </h3>
              <ul className="text-xs text-white/70 space-y-2 font-light pt-2">
                <li className="flex items-center gap-2">
                  <span className="w-1 h-1 rounded-full bg-amber-300"></span>
                  Track bespoke custom orders & CAD renders
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-1 h-1 rounded-full bg-amber-300"></span>
                  Save diamond ring configurations to your wishlist
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-1 h-1 rounded-full bg-amber-300"></span>
                  Dedicated 1-on-1 certified gemologist support
                </li>
              </ul>
            </div>

            <p className="text-[9px] tracking-[0.2em] text-white/50 uppercase">
              © SOOVARNA JEWELS • SURAT ATELIER
            </p>
          </div>
        </div>

        {/* Right Side: Login & Registration Form (7 cols) */}
        <div className="lg:col-span-7 p-8 sm:p-12 md:p-14 flex flex-col justify-center bg-white relative">
          
          {/* Breadcrumb / Top label */}
          <div className="mb-6 flex items-center justify-between">
            <span className="text-[9px] tracking-[0.3em] uppercase text-neutral-400 font-medium">
              CLIENT PORTAL
            </span>
            <Link href="/" className="text-[10px] tracking-[0.2em] uppercase text-neutral-600 hover:text-black transition-colors font-medium">
              ← RETURN TO ATELIER
            </Link>
          </div>

          {/* Form Header */}
          <div className="mb-8">
            <h1 className="font-serif text-3xl md:text-4xl font-light text-neutral-900 tracking-wide uppercase">
              {isLogin ? "Welcome Back" : "Create Account"}
            </h1>
            <p className="text-xs text-[#77736D] mt-2 font-light leading-relaxed">
              {isLogin
                ? "Enter your credentials to access your private wishlist and orders."
                : "Register for tailored concierge support and private preview access."}
            </p>
          </div>

          {/* Tabs */}
          <div className="flex border-b border-black/[0.08] mb-8">
            <button
              onClick={() => { setIsLogin(true); setSuccess(false); }}
              className={`pb-3 text-xs tracking-[0.2em] uppercase font-medium transition-all relative ${
                isLogin ? "text-neutral-900 font-semibold" : "text-neutral-400 hover:text-neutral-700"
              }`}
            >
              SIGN IN
              {isLogin && (
                <motion.div
                  layoutId="activeTab"
                  className="absolute bottom-0 left-0 right-0 h-[1.5px] bg-neutral-900"
                />
              )}
            </button>
            <button
              onClick={() => { setIsLogin(false); setSuccess(false); }}
              className={`ml-8 pb-3 text-xs tracking-[0.2em] uppercase font-medium transition-all relative ${
                !isLogin ? "text-neutral-900 font-semibold" : "text-neutral-400 hover:text-neutral-700"
              }`}
            >
              REGISTER
              {!isLogin && (
                <motion.div
                  layoutId="activeTab"
                  className="absolute bottom-0 left-0 right-0 h-[1.5px] bg-neutral-900"
                />
              )}
            </button>
          </div>

          {errorMessage && (
            <div className="mb-6 p-4 bg-red-50 border border-red-200 text-red-800 text-xs flex items-center justify-between">
              <span>{errorMessage}</span>
              <button
                type="button"
                onClick={() => setErrorMessage("")}
                className="text-red-600 hover:text-red-900 font-bold ml-2 cursor-pointer"
              >
                ✕
              </button>
            </div>
          )}

          {success ? (
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="bg-neutral-50 border border-neutral-200 p-8 text-center space-y-4 my-4"
            >
              <CheckCircle2 className="w-12 h-12 text-neutral-900 mx-auto" />
              <h3 className="font-serif text-xl text-neutral-900 uppercase">
                {isLogin ? "Authentication Successful" : "Account Created"}
              </h3>
              <p className="text-xs text-neutral-500 font-light max-w-sm mx-auto leading-relaxed">
                {authenticatedUser?.name ? `Welcome, ${authenticatedUser.name}. ` : ""}
                {isLogin
                  ? "Your session is verified. Accessing your luxury preferences..."
                  : "Your account is verified. Enjoy your bespoke shopping journey."}
              </p>
              <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-3">
                <Link
                  href="/"
                  className="w-full sm:w-auto bg-neutral-900 text-white px-8 py-3 text-[11px] tracking-[0.2em] uppercase font-medium hover:bg-neutral-800 transition-colors text-center"
                >
                  CONTINUE TO BOUTIQUE
                </Link>
                {authenticatedUser?.role === "admin" && (
                  <Link
                    href="/admin"
                    className="w-full sm:w-auto bg-gradient-to-r from-amber-500 to-amber-600 text-[#0F1115] px-8 py-3 text-[11px] tracking-[0.2em] uppercase font-bold hover:from-amber-400 hover:to-amber-500 transition-all text-center shadow-xs"
                  >
                    ENTER ADMIN CONSOLE
                  </Link>
                )}
              </div>
            </motion.div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-5">
              
              {/* Full Name for Registration */}
              <AnimatePresence>
                {!isLogin && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: "auto" }}
                    exit={{ opacity: 0, height: 0 }}
                    className="overflow-hidden"
                  >
                    <label className="block text-[10px] tracking-[0.2em] uppercase text-neutral-500 font-medium mb-1.5">
                      Full Name
                    </label>
                    <div className="relative">
                      <input
                        type="text"
                        required
                        placeholder="e.g. Eleanor Vance"
                        value={form.name}
                        onChange={(e) => setForm({ ...form, name: e.target.value })}
                        className="w-full bg-[#F8F7F4]/50 border border-neutral-200 py-3 pl-10 pr-4 text-xs font-light text-neutral-900 placeholder:text-neutral-400 focus:outline-none focus:border-neutral-900 transition-colors"
                      />
                      <UserIcon className="w-4 h-4 text-neutral-400 absolute left-3.5 top-3.5" />
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>

              {/* Email Address */}
              <div>
                <label className="block text-[10px] tracking-[0.2em] uppercase text-neutral-500 font-medium mb-1.5">
                  Email Address
                </label>
                <div className="relative">
                  <input
                    type="email"
                    required
                    placeholder="client@soovarna.com"
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    className="w-full bg-[#F8F7F4]/50 border border-neutral-200 py-3 pl-10 pr-4 text-xs font-light text-neutral-900 placeholder:text-neutral-400 focus:outline-none focus:border-neutral-900 transition-colors"
                  />
                  <Mail className="w-4 h-4 text-neutral-400 absolute left-3.5 top-3.5" />
                </div>
              </div>

              {/* Password */}
              <div>
                <div className="flex items-center justify-between mb-1.5">
                  <label className="block text-[10px] tracking-[0.2em] uppercase text-neutral-500 font-medium">
                    Password
                  </label>
                  {isLogin && (
                    <a
                      href="#"
                      onClick={(e) => { e.preventDefault(); alert("A reset link has been dispatched to your email."); }}
                      className="text-[10px] tracking-[0.1em] text-neutral-400 hover:text-neutral-800 transition-colors"
                    >
                      Forgot password?
                    </a>
                  )}
                </div>
                <div className="relative">
                  <input
                    type={showPassword ? "text" : "password"}
                    required
                    placeholder="••••••••••••"
                    value={form.password}
                    onChange={(e) => setForm({ ...form, password: e.target.value })}
                    className="w-full bg-[#F8F7F4]/50 border border-neutral-200 py-3 pl-10 pr-10 text-xs font-light text-neutral-900 placeholder:text-neutral-400 focus:outline-none focus:border-neutral-900 transition-colors"
                  />
                  <Lock className="w-4 h-4 text-neutral-400 absolute left-3.5 top-3.5" />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3.5 top-3.5 text-neutral-400 hover:text-neutral-700 transition-colors"
                  >
                    {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
              </div>

              {/* Remember Me Checkbox */}
              <div className="flex items-center justify-between pt-1">
                <label className="flex items-center gap-2 cursor-pointer select-none">
                  <input
                    type="checkbox"
                    checked={form.rememberMe}
                    onChange={(e) => setForm({ ...form, rememberMe: e.target.checked })}
                    className="rounded-none border-neutral-300 text-neutral-900 focus:ring-0 w-3.5 h-3.5"
                  />
                  <span className="text-xs text-neutral-500 font-light">Keep me signed in</span>
                </label>
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                disabled={loading}
                className="w-full bg-neutral-950 text-white py-3.5 text-xs tracking-[0.25em] uppercase font-semibold hover:bg-neutral-800 transition-all flex items-center justify-center gap-2 mt-4 active:scale-[0.99] disabled:opacity-75 shadow-xs"
              >
                {loading ? (
                  <span>AUTHENTICATING...</span>
                ) : (
                  <>
                    <span>{isLogin ? "SIGN IN" : "CREATE CLIENT ACCOUNT"}</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </>
                )}
              </button>

              {/* Social Login Options */}
              <div className="pt-6">
                <div className="relative flex py-2 items-center">
                  <div className="grow border-t border-black/[0.08]"></div>
                  <span className="shrink mx-4 text-[9px] tracking-[0.2em] uppercase text-neutral-400">
                    Or Continue With
                  </span>
                  <div className="grow border-t border-black/[0.08]"></div>
                </div>

                <div className="grid grid-cols-2 gap-3 mt-4">
                  <button
                    type="button"
                    onClick={() => setErrorMessage("Google sign-in is not configured. Please sign in with your email and password.")}
                    className="flex items-center justify-center gap-2 py-2.5 px-4 border border-neutral-200 text-xs text-neutral-700 font-light hover:bg-neutral-50 transition-colors"
                  >
                    <svg className="w-3.5 h-3.5" viewBox="0 0 24 24">
                      <path
                        fill="currentColor"
                        d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                      />
                      <path
                        fill="currentColor"
                        d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                      />
                      <path
                        fill="currentColor"
                        d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z"
                      />
                      <path
                        fill="currentColor"
                        d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z"
                      />
                    </svg>
                    Google
                  </button>

                  <button
                    type="button"
                    onClick={() => setErrorMessage("Apple sign-in is not configured. Please sign in with your email and password.")}
                    className="flex items-center justify-center gap-2 py-2.5 px-4 border border-neutral-200 text-xs text-neutral-700 font-light hover:bg-neutral-50 transition-colors"
                  >
                    <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M15.97 6.88c.62-.76 1.04-1.82.93-2.88-.9.04-2 .6-2.65 1.36-.57.65-1.08 1.73-.94 2.76 1.01.08 2.04-.49 2.66-1.24z" />
                    </svg>
                    Apple ID
                  </button>
                </div>
              </div>

            </form>
          )}

        </div>

      </div>
    </div>
  );
}
