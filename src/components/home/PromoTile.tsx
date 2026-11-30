import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";

/**
 * Wide promotional card. Product cut-outs (transparent PNGs) float on the
 * right; photographs fill the card behind a navy gradient so text stays legible.
 */
export default function PromoTile({
  badge,
  title,
  text,
  href,
  cta = "Shop now",
  image,
  photo = false,
  tone = "navy",
}: {
  badge: string;
  title: string;
  text?: string;
  href: string;
  cta?: string;
  image: string;
  photo?: boolean;
  tone?: "navy" | "blue";
}) {
  const bg =
    tone === "blue"
      ? "bg-gradient-to-br from-[#0066ff] via-[#0052d6] to-[#0a2f86]"
      : "bg-gradient-to-br from-[#06122b] via-[#0a1d45] to-[#0e2a63]";

  return (
    <Link
      href={href}
      className={`group relative isolate flex min-h-[250px] overflow-hidden rounded-3xl ${bg} text-white ring-1 ring-white/10 transition-all duration-500 hover:-translate-y-1 hover:shadow-[0_30px_60px_-25px_rgba(0,102,255,0.6)] sm:min-h-[270px]`}
    >
      {/* texture + glow */}
      <div className="pointer-events-none absolute inset-0 -z-10 opacity-[0.12] [background-image:radial-gradient(circle_at_1px_1px,#fff_1px,transparent_0)] [background-size:22px_22px]" />
      <div className="pointer-events-none absolute -right-20 -top-24 -z-10 h-72 w-72 rounded-full bg-[#3d8bff]/35 blur-3xl transition-transform duration-700 group-hover:scale-125" />

      {photo ? (
        <>
          <Image
            src={image}
            alt=""
            fill
            sizes="(min-width: 1024px) 50vw, 100vw"
            className="-z-20 object-cover transition-transform duration-700 group-hover:scale-105"
          />
          <div className="absolute inset-0 -z-10 bg-gradient-to-r from-[#06122b] via-[#06122b]/85 to-[#06122b]/10" />
        </>
      ) : (
        <div className="pointer-events-none absolute -right-6 bottom-0 top-0 -z-10 hidden w-[52%] items-center sm:flex">
          <div className="relative h-[82%] w-full">
            <Image
              src={image}
              alt=""
              fill
              sizes="(min-width: 1024px) 28vw, 50vw"
              className="object-contain drop-shadow-[0_25px_35px_rgba(0,0,0,0.55)] transition-transform duration-700 ease-out group-hover:-translate-y-2 group-hover:rotate-[-2deg] group-hover:scale-105"
            />
          </div>
        </div>
      )}

      <div className="flex max-w-[60%] flex-col justify-center p-7 sm:p-9 max-sm:max-w-full">
        <span className="inline-flex w-fit items-center gap-2 rounded-full bg-white/10 px-3 py-1 text-[10px] font-bold uppercase tracking-[0.16em] ring-1 ring-white/20 backdrop-blur">
          <span className="h-1.5 w-1.5 rounded-full bg-[#ffcc00]" />
          {badge}
        </span>
        <h3 className="mt-4 font-display text-2xl font-bold leading-[1.1] tracking-tight sm:text-[28px]">{title}</h3>
        {text ? <p className="mt-2.5 line-clamp-2 text-sm leading-relaxed text-white/70">{text}</p> : null}
        <span className="mt-6 inline-flex w-fit items-center gap-2 rounded-full bg-white px-5 py-2.5 text-xs font-bold uppercase tracking-wider text-[#0b1220] transition-colors group-hover:bg-[#ffcc00]">
          {cta}
          <ArrowUpRight size={15} className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </span>
      </div>
    </Link>
  );
}
