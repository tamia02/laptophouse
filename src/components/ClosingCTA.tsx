"use client";

import { Phone, MapPin, MessageCircle } from "lucide-react";
import { motion } from "framer-motion";
import AccentVideo from "./AccentVideo";
import Reveal from "./Reveal";
import { business } from "@/lib/site-data";

export default function ClosingCTA() {
  return (
    <section className="relative h-[70vh] min-h-[520px] overflow-hidden bg-charcoal">
      <AccentVideo
        src="/video/accent-closing.mp4"
        poster="/video/accent-closing-poster.jpg"
        className="video-enhance absolute inset-0 h-full w-full object-cover"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-charcoal via-charcoal/60 to-charcoal/40" />

      <div className="relative z-10 h-full flex items-center">
        <div className="mx-auto max-w-7xl w-full px-5 md:px-8 text-center">
          <Reveal>
            <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-bold text-white [text-wrap:balance]">
              If the website looks this good,
              <br className="hidden md:block" /> imagine the store.
            </h2>
            <p className="text-white/60 mt-4 max-w-xl mx-auto">
              Come see for yourself — Somdutt Plaza, Civil Lines. Or reach us
              right now.
            </p>
          </Reveal>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.15 }}
            className="mt-9 flex flex-wrap items-center justify-center gap-4"
          >
            <a
              href={`tel:${business.phoneHref}`}
              className="flex items-center gap-2 rounded-full bg-amber px-7 py-3.5 text-sm font-semibold text-charcoal hover:bg-amber-2 transition-colors shadow-[0_0_40px_-8px_rgba(245,166,35,0.6)]"
            >
              <Phone size={16} />
              Call Now
            </a>
            <a
              href={business.whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 rounded-full bg-[#25D366] px-7 py-3.5 text-sm font-semibold text-charcoal hover:brightness-95 transition-all"
            >
              <MessageCircle size={16} />
              WhatsApp
            </a>
            <a
              href={business.address.mapsHref}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 rounded-full border border-white/25 px-7 py-3.5 text-sm font-semibold text-white hover:bg-white/10 transition-colors"
            >
              <MapPin size={16} />
              Get Directions
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
