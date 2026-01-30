import "./globals.css";
import type { Metadata } from "next";
import { BackgroundBeams } from "@/components/ui/background-beams";

export const metadata: Metadata = {
  title: "Speedtest",
  description: "Cloudflare speed test + site RTT samples",
  icons: {
    icon: [
      {
        url: "https://speed.cloudflare.com/favicon.ico",
        type: "image/x-icon"
      }
    ]
  }
};

const themeScript = `
(() => {
  try {
    const stored = localStorage.getItem("theme");
    const theme = stored === "light" || stored === "dark" ? stored : "dark";
    if (theme === "dark") document.documentElement.classList.add("dark");
    else document.documentElement.classList.remove("dark");
  } catch {}
})();
`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="zh-CN" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body>
        <main className="relative min-h-screen">
          <BackgroundBeams />
          <div className="relative mx-auto w-full max-w-6xl px-4 pb-20 pt-6 md:px-6 md:pt-8">
            <div className="mt-6">{children}</div>
          </div>
        </main>
      </body>
    </html>
  );
}


