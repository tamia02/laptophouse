"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, Phone, MapPin } from "lucide-react";
import { business } from "@/lib/site-data";

const links = [
  { href: "#about", label: "About" },
  { href: "#shop", label: "Shop" },
  { href: "#why-us", label: "Why Us" },
  { href: "#reviews", label: "Reviews" },
  { href: "#visit", label: "Visit" },
  { href: "#contact", label: "Contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? "glass border-b border-white/5 py-3" : "py-5"
      }`}
    >
      <nav className="mx-auto max-w-7xl px-5 md:px-8 flex items-center justify-between">
        <a href="#top" className="flex flex-col leading-none group">
          <span className="font-display text-xl md:text-2xl font-bold tracking-tight text-white">
            Laptop <span className="text-gradient-amber">House</span>
          </span>
          <span className="font-hindi text-[11px] md:text-xs text-white/50 tracking-wide">
            लैपटॉप हाउस
          </span>
        </a>

        <div className="hidden lg:flex items-center gap-8">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="text-sm text-white/70 hover:text-amber transition-colors"
            >
              {l.label}
            </a>
          ))}
        </div>

        <div className="hidden lg:flex items-center gap-3">
          <a
            href={business.address.mapsHref}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1.5 text-sm text-white/70 hover:text-white transition-colors"
          >
            <MapPin size={15} />
            Directions
          </a>
          <a
            href={`tel:${business.phoneHref}`}
            className="flex items-center gap-2 rounded-full bg-amber px-5 py-2.5 text-sm font-semibold text-charcoal hover:bg-amber-2 transition-colors"
          >
            <Phone size={15} />
            Call Now
          </a>
        </div>

        <button
          className="lg:hidden text-white p-2"
          onClick={() => setOpen((o) => !o)}
          aria-label="Toggle menu"
        >
          {open ? <X size={24} /> : <Menu size={24} />}
        </button>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="lg:hidden overflow-hidden glass border-t border-white/5 mt-4"
          >
            <div className="flex flex-col gap-1 px-5 py-4">
              {links.map((l) => (
                <a
                  key={l.href}
                  href={l.href}
                  onClick={() => setOpen(false)}
                  className="py-3 text-white/80 hover:text-amber border-b border-white/5 last:border-none"
                >
                  {l.label}
                </a>
              ))}
              <a
                href={`tel:${business.phoneHref}`}
                className="mt-3 flex items-center justify-center gap-2 rounded-full bg-amber px-5 py-3 text-sm font-semibold text-charcoal"
              >
                <Phone size={15} />
                Call Now
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
