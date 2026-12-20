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
          className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-gradient-to-br from-[#FFF0F5] via-[#FFFFFF] to-[#FFD6E5] px-6"
        >
          <div className="relative flex flex-col items-center text-center">
            <motion.div
              animate={{ y: [-6, 6, -6], rotate: [-4, 4, -4] }}
              transition={{ duration: 2.4, repeat: Infinity, ease: "easeInOut" }}
              className="mb-4 relative"
            >
              <PinkBow className="w-24 h-16 drop-shadow-[0_8px_16px_rgba(233,139,175,0.45)]" />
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
              className="font-cursive text-5xl sm:text-6xl text-[#7A3552] mb-2"
            >
              My Little World
            </motion.h2>
            <p className="text-sm text-[#8B556B] tracking-wide font-medium mb-6">
              Opening your pastel memory scrapbook... 🎀
            </p>

            <div className="w-56 h-2 rounded-full bg-white/80 border border-[#F8BFD4] overflow-hidden shadow-inner">
              <motion.div
                initial={{ width: "0%" }}
                animate={{ width: "100%" }}
                transition={{ duration: 1.15, ease: "easeInOut" }}
                className="h-full rounded-full bg-gradient-to-r from-[#FFD6E5] via-[#E98BAF] to-[#F8BFD4]"
              />
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
