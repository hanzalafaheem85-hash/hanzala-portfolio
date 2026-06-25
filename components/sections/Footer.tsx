"use client";

import React from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import { siteConfig } from "@/data/siteConfig";

export function Footer() {
  const currentYear = new Date().getFullYear();

  const footerLinks = [
    { label: "Home", href: "#home" },
    { label: "About", href: "#about" },
    { label: "Education", href: "#education" },
    { label: "Contact", href: "#contact" },
  ];

  return (
    <footer className="relative bg-slate-900 dark:bg-black border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 md:px-8 py-12">
        {/* Content */}
        <div className="grid md:grid-cols-3 gap-12 mb-12">
          {/* Brand */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <h3 className="text-2xl font-bold bg-gradient-to-r from-cyan-400 to-blue-600 bg-clip-text text-transparent mb-2">
              Hanzala Faheem
            </h3>
            <p className="text-white/60">
              Aspiring Software Engineer | Software Engineering Student
            </p>
          </motion.div>

          {/* Quick Links */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            <h4 className="text-white font-semibold mb-4">Quick Links</h4>
            <div className="space-y-2">
              {footerLinks.map((link) => (
                <Link key={link.href} href={link.href}>
                  <span className="text-white/60 hover:text-cyan-400 transition-colors text-sm">
                    {link.label}
                  </span>
                </Link>
              ))}
            </div>
          </motion.div>

          {/* Resources */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            <h4 className="text-white font-semibold mb-4">Resources</h4>
            <div className="space-y-2">
              <a
                href="/resume.pdf"
                download
                className="block text-white/60 hover:text-cyan-400 transition-colors text-sm"
              >
                Download Resume
              </a>
              <a
                href={siteConfig.social.github}
                target="_blank"
                rel="noopener noreferrer"
                className="block text-white/60 hover:text-cyan-400 transition-colors text-sm"
              >
                GitHub
              </a>
              <a
                href={siteConfig.social.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="block text-white/60 hover:text-cyan-400 transition-colors text-sm"
              >
                LinkedIn
              </a>
            </div>
          </motion.div>
        </div>

        {/* Divider */}
        <div className="border-t border-white/10 pt-8">
          {/* Bottom Info */}
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-white/60 text-sm">
              © {currentYear} Hanzala Faheem. All rights reserved.
            </p>

            <div className="flex gap-6">
              {[
                { icon: "𝔊", link: siteConfig.social.github },
                { icon: "in", link: siteConfig.social.linkedin },
                { icon: "𝕏", link: siteConfig.social.twitter },
              ].map((social, i) => (
                <motion.a
                  key={i}
                  href={social.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ scale: 1.1, y: -3 }}
                  whileTap={{ scale: 0.9 }}
                  className="text-white/60 hover:text-cyan-400 transition-colors"
                >
                  {social.icon}
                </motion.a>
              ))}
            </div>

            <p className="text-white/60 text-sm">
              Built with
              <span className="text-cyan-400 mx-1">Next.js</span>&
              <span className="text-cyan-400 mx-1">Tailwind CSS</span>
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
