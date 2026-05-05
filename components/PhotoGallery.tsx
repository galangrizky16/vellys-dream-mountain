"use client";

import { useState, useCallback } from "react";
import Image from "next/image";
import { Heart, Sparkles, X } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

/* ============================================================
   DATA
   ============================================================ */

interface Photo {
  src: string;
  alt: string;
  caption?: string;
  span: string; // grid span class
  rotate: number; // slight rotation
  aspect: string; // aspect-ratio class
}

const photos: Photo[] = [
  {
    src: "/assets/img/1.png",
    alt: "Foto favorit Velly 1",
    caption: "potongan cerita kecil",
    span: "sm:col-span-2 sm:row-span-2",
    rotate: -1.5,
    aspect: "aspect-[4/5]",
  },
  {
    src: "/assets/img/2.png",
    alt: "Foto favorit Velly 2",
    caption: "senyum yang disimpan",
    span: "",
    rotate: 2,
    aspect: "aspect-square",
  },
  {
    src: "/assets/img/3.png",
    alt: "Foto favorit Velly 3",
    span: "",
    rotate: -1,
    aspect: "aspect-[3/4]",
  },
  {
    src: "/assets/img/4.png",
    alt: "Foto favorit Velly 4",
    caption: "momen favorit",
    span: "sm:row-span-2",
    rotate: 1.5,
    aspect: "aspect-[3/5]",
  },
  {
    src: "/assets/img/5.png",
    alt: "Foto favorit Velly 5",
    caption: "soft memory",
    span: "sm:col-span-2",
    rotate: -2,
    aspect: "aspect-[16/10]",
  },
  {
    src: "/assets/img/6.png",
    alt: "Foto favorit Velly 6",
    span: "",
    rotate: 2.5,
    aspect: "aspect-square",
  },
];

/* ============================================================
   ANIMATION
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

export default function PhotoGallery() {
  const [lightbox, setLightbox] = useState<Photo | null>(null);

  const openLightbox = useCallback((photo: Photo) => setLightbox(photo), []);
  const closeLightbox = useCallback(() => setLightbox(null), []);

  return (
    <section
      id="photos"
      className="relative overflow-hidden bg-gradient-to-b from-white via-pink-50/30 to-amber-50/20 py-20 sm:py-28"
    >
      {/* Floating decorations */}
      <div className="pointer-events-none absolute inset-0" aria-hidden>
        <motion.div
          animate={{ y: [-3, -10, -3], opacity: [0.4, 0.7, 0.4] }}
          transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
          className="absolute left-[8%] top-[15%]"
        >
          <Sparkles className="h-4 w-4 text-pink-300/50" />
        </motion.div>
        <motion.div
          animate={{ y: [-2, -8, -2], opacity: [0.3, 0.6, 0.3] }}
          transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 1 }}
          className="absolute right-[10%] top-[20%]"
        >
          <Heart className="h-3.5 w-3.5 fill-pink-200/40 text-pink-200/40" />
        </motion.div>
        <motion.div
          animate={{ y: [-2, -7, -2] }}
          transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
          className="absolute left-[70%] top-[75%]"
        >
          <Sparkles className="h-3 w-3 text-rose-200/40" />
        </motion.div>
      </div>

      <div className="relative mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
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
            <Heart className="h-3.5 w-3.5" />
            Foto Favorit
          </motion.div>

          <motion.h2
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            custom={1}
            className="text-2xl font-bold text-rose-800 sm:text-3xl"
          >
            Galeri kenangan kecil
          </motion.h2>

          <motion.p
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            custom={2}
            className="mt-3 text-sm leading-relaxed text-rose-600/70 sm:text-base"
          >
            Beberapa potret favorit yang disimpan seperti potongan cerita kecil
            dalam perjalanan ini.
          </motion.p>
        </div>

        {/* Photo Grid */}
        <div className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-3 sm:auto-rows-[180px] md:auto-rows-[200px] lg:gap-5">
          {photos.map((photo, i) => (
            <motion.button
              key={photo.src}
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-30px" }}
              custom={i + 3}
              whileHover={{ scale: 1.03, rotate: photo.rotate * 1.5, zIndex: 10 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => openLightbox(photo)}
              className={`group relative overflow-hidden rounded-3xl border border-pink-100 bg-white p-2 shadow-sm shadow-pink-100/30 transition-shadow hover:shadow-lg hover:shadow-pink-200/40 ${photo.span}`}
              style={{ transform: `rotate(${photo.rotate}deg)` }}
              aria-label={`Lihat ${photo.alt}`}
            >
              {/* Tape sticker decoration */}
              <div className="absolute -right-1 -top-1 z-20 h-6 w-10 rotate-[35deg] rounded-sm bg-pink-200/40" />

              {/* Image */}
              <div className="relative h-full w-full overflow-hidden rounded-2xl">
                <Image
                  src={photo.src}
                  alt={photo.alt}
                  fill
                  className="object-cover transition-transform duration-300 group-hover:scale-105"
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                />
              </div>

              {/* Caption */}
              {photo.caption && (
                <p className="mt-1.5 truncate px-1 text-center text-[10px] font-medium text-rose-400/60">
                  {photo.caption}
                </p>
              )}
            </motion.button>
          ))}
        </div>
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {lightbox && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            onClick={closeLightbox}
            className="fixed inset-0 z-[55] flex cursor-pointer items-center justify-center px-4"
          >
            {/* Backdrop */}
            <div className="absolute inset-0 bg-black/75 backdrop-blur-sm" />

            {/* Content */}
            <motion.div
              initial={{ scale: 0.85, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.85, opacity: 0 }}
              transition={{ type: "spring", stiffness: 220, damping: 22 }}
              onClick={(e) => e.stopPropagation()}
              className="relative z-10 flex max-h-[85vh] w-full max-w-lg flex-col items-center gap-4"
            >
              {/* Close button */}
              <button
                onClick={closeLightbox}
                aria-label="Tutup foto"
                className="absolute -right-2 -top-2 z-20 flex h-8 w-8 items-center justify-center rounded-full bg-white/90 text-rose-500 shadow-md transition-colors hover:bg-white"
              >
                <X className="h-4 w-4" />
              </button>

              {/* Photo frame */}
              <div className="w-full overflow-hidden rounded-3xl border-2 border-pink-100 bg-white p-3 shadow-xl shadow-pink-200/20">
                <div className="relative aspect-[4/5] w-full overflow-hidden rounded-2xl">
                  <Image
                    src={lightbox.src}
                    alt={lightbox.alt}
                    fill
                    className="object-cover"
                    sizes="(max-width: 640px) 95vw, 500px"
                    priority
                  />
                </div>

                {/* Caption area */}
                <div className="flex items-center justify-center gap-2 py-3">
                  <Sparkles className="h-3 w-3 text-pink-300" />
                  <p className="text-xs font-medium text-rose-400">
                    momen kecil yang disimpan baik-baik ✨
                  </p>
                  <Sparkles className="h-3 w-3 text-pink-300" />
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
