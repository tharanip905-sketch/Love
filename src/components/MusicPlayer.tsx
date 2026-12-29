"use client";

import React, { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  Disc3,
  Music,
  Pause,
  Play,
  Upload,
  Volume2,
  VolumeX,
  ChevronDown,
} from "lucide-react";
import { BuiltinTrackMode, dreamyMusicBox } from "@/lib/audio";
import { readAudioFileAsDataUrl } from "@/lib/storage";

export function MusicPlayer({
  customMusicName,
  customMusicDataUrl,
  onSaveCustomMusic,
}: {
  customMusicName?: string;
  customMusicDataUrl?: string;
  onSaveCustomMusic: (name?: string, dataUrl?: string) => void;
}) {
  const [isPlaying, setIsPlaying] = useState(false);
  const [expanded, setExpanded] = useState(false);
  const [volume, setVolume] = useState(0.45);
  const [muted, setMuted] = useState(false);
  const [builtinMode, setBuiltinMode] = useState<BuiltinTrackMode>("birthday");
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const fileRef = useRef<HTMLInputElement | null>(null);

  const hasCustomTrack = Boolean(customMusicDataUrl);

  useEffect(() => {
    const effectiveVol = muted ? 0 : volume;
    dreamyMusicBox.setVolume(effectiveVol);
    if (audioRef.current) {
      audioRef.current.volume = effectiveVol;
    }
  }, [volume, muted]);

  useEffect(() => {
    return () => {
      dreamyMusicBox.stop();
    };
  }, []);

  const togglePlay = () => {
    if (hasCustomTrack && audioRef.current) {
      dreamyMusicBox.stop();
      if (isPlaying) {
        audioRef.current.pause();
        setIsPlaying(false);
      } else {
        void audioRef.current.play();
        setIsPlaying(true);
      }
      return;
    }

    if (isPlaying) {
      dreamyMusicBox.stop();
      setIsPlaying(false);
    } else {
      dreamyMusicBox.setMode(builtinMode);
      dreamyMusicBox.setVolume(muted ? 0 : volume);
      dreamyMusicBox.start();
      setIsPlaying(true);
    }
  };

  const switchBuiltinTrack = (mode: BuiltinTrackMode) => {
    setBuiltinMode(mode);
    dreamyMusicBox.setMode(mode);
    if (hasCustomTrack) {
      if (audioRef.current) audioRef.current.pause();
      onSaveCustomMusic(undefined, undefined);
    }
    if (isPlaying) {
      dreamyMusicBox.stop();
      dreamyMusicBox.start();
    }
  };

  const handleUploadTrack = async (file?: File) => {
    if (!file) return;
    try {
      const dataUrl = await readAudioFileAsDataUrl(file);
      dreamyMusicBox.stop();
      setIsPlaying(false);
      onSaveCustomMusic(file.name, dataUrl);
    } catch {
      // ignore invalid audio
    }
  };

  const currentTrackTitle = customMusicName
    ? customMusicName
    : builtinMode === "birthday"
      ? "Happy Birthday Music Box 🎂"
      : "Velvet Music Box Waltz 💜";

  return (
    <div className="fixed bottom-4 right-4 z-40">
      {customMusicDataUrl && (
        <audio
          ref={audioRef}
          src={customMusicDataUrl}
          loop
          onEnded={() => setIsPlaying(false)}
        />
      )}

      <AnimatePresence>
        {expanded && (
          <motion.div
            initial={{ opacity: 0, y: 12, scale: 0.94 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.94 }}
            className="mb-2.5 w-76 rounded-[26px] glass-pink p-4 shadow-xl text-white"
          >
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs font-bold text-[#E9D5FF] flex items-center gap-1.5">
                <Music className="w-3.5 h-3.5 text-[#C084FC]" />
                Scrapbook Isai
              </span>
              <button
                type="button"
                onClick={() => setExpanded(false)}
                className="p-1 rounded-full hover:bg-white/15 text-white cursor-pointer"
                aria-label="Minimize music panel"
              >
                <ChevronDown className="w-4 h-4" />
              </button>
            </div>

            <p className="text-xs font-semibold text-white truncate">
              {currentTrackTitle}
            </p>

            {/* Built-in Melody Selector */}
            <div className="mt-2.5 grid grid-cols-2 gap-1.5">
              <button
                type="button"
                onClick={() => switchBuiltinTrack("birthday")}
                className={`px-2.5 py-1.5 rounded-xl text-[11px] font-bold border cursor-pointer transition-colors ${
                  !hasCustomTrack && builtinMode === "birthday"
                    ? "bg-white text-[#3B1768] border-white"
                    : "bg-white/10 text-[#E9D5FF] border-white/20"
                }`}
              >
                🎂 Birthday Paatu
              </button>
              <button
                type="button"
                onClick={() => switchBuiltinTrack("waltz")}
                className={`px-2.5 py-1.5 rounded-xl text-[11px] font-bold border cursor-pointer transition-colors ${
                  !hasCustomTrack && builtinMode === "waltz"
                    ? "bg-white text-[#3B1768] border-white"
                    : "bg-white/10 text-[#E9D5FF] border-white/20"
                }`}
              >
                💜 Kanavu Waltz
              </button>
            </div>

            {/* Volume slider */}
            <div className="mt-3 flex items-center gap-2">
              <button
                type="button"
                onClick={() => setMuted((m) => !m)}
                className="text-[#E9D5FF] cursor-pointer"
                aria-label="Toggle mute"
              >
                {muted || volume === 0 ? (
                  <VolumeX className="w-4 h-4" />
                ) : (
                  <Volume2 className="w-4 h-4" />
                )}
              </button>
              <input
                type="range"
                min={0}
                max={1}
                step={0.05}
                value={muted ? 0 : volume}
                onChange={(e) => {
                  setMuted(false);
                  setVolume(parseFloat(e.target.value));
                }}
                className="w-full accent-[#C084FC] cursor-pointer"
              />
            </div>

            <div className="mt-3 pt-3 border-t border-white/15 flex items-center justify-between gap-2">
              <input
                ref={fileRef}
                type="file"
                accept="audio/*"
                className="hidden"
                onChange={(e) => void handleUploadTrack(e.target.files?.[0])}
              />
              <button
                type="button"
                onClick={() => fileRef.current?.click()}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white text-[11px] font-bold text-[#3B1768] hover:bg-[#F3E8FF] cursor-pointer"
              >
                <Upload className="w-3 h-3 text-[#9333EA]" />
                Paatu Upload Pannu
              </button>

              {hasCustomTrack && (
                <button
                  type="button"
                  onClick={() => {
                    if (audioRef.current) audioRef.current.pause();
                    setIsPlaying(false);
                    onSaveCustomMusic(undefined, undefined);
                  }}
                  className="text-[11px] font-bold text-[#E9D5FF] underline cursor-pointer"
                >
                  Built-in Podu
                </button>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Compact Floating Pill */}
      <div className="glass-pink rounded-full p-1.5 pl-2.5 flex items-center gap-2.5 shadow-[0_12px_30px_-6px_rgba(7,2,16,0.75)]">
        <button
          type="button"
          onClick={togglePlay}
          aria-label={isPlaying ? "Pause music" : "Play music"}
          className="w-10 h-10 rounded-full bg-white text-[#3B1768] flex items-center justify-center shadow hover:scale-105 transition-transform cursor-pointer"
        >
          {isPlaying ? (
            <Pause className="w-4 h-4 fill-[#3B1768]" />
          ) : (
            <Play className="w-4 h-4 fill-[#3B1768] ml-0.5" />
          )}
        </button>

        <button
          type="button"
          onClick={() => setExpanded((e) => !e)}
          className="pr-3 text-left cursor-pointer flex items-center gap-2"
        >
          <Disc3
            className={`w-4 h-4 text-[#C084FC] ${
              isPlaying ? "animate-spin" : ""
            }`}
          />
          <div>
            <p className="text-[11px] font-bold text-white leading-tight">
              {isPlaying ? "Isai Olikkudhu" : "Isai Niruthu"}
            </p>
            <p className="text-[10px] text-[#D8C5F2] max-w-[125px] truncate">
              {customMusicName ??
                (builtinMode === "birthday" ? "Birthday Paatu 🎂" : "Kanavu Waltz")}
            </p>
          </div>
        </button>
      </div>
    </div>
  );
}
