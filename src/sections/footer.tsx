"use client";

import React from "react";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, ArrowUp } from "lucide-react";

interface FooterLink {
  label: string;
  href: string;
  external?: boolean;
}

interface FooterColumn {
  title: string;
  links: FooterLink[];
}

const footerNavigation: FooterColumn[] = [
  {
    title: "Properties",
    links: [
      { label: "Featured Listings", href: "#properties" },
      { label: "River Heights", href: "#properties" },
      { label: "Tuxedo & Crescentwood", href: "#properties" },
      { label: "St. Vital & Southdale", href: "#properties" },
      { label: "Recent Sales", href: "#properties" },
    ],
  },
  {
    title: "Services",
    links: [
      { label: "Buying a Home", href: "#services" },
      { label: "Selling Your Property", href: "#services" },
      { label: "Market Evaluations", href: "#contact" },
      { label: "Relocation Advice", href: "#contact" },
    ],
  },
  {
    title: "About Jessica",
    links: [
      { label: "Our Story", href: "#about" },
      { label: "Why Work With Jessica", href: "#why-us" },
      { label: "Client Testimonials", href: "#testimonials" },
      { label: "Winnipeg Neighborhoods", href: "#about" },
    ],
  },
  {
    title: "Legal & Office",
    links: [
      { label: "Privacy Policy", href: "/privacy" },
      { label: "Terms of Service", href: "/terms" },
      { label: "Brokerage Disclosure", href: "/disclosure" },
    ],
  },
];

const EASE = [0.16, 1, 0.3, 1] as const;

const linkFocusClasses =
  "rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sage focus-visible:ring-offset-2 focus-visible:ring-offset-deep-forest";

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.1, delayChildren: 0.05 } },
};
const columnVariants = {
  hidden: { opacity: 0, y: 18 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.55, ease: EASE } },
};

export default function Footer() {
  const prefersReducedMotion = useReducedMotion();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: prefersReducedMotion ? "auto" : "smooth" });
  };

  return (
    <footer className="w-full bg-deep-forest text-warm-ivory border-warm-ivory/10 pb-12 px-6 lg:px-12 relative isolate overflow-visible">
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-full max-w-7xl h-64 bg-sage/5 blur-3xl pointer-events-none rounded-full z-0" />

      <div className="max-w-7xl mx-auto flex flex-col space-y-16 relative z-10">

        {/* Massive Watermark Branding */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.9, ease: EASE }}
          className="w-full select-none pointer-events-none flex justify-center"
        >
          <h1 className="font-heading text-[15vw] sm:text-[13vw] lg:text-[14vw] leading-none tracking-tighter text-transparent bg-clip-text bg-gradient-to-b from-warm-ivory/20 via-warm-ivory/10 to-transparent text-center font-normal uppercase whitespace-nowrap">
            Jessica Chang
          </h1>
        </motion.div>

        {/* Lower Content Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 pt-8 border-t border-warm-ivory/10 items-start"
        >
          {/* Left Column: Office Info & Status Badge */}
          <motion.div variants={columnVariants} className="lg:col-span-4 space-y-6">
            <div className="space-y-1 font-body text-xs sm:text-sm text-forest-mist-light">
              <p className="font-semibold text-warm-ivory">Jessica Chang · Terry Jia Team</p>
              <p>Canada</p>
              <p>Real estate guidance with an interior-design perspective</p>
            </div>

            <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-warm-ivory/[0.05] border border-warm-ivory/10 text-xs text-warm-ivory font-medium">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-sage opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-sage" />
              </span>
              Accepting New Clients
            </div>

            <div className="pt-2 flex flex-wrap items-center gap-x-4 gap-y-2 text-xs font-medium text-sage-light">
              <a
                href="tel:+12048903689"
                className={`hover:text-warm-ivory transition-colors ${linkFocusClasses}`}
              >
                204-890-3689
              </a>
              <span className="text-warm-ivory/20" aria-hidden="true">
                &bull;
              </span>
              <a
                href="mailto:Xiaoxi.chang@manitopia.ca"
                className={`hover:text-warm-ivory transition-colors ${linkFocusClasses}`}
              >
                Xiaoxi.chang@manitopia.ca
              </a>
            </div>
          </motion.div>

          {/* Right Columns: Multi-Column Navigation */}
          <div className="lg:col-span-8 grid grid-cols-2 sm:grid-cols-4 gap-x-6 gap-y-10 sm:gap-8">
            {footerNavigation.map((column) => (
              <motion.div key={column.title} variants={columnVariants} className="space-y-4">
                <h4 className="font-body text-xs font-semibold uppercase tracking-wider text-warm-ivory">
                  {column.title}
                </h4>
                <ul className="space-y-2.5">
                  {column.links.map((link) => (
                    <li key={link.label}>
                      <Link
                        href={link.href}
                        className={`font-body text-xs sm:text-sm text-forest-mist-light hover:text-warm-ivory transition-colors duration-200 inline-flex items-center gap-1 group ${linkFocusClasses}`}
                      >
                        {link.label}
                        {link.external && (
                          <ArrowUpRight className="w-3 h-3 opacity-50 group-hover:opacity-100 transition-opacity" />
                        )}
                      </Link>
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Bottom Copyright Row */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-40px" }}
          transition={{ duration: 0.6, ease: EASE }}
          className="pt-8 border-t border-warm-ivory/10 flex flex-col sm:flex-row items-center justify-between gap-6 font-body text-xs text-forest-mist-light"
        >
          <div className="flex flex-col sm:flex-row items-center gap-2 sm:gap-4 text-center sm:text-left">
            <p>© {new Date().getFullYear()} Jessica Chang · Terry Jia Team. All rights reserved.</p>
            <p>Chinese · English · Mandarin</p>
          </div>

          <motion.button
            onClick={scrollToTop}
            whileHover={prefersReducedMotion ? undefined : { y: -3 }}
            whileTap={{ scale: 0.92 }}
            aria-label="Back to top"
            className="flex items-center gap-2 px-4 py-2 rounded-full border border-warm-ivory/15 text-warm-ivory/80 hover:border-sage hover:text-warm-ivory transition-colors duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sage"
          >
            Back to top
            <ArrowUp className="w-3.5 h-3.5" />
          </motion.button>
        </motion.div>

      </div>
    </footer>
  );
}