"use client";

import React from "react";
import { motion } from "framer-motion";

export function FloatingElements() {
  const elements = Array.from({ length: 6 });

  return (
    <div className="fixed inset-0 overflow-hidden pointer-events-none">
      {elements.map((_, i) => (
        <motion.div
          key={i}
          className="absolute w-2 h-2 bg-gradient-to-r from-cyan-500 to-blue-500 rounded-full opacity-60"
          animate={{
            x: Math.random() * 400 - 200,
            y: Math.random() * 400 - 200,
            scale: [1, 1.5, 1],
            opacity: [0.3, 0.6, 0.3],
          }}
          transition={{
            duration: Math.random() * 10 + 20,
            repeat: Infinity,
            ease: "linear",
          }}
          style={{
            left: `${Math.random() * 100}%`,
            top: `${Math.random() * 100}%`,
          }}
        />
      ))}
    </div>
  );
}

export function AuroraGradient() {
  return (
    <div className="fixed inset-0 -z-50 overflow-hidden pointer-events-none">
      <div className="absolute inset-0">
        {/* Aurora-like gradients */}
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-gradient-to-br from-cyan-500/30 via-transparent to-transparent rounded-full blur-3xl" />
        <div className="absolute top-1/3 right-1/4 w-96 h-96 bg-gradient-to-br from-purple-500/30 via-transparent to-transparent rounded-full blur-3xl" />
        <div className="absolute bottom-0 left-1/2 w-96 h-96 bg-gradient-to-br from-blue-500/30 via-transparent to-transparent rounded-full blur-3xl" />
        <div className="absolute top-1/2 right-0 w-96 h-96 bg-gradient-to-br from-indigo-500/30 via-transparent to-transparent rounded-full blur-3xl" />
      </div>
    </div>
  );
}

export function GlassMorphicCard({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return (
    <div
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
    </div>
  );
}
