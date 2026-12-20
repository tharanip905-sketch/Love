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
          eyebrow="Love Letters & Notes"
          title="Sealed With Pink Ribbons"
          subtitle="Tap an envelope to break the wax seal, unfold a handwritten letter, or write and edit your own personal messages."
        />

        <div className="flex justify-center mb-12">
          <button
            type="button"
            onClick={() => setNewModal(true)}
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full glass-pink text-[#6A2B46] font-bold text-sm hover:bg-white hover:-translate-y-0.5 transition-all cursor-pointer"
          >
            <Plus className="w-4 h-4 text-[#E98BAF]" />
            <span>Write a New Love Letter</span>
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
                {/* Envelope Container */}
                <div className="relative rounded-[26px] bg-gradient-to-br from-[#FFF8FB] via-[#FFE6F0] to-[#FFD6E5] border-2 border-white shadow-[0_18px_40px_-12px_rgba(233,139,175,0.42)] p-6 pt-12 overflow-hidden min-h-[250px] flex flex-col justify-between">
                  {/* Animated Top Envelope Flap */}
                  <motion.div
                    animate={{ rotateX: isOpen ? 165 : 0 }}
                    transition={{ duration: 0.5, ease: "easeInOut" }}
                    style={{ transformOrigin: "top center" }}
                    className="absolute top-0 inset-x-0 h-24 bg-gradient-to-b from-[#F8BFD4]/75 to-[#FFD6E5]/55 border-b border-white/80 pointer-events-none"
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
                        strokeWidth="3"
                      />
                    </svg>
                  </motion.div>

                  {/* Wax Heart Seal */}
                  <div className="absolute top-12 left-1/2 -translate-x-1/2 -translate-y-1/2 z-10 w-12 h-12 rounded-full bg-gradient-to-br from-[#E98BAF] to-[#D46B94] border-2 border-white shadow-md flex items-center justify-center text-lg group-hover:scale-110 transition-transform">
                    {letter.sealEmoji}
                  </div>

                  <div className="mt-6 text-center relative z-10">
                    <span className="text-[11px] font-bold uppercase tracking-widest text-[#B35D7F]">
                      {letter.date}
                    </span>
                    <h3 className="font-cursive text-3xl text-[#6A2B46] mt-1">
                      {letter.title}
                    </h3>
                    <p className="font-handwritten text-xl text-[#8B556B] mt-2 line-clamp-2">
                      “{letter.preview}”
                    </p>
                  </div>

                  <div className="mt-5 pt-3 border-t border-white/75 flex items-center justify-between text-xs font-bold text-[#9A4769]">
                    <span>To: {letter.to}</span>
                    <span className="inline-flex items-center gap-1 group-hover:translate-x-0.5 transition-transform">
                      <MailOpen className="w-3.5 h-3.5 text-[#E98BAF]" />
                      Open Letter
                    </span>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>

      {/* Opened Handwritten Letter Modal */}
      <AnimatePresence>
        {activeLetter && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-[#491D30]/55 backdrop-blur-sm flex items-center justify-center p-4"
            onClick={() => setOpenLetterId(null)}
          >
            <motion.div
              initial={{ y: 40, scale: 0.94, opacity: 0 }}
              animate={{ y: 0, scale: 1, opacity: 1 }}
              exit={{ y: 24, scale: 0.95, opacity: 0 }}
              transition={{ type: "spring", stiffness: 260, damping: 24 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-2xl letter-paper rounded-[28px] border-2 border-[#F8BFD4] p-6 sm:p-10 pl-12 sm:pl-14 relative max-h-[88vh] overflow-y-auto"
            >
              {/* Decorative top bow */}
              <div className="flex items-center justify-between gap-3 mb-4">
                <div className="flex items-center gap-2">
                  <PinkBow className="w-8 h-6" />
                  <span className="text-xs font-bold uppercase tracking-widest text-[#B35D7F]">
                    Handwritten Keepsake
                  </span>
                </div>

                <div className="flex items-center gap-2">
                  {!editing ? (
                    <button
                      type="button"
                      onClick={() => setEditing(true)}
                      className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-white border border-[#F8BFD4] text-xs font-bold text-[#7A3552] hover:bg-[#FFF0F5] cursor-pointer"
                    >
                      <Edit3 className="w-3.5 h-3.5 text-[#E98BAF]" />
                      Edit Letter
                    </button>
                  ) : (
                    <button
                      type="button"
                      onClick={handleSaveEdit}
                      className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-[#E98BAF] text-white text-xs font-bold shadow cursor-pointer"
                    >
                      <Save className="w-3.5 h-3.5" />
                      Save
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
                    className="p-2 rounded-full bg-white border border-[#F8BFD4] text-[#7A3552] hover:bg-[#FFD6E5] cursor-pointer"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>
              </div>

              {editing ? (
                <div className="space-y-3 mt-4">
                  <input
                    type="text"
                    value={draftTitle}
                    onChange={(e) => setDraftTitle(e.target.value)}
                    placeholder="Letter Title"
                    className="w-full px-3.5 py-2 rounded-xl bg-white/90 border border-[#F8BFD4] font-cursive text-3xl text-[#6A2B46]"
                  />
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                    <input
                      type="text"
                      value={draftTo}
                      onChange={(e) => setDraftTo(e.target.value)}
                      placeholder="To"
                      className="px-3 py-2 rounded-xl bg-white/90 border border-[#F8BFD4] text-sm"
                    />
                    <input
                      type="text"
                      value={draftFrom}
                      onChange={(e) => setDraftFrom(e.target.value)}
                      placeholder="From"
                      className="px-3 py-2 rounded-xl bg-white/90 border border-[#F8BFD4] text-sm"
                    />
                    <input
                      type="text"
                      value={draftDate}
                      onChange={(e) => setDraftDate(e.target.value)}
                      placeholder="Date"
                      className="px-3 py-2 rounded-xl bg-white/90 border border-[#F8BFD4] text-sm"
                    />
                  </div>
                  <textarea
                    rows={9}
                    value={draftMessage}
                    onChange={(e) => setDraftMessage(e.target.value)}
                    className="w-full px-4 py-3 rounded-2xl bg-white/90 border border-[#F8BFD4] font-handwritten text-2xl text-[#5A293E] leading-relaxed"
                  />
                </div>
              ) : (
                <div>
                  <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-[#FFD6E5] pb-3 mb-5">
                    <h3 className="font-cursive text-4xl sm:text-5xl text-[#6A2B46]">
                      {activeLetter.title}
                    </h3>
                    <span className="font-handwritten text-xl text-[#B35D7F]">
                      {activeLetter.date}
                    </span>
                  </div>

                  <p className="font-handwritten text-2xl text-[#9A4769] mb-3">
                    Dearest {activeLetter.to},
                  </p>

                  <div className="font-handwritten text-2xl sm:text-[26px] text-[#5A293E] leading-[32px] whitespace-pre-line">
                    {activeLetter.message}
                  </div>

                  <div className="mt-8 flex items-center justify-between">
                    <SakuraFlower className="w-8 h-8 opacity-75" />
                    <div className="text-right">
                      <p className="font-handwritten text-2xl text-[#7A3552]">
                        {activeLetter.from}
                      </p>
                      <Heart className="w-4 h-4 text-[#E98BAF] fill-[#E98BAF] ml-auto mt-1" />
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
            className="fixed inset-0 z-50 bg-[#491D30]/45 backdrop-blur-sm flex items-center justify-center p-4"
            onClick={() => setNewModal(false)}
          >
            <motion.div
              initial={{ scale: 0.94, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.94, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-lg rounded-[30px] bg-gradient-to-br from-white to-[#FFF0F5] border-2 border-[#F8BFD4] p-6 sm:p-8 shadow-2xl"
            >
              <div className="flex items-center justify-between mb-4">
                <h3 className="font-cursive text-4xl text-[#6A2B46]">
                  Write a New Letter 💌
                </h3>
                <button
                  type="button"
                  onClick={() => setNewModal(false)}
                  className="p-2 rounded-full bg-[#FFF0F5] text-[#7A3552] cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <form onSubmit={handleCreateLetter} className="space-y-3.5">
                <input
                  type="text"
                  value={newTitle}
                  onChange={(e) => setNewTitle(e.target.value)}
                  placeholder="Letter Title (e.g. Midnight Gratitude)"
                  className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-[#F8BFD4] text-sm"
                />
                <div className="grid grid-cols-2 gap-3">
                  <input
                    type="text"
                    value={newTo}
                    onChange={(e) => setNewTo(e.target.value)}
                    placeholder="To"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-[#F8BFD4] text-sm"
                  />
                  <input
                    type="text"
                    value={newFrom}
                    onChange={(e) => setNewFrom(e.target.value)}
                    placeholder="From"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-[#F8BFD4] text-sm"
                  />
                </div>
                <textarea
                  required
                  rows={6}
                  value={newMessage}
                  onChange={(e) => setNewMessage(e.target.value)}
                  placeholder="Pour your favorite memory or message onto the page..."
                  className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-[#F8BFD4] font-handwritten text-xl"
                />
                <div className="flex justify-end gap-2">
                  <button
                    type="button"
                    onClick={() => setNewModal(false)}
                    className="px-4 py-2 rounded-full bg-white border border-[#F8BFD4] text-xs font-bold text-[#7A3552] cursor-pointer"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="px-6 py-2 rounded-full bg-[#E98BAF] text-white text-xs font-bold shadow cursor-pointer"
                  >
                    Seal & Save Envelope 🎀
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
