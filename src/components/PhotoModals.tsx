"use client";

import React, { useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  Calendar,
  ChevronLeft,
  ChevronRight,
  Edit3,
  Heart,
  ImagePlus,
  RefreshCw,
  Trash2,
  X,
} from "lucide-react";
import {
  MEMORY_CATEGORIES,
  MemoryCategory,
  PhotoMemory,
} from "@/types/memory";
import { compressImageFile } from "@/lib/storage";
import { PinkBow } from "./Decorations";

export function PhotoModals({
  photos,
  selectedPhoto,
  onSelectPhoto,
  onAddPhoto,
  onUpdatePhoto,
  onDeletePhoto,
  addModalOpen,
  setAddModalOpen,
  defaultAddCategory,
}: {
  photos: PhotoMemory[];
  selectedPhoto: PhotoMemory | null;
  onSelectPhoto: (photo: PhotoMemory | null) => void;
  onAddPhoto: (photo: PhotoMemory) => void;
  onUpdatePhoto: (photo: PhotoMemory) => void;
  onDeletePhoto: (id: string) => void;
  addModalOpen: boolean;
  setAddModalOpen: (open: boolean) => void;
  defaultAddCategory: MemoryCategory;
}) {
  const [isEditingLightbox, setIsEditingLightbox] = useState(false);
  const [editTitle, setEditTitle] = useState("");
  const [editCaption, setEditCaption] = useState("");
  const [editDate, setEditDate] = useState("");
  const [editCategory, setEditCategory] =
    useState<MemoryCategory>("Beautiful Moments");
  const [editNote, setEditNote] = useState("");
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);

  const [newTitle, setNewTitle] = useState("");
  const [newCaption, setNewCaption] = useState("");
  const [newDate, setNewDate] = useState(
    new Date().toLocaleDateString("en-US", {
      month: "long",
      day: "2-digit",
      year: "numeric",
    })
  );
  const [newCategory, setNewCategory] =
    useState<MemoryCategory>(defaultAddCategory);
  const [newNote, setNewNote] = useState("");
  const [newPreviewSrc, setNewPreviewSrc] = useState<string>("");
  const [isUploading, setIsUploading] = useState(false);
  const [uploadError, setUploadError] = useState("");

  const addFileInputRef = useRef<HTMLInputElement | null>(null);
  const replaceFileInputRef = useRef<HTMLInputElement | null>(null);

  React.useEffect(() => {
    if (addModalOpen) {
      setNewCategory(defaultAddCategory);
      setUploadError("");
    }
  }, [addModalOpen, defaultAddCategory]);

  React.useEffect(() => {
    if (selectedPhoto) {
      setIsEditingLightbox(false);
      setConfirmDeleteId(null);
      setEditTitle(selectedPhoto.title);
      setEditCaption(selectedPhoto.caption);
      setEditDate(selectedPhoto.date);
      setEditCategory(selectedPhoto.category);
      setEditNote(selectedPhoto.note ?? "");
    }
  }, [selectedPhoto]);

  const handleUploadNewImage = async (file?: File) => {
    if (!file) return;
    setIsUploading(true);
    setUploadError("");
    try {
      const compressed = await compressImageFile(file);
      setNewPreviewSrc(compressed);
    } catch {
      setUploadError(
        "Could not load that image. Please try another JPG, PNG, or WebP file."
      );
    } finally {
      setIsUploading(false);
    }
  };

  const handleReplaceImage = async (file?: File) => {
    if (!file || !selectedPhoto) return;
    try {
      const compressed = await compressImageFile(file);
      const updated = { ...selectedPhoto, src: compressed };
      onUpdatePhoto(updated);
      onSelectPhoto(updated);
    } catch {
      // ignore invalid file
    }
  };

  const handleCreatePhoto = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newPreviewSrc) {
      setUploadError("Please upload a photo first 🎀");
      return;
    }

    const created: PhotoMemory = {
      id: `photo-${Date.now()}`,
      src: newPreviewSrc,
      title: newTitle.trim() || "Sweet New Memory",
      caption:
        newCaption.trim() ||
        "A precious moment captured in Healer's birthday scrapbook.",
      date: newDate.trim() || "Today",
      category: newCategory,
      isFavorite: true,
      aspect: "portrait",
      rotation: Math.random() * 4 - 2,
      note: newNote.trim(),
    };

    onAddPhoto(created);
    setNewTitle("");
    setNewCaption("");
    setNewNote("");
    setNewPreviewSrc("");
    setAddModalOpen(false);
  };

  const handleSaveEdit = () => {
    if (!selectedPhoto) return;
    const updated: PhotoMemory = {
      ...selectedPhoto,
      title: editTitle.trim() || selectedPhoto.title,
      caption: editCaption.trim() || selectedPhoto.caption,
      date: editDate.trim() || selectedPhoto.date,
      category: editCategory,
      note: editNote.trim(),
    };
    onUpdatePhoto(updated);
    onSelectPhoto(updated);
    setIsEditingLightbox(false);
  };

  const currentIndex = selectedPhoto
    ? photos.findIndex((p) => p.id === selectedPhoto.id)
    : -1;

  const navigateLightbox = (dir: -1 | 1) => {
    if (photos.length === 0 || currentIndex === -1) return;
    const nextIdx = (currentIndex + dir + photos.length) % photos.length;
    onSelectPhoto(photos[nextIdx]);
  };

  return (
    <>
      {/* Add Photo Modal */}
      <AnimatePresence>
        {addModalOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-[#0B0315]/75 backdrop-blur-sm flex items-center justify-center p-4"
            onClick={() => setAddModalOpen(false)}
          >
            <motion.div
              initial={{ scale: 0.94, opacity: 0, y: 16 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.94, opacity: 0, y: 16 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-lg rounded-[30px] bg-gradient-to-br from-[#2B124C] to-[#160829] border-2 border-white/25 shadow-2xl p-6 sm:p-8 max-h-[90vh] overflow-y-auto text-white"
            >
              <div className="flex items-center justify-between mb-5">
                <div className="flex items-center gap-2">
                  <PinkBow className="w-8 h-6" />
                  <h3 className="font-cursive text-4xl text-white">
                    Pudhu Polaroid Seru
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setAddModalOpen(false)}
                  className="p-2 rounded-full bg-white/15 text-white hover:bg-white/25 cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <form onSubmit={handleCreatePhoto} className="space-y-4">
                <div
                  onClick={() => addFileInputRef.current?.click()}
                  onDragOver={(e) => e.preventDefault()}
                  onDrop={(e) => {
                    e.preventDefault();
                    const file = e.dataTransfer.files?.[0];
                    void handleUploadNewImage(file);
                  }}
                  className="border-2 border-dashed border-[#C084FC]/60 rounded-2xl p-4 text-center bg-[#130722]/70 hover:bg-[#1F0C38] transition-colors cursor-pointer"
                >
                  <input
                    ref={addFileInputRef}
                    type="file"
                    accept="image/*"
                    className="hidden"
                    onChange={(e) =>
                      void handleUploadNewImage(e.target.files?.[0])
                    }
                  />
                  {newPreviewSrc ? (
                    <div className="space-y-2">
                      <img
                        src={newPreviewSrc}
                        alt="Upload preview"
                        className="max-h-52 mx-auto rounded-xl object-cover shadow"
                      />
                      <p className="text-xs font-semibold text-[#E9D5FF]">
                        Click or drop another image to replace preview
                      </p>
                    </div>
                  ) : (
                    <div className="py-6">
                      <ImagePlus className="w-10 h-10 text-[#C084FC] mx-auto mb-2" />
                      <p className="text-sm font-bold text-white">
                        {isUploading
                          ? "Unnoda Polaroid ready aagudhu..."
                          : "Photo upload panna inga click illana drag & drop pannu"}
                      </p>
                      <p className="text-xs text-[#C4B5FD] mt-1">
                        Browser scrapbook-la nirandharama save aagum
                      </p>
                    </div>
                  )}
                </div>

                {uploadError && (
                  <p className="text-xs font-bold text-rose-300">{uploadError}</p>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-bold text-[#E9D5FF] mb-1">
                      Title
                    </label>
                    <input
                      type="text"
                      value={newTitle}
                      onChange={(e) => setNewTitle(e.target.value)}
                      placeholder="e.g. Velvet Skies Together"
                      className="w-full px-3.5 py-2.5 rounded-xl bg-[#130722]/90 border border-[#A855F7]/45 text-sm text-white placeholder:text-[#9D84C2] focus:outline-none focus:ring-2 focus:ring-[#C084FC]"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-[#E9D5FF] mb-1">
                      Date
                    </label>
                    <input
                      type="text"
                      value={newDate}
                      onChange={(e) => setNewDate(e.target.value)}
                      placeholder="December 29, 2026"
                      className="w-full px-3.5 py-2.5 rounded-xl bg-[#130722]/90 border border-[#A855F7]/45 text-sm text-white placeholder:text-[#9D84C2] focus:outline-none focus:ring-2 focus:ring-[#C084FC]"
                    />
                  </div>
                </div>

                <div>
                    <label className="block text-xs font-bold text-[#E9D5FF] mb-1">
                      Ninaivu Pakkam
                    </label>
                    <select
                      value={newCategory}
                      onChange={(e) =>
                        setNewCategory(e.target.value as MemoryCategory)
                      }
                      className="w-full px-3.5 py-2.5 rounded-xl bg-[#130722]/90 border border-[#A855F7]/45 text-sm text-white focus:outline-none focus:ring-2 focus:ring-[#C084FC]"
                    >
                      {MEMORY_CATEGORIES.map((c) => (
                        <option key={c.id} value={c.id}>
                          {c.emoji} {c.label}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-[#E9D5FF] mb-1">
                      Caption
                    </label>
                    <textarea
                      rows={2}
                      value={newCaption}
                      onChange={(e) => setNewCaption(e.target.value)}
                      placeholder="Indha Polaroid-ku oru sweet caption ezhudhu..."
                      className="w-full px-3.5 py-2.5 rounded-xl bg-[#130722]/90 border border-[#A855F7]/45 text-sm text-white placeholder:text-[#9D84C2] focus:outline-none focus:ring-2 focus:ring-[#C084FC]"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-[#E9D5FF] mb-1">
                      Chinna Kadhai Note (Optional)
                    </label>
                    <input
                      type="text"
                      value={newNote}
                      onChange={(e) => setNewNote(e.target.value)}
                      placeholder="Eppovume marakka koodadha oru chinna vishayam..."
                      className="w-full px-3.5 py-2.5 rounded-xl bg-[#130722]/90 border border-[#A855F7]/45 text-sm text-white placeholder:text-[#9D84C2] focus:outline-none focus:ring-2 focus:ring-[#C084FC]"
                    />
                  </div>

                  <div className="flex justify-end gap-2 pt-2">
                    <button
                      type="button"
                      onClick={() => setAddModalOpen(false)}
                      className="px-5 py-2.5 rounded-full bg-white/10 border border-white/25 text-xs font-bold text-white cursor-pointer"
                    >
                      Rathu Pannu
                    </button>
                    <button
                      type="submit"
                      className="px-6 py-2.5 rounded-full bg-white text-[#3B1768] text-xs font-bold shadow-md hover:bg-[#F3E8FF] cursor-pointer"
                    >
                      Scrapbook-la Save Pannu 💗
                    </button>
                  </div>
              </form>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Fullscreen Lightbox Modal */}
      <AnimatePresence>
        {selectedPhoto && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-[#090212]/85 backdrop-blur-md flex items-center justify-center p-3 sm:p-6"
            onClick={() => onSelectPhoto(null)}
          >
            <input
              ref={replaceFileInputRef}
              type="file"
              accept="image/*"
              className="hidden"
              onChange={(e) => void handleReplaceImage(e.target.files?.[0])}
            />

            <motion.div
              initial={{ scale: 0.94, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.94, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-5xl rounded-[32px] bg-gradient-to-br from-[#2B124C] via-[#1E0B38] to-[#130722] border-2 border-white/25 shadow-2xl overflow-hidden grid grid-cols-1 lg:grid-cols-12 max-h-[92vh] text-white"
            >
              <button
                type="button"
                onClick={() => onSelectPhoto(null)}
                aria-label="Close photo viewer"
                className="absolute top-4 right-4 z-30 p-2.5 rounded-full bg-white text-[#3B1768] shadow hover:bg-[#E9D5FF] transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="lg:col-span-7 bg-[#110520] relative flex items-center justify-center p-4 sm:p-6 min-h-[260px] max-h-[52vh] lg:max-h-[92vh]">
                <img
                  src={selectedPhoto.src}
                  alt={selectedPhoto.title}
                  className="max-h-full max-w-full rounded-2xl object-contain shadow-lg border border-white/15"
                />

                {photos.length > 1 && (
                  <>
                    <button
                      type="button"
                      onClick={() => navigateLightbox(-1)}
                      aria-label="Previous photo"
                      className="absolute left-3 top-1/2 -translate-y-1/2 p-2.5 rounded-full bg-white/90 text-[#3B1768] shadow hover:bg-white cursor-pointer"
                    >
                      <ChevronLeft className="w-5 h-5" />
                    </button>
                    <button
                      type="button"
                      onClick={() => navigateLightbox(1)}
                      aria-label="Next photo"
                      className="absolute right-3 top-1/2 -translate-y-1/2 p-2.5 rounded-full bg-white/90 text-[#3B1768] shadow hover:bg-white cursor-pointer"
                    >
                      <ChevronRight className="w-5 h-5" />
                    </button>
                  </>
                )}
              </div>

              <div className="lg:col-span-5 p-6 sm:p-8 flex flex-col justify-between overflow-y-auto">
                {isEditingLightbox ? (
                  <div className="space-y-3.5 pt-2">
                    <h4 className="font-cursive text-3xl text-white">
                      Edit Polaroid Memory
                    </h4>
                    <div>
                      <label className="block text-xs font-bold text-[#E9D5FF] mb-1">
                        Title
                      </label>
                      <input
                        type="text"
                        value={editTitle}
                        onChange={(e) => setEditTitle(e.target.value)}
                        className="w-full px-3 py-2 rounded-xl bg-[#130722] border border-[#A855F7]/50 text-sm text-white"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-[#E9D5FF] mb-1">
                        Date
                      </label>
                      <input
                        type="text"
                        value={editDate}
                        onChange={(e) => setEditDate(e.target.value)}
                        className="w-full px-3 py-2 rounded-xl bg-[#130722] border border-[#A855F7]/50 text-sm text-white"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-[#E9D5FF] mb-1">
                        Chapter
                      </label>
                      <select
                        value={editCategory}
                        onChange={(e) =>
                          setEditCategory(e.target.value as MemoryCategory)
                        }
                        className="w-full px-3 py-2 rounded-xl bg-[#130722] border border-[#A855F7]/50 text-sm text-white"
                      >
                        {MEMORY_CATEGORIES.map((c) => (
                          <option key={c.id} value={c.id}>
                            {c.id}
                          </option>
                        ))}
                      </select>
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-[#E9D5FF] mb-1">
                        Caption
                      </label>
                      <textarea
                        rows={3}
                        value={editCaption}
                        onChange={(e) => setEditCaption(e.target.value)}
                        className="w-full px-3 py-2 rounded-xl bg-[#130722] border border-[#A855F7]/50 text-sm text-white"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-[#E9D5FF] mb-1">
                        Personal Note
                      </label>
                      <textarea
                        rows={2}
                        value={editNote}
                        onChange={(e) => setEditNote(e.target.value)}
                        className="w-full px-3 py-2 rounded-xl bg-[#130722] border border-[#A855F7]/50 text-sm text-white"
                      />
                    </div>
                    <div className="flex gap-2 pt-2">
                      <button
                        type="button"
                        onClick={() => setIsEditingLightbox(false)}
                        className="px-4 py-2 rounded-full bg-white/10 border border-white/25 text-xs font-bold text-white cursor-pointer"
                      >
                        Cancel
                      </button>
                      <button
                        type="button"
                        onClick={handleSaveEdit}
                        className="px-5 py-2 rounded-full bg-white text-[#3B1768] text-xs font-bold cursor-pointer"
                      >
                        Save Changes
                      </button>
                    </div>
                  </div>
                ) : (
                  <div>
                    <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/15 border border-white/25 text-[#F3E8FF] text-xs font-bold mb-3">
                      <span>{selectedPhoto.category}</span>
                    </div>

                    <h3 className="font-cursive text-4xl sm:text-5xl text-white leading-tight">
                      {selectedPhoto.title}
                    </h3>

                    <p className="text-xs font-bold text-[#C084FC] mt-1.5 flex items-center gap-1.5">
                      <Calendar className="w-3.5 h-3.5" />
                      {selectedPhoto.date}
                    </p>

                    <p className="mt-4 text-sm sm:text-base text-[#E9D5FF] leading-relaxed">
                      {selectedPhoto.caption}
                    </p>

                    {selectedPhoto.note && (
                      <div className="mt-5 p-4 rounded-2xl bg-white/10 border border-white/20">
                        <p className="font-handwritten text-xl text-white leading-snug">
                          “{selectedPhoto.note}”
                        </p>
                      </div>
                    )}
                  </div>
                )}

                <div className="mt-6 pt-5 border-t border-white/15 flex flex-wrap items-center gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      const updated = {
                        ...selectedPhoto,
                        isFavorite: !selectedPhoto.isFavorite,
                      };
                      onUpdatePhoto(updated);
                      onSelectPhoto(updated);
                    }}
                    className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full text-xs font-bold border transition-colors cursor-pointer ${
                      selectedPhoto.isFavorite
                        ? "bg-white text-[#3B1768] border-white"
                        : "bg-white/10 text-white border-white/25"
                    }`}
                  >
                    <Heart
                      className={`w-3.5 h-3.5 ${
                        selectedPhoto.isFavorite
                          ? "fill-[#9333EA] text-[#9333EA]"
                          : ""
                      }`}
                    />
                      {selectedPhoto.isFavorite ? "Pidichadhu" : "Favourite"}
                    </button>

                    <button
                      type="button"
                      onClick={() => setIsEditingLightbox(true)}
                      className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-white/10 text-white border border-white/25 text-xs font-bold hover:bg-white/20 cursor-pointer"
                    >
                      <Edit3 className="w-3.5 h-3.5 text-[#C084FC]" />
                      Edit Pannu
                    </button>

                    <button
                      type="button"
                      onClick={() => replaceFileInputRef.current?.click()}
                      className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-white/10 text-white border border-white/25 text-xs font-bold hover:bg-white/20 cursor-pointer"
                    >
                      <RefreshCw className="w-3.5 h-3.5 text-[#C084FC]" />
                      Photo Maathu
                    </button>

                    {confirmDeleteId === selectedPhoto.id ? (
                      <div className="flex items-center gap-1.5 ml-auto">
                        <button
                          type="button"
                          onClick={() => {
                            onDeletePhoto(selectedPhoto.id);
                            onSelectPhoto(null);
                          }}
                          className="px-3.5 py-2 rounded-full bg-rose-500 text-white text-xs font-bold cursor-pointer"
                        >
                          Confirm Delete
                        </button>
                        <button
                          type="button"
                          onClick={() => setConfirmDeleteId(null)}
                          className="px-3 py-2 rounded-full bg-white/10 border border-white/25 text-xs font-bold text-white cursor-pointer"
                        >
                          Vechikko
                        </button>
                      </div>
                    ) : (
                      <button
                        type="button"
                        onClick={() => setConfirmDeleteId(selectedPhoto.id)}
                        className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-rose-500/20 text-rose-200 border border-rose-400/40 text-xs font-bold hover:bg-rose-500/35 ml-auto cursor-pointer"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                        Delete
                      </button>
                    )}
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
