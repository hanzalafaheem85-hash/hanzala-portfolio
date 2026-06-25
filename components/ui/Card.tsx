"use client";

import React from "react";
import { motion } from "framer-motion";

interface CardProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  hoverable?: boolean;
}

export function Card({
  children,
  className = "",
  delay = 0,
  hoverable = true,
}: CardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay }}
      whileHover={hoverable ? { y: -10 } : {}}
      className={`
        backdrop-blur-xl bg-white/10 dark:bg-white/5
        border border-white/20 dark:border-white/10
        rounded-2xl p-6
        transition-all duration-300
        hover:bg-white/15 dark:hover:bg-white/10
        hover:border-white/30 dark:hover:border-white/20
        shadow-2xl
        ${className}
      `}
    >
      {children}
    </motion.div>
  );
}
