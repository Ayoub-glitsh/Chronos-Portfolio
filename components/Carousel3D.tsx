"use client";

import { useState, useEffect, useCallback, useRef } from "react";
import { motion } from "framer-motion";
import Image from "next/image";
import { projects } from "@/data/projects";
import { FiChevronLeft, FiChevronRight } from "react-icons/fi";

/* ── Decorative background shapes ── */
function BgShapes() {
  return (
    <div className="absolute inset-0 pointer-events-none overflow-hidden">
      {/* Circles */}
      <div className="absolute top-16 left-20 w-4 h-4 rounded-full border-2" style={{ borderColor: "#7c3aed" }} />
      <div className="absolute top-32 right-32 w-6 h-6 rounded-full" style={{ background: "#06b6d4", opacity: 0.3 }} />
      <div className="absolute bottom-24 left-40 w-3 h-3 rounded-full" style={{ background: "#7c3aed", opacity: 0.4 }} />
      <div className="absolute bottom-40 right-20 w-5 h-5 rounded-full border-2" style={{ borderColor: "#06b6d4" }} />
      {/* Plus signs */}
      {[
        { top: "12%", left: "8%", color: "#7c3aed" },
        { top: "70%", left: "6%", color: "#06b6d4" },
        { top: "20%", right: "10%", color: "#06b6d4" },
        { top: "75%", right: "8%", color: "#7c3aed" },
        { top: "45%", left: "15%", color: "#7c3aed", opacity: "0.3" },
        { top: "50%", right: "15%", color: "#06b6d4", opacity: "0.3" },
      ].map((s, i) => (
        <div key={i} className="absolute text-2xl font-light select-none" style={{ ...s, color: s.color, opacity: s.opacity ?? 0.5 }}>+</div>
      ))}
      {/* Diagonal lines */}
      <div className="absolute top-20 right-48 w-16 h-[2px] rotate-[-35deg]" style={{ background: "linear-gradient(90deg, #7c3aed, #06b6d4)", opacity: 0.4 }} />
      <div className="absolute bottom-32 left-48 w-12 h-[2px] rotate-[35deg]" style={{ background: "linear-gradient(90deg, #06b6d4, #7c3aed)", opacity: 0.4 }} />
      <div className="absolute top-1/2 left-24 w-8 h-[2px] rotate-[-45deg]" style={{ background: "#7c3aed", opacity: 0.25 }} />
      <div className="absolute top-1/3 right-24 w-10 h-[2px] rotate-[45deg]" style={{ background: "#06b6d4", opacity: 0.25 }} />
    </div>
  );
}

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
      style={{ background: "#f0f2f8" }}
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      <BgShapes />

      {/* Progress bar */}
      <div className="absolute top-0 left-0 w-full h-[3px] z-[60]" style={{ background: "#e2e4f0" }}>
        <motion.div
          key={active}
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ duration: isPaused ? 0 : 5, ease: "linear" }}
          className="h-full origin-left"
          style={{ background: "linear-gradient(90deg, #7c3aed, #06b6d4)" }}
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
        className="absolute left-4 md:left-10 top-1/2 -translate-y-1/2 z-50 p-3 rounded-full border-2 hover:scale-110 active:scale-95 transition-all"
        style={{ background: "#f0f2f8", borderColor: "#7c3aed", color: "#7c3aed" }}
      >
        <FiChevronLeft className="w-5 h-5" />
      </button>
      <button
        onClick={next}
        className="absolute right-4 md:right-10 top-1/2 -translate-y-1/2 z-50 p-3 rounded-full border-2 hover:scale-110 active:scale-95 transition-all"
        style={{ background: "#f0f2f8", borderColor: "#7c3aed", color: "#7c3aed" }}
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
        background: "#f8f9ff",
        border: "1.5px solid #e0e4f8",
        boxShadow: "0 20px 60px rgba(124,58,237,0.1), 0 4px 20px rgba(6,182,212,0.08)",
        transformStyle: "preserve-3d",
      }}
    >
      {/* Image */}
      <div className="relative w-full h-52 md:h-60 overflow-hidden">
        <Image src={project.image} alt={project.title} fill sizes="420px" className="object-cover" priority />
        <div className="absolute inset-0" style={{ background: "linear-gradient(to bottom, rgba(124,58,237,0.15) 0%, #f8f9ff 100%)" }} />
        {/* Year badge */}
        <span className="absolute top-4 right-4 px-3 py-1 rounded-full text-xs font-bold border-2"
          style={{ background: "linear-gradient(90deg,#7c3aed,#06b6d4)", borderColor: "transparent", color: "#f8f9ff" }}>
          {project.year}
        </span>
      </div>

      {/* Content */}
      <div className="p-6 space-y-3">
        {/* Category */}
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold"
          style={{ background: "rgba(124,58,237,0.1)", color: "#7c3aed" }}>
          <project.icon className="w-3 h-3" />
          <span>{project.category}</span>
        </div>
        {/* Title */}
        <h2 className="text-xl md:text-2xl font-black leading-tight uppercase tracking-tight" style={{ color: "#1e1b4b" }}>
          {project.title}
        </h2>
        {/* Description */}
        <p className="text-sm leading-relaxed line-clamp-3" style={{ color: "#6b7280" }}>
          {project.description}
        </p>
        {/* CTA */}
        <motion.button
          whileHover={{ scale: 1.03 }}
          whileTap={{ scale: 0.97 }}
          className="px-6 py-2.5 rounded-full font-bold text-sm transition-all mt-1"
          style={{ background: "linear-gradient(90deg, #7c3aed, #06b6d4)", color: "#f8f9ff" }}
        >
          Explorer le Projet →
        </motion.button>
      </div>

      {/* Bottom accent line */}
      <div className="h-1 w-full" style={{ background: "linear-gradient(90deg, #7c3aed, #06b6d4)" }} />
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
          background: "#f8f9ff",
          border: "1.5px solid #e0e4f8",
          boxShadow: "0 8px 24px rgba(124,58,237,0.08)",
          transform: `rotateY(${isLeft ? 18 : -18}deg) scale(0.82)`,
          opacity: 0.55,
          filter: "blur(1px)",
          transformOrigin: isLeft ? "right center" : "left center",
        }}
      >
        <div className="relative w-full h-36 overflow-hidden">
          <Image src={project.image} alt={project.title} fill sizes="260px" className="object-cover" />
          <div className="absolute inset-0" style={{ background: "rgba(124,58,237,0.15)" }} />
        </div>
        <div className="p-4 space-y-1">
          <p className="text-xs font-bold" style={{ color: "#06b6d4" }}>{project.year}</p>
          <h3 className="text-sm font-black uppercase line-clamp-2" style={{ color: "#1e1b4b" }}>{project.title}</h3>
        </div>
      </div>
    </motion.div>
  );
}
