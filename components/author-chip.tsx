"use client";

import Link from "next/link";
import Image from "next/image";
import { cn } from "@/lib/utils";

export function AuthorChip({ className }: { className?: string }) {
  return (
    <Link
      href="https://x.com/0xguanhai"
      target="_blank"
      rel="noreferrer"
      className={cn(
        "group inline-flex items-center gap-2 rounded-full border border-black/10 bg-black/[0.03] px-3 py-2 text-xs text-black/70 backdrop-blur hover:bg-black/[0.06] dark:border-white/[0.12] dark:bg-white/[0.04] dark:text-white/80 dark:hover:bg-white/[0.07]",
        className
      )}
      aria-label="Author: @0xguanhai"
    >
      <span className="relative h-7 w-7 overflow-hidden rounded-full border border-black/10 dark:border-white/[0.12]">
        <Image
          src="https://pbs.twimg.com/profile_images/1996168651796582400/U7k6nkZX_400x400.jpg"
          alt="观海bit 头像"
          fill
          unoptimized
          sizes="28px"
          className="object-cover"
        />
      </span>
      <span className="flex flex-col leading-tight">
        <span className="font-medium text-black/80 dark:text-white/90">作者：观海bit</span>
        <span className="text-[11px] text-black/60 dark:text-white/60">@0xguanhai</span>
      </span>
      <span className="ml-1 text-cyan-700 opacity-0 transition-opacity group-hover:opacity-100 dark:text-cyan-200/90">
        →
      </span>
    </Link>
  );
}


