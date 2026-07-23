"use client";

import { motion } from "framer-motion";
import { ShieldCheck, HandCoins, History, Truck } from "lucide-react";
import Reveal from "./Reveal";
import AccentVideo from "./AccentVideo";
import { whyChooseUs } from "@/lib/site-data";

const icons = [ShieldCheck, HandCoins, History, Truck];

export default function WhyChooseUs() {
  return (
    <section id="why-us" className="relative bg-charcoal py-24 md:py-32 overflow-hidden">
      <div className="pointer-events-none absolute -top-20 left-1/2 -translate-x-1/2 h-[500px] w-[900px] rounded-full bg-blue/10 blur-[160px]" />

      <div className="relative mx-auto max-w-7xl px-5 md:px-8 grid lg:grid-cols-[1.1fr_0.9fr] gap-12 items-center">
        <Reveal className="max-w-2xl">
          <span className="label-mono text-amber text-sm font-semibold uppercase">
            Why Choose Us
          </span>
          <h2 className="font-display text-3xl md:text-4xl font-bold text-white mt-3">
            Not the cheapest sticker — the safest purchase
          </h2>
          <p className="text-white/55 mt-4 leading-relaxed">
            A lower price elsewhere often means unverified stock or no
            support after the sale. Our pricing reflects genuine products,
            real diagnostics, and a shop that will still be here when your
            warranty claim comes up.
          </p>
        </Reveal>

        <Reveal>
          <div className="relative aspect-[4/3] rounded-3xl overflow-hidden glow-frame-blue">
            <AccentVideo
              src="/video/accent-repair.mp4"
              poster="/video/accent-repair-poster.jpg"
              className="video-enhance absolute inset-0 h-full w-full object-cover"
            />
            <div className="absolute bottom-0 inset-x-0 p-5 bg-gradient-to-t from-charcoal/90 to-transparent">
              <span className="text-xs uppercase tracking-[0.15em] text-blue">
                In our workshop
              </span>
            </div>
          </div>
        </Reveal>
      </div>

      <div className="relative mx-auto max-w-7xl px-5 md:px-8">
        <div className="grid sm:grid-cols-2 gap-5 mt-12">
          {whyChooseUs.map((item, i) => {
            const Icon = icons[i];
            const isBlue = i % 2 === 1;
            return (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{ duration: 0.6, delay: i * 0.08 }}
                whileHover={{ y: -4 }}
                className="glass rounded-2xl p-6 flex gap-4"
              >
                <div
                  className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl text-charcoal shadow-[0_8px_20px_-8px_rgba(0,0,0,0.5)] ${
                    isBlue ? "bg-blue" : "bg-amber"
                  }`}
                >
                  <Icon size={20} />
                </div>
                <div>
                  <h3 className="font-display font-semibold text-white">
                    {item.title}
                  </h3>
                  <p className="text-sm text-white/55 mt-1.5 leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
