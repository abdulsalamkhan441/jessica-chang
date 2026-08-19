"use client";

import React, { useEffect, useRef, useState } from "react";
import {
  motion,
  AnimatePresence,
  useScroll,
  useTransform,
  useMotionValue,
  useSpring,
  useInView,
  useReducedMotion,
  animate,
} from "framer-motion";
import { ArrowRight, Menu, X } from "lucide-react";

/* ------------------------------------------------------------------ */
/*  Confluence mark — two lines meeting into one, next to the logo.   */
/*  A quiet nod to The Forks (where the Red & Assiniboine meet),      */
/*  and the same idea the headline below is built around — this mark */
/*  isn't decoration, it's the thesis in miniature.                  */
/* ------------------------------------------------------------------ */
function ConfluenceMark() {
  return (
    <svg width="18" height="18" viewBox="0 0 18 18" fill="none" className="shrink-0">
      <motion.path
        d="M2 3 L9 9 L9 16"
        stroke="var(--sage)"
        strokeWidth="1.4"
        strokeLinecap="round"
        initial={{ pathLength: 0 }}
        animate={{ pathLength: 1 }}
        transition={{ duration: 0.9, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
      />
      <motion.path
        d="M16 3 L9 9"
        stroke="var(--sage)"
        strokeWidth="1.4"
        strokeLinecap="round"
        initial={{ pathLength: 0 }}
        animate={{ pathLength: 1 }}
        transition={{ duration: 0.9, delay: 0.5, ease: [0.16, 1, 0.3, 1] }}
      />
    </svg>
  );
}

/* ------------------------------------------------------------------ */
/*  Stat with a thin rule that draws in, then counts up               */
/* ------------------------------------------------------------------ */
function ListingStat({
  value,
  suffix,
  label,
  delay = 0,
}: {
  value: number;
  suffix?: string;
  label: string;
  delay?: number;
}) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    if (!isInView) return;
    const controls = animate(0, value, {
      duration: 1.3,
      delay,
      ease: [0.16, 1, 0.3, 1],
      onUpdate: (v) => setDisplay(Math.floor(v)),
    });
    return () => controls.stop();
  }, [isInView, value, delay]);

  return (
    <div ref={ref} className="relative pt-4">
      <motion.div
        className="absolute top-0 left-0 h-px bg-sage/60 origin-left"
        initial={{ scaleX: 0 }}
        animate={isInView ? { scaleX: 1 } : {}}
        transition={{ duration: 0.8, delay, ease: "easeOut" }}
        style={{ width: "100%" }}
      />
      <div className="font-heading text-3xl sm:text-4xl font-light tracking-tight text-warm-ivory mb-1 tabular-nums">
        {display}
        {suffix}
      </div>
      <div className="text-[11px] font-mono uppercase tracking-[0.14em] text-forest-mist-light">
        {label}
      </div>
    </div>
  );
}

export default function HeroSection() {
  const prefersReducedMotion = useReducedMotion();
  const [menuOpen, setMenuOpen] = useState(false);
  const [sweepVisible, setSweepVisible] = useState(true);

  const { scrollY } = useScroll();
  // Fixed: previously read via .get() inside a plain style object, which
  // only evaluates once at first render and never updates on scroll.
  // Motion values passed straight into a motion component's `style` prop
  // stay reactive, so the nav actually darkens as you scroll now.
  const navBackground = useTransform(
    scrollY,
    [0, 80],
    ["rgba(23, 29, 28, 0.55)", "rgba(23, 29, 28, 0.92)"]
  );

  const mvX = useMotionValue(0);
  const mvY = useMotionValue(0);
  const springX = useSpring(mvX, { stiffness: 60, damping: 20 });
  const springY = useSpring(mvY, { stiffness: 60, damping: 20 });
  const imgX = useTransform(springX, [-0.5, 0.5], [-10, 10]);
  const imgY = useTransform(springY, [-0.5, 0.5], [-8, 8]);

  useEffect(() => {
    if (prefersReducedMotion) return;
    const handleMove = (e: PointerEvent) => {
      mvX.set(e.clientX / window.innerWidth - 0.5);
      mvY.set(e.clientY / window.innerHeight - 0.5);
    };
    window.addEventListener("pointermove", handleMove);
    return () => window.removeEventListener("pointermove", handleMove);
  }, [mvX, mvY, prefersReducedMotion]);

  useEffect(() => {
    const t = setTimeout(() => setSweepVisible(false), 1400);
    return () => clearTimeout(t);
  }, []);

  const navItems = ["Listings", "Neighbourhoods", "Resources", "Contact"];

  return (
    <div className="relative min-h-screen w-full bg-deep-forest text-warm-ivory flex flex-col justify-between overflow-hidden font-body selection:bg-terracotta selection:text-warm-ivory">
      {/* ---------------------------------------------------------- */}
      {/* Background photo + a single soft light sweep on load, then */}
      {/* a plain gradient vignette — no looping shimmer afterward.  */}
      {/* ---------------------------------------------------------- */}
      <div className="absolute inset-0 z-0">
        <motion.img
          src="/2.jpg"
          alt="Modern home for sale at dusk"
          className="w-full h-full object-cover object-center filter brightness-[0.74] contrast-[1.05] scale-105"
          style={prefersReducedMotion ? {} : { x: imgX, y: imgY }}
          initial={{ scale: 1.12, opacity: 0 }}
          animate={{ scale: 1.05, opacity: 1 }}
          transition={{ duration: 1.6, ease: [0.16, 1, 0.3, 1] }}
        />

        <AnimatePresence>
          {sweepVisible && !prefersReducedMotion && (
            <motion.div
              className="absolute inset-0 light-sweep"
              initial={{ x: "-120%" }}
              animate={{ x: "120%" }}
              exit={{ opacity: 0 }}
              transition={{ duration: 1.3, ease: "easeInOut" }}
            />
          )}
        </AnimatePresence>

        <div className="absolute inset-0 bg-gradient-to-b from-deep-forest/50 via-transparent to-deep-forest" />
        <div className="absolute inset-0 bg-gradient-to-r from-deep-forest/60 via-transparent to-transparent" />
      </div>

      {/* ---------------------------------------------------------- */}
      {/* Navigation bar — frosted glass, darkens on scroll           */}
      {/* ---------------------------------------------------------- */}
      <motion.nav
        className="sticky top-0 z-40 w-full border-b border-warm-ivory/5 backdrop-blur-md"
        style={{ backgroundColor: navBackground }}
      >
        <div className="max-w-7xl mx-auto px-6 lg:px-12 h-20 flex items-center justify-between">
          <motion.a
            href="#"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            className="flex items-center gap-2.5 text-lg font-medium text-warm-ivory hover:opacity-75 transition-opacity"
          >
            <ConfluenceMark />
            <span>Jessica Chang</span>
          </motion.a>

          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="hidden md:flex items-center gap-8 text-sm text-forest-mist-light"
          >
            {navItems.map((item) => (
              <a key={item} href="#" className="text-warm-ivory/70 hover:--warm-ivory transition-colors">
                {item}
              </a>
            ))}
          </motion.div>

          <motion.a
            href="#contact"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="hidden md:inline-block px-5 py-2.5 bg-terracotta hover:bg-terracotta-hover text-warm-ivory text-sm font-medium rounded-brand transition-colors"
          >
            Talk to Jessica
          </motion.a>

          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="md:hidden p-2 text-warm-ivory focus:outline-none focus-visible:ring-2 focus-visible:ring-sage rounded-md"
            aria-label="Toggle menu"
            aria-expanded={menuOpen}
          >
            {menuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        <AnimatePresence>
          {menuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              className="md:hidden bg-deep-forest/95 backdrop-blur border-t border-warm-ivory/5"
            >
              <div className="px-6 py-4 flex flex-col gap-4">
                {navItems.map((item) => (
                  <a
                    key={item}
                    href="#"
                    className="text-forest-mist-light hover:text-warm-ivory transition-colors text-sm"
                    onClick={() => setMenuOpen(false)}
                  >
                    {item}
                  </a>
                ))}
                <a
                  href="#contact"
                  className="mt-2 px-5 py-2.5 bg-terracotta text-warm-ivory text-sm font-medium rounded-brand text-center"
                  onClick={() => setMenuOpen(false)}
                >
                  Talk to Jessica
                </a>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.nav>

      {/* ---------------------------------------------------------- */}
      {/* Hero Content                                                */}
      {/* ---------------------------------------------------------- */}
      <div className="relative flex-1 flex items-center justify-center px-6 lg:px-12">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="max-w-3xl text-center"
        >
          <span className="inline-flex items-center gap-2 border border-warm-ivory/20 text-warm-ivory-dark/80 px-3.5 py-1.5 rounded-full text-xs font-semibold tracking-[0.14em] uppercase mb-6">
            <span className="w-1.5 h-1.5 rounded-full bg-sage" />
            REALTOR&reg; &middot; Winnipeg, MB
          </span>

          <h1 className="font-heading text-5xl sm:text-6xl lg:text-7xl font-light tracking-tight text-warm-ivory mb-6 leading-[1.1]">
            Where the rivers meet,
            <br />
            <span className="text-sage">home begins.</span>
          </h1>

          <p className="text-lg sm:text-xl text-warm-ivory-dark/70 mb-8 max-w-2xl mx-auto leading-relaxed">
            Jessica Chang brings an interior-design eye and professional market
            guidance to every home search, helping clients understand spaces,
            manage risk, and make informed decisions with confidence.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <motion.a
              href="#listings"
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              className="px-8 py-4 bg-terracotta hover:bg-terracotta-hover text-warm-ivory font-medium rounded-brand transition-colors flex items-center gap-2"
            >
              View Current Listings
              <ArrowRight className="w-4 h-4" />
            </motion.a>
            <motion.a
              href="#contact"
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              className="px-8 py-4 border border-warm-ivory/25 text-warm-ivory hover:border-warm-ivory/50 font-medium rounded-brand transition-colors"
            >
              Talk to Jessica
            </motion.a>
          </div>
        </motion.div>
      </div>

      {/* ---------------------------------------------------------- */}
      {/* Footer Stats                                                */}
      {/* ---------------------------------------------------------- */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, delay: 0.5 }}
        className="relative w-full border-t border-warm-ivory/5 bg-deep-forest/60 backdrop-blur-sm py-12"
      >
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-12 sm:gap-8">
            <ListingStat value={2019} label="Real Estate Since" delay={0} />
            <ListingStat value={100} suffix="+" label="Families Helped" delay={0.1} />
            <ListingStat value={3} label="Languages" delay={0.1} />
            <div className="relative pt-4">
              <motion.div
                className="absolute top-0 left-0 h-px bg-sage/60 origin-left"
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
                style={{ width: "100%" }}
              />
              <div className="font-heading text-3xl sm:text-4xl font-light tracking-tight text-warm-ivory mb-1">
                Local
              </div>
              <div className="text-[11px] font-mono uppercase tracking-[0.14em] text-forest-mist-light">
                Canada · Second Home
              </div>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
}