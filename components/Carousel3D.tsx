"use client";

import { useState, useEffect, useCallback, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import { projects } from "@/data/projects";
import { FiChevronLeft, FiChevronRight } from "react-icons/fi";

export default function Carousel3D() {
  const [active, setActive] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [direction, setDirection] = useState(1);
  const intervalRef = useRef<NodeJS.Timeout | null>(null);
  const total = projects.length;

  const goTo = useCallback((index: number, dir: number) => {
    setDirection(dir);
    setActive((index + total) % total);
  }, [total]);

  const next = useCallback(() => goTo(active + 1, 1), [active, goTo]);
  const prev = useCallback(() => goTo(active - 1, -1), [active, goTo]);

  useEffect(() => {
    if (isPaused) { if (intervalRef.current) clearInterval(intervalRef.current); return; }
    intervalRef.current = setInterval(next, 5000);
    return () => { if (intervalRef.current) clearInterval(intervalRef.current); };
  }, [isPaused, next]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowLeft") prev();
      if (e.key === "ArrowRight") next();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [next, prev]);

  // Indices: prev, active, next
  const prevIdx = (active - 1 + total) % total;
  const nextIdx = (active + 1) % total;

  return (
    <div
      className="relative w-full h-screen flex flex-col bg-gradient-to-br from-[#0a0a14] via-[#0f1623] to-[#0a0a14] overflow-hidden"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      {/* Progress bar */}
      <div className="absolute top-0 left-0 w-full h-[2px] z-[60] bg-white/5">
        <motion.div
          key={active}
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ duration: isPaused ? 0 : 5, ease: "linear" }}
          className="h-full bg-white/70 origin-left"
        />
      </div>

      {/* Background blur glow */}
      <div
        className="absolute inset-0 opacity-20 blur-[120px] transition-all duration-1000 pointer-events-none"
        style={{ background: `radial-gradient(ellipse at center, var(--glow) 0%, transparent 70%)` }}
      />

      {/* Cards stage — prend tout l'espace sauf les dots */}
      <div className="relative flex-1 flex items-center justify-center pt-16" style={{ perspective: "1200px" }}>

        {/* Prev card */}
        <SideCard project={projects[prevIdx]} position="left" onClick={prev} />

        {/* Active card */}
        <ActiveCard project={projects[active]} direction={direction} key={active} />

        {/* Next card */}
        <SideCard project={projects[nextIdx]} position="right" onClick={next} />
      </div>

      {/* Nav arrows */}
      <button
        onClick={prev}
        className="absolute left-4 md:left-10 top-1/2 -translate-y-1/2 z-50 p-3 rounded-full glass text-white hover:scale-110 active:scale-95 transition-transform"
      >
        <FiChevronLeft className="w-6 h-6" />
      </button>
      <button
        onClick={next}
        className="absolute right-4 md:right-10 top-1/2 -translate-y-1/2 z-50 p-3 rounded-full glass text-white hover:scale-110 active:scale-95 transition-transform"
      >
        <FiChevronRight className="w-6 h-6" />
      </button>

    </div>
  );
}

/* ── Active Card ── */
function ActiveCard({ project, direction }: { project: typeof projects[0]; direction: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, x: direction * 120, scale: 0.85, rotateY: direction * 15 }}
      animate={{ opacity: 1, x: 0, scale: 1, rotateY: 0 }}
      exit={{ opacity: 0, x: -direction * 120, scale: 0.85, rotateY: -direction * 15 }}
      transition={{ type: "spring", stiffness: 260, damping: 28 }}
      className="relative z-20 w-[340px] md:w-[420px] rounded-3xl overflow-hidden shadow-[0_30px_80px_rgba(0,0,0,0.7)] border border-white/15 bg-[#12131f] flex-shrink-0"
      style={{ transformStyle: "preserve-3d" }}
    >
      {/* Image */}
      <div className="relative w-full h-52 md:h-60 overflow-hidden">
        <Image src={project.image} alt={project.title} fill sizes="420px" className="object-cover" priority />
        <div className={`absolute inset-0 bg-gradient-to-b ${project.gradient} opacity-70`} />
        <span className="absolute top-4 right-4 px-3 py-1 rounded-full bg-black/50 backdrop-blur-sm text-white/80 text-xs font-mono border border-white/10">
          {project.year}
        </span>
      </div>

      {/* Content */}
      <div className="p-6 space-y-3">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 border border-white/15 text-xs font-medium text-white/70">
          <project.icon className="w-3 h-3" />
          <span>{project.category}</span>
        </div>
        <h2 className="text-xl md:text-2xl font-bold text-white leading-tight">{project.title}</h2>
        <p className="text-sm text-white/55 leading-relaxed line-clamp-3">{project.description}</p>
        <motion.button
          whileHover={{ scale: 1.03 }}
          whileTap={{ scale: 0.97 }}
          className="w-full py-2.5 rounded-xl bg-white text-black font-semibold text-sm hover:bg-white/90 transition-colors mt-1"
        >
          Explorer le Projet
        </motion.button>
      </div>
    </motion.div>
  );
}

/* ── Side Card ── */
function SideCard({ project, position, onClick }: { project: typeof projects[0]; position: "left" | "right"; onClick: () => void }) {
  const isLeft = position === "left";
  return (
    <motion.div
      onClick={onClick}
      initial={false}
      animate={{ opacity: 1 }}
      className="absolute z-10 cursor-pointer flex-shrink-0"
      style={{
        [isLeft ? "right" : "left"]: "calc(50% + 180px)",
        ...(isLeft ? { right: "auto", left: "calc(50% - 180px - 260px)" } : { left: "calc(50% + 180px)" }),
      }}
      whileHover={{ scale: 1.04 }}
    >
      <div
        className="w-[220px] md:w-[260px] rounded-2xl overflow-hidden border border-white/8 bg-[#0e0f1a] shadow-xl"
        style={{
          transform: `rotateY(${isLeft ? 18 : -18}deg) scale(0.82)`,
          opacity: 0.55,
          filter: "blur(1px)",
          transformOrigin: isLeft ? "right center" : "left center",
        }}
      >
        <div className="relative w-full h-36 overflow-hidden">
          <Image src={project.image} alt={project.title} fill sizes="260px" className="object-cover" />
          <div className={`absolute inset-0 bg-gradient-to-b ${project.gradient} opacity-60`} />
        </div>
        <div className="p-4 space-y-1">
          <p className="text-xs text-white/40 font-mono">{project.year}</p>
          <h3 className="text-sm font-semibold text-white/70 line-clamp-2">{project.title}</h3>
        </div>
      </div>
    </motion.div>
  );
}
