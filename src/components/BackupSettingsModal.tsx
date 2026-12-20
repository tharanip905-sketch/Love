"use client";

import React, { useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Download, KeyRound, RotateCcw, Upload, X } from "lucide-react";
import { ScrapbookDataState } from "@/lib/storage";
import { PinkBow } from "./Decorations";

export function BackupSettingsModal({
  open,
  onClose,
  data,
  onUpdatePasscode,
  onImportData,
  onResetAll,
}: {
  open: boolean;
  onClose: () => void;
  data: ScrapbookDataState;
  onUpdatePasscode: (newPasscode: string, newHint: string) => void;
  onImportData: (imported: ScrapbookDataState) => void;
  onResetAll: () => void;
}) {
  const [passcode, setPasscode] = useState(data.settings.secretPasscode);
  const [hint, setHint] = useState(data.settings.secretHint);
  const [statusMsg, setStatusMsg] = useState("");
  const importRef = useRef<HTMLInputElement | null>(null);

  React.useEffect(() => {
    if (open) {
      setPasscode(data.settings.secretPasscode);
      setHint(data.settings.secretHint);
      setStatusMsg("");
    }
  }, [open, data.settings]);

  const handleExport = () => {
    const blob = new Blob([JSON.stringify(data, null, 2)], {
      type: "application/json",
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `my-little-world-scrapbook-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
    setStatusMsg("Scrapbook backup downloaded! 🎀");
  };

  const handleImportFile = async (file?: File) => {
    if (!file) return;
    try {
      const text = await file.text();
      const parsed = JSON.parse(text) as ScrapbookDataState;
      if (parsed.photos && parsed.timeline && parsed.letters) {
        onImportData(parsed);
        setStatusMsg("Scrapbook restored successfully! 💗");
      } else {
        setStatusMsg("That file doesn't look like a valid scrapbook backup.");
      }
    } catch {
      setStatusMsg("Could not read that JSON backup file.");
    }
  };

  const handleSavePasscode = (e: React.FormEvent) => {
    e.preventDefault();
    if (!passcode.trim()) return;
    onUpdatePasscode(passcode.trim(), hint.trim());
    setStatusMsg("Secret Vault passcode updated! ✨");
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 bg-[#491D30]/45 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={onClose}
        >
          <motion.div
            initial={{ scale: 0.94, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.94, opacity: 0 }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-md rounded-[30px] bg-gradient-to-br from-white to-[#FFF0F5] border-2 border-[#F8BFD4] p-6 shadow-2xl space-y-5"
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <PinkBow className="w-7 h-5" />
                <h3 className="font-cursive text-3xl text-[#6A2B46]">
                  Scrapbook Settings
                </h3>
              </div>
              <button
                type="button"
                onClick={onClose}
                className="p-2 rounded-full bg-[#FFF0F5] text-[#7A3552] cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <form
              onSubmit={handleSavePasscode}
              className="rounded-2xl bg-white/85 border border-[#FFD6E5] p-4 space-y-2.5"
            >
              <label className="text-xs font-bold text-[#7A3552] flex items-center gap-1.5">
                <KeyRound className="w-3.5 h-3.5 text-[#E98BAF]" />
                Secret Vault Passcode & Hint
              </label>
              <input
                type="text"
                value={passcode}
                onChange={(e) => setPasscode(e.target.value)}
                placeholder="Passcode"
                className="w-full px-3 py-2 rounded-xl border border-[#F8BFD4] text-sm"
              />
              <input
                type="text"
                value={hint}
                onChange={(e) => setHint(e.target.value)}
                placeholder="Hint shown on lock screen"
                className="w-full px-3 py-2 rounded-xl border border-[#F8BFD4] text-xs"
              />
              <button
                type="submit"
                className="px-4 py-1.5 rounded-full bg-[#E98BAF] text-white text-xs font-bold cursor-pointer"
              >
                Update Secret Key
              </button>
            </form>

            <div className="rounded-2xl bg-white/85 border border-[#FFD6E5] p-4 space-y-2.5">
              <p className="text-xs font-bold text-[#7A3552]">
                Backup & Restore Memories
              </p>
              <div className="flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={handleExport}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#FFF0F5] border border-[#F8BFD4] text-xs font-bold text-[#6A2B46] cursor-pointer"
                >
                  <Download className="w-3.5 h-3.5 text-[#E98BAF]" />
                  Export JSON
                </button>
                <button
                  type="button"
                  onClick={() => importRef.current?.click()}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#FFF0F5] border border-[#F8BFD4] text-xs font-bold text-[#6A2B46] cursor-pointer"
                >
                  <Upload className="w-3.5 h-3.5 text-[#E98BAF]" />
                  Import JSON
                </button>
                <input
                  ref={importRef}
                  type="file"
                  accept="application/json"
                  className="hidden"
                  onChange={(e) => void handleImportFile(e.target.files?.[0])}
                />
              </div>

              <div className="pt-2 border-t border-[#FFD6E5]">
                <button
                  type="button"
                  onClick={() => {
                    onResetAll();
                    setStatusMsg("Reset to original dreamy memories! 🌸");
                  }}
                  className="inline-flex items-center gap-1.5 text-xs font-bold text-rose-500 hover:underline cursor-pointer"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  Reset Scrapbook to Default Memories
                </button>
              </div>
            </div>

            {statusMsg && (
              <p className="text-xs font-bold text-[#9A4769] text-center">
                {statusMsg}
              </p>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
