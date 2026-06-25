"use client";

import React from "react";
import { motion } from "framer-motion";
import { Button } from "../ui/Button";
import { FloatingElements, AuroraGradient } from "../animations/Background";
import { MagneticButton } from "../animations/MagneticButton";
import { siteConfig } from "@/data/siteConfig";

export function HeroSection() {
  const scrollToSection = (sectionId: string) => {
    document.getElementById(sectionId)?.scrollIntoView({ behavior: "smooth" });
  };

  const socialLinks = [
    {
      name: "GitHub",
      icon: "𝔊",
      href: siteConfig.social.github,
    },
    {
      name: "LinkedIn",
      icon: "in",
      href: siteConfig.social.linkedin,
    },
    {
      name: "Twitter",
      icon: "𝕏",
      href: siteConfig.social.twitter,
    },
  ];

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center overflow-hidden pt-16"
    >
      <AuroraGradient />
      <FloatingElements />

      <div className="max-w-7xl mx-auto px-4 md:px-8 relative z-10">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            {/* Badge */}
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="inline-block mb-6"
            >
              <div className="px-4 py-2 rounded-full bg-gradient-to-r from-cyan-500/20 to-blue-600/20 border border-cyan-500/30 backdrop-blur-sm">
                <span className="text-sm font-medium text-cyan-300">
                  ✨ Welcome to My Portfolio
                </span>
              </div>
            </motion.div>

            {/* Main Heading */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.3 }}
            >
              <h1 className="text-5xl md:text-7xl font-bold leading-tight mb-6">
                <span className="bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-600 bg-clip-text text-transparent">
                  Hi, I'm Hanzala
                </span>
              </h1>

              <h2 className="text-2xl md:text-3xl text-white/80 mb-6">
                Aspiring Software Engineer
              </h2>

              <p className="text-lg text-white/60 max-w-xl mb-8 leading-relaxed">
                Building beautiful, interactive web experiences with modern technologies.
                Currently pursuing BS Software Engineering at The Islamia University of
                Bahawalpur. Passionate about creating elegant solutions to complex problems.
              </p>
            </motion.div>

            {/* CTA Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.5 }}
              className="flex flex-wrap gap-4 mb-12"
            >
              <MagneticButton>
                <Button
                  variant="primary"
                  size="lg"
                  onClick={() => scrollToSection("contact")}
                >
                  Contact Me
                </Button>
              </MagneticButton>

              <MagneticButton>
                <Button
                  variant="secondary"
                  size="lg"
                  onClick={() => scrollToSection("education")}
                >
                  Learn More
                </Button>
              </MagneticButton>
            </motion.div>

            {/* Social Links */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.7 }}
              className="flex gap-6"
            >
              {socialLinks.map((social) => (
                <a
                  key={social.name}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-12 h-12 rounded-full bg-white/10 border border-white/20 flex items-center justify-center text-white hover:bg-white/20 transition-all hover:text-cyan-400"
                >
                  {social.icon}
                </a>
              ))}
            </motion.div>
          </motion.div>

          {/* Right - Animated Profile */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="relative hidden md:flex items-center justify-center"
          >
            <motion.div
              animate={{ y: [0, -20, 0] }}
              transition={{ duration: 4, repeat: Infinity }}
              className="relative w-72 h-72"
            >
              {/* Glowing border */}
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
                className="absolute inset-0 rounded-2xl bg-gradient-to-r from-cyan-500 via-blue-500 to-purple-600 p-1"
              >
                <div className="w-full h-full rounded-2xl bg-slate-900 dark:bg-black" />
              </motion.div>

              {/* Profile image placeholder */}
              <div className="absolute inset-0 rounded-2xl overflow-hidden flex items-center justify-center">
                <div className="w-full h-full bg-gradient-to-br from-cyan-500/20 to-blue-600/20 flex items-center justify-center text-6xl">
                  📱
                </div>
              </div>

              {/* Floating badges */}
              <motion.div
                animate={{ rotate: -360 }}
                transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                className="absolute -inset-12 rounded-full border border-dashed border-cyan-500/30"
              />

              <motion.div
                animate={{ x: [0, 10, 0] }}
                transition={{ duration: 3, repeat: Infinity }}
                className="absolute -bottom-8 -right-8 bg-gradient-to-r from-cyan-500 to-blue-600 px-6 py-2 rounded-full text-white font-bold text-sm shadow-lg"
              >
                React.js
              </motion.div>

              <motion.div
                animate={{ y: [0, -10, 0] }}
                transition={{ duration: 3, repeat: Infinity, delay: 0.5 }}
                className="absolute -top-8 -left-8 bg-gradient-to-r from-purple-500 to-pink-600 px-6 py-2 rounded-full text-white font-bold text-sm shadow-lg"
              >
                Next.js
              </motion.div>
            </motion.div>
          </motion.div>
        </div>

        {/* Scroll indicator */}
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="absolute bottom-8 left-1/2 transform -translate-x-1/2 text-white/50"
        >
          <p className="text-sm mb-2">Scroll to explore</p>
          <div className="w-6 h-10 border border-white/50 rounded-full flex justify-center">
            <motion.div
              animate={{ y: [0, 6, 0] }}
              transition={{ duration: 2, repeat: Infinity }}
              className="w-1 h-2 bg-cyan-400 rounded-full mt-2"
            />
          </div>
        </motion.div>
      </div>
    </section>
  );
}
