"use client";

import React, { useEffect, useState } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";

export default function CustomCursor() {
  const [isVisible, setIsVisible] = useState(false);
  const [cursorText, setCursorText] = useState("");
  const cursorX = useMotionValue(-100);
  const cursorY = useMotionValue(-100);

  const springConfig = { damping: 40, stiffness: 400, mass: 0.4 };
  const cursorXSpring = useSpring(cursorX, springConfig);
  const cursorYSpring = useSpring(cursorY, springConfig);

  useEffect(() => {
    // Disable on touch devices
    if (window.matchMedia("(pointer: coarse)").matches) {
      return;
    }

    const moveCursor = (e: MouseEvent) => {
      cursorX.set(e.clientX - 6);
      cursorY.set(e.clientY - 6);
      setIsVisible(true);
    };

    const handleMouseOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      const hoverable = target.closest("[data-cursor]");
      if (hoverable) {
        const text = hoverable.getAttribute("data-cursor") || "VIEW";
        setCursorText(text);
      } else {
        setCursorText("");
      }
    };

    const handleMouseLeave = () => {
      setIsVisible(false);
    };

    window.addEventListener("mousemove", moveCursor);
    window.addEventListener("mouseover", handleMouseOver);
    document.addEventListener("mouseleave", handleMouseLeave);

    return () => {
      window.removeEventListener("mousemove", moveCursor);
      window.removeEventListener("mouseover", handleMouseOver);
      document.removeEventListener("mouseleave", handleMouseLeave);
    };
  }, [cursorX, cursorY]);

  if (!isVisible) return null;

  const isExpanded = cursorText.length > 0;

  return (
    <motion.div
      className="fixed top-0 left-0 w-3 h-3 bg-neutral-900 rounded-full pointer-events-none z-[9999] mix-blend-difference flex items-center justify-center text-[8px] tracking-widest text-white font-medium"
      style={{
        x: cursorXSpring,
        y: cursorYSpring,
        width: isExpanded ? 54 : 12,
        height: isExpanded ? 54 : 12,
        marginLeft: isExpanded ? -21 : 0,
        marginTop: isExpanded ? -21 : 0,
      }}
      transition={{ type: "spring", stiffness: 350, damping: 35 }}
    >
      {isExpanded && (
        <motion.span
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="uppercase select-none text-white pointer-events-none"
        >
          {cursorText}
        </motion.span>
      )}
    </motion.div>
  );
}
