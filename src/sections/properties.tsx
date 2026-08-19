"use client";

import React, { useState } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { Bed, Bath, Maximize2, MapPin, Heart, ArrowUpRight } from "lucide-react";

interface Property {
  id: string;
  title: string;
  location: string;
  price: string;
  type: "Single Family" | "Condo / Townhouse" | "Acreages";
  status: "For Sale" | "Pending" | "Recently Sold";
  beds: number;
  baths: number;
  sqft: number;
  image: string;
  listedDate: string;
}

const propertiesData: Property[] = [
  {
    id: "1",
    title: "Light-Filled River Heights Character Home",
    location: "Academy Rd area, Winnipeg",
    price: "$589,900",
    type: "Single Family",
    status: "For Sale",
    beds: 4,
    baths: 2.5,
    sqft: 2150,
    image:
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=1200&auto=format&fit=crop",
    listedDate: "2 days ago",
  },
  {
    id: "2",
    title: "Modern Minimalist Condo in Tuxedo",
    location: "Wellington Cres, Winnipeg",
    price: "$425,000",
    type: "Condo / Townhouse",
    status: "For Sale",
    beds: 2,
    baths: 2,
    sqft: 1340,
    image:
      "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?q=80&w=1200&auto=format&fit=crop",
    listedDate: "1 week ago",
  },
  {
    id: "3",
    title: "Spacious Active Lifestyle Property",
    location: "St. Vital, Winnipeg",
    price: "$674,500",
    type: "Single Family",
    status: "Recently Sold",
    beds: 5,
    baths: 3.5,
    sqft: 2890,
    image:
      "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?q=80&w=1200&auto=format&fit=crop",
    listedDate: "Sold July 2026",
  },
];

// Was missing "Acreages" even though it's a valid Property type — the
// filter bar couldn't ever surface that category.
const categories = [
  "All Properties",
  "Single Family",
  "Condo / Townhouse",
  "Acreages",
] as const;

const EASE = [0.16, 1, 0.3, 1] as const;

export default function FeaturedProperties() {
  const prefersReducedMotion = useReducedMotion();
  const [activeCategory, setActiveCategory] = useState<string>("All Properties");
  const [favorites, setFavorites] = useState<Record<string, boolean>>({});

  const toggleFavorite = (id: string, e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setFavorites((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const filteredProperties = propertiesData.filter((property) => {
    if (activeCategory === "All Properties") return true;
    return property.type === activeCategory;
  });

  return (
    <section
      id="properties"
      className="w-full bg-deep-forest text-warm-ivory py-4 lg:py-6 px-6 lg:px-12 relative isolate overflow-visible"
    >
      {/* Background Atmosphere Elements */}
      <div className="absolute top-0 right-1/4 w-96 h-96 bg-sage/10 rounded-full blur-3xl pointer-events-none z-0" />
      <div className="absolute bottom-0 left-1/4 w-96 h-96 bg-terracotta/10 rounded-full blur-3xl pointer-events-none z-0" />

      <div className="max-w-7xl mx-auto relative z-10 flex flex-col items-center">

        {/* Section Tagline & Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, ease: EASE }}
          className="text-center max-w-2xl space-y-4"
        >
          <span className="text-xs font-semibold uppercase tracking-widest text-terracotta">
            Featured Opportunities
          </span>
          <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl tracking-tight text-warm-ivory">
            Explore Handpicked Winnipeg Homes
          </h2>
          <p className="font-body text-sm sm:text-base text-stone-light/80 font-normal leading-relaxed">
            Curated residences thoughtfully matched to active families,
            professionals, and seekers of quality living.
          </p>
        </motion.div>

        {/* Category Filter Pills */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.1, ease: EASE }}
          role="tablist"
          aria-label="Filter properties by type"
          className="flex flex-wrap items-center justify-center gap-3 mt-10 mb-14"
        >
          {categories.map((cat) => {
            const isActive = activeCategory === cat;
            return (
              <button
                key={cat}
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveCategory(cat)}
                className={`relative px-5 py-2.5 rounded-full text-xs sm:text-sm font-medium transition-all duration-300 border focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sage focus-visible:ring-offset-2 focus-visible:ring-offset-deep-forest ${
                  isActive
                    ? "border-terracotta text-warm-ivory bg-terracotta/20"
                    : "border-stone/30 text-stone-light/70 hover:border-stone/60 hover:text-warm-ivory"
                }`}
              >
                {cat}
                {isActive && (
                  <motion.div
                    layoutId="activePill"
                    className="absolute inset-0 bg-terracotta rounded-full -z-10"
                    transition={{ type: "spring", stiffness: 380, damping: 30 }}
                  />
                )}
              </button>
            );
          })}
        </motion.div>

        {/* Properties Card Grid */}
        <div className="w-full grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          <AnimatePresence mode="popLayout">
            {filteredProperties.length === 0 ? (
              <motion.div
                key="empty-state"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.4, ease: EASE }}
                className="col-span-full flex flex-col items-center gap-2 py-16 text-center"
              >
                <p className="text-warm-ivory font-medium">
                  No {activeCategory.toLowerCase()} listed right now.
                </p>
                <p className="text-sm text-stone-light/60">
                  New listings are added regularly — check back soon, or
                  reach out and jessica will let you know when one comes up.
                </p>
              </motion.div>
            ) : (
              filteredProperties.map((item, index) => (
                <motion.a
                  key={item.id}
                  href={`#property-${item.id}`}
                  layout
                  initial={{ opacity: 0, scale: 0.95, y: 20 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.95, y: 20 }}
                  transition={{ duration: 0.5, delay: index * 0.08, ease: EASE }}
                  whileHover={prefersReducedMotion ? undefined : { y: -6 }}
                  className="group bg-deep-forest-hover border border-stone/20 rounded-brand overflow-hidden flex flex-col justify-between hover:border-stone/40 transition-all duration-300 shadow-lg hover:shadow-2xl hover:shadow-black/30 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sage"
                >
                  {/* Top Image Container */}
                  <div>
                    <div className="relative aspect-[16/10] w-full overflow-hidden bg-stone/10">
                      <img
                        src={item.image}
                        alt={item.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
                      />

                      <div className="absolute inset-0 bg-gradient-to-t from-deep-forest-hover via-transparent to-transparent opacity-80" />

                      {/* Status Badge */}
                      <div className="absolute top-4 left-4 flex gap-2">
                        <span className="bg-deep-forest/80 backdrop-blur-md border border-stone/30 text-warm-ivory text-[11px] font-semibold px-3 py-1 rounded-full uppercase tracking-wider">
                          {item.status}
                        </span>
                      </div>

                      {/* Favorite Button */}
                      <motion.button
                        onClick={(e) => toggleFavorite(item.id, e)}
                        whileTap={{ scale: 0.85 }}
                        aria-label={
                          favorites[item.id] ? "Remove from saved homes" : "Save property"
                        }
                        aria-pressed={!!favorites[item.id]}
                        className="absolute top-4 right-4 p-2.5 rounded-full bg-deep-forest/70 backdrop-blur-md border border-stone/30 text-warm-ivory hover:scale-110 transition-transform focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sage"
                      >
                        <motion.span
                          animate={
                            favorites[item.id] && !prefersReducedMotion
                              ? { scale: [1, 1.35, 1] }
                              : { scale: 1 }
                          }
                          transition={{ duration: 0.35, ease: EASE }}
                          className="block"
                        >
                          <Heart
                            className={`w-4 h-4 transition-colors ${
                              favorites[item.id]
                                ? "fill-terracotta text-terracotta"
                                : "text-warm-ivory"
                            }`}
                          />
                        </motion.span>
                      </motion.button>

                      {/* Price Overlay */}
                      <div className="absolute bottom-3 left-4">
                        <span className="font-heading text-2xl font-medium text-warm-ivory drop-shadow-md">
                          {item.price}
                        </span>
                      </div>

                      {/* View Details affordance — appears on hover/focus
                          so it's clear the whole card is a link, not just
                          decoration */}
                      <div className="absolute bottom-3 right-4 flex items-center gap-1.5 text-xs font-medium text-warm-ivory opacity-0 translate-y-1 group-hover:opacity-100 group-hover:translate-y-0 group-focus-visible:opacity-100 group-focus-visible:translate-y-0 transition-all duration-300">
                        View details
                        <ArrowUpRight className="w-3.5 h-3.5" />
                      </div>
                    </div>

                    {/* Card Content Details */}
                    <div className="p-6 space-y-4">
                      <span className="text-xs font-semibold text-sage uppercase tracking-wider">
                        {item.type}
                      </span>
                      <h3 className="font-heading text-xl text-warm-ivory line-clamp-1 group-hover:text-sage transition-colors">
                        {item.title}
                      </h3>
                      <div className="flex items-center gap-1.5 text-xs text-stone-light/70">
                        <MapPin className="w-3.5 h-3.5 text-sage" />
                        <span>{item.location}</span>
                      </div>

                      {/* Bed/Bath/Sqft Specs */}
                      <div className="pt-2 border-t border-stone/15 flex items-center justify-between text-xs text-stone-light/80 font-medium">
                        <div className="flex items-center gap-1.5">
                          <Bed className="w-4 h-4 text-forest-mist-light" />
                          <span>{item.beds} Beds</span>
                        </div>
                        <div className="flex items-center gap-1.5">
                          <Bath className="w-4 h-4 text-forest-mist-light" />
                          <span>{item.baths} Baths</span>
                        </div>
                        <div className="flex items-center gap-1.5">
                          <Maximize2 className="w-4 h-4 text-forest-mist-light" />
                          <span>{item.sqft.toLocaleString()} SqFt</span>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Card Footer Agent & Date Bar */}
                  <div className="px-6 py-4 bg-deep-forest/60 border-t border-stone/10 flex items-center justify-between">
                    <div className="flex items-center gap-2.5">
                      <div className="w-7 h-7 rounded-full bg-stone/30 overflow-hidden border border-stone/40">
                        <img
                          src="/user1.jpg"
                          alt="Jessica chang"
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <span className="text-xs font-medium text-warm-ivory">Jessica Chang</span>
                    </div>
                    <span className="text-[11px] text-stone-light/50 font-normal">
                      {item.listedDate}
                    </span>
                  </div>
                </motion.a>
              ))
            )}
          </AnimatePresence>
        </div>

        {/* Bottom Call to Action Button */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.3, ease: EASE }}
          className="mt-16"
        >
          <motion.a
            href="#contact"
            whileHover={prefersReducedMotion ? undefined : { y: -2 }}
            whileTap={{ scale: 0.97 }}
            className="inline-flex items-center gap-2 bg-terracotta hover:bg-terracotta-hover text-warm-ivory font-medium px-8 py-3.5 rounded-brand transition-colors duration-300 shadow-md hover:shadow-lg"
          >
            View All Listings
            <ArrowUpRight className="w-4 h-4" />
          </motion.a>
        </motion.div>

      </div>
    </section>
  );
}