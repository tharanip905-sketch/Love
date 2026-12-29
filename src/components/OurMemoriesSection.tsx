"use client";

import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Heart, Plus, Sparkles } from "lucide-react";
import {
  MEMORY_CATEGORIES,
  MemoryCategory,
  PhotoMemory,
} from "@/types/memory";
import { PinkBow, RibbonSectionHeader, SakuraFlower } from "./Decorations";

export function OurMemoriesSection({
  photos,
  onSelectPhoto,
  onOpenAddForCategory,
}: {
  photos: PhotoMemory[];
  onSelectPhoto: (photo: PhotoMemory) => void;
  onOpenAddForCategory: (category: MemoryCategory) => void;
}) {
  const [activeCategory, setActiveCategory] =
    useState<MemoryCategory>("Beautiful Moments");

  const activeMeta =
    MEMORY_CATEGORIES.find((c) => c.id === activeCategory) ??
    MEMORY_CATEGORIES[0];
  const categoryPhotos = photos.filter((p) => p.category === activeCategory);

  return (
    <section id="memories" className="py-20 px-4 sm:px-6 relative z-20">
      <div className="max-w-6xl mx-auto">
        <RibbonSectionHeader
          eyebrow="Namma Ninaivugal"
          title="Namma Kutty Ulagathoda Pakkangal"
          subtitle="Ovvoru sirippu, azhagana maalaipozhudhu, kurumbu thanam, apram amaithiyana sandhosham ellam inga irukku."
        />

        {/* 6 Category Overview Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 mb-12">
          {MEMORY_CATEGORIES.map((cat, idx) => {
            const count = photos.filter((p) => p.category === cat.id).length;
            const cover = photos.find((p) => p.category === cat.id);
            const isSelected = activeCategory === cat.id;

            return (
              <motion.button
                key={cat.id}
                type="button"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ delay: idx * 0.06, duration: 0.45 }}
                onClick={() => setActiveCategory(cat.id)}
                className={`group text-left rounded-[26px] p-4 transition-all duration-300 cursor-pointer border-2 ${
                  isSelected
                    ? "bg-[#3B1768]/95 border-white/75 shadow-[0_18px_44px_-10px_rgba(168,85,247,0.55)] -translate-y-1"
                    : "glass-pink border-white/20 hover:border-[#C084FC]/60 hover:-translate-y-0.5"
                }`}
              >
                <div className="flex items-center gap-4">
                  <div className="w-20 h-20 rounded-2xl overflow-hidden bg-[#1D0B35] shrink-0 border border-white/25 shadow-sm">
                    {cover ? (
                      <img
                        src={cover.src}
                        alt={cat.id}
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                      />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center text-2xl">
                        {cat.emoji}
                      </div>
                    )}
                  </div>

                  <div className="min-w-0 flex-1">
                    <div className="flex items-center justify-between gap-2">
                      <span className="inline-flex items-center gap-1 text-xs font-bold px-2.5 py-0.5 rounded-full bg-white/15 text-[#F3E8FF] border border-white/20">
                        <span>{cat.emoji}</span>
                        <span>
                          {count} {count === 1 ? "ninaivu" : "ninaivugal"}
                        </span>
                      </span>
                      {isSelected && (
                        <Heart className="w-4 h-4 text-white fill-[#C084FC] shrink-0" />
                      )}
                    </div>

                    <h3 className="font-cursive text-3xl text-white mt-1.5 leading-tight truncate">
                      {cat.label}
                    </h3>
                    <p className="text-xs text-[#D8C5F2] line-clamp-2 mt-0.5">
                      {cat.subtitle}
                    </p>
                  </div>
                </div>
              </motion.button>
            );
          })}
        </div>

        {/* Active Section Showcase Drawer */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeCategory}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.35 }}
            className={`rounded-[34px] p-6 sm:p-9 bg-gradient-to-br ${activeMeta.accent} border-2 border-white/25 shadow-[0_24px_60px_-15px_rgba(7,2,16,0.8)] relative overflow-hidden`}
          >
            <div className="absolute -top-8 -right-8 opacity-20 pointer-events-none">
              <SakuraFlower className="w-36 h-36" />
            </div>

            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-7 relative z-10">
              <div>
                <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white/15 border border-white/25 text-xs font-bold text-[#F3E8FF] mb-2">
                  <PinkBow className="w-5 h-4" />
                  <span>{activeMeta.emoji} Special Thoguppu</span>
                </div>
                <h3 className="font-cursive text-4xl sm:text-5xl text-white">
                  {activeMeta.label}
                </h3>
                <p className="font-handwritten text-2xl text-[#E9D5FF] mt-1">
                  “{activeMeta.quote}”
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-3 shrink-0">
                <button
                  type="button"
                  onClick={() => onOpenAddForCategory(activeCategory)}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white text-[#3B1768] font-bold text-xs sm:text-sm shadow-sm hover:bg-[#F3E8FF] transition-all cursor-pointer"
                >
                  <Plus className="w-4 h-4 text-[#9333EA]" />
                  {activeMeta.label}-la Seru
                </button>
              </div>
            </div>

            {categoryPhotos.length === 0 ? (
              <div className="bg-[#160829]/75 rounded-3xl p-10 text-center border border-white/20">
                <Sparkles className="w-8 h-8 text-[#C084FC] mx-auto mb-3" />
                <p className="font-handwritten text-2xl text-white">
                  {activeMeta.label}-la innum memories serkala!
                </p>
                <button
                  type="button"
                  onClick={() => onOpenAddForCategory(activeCategory)}
                  className="mt-4 inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#9333EA] text-white text-sm font-bold cursor-pointer"
                >
                  <Plus className="w-4 h-4" />
                  Mudhal Ninaivu Seru
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 relative z-10">
                {categoryPhotos.map((photo, index) => (
                  <motion.div
                    key={photo.id}
                    initial={{ opacity: 0, scale: 0.96 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: index * 0.05 }}
                    onClick={() => onSelectPhoto(photo)}
                    className="polaroid-frame cursor-pointer group"
                  >
                    <div className="washi-tape h-4 w-16 mx-auto -mt-5 mb-2 rounded-sm" />
                    <div className="aspect-[4/3] rounded-xl overflow-hidden bg-[#F3E8FF] relative">
                      <img
                        src={photo.src}
                        alt={photo.title}
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                      {photo.isFavorite && (
                        <span className="absolute top-2.5 right-2.5 w-8 h-8 rounded-full bg-white/95 flex items-center justify-center shadow">
                          <Heart className="w-4 h-4 text-[#9333EA] fill-[#A855F7]" />
                        </span>
                      )}
                    </div>
                    <div className="mt-3 px-1">
                      <div className="flex items-center justify-between gap-2">
                        <h4 className="font-handwritten text-2xl text-[#3B1768] truncate">
                          {photo.title}
                        </h4>
                        <span className="text-[11px] font-bold text-[#7C3AED] shrink-0">
                          {photo.date}
                        </span>
                      </div>
                      <p className="text-xs text-[#5E3E80] mt-1 line-clamp-2 leading-relaxed">
                        {photo.caption}
                      </p>
                    </div>
                  </motion.div>
                ))}
              </div>
            )}
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
