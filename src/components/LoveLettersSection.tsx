"use client";

import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Edit3, Heart, MailOpen, Plus, Save, Trash2, X } from "lucide-react";
import { LoveLetter } from "@/types/memory";
import { PinkBow, RibbonSectionHeader, SakuraFlower } from "./Decorations";

export function LoveLettersSection({
  letters,
  onUpdateLetter,
  onAddLetter,
  onDeleteLetter,
}: {
  letters: LoveLetter[];
  onUpdateLetter: (letter: LoveLetter) => void;
  onAddLetter: (letter: LoveLetter) => void;
  onDeleteLetter: (id: string) => void;
}) {
  const [openLetterId, setOpenLetterId] = useState<string | null>(null);
  const [editing, setEditing] = useState(false);

  const [draftTitle, setDraftTitle] = useState("");
  const [draftTo, setDraftTo] = useState("");
  const [draftFrom, setDraftFrom] = useState("");
  const [draftDate, setDraftDate] = useState("");
  const [draftMessage, setDraftMessage] = useState("");

  const [newModal, setNewModal] = useState(false);
  const [newTitle, setNewTitle] = useState("");
  const [newTo, setNewTo] = useState("My Sweetheart");
  const [newFrom, setNewFrom] = useState("Always Yours");
  const [newMessage, setNewMessage] = useState("");

  const activeLetter = letters.find((l) => l.id === openLetterId) ?? null;

  const openEnvelope = (letter: LoveLetter) => {
    setOpenLetterId(letter.id);
    setEditing(false);
    setDraftTitle(letter.title);
    setDraftTo(letter.to);
    setDraftFrom(letter.from);
    setDraftDate(letter.date);
    setDraftMessage(letter.message);
  };

  const handleSaveEdit = () => {
    if (!activeLetter) return;
    onUpdateLetter({
      ...activeLetter,
      title: draftTitle.trim() || activeLetter.title,
      to: draftTo.trim() || activeLetter.to,
      from: draftFrom.trim() || activeLetter.from,
      date: draftDate.trim() || activeLetter.date,
      message: draftMessage,
      preview: draftMessage.slice(0, 82) + (draftMessage.length > 82 ? "..." : ""),
    });
    setEditing(false);
  };

  const handleCreateLetter = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newMessage.trim()) return;
    const created: LoveLetter = {
      id: `letter-${Date.now()}`,
      title: newTitle.trim() || "A Little Note From My Heart",
      to: newTo.trim() || "My Dearest",
      from: newFrom.trim() || "With Love",
      date: new Date().toLocaleDateString("en-US", {
        month: "long",
        day: "numeric",
        year: "numeric",
      }),
      sealEmoji: "💌",
      preview: newMessage.slice(0, 82) + (newMessage.length > 82 ? "..." : ""),
      message: newMessage.trim(),
    };
    onAddLetter(created);
    setNewTitle("");
    setNewMessage("");
    setNewModal(false);
    openEnvelope(created);
  };

  return (
    <section id="letters" className="py-20 px-4 sm:px-6 relative z-20">
      <div className="max-w-6xl mx-auto">
        <RibbonSectionHeader
          eyebrow="Important Notes & Anbu Kadithangal"
          title="Velvet Ribbon-la Kattiya Kaditham"
          subtitle="Envelope-a click panni seal-a odachu important notes & kaiyeluthu kadithatha padi, illana pudhusa ezhudhi edit pannu."
        />

        <div className="flex justify-center mb-12">
          <button
            type="button"
            onClick={() => setNewModal(true)}
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-white text-[#3B1768] font-bold text-sm shadow-lg hover:bg-[#F3E8FF] hover:-translate-y-0.5 transition-all cursor-pointer"
          >
            <Plus className="w-4 h-4 text-[#9333EA]" />
            <span>Pudhu Kaditham Ezhudhu</span>
          </button>
        </div>

        {/* Envelopes Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {letters.map((letter, idx) => {
            const isOpen = openLetterId === letter.id;
            return (
              <motion.div
                key={letter.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ delay: idx * 0.08 }}
                whileHover={{ y: -6 }}
                onClick={() => openEnvelope(letter)}
                className="cursor-pointer group relative"
              >
                {/* Dark Royal Purple Envelope Container */}
                <div className="relative rounded-[26px] bg-gradient-to-br from-[#3A1766] via-[#2B114D] to-[#1D0A36] border-2 border-white/30 shadow-[0_20px_50px_-12px_rgba(7,2,16,0.85)] p-6 pt-12 overflow-hidden min-h-[250px] flex flex-col justify-between">
                  {/* Animated Top Envelope Flap */}
                  <motion.div
                    animate={{ rotateX: isOpen ? 165 : 0 }}
                    transition={{ duration: 0.5, ease: "easeInOut" }}
                    style={{ transformOrigin: "top center" }}
                    className="absolute top-0 inset-x-0 h-24 bg-gradient-to-b from-[#581C87]/80 to-[#3B1768]/65 border-b border-white/25 pointer-events-none"
                  >
                    <svg
                      viewBox="0 0 400 100"
                      preserveAspectRatio="none"
                      className="w-full h-full opacity-55"
                    >
                      <path
                        d="M0,0 L200,90 L400,0"
                        fill="none"
                        stroke="#FFFFFF"
                        strokeWidth="2.5"
                      />
                    </svg>
                  </motion.div>

                  {/* Wax Heart Seal */}
                  <div className="absolute top-12 left-1/2 -translate-x-1/2 -translate-y-1/2 z-10 w-12 h-12 rounded-full bg-white border-2 border-[#C084FC] shadow-lg flex items-center justify-center text-lg group-hover:scale-110 transition-transform">
                    {letter.sealEmoji}
                  </div>

                  <div className="mt-6 text-center relative z-10">
                    <span className="text-[11px] font-bold uppercase tracking-widest text-[#C084FC]">
                      {letter.date}
                    </span>
                    <h3 className="font-cursive text-3xl text-white mt-1">
                      {letter.title}
                    </h3>
                    <p className="font-handwritten text-xl text-[#E2D4F8] mt-2 line-clamp-2">
                      “{letter.preview}”
                    </p>
                  </div>

                  <div className="mt-5 pt-3 border-t border-white/15 flex items-center justify-between text-xs font-bold text-[#E9D5FF]">
                    <span>Anbudan: {letter.to}</span>
                    <span className="inline-flex items-center gap-1 text-white group-hover:translate-x-0.5 transition-transform">
                      <MailOpen className="w-3.5 h-3.5 text-[#C084FC]" />
                      Kaditham Thira
                    </span>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>

      {/* Opened Handwritten Letter Modal (crisp ivory-white stationery) */}
      <AnimatePresence>
        {activeLetter && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-[#090212]/80 backdrop-blur-sm flex items-center justify-center p-4"
            onClick={() => setOpenLetterId(null)}
          >
            <motion.div
              initial={{ y: 40, scale: 0.94, opacity: 0 }}
              animate={{ y: 0, scale: 1, opacity: 1 }}
              exit={{ y: 24, scale: 0.95, opacity: 0 }}
              transition={{ type: "spring", stiffness: 260, damping: 24 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-2xl letter-paper rounded-[28px] border-2 border-[#D8B4FE] p-6 sm:p-10 pl-12 sm:pl-14 relative max-h-[88vh] overflow-y-auto"
            >
              <div className="flex items-center justify-between gap-3 mb-4">
                <div className="flex items-center gap-2">
                  <PinkBow className="w-8 h-6" />
                  <span className="text-xs font-bold uppercase tracking-widest text-[#6D28D9]">
                    Kaiyeluthu Pokkisham
                  </span>
                </div>

                <div className="flex items-center gap-2">
                  {!editing ? (
                    <button
                      type="button"
                      onClick={() => setEditing(true)}
                      className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-white border border-[#C084FC] text-xs font-bold text-[#3B1768] hover:bg-[#F3E8FF] cursor-pointer"
                    >
                      <Edit3 className="w-3.5 h-3.5 text-[#9333EA]" />
                      Edit Pannu
                    </button>
                  ) : (
                    <button
                      type="button"
                      onClick={handleSaveEdit}
                      className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-[#7C3AED] text-white text-xs font-bold shadow cursor-pointer"
                    >
                      <Save className="w-3.5 h-3.5" />
                      Save Pannu
                    </button>
                  )}

                  {letters.length > 1 && (
                    <button
                      type="button"
                      onClick={() => {
                        onDeleteLetter(activeLetter.id);
                        setOpenLetterId(null);
                      }}
                      title="Delete letter"
                      className="p-2 rounded-full bg-white border border-rose-200 text-rose-500 hover:bg-rose-50 cursor-pointer"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  )}

                  <button
                    type="button"
                    onClick={() => setOpenLetterId(null)}
                    aria-label="Close letter"
                    className="p-2 rounded-full bg-white border border-[#C084FC] text-[#3B1768] hover:bg-[#E9D5FF] cursor-pointer"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>
              </div>

              {editing ? (
                <div className="space-y-3 mt-4 text-[#2E1049]">
                  <input
                    type="text"
                    value={draftTitle}
                    onChange={(e) => setDraftTitle(e.target.value)}
                    placeholder="Letter Title"
                    className="w-full px-3.5 py-2 rounded-xl bg-white border border-[#C084FC] font-cursive text-3xl text-[#2E1049]"
                  />
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                    <input
                      type="text"
                      value={draftTo}
                      onChange={(e) => setDraftTo(e.target.value)}
                      placeholder="To"
                      className="px-3 py-2 rounded-xl bg-white border border-[#C084FC] text-sm text-[#2E1049]"
                    />
                    <input
                      type="text"
                      value={draftFrom}
                      onChange={(e) => setDraftFrom(e.target.value)}
                      placeholder="From"
                      className="px-3 py-2 rounded-xl bg-white border border-[#C084FC] text-sm text-[#2E1049]"
                    />
                    <input
                      type="text"
                      value={draftDate}
                      onChange={(e) => setDraftDate(e.target.value)}
                      placeholder="Date"
                      className="px-3 py-2 rounded-xl bg-white border border-[#C084FC] text-sm text-[#2E1049]"
                    />
                  </div>
                  <textarea
                    rows={9}
                    value={draftMessage}
                    onChange={(e) => setDraftMessage(e.target.value)}
                    className="w-full px-4 py-3 rounded-2xl bg-white border border-[#C084FC] font-handwritten text-2xl text-[#2E1049] leading-relaxed"
                  />
                </div>
              ) : (
                <div>
                  <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-[#E9D5FF] pb-3 mb-5">
                    <h3 className="font-cursive text-4xl sm:text-5xl text-[#2E1049]">
                      {activeLetter.title}
                    </h3>
                    <span className="font-handwritten text-xl text-[#7C3AED]">
                      {activeLetter.date}
                    </span>
                  </div>

                  <p className="font-handwritten text-2xl text-[#5B21B6] mb-3">
                    Anbu Niraindha {activeLetter.to}-ku,
                  </p>

                  <div className="font-handwritten text-2xl sm:text-[26px] text-[#2E1049] leading-[32px] whitespace-pre-line">
                    {activeLetter.message}
                  </div>

                  <div className="mt-8 flex items-center justify-between">
                    <SakuraFlower className="w-8 h-8 opacity-80" />
                    <div className="text-right">
                      <p className="font-handwritten text-2xl text-[#4C1D95]">
                        {activeLetter.from}
                      </p>
                      <Heart className="w-4 h-4 text-[#9333EA] fill-[#A855F7] ml-auto mt-1" />
                    </div>
                  </div>
                </div>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Create New Letter Modal */}
      <AnimatePresence>
        {newModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-[#0B0315]/75 backdrop-blur-sm flex items-center justify-center p-4"
            onClick={() => setNewModal(false)}
          >
            <motion.div
              initial={{ scale: 0.94, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.94, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-lg rounded-[30px] bg-gradient-to-br from-[#2B124C] to-[#160829] border-2 border-white/25 p-6 sm:p-8 shadow-2xl text-white"
            >
              <div className="flex items-center justify-between mb-4">
                <h3 className="font-cursive text-4xl text-white">
                  Pudhu Kaditham Ezhudhu 💌
                </h3>
                <button
                  type="button"
                  onClick={() => setNewModal(false)}
                  className="p-2 rounded-full bg-white/15 text-white cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <form onSubmit={handleCreateLetter} className="space-y-3.5">
                <input
                  type="text"
                  value={newTitle}
                  onChange={(e) => setNewTitle(e.target.value)}
                  placeholder="Kaditham Title (e.g. Nalliravu Nandri)"
                  className="w-full px-3.5 py-2.5 rounded-xl bg-[#130722]/90 border border-[#A855F7]/45 text-sm text-white placeholder:text-[#9D84C2]"
                />
                <div className="grid grid-cols-2 gap-3">
                  <input
                    type="text"
                    value={newTo}
                    onChange={(e) => setNewTo(e.target.value)}
                    placeholder="Yaarukku (To)"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-[#130722]/90 border border-[#A855F7]/45 text-sm text-white placeholder:text-[#9D84C2]"
                  />
                  <input
                    type="text"
                    value={newFrom}
                    onChange={(e) => setNewFrom(e.target.value)}
                    placeholder="Yaaritta Irundhu (From)"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-[#130722]/90 border border-[#A855F7]/45 text-sm text-white placeholder:text-[#9D84C2]"
                  />
                </div>
                <textarea
                  required
                  rows={6}
                  value={newMessage}
                  onChange={(e) => setNewMessage(e.target.value)}
                  placeholder="Manasula irukkuradha azhaga ezhudhungo..."
                  className="w-full px-3.5 py-2.5 rounded-xl bg-[#130722]/90 border border-[#A855F7]/45 font-handwritten text-xl text-white placeholder:text-[#9D84C2]"
                />
                <div className="flex justify-end gap-2">
                  <button
                    type="button"
                    onClick={() => setNewModal(false)}
                    className="px-4 py-2 rounded-full bg-white/10 border border-white/25 text-xs font-bold text-white cursor-pointer"
                  >
                    Rathu Pannu
                  </button>
                  <button
                    type="submit"
                    className="px-6 py-2 rounded-full bg-white text-[#3B1768] text-xs font-bold shadow cursor-pointer"
                  >
                    Seal Panni Save Pannu 🎀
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
