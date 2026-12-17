"use client";

import { Icons } from "@/components/icons";
import { cn } from "@/lib/utils";
import { motion, useInView, useReducedMotion } from "framer-motion";
import { GraduationCap, Mail, MapPin } from "lucide-react";
import Image from "next/image";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { Globe, type Hub } from "./globe";
import type { Social } from "./nav";
import { EASE } from "./primitives";
import { SplitFlap } from "./splitflap";

const ORIGIN: Hub = { name: "Mumbai", lon: 72.88, lat: 19.07 };
const HUBS: Hub[] = [
  { name: "London", lon: -0.12, lat: 51.5 },
  { name: "Budapest", lon: 19.04, lat: 47.5 },
  { name: "Hong Kong", lon: 114.17, lat: 22.32 },
  { name: "Tokyo", lon: 139.69, lat: 35.68 },
];

const FLAPS: [string, string][] = [
  ["BUILDING", "ORDER PULSE"],
  ["SPANS", "8 TRADE HUBS"],
  ["FOCUS", "BACKEND + ML"],
  ["BASED IN", "MUMBAI · IN"],
];

function Tile({ children, className, delay = 0, inner }: { children: ReactNode; className?: string; delay?: number; inner?: string }) {
  const reduce = useReducedMotion();
  return (
    <motion.div
      className={cn("bezel", className)}
      initial={reduce ? false : { opacity: 0, y: 18, scale: 0.98, filter: "blur(8px)" }}
      animate={{ opacity: 1, y: 0, scale: 1, filter: "blur(0px)" }}
      transition={{ duration: 0.8, delay, ease: EASE }}
    >
      <div className={cn("bezel-inner h-full", inner)}>{children}</div>
    </motion.div>
  );
}

function Label({ children }: { children: ReactNode }) {
  return <p className="font-mono text-[10.5px] uppercase tracking-[0.14em] text-s-mute">{children}</p>;
}

function useIST() {
  const [t, setT] = useState({ hm: "--:--", day: "" });
  useEffect(() => {
    const f = () => {
      const d = new Date();
      setT({
        hm: new Intl.DateTimeFormat("en-GB", { hour: "2-digit", minute: "2-digit", timeZone: "Asia/Kolkata" }).format(d),
        day: new Intl.DateTimeFormat("en-GB", { weekday: "long", timeZone: "Asia/Kolkata" }).format(d),
      });
    };
    f();
    const id = setInterval(f, 10_000);
    return () => clearInterval(id);
  }, []);
  return t;
}

/** Percentile ring: how much of the field sits below this rating. */
function Ring({ percent }: { percent: number }) {
  const ref = useRef<SVGSVGElement>(null);
  const inView = useInView(ref, { once: true });
  const r = 34;
  const c = 2 * Math.PI * r;
  return (
    <svg ref={ref} viewBox="0 0 84 84" className="size-[84px] -rotate-90" aria-hidden>
      <circle cx="42" cy="42" r={r} fill="none" stroke="rgb(var(--s-line) / 0.08)" strokeWidth="9" />
      <motion.circle
        cx="42"
        cy="42"
        r={r}
        fill="none"
        stroke="url(#ringGrad)"
        strokeWidth="9"
        strokeLinecap="round"
        strokeDasharray={c}
        initial={{ strokeDashoffset: c }}
        animate={{ strokeDashoffset: inView ? c * (1 - percent / 100) : c }}
        transition={{ duration: 1.6, delay: 0.3, ease: EASE }}
      />
      <defs>
        <linearGradient id="ringGrad" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#ff8a73" />
          <stop offset="100%" stopColor="#cd1c18" />
        </linearGradient>
      </defs>
    </svg>
  );
}

export function ProfileBento({
  name,
  avatar,
  bio,
  location,
  email,
  socials,
  current,
  education,
  leetcode,
}: {
  name: string;
  avatar: string;
  bio: string;
  location: string;
  email: string;
  socials: Social[];
  current: { company: string; title: string; team: string; start: string };
  education: { school: string; degree: string; start: string; end: string; cgpa: string };
  leetcode: { solved: string; peak: number; contest: string };
}) {
  const time = useIST();
  const brand = (n: string) =>
    n === "GitHub" ? <Icons.github className="size-4" /> : n === "LinkedIn" ? <Icons.linkedin className="size-4" /> : <Icons.leetcode className="size-4" />;

  return (
    <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4 lg:auto-rows-[minmax(190px,auto)]">
      {/* Identity */}
      <Tile className="sm:col-span-2 lg:row-span-2" inner="relative overflow-hidden p-6 md:p-8 flex flex-col">
        <div className="pointer-events-none absolute -right-24 -top-24 size-72 rounded-full bg-[radial-gradient(closest-side,rgba(205,28,24,0.22),transparent)]" />
        <div className="relative flex items-center gap-2 text-[12px] text-s-mute">
          <span className="relative flex size-2">
            <span className="absolute inset-0 animate-ping rounded-full bg-emerald-500/60" />
            <span className="relative size-2 rounded-full bg-emerald-500" />
          </span>
          Associate Engineer at Morgan Stanley
        </div>
        <h1 className="font-display relative mt-auto pt-10 text-[2.9rem] font-bold leading-[0.95] tracking-[-0.04em] sm:text-[3.6rem]">
          <span className="metal-text">{name.split(" ")[0]}</span>
          <br />
          <span className="metal-text">{name.split(" ").slice(1).join(" ")}</span>
        </h1>
        <p className="relative mt-3 text-[15px] font-semibold text-s-fg">
          Software Engineer <span className="text-s-mute font-medium">· Backend &amp; Machine Learning</span>
        </p>
        <p className="relative mt-4 max-w-md text-[15px] leading-relaxed text-s-mute">{bio}</p>
        <div className="relative mt-6 flex flex-wrap items-center gap-2">
          <a href={`mailto:${email}`} className="btn-gloss inline-flex h-10 items-center gap-2 rounded-[12px] px-4 text-[14px] font-medium">
            <Mail className="size-4" strokeWidth={2} /> Email
          </a>
          {socials.map((s) => (
            <a
              key={s.name}
              href={s.url}
              target="_blank"
              rel="noreferrer"
              aria-label={s.name}
              className="btn-ghost inline-flex size-10 items-center justify-center rounded-[12px] text-s-fg"
            >
              {brand(s.name)}
            </a>
          ))}
        </div>
      </Tile>

      {/* Portrait */}
      <Tile className="lg:row-span-2" delay={0.06} inner="relative overflow-hidden min-h-[340px]">
        <Image src={avatar} alt={name} fill priority sizes="(min-width: 1024px) 280px, (min-width: 640px) 50vw, 100vw" className="object-cover" />
        <div className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-black/70 to-transparent" />
        <span className="absolute bottom-3 left-3 inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-black/40 px-2.5 py-1 text-[11px] text-white backdrop-blur-md">
          <MapPin className="size-3" /> {location}
        </span>
      </Tile>

      {/* Split-flap status */}
      <Tile delay={0.12} inner="p-4 flex flex-col justify-between gap-4 bg-[#0e0e10] border-white/[0.07]">
        <p className="font-mono text-[10.5px] uppercase tracking-[0.14em] text-white/45">Now showing</p>
        <div className="text-[13px] lg:text-[12px]">
          <SplitFlap messages={FLAPS} />
        </div>
      </Tile>

      {/* Local time */}
      <Tile delay={0.18} inner="p-5 flex flex-col justify-between">
        <Label>Local time</Label>
        <div>
          <p className="font-display text-5xl font-bold tracking-[-0.04em] text-s-fg tabular-nums">{time.hm}</p>
          <p className="mt-1 text-[13px] text-s-mute">
            {time.day} · IST (UTC+5:30)
          </p>
        </div>
      </Tile>

      {/* Current role with globe */}
      <Tile className="sm:col-span-2" delay={0.1} inner="relative overflow-hidden grid grid-cols-[1fr_auto] items-center">
        <div className="min-w-0 p-5 md:p-6">
          <Label>Currently</Label>
          <p className="font-display mt-3 text-[1.45rem] font-bold leading-tight tracking-tight text-s-fg">{current.title}</p>
          <p className="mt-1 text-[14px] text-s-fg/80">{current.company}</p>
          <p className="mt-0.5 text-[13px] text-s-mute">{current.team}</p>
          <p className="mt-3 font-mono text-[11px] text-s-mute">Since {current.start} · 8 global trading hubs</p>
        </div>
        <Globe hubs={HUBS} origin={ORIGIN} className="block h-[150px] w-[120px] sm:h-[200px] sm:w-[250px]" />
      </Tile>

      {/* Education */}
      <Tile delay={0.16} inner="p-5 flex flex-col justify-between">
        <div className="flex items-center justify-between">
          <Label>Education</Label>
          <GraduationCap className="size-4 text-s-mute" />
        </div>
        <div>
          <p className="font-display text-lg font-bold leading-tight tracking-tight text-s-fg">{education.school}</p>
          <p className="mt-1 text-[13px] text-s-mute">{education.degree}</p>
          <div className="mt-3 flex items-end justify-between">
            <span className="font-mono text-[11px] text-s-mute">
              {education.start} — {education.end}
            </span>
            <span className="text-right">
              <span className="font-display block text-3xl font-bold leading-none tracking-tight text-s-fg">{education.cgpa}</span>
              <span className="text-[11px] text-s-mute">CGPA / 10</span>
            </span>
          </div>
        </div>
      </Tile>

      {/* LeetCode */}
      <Tile delay={0.22} inner="p-5 flex flex-col justify-between">
        <div className="flex items-center justify-between">
          <Label>LeetCode</Label>
          <Icons.leetcode className="size-4 text-s-mute" />
        </div>
        <div className="flex items-center gap-4">
          <div className="relative">
            <Ring percent={91} />
            <span className="absolute inset-0 flex flex-col items-center justify-center">
              <span className="font-display text-lg font-bold leading-none text-s-fg">9%</span>
              <span className="text-[9px] uppercase tracking-wider text-s-mute">top</span>
            </span>
          </div>
          <div>
            <p className="font-display text-2xl font-bold leading-none tracking-tight text-s-fg">{leetcode.solved}</p>
            <p className="text-[12px] text-s-mute">problems solved</p>
            <p className="mt-2 text-[12px] text-s-mute">
              Peak <span className="text-s-fg">{leetcode.peak}</span> · {leetcode.contest}
            </p>
          </div>
        </div>
      </Tile>
    </div>
  );
}
