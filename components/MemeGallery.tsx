"use client";

import { useState, useCallback } from "react";
import { Sparkles, Heart } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

/* ============================================================
   DATA
   ============================================================ */

type Category = "semua" | "makanan" | "mimpi" | "lucu" | "semangat";

interface Meme {
  id: number;
  emoji: string;
  title: string;
  punchline: string;
  badge: string;
  category: Category;
}

const memes: Meme[] = [
  {
    id: 1,
    emoji: "🌶️",
    title: "Seblak Mode Serius",
    punchline:
      "Velly kalau lagi dewasa: bijak. Velly kalau lihat seblak: tetap bijak, tapi sambil nyari sendok.",
    badge: "makanan",
    category: "makanan",
  },
  {
    id: 2,
    emoji: "🥤",
    title: "Bahan Bakar Hidup",
    punchline:
      "Ada yang butuh kopi buat semangat. Velly cukup es teh dan niat jadi sukses.",
    badge: "semangat",
    category: "semangat",
  },
  {
    id: 3,
    emoji: "🥟",
    title: "Dimsum Diplomacy",
    punchline:
      "Masalah hidup boleh rumit, tapi kalau ada dimsum, hati bisa rapat damai dulu.",
    badge: "makanan",
    category: "makanan",
  },
  {
    id: 4,
    emoji: "🐱",
    title: "Kucing Approved",
    punchline:
      "Kalau kucing sudah bilang meow, berarti hari ini harus tetap semangat.",
    badge: "lucu",
    category: "lucu",
  },
  {
    id: 5,
    emoji: "💗",
    title: "Pink Energy",
    punchline:
      "Warnanya pink, tapi mentalnya kuat buat ngejar mimpi besar.",
    badge: "semangat",
    category: "semangat",
  },
  {
    id: 6,
    emoji: "⛰️",
    title: "Pendaki Mimpi",
    punchline:
      "Naik gunung aja bisa sampai puncak, apalagi naik level jadi CEO.",
    badge: "mimpi",
    category: "mimpi",
  },
  {
    id: 7,
    emoji: "💊",
    title: "Resep Sukses",
    punchline:
      "Bahan: doa orang tua, usaha tiap hari, dan jangan menyerah. Dosis: ulangi sampai berhasil.",
    badge: "mimpi",
    category: "mimpi",
  },
  {
    id: 8,
    emoji: "😆",
    title: "Ceria.exe",
    punchline:
      "Kadang capek, kadang overthinking, tapi tetap loading jadi orang sukses.",
    badge: "lucu",
    category: "lucu",
  },
];

const categories: { label: string; value: Category }[] = [
  { label: "Semua", value: "semua" },
  { label: "Makanan", value: "makanan" },
  { label: "Mimpi", value: "mimpi" },
  { label: "Lucu", value: "lucu" },
  { label: "Semangat", value: "semangat" },
];

/* ============================================================
   ANIMATION VARIANTS
   ============================================================ */

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.1, duration: 0.5, ease: "easeOut" as const },
  }),
};

/* ============================================================
   COMPONENT
   ============================================================ */

export default function MemeGallery() {
  const [activeFilter, setActiveFilter] = useState<Category>("semua");
  const [tappedId, setTappedId] = useState<number | null>(null);
  const [sparkleIds, setSparkleIds] = useState<{ id: number; x: number; y: number }[]>([]);

  const filtered =
    activeFilter === "semua"
      ? memes
      : memes.filter((m) => m.category === activeFilter);

  const handleCardTap = useCallback((memeId: number) => {
    setTappedId(memeId);
    const newSparkles = Array.from({ length: 4 }, (_, i) => ({
      id: Date.now() + i,
      x: Math.random() * 60 - 30,
      y: -(Math.random() * 40 + 20),
    }));
    setSparkleIds(newSparkles);
    setTimeout(() => {
      setTappedId(null);
      setSparkleIds([]);
    }, 600);
  }, []);

  return (
    <section
      id="meme"
      className="relative overflow-hidden bg-gradient-to-b from-white via-pink-50/30 to-amber-50/20 py-20 sm:py-28"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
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
            <Sparkles className="h-3.5 w-3.5" />
            Galeri Meme
          </motion.div>

          <motion.h2
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            custom={1}
            className="text-2xl font-bold text-rose-800 sm:text-3xl"
          >
            Meme kecil buat senyum lagi
          </motion.h2>

          <motion.p
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            custom={2}
            className="mt-3 text-sm leading-relaxed text-rose-600/70 sm:text-base"
          >
            Beberapa meme kecil yang terinspirasi dari hal-hal favorit, mimpi
            besar, dan energi ceria Velly.
          </motion.p>
        </div>

        {/* Filter pills */}
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          custom={3}
          className="mt-8 flex flex-wrap justify-center gap-2"
        >
          {categories.map((cat) => (
            <button
              key={cat.value}
              onClick={() => setActiveFilter(cat.value)}
              className={`rounded-full px-4 py-1.5 text-xs font-semibold transition-all duration-200 ${
                activeFilter === cat.value
                  ? "bg-pink-400 text-white shadow-md shadow-pink-200/50"
                  : "bg-pink-50 text-rose-500 hover:bg-pink-100"
              }`}
            >
              {cat.label}
            </button>
          ))}
        </motion.div>

        {/* Meme grid */}
        <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <AnimatePresence mode="popLayout">
            {filtered.map((meme) => (
              <motion.div
                key={meme.id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.3 }}
              >
                <MemeCard
                  meme={meme}
                  isTapped={tappedId === meme.id}
                  sparkles={tappedId === meme.id ? sparkleIds : []}
                  onTap={handleCardTap}
                />
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}

/* ============================================================
   MEME CARD
   ============================================================ */

function MemeCard({
  meme,
  isTapped,
  sparkles,
  onTap,
}: {
  meme: Meme;
  isTapped: boolean;
  sparkles: { id: number; x: number; y: number }[];
  onTap: (id: number) => void;
}) {
  return (
    <motion.button
      onClick={() => onTap(meme.id)}
      whileHover={{ y: -4, rotate: meme.id % 2 === 0 ? 1 : -1 }}
      whileTap={{ scale: 0.97 }}
      className="group relative flex w-full flex-col items-start gap-3 rounded-2xl border border-pink-100 bg-white/90 p-5 text-left shadow-sm shadow-pink-100/30 backdrop-blur-sm transition-shadow hover:shadow-md hover:shadow-pink-100/40"
    >
      {/* Sparkle particles on tap */}
      <AnimatePresence>
        {sparkles.map((s) => (
          <motion.div
            key={s.id}
            initial={{ opacity: 1, x: 0, y: 0, scale: 1 }}
            animate={{ opacity: 0, x: s.x, y: s.y, scale: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            className="pointer-events-none absolute left-1/2 top-4"
          >
            <Heart className="h-3 w-3 fill-pink-300 text-pink-300" />
          </motion.div>
        ))}
      </AnimatePresence>

      {/* Emoji */}
      <motion.span
        animate={isTapped ? { y: [0, -12, 0], scale: [1, 1.3, 1] } : {}}
        transition={{ duration: 0.4 }}
        className="text-3xl"
      >
        {meme.emoji}
      </motion.span>

      {/* Badge */}
      <span className="rounded-full bg-pink-50 px-2.5 py-0.5 text-[10px] font-semibold text-rose-400">
        {meme.badge}
      </span>

      {/* Title */}
      <h3 className="text-sm font-bold text-rose-800">{meme.title}</h3>

      {/* Punchline */}
      <p className="text-xs leading-relaxed text-rose-600/70">
        {meme.punchline}
      </p>
    </motion.button>
  );
}
