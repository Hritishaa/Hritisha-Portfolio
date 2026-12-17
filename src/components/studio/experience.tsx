"use client";

import { cn } from "@/lib/utils";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, MapPin } from "lucide-react";
import Image from "next/image";
import { useState } from "react";
import { BlurIn, EASE } from "./primitives";

type Role = {
  company: string;
  title: string;
  start: string;
  end: string;
  location: string;
  description: string;
  href: string;
  logoUrl: string;
  highlights: readonly string[];
  points?: readonly { label: string; text: string }[];
};

const keyOf = (r: Role) => `${r.company}-${r.start}`;

function short(d: string) {
  return d.replace(/^(January|February|March|April|May|June|July|August|September|October|November|December)/, (m) => m.slice(0, 3));
}

/** Company story tabs: pick a role on the left, read its story on the right. */
export function ExperienceStory({ engineering, other }: { engineering: readonly Role[]; other: readonly Role[] }) {
  const all = [...engineering, ...other];
  const [active, setActive] = useState(0);
  const role = all[active];
  const [lead, ...rest] = role.title.split(" – ");
  const points: readonly { label?: string; text: string }[] =
    role.points ?? role.description.split(/(?<=\.)\s+/).filter(Boolean).map((text) => ({ text }));
  const shortTitle = (r: Role) => r.title.split(" – ")[0];

  const Tab = ({ r, i }: { r: Role; i: number }) => (
    <button
      type="button"
      role="tab"
      aria-selected={i === active}
      onClick={() => setActive(i)}
      className={cn(
        "group relative flex w-[230px] shrink-0 items-center gap-3 rounded-2xl px-3 py-3 text-left transition-colors lg:w-full",
        i === active ? "text-s-fg" : "text-s-mute hover:text-s-fg"
      )}
    >
      {i === active && (
        <motion.span layoutId="exp-tab" className="absolute inset-0 rounded-2xl border s-hairline bg-s-panel" transition={{ duration: 0.45, ease: EASE }} />
      )}
      <span className="relative size-10 shrink-0 overflow-hidden rounded-xl border s-hairline bg-white">
        <Image src={r.logoUrl} alt="" fill sizes="40px" className="object-contain p-1" />
      </span>
      <span className="relative min-w-0">
        <span className="block truncate text-[14px] font-semibold">{r.company}</span>
        <span className="block truncate text-[12px] text-s-fg/70">{shortTitle(r)}</span>
        <span className="block truncate font-mono text-[11px] text-s-mute">
          {short(r.start)} — {short(r.end)}
        </span>
      </span>
    </button>
  );

  return (
    <BlurIn>
      <div className="bezel">
        <div className="bezel-inner grid grid-cols-1 overflow-hidden lg:grid-cols-[290px_1fr]">
          <div className="min-w-0 border-b s-hairline bg-s-shell/50 p-2 lg:border-b-0 lg:border-r" role="tablist" aria-label="Roles" aria-orientation="vertical">
            <div className="no-scrollbar flex gap-1 overflow-x-auto lg:block lg:space-y-1 lg:overflow-visible">
              <p className="hidden px-3 pb-1 pt-2 text-[11px] font-medium uppercase tracking-wider text-s-mute/70 lg:block">Engineering</p>
              {engineering.map((r, i) => (
                <Tab key={keyOf(r)} r={r} i={i} />
              ))}
              <p className="hidden px-3 pb-1 pt-4 text-[11px] font-medium uppercase tracking-wider text-s-mute/70 lg:block">Leadership &amp; campus</p>
              {other.map((r, i) => (
                <Tab key={keyOf(r)} r={r} i={engineering.length + i} />
              ))}
            </div>
          </div>

          <div className="relative min-h-[420px] min-w-0 p-6 md:p-9" role="tabpanel">
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={keyOf(role)}
                initial={{ opacity: 0, y: 12, filter: "blur(8px)" }}
                animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                exit={{ opacity: 0, y: -8, filter: "blur(6px)" }}
                transition={{ duration: 0.4, ease: EASE }}
              >
                <div className="flex flex-wrap items-center gap-x-4 gap-y-1 font-mono text-[11px] text-s-mute">
                  <span>
                    {role.start} — {role.end}
                  </span>
                  <span className="inline-flex items-center gap-1">
                    <MapPin className="size-3" /> {role.location}
                  </span>
                </div>
                <h3 className="font-display mt-3 text-[1.9rem] font-bold leading-[1.1] tracking-[-0.03em] text-s-fg md:text-[2.3rem]">{lead}</h3>
                <p className="mt-1 text-[15px] text-s-fg/75">
                  {role.company}
                  {rest.length > 0 && <span className="text-s-mute"> · {rest.join(" – ")}</span>}
                </p>

                <div className="mt-5 flex flex-wrap gap-1.5">
                  {role.highlights.map((h) => (
                    <span key={h} className="rounded-md bg-[#cd1c18]/10 px-2 py-1 text-[12px] font-medium text-[#e8452f]">
                      {h}
                    </span>
                  ))}
                </div>

                <ul className="mt-6 space-y-3">
                  {points.map((pt, k) => (
                    <motion.li
                      key={pt.text}
                      initial={{ opacity: 0, x: -6 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.08 + k * 0.05, duration: 0.35 }}
                      className="flex gap-3 text-[15px] leading-relaxed text-s-mute"
                    >
                      <span className="mt-2.5 size-1.5 shrink-0 rounded-full bg-[#e8452f]" />
                      <span>
                        {pt.label && <span className="block font-semibold text-s-fg">{pt.label}</span>}
                        {pt.text}
                      </span>
                    </motion.li>
                  ))}
                </ul>

                <a
                  href={role.href}
                  target="_blank"
                  rel="noreferrer"
                  className="mt-7 inline-flex items-center gap-1.5 text-[14px] font-medium text-s-fg hover:text-[#e8452f] transition-colors"
                >
                  Visit {role.company} <ArrowUpRight className="size-4" />
                </a>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </BlurIn>
  );
}
