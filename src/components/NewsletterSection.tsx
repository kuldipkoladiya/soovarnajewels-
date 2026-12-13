"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

export default function NewsletterSection() {
  const [email, setEmail] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert(`Thank you for subscribing: ${email}`);
    setEmail("");
  };

  return (
    <section className="bg-[#151515] text-white py-14 md:py-20 px-6 relative overflow-hidden">
      {/* Background elements */}
      <div className="absolute inset-0 opacity-[0.03] pointer-events-none">
        <img
          src="https://images.unsplash.com/photo-1605100804763-247f67b3557e?w=1600&auto=format&fit=crop&q=80"
          alt="Campaign background"
          className="w-full h-full object-cover filter grayscale"
        />
      </div>

      <div className="max-w-3xl mx-auto text-center space-y-8 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
          className="space-y-4"
        >
          <h3 className="font-serif text-2xl md:text-4xl tracking-[0.1em] font-light">
            SUBSCRIBE TO OUR NEWSLETTER
          </h3>
          <p className="text-[11px] md:text-xs tracking-wider text-neutral-400 max-w-md mx-auto leading-relaxed font-light">
            Receive private access to new collections, editorial stories and exclusive releases.
          </p>
        </motion.div>

        {/* Minimal Underlined Input Form */}
        <motion.form
          onSubmit={handleSubmit}
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1, ease: [0.22, 1, 0.36, 1], delay: 0.2 }}
          className="max-w-md mx-auto flex items-center border-b border-white/20 py-2 focus-within:border-white transition-colors duration-300"
        >
          <input
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="YOUR E-MAIL ADDRESS"
            className="appearance-none bg-transparent border-none w-full text-white placeholder-neutral-500 mr-3 py-1 px-2 leading-tight focus:outline-none text-[10px] tracking-[0.2em]"
            aria-label="Email address"
          />
          <button
            type="submit"
            className="flex-shrink-0 text-white hover:text-neutral-400 transition-colors duration-300 p-2"
            aria-label="Submit newsletter form"
          >
            <ArrowRight className="w-4 h-4" />
          </button>
        </motion.form>
      </div>
    </section>
  );
}
