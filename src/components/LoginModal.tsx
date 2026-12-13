"use client";

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Eye, EyeOff, ArrowRight, Lock, Mail, User as UserIcon, CheckCircle2, ShieldCheck } from "lucide-react";
import { useCart } from "@/context/CartContext";

import { authApi } from "@/services/api";

export default function LoginModal() {
  const { isLoginOpen, setIsLoginOpen } = useCart();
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

  // Close modal on Escape key
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setIsLoginOpen(false);
    };
    if (isLoginOpen) {
      window.addEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "hidden";
    }
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "unset";
    };
  }, [isLoginOpen, setIsLoginOpen]);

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
          setErrorMessage(res?.message || "Invalid credentials. Please verify your email and password.");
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
      console.error("LoginModal Auth Error:", err);
      setErrorMessage(err.message || "Unable to reach authentication service.");
    } finally {
      setLoading(false);
    }
  };

  const handleClose = () => {
    setIsLoginOpen(false);
    setTimeout(() => {
      setSuccess(false);
      setErrorMessage("");
    }, 300);
  };

  return (
    <AnimatePresence>
      {isLoginOpen && (
        <div className="fixed inset-0 z-[99999] flex items-center justify-center p-4 sm:p-6 overflow-y-auto">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            onClick={handleClose}
            className="fixed inset-0 bg-black/70 backdrop-blur-xs"
          />

          {/* Modal Content Box */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            className="relative w-full max-w-4xl bg-white border border-black/10 shadow-2xl overflow-hidden grid grid-cols-1 md:grid-cols-12 z-10 my-auto"
          >
            {/* Close Button */}
            <button
              onClick={handleClose}
              aria-label="Close modal"
              className="absolute top-4 right-4 z-30 p-2 text-neutral-400 hover:text-neutral-900 bg-white/80 md:bg-transparent rounded-full md:rounded-none transition-colors"
            >
              <X className="w-5 h-5 stroke-[1.5]" />
            </button>

            {/* Left Side: Luxury Editorial Image using /login.jpg (5 cols) */}
            <div className="md:col-span-5 relative hidden md:block bg-neutral-950 overflow-hidden min-h-[540px]">
              <img
                src="/login.jpg"
                alt="Soovarna Jewels Client Experience"
                className="w-full h-full object-cover transition-transform duration-[2000ms] hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/30 to-black/20" />

              <div className="absolute inset-0 p-8 flex flex-col justify-between text-white z-10">
                <div>
                  <img
                    src="/soovarna-logo-light.png"
                    alt="Soovarna Jewels"
                    className="h-9 w-auto object-contain"
                  />
                  <p className="text-[8px] tracking-[0.4em] uppercase text-white/70 mt-2">
                    ATELIER PRIVÉ
                  </p>
                </div>

                <div className="space-y-3">
                  <div className="flex items-center gap-1.5 text-amber-300">
                    <ShieldCheck className="w-3.5 h-3.5" />
                    <span className="text-[9px] tracking-[0.2em] uppercase font-medium">
                      Private Vault
                    </span>
                  </div>
                  <h4 className="font-serif text-xl font-light tracking-wide leading-snug">
                    Exclusive jewelry concierge & bespoke order tracking.
                  </h4>
                  <ul className="text-[11px] text-white/75 space-y-1.5 font-light pt-1">
                    <li className="flex items-center gap-2">
                      <span className="w-1 h-1 rounded-full bg-amber-300"></span>
                      Real-time CAD render previews
                    </li>
                    <li className="flex items-center gap-2">
                      <span className="w-1 h-1 rounded-full bg-amber-300"></span>
                      Direct access to certified master jewelers
                    </li>
                  </ul>
                </div>

                <p className="text-[8px] tracking-[0.2em] text-white/40 uppercase">
                  © SOOVARNA JEWELS
                </p>
              </div>
            </div>

            {/* Right Side: Login & Registration Form (7 cols) */}
            <div className="md:col-span-7 p-6 sm:p-10 flex flex-col justify-center bg-white relative">
              
              {/* Form Header */}
              <div className="mb-6">
                <span className="text-[9px] tracking-[0.3em] uppercase text-[#77736D] font-medium block mb-1">
                  CLIENT PORTAL
                </span>
                <h2 className="font-serif text-2xl sm:text-3xl font-light text-neutral-900 tracking-wide uppercase">
                  {isLogin ? "Welcome Back" : "Create Account"}
                </h2>
              </div>

              {/* Tabs */}
              <div className="flex border-b border-black/[0.08] mb-6">
                <button
                  type="button"
                  onClick={() => { setIsLogin(true); setSuccess(false); }}
                  className={`pb-2.5 text-[11px] tracking-[0.2em] uppercase font-medium transition-all relative ${
                    isLogin ? "text-neutral-900 font-semibold" : "text-neutral-400 hover:text-neutral-700"
                  }`}
                >
                  SIGN IN
                  {isLogin && (
                    <motion.div
                      layoutId="modalActiveTab"
                      className="absolute bottom-0 left-0 right-0 h-[1.5px] bg-neutral-900"
                    />
                  )}
                </button>
                <button
                  type="button"
                  onClick={() => { setIsLogin(false); setSuccess(false); }}
                  className={`ml-8 pb-2.5 text-[11px] tracking-[0.2em] uppercase font-medium transition-all relative ${
                    !isLogin ? "text-neutral-900 font-semibold" : "text-neutral-400 hover:text-neutral-700"
                  }`}
                >
                  REGISTER
                  {!isLogin && (
                    <motion.div
                      layoutId="modalActiveTab"
                      className="absolute bottom-0 left-0 right-0 h-[1.5px] bg-neutral-900"
                    />
                  )}
                </button>
              </div>

              {errorMessage && (
                <div className="mb-4 p-3 bg-red-50 border border-red-200 text-red-800 text-[11px] flex items-center justify-between">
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
                  className="bg-[#F8F7F4] border border-neutral-200 p-6 text-center space-y-3 my-2"
                >
                  <CheckCircle2 className="w-10 h-10 text-neutral-900 mx-auto" />
                  <h3 className="font-serif text-lg text-neutral-900 uppercase">
                    {isLogin ? "Authentication Successful" : "Account Created"}
                  </h3>
                  <p className="text-xs text-neutral-500 font-light max-w-xs mx-auto leading-relaxed">
                    {authenticatedUser?.name ? `Welcome back, ${authenticatedUser.name}. ` : ""}
                    {isLogin
                      ? "Your session is verified. Accessing your luxury vault..."
                      : "Your private account is active. Enjoy your curated experience."}
                  </p>
                  <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-2">
                    <button
                      onClick={handleClose}
                      className="w-full sm:w-auto bg-neutral-900 text-white px-6 py-2.5 text-[10px] tracking-[0.2em] uppercase font-medium hover:bg-neutral-800 transition-colors cursor-pointer"
                    >
                      CONTINUE SHOPPING
                    </button>
                    {authenticatedUser?.role === "admin" && (
                      <a
                        href="/admin"
                        className="w-full sm:w-auto bg-gradient-to-r from-amber-500 to-amber-600 text-[#0F1115] px-6 py-2.5 text-[10px] tracking-[0.2em] uppercase font-bold hover:from-amber-400 hover:to-amber-500 transition-all text-center shadow-xs"
                      >
                        ADMIN CONSOLE
                      </a>
                    )}
                  </div>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  {/* Full Name for Registration */}
                  <AnimatePresence>
                    {!isLogin && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: "auto" }}
                        exit={{ opacity: 0, height: 0 }}
                        className="overflow-hidden"
                      >
                        <label className="block text-[9px] tracking-[0.2em] uppercase text-neutral-500 font-medium mb-1">
                          Full Name
                        </label>
                        <div className="relative">
                          <input
                            type="text"
                            required
                            placeholder="Eleanor Vance"
                            value={form.name}
                            onChange={(e) => setForm({ ...form, name: e.target.value })}
                            className="w-full bg-[#F8F7F4]/50 border border-neutral-200 py-2.5 pl-9 pr-3 text-xs font-light text-neutral-900 placeholder:text-neutral-400 focus:outline-none focus:border-neutral-900 transition-colors"
                          />
                          <UserIcon className="w-3.5 h-3.5 text-neutral-400 absolute left-3 top-3" />
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>

                  {/* Email */}
                  <div>
                    <label className="block text-[9px] tracking-[0.2em] uppercase text-neutral-500 font-medium mb-1">
                      Email Address
                    </label>
                    <div className="relative">
                      <input
                        type="email"
                        required
                        placeholder="client@soovarna.com"
                        value={form.email}
                        onChange={(e) => setForm({ ...form, email: e.target.value })}
                        className="w-full bg-[#F8F7F4]/50 border border-neutral-200 py-2.5 pl-9 pr-3 text-xs font-light text-neutral-900 placeholder:text-neutral-400 focus:outline-none focus:border-neutral-900 transition-colors"
                      />
                      <Mail className="w-3.5 h-3.5 text-neutral-400 absolute left-3 top-3" />
                    </div>
                  </div>

                  {/* Password */}
                  <div>
                    <div className="flex items-center justify-between mb-1">
                      <label className="block text-[9px] tracking-[0.2em] uppercase text-neutral-500 font-medium">
                        Password
                      </label>
                      {isLogin && (
                        <a
                          href="#"
                          onClick={(e) => {
                            e.preventDefault();
                            alert("Password reset instructions dispatched to your email.");
                          }}
                          className="text-[9px] tracking-[0.1em] text-neutral-400 hover:text-neutral-800 transition-colors"
                        >
                          Forgot?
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
                        className="w-full bg-[#F8F7F4]/50 border border-neutral-200 py-2.5 pl-9 pr-9 text-xs font-light text-neutral-900 placeholder:text-neutral-400 focus:outline-none focus:border-neutral-900 transition-colors"
                      />
                      <Lock className="w-3.5 h-3.5 text-neutral-400 absolute left-3 top-3" />
                      <button
                        type="button"
                        onClick={() => setShowPassword(!showPassword)}
                        className="absolute right-3 top-3 text-neutral-400 hover:text-neutral-700 transition-colors"
                      >
                        {showPassword ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
                      </button>
                    </div>
                  </div>

                  {/* Remember Me */}
                  <div className="flex items-center justify-between pt-0.5">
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

                  {/* Submit */}
                  <button
                    type="submit"
                    disabled={loading}
                    className="w-full bg-neutral-950 text-white py-3 text-xs tracking-[0.2em] uppercase font-semibold hover:bg-neutral-800 transition-all flex items-center justify-center gap-2 mt-2 active:scale-[0.99] disabled:opacity-75"
                  >
                    {loading ? (
                      <span>AUTHENTICATING...</span>
                    ) : (
                      <>
                        <span>{isLogin ? "SIGN IN" : "REGISTER"}</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </>
                    )}
                  </button>

                  {/* Social Login */}
                  <div className="pt-4">
                    <div className="relative flex py-1 items-center">
                      <div className="grow border-t border-black/[0.08]"></div>
                      <span className="shrink mx-3 text-[8px] tracking-[0.2em] uppercase text-neutral-400">
                        Or Continue With
                      </span>
                      <div className="grow border-t border-black/[0.08]"></div>
                    </div>

                    <div className="grid grid-cols-2 gap-2.5 mt-3">
                      <button
                        type="button"
                        onClick={() => {
                          setErrorMessage("Google sign-in is not configured. Please sign in with your email and password.");
                        }}
                        className="flex items-center justify-center gap-2 py-2 px-3 border border-neutral-200 text-xs text-neutral-700 font-light hover:bg-neutral-50 transition-colors"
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
                        onClick={() => {
                          setErrorMessage("Apple sign-in is not configured. Please sign in with your email and password.");
                        }}
                        className="flex items-center justify-center gap-2 py-2 px-3 border border-neutral-200 text-xs text-neutral-700 font-light hover:bg-neutral-50 transition-colors"
                      >
                        <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="currentColor">
                          <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M15.97 6.88c.62-.76 1.04-1.82.93-2.88-.9.04-2 .6-2.65 1.36-.57.65-1.08 1.73-.94 2.76 1.01.08 2.04-.49 2.66-1.24z" />
                        </svg>
                        Apple
                      </button>
                    </div>
                  </div>

                </form>
              )}
            </div>

          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
