"use client";

import React from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ButterflySvg, PinkBow, SakuraFlower } from "./Decorations";

export function LoadingCurtain({ isVisible }: { isVisible: boolean }) {
  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, scale: 1.03 }}
          transition={{ duration: 0.7, ease: "easeInOut" }}
          className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-gradient-to-br from-[#10051D] via-[#220D3E] to-[#34145D] px-6"
        >
          <div className="relative flex flex-col items-center text-center">
            <motion.div
              animate={{ y: [-6, 6, -6], rotate: [-4, 4, -4] }}
              transition={{ duration: 2.4, repeat: Infinity, ease: "easeInOut" }}
              className="mb-4 relative"
            >
              <PinkBow className="w-24 h-16 drop-shadow-[0_8px_20px_rgba(168,85,247,0.55)]" />
              <motion.div
                animate={{ x: [0, 8, 0], y: [0, -8, 0] }}
                transition={{ duration: 1.8, repeat: Infinity }}
                className="absolute -top-4 -right-6"
              >
                <ButterflySvg className="w-9 h-9" />
              </motion.div>
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 6, repeat: Infinity, ease: "linear" }}
                className="absolute -bottom-2 -left-5"
              >
                <SakuraFlower className="w-7 h-7" />
              </motion.div>
            </motion.div>

            <motion.h2
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.15 }}
              className="font-cursive text-5xl sm:text-6xl text-white mb-2 drop-shadow-[0_4px_18px_rgba(192,132,252,0.5)]"
            >
              Happiest Birthday Healer
            </motion.h2>
            <p className="text-sm text-[#E9D5FF] tracking-wide font-medium mb-6">
              Unnoda birthday memory scrapbook open aagudhu... 🎂
            </p>

            <div className="w-56 h-2 rounded-full bg-[#190930] border border-[#C084FC]/50 overflow-hidden shadow-inner">
              <motion.div
                initial={{ width: "0%" }}
                animate={{ width: "100%" }}
                transition={{ duration: 1.15, ease: "easeInOut" }}
                className="h-full rounded-full bg-gradient-to-r from-[#7C3AED] via-[#C084FC] to-[#FFFFFF]"
              />
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
