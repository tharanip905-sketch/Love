"use client";

import React, { useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Download, RotateCcw, Upload, X } from "lucide-react";
import { ScrapbookDataState } from "@/lib/storage";
import { PinkBow } from "./Decorations";

export function BackupSettingsModal({
  open,
  onClose,
  data,
  onImportData,
  onResetAll,
}: {
  open: boolean;
  onClose: () => void;
  data: ScrapbookDataState;
  onImportData: (imported: ScrapbookDataState) => void;
  onResetAll: () => void;
}) {
  const [statusMsg, setStatusMsg] = useState("");
  const importRef = useRef<HTMLInputElement | null>(null);

  React.useEffect(() => {
    if (open) {
      setStatusMsg("");
    }
  }, [open]);

  const handleExport = () => {
    const blob = new Blob([JSON.stringify(data, null, 2)], {
      type: "application/json",
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `happiest-birthday-healer-scrapbook-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
    setStatusMsg("Scrapbook backup download aayiduchu! 🎀");
  };

  const handleImportFile = async (file?: File) => {
    if (!file) return;
    try {
      const text = await file.text();
      const parsed = JSON.parse(text) as ScrapbookDataState;
      if (parsed.photos && parsed.letters) {
        onImportData(parsed);
        setStatusMsg("Scrapbook restore aayiduchu! 💗");
      } else {
        setStatusMsg("Idhu valid scrapbook backup file maadhiri theriyala.");
      }
    } catch {
      setStatusMsg("Indha JSON backup file-a padikka mudiyala.");
    }
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 bg-[#0B0315]/75 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={onClose}
        >
          <motion.div
            initial={{ scale: 0.94, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.94, opacity: 0 }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-md rounded-[30px] bg-gradient-to-br from-[#2B124C] to-[#160829] border-2 border-white/25 p-6 shadow-2xl space-y-5 text-white"
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <PinkBow className="w-7 h-5" />
                <h3 className="font-cursive text-3xl text-white">
                  Scrapbook Amaippugal
                </h3>
              </div>
              <button
                type="button"
                onClick={onClose}
                className="p-2 rounded-full bg-white/15 text-white cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="rounded-2xl bg-[#130722]/75 border border-white/15 p-4 space-y-2.5">
              <p className="text-xs font-bold text-[#E9D5FF]">
                Memories Backup &amp; Restore
              </p>
              <div className="flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={handleExport}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-white/15 border border-white/25 text-xs font-bold text-white hover:bg-white/25 cursor-pointer"
                >
                  <Download className="w-3.5 h-3.5 text-[#C084FC]" />
                  JSON Download Pannu
                </button>
                <button
                  type="button"
                  onClick={() => importRef.current?.click()}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-white/15 border border-white/25 text-xs font-bold text-white hover:bg-white/25 cursor-pointer"
                >
                  <Upload className="w-3.5 h-3.5 text-[#C084FC]" />
                  JSON Restore Pannu
                </button>
                <input
                  ref={importRef}
                  type="file"
                  accept="application/json"
                  className="hidden"
                  onChange={(e) => void handleImportFile(e.target.files?.[0])}
                />
              </div>

              <div className="pt-2 border-t border-white/15">
                <button
                  type="button"
                  onClick={() => {
                    onResetAll();
                    setStatusMsg("Default Tanglish ninaivugalukku maathiyachu! 🌸");
                  }}
                  className="inline-flex items-center gap-1.5 text-xs font-bold text-rose-300 hover:underline cursor-pointer"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  Default Ninaivugalukku Maathu
                </button>
              </div>
            </div>

            {statusMsg && (
              <p className="text-xs font-bold text-[#E9D5FF] text-center">
                {statusMsg}
              </p>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
