"use client";

import React from "react";
import { motion } from "framer-motion";
import { Section, SectionHeader } from "../ui/Section";
import { Card } from "../ui/Card";
import { education } from "@/data/education";

export function EducationSection() {
  return (
    <Section
      id="education"
      className="bg-gradient-to-b from-slate-900 to-slate-800 dark:from-black dark:to-slate-900"
    >
      <div className="max-w-7xl mx-auto px-4 md:px-8 w-full">
        <SectionHeader
          title="Education"
          subtitle="Academic background and current studies"
        />

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5 }}
          className="space-y-6"
        >
          {education.map((edu, index) => (
            <motion.div
              key={edu.id}
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.1 }}
            >
              <Card className="overflow-hidden">
                <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-4">
                  <div>
                    <h3 className="text-xl md:text-2xl font-bold text-white mb-2">
                      {edu.degree}
                    </h3>
                    <p className="text-cyan-400 font-semibold mb-1">
                      {edu.institution}
                    </p>
                    <p className="text-white/60">
                      {edu.startDate} - {edu.endDate}
                    </p>
                  </div>
                  <span
                    className={`px-4 py-2 rounded-full font-semibold text-sm ${
                      edu.status === "in-progress"
                        ? "bg-cyan-500/20 text-cyan-300 border border-cyan-500/30"
                        : "bg-green-500/20 text-green-300 border border-green-500/30"
                    }`}
                  >
                    {edu.status === "in-progress" ? "In Progress" : "Completed"}
                  </span>
                </div>

                <p className="text-white/80 mb-4">{edu.description}</p>
              </Card>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </Section>
  );
}
