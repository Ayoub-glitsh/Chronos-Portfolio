"use client";

import { motion } from "framer-motion";

interface NavigationDotsProps {
  total: number;
  active: number;
  scrollToIndex: (index: number) => void;
}

export default function NavigationDots({ total, active, scrollToIndex }: NavigationDotsProps) {
  return (
    <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 flex items-center gap-4 px-6 py-3 rounded-full glass">
      {Array.from({ length: total }).map((_, i) => (
        <button
          key={i}
          onClick={() => scrollToIndex(i)}
          className="relative p-2 outline-none"
          aria-label={`Aller au projet ${i + 1}`}
        >
          <div className="relative w-2 h-2">
            <motion.div
              animate={{
                scale: active === i ? 1.5 : 1,
                backgroundColor: active === i ? "rgb(255, 255, 255)" : "rgba(255, 255, 255, 0.3)",
              }}
              className="absolute inset-0 rounded-full transition-colors duration-300"
            />
            {active === i && (
              <motion.div
                layoutId="activeDot"
                className="absolute -inset-2 rounded-full border border-white/40"
                transition={{ type: "spring", stiffness: 300, damping: 30 }}
              />
            )}
          </div>
        </button>
      ))}
    </div>
  );
}
