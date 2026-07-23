"use client";

import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";

export default function Hero() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [showText, setShowText] = useState(false);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    const tryPlay = () => video.play().catch(() => {});
    tryPlay();

    const timer = setTimeout(() => setShowText(true), 1800);
    return () => clearTimeout(timer);
  }, []);

  return (
    <section id="top" className="relative h-[100svh] min-h-[560px] overflow-hidden bg-black">
      <video
        ref={videoRef}
        src="/video/hero-film.mp4"
        poster="/video/hero-poster.jpg"
        autoPlay
        muted
        loop
        playsInline
        preload="auto"
        className="video-enhance absolute inset-0 h-full w-full object-cover"
      />

      <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/25 to-black/70" />

      <div className="relative z-10 h-full flex items-center justify-center">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={showText ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.9, ease: "easeOut" }}
          className="px-5 text-center"
        >
          <h1 className="font-display text-4xl sm:text-5xl md:text-6xl xl:text-7xl font-bold leading-[1.05] text-white [text-wrap:balance]">
            Kanpur&apos;s Most Trusted
            <br />
            <span className="text-gradient-amber">Laptop Destination</span>
          </h1>

          <div className="mt-9">
            <a
              href="#shop"
              className="inline-block rounded-full bg-amber px-8 py-3.5 text-sm font-semibold text-charcoal hover:bg-amber-2 transition-colors shadow-[0_0_40px_-8px_rgba(245,166,35,0.6)]"
            >
              Shop Now
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
