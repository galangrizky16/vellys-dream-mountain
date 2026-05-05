"use client";

import { Heart, Sparkles, Mountain, ArrowUp, Quote } from "lucide-react";
import { motion } from "motion/react";

/* ============================================================
   ANIMATION VARIANTS
   ============================================================ */

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.12, duration: 0.5, ease: "easeOut" as const },
  }),
};

/* ============================================================
   COMPONENT
   ============================================================ */

export default function FinalQuote() {
  return (
    <section
      id="quote"
      className="relative overflow-hidden bg-gradient-to-b from-amber-50/20 via-pink-50/40 to-pink-100/30 py-24 sm:py-32"
    >
      {/* Decorations */}
      <div className="pointer-events-none absolute inset-0" aria-hidden>
        {/* Floating sparkle */}
        <motion.div
          animate={{ y: [-4, -14, -4], opacity: [0.4, 0.8, 0.4] }}
          transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
          className="absolute left-[12%] top-[18%]"
        >
          <Sparkles className="h-4 w-4 text-pink-300/60" />
        </motion.div>
        <motion.div
          animate={{ y: [-2, -10, -2], opacity: [0.3, 0.7, 0.3] }}
          transition={{ duration: 4, repeat: Infinity, ease: "easeInOut", delay: 1 }}
          className="absolute right-[15%] top-[22%]"
        >
          <Sparkles className="h-3.5 w-3.5 text-rose-300/50" />
        </motion.div>

        {/* Floating heart */}
        <motion.div
          animate={{ y: [-3, -12, -3], scale: [1, 1.1, 1] }}
          transition={{ duration: 3.5, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
          className="absolute left-[80%] top-[65%]"
        >
          <Heart className="h-4 w-4 fill-pink-200/50 text-pink-200/50" />
        </motion.div>
        <motion.div
          animate={{ y: [-2, -8, -2], scale: [1, 1.15, 1] }}
          transition={{ duration: 4, repeat: Infinity, ease: "easeInOut", delay: 1.5 }}
          className="absolute left-[10%] top-[70%]"
        >
          <Heart className="h-3 w-3 fill-rose-200/40 text-rose-200/40" />
        </motion.div>

        {/* Small mountain silhouette */}
        <motion.div
          animate={{ y: [0, -3, 0] }}
          transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
          className="absolute bottom-[8%] right-[8%] opacity-20"
        >
          <Mountain className="h-10 w-10 text-rose-300" />
        </motion.div>
      </div>

      <div className="relative mx-auto max-w-2xl px-4 sm:px-6 lg:px-8">
        {/* Label */}
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          custom={0}
          className="mb-6 text-center"
        >
          <span className="inline-flex items-center gap-1.5 rounded-full bg-pink-100/80 px-4 py-1.5 text-xs font-semibold text-rose-600">
            <Quote className="h-3.5 w-3.5" />
            Quote kecil
          </span>
        </motion.div>

        {/* Quote card */}
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          custom={1}
          className="rounded-3xl border border-pink-100 bg-white/85 p-8 shadow-sm shadow-pink-100/40 backdrop-blur-sm sm:p-12"
        >
          <div className="flex flex-col items-center gap-6 text-center">
            {/* Quote icon */}
            <div className="flex items-center gap-2 text-pink-300">
              <Sparkles className="h-4 w-4" />
              <Quote className="h-6 w-6" />
              <Sparkles className="h-4 w-4" />
            </div>

            {/* Main quote */}
            <motion.h2
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              custom={2}
              className="text-2xl font-bold leading-snug text-rose-800 sm:text-3xl"
            >
              &ldquo;Selalu jadi orang baik&rdquo;
            </motion.h2>

            {/* Supporting message */}
            <motion.p
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              custom={3}
              className="max-w-md text-sm leading-relaxed text-rose-600/70 sm:text-base"
            >
              Di dunia yang kadang melelahkan, tetap jadi orang baik adalah
              salah satu bentuk keberanian yang paling indah.
            </motion.p>

            {/* Divider */}
            <div className="flex items-center gap-3">
              <div className="h-px w-12 bg-pink-200" />
              <motion.div
                animate={{ scale: [1, 1.15, 1] }}
                transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
              >
                <Heart className="h-4 w-4 fill-pink-300 text-pink-300" />
              </motion.div>
              <div className="h-px w-12 bg-pink-200" />
            </div>

            {/* Closing message */}
            <motion.p
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              custom={4}
              className="text-xs leading-relaxed text-rose-500/60 sm:text-sm"
            >
              Semoga Velly tetap ceria, kuat, dan terus melangkah menuju
              mimpi-mimpinya.
            </motion.p>
          </div>
        </motion.div>

        {/* Buttons */}
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          custom={5}
          className="mt-8 flex flex-col items-center gap-3 sm:flex-row sm:justify-center sm:gap-4"
        >
          <motion.a
            href="#home"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-pink-400 to-rose-400 px-6 py-2.5 text-sm font-semibold text-white shadow-md shadow-pink-200/50 transition-shadow hover:shadow-lg hover:shadow-pink-200/60"
          >
            <ArrowUp className="h-4 w-4" />
            Kembali ke Atas
          </motion.a>

          <motion.a
            href="#dream"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="inline-flex items-center gap-2 rounded-full border border-pink-200 bg-white/80 px-6 py-2.5 text-sm font-semibold text-rose-500 transition-colors hover:bg-pink-50"
          >
            <Mountain className="h-4 w-4" />
            Lihat Mimpi Lagi
          </motion.a>
        </motion.div>

        {/* Footer note */}
        <motion.p
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          custom={6}
          className="mt-10 text-center text-[11px] text-rose-300/50"
        >
          dibuat dengan ❤️ untuk seseorang yang istimewa
        </motion.p>
      </div>
    </section>
  );
}
