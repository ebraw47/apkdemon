"use client";

import { motion, useReducedMotion } from "framer-motion";

export default function AnimatedOrbs() {
  const prefersReducedMotion = useReducedMotion();

  if (prefersReducedMotion) {
    return null;
  }

  return (
    <motion.div
      className="absolute -right-32 top-1/4 h-80 w-80 rounded-full bg-accent/10 blur-3xl will-change-transform"
      animate={{ opacity: [0.2, 0.35, 0.2], scale: [1, 1.06, 1] }}
      transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
      style={{ transform: "translateZ(0)" }}
    />
  );
}
