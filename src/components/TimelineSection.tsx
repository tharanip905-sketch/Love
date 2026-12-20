"use client";

import React, { useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Calendar, Heart, ImagePlus, Plus, Trash2, X } from "lucide-react";
import { TimelineMemory } from "@/types/memory";
import { compressImageFile } from "@/lib/storage";
import { PinkBow, RibbonSectionHeader } from "./Decorations";

export function TimelineSection({
  items,
  onAddItem,
  onDeleteItem,
}: {
  items: TimelineMemory[];
  onAddItem: (item: TimelineMemory) => void;
  onDeleteItem: (id: string) => void;
}) {
  const [modalOpen, setModalOpen] = useState(false);
  const [title, setTitle] = useState("");
  const [date, setDate] = useState("");
  const [badge, setBadge] = useState("Special Day");
  const [caption, setCaption] = useState("");
  const [image, setImage] = useState("/images/cherry-blossoms.jpg");
  const fileRef = useRef<HTMLInputElement | null>(null);

  const handleUpload = async (file?: File) => {
    if (!file) return;
    try {
      const compressed = await compressImageFile(file, 1000, 0.85);
      setImage(compressed);
    } catch {
      // ignore invalid file
    }
  };

  const handleCreate = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;
    onAddItem({
      id: `tl-${Date.now()}`,
      title: title.trim(),
      date:
        date.trim() ||
        new Date().toLocaleDateString("en-US", {
          month: "long",
          day: "2-digit",
          year: "numeric",
        }),
      badge: badge.trim() || "Cherished",
      caption:
        caption.trim() || "Another sweet milestone written into our timeline.",
      image,
    });
    setTitle("");
    setDate("");
    setCaption("");
    setModalOpen(false);
  };

  return (
    <section id="timeline" className="py-20 px-4 sm:px-6 relative z-20">
      <div className="max-w-5xl mx-auto">
        <RibbonSectionHeader
          eyebrow="Memory Timeline"
          title="Footprints Along Our Story"
          subtitle="Every date, bloom, and quiet milestone connected by pastel pink ribbons."
        />

        <div className="flex justify-center mb-12">
          <button
            type="button"
            onClick={() => setModalOpen(true)}
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full glass-pink text-[#6A2B46] font-bold text-sm hover:bg-white hover:-translate-y-0.5 transition-all cursor-pointer"
          >
            <Plus className="w-4 h-4 text-[#E98BAF]" />
            <span>Add Timeline Milestone</span>
          </button>
        </div>

        <div className="relative">
          {/* Vertical pink gradient line */}
          <div
            className="absolute left-5 md:left-1/2 top-0 bottom-0 w-1 -translate-x-1/2 rounded-full bg-gradient-to-b from-[#FFD6E5] via-[#E98BAF] to-[#F8BFD4]"
            aria-hidden="true"
          />

          <div className="space-y-12">
            {items.map((item, idx) => {
              const isLeft = idx % 2 === 0;
              return (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, y: 28 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.25 }}
                  transition={{ duration: 0.55 }}
                  className={`relative flex flex-col md:flex-row items-start md:items-center ${
                    isLeft ? "md:flex-row" : "md:flex-row-reverse"
                  }`}
                >
                  {/* Heart Node */}
                  <div className="absolute left-5 md:left-1/2 -translate-x-1/2 top-6 md:top-1/2 md:-translate-y-1/2 z-20">
                    <motion.div
                      whileHover={{ scale: 1.2 }}
                      className="w-10 h-10 rounded-full bg-white border-2 border-[#E98BAF] shadow-[0_0_20px_rgba(233,139,175,0.55)] flex items-center justify-center"
                    >
                      <Heart className="w-4 h-4 text-[#E98BAF] fill-[#E98BAF]" />
                    </motion.div>
                  </div>

                  {/* Card */}
                  <div
                    className={`w-full md:w-[calc(50%-2.5rem)] pl-14 md:pl-0 ${
                      isLeft ? "md:pr-4" : "md:pl-4"
                    }`}
                  >
                    <div className="glass-blush rounded-[28px] p-4 sm:p-5 relative group">
                      <button
                        type="button"
                        onClick={() => onDeleteItem(item.id)}
                        aria-label="Remove timeline milestone"
                        className="absolute top-3 right-3 opacity-0 group-hover:opacity-100 p-1.5 rounded-full bg-white/90 text-rose-500 hover:bg-rose-50 transition-opacity cursor-pointer"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>

                      <div className="flex flex-col sm:flex-row gap-4 items-center">
                        <div className="w-full sm:w-32 h-44 sm:h-32 rounded-2xl overflow-hidden bg-[#FFF0F5] shrink-0 border border-white shadow-sm">
                          <img
                            src={item.image}
                            alt={item.title}
                            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                          />
                        </div>

                        <div className="flex-1 min-w-0">
                          <div className="flex flex-wrap items-center gap-2 mb-1.5">
                            <span className="px-2.5 py-0.5 rounded-full bg-[#FFD6E5] text-[#7A3552] text-[11px] font-bold">
                              {item.badge}
                            </span>
                            <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#B35D7F]">
                              <Calendar className="w-3 h-3" />
                              {item.date}
                            </span>
                          </div>
                          <h3 className="font-cursive text-3xl text-[#6A2B46] leading-tight">
                            {item.title}
                          </h3>
                          <p className="text-xs sm:text-sm text-[#7D445B] mt-1.5 leading-relaxed">
                            {item.caption}
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Add Timeline Modal */}
      <AnimatePresence>
        {modalOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-[#491D30]/45 backdrop-blur-sm flex items-center justify-center p-4"
            onClick={() => setModalOpen(false)}
          >
            <motion.div
              initial={{ scale: 0.94, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.94, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-md rounded-[30px] bg-gradient-to-br from-white to-[#FFF0F5] border-2 border-[#F8BFD4] p-6 shadow-2xl"
            >
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-2">
                  <PinkBow className="w-7 h-5" />
                  <h3 className="font-cursive text-3xl text-[#6A2B46]">
                    New Timeline Chapter
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setModalOpen(false)}
                  className="p-2 rounded-full bg-[#FFF0F5] text-[#7A3552] cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <form onSubmit={handleCreate} className="space-y-3.5">
                <div
                  onClick={() => fileRef.current?.click()}
                  className="flex items-center gap-3 p-3 rounded-2xl bg-white border border-dashed border-[#E98BAF] cursor-pointer hover:bg-[#FFF0F5]"
                >
                  <input
                    ref={fileRef}
                    type="file"
                    accept="image/*"
                    className="hidden"
                    onChange={(e) => void handleUpload(e.target.files?.[0])}
                  />
                  <img
                    src={image}
                    alt="Milestone preview"
                    className="w-16 h-16 rounded-xl object-cover"
                  />
                  <div className="text-xs text-[#7A3552]">
                    <p className="font-bold flex items-center gap-1">
                      <ImagePlus className="w-3.5 h-3.5 text-[#E98BAF]" />
                      Choose Photo
                    </p>
                    <p className="text-[#8B556B]">
                      Click to upload your own image
                    </p>
                  </div>
                </div>

                <input
                  type="text"
                  required
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="Milestone Title (e.g. Our Cozy Rainy Cafe)"
                  className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-[#F8BFD4] text-sm"
                />

                <div className="grid grid-cols-2 gap-2.5">
                  <input
                    type="text"
                    value={date}
                    onChange={(e) => setDate(e.target.value)}
                    placeholder="Date (e.g. Dec 20, 2026)"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-[#F8BFD4] text-sm"
                  />
                  <input
                    type="text"
                    value={badge}
                    onChange={(e) => setBadge(e.target.value)}
                    placeholder="Badge (e.g. Sweet Day)"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-[#F8BFD4] text-sm"
                  />
                </div>

                <textarea
                  rows={3}
                  value={caption}
                  onChange={(e) => setCaption(e.target.value)}
                  placeholder="Write the story behind this moment..."
                  className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-[#F8BFD4] text-sm"
                />

                <div className="flex justify-end gap-2 pt-1">
                  <button
                    type="button"
                    onClick={() => setModalOpen(false)}
                    className="px-4 py-2 rounded-full bg-white border border-[#F8BFD4] text-xs font-bold text-[#7A3552] cursor-pointer"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="px-5 py-2 rounded-full bg-[#E98BAF] text-white text-xs font-bold shadow cursor-pointer"
                  >
                    Save Milestone 💗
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
