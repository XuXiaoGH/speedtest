import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function normalizeSymbol(exchange: string, raw: string): string | null {
  const upper = raw.toUpperCase();
  if (exchange === "okx") {
    // e.g. BTC-USDT-SWAP
    const parts = upper.split("-");
    if (parts.length >= 2 && parts[1] === "USDT") {
      return `${parts[0]}/USDT`;
    }
    return null;
  }
  if (exchange === "bybit") {
    // e.g. BTCUSDT
    if (upper.endsWith("USDT")) {
      const base = upper.replace("USDT", "");
      return base ? `${base}/USDT` : null;
    }
    return null;
  }
  if (exchange === "bitget") {
    // e.g. BTCUSDT or BTCUSDT_UMCBL
    const clean = upper.split("_")[0];
    if (clean.endsWith("USDT")) {
      const base = clean.replace("USDT", "");
      return base ? `${base}/USDT` : null;
    }
    return null;
  }
  if (exchange === "gate") {
    // e.g. BTC_USDT
    const parts = upper.split("_");
    if (parts.length === 2 && parts[1] === "USDT") {
      return `${parts[0]}/USDT`;
    }
    return null;
  }
  return null;
}

export function formatRate(rate: number | undefined | null): string {
  if (rate === null || rate === undefined || Number.isNaN(rate)) {
    return "-";
  }
  const raw = (rate * 100).toFixed(4);
  const trimmed = raw.replace(/\.?0+$/, "");
  return `${rate > 0 ? "+" : ""}${trimmed}%`;
}

export function formatTime(ts?: number): string {
  if (!ts) return "-";
  const date = new Date(ts);
  if (Number.isNaN(date.getTime())) return "-";
  return `${date.toLocaleString("zh-CN", {
    hour12: false,
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit"
  })}`;
}

export function formatCountdown(ts?: number): string {
  if (!ts) return "-";
  const diffMs = ts - Date.now();
  if (!Number.isFinite(diffMs)) return "-";
  const totalMinutes = Math.max(0, Math.floor(diffMs / 60000));
  const hours = Math.floor(totalMinutes / 60);
  const minutes = totalMinutes % 60;
  return `${hours}h ${minutes}m`;
}




