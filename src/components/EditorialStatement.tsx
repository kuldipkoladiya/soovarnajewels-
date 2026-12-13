"use client";

import React from "react";
import { motion } from "framer-motion";

export default function EditorialStatement() {
  const lines = [
    "JEWELRY IS MORE THAN AN ACCESSORY.",
    "IT IS AN EXPRESSION OF IDENTITY,",
    "MEMORY AND TIMELESS BEAUTY.",
  ];

  return (
    <section className="bg-[#F8F7F4] py-12 md:py-16 flex items-center justify-center text-center px-6">
      <div className="max-w-4xl space-y-4">
        {lines.map((line, idx) => (
          <div key={idx} className="overflow-hidden">
            <motion.h2
              initial={{ y: 40, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              viewport={{ once: true, margin: "-120px" }}
              transition={{ duration: 1, ease: [0.22, 1, 0.36, 1], delay: idx * 0.12 }}
              className="font-serif text-lg md:text-3xl tracking-[0.1em] text-neutral-900 font-light leading-relaxed"
            >
              {line}
            </motion.h2>
          </div>
        ))}
      </div>
    </section>
  );
}
