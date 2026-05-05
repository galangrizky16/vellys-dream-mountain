"use client";

import { useState, useCallback, useEffect } from "react";
import { Cat, Mail, X, Sparkles, Heart } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

/* ============================================================
   DATA
   ============================================================ */

const catMessages = [
  "meow, jangan lupa senyum 💗",
  "hari ini kamu sudah hebat ✨",
  "pelan-pelan juga tetap maju 🐾",
  "mimpi besar dimulai dari langkah kecil",
  "ceria mode on 🐱",
  "istirahat sebentar juga gapapa",
];

const sparkleEmojis = ["✨", "💗", "🐾"];

/* ============================================================
   COMPONENT
   ============================================================ */

export default function CuteFinishingTouches() {
  return (
    <>
      <GlobalClickSparkle />
      <CatCompanion />
    </>
  );
}

/* ============================================================
   1. FLOATING CAT COMPANION + SECRET LETTER
   ============================================================ */

function CatCompanion() {
  const [message, setMessage] = useState<string | null>(null);
  const [msgKey, setMsgKey] = useState(0);
  const [bounce, setBounce] = useState(0);
  const [loves, setLoves] = useState<{ id: number; x: number; y: number }[]>([]);
  const [letterOpen, setLetterOpen] = useState(false);

  const handleCatClick = useCallback(() => {
    // Pick random message different from current
    let next: string;
    do {
      next = catMessages[Math.floor(Math.random() * catMessages.length)];
    } while (next === message && catMessages.length > 1);

    setMessage(next);
    setMsgKey((k) => k + 1);
    setBounce((k) => k + 1);

    // Love particles
    const newLoves = Array.from({ length: 3 }, (_, i) => ({
      id: Date.now() + i,
      x: Math.random() * 40 - 20,
      y: -(Math.random() * 30 + 20),
    }));
    setLoves(newLoves);
    setTimeout(() => setLoves([]), 900);
  }, [message]);

  return (
    <>
      {/* Cat + Letter container — fixed bottom-left */}
      <div className="fixed bottom-4 left-4 z-50 flex flex-col items-start gap-2 sm:bottom-6 sm:left-6">
        {/* Message bubble */}
        <AnimatePresence mode="wait">
          {message && (
            <motion.div
              key={msgKey}
              initial={{ opacity: 0, y: 8, scale: 0.9 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -4, scale: 0.9 }}
              transition={{ duration: 0.3 }}
              className="max-w-[200px] rounded-2xl rounded-bl-sm border border-pink-100 bg-white/95 px-3 py-2 shadow-md shadow-pink-100/30 backdrop-blur-md"
            >
              <p className="text-[11px] leading-relaxed text-rose-600">
                {message}
              </p>
            </motion.div>
          )}
        </AnimatePresence>

        <div className="flex items-end gap-2">
          {/* Cat button */}
          <div className="relative">
            {/* Love particles */}
            <AnimatePresence>
              {loves.map((l) => (
                <motion.span
                  key={l.id}
                  initial={{ opacity: 1, x: 0, y: 0, scale: 1 }}
                  animate={{ opacity: 0, x: l.x, y: l.y, scale: 0.5 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.7, ease: "easeOut" }}
                  className="pointer-events-none absolute -top-1 left-1/2 text-xs"
                >
                  💗
                </motion.span>
              ))}
            </AnimatePresence>

            <motion.button
              key={bounce}
              animate={{ y: [0, -8, 0] }}
              transition={{ duration: 0.35 }}
              onClick={handleCatClick}
              aria-label="Kucing pendamping, klik untuk pesan"
              className="flex items-center gap-1.5 rounded-2xl border border-pink-100/80 bg-white/90 px-3 py-2 shadow-md shadow-pink-100/30 backdrop-blur-md transition-shadow hover:shadow-lg hover:shadow-pink-200/40"
            >
              <Cat className="h-5 w-5 text-pink-500" />
              <span className="text-[10px] font-semibold text-rose-400">
                meow guide
              </span>
            </motion.button>
          </div>

          {/* Letter button */}
          <motion.button
            onClick={() => setLetterOpen(true)}
            whileHover={{ scale: 1.1, rotate: -5 }}
            whileTap={{ scale: 0.9 }}
            aria-label="Buka surat kecil untuk Velly"
            className="flex h-9 w-9 items-center justify-center rounded-full border border-pink-100/80 bg-white/90 shadow-md shadow-pink-100/30 backdrop-blur-md transition-shadow hover:shadow-lg hover:shadow-pink-200/40"
          >
            <Mail className="h-4 w-4 text-rose-400" />
          </motion.button>
        </div>
      </div>

      {/* Letter Modal */}
      <AnimatePresence>
        {letterOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            onClick={() => setLetterOpen(false)}
            className="fixed inset-0 z-[60] flex items-center justify-center px-4"
          >
            <div className="absolute inset-0 bg-black/35 backdrop-blur-sm" />

            <motion.div
              initial={{ scale: 0.85, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.85, opacity: 0, y: 20 }}
              transition={{ type: "spring", stiffness: 220, damping: 20 }}
              onClick={(e) => e.stopPropagation()}
              className="relative z-10 w-full max-w-sm rounded-3xl border border-pink-100 bg-white/95 p-7 shadow-xl shadow-pink-200/30 backdrop-blur-md sm:p-8"
            >
              {/* Close */}
              <button
                onClick={() => setLetterOpen(false)}
                aria-label="Tutup surat"
                className="absolute right-4 top-4 rounded-full p-1 text-rose-300 transition-colors hover:bg-pink-50 hover:text-rose-400"
              >
                <X className="h-4 w-4" />
              </button>

              <div className="flex flex-col items-center gap-4 text-center">
                {/* Icon */}
                <div className="flex items-center gap-2 text-pink-300">
                  <Heart className="h-4 w-4 fill-pink-200" />
                  <Mail className="h-6 w-6 text-rose-400" />
                  <Heart className="h-4 w-4 fill-pink-200" />
                </div>

                {/* Title */}
                <h3 className="text-lg font-bold text-rose-800">
                  Surat kecil buat Velly
                </h3>

                {/* Content */}
                <p className="text-xs leading-relaxed text-rose-600/70 sm:text-sm">
                  Semoga setiap langkah kecil yang kamu ambil hari ini selalu
                  membawa kamu lebih dekat ke mimpi-mimpi besar kamu. Tetap jadi
                  orang baik, tetap ceria, dan jangan pernah menyerah.
                </p>

                {/* Divider */}
                <div className="flex items-center gap-2">
                  <Sparkles className="h-3 w-3 text-pink-300" />
                  <div className="h-px w-8 bg-pink-200" />
                  <Sparkles className="h-3 w-3 text-pink-300" />
                </div>

                {/* Close button */}
                <motion.button
                  onClick={() => setLetterOpen(false)}
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.97 }}
                  className="rounded-full bg-gradient-to-r from-pink-400 to-rose-400 px-6 py-2 text-sm font-semibold text-white shadow-md shadow-pink-200/50"
                >
                  Tutup surat
                </motion.button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

/* ============================================================
   3. GLOBAL CUTE CLICK SPARKLE
   ============================================================ */

interface ClickSparkle {
  id: number;
  x: number;
  y: number;
  emoji: string;
  offsetX: number;
  offsetY: number;
}

function GlobalClickSparkle() {
  const [sparkles, setSparkles] = useState<ClickSparkle[]>([]);

  useEffect(() => {
    const handleClick = (e: MouseEvent) => {
      // Don't spawn too many at once
      setSparkles((prev) => {
        if (prev.length > 6) return prev;
        const emoji = sparkleEmojis[Math.floor(Math.random() * sparkleEmojis.length)];
        return [
          ...prev,
          {
            id: Date.now(),
            x: e.clientX,
            y: e.clientY,
            emoji,
            offsetX: Math.random() * 30 - 15,
            offsetY: Math.random() * 20,
          },
        ];
      });
    };

    window.addEventListener("click", handleClick);
    return () => window.removeEventListener("click", handleClick);
  }, []);

  const removeSparkle = useCallback((id: number) => {
    setSparkles((prev) => prev.filter((s) => s.id !== id));
  }, []);

  return (
    <div className="pointer-events-none fixed inset-0 z-[70]" aria-hidden>
      <AnimatePresence>
        {sparkles.map((s) => (
          <motion.span
            key={s.id}
            initial={{ opacity: 1, scale: 1, x: s.x - 8, y: s.y - 8 }}
            animate={{
              opacity: 0,
              scale: 0.3,
              y: s.y - 40 - s.offsetY,
              x: s.x - 8 + s.offsetX,
            }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.9, ease: "easeOut" }}
            onAnimationComplete={() => removeSparkle(s.id)}
            className="absolute text-sm"
            style={{ left: 0, top: 0 }}
          >
            {s.emoji}
          </motion.span>
        ))}
      </AnimatePresence>
    </div>
  );
}
