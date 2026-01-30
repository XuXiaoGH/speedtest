import Image from "next/image";

const BANNER_URL =
  "https://cdnv2.ruguoapp.com/FgiksqCPjtY5L6On-wx5eBs9ykl_v3.jpeg";

export function HomeBanner({ className }: { className?: string }) {
  return (
    <section
      className={[
        "relative overflow-hidden rounded-2xl border border-black/10 bg-black/[0.03] shadow-[0_10px_35px_rgba(0,0,0,0.14)] backdrop-blur",
        "dark:border-white/[0.10] dark:bg-white/[0.04] dark:shadow-[0_10px_35px_rgba(0,0,0,0.35)]",
        className ?? ""
      ].join(" ")}
    >
      <div className="relative h-full w-full">
        <Image
          src={BANNER_URL}
          alt="Web3 搞钱日报 banner"
          fill
          priority
          unoptimized
          sizes="(max-width: 768px) 100vw, 520px"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent dark:from-black/35" />
      </div>
    </section>
  );
}


