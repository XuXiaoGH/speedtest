/* Inspired by Aceternity UI patterns */
"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

export function BackgroundBeams({ className }: { className?: string }) {
  return (
    <div className={cn("pointer-events-none absolute inset-0 overflow-hidden", className)}>
      <motion.div
        className="absolute -top-40 left-1/2 h-[520px] w-[520px] -translate-x-1/2 rounded-full bg-cyan-500/10 blur-3xl dark:bg-cyan-400/10"
        animate={{ y: [0, 18, 0], opacity: [0.35, 0.55, 0.35] }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className="absolute top-28 left-14 h-[420px] w-[420px] rounded-full bg-fuchsia-500/10 blur-3xl dark:bg-fuchsia-400/10"
        animate={{ y: [0, -14, 0], opacity: [0.25, 0.5, 0.25] }}
        transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className="absolute top-40 right-10 h-[520px] w-[520px] rounded-full bg-indigo-500/10 blur-3xl dark:bg-indigo-400/10"
        animate={{ y: [0, 16, 0], opacity: [0.2, 0.45, 0.2] }}
        transition={{ duration: 11, repeat: Infinity, ease: "easeInOut" }}
      />
      <div className="absolute inset-0 bg-gradient-to-b from-white via-white/70 to-white dark:from-[#0b1220] dark:via-[#0b1220]/85 dark:to-[#0b1220]" />
    </div>
  );
}


