"use client";

import React from "react";
import { motion } from "framer-motion";
import { ArrowDown, Heart, Sparkles } from "lucide-react";
import { PhotoMemory } from "@/types/memory";
import { ButterflySvg, PinkBow, SakuraFlower } from "./Decorations";

export function WelcomeHero({
  featuredPhotos,
  onExplore,
}: {
  featuredPhotos: PhotoMemory[];
  onExplore: () => void;
}) {
  const previewA = featuredPhotos[0] ?? {
    src: "/images/cherry-blossoms.jpg",
    title: "Spring Petals",
    date: "March 18, 2025",
  };
  const previewB = featuredPhotos[1] ?? {
    src: "/images/pink-macarons.jpg",
    title: "Rose Lattes",
    date: "April 06, 2025",
  };
  const previewC = featuredPhotos[2] ?? {
    src: "/images/polaroid-picnic.jpg",
    title: "Meadow Picnic",
    date: "May 14, 2025",
  };

  return (
    <section
      id="welcome"
      className="relative min-h-screen flex items-center pt-28 pb-16 px-4 sm:px-6 overflow-hidden"
    >
      {/* Dreamy dark purple & amethyst glow blobs */}
      <div
        className="absolute -top-24 -left-24 w-96 h-96 rounded-full bg-[#7C3AED]/30 blur-3xl pointer-events-none"
        aria-hidden="true"
      />
      <div
        className="absolute top-1/3 -right-24 w-[28rem] h-[28rem] rounded-full bg-[#A855F7]/25 blur-3xl pointer-events-none"
        aria-hidden="true"
      />

      <div className="max-w-6xl mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center relative z-20">
        {/* Left column: Greeting & CTA */}
        <motion.div
          initial={{ opacity: 0, y: 32 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.85, ease: "easeOut" }}
          className="lg:col-span-6 text-center lg:text-left"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.15, duration: 0.5 }}
            className="inline-flex items-center gap-2.5 px-4 py-2 rounded-full glass-pink mb-6"
          >
            <PinkBow className="w-6 h-4" />
            <span className="text-xs sm:text-sm font-semibold tracking-wider uppercase text-[#F3E8FF]">
              Ulagathulaye Best Person-ku 💜
            </span>
            <Heart className="w-3.5 h-3.5 text-[#E9D5FF] fill-[#E9D5FF]" />
          </motion.div>

          <div className="relative inline-block">
            <motion.div
              animate={{ y: [-5, 5, -5], x: [0, 5, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
              className="hidden sm:block absolute -top-9 -right-10"
            >
              <ButterflySvg className="w-11 h-11" />
            </motion.div>

            <h1 className="font-cursive text-5xl sm:text-6xl md:text-7xl text-white leading-[1.12] drop-shadow-[0_4px_22px_rgba(168,85,247,0.65)]">
              Happiest Birthday Healer 🎀
            </h1>
          </div>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.7 }}
            className="mt-5 text-lg sm:text-xl text-[#F3E8FF] font-medium max-w-xl mx-auto lg:mx-0 leading-relaxed"
          >
            Alagana ninaivugal niraindha oru kutty ulagam — innaikum eppovum unna kondadrom, Healer. 💜
          </motion.p>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.42, duration: 0.7 }}
            className="mt-3 text-sm sm:text-base text-[#D2BFEF] max-w-lg mx-auto lg:mx-0 leading-relaxed"
          >
            Pookkal, Polaroid photos, manasuku nerukkamaana vaarthaigal, apram dark purple &amp; white ribbons-la katti vecha iniya naatkal.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.55, duration: 0.6 }}
            className="mt-9 flex flex-wrap items-center justify-center lg:justify-start gap-4"
          >
            <button
              type="button"
              onClick={onExplore}
              className="group relative inline-flex items-center gap-3 px-8 py-4 rounded-full bg-gradient-to-r from-[#7C3AED] via-[#A855F7] to-[#7C3AED] bg-[length:200%_auto] hover:bg-right text-white font-bold text-base border border-white/25 shadow-[0_14px_34px_-6px_rgba(168,85,247,0.65)] hover:shadow-[0_18px_40px_-4px_rgba(192,132,252,0.8)] hover:-translate-y-0.5 active:translate-y-0 transition-all duration-300 cursor-pointer"
            >
              <Sparkles className="w-4 h-4 transition-transform group-hover:rotate-12" />
              <span>Namma Ninaivugalai Paaru</span>
              <ArrowDown className="w-4 h-4 transition-transform group-hover:translate-y-1" />
            </button>

            <a
              href="#birthday"
              className="inline-flex items-center gap-2 px-6 py-4 rounded-full bg-white text-[#3F1F61] font-bold text-sm shadow-lg hover:bg-[#F3E8FF] hover:-translate-y-0.5 transition-all"
            >
              <Heart className="w-4 h-4 text-[#9333EA] fill-[#E9D5FF]" />
              Birthday Wishes 🎂
            </a>
          </motion.div>

          {/* Mini stats / scrapbook badges */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.72 }}
            className="mt-10 flex flex-wrap items-center justify-center lg:justify-start gap-5 text-xs font-semibold text-[#D8C5F2]"
          >
            <span className="inline-flex items-center gap-1.5">
              <SakuraFlower className="w-4 h-4" />
              6 Special Pakkangal
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Heart className="w-3.5 h-3.5 text-[#C084FC] fill-[#C084FC]" />
              {featuredPhotos.length} Saved Polaroids
            </span>
            <span className="inline-flex items-center gap-1.5">
              <PinkBow className="w-5 h-4" />
              Endrum Pokkisham
            </span>
          </motion.div>
        </motion.div>

        {/* Right column: Floating Polaroid Scrapbook Collage */}
        <motion.div
          initial={{ opacity: 0, scale: 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.9, delay: 0.25 }}
          className="lg:col-span-6 relative h-[430px] sm:h-[490px] flex items-center justify-center"
        >
          {/* Dark purple glassmorphic halo backdrop */}
          <div className="absolute w-72 h-72 sm:w-96 sm:h-96 rounded-full bg-[#3B1768]/55 border-2 border-[#E9D5FF]/30 shadow-[0_20px_70px_rgba(168,85,247,0.38)] backdrop-blur-md" />

          {/* Floating butterflies and hearts */}
          <motion.div
            animate={{ y: [-10, 10, -10], rotate: [-4, 6, -4] }}
            transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut" }}
            className="absolute top-6 left-6 sm:left-10 z-30"
          >
            <ButterflySvg className="w-10 h-10" />
          </motion.div>

          <motion.div
            animate={{ y: [8, -8, 8], scale: [1, 1.12, 1] }}
            transition={{ duration: 3.4, repeat: Infinity, ease: "easeInOut" }}
            className="absolute bottom-8 right-6 sm:right-10 z-30"
          >
            <Heart className="w-9 h-9 text-[#E9D5FF] fill-[#A855F7] drop-shadow-md" />
          </motion.div>

          {/* Left back Polaroid */}
          <motion.div
            animate={{ y: [-6, 6, -6] }}
            transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
            className="polaroid-frame w-44 sm:w-52 absolute left-2 sm:left-8 top-10 -rotate-12 z-10"
          >
            <div className="washi-tape h-4 w-16 rounded-sm mx-auto -mt-5 mb-2 rotate-3" />
            <div className="aspect-[4/5] rounded-xl overflow-hidden bg-[#F3E8FF]">
              <img
                src={previewB.src}
                alt={previewB.title}
                className="w-full h-full object-cover"
              />
            </div>
            <p className="font-handwritten text-lg text-[#3B1768] text-center mt-2 truncate">
              {previewB.title}
            </p>
          </motion.div>

          {/* Right back Polaroid */}
          <motion.div
            animate={{ y: [7, -7, 7] }}
            transition={{ duration: 5.5, repeat: Infinity, ease: "easeInOut" }}
            className="polaroid-frame w-44 sm:w-52 absolute right-2 sm:right-8 bottom-8 rotate-12 z-10"
          >
            <div className="washi-tape h-4 w-16 rounded-sm mx-auto -mt-5 mb-2 -rotate-2" />
            <div className="aspect-[4/5] rounded-xl overflow-hidden bg-[#F3E8FF]">
              <img
                src={previewC.src}
                alt={previewC.title}
                className="w-full h-full object-cover"
              />
            </div>
            <p className="font-handwritten text-lg text-[#3B1768] text-center mt-2 truncate">
              {previewC.title}
            </p>
          </motion.div>

          {/* Center featured Polaroid */}
          <motion.div
            whileHover={{ scale: 1.04, rotate: 0 }}
            className="polaroid-frame w-56 sm:w-64 relative -rotate-2 z-20"
          >
            <div className="flex justify-center -mt-6 mb-1.5">
              <PinkBow className="w-12 h-8 drop-shadow-sm" />
            </div>
            <div className="aspect-[4/5] rounded-xl overflow-hidden bg-[#F3E8FF]">
              <img
                src={previewA.src}
                alt={previewA.title}
                className="w-full h-full object-cover"
              />
            </div>
            <div className="mt-3 text-center">
              <p className="font-handwritten text-2xl text-[#3B1768] leading-tight">
                {previewA.title}
              </p>
              <p className="text-[11px] font-semibold text-[#7C3AED] tracking-wide mt-0.5">
                {previewA.date} 💗
              </p>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
