"use client";

import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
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
  { label: "Varaverpu", href: "#welcome", icon: Heart },
  { label: "Birthday 🎂", href: "#birthday", icon: Sparkles },
  { label: "Ninaivugal", href: "#memories", icon: Sparkles },
  { label: "Kadithangal", href: "#letters", icon: Mail },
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
            <span className="font-cursive text-2xl sm:text-3xl text-white leading-none pt-1">
              Happiest Birthday Healer
            </span>
          </a>

          <div className="hidden lg:flex items-center gap-1">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="px-3.5 py-1.5 rounded-full text-sm font-semibold text-[#E9D5FF] hover:text-white hover:bg-white/15 transition-all"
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
                  ? "bg-[#7C3AED]/45 border-[#C084FC]/60 text-white"
                  : "bg-white/10 border-white/25 text-[#D8C5F2]"
              }`}
            >
              <Sparkles className="w-3.5 h-3.5 text-[#E9D5FF]" />
              {floatingAnimations ? "Kanavu FX On" : "FX Niruthu"}
            </button>

            <button
              type="button"
              onClick={onOpenBackupModal}
              title="Scrapbook Backup & Settings"
              className="p-2 rounded-full bg-white/12 hover:bg-white/22 text-white border border-white/25 transition-all cursor-pointer"
              aria-label="Open Scrapbook Settings"
            >
              <Settings className="w-4 h-4" />
            </button>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              className="lg:hidden p-2 rounded-full bg-white/12 hover:bg-white/22 text-white border border-white/25 transition-all cursor-pointer"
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
                    className="flex items-center gap-3 px-4 py-2.5 rounded-2xl text-sm font-semibold text-[#F3E8FF] hover:bg-white/15 transition-colors"
                  >
                    <Icon className="w-4 h-4 text-[#C084FC]" />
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
                className="flex items-center gap-3 px-4 py-2.5 rounded-2xl text-sm font-semibold text-[#F3E8FF] hover:bg-white/15 transition-colors text-left cursor-pointer"
              >
                <Sparkles className="w-4 h-4 text-[#C084FC]" />
                {floatingAnimations
                  ? "Parakkura Hearts & Butterflies Niruthu"
                  : "Parakkura Hearts & Butterflies Podu"}
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </header>
  );
}
