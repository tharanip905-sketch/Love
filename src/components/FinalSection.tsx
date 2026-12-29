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
      colors: ["#7C3AED", "#A855F7", "#D8B4FE", "#FFFFFF"],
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
          className="rounded-[40px] bg-gradient-to-br from-[#34145D]/95 via-[#240D42]/95 to-[#160829]/95 border-2 border-white/25 shadow-[0_24px_70px_-15px_rgba(7,2,16,0.85)] p-8 sm:p-14 text-center relative"
        >
          <div className="flex items-center justify-center gap-4 mb-5">
            <SakuraFlower className="w-8 h-8 opacity-90" />
            <PinkBow className="w-12 h-9" />
            <ButterflySvg className="w-9 h-9" />
          </div>

          <h2 className="font-cursive text-4xl sm:text-6xl text-white leading-snug drop-shadow-[0_4px_18px_rgba(168,85,247,0.5)]">
            Vaazhkai chinna chinna nimishangalaal aanadhu, indha ninaivugal dhan adhai azhagakkudhu. 💗
          </h2>

          <p className="mt-4 text-sm sm:text-base text-[#D8C5F2] max-w-lg mx-auto">
            Healer-kkaga uruvaakkiya ovvoru Polaroid, birthday wish, matrum kaiyeluthu kadithathaiyum paathadhuku romba nandri.
          </p>

          <div className="mt-9 flex flex-wrap items-center justify-center gap-4">
            <button
              type="button"
              onClick={handleReliveClick}
              className="inline-flex items-center gap-2.5 px-8 py-4 rounded-full bg-white text-[#3B1768] font-bold text-base shadow-[0_14px_34px_-6px_rgba(192,132,252,0.55)] hover:bg-[#F3E8FF] hover:-translate-y-0.5 transition-all cursor-pointer"
            >
              <RotateCcw className="w-4 h-4 text-[#7C3AED]" />
              <span>Ellaa Ninaivaiyum Meendum Paaru</span>
              <Sparkles className="w-4 h-4 text-[#9333EA]" />
            </button>
          </div>

          <div className="mt-10 pt-6 border-t border-white/15 flex items-center justify-center gap-2 text-xs font-semibold text-[#D8C5F2]">
            <span>Dark purple &amp; white-la</span>
            <Heart className="w-3.5 h-3.5 text-[#C084FC] fill-[#C084FC]" />
            <span>anbudan seydhadhu · Browser-la safe-aa save aagirukku</span>
          </div>
        </motion.div>
      </div>
    </footer>
  );
}
