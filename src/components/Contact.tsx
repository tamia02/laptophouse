"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Phone, MessageCircle, Send, Briefcase } from "lucide-react";
import Reveal from "./Reveal";
import { business } from "@/lib/site-data";

export default function Contact() {
  const [submitted, setSubmitted] = useState(false);
  const [name, setName] = useState("");
  const [message, setMessage] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const waPrefill = encodeURIComponent(
    `Hi Laptop House, I'm ${name || "..."} — ${message || "I'd like an enquiry / quote."}`
  );

  return (
    <section id="contact" className="relative bg-charcoal-2 py-24 md:py-32 pb-32 lg:pb-32">
      <div className="mx-auto max-w-7xl px-5 md:px-8 grid lg:grid-cols-2 gap-10">
        <Reveal>
          <span className="label-mono text-amber text-sm font-semibold uppercase">
            Get in Touch
          </span>
          <h2 className="font-display text-3xl md:text-4xl font-bold text-white mt-3">
            Have a question? Need a quote?
          </h2>
          <p className="text-white/55 mt-4 leading-relaxed max-w-md">
            Reach us directly for quick answers, or send an enquiry below for
            bulk/corporate orders — we&apos;ll get back with a tailored quote.
          </p>

          <div className="mt-8 flex flex-col gap-4">
            <a
              href={`tel:${business.phoneHref}`}
              className="flex items-center gap-4 glass rounded-2xl p-5 hover:border-amber/30 transition-colors"
            >
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-amber/10 border border-amber/25 text-amber">
                <Phone size={18} />
              </div>
              <div>
                <div className="text-white font-medium">Call Us</div>
                <div className="text-white/50 text-sm">{business.phoneDisplay}</div>
              </div>
            </a>
            <a
              href={business.whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-4 glass rounded-2xl p-5 hover:border-amber/30 transition-colors"
            >
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#25D366]/10 border border-[#25D366]/30 text-[#25D366]">
                <MessageCircle size={18} />
              </div>
              <div>
                <div className="text-white font-medium">WhatsApp Enquiry</div>
                <div className="text-white/50 text-sm">Fastest response, chat now</div>
              </div>
            </a>
            <div className="flex items-center gap-4 glass rounded-2xl p-5">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue/10 border border-blue/30 text-blue">
                <Briefcase size={18} />
              </div>
              <div>
                <div className="text-white font-medium">Corporate / Bulk Orders</div>
                <div className="text-white/50 text-sm">Get a quote for office fleets</div>
              </div>
            </div>
          </div>
        </Reveal>

        <Reveal>
          <div className="glass rounded-3xl p-7 md:p-9">
            {submitted ? (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="flex flex-col items-center justify-center text-center h-full py-10"
              >
                <div className="flex h-14 w-14 items-center justify-center rounded-full bg-amber/15 border border-amber/30 text-amber mb-4">
                  <Send size={22} />
                </div>
                <h3 className="font-display text-xl font-bold text-white">
                  Thanks — send it on WhatsApp to finish
                </h3>
                <p className="text-white/55 text-sm mt-2 max-w-xs">
                  Tap below to open WhatsApp with your enquiry pre-filled so
                  we can respond right away.
                </p>
                <a
                  href={`${business.whatsappHref}?text=${waPrefill}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-6 flex items-center gap-2 rounded-full bg-[#25D366] px-6 py-3 text-sm font-semibold text-charcoal"
                >
                  <MessageCircle size={16} />
                  Open WhatsApp
                </a>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} className="flex flex-col gap-4">
                <h3 className="font-display text-lg font-bold text-white mb-1">
                  Send an Enquiry
                </h3>
                <div>
                  <label className="text-xs text-white/50 mb-1.5 block">
                    Your Name
                  </label>
                  <input
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full rounded-xl bg-white/5 border border-white/10 px-4 py-3 text-sm text-white placeholder:text-white/30 focus:outline-none focus:border-amber/50 transition-colors"
                    placeholder="Rohan Sharma"
                  />
                </div>
                <div>
                  <label className="text-xs text-white/50 mb-1.5 block">
                    Phone Number
                  </label>
                  <input
                    required
                    type="tel"
                    className="w-full rounded-xl bg-white/5 border border-white/10 px-4 py-3 text-sm text-white placeholder:text-white/30 focus:outline-none focus:border-amber/50 transition-colors"
                    placeholder="98765 43210"
                  />
                </div>
                <div>
                  <label className="text-xs text-white/50 mb-1.5 block">
                    What are you looking for?
                  </label>
                  <textarea
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    rows={3}
                    className="w-full rounded-xl bg-white/5 border border-white/10 px-4 py-3 text-sm text-white placeholder:text-white/30 focus:outline-none focus:border-amber/50 transition-colors resize-none"
                    placeholder="e.g. Gaming laptop under 80k, or a quote for 15 office laptops"
                  />
                </div>
                <button
                  type="submit"
                  className="mt-2 flex items-center justify-center gap-2 rounded-full bg-amber px-6 py-3.5 text-sm font-semibold text-charcoal hover:bg-amber-2 transition-colors"
                >
                  <Send size={16} />
                  Get a Quote
                </button>
              </form>
            )}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
