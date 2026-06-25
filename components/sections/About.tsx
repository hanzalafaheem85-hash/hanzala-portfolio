"use client";

import React from "react";
import { motion } from "framer-motion";
import { Section, SectionHeader } from "../ui/Section";
import { Card } from "../ui/Card";
import Image from "next/image";
import { siteConfig } from "@/data/siteConfig";

export function AboutSection() {
  return (
    <Section id="about" className="bg-gradient-to-b from-slate-900 to-slate-800 dark:from-black dark:to-slate-900">
      <div className="max-w-7xl mx-auto px-4 md:px-8 w-full">
        <SectionHeader
          title="About Me"
          subtitle="Learn more about my background and journey"
        />

        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Left - Image */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >
            <Card className="overflow-hidden">
              <div className="aspect-square bg-gradient-to-br from-cyan-500/30 to-blue-600/30 rounded-lg flex items-center justify-center text-8xl">
                👨‍💻
              </div>
            </Card>
          </motion.div>

          {/* Right - Content */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="space-y-6"
          >
            <div>
              <h3 className="text-2xl md:text-3xl font-bold text-white mb-4">
                Hanzala Faheem
              </h3>
              <p className="text-lg text-cyan-400 font-semibold mb-4">
                Aspiring Software Engineer
              </p>
            </div>

            <div className="space-y-4">
              <p className="text-white/80 leading-relaxed">
                I'm a software engineering student at The Islamia University of
                Bahawalpur. I am currently learning web development and exploring modern
                technologies as I build my experience.
              </p>

              <p className="text-white/80 leading-relaxed">
                My journey in tech began with curiosity and continues as I develop my
                skills in frontend and backend development, UI/UX, and interactive
                interfaces.
              </p>

              <p className="text-white/80 leading-relaxed">
                When I'm not coding, you'll find me learning new technologies, contributing
                to open-source projects, or exploring creative ways to solve complex
                problems with elegant code.
              </p>
            </div>

            {/* Contact Info */}
            <div className="space-y-2 pt-6 border-t border-white/10">
              <p className="text-white/80">
                I focus on building practical web applications and developing strong
                engineering fundamentals through coursework and personal projects.
              </p>
            </div>

            <div className="space-y-2 pt-6 border-t border-white/10">
              <p className="text-white/80">
                <span className="text-cyan-400 font-semibold">Email:</span>{" "}
                {siteConfig.email}
              </p>
              <p className="text-white/80">
                <span className="text-cyan-400 font-semibold">Phone:</span> {siteConfig.phone}
              </p>
              <p className="text-white/80">
                <span className="text-cyan-400 font-semibold">Location:</span> {siteConfig.location}
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </Section>
  );
}
