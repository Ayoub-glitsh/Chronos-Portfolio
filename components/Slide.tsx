"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { Project } from "@/data/projects";

interface SlideProps {
  project: Project;
  index: number;
}

export default function Slide({ project, index }: SlideProps) {
  return (
    <div className="w-screen h-screen flex-shrink-0 snap-center flex items-center justify-center px-6 md:px-20">
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        viewport={{ once: false }}
        className="relative w-full max-w-sm md:max-w-md rounded-3xl overflow-hidden shadow-2xl border border-white/10 bg-white/5 backdrop-blur-md"
      >
        {/* Image */}
        <div className="relative w-full h-56 md:h-64 overflow-hidden">
          <Image
            src={project.image}
            alt={project.title}
            fill
            sizes="(max-width: 768px) 100vw, 448px"
            className="object-cover transition-transform duration-700 hover:scale-105"
            priority
          />
          <div className={`absolute inset-0 bg-gradient-to-b ${project.gradient} opacity-60`} />

          {/* Year badge */}
          <span className="absolute top-4 right-4 px-3 py-1 rounded-full bg-black/50 backdrop-blur-sm text-white/80 text-xs font-mono border border-white/10">
            {project.year}
          </span>
        </div>

        {/* Content */}
        <div className="p-6 space-y-4">
          {/* Category */}
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 border border-white/20 text-xs font-medium text-white/70">
            <project.icon className="w-3 h-3" />
            <span>{project.category}</span>
          </div>

          {/* Title */}
          <h2 className="text-xl md:text-2xl font-bold text-white leading-tight">
            {project.title}
          </h2>

          {/* Description */}
          <p className="text-sm text-white/60 leading-relaxed line-clamp-3">
            {project.description}
          </p>

          {/* CTA */}
          <motion.button
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
            className="w-full py-2.5 rounded-xl bg-white text-black font-semibold text-sm hover:bg-white/90 transition-colors"
          >
            Explorer le Projet
          </motion.button>
        </div>
      </motion.div>
    </div>
  );
}
