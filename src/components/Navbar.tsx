"use client";

import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  Camera,
  Heart,
  Lock,
  Mail,
  Menu,
  Sparkles,
  Settings,
  X,
} from "lucide-react";
import { PinkBow } from "./Decorations";

const NAV_ITEMS = [
  { label: "Welcome", href: "#welcome", icon: Heart },
  { label: "Our Memories", href: "#memories", icon: Sparkles },
  { label: "Gallery", href: "#gallery", icon: Camera },
  { label: "Timeline", href: "#timeline", icon: Heart },
  { label: "Letters", href: "#letters", icon: Mail },
  { label: "Surprise", href: "#surprise", icon: Lock },
];

export function Navbar({
  onOpenBackupModal,
  floatingAnimations,
  onToggleAnimations,
}: {
  onOpenBackupModal: () => void;
  floatingAnimations: boolean;
  onToggleAnimations: () => void;
}) {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="fixed top-4 inset-x-0 z-40 px-4 pointer-events-none">
      <div className="max-w-6xl mx-auto pointer-events-auto">
        <nav className="glass-pink rounded-full px-4 sm:px-6 py-2.5 flex items-center justify-between gap-3">
          <a
            href="#welcome"
            className="flex items-center gap-2.5 group shrink-0"
          >
            <PinkBow className="w-8 h-6 transition-transform duration-300 group-hover:scale-110" />
            <span className="font-cursive text-2xl sm:text-3xl text-[#7A3552] leading-none pt-1">
              My Little World
            </span>
          </a>

          <div className="hidden lg:flex items-center gap-1">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="px-3.5 py-1.5 rounded-full text-sm font-semibold text-[#7A3552]/85 hover:text-[#5A293E] hover:bg-[#FFD6E5]/65 transition-all"
              >
                {item.label}
              </a>
            ))}
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={onToggleAnimations}
              title={
                floatingAnimations
                  ? "Pause floating hearts & butterflies"
                  : "Enable floating hearts & butterflies"
              }
              className={`hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold border transition-all cursor-pointer ${
                floatingAnimations
                  ? "bg-[#FFF0F5] border-[#F8BFD4] text-[#9A4769]"
                  : "bg-white/70 border-[#FFD6E5] text-[#8B556B]"
              }`}
            >
              <Sparkles className="w-3.5 h-3.5" />
              {floatingAnimations ? "Dreamy FX On" : "FX Paused"}
            </button>

            <button
              type="button"
              onClick={onOpenBackupModal}
              title="Scrapbook Backup & Settings"
              className="p-2 rounded-full bg-white/80 hover:bg-[#FFD6E5]/70 text-[#7A3552] border border-[#F8BFD4]/70 transition-all cursor-pointer"
              aria-label="Open Scrapbook Settings"
            >
              <Settings className="w-4 h-4" />
            </button>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              className="lg:hidden p-2 rounded-full bg-white/80 hover:bg-[#FFD6E5]/70 text-[#7A3552] border border-[#F8BFD4]/70 transition-all cursor-pointer"
              aria-label="Toggle Menu"
            >
              {mobileOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
            </button>
          </div>
        </nav>

        <AnimatePresence>
          {mobileOpen && (
            <motion.div
              initial={{ opacity: 0, y: -10, scale: 0.98 }}
              animate={{ opacity: 1, y: 8, scale: 1 }}
              exit={{ opacity: 0, y: -10, scale: 0.98 }}
              transition={{ duration: 0.22 }}
              className="lg:hidden glass-pink rounded-3xl p-4 mt-2 flex flex-col gap-1.5"
            >
              {NAV_ITEMS.map((item) => {
                const Icon = item.icon;
                return (
                  <a
                    key={item.href}
                    href={item.href}
                    onClick={() => setMobileOpen(false)}
                    className="flex items-center gap-3 px-4 py-2.5 rounded-2xl text-sm font-semibold text-[#6D314B] hover:bg-[#FFD6E5]/60 transition-colors"
                  >
                    <Icon className="w-4 h-4 text-[#E98BAF]" />
                    {item.label}
                  </a>
                );
              })}
              <button
                type="button"
                onClick={() => {
                  onToggleAnimations();
                  setMobileOpen(false);
                }}
                className="flex items-center gap-3 px-4 py-2.5 rounded-2xl text-sm font-semibold text-[#6D314B] hover:bg-[#FFD6E5]/60 transition-colors text-left cursor-pointer"
              >
                <Sparkles className="w-4 h-4 text-[#E98BAF]" />
                {floatingAnimations
                  ? "Pause Floating Hearts & Butterflies"
                  : "Resume Floating Hearts & Butterflies"}
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </header>
  );
}
