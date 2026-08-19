"use client";

import React, { useRef } from "react";
import { motion, useScroll, useTransform, useReducedMotion } from "framer-motion";
import { Check } from "lucide-react";

interface ValueProp {
  id: string;
  label: string;
}

const valueProps: ValueProp[] = [
  { id: "1", label: "Interior-design eye for spaces" },
  { id: "2", label: "Attentive, personal guidance" },
  { id: "3", label: "Informed negotiation and decisions" },
  { id: "4", label: "Risk-aware, sincere advice" },
  { id: "5", label: "Market knowledge you can use" },
  { id: "6", label: "Chinese, English and Mandarin" },
];

const EASE = [0.16, 1, 0.3, 1] as const;

/* Every element in the right column is its own animated child, staggered
   off this parent — badge, headline, paragraph, and the checklist all
   arrive in sequence instead of the whole block fading in as one unit. */
const containerVariants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.12, delayChildren: 0.1 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 18 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: EASE } },
};

const listContainerVariants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.06, delayChildren: 0.05 },
  },
};

const listItemVariants = {
  hidden: { opacity: 0, y: 12 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.45, ease: EASE } },
};

export default function AboutSection() {
  const prefersReducedMotion = useReducedMotion();
  const imageWrapRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: imageWrapRef,
    offset: ["start end", "end start"],
  });
  const imageY = useTransform(scrollYProgress, [0, 1], [-24, 24]);

  return (
    <section
      id="about"
      className="w-full bg-deep-forest py-16 lg:py-20 px-6 lg:px-12 relative isolate overflow-visible"
    >
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center relative z-10">

        {/* Left Column: Portrait Photography */}
        <motion.div
          ref={imageWrapRef}
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, ease: EASE }}
          className="lg:col-span-5 relative max-w-sm mx-auto lg:mx-0 lg:max-w-none"
        >
          <motion.div
            className="relative aspect-[4/5] lg:aspect-square w-full max-h-[420px] mx-auto rounded-brand overflow-hidden bg-deep-forest-hover border border-warm-ivory/10 shadow-lg shadow-black/30 group"
            whileHover={prefersReducedMotion ? undefined : { y: -4 }}
            transition={{ duration: 0.4, ease: EASE }}
          >
            <motion.img
              src="/user1.jpg"
              alt="Jessica Chang - REALTOR"
              className="w-full h-full object-cover object-center"
              style={prefersReducedMotion ? {} : { y: imageY, scale: 1.12 }}
              whileHover={prefersReducedMotion ? undefined : { scale: 1.18 }}
              transition={{ duration: 0.6, ease: EASE }}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-deep-forest/40 via-transparent to-transparent pointer-events-none" />
            {/* Hover reveal — a quiet, functional detail rather than
                decoration: confirms who the site is about, right where
                you're already looking. */}
            <motion.div
              initial={{ opacity: 0, y: 8 }}
              whileHover={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, ease: EASE }}
              className="absolute bottom-0 left-0 right-0 px-4 py-3 bg-deep-forest/80 backdrop-blur-sm border-t border-warm-ivory/10 pointer-events-none"
            >
              <p className="text-xs font-medium text-warm-ivory/90">
                Jessica Chang &middot; REALTOR&reg; · Terry Jia Team
              </p>
            </motion.div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, delay: 0.25, ease: EASE }}
            className="absolute -bottom-4 -right-4 w-full h-full max-h-[420px] border border-sage/25 rounded-brand -z-10 hidden sm:block pointer-events-none"
          />
        </motion.div>

        {/* Right Column: Editorial Copy & Value Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="lg:col-span-7 flex flex-col items-start space-y-5 lg:pl-4"
        >
          <motion.div
            variants={itemVariants}
            className="inline-flex items-center gap-2 border border-warm-ivory/20 px-3.5 py-1.5 rounded-full"
          >
            <span className="w-1.5 h-1.5 rounded-full bg-sage" />
            <span className="text-xs font-semibold uppercase tracking-[0.14em] text-forest-mist-light">
              About Jessica
            </span>
          </motion.div>

          <motion.h2
            variants={itemVariants}
            className="font-heading text-3xl sm:text-4xl lg:text-[2.75rem] tracking-tight text-warm-ivory leading-[1.15]"
          >
            Helping you understand homes, spaces, and decisions with attentive
            real estate guidance.
          </motion.h2>

          <motion.p
            variants={itemVariants}
            className="font-body text-base sm:text-lg text-forest-mist-light font-normal leading-relaxed max-w-2xl"
          >
            I entered real estate in 2019 and have helped over 100 families find
            homes in Canada. After studying Interior Design in Ireland at 17
            and moving to Canada, I bring a thoughtful understanding of layout,
            comfort, and light to each conversation. My focus is helping you
            avoid risks, protect your interests through negotiation, and make
            informed decisions with market knowledge.
          </motion.p>

          <motion.div
            variants={listContainerVariants}
            className="w-full pt-2 grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-3.5"
          >
            {valueProps.map((item) => (
              <motion.div
                key={item.id}
                variants={listItemVariants}
                whileHover={prefersReducedMotion ? undefined : { x: 4 }}
                transition={{ duration: 0.25, ease: EASE }}
                className="flex items-center gap-3 cursor-default"
              >
                <motion.div
                  whileHover={prefersReducedMotion ? undefined : { scale: 1.15, backgroundColor: "rgba(125, 158, 149, 0.28)" }}
                  transition={{ duration: 0.25, ease: EASE }}
                  className="flex-shrink-0 w-6 h-6 rounded-full bg-sage/15 text-sage flex items-center justify-center"
                >
                  <Check className="w-3.5 h-3.5 stroke-[2.5]" />
                </motion.div>
                <span className="font-body text-sm font-medium text-warm-ivory/90">
                  {item.label}
                </span>
              </motion.div>
            ))}
          </motion.div>
        </motion.div>

      </div>
    </section>
  );
}