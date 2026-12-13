"use client";

import React, { useState } from "react";
import { MessageSquare } from "lucide-react";

export default function WhatsAppWidget() {
  const [showTooltip, setShowTooltip] = useState(false);

  return (
    <div className="fixed bottom-6 right-6 z-40 flex items-center gap-3 font-sans">
      {showTooltip && (
        <div className="bg-neutral-900 text-white text-xs py-2 px-3 shadow-lg border border-neutral-800 transition-all duration-300">
          <p className="font-medium whitespace-nowrap">Chat with us</p>
        </div>
      )}
      <a
        href="https://wa.me/919638470305"
        target="_blank"
        rel="noopener noreferrer"
        onMouseEnter={() => setShowTooltip(true)}
        onMouseLeave={() => setShowTooltip(false)}
        className="w-14 h-14 bg-green-500 hover:bg-green-600 text-white rounded-full flex items-center justify-center shadow-xl hover:scale-105 transition-all duration-300 relative group"
        aria-label="Chat on WhatsApp"
      >
        <MessageSquare className="w-6 h-6 fill-current" />
        <span className="absolute -top-1 -right-1 flex h-3 w-3">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
          <span className="relative inline-flex rounded-full h-3 w-3 bg-green-500"></span>
        </span>
      </a>
    </div>
  );
}
