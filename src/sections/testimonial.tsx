"use client";

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { Star, ArrowUpRight } from "lucide-react";

interface Testimonial {
  id: string;
  name: string;
  role: string;
  quote: string;
  subtext: string;
  rating: number;
  image: string;
  location: string;
}

const testimonials: Testimonial[] = [
  {
    id: "1",
    name: "Attentive support",
    role: "A personal approach",
    quote:
      "Every real estate journey deserves personal attention, sincere conversation, and space for the right questions.",
    subtext:
      "Jessica focuses on understanding what matters to you and making the process feel smoother and more secure.",
    rating: 0,
    image:
      "https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=600&auto=format&fit=crop",
    location: "River Heights",
  },
  {
    id: "2",
    name: "Informed decisions",
    role: "Market knowledge and negotiation",
    quote:
      "Good decisions come from understanding the space, the market, the risks, and the terms before moving forward.",
    subtext:
      "Jessica helps clients protect their interests through thoughtful guidance and negotiation.",
    rating: 0,
    image:
      "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=600&auto=format&fit=crop",
    location: "Tuxedo",
  },
  {
    id: "3",
    name: "A smoother journey",
    role: "Canadian homeownership",
    quote:
      "A home should be considered as a whole: its layout, comfort, light, and the life you want to build there.",
    subtext:
      "Jessica's interior-design background brings a thoughtful perspective to conversations about finding your place in Canada.",
    rating: 0,
    image:
      "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=600&auto=format&fit=crop",
    location: "St. Vital",
  },
];

const EASE = [0.16, 1, 0.3, 1] as const;
const AUTOPLAY_MS = 7000;

export default function TestimonialsSection() {
  const prefersReducedMotion = useReducedMotion();
  const [activeIndex, setActiveIndex] = useState(0);
  const [isAutoplayPaused, setIsAutoplayPaused] = useState(false);

  // Auto-rotate, but respect reduced-motion preference entirely — some
  // people find auto-advancing content actively disorienting, not just
  // aesthetically unwanted.
  useEffect(() => {
    if (isAutoplayPaused || prefersReducedMotion) return;
    const interval = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % testimonials.length);
    }, AUTOPLAY_MS);
    return () => clearInterval(interval);
  }, [isAutoplayPaused, prefersReducedMotion]);

  const activeTestimonial = testimonials[activeIndex];
  const pause = () => setIsAutoplayPaused(true);
  const resume = () => setIsAutoplayPaused(false);

  return (
    <section
      id="testimonials"
      className="w-full bg-deep-forest text-warm-ivory py-8 lg:py-10 px-6 lg:px-12 border-warm-ivory/10 relative isolate overflow-visible"
    >
      {/* Ambient atmosphere, consistent with the other dark sections */}
      <div className="absolute top-0 left-1/3 w-96 h-96 bg-sage/10 rounded-full blur-3xl pointer-events-none z-0" />
      <div className="absolute bottom-1/4 right-0 w-80 h-80 bg-terracotta/10 rounded-full blur-3xl pointer-events-none z-0" />

      <div className="max-w-7xl mx-auto flex flex-col items-center relative z-10">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, ease: EASE }}
          className="text-center max-w-2xl space-y-3 mb-16"
        >
          <div className="inline-flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-terracotta" />
            <span className="text-xs font-semibold uppercase tracking-widest text-forest-mist-light">
              Jessica&apos;s Approach
            </span>
          </div>
          <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl tracking-tight text-warm-ivory">
            Guidance that keeps your journey personal and informed
          </h2>
          <p className="font-body text-sm sm:text-base text-forest-mist-light font-normal leading-relaxed">
            Jessica brings personal attention, interior-design insight, and
            market knowledge to conversations about Canadian homeownership.
          </p>
        </motion.div>

        {/* Interactive Testimonial Box */}
        <div
          className="w-full max-w-5xl grid grid-cols-1 lg:grid-cols-12 gap-8 items-center"
          onMouseEnter={pause}
          onMouseLeave={resume}
        >
          {/* Left Column: Avatar stack, threaded by a connecting line —
              the same "path" language as the section above this one,
              here representing a line of people rather than steps. */}
          <div
            role="tablist"
            aria-label="Choose a testimonial"
            className="lg:col-span-3 relative flex lg:flex-col justify-center gap-4 sm:gap-6"
          >
            <div className="hidden lg:block absolute left-1/2 top-4 bottom-4 w-px bg-gradient-to-b from-sage/40 via-warm-ivory/10 to-terracotta/40 -translate-x-1/2 -z-10" />

            {testimonials.map((item, index) => {
              const isActive = index === activeIndex;
              return (
                <button
                  key={item.id}
                  role="tab"
                  aria-selected={isActive}
                  aria-label={`View testimonial from ${item.name}`}
                  onClick={() => setActiveIndex(index)}
                  onFocus={pause}
                  onBlur={resume}
                  className="group relative focus:outline-none focus-visible:ring-2 focus-visible:ring-sage rounded-brand"
                >
                  <motion.div
                    animate={{ scale: isActive ? 1.05 : 0.98 }}
                    transition={{ duration: 0.3, ease: EASE }}
                    className={`relative w-24 h-28 sm:w-28 sm:h-32 lg:w-full lg:h-36 rounded-brand overflow-hidden transition-all duration-300 border-2 bg-deep-forest-hover ${
                      isActive
                        ? "border-terracotta shadow-md shadow-black/30"
                        : "border-warm-ivory/10 opacity-60 hover:opacity-90 grayscale hover:grayscale-0"
                    }`}
                  >
                    <img
                      src={item.image}
                      alt={item.name}
                      className="w-full h-full object-cover object-center"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-deep-forest/50 via-transparent to-transparent" />
                  </motion.div>
                </button>
              );
            })}
          </div>

          {/* Right Column: Active Testimonial Content Card */}
          <div className="lg:col-span-9 relative bg-deep-forest-hover border border-warm-ivory/10 rounded-brand p-8 sm:p-12 shadow-lg shadow-black/20 overflow-hidden min-h-[380px] flex flex-col justify-between">
            <div className="absolute top-4 right-6 font-heading text-[160px] leading-none text-warm-ivory/[0.04] select-none pointer-events-none">
              &ldquo;
            </div>

            <AnimatePresence mode="wait">
              <motion.div
                key={activeTestimonial.id}
                initial={{ opacity: 0, x: prefersReducedMotion ? 0 : 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: prefersReducedMotion ? 0 : -20 }}
                transition={{ duration: 0.5, ease: EASE }}
                aria-live="polite"
                className="relative z-10 flex flex-col justify-between h-full space-y-8"
              >
                <div className="space-y-4">
                  <h3 className="font-heading text-2xl sm:text-3xl text-warm-ivory leading-snug max-w-2xl">
                    &ldquo;{activeTestimonial.quote}&rdquo;
                  </h3>
                  <p className="font-body text-sm sm:text-base text-forest-mist-light font-normal leading-relaxed max-w-xl">
                    {activeTestimonial.subtext}
                  </p>
                </div>

                <div className="pt-6 border-t border-warm-ivory/10 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div>
                    <h4 className="font-heading text-lg font-normal text-warm-ivory">
                      {activeTestimonial.name}
                    </h4>
                    <p className="font-body text-xs text-forest-mist-light">
                      {activeTestimonial.role}
                    </p>
                  </div>

                  <div className="flex items-center gap-1 text-terracotta">
                    {Array.from({ length: activeTestimonial.rating }).map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-terracotta stroke-none" />
                    ))}
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>

            {/* Autoplay progress — shows time until the next testimonial,
                genuinely pauses (not just visually) on hover/focus via
                CSS animation-play-state, and restarts cleanly on manual
                selection because the key changes. */}
            {!prefersReducedMotion && (
              <div className="absolute bottom-0 left-0 right-0 h-[3px] bg-warm-ivory/5">
                <div
                  key={activeIndex}
                  className={`h-full bg-gradient-to-r from-sage to-terracotta origin-left animate-progress-fill ${
                    isAutoplayPaused ? "[animation-play-state:paused]" : ""
                  }`}
                />
              </div>
            )}
          </div>
        </div>

        {/* Bottom CTA Block */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.2, ease: EASE }}
          className="mt-16 text-center space-y-4"
        >
          <p className="font-heading text-sm text-forest-mist-light">
            Ready to start your Winnipeg real estate journey?
          </p>
          <motion.a
            href="#contact"
            whileHover={prefersReducedMotion ? undefined : { y: -2 }}
            whileTap={{ scale: 0.97 }}
            className="inline-flex items-center gap-2 bg-terracotta hover:bg-terracotta-hover text-warm-ivory font-medium px-8 py-3.5 rounded-brand transition-colors duration-300 shadow-md hover:shadow-lg"
          >
            Schedule a Call
            <ArrowUpRight className="w-4 h-4" />
          </motion.a>
        </motion.div>
      </div>
    </section>
  );
}