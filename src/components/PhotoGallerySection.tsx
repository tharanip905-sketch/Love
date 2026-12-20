"use client";

import React, { useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  Calendar,
  Camera,
  ChevronLeft,
  ChevronRight,
  Edit3,
  Heart,
  ImagePlus,
  Plus,
  RefreshCw,
  Search,
  Trash2,
  X,
} from "lucide-react";
import {
  MEMORY_CATEGORIES,
  MemoryCategory,
  PhotoMemory,
} from "@/types/memory";
import { compressImageFile } from "@/lib/storage";
import { PinkBow, RibbonSectionHeader } from "./Decorations";

type FilterOption = "All" | "Favourites" | MemoryCategory;

export function PhotoGallerySection({
  photos,
  selectedCategory,
  onSelectCategory,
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
  selectedCategory: FilterOption;
  onSelectCategory: (cat: FilterOption) => void;
  selectedPhoto: PhotoMemory | null;
  onSelectPhoto: (photo: PhotoMemory | null) => void;
  onAddPhoto: (photo: PhotoMemory) => void;
  onUpdatePhoto: (photo: PhotoMemory) => void;
  onDeletePhoto: (id: string) => void;
  addModalOpen: boolean;
  setAddModalOpen: (open: boolean) => void;
  defaultAddCategory: MemoryCategory;
}) {
  const [searchQuery, setSearchQuery] = useState("");
  const [isEditingLightbox, setIsEditingLightbox] = useState(false);
  const [editTitle, setEditTitle] = useState("");
  const [editCaption, setEditCaption] = useState("");
  const [editDate, setEditDate] = useState("");
  const [editCategory, setEditCategory] =
    useState<MemoryCategory>("Beautiful Moments");
  const [editNote, setEditNote] = useState("");
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);

  // Add photo modal state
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

  // Sync modal default category when opened from a specific section
  React.useEffect(() => {
    if (addModalOpen) {
      setNewCategory(defaultAddCategory);
      setUploadError("");
    }
  }, [addModalOpen, defaultAddCategory]);

  // Sync edit form whenever selected photo changes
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

  const filteredPhotos = photos.filter((photo) => {
    const matchesCat =
      selectedCategory === "All"
        ? true
        : selectedCategory === "Favourites"
          ? Boolean(photo.isFavorite)
          : photo.category === selectedCategory;

    const q = searchQuery.trim().toLowerCase();
    const matchesQuery =
      !q ||
      photo.title.toLowerCase().includes(q) ||
      photo.caption.toLowerCase().includes(q) ||
      photo.category.toLowerCase().includes(q) ||
      photo.date.toLowerCase().includes(q);

    return matchesCat && matchesQuery;
  });

  const handleUploadNewImage = async (file?: File) => {
    if (!file) return;
    setIsUploading(true);
    setUploadError("");
    try {
      const compressed = await compressImageFile(file);
      setNewPreviewSrc(compressed);
    } catch {
      setUploadError("Could not load that image. Please try another JPG, PNG, or WebP file.");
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
        newCaption.trim() || "A precious moment captured in our pink scrapbook.",
      date: newDate.trim() || "Today",
      category: newCategory,
      isFavorite: true,
      aspect: "portrait",
      rotation: (Math.random() * 4 - 2),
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
    ? filteredPhotos.findIndex((p) => p.id === selectedPhoto.id)
    : -1;

  const navigateLightbox = (dir: -1 | 1) => {
    if (filteredPhotos.length === 0 || currentIndex === -1) return;
    const nextIdx =
      (currentIndex + dir + filteredPhotos.length) % filteredPhotos.length;
    onSelectPhoto(filteredPhotos[nextIdx]);
  };

  return (
    <section id="gallery" className="py-20 px-4 sm:px-6 relative z-20">
      <div className="max-w-7xl mx-auto">
        <RibbonSectionHeader
          eyebrow="Polaroid Pinterest Gallery"
          title="Framed Little Moments"
          subtitle="Click any Polaroid to open it full-screen, edit captions, replace photos, or upload brand-new snapshots saved right in your browser."
        />

        {/* Controls Bar: Search, Filters & Upload CTA */}
        <div className="glass-pink rounded-[28px] p-4 sm:p-5 mb-10 flex flex-col gap-4">
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
            <div className="relative flex-1 max-w-md">
              <Search className="w-4 h-4 text-[#B35D7F] absolute left-4 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search captions, titles, dates..."
                className="w-full pl-11 pr-4 py-2.5 rounded-full bg-white/90 border border-[#F8BFD4] text-sm text-[#5A293E] placeholder:text-[#B37C92] focus:outline-none focus:ring-2 focus:ring-[#E98BAF]"
              />
            </div>

            <button
              type="button"
              onClick={() => setAddModalOpen(true)}
              className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-gradient-to-r from-[#E98BAF] to-[#F2A6C3] text-white font-bold text-sm shadow-[0_10px_25px_-6px_rgba(233,139,175,0.7)] hover:brightness-105 hover:-translate-y-0.5 transition-all cursor-pointer"
            >
              <Plus className="w-4 h-4" />
              <span>Upload New Polaroid</span>
            </button>
          </div>

          {/* Category filter pills */}
          <div className="flex flex-wrap items-center gap-2">
            {(
              [
                "All",
                "Favourites",
                ...MEMORY_CATEGORIES.map((c) => c.id),
              ] as FilterOption[]
            ).map((cat) => {
              const active = selectedCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => onSelectCategory(cat)}
                  className={`px-3.5 py-1.5 rounded-full text-xs font-bold transition-all cursor-pointer border ${
                    active
                      ? "bg-[#E98BAF] text-white border-[#E98BAF] shadow-sm"
                      : "bg-white/80 text-[#7A3552] border-[#FFD6E5] hover:bg-[#FFF0F5]"
                  }`}
                >
                  {cat === "Favourites" ? "💗 Favourites" : cat}
                </button>
              );
            })}
          </div>
        </div>

        {/* Pinterest-Style Masonry Grid */}
        {filteredPhotos.length === 0 ? (
          <div className="glass-pink rounded-3xl p-12 text-center max-w-lg mx-auto">
            <Camera className="w-10 h-10 text-[#E98BAF] mx-auto mb-3" />
            <h3 className="font-cursive text-4xl text-[#6A2B46]">
              No matching Polaroids
            </h3>
            <p className="text-sm text-[#8B556B] mt-2 mb-5">
              Try clearing your filter or upload a brand-new memory into this collection!
            </p>
            <button
              type="button"
              onClick={() => {
                onSelectCategory("All");
                setSearchQuery("");
              }}
              className="px-5 py-2.5 rounded-full bg-[#E98BAF] text-white text-sm font-bold cursor-pointer"
            >
              Show All Photos
            </button>
          </div>
        ) : (
          <div className="columns-1 sm:columns-2 lg:columns-3 xl:columns-4 gap-6 space-y-6">
            {filteredPhotos.map((photo, idx) => {
              const tilt =
                photo.rotation ?? (idx % 2 === 0 ? -1.2 : 1.4);
              const aspectClass =
                photo.aspect === "portrait"
                  ? "aspect-[3/4]"
                  : photo.aspect === "landscape"
                    ? "aspect-[4/3]"
                    : "aspect-square";

              return (
                <motion.article
                  key={photo.id}
                  layout
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.12 }}
                  transition={{ duration: 0.45 }}
                  style={{ transform: `rotate(${tilt}deg)` }}
                  whileHover={{ rotate: 0, scale: 1.02 }}
                  onClick={() => onSelectPhoto(photo)}
                  className="break-inside-avoid polaroid-frame cursor-pointer relative group"
                >
                  {/* Washi tape or cute bow accent */}
                  {idx % 3 === 0 ? (
                    <div className="flex justify-center -mt-6 mb-1.5">
                      <PinkBow className="w-10 h-6" />
                    </div>
                  ) : (
                    <div className="washi-tape h-4 w-20 rounded-sm mx-auto -mt-5 mb-2" />
                  )}

                  <div
                    className={`${aspectClass} w-full rounded-xl overflow-hidden bg-[#FFF0F5] relative`}
                  >
                    <img
                      src={photo.src}
                      alt={photo.title}
                      loading="lazy"
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />

                    {/* Favorite button on card */}
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        onUpdatePhoto({
                          ...photo,
                          isFavorite: !photo.isFavorite,
                        });
                      }}
                      aria-label="Toggle Favorite"
                      className="absolute top-2.5 right-2.5 w-8 h-8 rounded-full bg-white/90 hover:bg-white flex items-center justify-center shadow transition-transform hover:scale-110 cursor-pointer"
                    >
                      <Heart
                        className={`w-4 h-4 ${
                          photo.isFavorite
                            ? "text-[#E98BAF] fill-[#E98BAF]"
                            : "text-[#B37C92]"
                        }`}
                      />
                    </button>

                    <span className="absolute bottom-2.5 left-2.5 px-2.5 py-1 rounded-full bg-white/88 backdrop-blur-sm text-[10px] font-bold text-[#7A3552] shadow-sm">
                      {photo.category}
                    </span>
                  </div>

                  <div className="mt-3 px-1">
                    <h4 className="font-handwritten text-2xl text-[#5A293E] leading-snug">
                      {photo.title}
                    </h4>
                    <p className="text-xs text-[#8B556B] mt-1 leading-relaxed line-clamp-3">
                      {photo.caption}
                    </p>
                    <div className="mt-2.5 flex items-center justify-between text-[11px] font-semibold text-[#B35D7F]">
                      <span className="inline-flex items-center gap-1">
                        <Calendar className="w-3 h-3" />
                        {photo.date}
                      </span>
                      <span className="opacity-0 group-hover:opacity-100 transition-opacity">
                        Click to view ✨
                      </span>
                    </div>
                  </div>
                </motion.article>
              );
            })}
          </div>
        )}
      </div>

      {/* Add Photo Modal */}
      <AnimatePresence>
        {addModalOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-[#491D30]/45 backdrop-blur-sm flex items-center justify-center p-4"
            onClick={() => setAddModalOpen(false)}
          >
            <motion.div
              initial={{ scale: 0.94, opacity: 0, y: 16 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.94, opacity: 0, y: 16 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-lg rounded-[30px] bg-gradient-to-br from-white to-[#FFF0F5] border-2 border-[#F8BFD4] shadow-2xl p-6 sm:p-8 max-h-[90vh] overflow-y-auto"
            >
              <div className="flex items-center justify-between mb-5">
                <div className="flex items-center gap-2">
                  <PinkBow className="w-8 h-6" />
                  <h3 className="font-cursive text-4xl text-[#6A2B46]">
                    Add New Polaroid
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setAddModalOpen(false)}
                  className="p-2 rounded-full bg-[#FFF0F5] text-[#7A3552] hover:bg-[#FFD6E5] cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <form onSubmit={handleCreatePhoto} className="space-y-4">
                {/* Upload box */}
                <div
                  onClick={() => addFileInputRef.current?.click()}
                  onDragOver={(e) => e.preventDefault()}
                  onDrop={(e) => {
                    e.preventDefault();
                    const file = e.dataTransfer.files?.[0];
                    void handleUploadNewImage(file);
                  }}
                  className="border-2 border-dashed border-[#E98BAF] rounded-2xl p-4 text-center bg-white/80 hover:bg-[#FFF0F5]/80 transition-colors cursor-pointer"
                >
                  <input
                    ref={addFileInputRef}
                    type="file"
                    accept="image/*"
                    className="hidden"
                    onChange={(e) => void handleUploadNewImage(e.target.files?.[0])}
                  />
                  {newPreviewSrc ? (
                    <div className="space-y-2">
                      <img
                        src={newPreviewSrc}
                        alt="Upload preview"
                        className="max-h-52 mx-auto rounded-xl object-cover shadow"
                      />
                      <p className="text-xs font-semibold text-[#9A4769]">
                        Click or drop another image to replace preview
                      </p>
                    </div>
                  ) : (
                    <div className="py-6">
                      <ImagePlus className="w-10 h-10 text-[#E98BAF] mx-auto mb-2" />
                      <p className="text-sm font-bold text-[#6A2B46]">
                        {isUploading
                          ? "Preparing your Polaroid..."
                          : "Click or drag & drop a photo here"}
                      </p>
                      <p className="text-xs text-[#8B556B] mt-1">
                        Saved permanently in your browser scrapbook
                      </p>
                    </div>
                  )}
                </div>

                {uploadError && (
                  <p className="text-xs font-bold text-rose-600">{uploadError}</p>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-bold text-[#7A3552] mb-1">
                      Title
                    </label>
                    <input
                      type="text"
                      value={newTitle}
                      onChange={(e) => setNewTitle(e.target.value)}
                      placeholder="e.g. Pink Skies Together"
                      className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-[#F8BFD4] text-sm text-[#5A293E] focus:outline-none focus:ring-2 focus:ring-[#E98BAF]"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-[#7A3552] mb-1">
                      Date
                    </label>
                    <input
                      type="text"
                      value={newDate}
                      onChange={(e) => setNewDate(e.target.value)}
                      placeholder="December 20, 2026"
                      className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-[#F8BFD4] text-sm text-[#5A293E] focus:outline-none focus:ring-2 focus:ring-[#E98BAF]"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-[#7A3552] mb-1">
                    Memory Chapter
                  </label>
                  <select
                    value={newCategory}
                    onChange={(e) =>
                      setNewCategory(e.target.value as MemoryCategory)
                    }
                    className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-[#F8BFD4] text-sm text-[#5A293E] focus:outline-none focus:ring-2 focus:ring-[#E98BAF]"
                  >
                    {MEMORY_CATEGORIES.map((c) => (
                      <option key={c.id} value={c.id}>
                        {c.emoji} {c.id}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold text-[#7A3552] mb-1">
                    Caption
                  </label>
                  <textarea
                    rows={2}
                    value={newCaption}
                    onChange={(e) => setNewCaption(e.target.value)}
                    placeholder="Write a sweet caption for this Polaroid..."
                    className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-[#F8BFD4] text-sm text-[#5A293E] focus:outline-none focus:ring-2 focus:ring-[#E98BAF]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-[#7A3552] mb-1">
                    Little Backstory Note (Optional)
                  </label>
                  <input
                    type="text"
                    value={newNote}
                    onChange={(e) => setNewNote(e.target.value)}
                    placeholder="A tiny detail you never want to forget..."
                    className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-[#F8BFD4] text-sm text-[#5A293E] focus:outline-none focus:ring-2 focus:ring-[#E98BAF]"
                  />
                </div>

                <div className="flex justify-end gap-2 pt-2">
                  <button
                    type="button"
                    onClick={() => setAddModalOpen(false)}
                    className="px-5 py-2.5 rounded-full bg-white border border-[#F8BFD4] text-xs font-bold text-[#7A3552] cursor-pointer"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="px-6 py-2.5 rounded-full bg-[#E98BAF] text-white text-xs font-bold shadow-md hover:bg-[#de7da3] cursor-pointer"
                  >
                    Save to Scrapbook 💗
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
            className="fixed inset-0 z-50 bg-[#3B1726]/75 backdrop-blur-md flex items-center justify-center p-3 sm:p-6"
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
              className="relative w-full max-w-5xl rounded-[32px] bg-gradient-to-br from-white via-[#FFF7FA] to-[#FFEAF2] border-2 border-white shadow-2xl overflow-hidden grid grid-cols-1 lg:grid-cols-12 max-h-[92vh]"
            >
              {/* Close button */}
              <button
                type="button"
                onClick={() => onSelectPhoto(null)}
                aria-label="Close gallery viewer"
                className="absolute top-4 right-4 z-30 p-2.5 rounded-full bg-white/90 text-[#6A2B46] shadow hover:bg-[#FFD6E5] transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>

              {/* Image panel */}
              <div className="lg:col-span-7 bg-[#FFF0F5] relative flex items-center justify-center p-4 sm:p-6 min-h-[260px] max-h-[52vh] lg:max-h-[92vh]">
                <img
                  src={selectedPhoto.src}
                  alt={selectedPhoto.title}
                  className="max-h-full max-w-full rounded-2xl object-contain shadow-lg"
                />

                {filteredPhotos.length > 1 && (
                  <>
                    <button
                      type="button"
                      onClick={() => navigateLightbox(-1)}
                      aria-label="Previous photo"
                      className="absolute left-3 top-1/2 -translate-y-1/2 p-2.5 rounded-full bg-white/85 text-[#6A2B46] shadow hover:bg-white cursor-pointer"
                    >
                      <ChevronLeft className="w-5 h-5" />
                    </button>
                    <button
                      type="button"
                      onClick={() => navigateLightbox(1)}
                      aria-label="Next photo"
                      className="absolute right-3 top-1/2 -translate-y-1/2 p-2.5 rounded-full bg-white/85 text-[#6A2B46] shadow hover:bg-white cursor-pointer"
                    >
                      <ChevronRight className="w-5 h-5" />
                    </button>
                  </>
                )}
              </div>

              {/* Details & CRUD panel */}
              <div className="lg:col-span-5 p-6 sm:p-8 flex flex-col justify-between overflow-y-auto">
                {isEditingLightbox ? (
                  <div className="space-y-3.5 pt-2">
                    <h4 className="font-cursive text-3xl text-[#6A2B46]">
                      Edit Polaroid Memory
                    </h4>
                    <div>
                      <label className="block text-xs font-bold text-[#7A3552] mb-1">
                        Title
                      </label>
                      <input
                        type="text"
                        value={editTitle}
                        onChange={(e) => setEditTitle(e.target.value)}
                        className="w-full px-3 py-2 rounded-xl bg-white border border-[#F8BFD4] text-sm"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-[#7A3552] mb-1">
                        Date
                      </label>
                      <input
                        type="text"
                        value={editDate}
                        onChange={(e) => setEditDate(e.target.value)}
                        className="w-full px-3 py-2 rounded-xl bg-white border border-[#F8BFD4] text-sm"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-[#7A3552] mb-1">
                        Chapter
                      </label>
                      <select
                        value={editCategory}
                        onChange={(e) =>
                          setEditCategory(e.target.value as MemoryCategory)
                        }
                        className="w-full px-3 py-2 rounded-xl bg-white border border-[#F8BFD4] text-sm"
                      >
                        {MEMORY_CATEGORIES.map((c) => (
                          <option key={c.id} value={c.id}>
                            {c.id}
                          </option>
                        ))}
                      </select>
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-[#7A3552] mb-1">
                        Caption
                      </label>
                      <textarea
                        rows={3}
                        value={editCaption}
                        onChange={(e) => setEditCaption(e.target.value)}
                        className="w-full px-3 py-2 rounded-xl bg-white border border-[#F8BFD4] text-sm"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-[#7A3552] mb-1">
                        Personal Note
                      </label>
                      <textarea
                        rows={2}
                        value={editNote}
                        onChange={(e) => setEditNote(e.target.value)}
                        className="w-full px-3 py-2 rounded-xl bg-white border border-[#F8BFD4] text-sm"
                      />
                    </div>
                    <div className="flex gap-2 pt-2">
                      <button
                        type="button"
                        onClick={() => setIsEditingLightbox(false)}
                        className="px-4 py-2 rounded-full bg-white border border-[#F8BFD4] text-xs font-bold text-[#7A3552] cursor-pointer"
                      >
                        Cancel
                      </button>
                      <button
                        type="button"
                        onClick={handleSaveEdit}
                        className="px-5 py-2 rounded-full bg-[#E98BAF] text-white text-xs font-bold cursor-pointer"
                      >
                        Save Changes
                      </button>
                    </div>
                  </div>
                ) : (
                  <div>
                    <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#FFD6E5]/70 text-[#8A3B5B] text-xs font-bold mb-3">
                      <span>{selectedPhoto.category}</span>
                    </div>

                    <h3 className="font-cursive text-4xl sm:text-5xl text-[#6A2B46] leading-tight">
                      {selectedPhoto.title}
                    </h3>

                    <p className="text-xs font-bold text-[#B35D7F] mt-1.5 flex items-center gap-1.5">
                      <Calendar className="w-3.5 h-3.5" />
                      {selectedPhoto.date}
                    </p>

                    <p className="mt-4 text-sm sm:text-base text-[#5A293E] leading-relaxed">
                      {selectedPhoto.caption}
                    </p>

                    {selectedPhoto.note && (
                      <div className="mt-5 p-4 rounded-2xl bg-white/85 border border-[#FFD6E5]">
                        <p className="font-handwritten text-xl text-[#7A3552] leading-snug">
                          “{selectedPhoto.note}”
                        </p>
                      </div>
                    )}
                  </div>
                )}

                {/* Action buttons */}
                <div className="mt-6 pt-5 border-t border-[#F8BFD4]/50 flex flex-wrap items-center gap-2">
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
                        ? "bg-[#E98BAF] text-white border-[#E98BAF]"
                        : "bg-white text-[#7A3552] border-[#F8BFD4]"
                    }`}
                  >
                    <Heart
                      className={`w-3.5 h-3.5 ${
                        selectedPhoto.isFavorite ? "fill-white" : ""
                      }`}
                    />
                    {selectedPhoto.isFavorite ? "Favourited" : "Favourite"}
                  </button>

                  <button
                    type="button"
                    onClick={() => setIsEditingLightbox(true)}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-white text-[#7A3552] border border-[#F8BFD4] text-xs font-bold hover:bg-[#FFF0F5] cursor-pointer"
                  >
                    <Edit3 className="w-3.5 h-3.5 text-[#E98BAF]" />
                    Edit
                  </button>

                  <button
                    type="button"
                    onClick={() => replaceFileInputRef.current?.click()}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-white text-[#7A3552] border border-[#F8BFD4] text-xs font-bold hover:bg-[#FFF0F5] cursor-pointer"
                  >
                    <RefreshCw className="w-3.5 h-3.5 text-[#E98BAF]" />
                    Replace Photo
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
                        className="px-3 py-2 rounded-full bg-white border border-[#F8BFD4] text-xs font-bold text-[#7A3552] cursor-pointer"
                      >
                        Keep
                      </button>
                    </div>
                  ) : (
                    <button
                      type="button"
                      onClick={() => setConfirmDeleteId(selectedPhoto.id)}
                      className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-white text-rose-600 border border-rose-200 text-xs font-bold hover:bg-rose-50 ml-auto cursor-pointer"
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
    </section>
  );
}
