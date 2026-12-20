"use client";

import React from "react";
import { motion } from "framer-motion";
import confetti from "canvas-confetti";
import { Heart, RotateCcw, Sparkles } from "lucide-react";
import { ButterflySvg, PinkBow, SakuraFlower } from "./Decorations";

export function FinalSection({ onRelive }: { onRelive: () => void }) {
  const handleReliveClick = () => {
    confetti({
      particleCount: 65,
      spread: 90,
      origin: { y: 0.7 },
      colors: ["#FFD6E5", "#F8BFD4", "#E98BAF", "#FFFFFF"],
    });
    onRelive();
  };

  return (
    <footer className="py-24 px-4 sm:px-6 relative z-20 overflow-hidden">
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7 }}
          className="rounded-[40px] bg-gradient-to-br from-white/90 via-[#FFF0F5]/95 to-[#FFD6E5]/85 border-2 border-white shadow-[0_24px_60px_-15px_rgba(233,139,175,0.45)] p-8 sm:p-14 text-center relative"
        >
          <div className="flex items-center justify-center gap-4 mb-5">
            <SakuraFlower className="w-8 h-8 opacity-80" />
            <PinkBow className="w-12 h-9" />
            <ButterflySvg className="w-9 h-9" />
          </div>

          <h2 className="font-cursive text-4xl sm:text-6xl text-[#6A2B46] leading-snug">
            Life is made of little moments, and these memories make it beautiful. 💗
          </h2>

          <p className="mt-4 text-sm sm:text-base text-[#8B556B] max-w-lg mx-auto">
            Thank you for wandering through every Polaroid, timeline ribbon, and handwritten note inside My Little World.
          </p>

          <div className="mt-9 flex flex-wrap items-center justify-center gap-4">
            <button
              type="button"
              onClick={handleReliveClick}
              className="inline-flex items-center gap-2.5 px-8 py-4 rounded-full bg-gradient-to-r from-[#E98BAF] via-[#F2A6C3] to-[#E98BAF] text-white font-bold text-base shadow-[0_14px_30px_-6px_rgba(233,139,175,0.7)] hover:-translate-y-0.5 transition-all cursor-pointer"
            >
              <RotateCcw className="w-4 h-4" />
              <span>Relive Every Memory</span>
              <Sparkles className="w-4 h-4" />
            </button>
          </div>

          <div className="mt-10 pt-6 border-t border-[#F8BFD4]/50 flex items-center justify-center gap-2 text-xs font-semibold text-[#9A5B74]">
            <span>Crafted with</span>
            <Heart className="w-3.5 h-3.5 text-[#E98BAF] fill-[#E98BAF]" />
            <span>in pastel pink & white · Saved persistently in your browser</span>
          </div>
        </motion.div>
      </div>
    </footer>
  );
}
