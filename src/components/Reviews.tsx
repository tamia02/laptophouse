"use client";

import { useState, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Star, ChevronLeft, ChevronRight, Quote } from "lucide-react";
import Reveal from "./Reveal";
import { business, reviews } from "@/lib/site-data";

export default function Reviews() {
  const [index, setIndex] = useState(0);

  const next = useCallback(() => setIndex((i) => (i + 1) % reviews.length), []);
  const prev = () => setIndex((i) => (i - 1 + reviews.length) % reviews.length);

  useEffect(() => {
    const id = setInterval(next, 5500);
    return () => clearInterval(id);
  }, [next]);

  return (
    <section id="reviews" className="relative bg-charcoal-2 py-24 md:py-32">
      <div className="mx-auto max-w-5xl px-5 md:px-8 text-center">
        <Reveal>
          <span className="label-mono text-amber text-sm font-semibold uppercase">
            Customer Reviews
          </span>
          <h2 className="font-display text-3xl md:text-4xl font-bold text-white mt-3">
            What Kanpur says about us
          </h2>

          <div className="mt-6 inline-flex items-center gap-3 rounded-full glass-amber px-6 py-3">
            <div className="flex gap-0.5">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star key={i} size={16} className="fill-amber text-amber" />
              ))}
            </div>
            <span className="font-display font-bold text-white">
              {business.rating}
            </span>
            <span className="text-white/50 text-sm">
              from {business.reviewCount.toLocaleString("en-IN")}+ Google reviews
            </span>
          </div>
        </Reveal>

        <div className="relative mt-14 h-[240px] sm:h-[200px]">
          <Quote className="absolute left-1/2 -translate-x-1/2 -top-4 text-amber/15" size={64} />
          <AnimatePresence mode="wait">
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -16 }}
              transition={{ duration: 0.45 }}
              className="relative glass rounded-3xl px-6 py-8 sm:px-12 sm:py-10"
            >
              <p className="text-white/80 text-lg leading-relaxed">
                &ldquo;{reviews[index].text}&rdquo;
              </p>
              <div className="mt-5 flex items-center justify-center gap-2">
                <span className="font-display font-semibold text-white">
                  {reviews[index].name}
                </span>
                <span className="flex gap-0.5">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star key={i} size={12} className="fill-amber text-amber" />
                  ))}
                </span>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        <div className="flex items-center justify-center gap-4 mt-8">
          <button
            onClick={prev}
            aria-label="Previous review"
            className="flex h-10 w-10 items-center justify-center rounded-full border border-white/15 text-white/60 hover:text-amber hover:border-amber/40 transition-colors"
          >
            <ChevronLeft size={18} />
          </button>
          <div className="flex gap-2">
            {reviews.map((_, i) => (
              <button
                key={i}
                onClick={() => setIndex(i)}
                aria-label={`Go to review ${i + 1}`}
                className={`h-1.5 rounded-full transition-all ${
                  i === index ? "w-6 bg-amber" : "w-1.5 bg-white/20"
                }`}
              />
            ))}
          </div>
          <button
            onClick={next}
            aria-label="Next review"
            className="flex h-10 w-10 items-center justify-center rounded-full border border-white/15 text-white/60 hover:text-amber hover:border-amber/40 transition-colors"
          >
            <ChevronRight size={18} />
          </button>
        </div>
      </div>
    </section>
  );
}
