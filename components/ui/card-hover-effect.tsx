/* Inspired by Aceternity UI - Hover Effect Cards */
"use client";

import { AnimatePresence, motion } from "framer-motion";
import Link from "next/link";
import { useState } from "react";
import { cn } from "@/lib/utils";

export type HoverCardItem = {
  index?: number;
  title: string;
  description: string;
  href?: string;
};

export function HoverEffect({
  items,
  className
}: {
  items: HoverCardItem[];
  className?: string;
}) {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  return (
    <div className={cn("grid grid-cols-1 gap-4 md:grid-cols-2", className)}>
      {items.map((item, idx) => {
        const Wrapper: any = item.href ? Link : "div";
        const wrapperProps = item.href
          ? { href: item.href, target: "_blank", rel: "noreferrer" }
          : {};

        return (
          <Wrapper
            key={`${item.title}-${idx}`}
            {...wrapperProps}
            className="group relative block h-full w-full"
            onMouseEnter={() => setHoveredIndex(idx)}
            onMouseLeave={() => setHoveredIndex(null)}
          >
            <AnimatePresence>
              {hoveredIndex === idx ? (
                <motion.span
                  className="absolute inset-0 -z-10 rounded-2xl bg-black/[0.04] dark:bg-white/[0.07]"
                  layoutId="hoverBackground"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.18 }}
                />
              ) : null}
            </AnimatePresence>
            <div className="relative flex h-full flex-col rounded-2xl border border-black/10 bg-black/[0.03] p-4 shadow-[0_10px_35px_rgba(0,0,0,0.18)] backdrop-blur dark:border-white/[0.10] dark:bg-white/[0.04] dark:shadow-[0_10px_35px_rgba(0,0,0,0.35)]">
              <div className="flex items-start justify-between gap-3">
                <h3 className="min-w-0 text-sm font-semibold leading-6 text-black/90 dark:text-white/90">
                  <span className="flex items-start gap-2">
                    {typeof item.index === "number" ? (
                      <span className="inline-flex h-6 w-6 items-center justify-center rounded-full border border-black/10 bg-black/[0.06] text-[11px] font-semibold text-black/70 dark:border-white/[0.12] dark:bg-black/20 dark:text-white/70">
                        {item.index}
                      </span>
                    ) : null}
                    <span className="line-clamp-2 min-w-0 leading-6">{item.title}</span>
                  </span>
                </h3>
              </div>

              <p className="mt-2 line-clamp-6 whitespace-pre-line text-sm leading-6 text-black/70 dark:text-white/70">
                {item.description}
              </p>

              {item.href ? (
                <div className="mt-auto flex justify-end pt-3">
                  <div className="text-xs font-medium text-cyan-700 dark:text-cyan-200/90">查看原推 →</div>
                </div>
              ) : null}
            </div>
          </Wrapper>
        );
      })}
    </div>
  );
}


