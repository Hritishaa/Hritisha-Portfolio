"use client";

import { AnimatePresence, motion, useMotionValue, useSpring } from "framer-motion";
import Image from "next/image";
import { useRef, useState } from "react";
import { EASE } from "./motion";

type Job = {
  company: string;
  title: string;
  start: string;
  end: string;
  description: string;
  href: string;
  logoUrl: string;
  location: string;
  highlights: readonly string[];
};

/**
 * Accordion of roles. Click (or tap) a row to open its details. On desktop a
 * logo card trails the pointer while hovering the list.
 */
export function Experience({ items }: { items: readonly Job[] }) {
  const [open, setOpen] = useState<number | null>(0);
  const [hover, setHover] = useState<number | null>(null);
  const listRef = useRef<HTMLDivElement>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 180, damping: 22 });
  const sy = useSpring(y, { stiffness: 180, damping: 22 });

  return (
    <div
      ref={listRef}
      className="relative border-t border-ink/15"
      onMouseMove={(e) => {
        const r = listRef.current!.getBoundingClientRect();
        x.set(e.clientX - r.left);
        y.set(e.clientY - r.top);
      }}
      onMouseLeave={() => setHover(null)}
    >
      {/* Floating logo preview (desktop) */}
      <motion.div
        aria-hidden
        className="pointer-events-none absolute left-0 top-0 z-20 hidden lg:block"
        style={{ x: sx, y: sy }}
      >
        <AnimatePresence>
          {hover !== null && hover !== open && (
            <motion.div
              key="preview"
              initial={{ opacity: 0, scale: 0.6, rotate: -8 }}
              animate={{ opacity: 1, scale: 1, rotate: -4 }}
              exit={{ opacity: 0, scale: 0.6, rotate: 4 }}
              transition={{ duration: 0.35, ease: EASE }}
              className="ml-6 -mt-20 w-44 rounded-xl overflow-hidden border border-ink/10 bg-paper shadow-2xl"
            >
              <div className="relative h-24 bg-white">
                <Image src={items[hover].logoUrl} alt="" fill sizes="176px" className="object-contain p-4" />
              </div>
              <div className="px-3 py-2 font-mono text-[9px] uppercase tracking-widest text-ink/60">{items[hover].location}</div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>

      {items.map((w, i) => {
        const isOpen = open === i;
        const points = w.description.split(/(?<=\.)\s+/).filter(Boolean);
        return (
          <div key={`${w.company}-${w.start}`} className="border-b border-ink/15" onMouseEnter={() => setHover(i)}>
            <button
              type="button"
              aria-expanded={isOpen}
              onClick={() => setOpen(isOpen ? null : i)}
              className="group w-full text-left grid grid-cols-[1fr_auto] md:grid-cols-[70px_200px_1fr_auto] gap-x-6 gap-y-1 items-center py-6 md:py-8 px-1 md:px-3"
            >
              <span className="hidden md:block font-mono text-xs text-ink/35">0{i + 1}</span>
              <span className={`order-first md:order-none col-span-2 md:col-span-1 font-bebas text-lg tracking-wide ${i < 2 ? "text-brand" : "text-ink/45"}`}>
                {w.start} – {w.end}
              </span>
              <span className="min-w-0">
                <span className="block font-bebas text-4xl md:text-6xl leading-[0.95] transition-transform duration-500 ease-out group-hover:translate-x-2">
                  {w.company}
                </span>
                <span className="block text-ink/55 text-xs md:text-sm mt-1">{w.title}</span>
              </span>
              <span
                className={`size-10 md:size-12 rounded-full border flex items-center justify-center text-xl transition-all duration-500 ${
                  isOpen ? "bg-brand border-brand text-white rotate-45" : "border-ink/20 text-ink/60 group-hover:border-brand group-hover:text-brand"
                }`}
              >
                +
              </span>
            </button>

            <AnimatePresence initial={false}>
              {isOpen && (
                <motion.div
                  key="body"
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.6, ease: EASE }}
                  className="overflow-hidden"
                >
                  <div className="grid md:grid-cols-[70px_200px_1fr] gap-x-6 pb-10 px-1 md:px-3">
                    <div className="hidden md:block" />
                    <div className="mb-6 md:mb-0 space-y-3">
                      <p className="font-mono text-[10px] uppercase tracking-widest text-ink/45">{w.location}</p>
                      <a
                        href={w.href}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-2 text-[10px] uppercase tracking-widest underline-sweep pb-1"
                      >
                        Visit site <span>↗</span>
                      </a>
                    </div>
                    <div>
                      <div className="flex flex-wrap gap-2 mb-6">
                        {w.highlights.map((h, k) => (
                          <motion.span
                            key={h}
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.15 + k * 0.06, duration: 0.5, ease: EASE }}
                            className={`text-[10px] uppercase tracking-wider px-3 py-1.5 rounded-full border ${
                              k === 0 ? "bg-brand text-white border-brand" : "border-ink/20 text-ink/70"
                            }`}
                          >
                            {h}
                          </motion.span>
                        ))}
                      </div>
                      <ul className="space-y-3 max-w-3xl">
                        {points.map((p, k) => (
                          <motion.li
                            key={k}
                            initial={{ opacity: 0, x: -12 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: 0.2 + k * 0.07, duration: 0.5, ease: EASE }}
                            className="flex gap-3 text-sm leading-relaxed text-ink/70"
                          >
                            <span className="text-brand mt-[3px] text-[10px]">✦</span>
                            <span>{p}</span>
                          </motion.li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        );
      })}
    </div>
  );
}
