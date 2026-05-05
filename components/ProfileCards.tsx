"use client";

import { useState, useEffect, useCallback, useRef } from "react";
import {
  Heart,
  Utensils,
  CupSoda,
  Mountain,
  House,
  Cat,
  Smile,
  Sparkles,
} from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import type { LucideIcon } from "lucide-react";
import Lottie from "lottie-react";
import sunriseAnimation from "@/public/Sunrise.json";
import catAnimation from "@/public/Cat.json";
import happyAnimation from "@/public/Happy.json";
import houseAnimation from "@/public/House.json";
import teaAnimation from "@/public/tea.json";

/* ============================================================
   SOUND EFFECTS — Web Audio API synthesized sounds
   ============================================================ */

function playSound(type: string) {
  if (typeof window === "undefined") return;
  const ctx = new AudioContext();
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.connect(gain);
  gain.connect(ctx.destination);

  switch (type) {
    case "pop": {
      osc.type = "sine";
      osc.frequency.setValueAtTime(600, ctx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(200, ctx.currentTime + 0.15);
      gain.gain.setValueAtTime(0.3, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.15);
      osc.start();
      osc.stop(ctx.currentTime + 0.15);
      break;
    }
    case "meow": {
      osc.type = "sine";
      osc.frequency.setValueAtTime(700, ctx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(500, ctx.currentTime + 0.12);
      osc.frequency.exponentialRampToValueAtTime(900, ctx.currentTime + 0.25);
      osc.frequency.exponentialRampToValueAtTime(400, ctx.currentTime + 0.4);
      gain.gain.setValueAtTime(0.25, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.4);
      osc.start();
      osc.stop(ctx.currentTime + 0.4);
      break;
    }
    case "chime": {
      osc.type = "triangle";
      osc.frequency.setValueAtTime(1200, ctx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(800, ctx.currentTime + 0.2);
      gain.gain.setValueAtTime(0.2, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.25);
      osc.start();
      osc.stop(ctx.currentTime + 0.25);
      break;
    }
    case "boing": {
      osc.type = "sine";
      osc.frequency.setValueAtTime(300, ctx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(800, ctx.currentTime + 0.08);
      osc.frequency.exponentialRampToValueAtTime(250, ctx.currentTime + 0.2);
      gain.gain.setValueAtTime(0.3, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.25);
      osc.start();
      osc.stop(ctx.currentTime + 0.25);
      break;
    }
    case "splash": {
      osc.type = "sawtooth";
      osc.frequency.setValueAtTime(400, ctx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(100, ctx.currentTime + 0.15);
      gain.gain.setValueAtTime(0.15, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.18);
      osc.start();
      osc.stop(ctx.currentTime + 0.18);
      break;
    }
    case "sparkle": {
      osc.type = "sine";
      osc.frequency.setValueAtTime(1500, ctx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(2000, ctx.currentTime + 0.1);
      osc.frequency.exponentialRampToValueAtTime(1200, ctx.currentTime + 0.2);
      gain.gain.setValueAtTime(0.15, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.25);
      osc.start();
      osc.stop(ctx.currentTime + 0.25);
      break;
    }
    default: {
      osc.type = "sine";
      osc.frequency.setValueAtTime(500, ctx.currentTime);
      gain.gain.setValueAtTime(0.2, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.1);
      osc.start();
      osc.stop(ctx.currentTime + 0.1);
    }
  }
}

/* ============================================================
   DATA
   ============================================================ */

interface ProfileItem {
  id: string;
  icon: LucideIcon;
  label: string;
  value: string;
  color: string;
  bg: string;
  sound: string;
}

const profileData: ProfileItem[] = [
  { id: "pink", icon: Heart, label: "Warna Favorit", value: "Pink", color: "text-rose-500", bg: "bg-rose-50", sound: "chime" },
  { id: "food", icon: Utensils, label: "Makanan Favorit", value: "Seblak & Dimsum", color: "text-orange-500", bg: "bg-orange-50", sound: "boing" },
  { id: "drink", icon: CupSoda, label: "Minuman Favorit", value: "Es Teh", color: "text-amber-500", bg: "bg-amber-50", sound: "splash" },
  { id: "hobby", icon: Mountain, label: "Hobi", value: "Naik Gunung", color: "text-emerald-500", bg: "bg-emerald-50", sound: "pop" },
  { id: "place", icon: House, label: "Tempat Favorit", value: "Rumah", color: "text-sky-500", bg: "bg-sky-50", sound: "chime" },
  { id: "animal", icon: Cat, label: "Hewan Favorit", value: "Kucing", color: "text-pink-500", bg: "bg-pink-50", sound: "meow" },
  { id: "trait", icon: Smile, label: "Sifat", value: "Ceria", color: "text-yellow-500", bg: "bg-yellow-50", sound: "sparkle" },
  { id: "joy", icon: Sparkles, label: "Hal Kecil yang Bikin Senang", value: "GIF Nailong Lucu", color: "text-purple-500", bg: "bg-purple-50", sound: "sparkle" },
];

/* ============================================================
   ANIMATION OVERLAYS — real icon animations per card
   ============================================================ */

function PinkAnimation() {
  return (
    <div className="pointer-events-none absolute inset-0 z-20" aria-hidden>
      {[
        { x: [-5, -35], y: [0, -60], delay: 0, size: "h-5 w-5" },
        { x: [5, 30], y: [0, -70], delay: 0.05, size: "h-4 w-4" },
        { x: [0, -15], y: [0, -90], delay: 0.1, size: "h-3 w-3" },
        { x: [0, 20], y: [0, -50], delay: 0.07, size: "h-4 w-4" },
      ].map((h, i) => (
        <motion.div
          key={i}
          initial={{ opacity: 0, x: 0, y: 0, scale: 0 }}
          animate={{ opacity: [0, 1, 1, 0], x: h.x, y: h.y, scale: [0, 1.3, 1, 0.6] }}
          transition={{ duration: 1.2, delay: h.delay, ease: "easeOut" as const, opacity: { times: [0, 0.1, 0.6, 1] } }}
          className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2"
        >
          <Heart className={`${h.size} fill-rose-400 text-rose-400`} />
        </motion.div>
      ))}
    </div>
  );
}

function FoodAnimation() {
  return (
    <div className="pointer-events-none absolute inset-0 z-20" aria-hidden>
      {/* Utensils bouncing */}
      <motion.div
        initial={{ opacity: 0, y: 0, rotate: 0 }}
        animate={{ opacity: [0, 1, 1, 0], y: [0, -60, -50, -70], rotate: [0, -20, 20, -10, 0] }}
        transition={{ duration: 1.3, ease: "easeOut" as const, opacity: { times: [0, 0.1, 0.7, 1] } }}
        className="absolute left-[35%] top-1/2 -translate-x-1/2 -translate-y-1/2"
      >
        <Utensils className="h-6 w-6 text-orange-500" />
      </motion.div>
      {/* Second utensil */}
      <motion.div
        initial={{ opacity: 0, y: 0, rotate: 0 }}
        animate={{ opacity: [0, 1, 1, 0], y: [0, -75, -65, -80], rotate: [0, 15, -15, 10, 0] }}
        transition={{ duration: 1.3, delay: 0.08, ease: "easeOut" as const, opacity: { times: [0, 0.1, 0.7, 1] } }}
        className="absolute left-[60%] top-1/2 -translate-x-1/2 -translate-y-1/2"
      >
        <Utensils className="h-5 w-5 text-orange-400" />
      </motion.div>
      {/* Steam/sparkle */}
      <motion.div
        initial={{ opacity: 0, y: 0 }}
        animate={{ opacity: [0, 0.8, 0], y: [0, -100] }}
        transition={{ duration: 1, delay: 0.2, ease: "easeOut" as const }}
        className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2"
      >
        <Sparkles className="h-4 w-4 text-orange-300" />
      </motion.div>
    </div>
  );
}

function DrinkAnimation() {
  return (
    <div className="pointer-events-none absolute inset-0 z-20" aria-hidden>
      <motion.div
        initial={{ opacity: 0, scale: 0.5 }}
        animate={{ opacity: [0, 1, 1, 0], scale: [0.5, 1.1, 1] }}
        transition={{ duration: 1.3, ease: "easeOut" as const, opacity: { times: [0, 0.1, 0.7, 1] } }}
        className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2"
      >
        <CupSoda className="h-8 w-8 text-amber-500" />
      </motion.div>
    </div>
  );
}

function TeaOverlay({ onClose }: { onClose: () => void }) {
  useEffect(() => {
    const timer = setTimeout(() => onClose(), 5500);
    return () => clearTimeout(timer);
  }, [onClose]);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.4 }}
      onClick={onClose}
      className="fixed inset-0 z-50 flex cursor-pointer items-center justify-center"
    >
      <div className="absolute inset-0 bg-black/80" />

      <motion.div
        initial={{ scale: 0.5, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.5, opacity: 0 }}
        transition={{ type: "spring", stiffness: 200, damping: 18 }}
        className="relative z-10 flex flex-col items-center gap-4"
      >
        <div className="h-[50vh] max-h-[400px] w-[50vh] max-w-[90vw]">
          <Lottie
            animationData={teaAnimation}
            loop={false}
            className="h-full w-full"
          />
        </div>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
          className="text-sm font-bold text-white drop-shadow-lg"
        >
          🍵 Es Teh Seger~ 🍵
        </motion.p>
      </motion.div>
    </motion.div>
  );
}

function HobbyAnimation() {
  return (
    <div className="pointer-events-none absolute inset-0 z-20" aria-hidden>
      <motion.div
        initial={{ opacity: 0, scale: 0.5 }}
        animate={{ opacity: [0, 1, 1, 0], scale: [0.5, 1.1, 1] }}
        transition={{ duration: 1.3, ease: "easeOut" as const, opacity: { times: [0, 0.1, 0.7, 1] } }}
        className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2"
      >
        <Mountain className="h-8 w-8 text-emerald-500" />
      </motion.div>
    </div>
  );
}

function SunriseOverlay({ onClose }: { onClose: () => void }) {
  useEffect(() => {
    const timer = setTimeout(() => onClose(), 5500);
    return () => clearTimeout(timer);
  }, [onClose]);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.4 }}
      onClick={onClose}
      className="fixed inset-0 z-50 flex cursor-pointer items-center justify-center"
    >
      <div className="absolute inset-0 bg-black/80" />

      <motion.div
        initial={{ scale: 0.5, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.5, opacity: 0 }}
        transition={{ type: "spring", stiffness: 200, damping: 18 }}
        className="relative z-10 flex flex-col items-center gap-4"
      >
        <div className="h-[50vh] max-h-[400px] w-[50vh] max-w-[90vw]">
          <Lottie
            animationData={sunriseAnimation}
            loop={false}
            className="h-full w-full"
          />
        </div>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
          className="text-sm font-bold text-white drop-shadow-lg"
        >
          ⛰️ Naik Gunung, Kejar Mimpi ⛰️
        </motion.p>
      </motion.div>
    </motion.div>
  );
}

function PlaceAnimation() {
  return (
    <div className="pointer-events-none absolute inset-0 z-20" aria-hidden>
      <motion.div
        initial={{ opacity: 0, scale: 0.5 }}
        animate={{ opacity: [0, 1, 1, 0], scale: [0.5, 1.1, 1] }}
        transition={{ duration: 1.3, ease: "easeOut" as const, opacity: { times: [0, 0.1, 0.7, 1] } }}
        className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2"
      >
        <House className="h-8 w-8 text-sky-500" />
      </motion.div>
    </div>
  );
}

function HouseOverlay({ onClose }: { onClose: () => void }) {
  useEffect(() => {
    const timer = setTimeout(() => onClose(), 5500);
    return () => clearTimeout(timer);
  }, [onClose]);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.4 }}
      onClick={onClose}
      className="fixed inset-0 z-50 flex cursor-pointer items-center justify-center"
    >
      <div className="absolute inset-0 bg-black/80" />

      <motion.div
        initial={{ scale: 0.5, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.5, opacity: 0 }}
        transition={{ type: "spring", stiffness: 200, damping: 18 }}
        className="relative z-10 flex flex-col items-center gap-4"
      >
        <div className="h-[45vh] max-h-[360px] w-[60vh] max-w-[90vw]">
          <Lottie
            animationData={houseAnimation}
            loop={false}
            className="h-full w-full"
          />
        </div>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
          className="text-sm font-bold text-white drop-shadow-lg"
        >
          🏠 Rumah, Tempat Ternyaman 🏠
        </motion.p>
      </motion.div>
    </motion.div>
  );
}

function AnimalAnimation() {
  return (
    <div className="pointer-events-none absolute inset-0 z-20" aria-hidden>
      <motion.div
        initial={{ opacity: 0, scale: 0.5 }}
        animate={{ opacity: [0, 1, 1, 0], scale: [0.5, 1.1, 1] }}
        transition={{ duration: 1.3, ease: "easeOut" as const, opacity: { times: [0, 0.1, 0.7, 1] } }}
        className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2"
      >
        <Cat className="h-8 w-8 text-pink-500" />
      </motion.div>
    </div>
  );
}

function CatOverlay({ onClose }: { onClose: () => void }) {
  useEffect(() => {
    const timer = setTimeout(() => onClose(), 5500);
    return () => clearTimeout(timer);
  }, [onClose]);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.4 }}
      onClick={onClose}
      className="fixed inset-0 z-50 flex cursor-pointer items-center justify-center"
    >
      <div className="absolute inset-0 bg-black/80" />

      <motion.div
        initial={{ scale: 0.5, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.5, opacity: 0 }}
        transition={{ type: "spring", stiffness: 200, damping: 18 }}
        className="relative z-10 flex flex-col items-center gap-4"
      >
        <div className="h-[50vh] max-h-[400px] w-[50vh] max-w-[90vw]">
          <Lottie
            animationData={catAnimation}
            loop={false}
            className="h-full w-full"
          />
        </div>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
          className="text-sm font-bold text-white drop-shadow-lg"
        >
          🐱 Meow~ Kucing Lucu 🐱
        </motion.p>
      </motion.div>
    </motion.div>
  );
}

function TraitAnimation() {
  return (
    <div className="pointer-events-none absolute inset-0 z-20" aria-hidden>
      <motion.div
        initial={{ opacity: 0, scale: 0.5 }}
        animate={{ opacity: [0, 1, 1, 0], scale: [0.5, 1.1, 1] }}
        transition={{ duration: 1.3, ease: "easeOut" as const, opacity: { times: [0, 0.1, 0.7, 1] } }}
        className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2"
      >
        <Smile className="h-8 w-8 text-yellow-400" />
      </motion.div>
    </div>
  );
}

function HappyOverlay({ onClose }: { onClose: () => void }) {
  useEffect(() => {
    const timer = setTimeout(() => onClose(), 5500);
    return () => clearTimeout(timer);
  }, [onClose]);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.4 }}
      onClick={onClose}
      className="fixed inset-0 z-50 flex cursor-pointer items-center justify-center"
    >
      <div className="absolute inset-0 bg-black/80" />

      <motion.div
        initial={{ scale: 0.5, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.5, opacity: 0 }}
        transition={{ type: "spring", stiffness: 200, damping: 18 }}
        className="relative z-10 flex flex-col items-center gap-4"
      >
        <div className="h-[50vh] max-h-[400px] w-[50vh] max-w-[90vw]">
          <Lottie
            animationData={happyAnimation}
            loop={false}
            className="h-full w-full"
          />
        </div>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
          className="text-sm font-bold text-white drop-shadow-lg"
        >
          😄 Selalu Ceria! 😄
        </motion.p>
      </motion.div>
    </motion.div>
  );
}

function JoyAnimation() {
  return (
    <div className="pointer-events-none absolute inset-0 z-20" aria-hidden>
      {/* Sparkles orbiting / popping */}
      {[
        { x: [0, -25, 0, 25, 0], y: [0, -40, -70, -40, 0], delay: 0, size: "h-5 w-5" },
        { x: [0, 20, 0, -20, 0], y: [0, -50, -80, -50, 0], delay: 0.1, size: "h-4 w-4" },
        { x: [0, -15, 0, 15, 0], y: [0, -30, -60, -30, 0], delay: 0.2, size: "h-3 w-3" },
      ].map((s, i) => (
        <motion.div
          key={i}
          initial={{ opacity: 0, scale: 0 }}
          animate={{ opacity: [0, 1, 1, 1, 0], x: s.x, y: s.y, scale: [0, 1.2, 1, 1.2, 0] }}
          transition={{ duration: 1.4, delay: s.delay, ease: "easeInOut" as const, opacity: { times: [0, 0.1, 0.4, 0.75, 1] } }}
          className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2"
        >
          <Sparkles className={`${s.size} text-purple-400`} />
        </motion.div>
      ))}
    </div>
  );
}

const animationComponents: Record<string, React.FC> = {
  pink: PinkAnimation,
  food: FoodAnimation,
  drink: DrinkAnimation,
  hobby: HobbyAnimation,
  place: PlaceAnimation,
  animal: AnimalAnimation,
  trait: TraitAnimation,
  joy: JoyAnimation,
};

/* ============================================================
   NAILONG DISCO OVERLAY
   ============================================================ */

function NailongDisco({ onClose }: { onClose: () => void }) {
  useEffect(() => {
    const timer = setTimeout(() => onClose(), 5500);
    return () => clearTimeout(timer);
  }, [onClose]);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.4 }}
      onClick={onClose}
      className="fixed inset-0 z-50 flex cursor-pointer items-center justify-center"
    >
      {/* Dark backdrop */}
      <div className="absolute inset-0 bg-black/80" />

      {/* GIF + caption */}
      <motion.div
        initial={{ scale: 0.5, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.5, opacity: 0 }}
        transition={{ type: "spring", stiffness: 200, damping: 18 }}
        className="relative z-10 flex flex-col items-center gap-4"
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/assets/nailong/Nailong GIF.gif"
          alt="Nailong dancing"
          className="h-[50vh] max-h-[400px] w-auto"
          draggable={false}
        />

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
          className="text-sm font-bold text-white drop-shadow-lg"
        >
          ✨ Nailong Dance Time ✨
        </motion.p>
      </motion.div>
    </motion.div>
  );
}

/* ============================================================
   MAIN COMPONENT
   ============================================================ */

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.08, duration: 0.5, ease: "easeOut" as const },
  }),
};

export default function ProfileCards() {
  const [burstId, setBurstId] = useState<string | null>(null);
  const [burstKey, setBurstKey] = useState(0);
  const [showNailong, setShowNailong] = useState(false);
  const [showSunrise, setShowSunrise] = useState(false);
  const [showCat, setShowCat] = useState(false);
  const [showHappy, setShowHappy] = useState(false);
  const [showHouse, setShowHouse] = useState(false);
  const [showTea, setShowTea] = useState(false);
  const timerRef = useRef<NodeJS.Timeout | null>(null);

  const triggerBurst = useCallback((id: string, sound: string) => {
    if (id === "joy") {
      setShowNailong(true);
      return;
    }
    if (id === "hobby") {
      setShowSunrise(true);
      return;
    }
    if (id === "animal") {
      setShowCat(true);
      return;
    }
    if (id === "trait") {
      setShowHappy(true);
      return;
    }
    if (id === "place") {
      setShowHouse(true);
      return;
    }
    if (id === "drink") {
      setShowTea(true);
      return;
    }
    if (timerRef.current) clearTimeout(timerRef.current);
    setBurstId(id);
    setBurstKey((k) => k + 1);
    playSound(sound);
    timerRef.current = setTimeout(() => setBurstId(null), 1500);
  }, []);

  const closeNailong = useCallback(() => setShowNailong(false), []);
  const closeSunrise = useCallback(() => setShowSunrise(false), []);
  const closeCat = useCallback(() => setShowCat(false), []);
  const closeHappy = useCallback(() => setShowHappy(false), []);
  const closeHouse = useCallback(() => setShowHouse(false), []);
  const closeTea = useCallback(() => setShowTea(false), []);

  useEffect(() => {
    return () => { if (timerRef.current) clearTimeout(timerRef.current); };
  }, []);

  return (
    <section
      id="about"
      className="relative bg-gradient-to-b from-amber-50/40 via-pink-50/30 to-white py-20 sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mx-auto max-w-2xl text-center">
          <motion.span
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            custom={0}
            className="inline-flex items-center gap-1.5 rounded-full bg-pink-100/80 px-4 py-1.5 text-xs font-semibold text-rose-600"
          >
            <Heart className="h-3.5 w-3.5" />
            Tentang Velly
          </motion.span>

          <motion.h2
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            custom={1}
            className="mt-4 text-3xl font-extrabold tracking-tight text-rose-700 sm:text-4xl"
          >
            Hal-hal kecil yang bikin Velly jadi Velly
          </motion.h2>

          <motion.p
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            custom={2}
            className="mt-3 text-base leading-relaxed text-rose-500/70"
          >
            Sedikit potongan cerita tentang hal favorit, kebiasaan, dan energi
            ceria yang bikin perjalanan ini terasa lebih hangat.
          </motion.p>
        </div>

        {/* Cards Grid */}
        <div className="mt-14 grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-4">
          {profileData.map((item, i) => {
            const Icon = item.icon;
            const isBursting = burstId === item.id;
            const AnimComponent = animationComponents[item.id];

            return (
              <motion.button
                key={item.id}
                type="button"
                aria-label={`${item.label}: ${item.value}`}
                onClick={() => triggerBurst(item.id, item.sound)}
                variants={fadeUp}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                custom={i + 3}
                whileHover={{ y: -5, scale: 1.03 }}
                whileTap={{ scale: 0.96 }}
                transition={{ type: "spring", stiffness: 300, damping: 20 }}
                className="group relative flex cursor-pointer flex-col items-center gap-2 overflow-visible rounded-2xl border border-pink-100 bg-white/80 px-3 py-4 text-center shadow-sm backdrop-blur transition-shadow hover:shadow-md sm:gap-3 sm:px-5 sm:py-7"
              >
                {/* Icon */}
                <div
                  className={`flex h-10 w-10 items-center justify-center rounded-xl sm:h-12 sm:w-12 ${item.bg} transition-transform group-hover:scale-110`}
                >
                  <Icon className={`h-5 w-5 sm:h-6 sm:w-6 ${item.color}`} />
                </div>

                {/* Label & Value */}
                <span className="text-[10px] font-medium tracking-wide text-rose-400 sm:text-xs">
                  {item.label}
                </span>
                <span className="text-sm font-bold text-rose-700 sm:text-base">
                  {item.value}
                </span>

                {/* Real animated icons overlay */}
                <AnimatePresence>
                  {isBursting && AnimComponent && (
                    <motion.div
                      key={burstKey}
                      initial={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.2 }}
                    >
                      <AnimComponent />
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.button>
            );
          })}
        </div>
      </div>
      {/* Nailong Overlay */}
      <AnimatePresence>
        {showNailong && <NailongDisco onClose={closeNailong} />}
      </AnimatePresence>

      {/* Sunrise Lottie Overlay */}
      <AnimatePresence>
        {showSunrise && <SunriseOverlay onClose={closeSunrise} />}
      </AnimatePresence>

      {/* Cat Lottie Overlay */}
      <AnimatePresence>
        {showCat && <CatOverlay onClose={closeCat} />}
      </AnimatePresence>

      {/* Happy Lottie Overlay */}
      <AnimatePresence>
        {showHappy && <HappyOverlay onClose={closeHappy} />}
      </AnimatePresence>

      {/* House Lottie Overlay */}
      <AnimatePresence>
        {showHouse && <HouseOverlay onClose={closeHouse} />}
      </AnimatePresence>

      {/* Tea Lottie Overlay */}
      <AnimatePresence>
        {showTea && <TeaOverlay onClose={closeTea} />}
      </AnimatePresence>
    </section>
  );
}
