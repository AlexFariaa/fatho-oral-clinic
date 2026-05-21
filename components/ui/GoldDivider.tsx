'use client';

import type { HTMLAttributes } from "react";
import { motion } from "framer-motion";

type GoldDividerProps = HTMLAttributes<HTMLDivElement> & {
  variant?: "full" | "centered";
  animated?: boolean;
  width?: number | string;
};

export default function GoldDivider({
  variant = "full",
  animated = true,
  width,
  className = ""
}: GoldDividerProps) {
  const isCentered = variant === "centered";
  const targetWidth = width ?? (isCentered ? 80 : "100%");

  return (
    <motion.div
      initial={animated ? { width: 0, opacity: 0 } : { width: targetWidth, opacity: 1 }}
      whileInView={animated ? { width: targetWidth, opacity: 1 } : undefined}
      viewport={{ once: true, amount: 0.6 }}
      transition={{ duration: 0.8, ease: "easeOut" }}
      className={`h-px bg-gold ${isCentered ? "mx-auto" : "w-full"} ${className}`}
    />
  );
}
