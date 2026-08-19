"use client";

import React, { useMemo, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import {
  ArrowUpRight,
  Phone,
  Clock,
  Mail,
  CheckCircle2,
  ChevronDown,
  Loader2,
} from "lucide-react";

const EASE = [0.16, 1, 0.3, 1] as const;

interface FormData {
  name: string;
  email: string;
  phone: string;
  service: string;
  date: string;
  timeframe: string;
  message: string;
}

const EMPTY_FORM: FormData = {
  name: "",
  email: "",
  phone: "",
  service: "",
  date: "",
  timeframe: "",
  message: "",
};

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.08, delayChildren: 0.1 } },
};
const fieldVariants = {
  hidden: { opacity: 0, y: 14 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: EASE } },
};

export default function ContactSection() {
  const prefersReducedMotion = useReducedMotion();
  const [formData, setFormData] = useState<FormData>(EMPTY_FORM);
  const [errors, setErrors] = useState<Partial<Record<keyof FormData, string>>>({});
  const [status, setStatus] = useState<"idle" | "submitting" | "submitted">("idle");

  const today = useMemo(() => new Date().toISOString().split("T")[0], []);

  // How much of the form is filled in — reuses the same thin
  // gradient-bar language as the testimonials autoplay indicator, so the
  // two sections feel like part of the same system.
  const completion = useMemo(() => {
    const fields: (keyof FormData)[] = [
      "name",
      "email",
      "phone",
      "service",
      "date",
      "timeframe",
      "message",
    ];
    const filled = fields.filter((f) => formData[f].trim().length > 0).length;
    return Math.round((filled / fields.length) * 100);
  }, [formData]);

  const updateField = (field: keyof FormData, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
  };

  const validate = (): boolean => {
    const nextErrors: Partial<Record<keyof FormData, string>> = {};
    if (!formData.name.trim()) nextErrors.name = "Please enter your name.";
    if (!formData.email.trim()) {
      nextErrors.email = "Please enter your email.";
    } else if (!EMAIL_PATTERN.test(formData.email)) {
      nextErrors.email = "That email doesn't look quite right.";
    }
    setErrors(nextErrors);

    const firstInvalid = Object.keys(nextErrors)[0];
    if (firstInvalid) {
      document.getElementById(firstInvalid)?.focus();
    }
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    setStatus("submitting");
    // No backend wired up here — simulating the round trip so the
    // loading state is real, not just a prop that never gets exercised.
    await new Promise((resolve) => setTimeout(resolve, 1000));
    setStatus("submitted");
  };

  const handleReset = () => {
    setFormData(EMPTY_FORM);
    setErrors({});
    setStatus("idle");
  };

  return (
    <section
      id="contact"
      className="w-full bg-deep-forest text-warm-ivory py-24 lg:py-32 px-6 lg:px-12 relative isolate overflow-visible"
    >
      <div className="absolute top-0 right-0 w-96 h-96 bg-sage/10 rounded-full blur-3xl pointer-events-none z-0" />
      <div className="absolute bottom-1/4 left-0 w-80 h-80 bg-terracotta/10 rounded-full blur-3xl pointer-events-none z-0" />

      <div className="max-w-7xl mx-auto flex flex-col space-y-20 relative z-10">

        {/* Top Header Row */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, ease: EASE }}
            className="lg:col-span-7 space-y-3"
          >
            <span className="text-xs font-semibold uppercase tracking-widest text-forest-mist-light">
              Plan Your Next Move
            </span>
            <h2 className="font-heading text-4xl sm:text-5xl lg:text-6xl tracking-tight text-warm-ivory leading-tight">
              Contact Jessica
            </h2>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.1, ease: EASE }}
            className="lg:col-span-5 lg:text-right"
          >
            <p className="font-body text-sm sm:text-base text-forest-mist-light font-normal max-w-md lg:ml-auto leading-relaxed">
              Tell Jessica what matters to you, and start a conversation about
              your next move, your space, and the guidance you need.
            </p>
          </motion.div>
        </div>

        {/* Main Content Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">

          {/* Form Box */}
          <motion.div
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, ease: EASE }}
            className="lg:col-span-7 relative bg-deep-forest-hover border border-warm-ivory/10 rounded-brand p-8 sm:p-12 shadow-lg shadow-black/20 flex flex-col justify-between overflow-hidden"
          >
            {status === "submitted" ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.4, ease: EASE }}
                className="py-16 flex flex-col items-center justify-center text-center space-y-4"
              >
                <div className="w-16 h-16 rounded-full bg-sage/15 text-sage flex items-center justify-center">
                  <CheckCircle2 className="w-8 h-8" />
                </div>
                <h3 className="font-heading text-2xl text-warm-ivory">
                  Consultation Request Received
                </h3>
                <p className="font-body text-sm text-forest-mist-light max-w-md">
                  Thank you for reaching out, {formData.name.split(" ")[0] || "there"}.
                  Jessica will review your details and be in touch.
                </p>
                <button
                  onClick={handleReset}
                  className="mt-2 text-sm font-medium text-sage hover:text-warm-ivory underline underline-offset-4 transition-colors"
                >
                  Send another message
                </button>
              </motion.div>
            ) : (
              <>
                {/* Completion progress bar */}
                <div className="absolute top-0 left-0 right-0 h-[3px] bg-warm-ivory/5">
                  <div
                    className="h-full bg-gradient-to-r from-sage to-terracotta transition-all duration-500 ease-out"
                    style={{ width: `${completion}%` }}
                  />
                </div>

                <motion.form
                  variants={containerVariants}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true }}
                  onSubmit={handleSubmit}
                  noValidate
                  className="space-y-6 pt-3"
                >
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <motion.div variants={fieldVariants} className="space-y-2">
                      <label
                        htmlFor="name"
                        className="text-xs font-semibold text-warm-ivory/80 uppercase tracking-wider"
                      >
                        Name
                      </label>
                      <input
                        id="name"
                        type="text"
                        placeholder="Your full name"
                        value={formData.name}
                        onChange={(e) => updateField("name", e.target.value)}
                        aria-invalid={!!errors.name}
                        aria-describedby={errors.name ? "name-error" : undefined}
                        className={`w-full bg-warm-ivory/5 border rounded-brand px-4 py-3 text-sm text-warm-ivory placeholder:text-forest-mist-light/50 focus:outline-none focus:ring-1 transition-all ${
                          errors.name
                            ? "border-terracotta focus:border-terracotta focus:ring-terracotta"
                            : "border-warm-ivory/15 focus:border-sage focus:ring-sage"
                        }`}
                      />
                      {errors.name && (
                        <p id="name-error" role="alert" className="text-xs text-terracotta">
                          {errors.name}
                        </p>
                      )}
                    </motion.div>

                    <motion.div variants={fieldVariants} className="space-y-2">
                      <label
                        htmlFor="email"
                        className="text-xs font-semibold text-warm-ivory/80 uppercase tracking-wider"
                      >
                        Email
                      </label>
                      <input
                        id="email"
                        type="email"
                        placeholder="you@example.com"
                        value={formData.email}
                        onChange={(e) => updateField("email", e.target.value)}
                        aria-invalid={!!errors.email}
                        aria-describedby={errors.email ? "email-error" : undefined}
                        className={`w-full bg-warm-ivory/5 border rounded-brand px-4 py-3 text-sm text-warm-ivory placeholder:text-forest-mist-light/50 focus:outline-none focus:ring-1 transition-all ${
                          errors.email
                            ? "border-terracotta focus:border-terracotta focus:ring-terracotta"
                            : "border-warm-ivory/15 focus:border-sage focus:ring-sage"
                        }`}
                      />
                      {errors.email && (
                        <p id="email-error" role="alert" className="text-xs text-terracotta">
                          {errors.email}
                        </p>
                      )}
                    </motion.div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <motion.div variants={fieldVariants} className="space-y-2">
                      <label
                        htmlFor="phone"
                        className="text-xs font-semibold text-warm-ivory/80 uppercase tracking-wider"
                      >
                        Phone Number
                      </label>
                      <input
                        id="phone"
                        type="tel"
                        placeholder="+1 (204) 000-0000"
                        value={formData.phone}
                        onChange={(e) => updateField("phone", e.target.value)}
                        className="w-full bg-warm-ivory/5 border border-warm-ivory/15 rounded-brand px-4 py-3 text-sm text-warm-ivory placeholder:text-forest-mist-light/50 focus:outline-none focus:border-sage focus:ring-1 focus:ring-sage transition-all"
                      />
                    </motion.div>

                    <motion.div variants={fieldVariants} className="space-y-2">
                      <label
                        htmlFor="service"
                        className="text-xs font-semibold text-warm-ivory/80 uppercase tracking-wider"
                      >
                        Select Your Need
                      </label>
                      <div className="relative">
                        <select
                          id="service"
                          value={formData.service}
                          onChange={(e) => updateField("service", e.target.value)}
                          className="w-full bg-warm-ivory/5 border border-warm-ivory/15 rounded-brand px-4 py-3 text-sm text-warm-ivory focus:outline-none focus:border-sage focus:ring-1 focus:ring-sage transition-all appearance-none cursor-pointer pr-10"
                        >
                          <option value="" className="bg-deep-forest">
                            Choose an option...
                          </option>
                          <option value="buying" className="bg-deep-forest">
                            Buying a Home
                          </option>
                          <option value="selling" className="bg-deep-forest">
                            Selling a Property
                          </option>
                          <option value="consultation" className="bg-deep-forest">
                            General Consultation
                          </option>
                        </select>
                        <ChevronDown className="w-4 h-4 text-forest-mist-light absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none" />
                      </div>
                    </motion.div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <motion.div variants={fieldVariants} className="space-y-2">
                      <label
                        htmlFor="date"
                        className="text-xs font-semibold text-warm-ivory/80 uppercase tracking-wider"
                      >
                        Preferred Date
                      </label>
                      <input
                        id="date"
                        type="date"
                        min={today}
                        value={formData.date}
                        onChange={(e) => updateField("date", e.target.value)}
                        className="w-full bg-warm-ivory/5 border border-warm-ivory/15 rounded-brand px-4 py-3 text-sm text-warm-ivory focus:outline-none focus:border-sage focus:ring-1 focus:ring-sage transition-all [color-scheme:dark]"
                      />
                    </motion.div>

                    <motion.div variants={fieldVariants} className="space-y-2">
                      <label
                        htmlFor="timeframe"
                        className="text-xs font-semibold text-warm-ivory/80 uppercase tracking-wider"
                      >
                        Timeline
                      </label>
                      <input
                        id="timeframe"
                        type="text"
                        placeholder="e.g. Next 1-3 months"
                        value={formData.timeframe}
                        onChange={(e) => updateField("timeframe", e.target.value)}
                        className="w-full bg-warm-ivory/5 border border-warm-ivory/15 rounded-brand px-4 py-3 text-sm text-warm-ivory placeholder:text-forest-mist-light/50 focus:outline-none focus:border-sage focus:ring-1 focus:ring-sage transition-all"
                      />
                    </motion.div>
                  </div>

                  <motion.div variants={fieldVariants} className="space-y-2">
                    <div className="flex items-baseline justify-between">
                      <label
                        htmlFor="message"
                        className="text-xs font-semibold text-warm-ivory/80 uppercase tracking-wider"
                      >
                        Message / Special Requests
                      </label>
                      <span className="text-[11px] text-forest-mist-light/60">
                        {formData.message.length}/500
                      </span>
                    </div>
                    <textarea
                      id="message"
                      rows={4}
                      maxLength={500}
                      placeholder="Tell us about your preferred neighbourhoods or goals..."
                      value={formData.message}
                      onChange={(e) => updateField("message", e.target.value)}
                      className="w-full bg-warm-ivory/5 border border-warm-ivory/15 rounded-brand p-4 text-sm text-warm-ivory placeholder:text-forest-mist-light/50 focus:outline-none focus:border-sage focus:ring-1 focus:ring-sage transition-all resize-none"
                    />
                  </motion.div>

                  <motion.div variants={fieldVariants} className="pt-2 flex items-center gap-3">
                    <motion.button
                      type="submit"
                      disabled={status === "submitting"}
                      whileHover={prefersReducedMotion || status === "submitting" ? undefined : { y: -2 }}
                      whileTap={{ scale: 0.97 }}
                      className="bg-terracotta hover:bg-terracotta-hover disabled:opacity-60 disabled:cursor-not-allowed text-warm-ivory font-medium px-8 py-3.5 rounded-full transition-colors duration-300 shadow-sm hover:shadow-md flex items-center gap-2 min-w-[210px] justify-center"
                    >
                      {status === "submitting" ? (
                        <>
                          <Loader2 className="w-4 h-4 animate-spin" />
                          Sending...
                        </>
                      ) : (
                        "Reserve Your Consultation"
                      )}
                    </motion.button>
                    <motion.button
                      type="submit"
                      disabled={status === "submitting"}
                      aria-hidden="true"
                      tabIndex={-1}
                      whileHover={prefersReducedMotion ? undefined : { y: -2 }}
                      whileTap={{ scale: 0.9 }}
                      className="w-12 h-12 rounded-full border border-warm-ivory/20 hover:border-warm-ivory/40 disabled:opacity-60 text-warm-ivory flex items-center justify-center transition-colors duration-300"
                    >
                      <ArrowUpRight className="w-5 h-5" />
                    </motion.button>
                  </motion.div>
                </motion.form>
              </>
            )}
          </motion.div>

          {/* Side Image Display */}
          <motion.div
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.1, ease: EASE }}
            className="lg:col-span-5 relative min-h-[320px] lg:min-h-full rounded-brand overflow-hidden group"
          >
            <img
              src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=1000&auto=format&fit=crop"
              alt="Winnipeg real estate property preview"
              className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-deep-forest/70 via-deep-forest/10 to-transparent" />

            <div className="absolute top-6 right-6">
              <span className="inline-flex items-center gap-1.5 bg-deep-forest/80 backdrop-blur-md text-warm-ivory text-xs font-semibold px-4 py-2 rounded-full border border-warm-ivory/20 shadow-sm">
                <span className="w-1.5 h-1.5 rounded-full bg-sage" />
                Replies within 24 hours
              </span>
            </div>
          </motion.div>
        </div>

        {/* 3-Column Info Footer Block */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 pt-12">
          {[
            {
              icon: Phone,
              title: "Call & WhatsApp",
              lines: ["204-890-3689"],
              href: "tel:+12048903689",
            },
            {
              icon: Clock,
              title: "Working Hours",
              lines: ["Monday – Saturday: 8am – 6pm", "Sunday: By Appointment"],
              href: undefined,
            },
            {
              icon: Mail,
              title: "Write to Us",
              lines: ["Xiaoxi.chang@manitopia.ca"],
              href: "mailto:Xiaoxi.chang@manitopia.ca",
            },
          ].map((block, idx) => {
            const Icon = block.icon;
            const content = (
              <>
                <motion.div
                  whileHover={prefersReducedMotion ? undefined : { scale: 1.08 }}
                  transition={{ duration: 0.25, ease: EASE }}
                  className="w-12 h-12 rounded-full bg-warm-ivory/10 flex items-center justify-center text-sage"
                >
                  <Icon className="w-5 h-5" />
                </motion.div>
                <h4 className="font-heading text-lg font-normal text-warm-ivory">
                  {block.title}
                </h4>
                <div className="font-body text-xs sm:text-sm text-forest-mist-light space-y-1">
                  {block.lines.map((line) => (
                    <p key={line}>{line}</p>
                  ))}
                </div>
              </>
            );

            return (
              <motion.div
                key={block.title}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.5, delay: idx * 0.1, ease: EASE }}
                className="flex flex-col items-center text-center space-y-3"
              >
                {block.href ? (
                  <a
                    href={block.href}
                    className="flex flex-col items-center text-center space-y-3 rounded-brand focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sage p-2 -m-2 hover:opacity-80 transition-opacity"
                  >
                    {content}
                  </a>
                ) : (
                  content
                )}
              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
}