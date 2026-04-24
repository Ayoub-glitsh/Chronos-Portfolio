"use client";

import { useState, useEffect, useCallback, useRef } from "react";
import { motion } from "framer-motion";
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

  const prevIdx = (active - 1 + total) % total;
  const nextIdx = (active + 1) % total;

  return (
    <div
      className="relative w-full h-screen flex flex-col overflow-hidden"
      style={{ background: "#f5f0e8" }}
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      {/* Soft warm blobs */}
      <div className="absolute top-[-10%] right-[-5%] w-[400px] h-[400px] rounded-full opacity-30 pointer-events-none blur-[120px]" style={{ background: "#e8c99a" }} />
      <div className="absolute bottom-[-10%] left-[-5%] w-[350px] h-[350px] rounded-full opacity-20 pointer-events-none blur-[100px]" style={{ background: "#d4b896" }} />

      {/* Progress bar */}
      <div className="absolute top-0 left-0 w-full h-[2px] z-[60]" style={{ background: "#e0d5c5" }}>
        <motion.div
          key={active}
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ duration: isPaused ? 0 : 5, ease: "linear" }}
          className="h-full origin-left"
          style={{ background: "#a0845c" }}
        />
      </div>

      {/* Cards stage */}
      <div className="relative flex-1 flex items-center justify-center pt-16" style={{ perspective: "1200px" }}>
        <SideCard project={projects[prevIdx]} position="left" onClick={prev} />
        <ActiveCard project={projects[active]} direction={direction} key={active} />
        <SideCard project={projects[nextIdx]} position="right" onClick={next} />
      </div>

      {/* Nav arrows */}
      <button
        onClick={prev}
        className="absolute left-4 md:left-10 top-1/2 -translate-y-1/2 z-50 p-3 rounded-full border hover:scale-110 active:scale-95 transition-all"
        style={{ background: "#ede5d8", borderColor: "#c9b89a", color: "#7a5c3a" }}
      >
        <FiChevronLeft className="w-5 h-5" />
      </button>
      <button
        onClick={next}
        className="absolute right-4 md:right-10 top-1/2 -translate-y-1/2 z-50 p-3 rounded-full border hover:scale-110 active:scale-95 transition-all"
        style={{ background: "#ede5d8", borderColor: "#c9b89a", color: "#7a5c3a" }}
      >
        <FiChevronRight className="w-5 h-5" />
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
      className="relative z-20 w-[340px] md:w-[420px] rounded-2xl overflow-hidden flex-shrink-0"
      style={{
        background: "#fdf8f2",
        border: "1px solid #ddd0bc",
        boxShadow: "0 20px 60px rgba(160,120,70,0.15), 0 4px 20px rgba(0,0,0,0.06)",
        transformStyle: "preserve-3d",
      }}
    >
      {/* Image */}
      <div className="relative w-full h-52 md:h-60 overflow-hidden">
        <Image src={project.image} alt={project.title} fill sizes="420px" className="object-cover" priority />
        <div className="absolute inset-0" style={{ background: "linear-gradient(to bottom, transparent 40%, #fdf8f2 100%)" }} />
        <span className="absolute top-4 right-4 px-3 py-1 rounded-full text-xs font-mono border"
          style={{ background: "rgba(253,248,242,0.85)", borderColor: "#ddd0bc", color: "#8a6a44" }}>
          {project.year}
        </span>
      </div>

      {/* Content */}
      <div className="p-6 space-y-3">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-medium border"
          style={{ background: "#f0e8da", borderColor: "#ddd0bc", color: "#9a7a54" }}>
          <project.icon className="w-3 h-3" />
          <span>{project.category}</span>
        </div>
        <h2 className="text-xl md:text-2xl font-bold leading-tight" style={{ color: "#3a2a1a" }}>{project.title}</h2>
        <p className="text-sm leading-relaxed line-clamp-3" style={{ color: "#8a7060" }}>{project.description}</p>
        <motion.button
          whileHover={{ scale: 1.03 }}
          whileTap={{ scale: 0.97 }}
          className="w-full py-2.5 rounded-xl font-semibold text-sm transition-all mt-1"
          style={{ background: "#7a5c3a", color: "#fdf8f2" }}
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
        ...(isLeft ? { left: "calc(50% - 180px - 260px)" } : { left: "calc(50% + 180px)" }),
      }}
      whileHover={{ scale: 1.04 }}
    >
      <div
        className="w-[220px] md:w-[260px] rounded-xl overflow-hidden"
        style={{
          background: "#f5ede0",
          border: "1px solid #ddd0bc",
          boxShadow: "0 8px 24px rgba(0,0,0,0.07)",
          transform: `rotateY(${isLeft ? 18 : -18}deg) scale(0.82)`,
          opacity: 0.6,
          filter: "blur(1px)",
          transformOrigin: isLeft ? "right center" : "left center",
        }}
      >
        <div className="relative w-full h-36 overflow-hidden">
          <Image src={project.image} alt={project.title} fill sizes="260px" className="object-cover" />
          <div className="absolute inset-0" style={{ background: "rgba(245,237,224,0.35)" }} />
        </div>
        <div className="p-4 space-y-1">
          <p className="text-xs font-mono" style={{ color: "#b09878" }}>{project.year}</p>
          <h3 className="text-sm font-semibold line-clamp-2" style={{ color: "#6a5040" }}>{project.title}</h3>
        </div>
      </div>
    </motion.div>
  );
}
