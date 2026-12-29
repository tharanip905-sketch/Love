"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import confetti from "canvas-confetti";
import { Gift, Heart, Sparkles } from "lucide-react";
import {
  ButterflySvg,
  PinkBow,
  RibbonSectionHeader,
  SakuraFlower,
} from "./Decorations";

export function SurpriseAndSecretSection() {
  const [surpriseRevealed, setSurpriseRevealed] = useState(false);

  const firePurpleConfetti = () => {
    confetti({
      particleCount: 75,
      spread: 85,
      origin: { y: 0.65 },
      colors: ["#7C3AED", "#A855F7", "#D8B4FE", "#FFFFFF", "#C084FC"],
    });
  };

  const handleSurpriseClick = () => {
    setSurpriseRevealed(true);
    firePurpleConfetti();
  };

  return (
    <section id="surprise" className="py-20 px-4 sm:px-6 relative z-20">
      <div className="max-w-6xl mx-auto">
        <RibbonSectionHeader
          eyebrow="Special Surprise"
          title="Unakkaga Oru Kutty Magic"
          subtitle="Keezha irukkura button-a press pannuna malargalum idhayangalum kotti oru sweet surprise varum."
        />

        <div className="glass-blush rounded-[36px] p-8 sm:p-12 text-center relative overflow-hidden">
          <div className="absolute top-6 left-6 opacity-70 pointer-events-none">
            <SakuraFlower className="w-10 h-10 animate-float-slow" />
          </div>
          <div className="absolute bottom-6 right-6 opacity-70 pointer-events-none">
            <ButterflySvg className="w-10 h-10" />
          </div>

          {!surpriseRevealed ? (
            <div className="max-w-md mx-auto py-4">
              <motion.div
                animate={{ y: [-5, 5, -5] }}
                transition={{ duration: 3, repeat: Infinity }}
                className="w-20 h-20 rounded-full bg-white border-2 border-[#C084FC] shadow-[0_0_24px_rgba(192,132,252,0.5)] flex items-center justify-center mx-auto mb-5"
              >
                <Gift className="w-9 h-9 text-[#7C3AED]" />
              </motion.div>
              <h3 className="font-cursive text-4xl sm:text-5xl text-white mb-3">
                Oru Sweet Surprise Kaathirukku...
              </h3>
              <p className="text-sm text-[#D8C5F2] mb-7">
                Unnoda velvet purple surprise bouquet &amp; anbu vaazhthu paarka click pannu.
              </p>
              <button
                type="button"
                onClick={handleSurpriseClick}
                className="inline-flex items-center gap-3 px-8 py-4 rounded-full bg-gradient-to-r from-[#7C3AED] via-[#A855F7] to-[#7C3AED] text-white font-bold text-base border border-white/25 shadow-[0_14px_32px_-6px_rgba(168,85,247,0.75)] hover:scale-105 transition-transform cursor-pointer"
              >
                <Sparkles className="w-5 h-5" />
                <span>Surprise Paarka Click Pannu</span>
                <Heart className="w-5 h-5 fill-white" />
              </button>
            </div>
          ) : (
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, type: "spring" }}
              className="max-w-2xl mx-auto py-4 relative"
            >
              <div className="flex items-center justify-center gap-3 mb-4">
                <motion.div
                  initial={{ scale: 0, rotate: -30 }}
                  animate={{ scale: 1, rotate: 0 }}
                  transition={{ delay: 0.1 }}
                >
                  <SakuraFlower className="w-10 h-10" />
                </motion.div>
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ delay: 0.2 }}
                >
                  <PinkBow className="w-14 h-10" />
                </motion.div>
                <motion.div
                  initial={{ scale: 0, rotate: 30 }}
                  animate={{ scale: 1, rotate: 0 }}
                  transition={{ delay: 0.3 }}
                >
                  <SakuraFlower className="w-10 h-10" />
                </motion.div>
              </div>

              <h3 className="font-cursive text-4xl sm:text-6xl text-white leading-tight drop-shadow-[0_4px_18px_rgba(168,85,247,0.55)]">
                Happiest Birthday, Healer! 🌸
              </h3>

              <p className="font-handwritten text-2xl sm:text-3xl text-[#F3E8FF] mt-4 leading-relaxed">
                “Nee dhan eppovum best—unnoda naatkal megam pola menmaiyagavum, mathappu pola velichamagavum, mudiyadha sirippu niraindhadhagavum irukkattum.”
              </p>

              <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
                <span className="px-4 py-1.5 rounded-full bg-white/15 border border-white/25 text-xs font-bold text-white">
                  🌸 Pookkal Mazhai
                </span>
                <span className="px-4 py-1.5 rounded-full bg-white/15 border border-white/25 text-xs font-bold text-white">
                  💗 Endrum Pokkisham
                </span>
                <span className="px-4 py-1.5 rounded-full bg-white/15 border border-white/25 text-xs font-bold text-white">
                  🎀 Iniya Ninaivugal
                </span>
              </div>

              <button
                type="button"
                onClick={firePurpleConfetti}
                className="mt-7 inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white text-[#3B1768] text-xs font-bold hover:bg-[#F3E8FF] cursor-pointer shadow"
              >
                <Sparkles className="w-3.5 h-3.5 text-[#9333EA]" />
                Innum Pookkal &amp; Hearts Podu
              </button>
            </motion.div>
          )}
        </div>
      </div>
    </section>
  );
}
