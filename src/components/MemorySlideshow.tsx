"use client";

import React, { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight, Pause, Play, Sparkles } from "lucide-react";
import { PhotoMemory } from "@/types/memory";
import { PinkBow, SakuraFlower } from "./Decorations";

export function MemorySlideshow({
  photos,
  onSelectPhoto,
}: {
  photos: PhotoMemory[];
  onSelectPhoto: (photo: PhotoMemory) => void;
}) {
  const [index, setIndex] = useState(0);
  const [autoPlay, setAutoPlay] = useState(true);

  const slides = photos.slice(0, 8);
  const safeIndex = slides.length > 0 ? index % slides.length : 0;
  const current = slides[safeIndex];

  useEffect(() => {
    if (!autoPlay || slides.length <= 1) return;
    const id = window.setInterval(() => {
      setIndex((prev) => (prev + 1) % slides.length);
    }, 4200);
    return () => window.clearInterval(id);
  }, [autoPlay, slides.length]);

  if (!current) return null;

  return (
    <section className="py-14 px-4 sm:px-6 relative z-20">
      <div className="max-w-5xl mx-auto">
        <div className="glass-blush rounded-[32px] p-4 sm:p-7 relative overflow-hidden">
          <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
            <div className="flex items-center gap-2.5">
              <PinkBow className="w-8 h-6" />
              <div>
                <h3 className="font-cursive text-3xl sm:text-4xl text-white leading-none">
                  Kanavu Memory Reel
                </h3>
                <p className="text-xs font-semibold text-[#D8C5F2] mt-0.5">
                  Marakka mudiyadha naatkaloda automatic Polaroid slideshow
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setAutoPlay((p) => !p)}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-white/15 border border-white/25 text-xs font-bold text-white hover:bg-white/25 transition-colors cursor-pointer"
              >
                {autoPlay ? (
                  <>
                    <Pause className="w-3.5 h-3.5 text-[#E9D5FF]" />
                    Reel Niruthu
                  </>
                ) : (
                  <>
                    <Play className="w-3.5 h-3.5 text-[#E9D5FF]" />
                    Reel Podu
                  </>
                )}
              </button>
              <button
                type="button"
                onClick={() =>
                  setIndex((prev) => (prev - 1 + slides.length) % slides.length)
                }
                aria-label="Previous slide"
                className="p-2 rounded-full bg-white/15 border border-white/25 text-white hover:bg-white/25 transition-colors cursor-pointer"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => setIndex((prev) => (prev + 1) % slides.length)}
                aria-label="Next slide"
                className="p-2 rounded-full bg-white/15 border border-white/25 text-white hover:bg-white/25 transition-colors cursor-pointer"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Slideshow stage */}
          <div
            onClick={() => onSelectPhoto(current)}
            className="relative h-[340px] sm:h-[430px] rounded-[24px] overflow-hidden bg-[#140724] border-2 border-white/30 shadow-inner cursor-pointer group"
          >
            <AnimatePresence mode="wait">
              <motion.div
                key={current.id}
                initial={{ opacity: 0, scale: 1.04 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.75, ease: "easeOut" }}
                className="absolute inset-0"
              >
                <img
                  src={current.src}
                  alt={current.title}
                  className="w-full h-full object-cover transition-transform duration-[4500ms] group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#130722]/85 via-[#130722]/20 to-transparent" />

                <div className="absolute bottom-0 inset-x-0 p-5 sm:p-8 text-white flex flex-col sm:flex-row sm:items-end justify-between gap-4">
                  <div>
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#7C3AED]/60 backdrop-blur-md border border-white/35 text-xs font-semibold mb-2">
                      <Sparkles className="w-3 h-3" />
                      {current.category}
                    </span>
                    <h4 className="font-cursive text-3xl sm:text-5xl drop-shadow">
                      {current.title}
                    </h4>
                    <p className="text-sm sm:text-base text-[#F3E8FF] max-w-xl mt-1 line-clamp-2">
                      {current.caption}
                    </p>
                  </div>
                  <div className="shrink-0 text-left sm:text-right">
                    <span className="inline-block px-3.5 py-1.5 rounded-full bg-white text-[#3B1768] text-xs font-bold shadow">
                      {current.date}
                    </span>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Dot indicators */}
          <div className="mt-4 flex items-center justify-center gap-2">
            {slides.map((slide, idx) => (
              <button
                key={slide.id}
                type="button"
                onClick={() => setIndex(idx)}
                aria-label={`View slide ${idx + 1}`}
                className={`h-2.5 rounded-full transition-all cursor-pointer ${
                  idx === safeIndex
                    ? "w-8 bg-white"
                    : "w-2.5 bg-[#C084FC]/50 hover:bg-white/75"
                }`}
              />
            ))}
            <SakuraFlower className="w-4 h-4 ml-1 opacity-85" />
          </div>
        </div>
      </div>
    </section>
  );
}
