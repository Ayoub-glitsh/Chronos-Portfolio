"use client";

import React, { useRef, useEffect, useState, useCallback } from "react";
import { projects } from "@/data/projects";
import Slide from "./Slide";
import NavigationDots from "./NavigationDots";
import { FiChevronLeft, FiChevronRight } from "react-icons/fi";
import { motion } from "framer-motion";

export default function AutoScrollHorizontal() {
  const containerRef = useRef<HTMLDivElement>(null);
  // We add clones: [Last, 0, 1, ..., N, First]
  const slides = [projects[projects.length - 1], ...projects, projects[0]];
  const [activeIndex, setActiveIndex] = useState(1); // Start at the real first slide
  const [isPaused, setIsPaused] = useState(false);
  const [isTransitioning, setIsTransitioning] = useState(false);
  const intervalRef = useRef<NodeJS.Timeout | null>(null);

  // Scroll to a specific index (internal index 0 to projects.length + 1)
  const scrollToIndex = useCallback((index: number, smooth = true) => {
    if (!containerRef.current) return;
    
    const width = containerRef.current.offsetWidth;
    containerRef.current.scrollTo({
      left: index * width,
      behavior: smooth ? "smooth" : "auto",
    });
    setActiveIndex(index);
  }, []);

  // Sync scroll on mount to index 1 (the real first slide)
  useEffect(() => {
    scrollToIndex(1, false);
  }, [scrollToIndex]);

  // Next/Prev functions
  const nextSlide = useCallback(() => {
    if (isTransitioning) return;
    scrollToIndex(activeIndex + 1);
  }, [activeIndex, isTransitioning, scrollToIndex]);

  const prevSlide = useCallback(() => {
    if (isTransitioning) return;
    scrollToIndex(activeIndex - 1);
  }, [activeIndex, isTransitioning, scrollToIndex]);

  // Handle boundary jumps for infinite loop
  const handleScroll = () => {
    if (!containerRef.current) return;
    const width = containerRef.current.offsetWidth;
    const scrollLeft = containerRef.current.scrollLeft;
    const newIndex = Math.round(scrollLeft / width);

    // Update active index for dots (mapping clones back to real indices)
    let displayIndex = newIndex;
    if (newIndex === 0) displayIndex = projects.length;
    if (newIndex === slides.length - 1) displayIndex = 1;

    if (newIndex !== activeIndex) {
      setActiveIndex(newIndex);
    }

    // Instant jump at boundaries
    if (scrollLeft <= 0) {
      containerRef.current.scrollTo({ left: projects.length * width, behavior: "auto" });
      setActiveIndex(projects.length);
    } else if (scrollLeft >= (slides.length - 1) * width) {
      containerRef.current.scrollTo({ left: width, behavior: "auto" });
      setActiveIndex(1);
    }
  };

  // Handle Auto-scroll
  useEffect(() => {
    if (isPaused) {
      if (intervalRef.current) clearInterval(intervalRef.current);
      return;
    }

    intervalRef.current = setInterval(() => {
      nextSlide();
    }, 5000);

    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, [isPaused, nextSlide]);

  // Keyboard navigation
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "ArrowLeft") prevSlide();
      if (e.key === "ArrowRight") nextSlide();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [nextSlide, prevSlide]);

  // Map the internal index to a dot index (0 to N-1)
  const dotIndex = activeIndex === 0 
    ? projects.length - 1 
    : activeIndex === slides.length - 1 
      ? 0 
      : activeIndex - 1;

  return (
    <div 
      className="relative w-full h-screen overflow-hidden group bg-gradient-to-br from-[#0d0d1a] via-[#111827] to-[#0d0d1a]"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      {/* Progress Bar */}
      <div className="fixed top-0 left-0 w-full h-1 z-[60] bg-white/5">
        <motion.div
          key={dotIndex}
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ 
            duration: isPaused ? 0 : 5, 
            ease: "linear",
          }}
          className="h-full bg-white origin-left shadow-[0_0_10px_rgba(255,255,255,0.8)]"
        />
      </div>

      {/* Main Scroll Container */}
      <div
        ref={containerRef}
        onScroll={handleScroll}
        className="flex w-full h-full overflow-x-auto snap-x snap-mandatory no-scrollbar"
        style={{ scrollBehavior: 'smooth' }}
      >
        {slides.map((project, index) => (
          <Slide key={`${project.id}-${index}`} project={project} index={index - 1} />
        ))}
      </div>

      {/* Navigation Arrows */}
      <button
        onClick={prevSlide}
        className="absolute left-6 top-1/2 -translate-y-1/2 z-50 p-4 rounded-full glass opacity-0 group-hover:opacity-100 transition-all hover:scale-110 active:scale-95 text-white hidden md:block"
      >
        <FiChevronLeft className="w-6 h-6" />
      </button>
      <button
        onClick={nextSlide}
        className="absolute right-6 top-1/2 -translate-y-1/2 z-50 p-4 rounded-full glass opacity-0 group-hover:opacity-100 transition-all hover:scale-110 active:scale-95 text-white hidden md:block"
      >
        <FiChevronRight className="w-6 h-6" />
      </button>

      {/* Navigation Dots */}
      <NavigationDots 
        total={projects.length} 
        active={dotIndex} 
        scrollToIndex={(idx) => scrollToIndex(idx + 1)} 
      />

      {/* Background Story Label */}
      <div className="absolute top-10 left-1/2 -translate-x-1/2 z-40 text-white/20 font-black text-8xl md:text-[12rem] pointer-events-none select-none uppercase tracking-tighter opacity-5">
        Chronologie
      </div>
    </div>
  );
}
