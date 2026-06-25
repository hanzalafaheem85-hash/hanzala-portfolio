"use client";

import React from "react";
import { motion } from "framer-motion";
import { Section, SectionHeader } from "../ui/Section";
import { Card } from "../ui/Card";

export function ServicesSection() {
  return (
    <Section
      id="services"
      className="bg-gradient-to-b from-slate-900 to-slate-800 dark:from-black dark:to-slate-900"
    >
      <div className="max-w-7xl mx-auto px-4 md:px-8 w-full">
        <SectionHeader
          title="Services"
          subtitle="This section is reserved for verified skills and offerings"
        />

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5 }}
          className="grid place-items-center py-20"
        >
          <Card className="max-w-2xl text-center px-8 py-12">
            <h3 className="text-2xl font-bold text-white mb-4">
              Verified services and experience are not listed yet.
            </h3>
            <p className="text-white/70">
              This section will be updated when confirmed experience and work are available.
            </p>
          </Card>
        </motion.div>
      </div>
    </Section>
  );
}
