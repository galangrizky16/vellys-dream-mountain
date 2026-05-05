"use client";

import {
  Smile,
  Heart,
  Sparkles,
  BriefcaseMedical,
  Trophy,
  Mountain,
  Flag,
  Star,
} from "lucide-react";
import { motion } from "motion/react";
import type { LucideIcon } from "lucide-react";

/* ============================================================
   DATA
   ============================================================ */

interface Checkpoint {
  title: string;
  description: string;
  icon: LucideIcon;
  iconColor: string;
  isPeak?: boolean;
}

const checkpoints: Checkpoint[] = [
  {
    title: "Tetap Ceria",
    description:
      "Menjaga senyum kecil, bahkan di hari yang tidak selalu mudah.",
    icon: Smile,
    iconColor: "text-yellow-400",
  },
  {
    title: "Jangan Menyerah",
    description:
      "Kalau jalannya berat, istirahat boleh. Tapi jangan berhenti.",
    icon: Heart,
    iconColor: "text-rose-400",
  },
  {
    title: "Jadi Apoteker",
    description:
      "Mimpi yang tumbuh dari niat baik dan usaha yang terus dijaga.",
    icon: BriefcaseMedical,
    iconColor: "text-emerald-500",
  },
  {
    title: "Sukses",
    description:
      "Bukan cuma soal hasil, tapi tentang proses yang dijalani dengan hati kuat.",
    icon: Trophy,
    iconColor: "text-amber-500",
  },
  {
    title: "Bahagiakan Orang Tua",
    description:
      "Salah satu alasan paling indah untuk terus melangkah.",
    icon: Heart,
    iconColor: "text-pink-500",
  },
  {
    title: "Jadi CEO",
    description:
      "Puncak besar untuk seseorang yang punya mimpi besar.",
    icon: Flag,
    iconColor: "text-purple-500",
    isPeak: true,
  },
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

const cardLeft = {
  hidden: { opacity: 0, x: -40 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.5, ease: "easeOut" as const },
  },
};

const cardRight = {
  hidden: { opacity: 0, x: 40 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.5, ease: "easeOut" as const },
  },
};

const cardCenter = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: "easeOut" as const },
  },
};

/* ============================================================
   COMPONENT
   ============================================================ */

export default function DreamMountain() {
  return (
    <section
      id="dream"
      className="relative overflow-hidden bg-gradient-to-b from-amber-50/30 via-pink-50/30 to-white py-20 sm:py-28"
    >
      {/* Background decorations */}
      <div className="pointer-events-none absolute inset-0" aria-hidden>
        {/* Mountain silhouette bottom */}
        <svg
          className="absolute bottom-0 left-0 w-full text-pink-100/50"
          viewBox="0 0 1200 200"
          preserveAspectRatio="none"
          fill="currentColor"
        >
          <path d="M0,200 L0,120 Q150,40 300,100 Q450,160 600,80 Q750,0 900,60 Q1050,120 1200,50 L1200,200 Z" />
        </svg>

        {/* Floating clouds */}
        <motion.div
          animate={{ x: [0, 15, 0] }}
          transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
          className="absolute left-[8%] top-[12%] h-6 w-16 rounded-full bg-pink-100/40 blur-sm"
        />
        <motion.div
          animate={{ x: [0, -12, 0] }}
          transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
          className="absolute right-[12%] top-[8%] h-5 w-12 rounded-full bg-rose-100/30 blur-sm"
        />
        <motion.div
          animate={{ x: [0, 10, 0] }}
          transition={{ duration: 9, repeat: Infinity, ease: "easeInOut" }}
          className="absolute left-[60%] top-[18%] h-4 w-10 rounded-full bg-pink-100/30 blur-sm"
        />
      </div>

      <div className="relative mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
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
            <Mountain className="h-3.5 w-3.5" />
            Perjalanan Mimpi
          </motion.div>

          <motion.h2
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            custom={1}
            className="text-2xl font-bold text-rose-800 sm:text-3xl"
          >
            Perjalanan menuju puncak mimpi
          </motion.h2>

          <motion.p
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            custom={2}
            className="mt-3 text-sm leading-relaxed text-rose-600/70 sm:text-base"
          >
            Setiap mimpi besar tidak harus dicapai sekaligus. Pelan-pelan, satu
            langkah kecil juga tetap berarti.
          </motion.p>
        </div>

        {/* Timeline */}
        <div className="relative mt-16">
          {/* Vertical timeline line */}
          <div className="absolute left-5 top-0 hidden h-full w-0.5 bg-gradient-to-b from-pink-200 via-rose-200 to-purple-200 sm:left-1/2 sm:block sm:-translate-x-px" />
          {/* Mobile timeline line */}
          <div className="absolute left-5 top-0 h-full w-0.5 bg-gradient-to-b from-pink-200 via-rose-200 to-purple-200 sm:hidden" />

          <div className="flex flex-col gap-10 sm:gap-14">
            {checkpoints.map((cp, i) => {
              const Icon = cp.icon;
              const isLeft = i % 2 === 0;

              if (cp.isPeak) {
                return (
                  <PeakCard key={i} checkpoint={cp} Icon={Icon} />
                );
              }

              return (
                <div
                  key={i}
                  className="relative flex items-start gap-4 sm:items-center sm:gap-0"
                >
                  {/* Mobile dot */}
                  <div className="relative z-10 flex h-10 w-10 shrink-0 items-center justify-center rounded-full border-2 border-pink-200 bg-white shadow-sm sm:hidden">
                    <Icon className={`h-4 w-4 ${cp.iconColor}`} />
                  </div>

                  {/* Desktop layout */}
                  {/* Left card */}
                  {isLeft ? (
                    <>
                      <motion.div
                        variants={cardLeft}
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true, margin: "-50px" }}
                        className="hidden sm:block sm:w-[calc(50%-2rem)] sm:pr-4"
                      >
                        <CheckpointCard checkpoint={cp} Icon={Icon} />
                      </motion.div>
                      {/* Center dot desktop */}
                      <div className="relative z-10 hidden h-10 w-10 shrink-0 items-center justify-center rounded-full border-2 border-pink-200 bg-white shadow-sm sm:flex">
                        <Icon className={`h-4 w-4 ${cp.iconColor}`} />
                      </div>
                      <div className="hidden sm:block sm:w-[calc(50%-2rem)]" />
                    </>
                  ) : (
                    <>
                      <div className="hidden sm:block sm:w-[calc(50%-2rem)]" />
                      {/* Center dot desktop */}
                      <div className="relative z-10 hidden h-10 w-10 shrink-0 items-center justify-center rounded-full border-2 border-pink-200 bg-white shadow-sm sm:flex">
                        <Icon className={`h-4 w-4 ${cp.iconColor}`} />
                      </div>
                      <motion.div
                        variants={cardRight}
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true, margin: "-50px" }}
                        className="hidden sm:block sm:w-[calc(50%-2rem)] sm:pl-4"
                      >
                        <CheckpointCard checkpoint={cp} Icon={Icon} />
                      </motion.div>
                    </>
                  )}

                  {/* Mobile card */}
                  <motion.div
                    variants={cardCenter}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, margin: "-30px" }}
                    className="flex-1 sm:hidden"
                  >
                    <CheckpointCard checkpoint={cp} Icon={Icon} />
                  </motion.div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ============================================================
   SUB-COMPONENTS
   ============================================================ */

function CheckpointCard({
  checkpoint,
  Icon,
}: {
  checkpoint: Checkpoint;
  Icon: LucideIcon;
}) {
  return (
    <motion.div
      whileHover={{ y: -4 }}
      transition={{ duration: 0.2 }}
      className="rounded-2xl border border-pink-100 bg-white/90 p-5 shadow-sm shadow-pink-100/40 backdrop-blur-sm"
    >
      <div className="mb-2 flex items-center gap-2">
        <Icon className={`h-4 w-4 ${checkpoint.iconColor}`} />
        <h3 className="text-sm font-bold text-rose-800">{checkpoint.title}</h3>
      </div>
      <p className="text-xs leading-relaxed text-rose-600/70 sm:text-sm">
        {checkpoint.description}
      </p>
    </motion.div>
  );
}

function PeakCard({
  checkpoint,
  Icon,
}: {
  checkpoint: Checkpoint;
  Icon: LucideIcon;
}) {
  return (
    <div className="relative flex flex-col items-center sm:items-center">
      {/* Peak dot */}
      <motion.div
        initial={{ scale: 0 }}
        whileInView={{ scale: 1 }}
        viewport={{ once: true }}
        transition={{ type: "spring", stiffness: 200, damping: 15, delay: 0.1 }}
        className="relative z-10 flex h-14 w-14 items-center justify-center rounded-full border-2 border-purple-200 bg-gradient-to-br from-pink-100 to-purple-100 shadow-md shadow-purple-100/50"
      >
        <Icon className={`h-6 w-6 ${checkpoint.iconColor}`} />
        {/* Floating sparkles around peak */}
        <motion.div
          animate={{ y: [-2, -8, -2], opacity: [0.6, 1, 0.6] }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
          className="absolute -right-2 -top-2"
        >
          <Sparkles className="h-3.5 w-3.5 text-yellow-400" />
        </motion.div>
        <motion.div
          animate={{ y: [-1, -6, -1], opacity: [0.5, 1, 0.5] }}
          transition={{
            duration: 2.5,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 0.5,
          }}
          className="absolute -left-1 -top-1"
        >
          <Star className="h-3 w-3 text-amber-400" />
        </motion.div>
      </motion.div>

      {/* Peak card */}
      <motion.div
        initial={{ opacity: 0, y: 30, scale: 0.95 }}
        whileInView={{ opacity: 1, y: 0, scale: 1 }}
        viewport={{ once: true, margin: "-50px" }}
        transition={{ duration: 0.6, ease: "easeOut", delay: 0.15 }}
        className="mt-4 w-full max-w-md"
      >
        <motion.div
          whileHover={{ y: -4 }}
          transition={{ duration: 0.2 }}
          className="rounded-2xl border-2 border-purple-200/60 bg-gradient-to-br from-white via-pink-50/50 to-purple-50/50 p-6 shadow-md shadow-purple-100/30 backdrop-blur-sm"
        >
          <div className="flex flex-col items-center gap-2 text-center">
            <div className="flex items-center gap-2">
              <Star className="h-4 w-4 text-amber-400" />
              <h3 className="text-base font-bold text-purple-800 sm:text-lg">
                🏔️ {checkpoint.title}
              </h3>
              <Star className="h-4 w-4 text-amber-400" />
            </div>
            <p className="text-xs leading-relaxed text-purple-600/70 sm:text-sm">
              {checkpoint.description}
            </p>
            <div className="mt-2 flex items-center gap-1 text-xs text-purple-400">
              <Sparkles className="h-3 w-3" />
              <span className="font-medium">Puncak Mimpi</span>
              <Sparkles className="h-3 w-3" />
            </div>
          </div>
        </motion.div>
      </motion.div>
    </div>
  );
}
