"use client";

import { useRef } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { Laptop, Mouse, Wrench, Layers, ArrowRight } from "lucide-react";
import Reveal from "./Reveal";
import AccentVideo from "./AccentVideo";
import { categories } from "@/lib/site-data";

const icons = { laptop: Laptop, mouse: Mouse, wrench: Wrench, layers: Layers };

function TiltCard({ item }: { item: (typeof categories)[number] }) {
  const ref = useRef<HTMLDivElement>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const rotateX = useSpring(useTransform(y, [-0.5, 0.5], [10, -10]), {
    stiffness: 200,
    damping: 20,
  });
  const rotateY = useSpring(useTransform(x, [-0.5, 0.5], [-10, 10]), {
    stiffness: 200,
    damping: 20,
  });

  const handleMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = ref.current?.getBoundingClientRect();
    if (!rect) return;
    x.set((e.clientX - rect.left) / rect.width - 0.5);
    y.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  const handleLeave = () => {
    x.set(0);
    y.set(0);
  };

  const Icon = icons[item.icon as keyof typeof icons];

  return (
    <motion.div
      ref={ref}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
      whileHover={{ scale: 1.03 }}
      className="group relative glass rounded-3xl p-7 cursor-pointer overflow-hidden"
    >
      <div
        className="pointer-events-none absolute -top-10 -right-10 h-32 w-32 rounded-full bg-amber/0 group-hover:bg-amber/25 blur-3xl transition-all duration-500"
        style={{ transform: "translateZ(20px)" }}
      />
      <div style={{ transform: "translateZ(40px)" }}>
        <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-amber text-charcoal shadow-[0_8px_24px_-8px_rgba(245,166,35,0.6)]">
          <Icon size={22} />
        </div>
        <h3 className="font-display text-lg font-semibold text-white mt-5">
          {item.title}
        </h3>
        <p className="font-hindi text-xs text-white/40 mt-0.5">{item.titleHi}</p>
        <p className="text-sm text-white/55 mt-3 leading-relaxed">{item.desc}</p>

        <div className="mt-5 flex items-center gap-1.5 text-sm font-semibold text-amber">
          View range
          <ArrowRight
            size={15}
            className="transition-transform group-hover:translate-x-1"
          />
        </div>
      </div>
    </motion.div>
  );
}

export default function Categories() {
  return (
    <section id="shop" className="relative bg-charcoal-2 py-24 md:py-32 overflow-hidden">
      <div className="mx-auto max-w-7xl px-5 md:px-8 grid lg:grid-cols-[1fr_1.1fr] gap-12 items-center">
        <Reveal>
          <span className="label-mono text-amber text-sm font-semibold uppercase">
            Shop by Category
          </span>
          <h2 className="font-display text-3xl md:text-4xl font-bold text-white mt-3">
            Abundant options, every category
          </h2>
          <p className="text-white/55 mt-4 max-w-md leading-relaxed">
            Every laptop that leaves our counter is genuine down to the last
            component — new stock, certified parts, no shortcuts.
          </p>
        </Reveal>

        <Reveal>
          <div className="relative aspect-video rounded-3xl overflow-hidden glow-frame">
            <AccentVideo
              src="/video/accent-explode.mp4"
              poster="/video/accent-explode-poster.jpg"
              className="video-enhance absolute inset-0 h-full w-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-charcoal-2/50 via-transparent to-transparent" />
          </div>
        </Reveal>
      </div>

      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5 mt-14">
          {categories.map((item) => (
            <TiltCard key={item.title} item={item} />
          ))}
        </div>
      </div>
    </section>
  );
}
