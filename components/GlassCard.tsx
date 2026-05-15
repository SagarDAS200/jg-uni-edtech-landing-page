"use client";

import { type ReactNode } from "react";
import { motion } from "framer-motion";

interface GlassCardProps {
  children: ReactNode;
  className?: string;
  hoverGlow?: boolean;
  gradientBorder?: boolean;
}

export default function GlassCard({
  children,
  className = "",
  hoverGlow = true,
  gradientBorder = false,
}: GlassCardProps) {
  return (
    <motion.div
      className={`glass rounded-2xl p-6 transition-all duration-300 ${
        hoverGlow ? "glow-hover" : ""
      } ${gradientBorder ? "gradient-border" : ""} ${className}`}
      whileHover={{ y: -4, scale: 1.01 }}
      transition={{ type: "spring", stiffness: 300, damping: 20 }}
    >
      {children}
    </motion.div>
  );
}
