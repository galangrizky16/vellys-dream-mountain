"use client";

import { useState, useCallback } from "react";
import { Smile, Sparkles, Heart } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

/* ============================================================
   DATA
   ============================================================ */

const smileMessages = [
  "Hari ini kamu sudah hebat, walau cuma bertahan pelan-pelan.",
  "Jangan lupa senyum, walau sedikit juga tetap berarti.",
  "Es teh dingin + hati tenang = combo terbaik.",
  "Kucing kecil bilang: meow, jangan menyerah.",
  "Seblak boleh pedas, tapi semangat jangan ikut padam.",
  "Dimsum kecil, mimpi besar.",
  "Rumah adalah tempat pulang, mimpi adalah alasan melangkah.",
  "Nailong moment unlocked ✨",
];

const floatingBubbles = [
  { emoji: "🐱", x: "10%", y: "15%", delay: 0, size: "text-2xl" },
  { emoji: "🥤", x: "82%", y: "20%", delay: 0.5, size: "text-xl" },
  { emoji: "🥟", x: "18%", y: "75%", delay: 1, size: "text-xl" },
  { emoji: "✨", x: "78%", y: "72%", delay: 1.5, size: "text-2xl" },
];

/* ============================================================
   COMPONENT
   ============================================================ */

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.1, duration: 0.5, ease: "easeOut" as const },
  }),
};

export default function SmileSection() {
  const [message, setMessage] = useState<string | null>(null);
  const [msgKey, setMsgKey] = useState(0);
  const [sparkles, setSparkles] = useState<{ id: number; x: number; y: number }[]>([]);

  const getRandomMessage = useCallback(() => {
    let next: string;
    do {
      next = smileMessages[Math.floor(Math.random() * smileMessages.length)];
    } while (next === message && smileMessages.length > 1);

    setMessage(next);
    setMsgKey((k) => k + 1);

    // Spawn mini sparkle particles
    const newSparkles = Array.from({ length: 5 }, (_, i) => ({
      id: Date.now() + i,
      x: Math.random() * 200 - 100,
      y: -(Math.random() * 80 + 30),
    }));
    setSparkles(newSparkles);
    setTimeout(() => setSparkles([]), 1000);
  }, [message]);

  return (
    <section
      id="smile"
      className="relative overflow-hidden bg-gradient-to-b from-white via-pink-50/40 to-amber-50/30 py-20 sm:py-28"
    >
      {/* Floating emoji bubbles */}
      {floatingBubbles.map((b, i) => (
        <motion.div
          key={i}
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 0.5, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: b.delay, duration: 0.6 }}
          className={`absolute ${b.size} pointer-events-none select-none`}
          style={{ left: b.x, top: b.y }}
        >
          <motion.span
            animate={{ y: [0, -8, 0] }}
            transition={{ duration: 3 + i * 0.5, repeat: Infinity, ease: "easeInOut" }}
            className="inline-block"
          >
            {b.emoji}
          </motion.span>
        </motion.div>
      ))}

      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mx-auto max-w-xl text-center">
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            custom={0}
            className="mb-4 inline-flex items-center gap-1.5 rounded-full bg-pink-100/80 px-4 py-1.5 text-xs font-semibold text-rose-600"
          >
            <Smile className="h-3.5 w-3.5" />
            Senyum Kecil
          </motion.div>

          <motion.h2
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            custom={1}
            className="text-2xl font-bold text-rose-800 sm:text-3xl"
          >
            Hal kecil yang bisa bikin senyum
          </motion.h2>

          <motion.p
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            custom={2}
            className="mt-3 text-sm leading-relaxed text-rose-600/70 sm:text-base"
          >
            Kadang bahagia itu sederhana. Bisa dari hal lucu, makanan favorit,
            atau pesan kecil yang datang di waktu yang tepat.
          </motion.p>
        </div>

        {/* Main card */}
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          custom={3}
          className="mt-12 rounded-3xl border border-pink-100 bg-white/80 p-8 shadow-sm shadow-pink-100/50 backdrop-blur-sm sm:p-10"
        >
          <div className="flex flex-col items-center gap-6 text-center">
            {/* Icon cluster */}
            <div className="flex items-center gap-3 text-rose-400">
              <Heart className="h-5 w-5 fill-pink-200 text-pink-300" />
              <Sparkles className="h-6 w-6 text-pink-400" />
              <Heart className="h-5 w-5 fill-pink-200 text-pink-300" />
            </div>

            {/* Message display */}
            <div className="relative min-h-[80px] w-full">
              <AnimatePresence mode="wait">
                {message && (
                  <motion.div
                    key={msgKey}
                    initial={{ opacity: 0, y: 12, scale: 0.95 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: -8, scale: 0.95 }}
                    transition={{ duration: 0.35, ease: "easeOut" }}
                    className="flex items-center justify-center px-2"
                  >
                    <p className="text-base font-medium leading-relaxed text-rose-700 sm:text-lg">
                      &ldquo;{message}&rdquo;
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>

              {!message && (
                <p className="flex h-[80px] items-center justify-center text-sm text-rose-300">
                  Tekan tombol di bawah ya~
                </p>
              )}
            </div>

            {/* Button with sparkle particles */}
            <div className="relative">
              {/* Sparkle particles */}
              <AnimatePresence>
                {sparkles.map((s) => (
                  <motion.div
                    key={s.id}
                    initial={{ opacity: 1, x: 0, y: 0, scale: 1 }}
                    animate={{ opacity: 0, x: s.x, y: s.y, scale: 0 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.8, ease: "easeOut" }}
                    className="pointer-events-none absolute left-1/2 top-1/2"
                  >
                    <Heart className="h-3 w-3 fill-pink-300 text-pink-300" />
                  </motion.div>
                ))}
              </AnimatePresence>

              <motion.button
                onClick={getRandomMessage}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="rounded-full bg-gradient-to-r from-pink-400 to-rose-400 px-7 py-3 text-sm font-semibold text-white shadow-md shadow-pink-200/50 transition-shadow hover:shadow-lg hover:shadow-pink-200/60"
              >
                <span className="flex items-center gap-2">
                  <Smile className="h-4 w-4" />
                  Klik untuk senyum kecil
                </span>
              </motion.button>
            </div>

            {/* Subtle hint */}
            <p className="text-xs text-rose-300/60">
              bisa diklik berulang kali~
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
