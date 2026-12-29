"use client";

import React from "react";
import { motion } from "framer-motion";

export function PinkBow({
  className = "w-10 h-7",
  color = "#9333EA",
  highlight = "#F3E8FF",
}: {
  className?: string;
  color?: string;
  highlight?: string;
}) {
  return (
    <svg
      viewBox="0 0 120 80"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      {/* Ribbon tails */}
      <path
        d="M55 44 C44 58, 34 70, 24 75 C28 65, 36 53, 47 41 Z"
        fill={color}
      />
      <path
        d="M65 44 C76 58, 86 70, 96 75 C92 65, 84 53, 73 41 Z"
        fill={color}
      />
      {/* Left loop */}
      <path
        d="M56 38 C35 12, 6 16, 12 38 C16 54, 42 48, 56 40 Z"
        fill={highlight}
        stroke={color}
        strokeWidth="3"
      />
      {/* Right loop */}
      <path
        d="M64 38 C85 12, 114 16, 108 38 C104 54, 78 48, 64 40 Z"
        fill={highlight}
        stroke={color}
        strokeWidth="3"
      />
      {/* Center knot */}
      <rect
        x="51"
        y="30"
        width="18"
        height="16"
        rx="8"
        fill={color}
        stroke="#FFFFFF"
        strokeWidth="2"
      />
    </svg>
  );
}

export function SakuraFlower({
  className = "w-7 h-7",
  petalColor = "#F3E8FF",
  centerColor = "#A855F7",
}: {
  className?: string;
  petalColor?: string;
  centerColor?: string;
}) {
  return (
    <svg
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      {[0, 72, 144, 216, 288].map((deg) => (
        <path
          key={deg}
          d="M32 30 C25 14, 27 5, 32 8 C37 5, 39 14, 32 30 Z"
          fill={petalColor}
          stroke={centerColor}
          strokeWidth="1.2"
          transform={`rotate(${deg} 32 32)`}
        />
      ))}
      <circle cx="32" cy="32" r="5" fill={centerColor} />
      <circle cx="32" cy="32" r="2.2" fill="#FFFFFF" />
    </svg>
  );
}

export function ButterflySvg({
  className = "w-8 h-8",
  primary = "#E9D5FF",
  accent = "#A855F7",
}: {
  className?: string;
  primary?: string;
  accent?: string;
}) {
  return (
    <svg
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={`${className} animate-flutter`}
      aria-hidden="true"
    >
      <path
        d="M31 31 C20 12, 4 14, 8 29 C11 39, 23 39, 31 34 Z"
        fill={primary}
        stroke={accent}
        strokeWidth="1.5"
      />
      <path
        d="M33 31 C44 12, 60 14, 56 29 C53 39, 41 39, 33 34 Z"
        fill={primary}
        stroke={accent}
        strokeWidth="1.5"
      />
      <path
        d="M31 35 C22 38, 12 48, 18 54 C24 58, 30 47, 31 37 Z"
        fill="#FFFFFF"
        stroke={accent}
        strokeWidth="1.5"
      />
      <path
        d="M33 35 C42 38, 52 48, 46 54 C40 58, 34 47, 33 37 Z"
        fill="#FFFFFF"
        stroke={accent}
        strokeWidth="1.5"
      />
      <rect x="30.5" y="22" width="3" height="20" rx="1.5" fill={accent} />
      <path d="M31 23 C28 17, 25 16, 24 17" stroke="#FFFFFF" strokeWidth="1.3" strokeLinecap="round" />
      <path d="M33 23 C36 17, 39 16, 40 17" stroke="#FFFFFF" strokeWidth="1.3" strokeLinecap="round" />
    </svg>
  );
}

export function RibbonSectionHeader({
  eyebrow,
  title,
  subtitle,
}: {
  eyebrow: string;
  title: string;
  subtitle?: string;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className="text-center max-w-2xl mx-auto mb-12 px-4"
    >
      <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#2A114A]/85 border border-[#C084FC]/45 shadow-md mb-3">
        <SakuraFlower className="w-4 h-4" />
        <span className="text-xs font-semibold tracking-widest uppercase text-[#E9D5FF]">
          {eyebrow}
        </span>
        <SakuraFlower className="w-4 h-4" />
      </div>
      <h2 className="font-cursive text-5xl sm:text-6xl text-white leading-tight drop-shadow-[0_4px_18px_rgba(168,85,247,0.55)]">
        {title}
      </h2>
      {subtitle && (
        <p className="mt-3 text-sm sm:text-base text-[#D8C5F2] font-medium leading-relaxed">
          {subtitle}
        </p>
      )}
      <div className="mt-5 flex items-center justify-center gap-3">
        <span className="h-[1.5px] w-14 bg-gradient-to-r from-transparent to-[#C084FC]" />
        <PinkBow className="w-8 h-6" />
        <span className="h-[1.5px] w-14 bg-gradient-to-l from-transparent to-[#C084FC]" />
      </div>
    </motion.div>
  );
}

interface FloatingParticle {
  id: number;
  left: string;
  delay: number;
  duration: number;
  size: number;
  kind: "heart" | "butterfly" | "flower";
  sway: number;
}

const PARTICLES: FloatingParticle[] = [
  { id: 1, left: "5%", delay: 0, duration: 15, size: 18, kind: "heart", sway: 24 },
  { id: 2, left: "14%", delay: 3.5, duration: 18, size: 24, kind: "butterfly", sway: -32 },
  { id: 3, left: "24%", delay: 1.8, duration: 14, size: 16, kind: "flower", sway: 20 },
  { id: 4, left: "36%", delay: 6, duration: 19, size: 15, kind: "heart", sway: -22 },
  { id: 5, left: "48%", delay: 2.2, duration: 16, size: 22, kind: "butterfly", sway: 28 },
  { id: 6, left: "61%", delay: 4.8, duration: 17, size: 18, kind: "flower", sway: -18 },
  { id: 7, left: "74%", delay: 0.9, duration: 15, size: 16, kind: "heart", sway: 26 },
  { id: 8, left: "85%", delay: 5.2, duration: 18, size: 24, kind: "butterfly", sway: -25 },
  { id: 9, left: "93%", delay: 2.9, duration: 14, size: 17, kind: "flower", sway: 18 },
];

export function FloatingAtmosphere({ enabled }: { enabled: boolean }) {
  if (!enabled) return null;

  return (
    <div
      className="pointer-events-none fixed inset-0 overflow-hidden z-10"
      aria-hidden="true"
    >
      {PARTICLES.map((p) => (
        <motion.div
          key={p.id}
          initial={{ y: "106vh", x: 0, opacity: 0 }}
          animate={{
            y: "-12vh",
            x: [0, p.sway, -p.sway * 0.6, p.sway * 0.5, 0],
            opacity: [0, 0.72, 0.82, 0.65, 0],
            rotate: p.kind === "flower" ? [0, 120, 240, 360] : [0, 8, -8, 4, 0],
          }}
          transition={{
            duration: p.duration,
            delay: p.delay,
            repeat: Infinity,
            ease: "linear",
          }}
          style={{ left: p.left, position: "absolute" }}
        >
          {p.kind === "heart" && (
            <svg width={p.size} height={p.size} viewBox="0 0 24 24" fill="#D8B4FE">
              <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
            </svg>
          )}
          {p.kind === "butterfly" && <ButterflySvg className="w-7 h-7 opacity-85" />}
          {p.kind === "flower" && <SakuraFlower className="w-6 h-6 opacity-85" />}
        </motion.div>
      ))}
    </div>
  );
}
