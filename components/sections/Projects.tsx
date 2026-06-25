"use client";

import React from "react";
import { motion } from "framer-motion";
import { Section, SectionHeader } from "../ui/Section";
import { Card } from "../ui/Card";

export function ProjectsSection() {
  return (
    <Section
      id="projects"
      className="bg-gradient-to-b from-slate-800 to-slate-900 dark:from-slate-900 dark:to-black"
    >
      <div className="max-w-7xl mx-auto px-4 md:px-8 w-full">
        <SectionHeader
          title="Projects"
          subtitle="Verified portfolio work will be added here as it becomes available"
        />

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5 }}
          className="grid place-items-center py-20"
        >
          <Card className="max-w-2xl text-center px-8 py-12">
            <h3 className="text-2xl font-bold text-white mb-4">
              No project details have been added yet.
            </h3>
            <p className="text-white/70">
              This section is reserved for verified work and project descriptions.
            </p>
          </Card>
        </motion.div>
      </div>
    </Section>
  );
}
