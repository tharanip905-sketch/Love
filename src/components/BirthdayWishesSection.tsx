"use client";

import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import confetti from "canvas-confetti";
import { Cake, Flame, Heart, Plus, Sparkles, Trash2, X } from "lucide-react";
import { BirthdayWish } from "@/types/memory";
import {
  ButterflySvg,
  PinkBow,
  RibbonSectionHeader,
  SakuraFlower,
} from "./Decorations";

const EMOJI_CHOICES = ["🎂", "💜", "✨", "🎀", "🦋", "🌸", "🌟", "💗"];

function BirthdayCakeSvg({ candlesLit }: { candlesLit: boolean }) {
  const candlePositions = [78, 104, 130, 156, 182];

  return (
    <svg
      viewBox="0 0 260 220"
      className="w-56 sm:w-64 h-auto mx-auto drop-shadow-[0_14px_30px_rgba(168,85,247,0.45)]"
      aria-label="Birthday Cake for Healer"
    >
      {/* Plate */}
      <ellipse cx="130" cy="196" rx="108" ry="16" fill="#FFFFFF" />
      <ellipse cx="130" cy="193" rx="96" ry="11" fill="#F3E8FF" />

      {/* Bottom cake tier */}
      <rect x="46" y="132" width="168" height="58" rx="16" fill="#4C1D95" stroke="#FFFFFF" strokeWidth="2.5" />
      <path
        d="M46 144 Q62 158 78 144 T110 144 T142 144 T174 144 T214 144 L214 132 Q214 126 198 126 L62 126 Q46 126 46 132 Z"
        fill="#E9D5FF"
      />

      {/* Top cake tier */}
      <rect x="66" y="84" width="128" height="48" rx="14" fill="#6D28D9" stroke="#FFFFFF" strokeWidth="2.5" />
      <path
        d="M66 96 Q80 108 94 96 T122 96 T150 96 T194 96 L194 84 Q194 78 180 78 L80 78 Q66 78 66 84 Z"
        fill="#FFFFFF"
      />

      {/* Sugar pearls */}
      {[72, 98, 130, 162, 188].map((cx) => (
        <circle key={cx} cx={cx} cy="168" r="3.8" fill="#FFFFFF" />
      ))}

      {/* Candles & Flames */}
      {candlePositions.map((x, idx) => (
        <g key={x}>
          <rect
            x={x - 3.5}
            y="46"
            width="7"
            height="34"
            rx="3.5"
            fill={idx % 2 === 0 ? "#F3E8FF" : "#C084FC"}
            stroke="#FFFFFF"
            strokeWidth="1.2"
          />
          <line x1={x} y1="40" x2={x} y2="46" stroke="#FFFFFF" strokeWidth="1.5" />
          {candlesLit && (
            <motion.g
              animate={{ scale: [1, 1.15, 0.95, 1], y: [0, -1.5, 0] }}
              transition={{
                duration: 0.7 + idx * 0.12,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              style={{ transformOrigin: `${x}px 36px` }}
            >
              <ellipse cx={x} cy="33" rx="5" ry="8" fill="#FDE047" opacity="0.9" />
              <ellipse cx={x} cy="34" rx="2.5" ry="4.5" fill="#FFFFFF" />
            </motion.g>
          )}
        </g>
      ))}
    </svg>
  );
}

export function BirthdayWishesSection({
  wishes,
  onAddWish,
  onDeleteWish,
}: {
  wishes: BirthdayWish[];
  onAddWish: (wish: BirthdayWish) => void;
  onDeleteWish: (id: string) => void;
}) {
  const [candlesLit, setCandlesLit] = useState(true);
  const [wishMade, setWishMade] = useState(false);
  const [revealedIds, setRevealedIds] = useState<Record<string, boolean>>({});
  const [modalOpen, setModalOpen] = useState(false);
  const [newTitle, setNewTitle] = useState("");
  const [newAuthor, setNewAuthor] = useState("");
  const [newMessage, setNewMessage] = useState("");
  const [newEmoji, setNewEmoji] = useState("🎂");

  const fireBirthdayConfetti = () => {
    confetti({
      particleCount: 90,
      spread: 100,
      origin: { y: 0.6 },
      colors: ["#7C3AED", "#A855F7", "#E9D5FF", "#FFFFFF", "#FDE047"],
    });
  };

  const handleBlowCandles = () => {
    setCandlesLit(false);
    setWishMade(true);
    fireBirthdayConfetti();
  };

  const handleRelight = () => {
    setCandlesLit(true);
  };

  const toggleReveal = (id: string) => {
    setRevealedIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const handleCreateWish = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newMessage.trim()) return;
    onAddWish({
      id: `wish-${Date.now()}`,
      title: newTitle.trim() || "For You, Healer",
      author: newAuthor.trim() || "With Love",
      message: newMessage.trim(),
      emoji: newEmoji,
      createdAt: new Date().toLocaleDateString("en-US", {
        month: "short",
        day: "numeric",
        year: "numeric",
      }),
    });
    setNewTitle("");
    setNewAuthor("");
    setNewMessage("");
    setModalOpen(false);
    fireBirthdayConfetti();
  };

  return (
    <section id="birthday" className="py-20 px-4 sm:px-6 relative z-20">
      <div className="max-w-6xl mx-auto space-y-12">
        <RibbonSectionHeader
          eyebrow="Birthday Kondattam"
          title="Happiest Birthday, Healer 🎂"
          subtitle="Nee dhan eppovum best—ovvoru sirippukum, sandhoshathukum, marakka mudiyadha ninaivukum romba thanks."
        />

        {/* Interactive Cake & Candle Wish Stage */}
        <div className="glass-blush rounded-[36px] p-6 sm:p-10 text-center relative overflow-hidden">
          <div className="absolute top-6 left-6 opacity-75 pointer-events-none">
            <SakuraFlower className="w-9 h-9 animate-float-slow" />
          </div>
          <div className="absolute bottom-6 right-6 opacity-75 pointer-events-none">
            <ButterflySvg className="w-10 h-10" />
          </div>

          <div className="max-w-xl mx-auto">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/15 border border-white/25 text-xs font-bold text-[#F3E8FF] mb-4">
              <Cake className="w-4 h-4 text-[#E9D5FF]" />
              <span>Healer-oda Birthday Wish Cake</span>
            </div>

            <BirthdayCakeSvg candlesLit={candlesLit} />

            <AnimatePresence mode="wait">
              {wishMade && !candlesLit ? (
                <motion.div
                  key="wished"
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  className="mt-5 space-y-3"
                >
                  <h3 className="font-cursive text-4xl sm:text-5xl text-white drop-shadow-[0_4px_18px_rgba(168,85,247,0.65)]">
                    Unnoda Periya Aasai Ellaam Niraiverattum, Healer! ✨
                  </h3>
                  <p className="font-handwritten text-2xl text-[#E9D5FF]">
                    “Manasula irukkura ovvoru kanavum indha varusham unmaiyagattum—indha ulagathoda ellam sandhoshathukum nee thagudhiyaanava. 💜”
                  </p>
                </motion.div>
              ) : (
                <motion.div
                  key="lit"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="mt-4"
                >
                  <h3 className="font-cursive text-3xl sm:text-4xl text-white">
                    Kannai moodi oru azhagana birthday wish kelu...
                  </h3>
                </motion.div>
              )}
            </AnimatePresence>

            <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
              {candlesLit ? (
                <button
                  type="button"
                  onClick={handleBlowCandles}
                  className="inline-flex items-center gap-2.5 px-7 py-3.5 rounded-full bg-gradient-to-r from-[#7C3AED] via-[#A855F7] to-[#7C3AED] text-white font-bold text-sm border border-white/30 shadow-[0_12px_30px_-6px_rgba(168,85,247,0.75)] hover:scale-105 transition-transform cursor-pointer"
                >
                  <Flame className="w-4 h-4 text-yellow-200" />
                  <span>Meluguvathi Oodhu &amp; Celebrate Pannu</span>
                  <Sparkles className="w-4 h-4" />
                </button>
              ) : (
                <button
                  type="button"
                  onClick={handleRelight}
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-white text-[#3B1768] font-bold text-sm shadow hover:bg-[#F3E8FF] cursor-pointer"
                >
                  <Flame className="w-4 h-4 text-[#9333EA]" />
                  <span>Meendum Candles Yeththu ✨</span>
                </button>
              )}
            </div>
          </div>
        </div>

        {/* Birthday Wishes & Reasons Why Healer Is The Best */}
        <div>
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
            <div>
              <h3 className="font-cursive text-4xl text-white">
                Important Notes, Wishes &amp; Nee Yen Best 💜
              </h3>
              <p className="text-xs sm:text-sm text-[#D8C5F2]">
                Edhavadhu card-a touch panni sparkle pannu, illana Healer-ku pudhusa oru important note / wish ezhudhi save pannu!
              </p>
            </div>
            <button
              type="button"
              onClick={() => setModalOpen(true)}
              className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-white text-[#3B1768] font-bold text-sm shadow-lg hover:bg-[#F3E8FF] hover:-translate-y-0.5 transition-all shrink-0 cursor-pointer"
            >
              <Plus className="w-4 h-4 text-[#9333EA]" />
              <span>Pudhu Birthday Wish Podu</span>
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {wishes.map((wish, idx) => {
              const highlighted = Boolean(revealedIds[wish.id]);
              return (
                <motion.div
                  key={wish.id}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ delay: idx * 0.05 }}
                  onClick={() => toggleReveal(wish.id)}
                  className={`rounded-[26px] p-5 border-2 transition-all cursor-pointer relative group ${
                    highlighted
                      ? "bg-white text-[#2E1049] border-[#C084FC] shadow-[0_18px_40px_-10px_rgba(192,132,252,0.55)] -translate-y-1"
                      : "glass-pink border-white/20 text-white hover:border-[#C084FC]/60 hover:-translate-y-0.5"
                  }`}
                >
                  {wishes.length > 1 && (
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        onDeleteWish(wish.id);
                      }}
                      aria-label="Delete wish"
                      className="absolute top-3 right-3 opacity-0 group-hover:opacity-100 p-1.5 rounded-full bg-rose-500/20 text-rose-400 hover:bg-rose-500/35 transition-opacity cursor-pointer"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  )}

                  <div className="flex items-center gap-3 mb-3">
                    <div
                      className={`w-11 h-11 rounded-2xl flex items-center justify-center text-xl shadow-sm ${
                        highlighted
                          ? "bg-[#F3E8FF] border border-[#D8B4FE]"
                          : "bg-white/15 border border-white/25"
                      }`}
                    >
                      {wish.emoji}
                    </div>
                    <div className="min-w-0">
                      <h4
                        className={`font-cursive text-3xl leading-none truncate ${
                          highlighted ? "text-[#3B1768]" : "text-white"
                        }`}
                      >
                        {wish.title}
                      </h4>
                      <span
                        className={`text-[11px] font-bold ${
                          highlighted ? "text-[#7C3AED]" : "text-[#C084FC]"
                        }`}
                      >
                        {wish.createdAt}
                      </span>
                    </div>
                  </div>

                  <p
                    className={`font-handwritten text-xl leading-snug ${
                      highlighted ? "text-[#4C2A70]" : "text-[#E9D5FF]"
                    }`}
                  >
                    “{wish.message}”
                  </p>

                  <div
                    className={`mt-4 pt-3 border-t flex items-center justify-between text-xs font-bold ${
                      highlighted
                        ? "border-[#E9D5FF] text-[#6D28D9]"
                        : "border-white/15 text-[#D8C5F2]"
                    }`}
                  >
                    <span>— {wish.author}</span>
                    <Heart
                      className={`w-3.5 h-3.5 ${
                        highlighted
                          ? "fill-[#9333EA] text-[#9333EA]"
                          : "fill-[#C084FC] text-[#C084FC]"
                      }`}
                    />
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Add Birthday Wish Modal */}
      <AnimatePresence>
        {modalOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-[#0B0315]/75 backdrop-blur-sm flex items-center justify-center p-4"
            onClick={() => setModalOpen(false)}
          >
            <motion.div
              initial={{ scale: 0.94, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.94, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-md rounded-[30px] bg-gradient-to-br from-[#2B124C] to-[#160829] border-2 border-white/25 p-6 shadow-2xl text-white"
            >
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-2">
                  <PinkBow className="w-7 h-5" />
                  <h3 className="font-cursive text-3xl text-white">
                    Healer-ku Oru Wish 🎂
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setModalOpen(false)}
                  className="p-2 rounded-full bg-white/15 text-white cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <form onSubmit={handleCreateWish} className="space-y-3.5">
                <div className="flex flex-wrap gap-2">
                  {EMOJI_CHOICES.map((em) => (
                    <button
                      key={em}
                      type="button"
                      onClick={() => setNewEmoji(em)}
                      className={`w-9 h-9 rounded-full text-lg flex items-center justify-center border cursor-pointer transition-transform ${
                        newEmoji === em
                          ? "bg-white border-white scale-110"
                          : "bg-white/10 border-white/20"
                      }`}
                    >
                      {em}
                    </button>
                  ))}
                </div>

                <input
                  type="text"
                  value={newTitle}
                  onChange={(e) => setNewTitle(e.target.value)}
                  placeholder="Title (e.g. Romba Nalla Manasu)"
                  className="w-full px-3.5 py-2.5 rounded-xl bg-[#130722]/90 border border-[#A855F7]/45 text-sm text-white placeholder:text-[#9D84C2]"
                />
                <input
                  type="text"
                  value={newAuthor}
                  onChange={(e) => setNewAuthor(e.target.value)}
                  placeholder="Unnoda Peru (From)"
                  className="w-full px-3.5 py-2.5 rounded-xl bg-[#130722]/90 border border-[#A855F7]/45 text-sm text-white placeholder:text-[#9D84C2]"
                />
                <textarea
                  required
                  rows={4}
                  value={newMessage}
                  onChange={(e) => setNewMessage(e.target.value)}
                  placeholder="Healer-ku birthday wish illana avanga yen best nu ezhudhungo..."
                  className="w-full px-3.5 py-2.5 rounded-xl bg-[#130722]/90 border border-[#A855F7]/45 font-handwritten text-xl text-white placeholder:text-[#9D84C2]"
                />

                <div className="flex justify-end gap-2">
                  <button
                    type="button"
                    onClick={() => setModalOpen(false)}
                    className="px-4 py-2 rounded-full bg-white/10 border border-white/25 text-xs font-bold text-white cursor-pointer"
                  >
                    Rathu Pannu
                  </button>
                  <button
                    type="submit"
                    className="px-6 py-2 rounded-full bg-white text-[#3B1768] text-xs font-bold shadow cursor-pointer"
                  >
                    Wish Save Pannu 💜
                  </button>
                </div>
              </form>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
