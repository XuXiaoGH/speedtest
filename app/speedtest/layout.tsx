import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Speed Test"
};

export default function SpeedtestLayout({ children }: { children: React.ReactNode }) {
  return children;
}
