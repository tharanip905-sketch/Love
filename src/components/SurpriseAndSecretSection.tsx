"use client";

import React, { useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import confetti from "canvas-confetti";
import {
  Gift,
  Heart,
  ImagePlus,
  KeyRound,
  Lock,
  LockOpen,
  Plus,
  Sparkles,
  Trash2,
} from "lucide-react";
import { SecretMemory } from "@/types/memory";
import { compressImageFile } from "@/lib/storage";
import {
  ButterflySvg,
  PinkBow,
  RibbonSectionHeader,
  SakuraFlower,
} from "./Decorations";

export function SurpriseAndSecretSection({
  secrets,
  isUnlocked,
  passcode,
  hint,
  onUnlockChange,
  onAddSecret,
  onDeleteSecret,
}: {
  secrets: SecretMemory[];
  isUnlocked: boolean;
  passcode: string;
  hint: string;
  onUnlockChange: (unlocked: boolean) => void;
  onAddSecret: (secret: SecretMemory) => void;
  onDeleteSecret: (id: string) => void;
}) {
  const [surpriseRevealed, setSurpriseRevealed] = useState(false);
  const [inputCode, setInputCode] = useState("");
  const [errorMsg, setErrorMsg] = useState("");

  // Add secret memory form
  const [showAddSecret, setShowAddSecret] = useState(false);
  const [sTitle, setSTitle] = useState("");
  const [sDate, setSDate] = useState("");
  const [sNote, setSNote] = useState("");
  const [sImage, setSImage] = useState("/images/pink-bouquet.jpg");
  const secretFileRef = useRef<HTMLInputElement | null>(null);

  const firePinkConfetti = () => {
    confetti({
      particleCount: 75,
      spread: 85,
      origin: { y: 0.65 },
      colors: ["#FFD6E5", "#F8BFD4", "#E98BAF", "#FFFFFF", "#FFB6C1"],
    });
  };

  const handleSurpriseClick = () => {
    setSurpriseRevealed(true);
    firePinkConfetti();
  };

  const handleTryUnlock = (e: React.FormEvent) => {
    e.preventDefault();
    if (inputCode.trim().toLowerCase() === passcode.trim().toLowerCase()) {
      setErrorMsg("");
      setInputCode("");
      onUnlockChange(true);
      firePinkConfetti();
    } else {
      setErrorMsg("Not quite the magic word — check the little hint below 🎀");
    }
  };

  const handleInstantUnlock = () => {
    setErrorMsg("");
    onUnlockChange(true);
    firePinkConfetti();
  };

  const handleSecretUpload = async (file?: File) => {
    if (!file) return;
    try {
      const compressed = await compressImageFile(file, 1000, 0.85);
      setSImage(compressed);
    } catch {
      // ignore invalid file
    }
  };

  const handleCreateSecret = (e: React.FormEvent) => {
    e.preventDefault();
    if (!sTitle.trim() || !sNote.trim()) return;
    onAddSecret({
      id: `secret-${Date.now()}`,
      title: sTitle.trim(),
      date:
        sDate.trim() ||
        new Date().toLocaleDateString("en-US", {
          month: "long",
          day: "numeric",
          year: "numeric",
        }),
      note: sNote.trim(),
      image: sImage,
    });
    setSTitle("");
    setSDate("");
    setSNote("");
    setShowAddSecret(false);
  };

  return (
    <section id="surprise" className="py-20 px-4 sm:px-6 relative z-20">
      <div className="max-w-6xl mx-auto space-y-16">
        {/* Part 1: Special Surprise */}
        <div>
          <RibbonSectionHeader
            eyebrow="Special Surprise"
            title="A Little Magic Just For You"
            subtitle="Press the ribbon button below to bloom a shower of hearts, flowers, and a sweet surprise."
          />

          <div className="glass-blush rounded-[36px] p-8 sm:p-12 text-center relative overflow-hidden">
            <div className="absolute top-6 left-6 opacity-60 pointer-events-none">
              <SakuraFlower className="w-10 h-10 animate-float-slow" />
            </div>
            <div className="absolute bottom-6 right-6 opacity-60 pointer-events-none">
              <ButterflySvg className="w-10 h-10" />
            </div>

            {!surpriseRevealed ? (
              <div className="max-w-md mx-auto py-4">
                <motion.div
                  animate={{ y: [-5, 5, -5] }}
                  transition={{ duration: 3, repeat: Infinity }}
                  className="w-20 h-20 rounded-full bg-white/90 border-2 border-[#F8BFD4] shadow-lg flex items-center justify-center mx-auto mb-5"
                >
                  <Gift className="w-9 h-9 text-[#E98BAF]" />
                </motion.div>
                <h3 className="font-cursive text-4xl sm:text-5xl text-[#6A2B46] mb-3">
                  Something Sweet Awaits...
                </h3>
                <p className="text-sm text-[#8B556B] mb-7">
                  Tap below to unwrap your pastel surprise bouquet & heartfelt wish.
                </p>
                <button
                  type="button"
                  onClick={handleSurpriseClick}
                  className="inline-flex items-center gap-3 px-8 py-4 rounded-full bg-gradient-to-r from-[#E98BAF] via-[#F2A6C3] to-[#E98BAF] text-white font-bold text-base shadow-[0_14px_30px_-6px_rgba(233,139,175,0.7)] hover:scale-105 transition-transform cursor-pointer"
                >
                  <Sparkles className="w-5 h-5" />
                  <span>Click for a Surprise</span>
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
                {/* Floating celebratory flowers & hearts */}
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

                <h3 className="font-cursive text-4xl sm:text-6xl text-[#6A2B46] leading-tight">
                  You Are Loved Beyond Words 🌸
                </h3>

                <p className="font-handwritten text-2xl sm:text-3xl text-[#7A3552] mt-4 leading-relaxed">
                  “May your days always be soft like pastel clouds, bright like summer sparklers, and full of little reasons to smile endlessly.”
                </p>

                <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
                  <span className="px-4 py-1.5 rounded-full bg-white/90 border border-[#F8BFD4] text-xs font-bold text-[#9A4769]">
                    🌸 Infinite Blooms
                  </span>
                  <span className="px-4 py-1.5 rounded-full bg-white/90 border border-[#F8BFD4] text-xs font-bold text-[#9A4769]">
                    💗 Cherished Forever
                  </span>
                  <span className="px-4 py-1.5 rounded-full bg-white/90 border border-[#F8BFD4] text-xs font-bold text-[#9A4769]">
                    🎀 Sweetest Memories
                  </span>
                </div>

                <button
                  type="button"
                  onClick={firePinkConfetti}
                  className="mt-7 inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white text-[#7A3552] border border-[#F8BFD4] text-xs font-bold hover:bg-[#FFF0F5] cursor-pointer"
                >
                  <Sparkles className="w-3.5 h-3.5 text-[#E98BAF]" />
                  Shower More Hearts & Petals
                </button>
              </motion.div>
            )}
          </div>
        </div>

        {/* Part 2: Secret Memory Vault with Unlock Effect */}
        <div className="glass-pink rounded-[36px] p-6 sm:p-10 relative overflow-hidden">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-2xl bg-[#FFF0F5] border border-[#F8BFD4] flex items-center justify-center shadow-sm">
                {isUnlocked ? (
                  <LockOpen className="w-6 h-6 text-[#E98BAF]" />
                ) : (
                  <Lock className="w-6 h-6 text-[#E98BAF]" />
                )}
              </div>
              <div>
                <h3 className="font-cursive text-4xl text-[#6A2B46] leading-none">
                  Secret Memory Vault
                </h3>
                <p className="text-xs sm:text-sm text-[#8B556B] mt-1">
                  Hidden Polaroids & whispered notes tucked behind a heart lock
                </p>
              </div>
            </div>

            {isUnlocked && (
              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={() => setShowAddSecret((prev) => !prev)}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#E98BAF] text-white text-xs font-bold shadow cursor-pointer"
                >
                  <Plus className="w-3.5 h-3.5" />
                  Add Secret Memory
                </button>
                <button
                  type="button"
                  onClick={() => onUnlockChange(false)}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-white border border-[#F8BFD4] text-[#7A3552] text-xs font-bold hover:bg-[#FFF0F5] cursor-pointer"
                >
                  <Lock className="w-3.5 h-3.5" />
                  Lock Vault
                </button>
              </div>
            )}
          </div>

          <AnimatePresence mode="wait">
            {!isUnlocked ? (
              <motion.div
                key="locked"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0, scale: 0.96 }}
                className="rounded-[28px] bg-gradient-to-br from-[#FFF0F5] via-white to-[#FFD6E5] border-2 border-white p-8 sm:p-10 text-center"
              >
                <motion.div
                  animate={{ rotate: [-4, 4, -4] }}
                  transition={{ duration: 2.5, repeat: Infinity }}
                  className="w-16 h-16 rounded-full bg-white border-2 border-[#E98BAF] flex items-center justify-center mx-auto mb-4 shadow-md"
                >
                  <KeyRound className="w-7 h-7 text-[#E98BAF]" />
                </motion.div>

                <h4 className="font-cursive text-3xl sm:text-4xl text-[#6A2B46]">
                  Locked With a Pink Heart 🎀
                </h4>
                <p className="text-xs sm:text-sm text-[#8B556B] mt-1.5 max-w-md mx-auto">
                  {hint}
                </p>

                <form
                  onSubmit={handleTryUnlock}
                  className="mt-6 max-w-sm mx-auto flex flex-col sm:flex-row gap-2.5"
                >
                  <input
                    type="password"
                    value={inputCode}
                    onChange={(e) => setInputCode(e.target.value)}
                    placeholder="Enter secret word..."
                    className="flex-1 px-4 py-2.5 rounded-full bg-white border border-[#F8BFD4] text-sm text-center sm:text-left focus:outline-none focus:ring-2 focus:ring-[#E98BAF]"
                  />
                  <button
                    type="submit"
                    className="px-6 py-2.5 rounded-full bg-[#E98BAF] text-white text-xs font-bold shadow hover:bg-[#df7da3] cursor-pointer"
                  >
                    Unlock
                  </button>
                </form>

                {errorMsg && (
                  <p className="text-xs font-bold text-rose-500 mt-2.5">
                    {errorMsg}
                  </p>
                )}

                <button
                  type="button"
                  onClick={handleInstantUnlock}
                  className="mt-4 inline-flex items-center gap-1.5 text-xs font-bold text-[#9A4769] underline underline-offset-4 hover:text-[#6A2B46] cursor-pointer"
                >
                  <Heart className="w-3.5 h-3.5 fill-[#F8BFD4] text-[#E98BAF]" />
                  Or click here to unlock with the Heart Key
                </button>
              </motion.div>
            ) : (
              <motion.div
                key="unlocked"
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.45 }}
                className="space-y-6"
              >
                {showAddSecret && (
                  <form
                    onSubmit={handleCreateSecret}
                    className="rounded-3xl bg-white/90 border border-[#F8BFD4] p-5 space-y-3"
                  >
                    <div className="flex items-center justify-between">
                      <h4 className="font-cursive text-3xl text-[#6A2B46]">
                        Tuck Away a Secret Memory
                      </h4>
                      <button
                        type="button"
                        onClick={() => secretFileRef.current?.click()}
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#FFF0F5] text-xs font-bold text-[#7A3552] border border-[#F8BFD4] cursor-pointer"
                      >
                        <ImagePlus className="w-3.5 h-3.5 text-[#E98BAF]" />
                        Upload Image
                      </button>
                      <input
                        ref={secretFileRef}
                        type="file"
                        accept="image/*"
                        className="hidden"
                        onChange={(e) =>
                          void handleSecretUpload(e.target.files?.[0])
                        }
                      />
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <input
                        type="text"
                        required
                        value={sTitle}
                        onChange={(e) => setSTitle(e.target.value)}
                        placeholder="Secret Title"
                        className="px-3.5 py-2 rounded-xl border border-[#F8BFD4] text-sm"
                      />
                      <input
                        type="text"
                        value={sDate}
                        onChange={(e) => setSDate(e.target.value)}
                        placeholder="Date or Moment"
                        className="px-3.5 py-2 rounded-xl border border-[#F8BFD4] text-sm"
                      />
                    </div>
                    <textarea
                      required
                      rows={2}
                      value={sNote}
                      onChange={(e) => setSNote(e.target.value)}
                      placeholder="Write your secret memory note..."
                      className="w-full px-3.5 py-2 rounded-xl border border-[#F8BFD4] text-sm"
                    />
                    <div className="flex justify-end gap-2">
                      <button
                        type="button"
                        onClick={() => setShowAddSecret(false)}
                        className="px-4 py-1.5 rounded-full bg-white border border-[#F8BFD4] text-xs font-bold cursor-pointer"
                      >
                        Cancel
                      </button>
                      <button
                        type="submit"
                        className="px-5 py-1.5 rounded-full bg-[#E98BAF] text-white text-xs font-bold cursor-pointer"
                      >
                        Save Secret 💗
                      </button>
                    </div>
                  </form>
                )}

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {secrets.map((secret, idx) => (
                    <motion.div
                      key={secret.id}
                      initial={{ opacity: 0, y: 16 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: idx * 0.08 }}
                      className="rounded-[26px] bg-white/90 border border-[#FFD6E5] p-4 sm:p-5 flex flex-col sm:flex-row gap-4 items-center shadow-sm relative group"
                    >
                      {secrets.length > 1 && (
                        <button
                          type="button"
                          onClick={() => onDeleteSecret(secret.id)}
                          aria-label="Delete secret memory"
                          className="absolute top-3 right-3 opacity-0 group-hover:opacity-100 p-1.5 rounded-full bg-[#FFF0F5] text-rose-500 transition-opacity cursor-pointer"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      )}
                      <img
                        src={secret.image}
                        alt={secret.title}
                        className="w-full sm:w-32 h-40 sm:h-32 rounded-2xl object-cover shrink-0 border border-[#FFD6E5]"
                      />
                      <div>
                        <span className="text-[11px] font-bold text-[#B35D7F]">
                          {secret.date}
                        </span>
                        <h4 className="font-cursive text-3xl text-[#6A2B46] mt-0.5">
                          {secret.title}
                        </h4>
                        <p className="font-handwritten text-xl text-[#7D445B] mt-1 leading-snug">
                          “{secret.note}”
                        </p>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
