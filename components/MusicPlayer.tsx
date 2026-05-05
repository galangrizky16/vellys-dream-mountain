"use client";

import { useState, useRef, useEffect, useCallback } from "react";
import { Music, Play, Pause, Volume2, VolumeX, X, Sparkles } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

/* ============================================================
   CONSTANTS
   ============================================================ */

const STORAGE_KEY = "velly-music-choice";
const DEFAULT_VOLUME = 0.45;

/* ============================================================
   COMPONENT
   ============================================================ */

export default function MusicPlayer() {
  const audioRef = useRef<HTMLAudioElement>(null);
  const [isGateOpen, setIsGateOpen] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [hasInteracted, setHasInteracted] = useState(() => {
    if (typeof window === "undefined") return false;
    return !!localStorage.getItem(STORAGE_KEY);
  });
  const [noteBurst, setNoteBurst] = useState(0);
  const [progress, setProgress] = useState(0);

  // Show gate popup if user hasn't interacted before
  useEffect(() => {
    if (!hasInteracted) {
      const t = setTimeout(() => setIsGateOpen(true), 1200);
      return () => clearTimeout(t);
    }
  }, [hasInteracted]);

  // Progress bar update
  useEffect(() => {
    if (!isPlaying) return;
    const interval = setInterval(() => {
      const a = audioRef.current;
      if (a && a.duration) {
        setProgress((a.currentTime / a.duration) * 100);
      }
    }, 500);
    return () => clearInterval(interval);
  }, [isPlaying]);

  const playAudio = useCallback(async () => {
    const a = audioRef.current;
    if (!a) return;
    a.volume = DEFAULT_VOLUME;
    try {
      await a.play();
      setIsPlaying(true);
      // Note burst animation
      setNoteBurst((k) => k + 1);
    } catch {
      setIsPlaying(false);
    }
  }, []);

  const pauseAudio = useCallback(() => {
    const a = audioRef.current;
    if (!a) return;
    a.pause();
    setIsPlaying(false);
  }, []);

  const togglePlay = useCallback(() => {
    if (isPlaying) {
      pauseAudio();
    } else {
      playAudio();
    }
  }, [isPlaying, playAudio, pauseAudio]);

  const toggleMute = useCallback(() => {
    const a = audioRef.current;
    if (!a) return;
    a.muted = !a.muted;
    setIsMuted(!isMuted);
  }, [isMuted]);

  const handleAccept = useCallback(() => {
    localStorage.setItem(STORAGE_KEY, "accepted");
    setIsGateOpen(false);
    setHasInteracted(true);
    playAudio();
  }, [playAudio]);

  const handleDismiss = useCallback(() => {
    localStorage.setItem(STORAGE_KEY, "dismissed");
    setIsGateOpen(false);
    setHasInteracted(true);
  }, []);

  return (
    <>
      <audio ref={audioRef} src="/music/play.mp3" loop preload="auto" />

      {/* ========== MUSIC WELCOME GATE ========== */}
      <AnimatePresence>
        {isGateOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.35 }}
            className="fixed inset-0 z-[60] flex items-center justify-center px-4"
          >
            {/* Backdrop */}
            <div className="absolute inset-0 bg-black/40 backdrop-blur-sm" />

            {/* Card */}
            <motion.div
              initial={{ scale: 0.85, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.85, opacity: 0, y: 20 }}
              transition={{ type: "spring", stiffness: 220, damping: 20 }}
              className="relative z-10 w-full max-w-sm rounded-3xl border border-pink-100 bg-white/95 p-8 shadow-xl shadow-pink-200/30 backdrop-blur-md"
            >
              {/* Close button */}
              <button
                onClick={handleDismiss}
                className="absolute right-4 top-4 rounded-full p-1 text-rose-300 transition-colors hover:bg-pink-50 hover:text-rose-400"
              >
                <X className="h-4 w-4" />
              </button>

              <div className="flex flex-col items-center gap-4 text-center">
                {/* Music icon */}
                <motion.div
                  animate={{ rotate: [0, -8, 8, -8, 0] }}
                  transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
                  className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-pink-100 to-rose-100"
                >
                  <Music className="h-7 w-7 text-rose-500" />
                </motion.div>

                {/* Label */}
                <span className="inline-flex items-center gap-1 rounded-full bg-pink-50 px-3 py-1 text-[10px] font-semibold text-rose-400">
                  <Sparkles className="h-3 w-3" />
                  Lagu Favorit Velly
                </span>

                {/* Title */}
                <h3 className="text-lg font-bold text-rose-800">
                  Mau nyalain suasana dulu?
                </h3>

                {/* Description */}
                <p className="text-xs leading-relaxed text-rose-500/70 sm:text-sm">
                  Sebelum mulai perjalanan, ada lagu kecil yang bisa nemenin
                  kamu menjelajah website ini.
                </p>

                {/* Song name */}
                <p className="text-xs font-medium text-rose-400">
                  🎵 Jangan Paksa Rindu
                </p>

                {/* Buttons */}
                <div className="flex w-full flex-col gap-2 pt-2">
                  <motion.button
                    onClick={handleAccept}
                    whileHover={{ scale: 1.03 }}
                    whileTap={{ scale: 0.97 }}
                    className="w-full rounded-full bg-gradient-to-r from-pink-400 to-rose-400 py-2.5 text-sm font-semibold text-white shadow-md shadow-pink-200/50"
                  >
                    Putar Lagu 🎧
                  </motion.button>
                  <button
                    onClick={handleDismiss}
                    className="w-full rounded-full py-2 text-xs font-medium text-rose-400 transition-colors hover:bg-pink-50"
                  >
                    Nanti Aja
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ========== FLOATING MINI PLAYER ========== */}
      <AnimatePresence>
        {hasInteracted && !isGateOpen && (
          <motion.div
            initial={{ y: 80, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 80, opacity: 0 }}
            transition={{ type: "spring", stiffness: 200, damping: 20, delay: 0.2 }}
            className="fixed bottom-4 right-4 z-50 sm:bottom-6 sm:right-6"
          >
            {/* Note burst particles */}
            <AnimatePresence>
              {noteBurst > 0 &&
                [0, 1, 2].map((i) => (
                  <motion.span
                    key={`${noteBurst}-${i}`}
                    initial={{ opacity: 1, y: 0, x: 0 }}
                    animate={{
                      opacity: 0,
                      y: -(30 + i * 15),
                      x: (i - 1) * 18,
                    }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.9, ease: "easeOut" }}
                    className="pointer-events-none absolute -top-2 left-1/2 text-sm"
                  >
                    🎵
                  </motion.span>
                ))}
            </AnimatePresence>

            <div className="flex items-center gap-2 rounded-2xl border border-pink-100/80 bg-white/90 px-3 py-2.5 shadow-lg shadow-pink-200/30 backdrop-blur-md sm:gap-3 sm:px-4">
              {/* Music icon — pulses when playing */}
              <motion.div
                animate={isPlaying ? { scale: [1, 1.15, 1] } : {}}
                transition={isPlaying ? { duration: 1.5, repeat: Infinity, ease: "easeInOut" } : {}}
                className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-pink-100 to-rose-100"
              >
                <Music className="h-4 w-4 text-rose-500" />
              </motion.div>

              {/* Song info */}
              <div className="hidden min-w-0 sm:block">
                <p className="truncate text-xs font-semibold text-rose-700">
                  Jangan Paksa Rindu
                </p>
                <p className="truncate text-[10px] text-rose-400/60">
                  lagu favorit Velly
                </p>
                {/* Mini progress bar */}
                <div className="mt-1 h-0.5 w-full overflow-hidden rounded-full bg-pink-100">
                  <motion.div
                    className="h-full rounded-full bg-gradient-to-r from-pink-400 to-rose-400"
                    style={{ width: `${progress}%` }}
                  />
                </div>
              </div>

              {/* Play/Pause */}
              <motion.button
                onClick={togglePlay}
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-gradient-to-r from-pink-400 to-rose-400 text-white shadow-sm shadow-pink-200/50"
              >
                {isPlaying ? (
                  <Pause className="h-3.5 w-3.5" />
                ) : (
                  <Play className="h-3.5 w-3.5 translate-x-[1px]" />
                )}
              </motion.button>

              {/* Mute/Unmute */}
              <button
                onClick={toggleMute}
                className="hidden h-7 w-7 shrink-0 items-center justify-center rounded-full text-rose-400 transition-colors hover:bg-pink-50 sm:flex"
              >
                {isMuted ? (
                  <VolumeX className="h-3.5 w-3.5" />
                ) : (
                  <Volume2 className="h-3.5 w-3.5" />
                )}
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
