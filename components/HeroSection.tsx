"use client";

import Image from "next/image";
import { Mountain, Heart, Sparkles, ArrowDown, Cloud } from "lucide-react";
import { motion } from "motion/react";

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.15, duration: 0.6, ease: "easeOut" as const },
  }),
};

const float = (duration: number, y: number) => ({
  y: [0, y, 0],
  transition: { duration, repeat: Infinity, ease: "easeInOut" as const },
});

export default function HeroSection() {
  return (
    <section
      id="home"
      className="relative flex min-h-[calc(100vh-4rem)] items-center overflow-hidden bg-gradient-to-br from-pink-50 via-rose-50 to-amber-50"
    >
      {/* Decorative floating elements */}
      <Decorations />

      <div className="relative z-10 mx-auto grid w-full max-w-7xl gap-10 px-4 py-16 sm:px-6 md:py-24 lg:grid-cols-2 lg:items-center lg:gap-16 lg:px-8">
        {/* Left — Text content */}
        <div className="flex flex-col items-center text-center lg:items-start lg:text-left">
          {/* Badge */}
          <motion.div
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            custom={0}
            className="mb-5 inline-flex items-center gap-1.5 rounded-full bg-pink-100/80 px-4 py-1.5 text-xs font-semibold text-rose-600"
          >
            <Sparkles className="h-3.5 w-3.5" />
            Personal Journey
          </motion.div>

          {/* Headline */}
          <motion.h1
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            custom={1}
            className="text-4xl font-extrabold leading-tight tracking-tight text-rose-700 sm:text-5xl lg:text-6xl"
          >
            Velly&apos;s Dream{" "}
            <span className="bg-gradient-to-r from-rose-500 to-pink-400 bg-clip-text text-transparent">
              Mountain
            </span>
          </motion.h1>

          {/* Subtitle */}
          <motion.p
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            custom={2}
            className="mt-4 max-w-lg text-base leading-relaxed text-rose-600/80 sm:text-lg"
          >
            Untuk seseorang yang ceria, baik, dan sedang berjalan menuju mimpi
            besarnya.
          </motion.p>

          {/* Supporting text */}
          <motion.p
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            custom={3}
            className="mt-2 max-w-md text-sm italic text-rose-400"
          >
            &ldquo;Setiap puncak besar selalu dimulai dari satu langkah
            kecil.&rdquo;
          </motion.p>

          {/* Buttons */}
          <motion.div
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            custom={4}
            className="mt-8 flex flex-wrap items-center justify-center gap-3 lg:justify-start"
          >
            <motion.a
              href="#about"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="inline-flex items-center gap-2 rounded-full bg-rose-500 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-rose-200 transition-colors hover:bg-rose-600"
            >
              <Mountain className="h-4 w-4" />
              Mulai Perjalanan
            </motion.a>

            <motion.a
              href="#dream"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="inline-flex items-center gap-2 rounded-full border border-pink-200 bg-white/60 px-6 py-3 text-sm font-semibold text-rose-600 backdrop-blur transition-colors hover:bg-pink-50"
            >
              <Heart className="h-4 w-4" />
              Lihat Mimpi
            </motion.a>
          </motion.div>
        </div>

        {/* Right — Illustrative Mountain Card (desktop) */}
        <motion.div
          variants={fadeUp}
          initial="hidden"
          animate="visible"
          custom={3}
          className="hidden lg:flex lg:items-center lg:justify-center"
        >
          <div className="relative">
            {/* Main card */}
            <div className="relative h-72 w-72 overflow-hidden rounded-3xl bg-white/70 shadow-xl shadow-pink-100 ring-1 ring-pink-100 backdrop-blur xl:h-80 xl:w-80">
              <Image
                src="/assets/hero/image.png"
                alt="Velly's Dream Mountain"
                fill
                className="object-cover"
                priority
              />
            </div>

            {/* Floating mini-cards */}
            <motion.div
              animate={float(3, -8)}
              className="absolute -top-6 -right-6 flex h-14 w-14 items-center justify-center rounded-2xl bg-pink-100 shadow-md"
            >
              <Heart className="h-6 w-6 text-rose-400" />
            </motion.div>

            <motion.div
              animate={float(4, -6)}
              className="absolute -bottom-5 -left-5 flex h-12 w-12 items-center justify-center rounded-2xl bg-amber-50 shadow-md"
            >
              <Sparkles className="h-5 w-5 text-amber-400" />
            </motion.div>

            <motion.div
              animate={float(3.5, -10)}
              className="absolute -bottom-3 right-4 flex h-11 w-11 items-center justify-center rounded-xl bg-rose-100 shadow-md"
            >
              <Cloud className="h-5 w-5 text-rose-300" />
            </motion.div>
          </div>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.a
        href="#about"
        animate={{ y: [0, 8, 0] }}
        transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
        className="absolute bottom-6 left-1/2 z-10 -translate-x-1/2 text-rose-300"
        aria-label="Scroll down"
      >
        <ArrowDown className="h-6 w-6" />
      </motion.a>
    </section>
  );
}

/* ---- Decorative background shapes ---- */
function Decorations() {
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden">
      {/* Large blurred circle top-right */}
      <div className="absolute -top-24 -right-24 h-96 w-96 rounded-full bg-pink-200/30 blur-3xl" />
      {/* Small blurred circle bottom-left */}
      <div className="absolute -bottom-16 -left-16 h-72 w-72 rounded-full bg-rose-200/20 blur-3xl" />
      {/* Subtle circle center */}
      <div className="absolute top-1/3 left-1/2 h-64 w-64 -translate-x-1/2 rounded-full bg-amber-100/20 blur-2xl" />

      {/* Floating mini icons — visible on larger screens */}
      <motion.div
        animate={float(5, -12)}
        className="absolute top-20 left-[10%] hidden text-pink-200 sm:block"
      >
        <Heart className="h-5 w-5" />
      </motion.div>
      <motion.div
        animate={float(6, -10)}
        className="absolute top-36 right-[15%] hidden text-rose-200 sm:block"
      >
        <Sparkles className="h-4 w-4" />
      </motion.div>
      <motion.div
        animate={float(4.5, -8)}
        className="absolute bottom-28 left-[20%] hidden text-pink-200 sm:block"
      >
        <Cloud className="h-5 w-5" />
      </motion.div>
    </div>
  );
}
