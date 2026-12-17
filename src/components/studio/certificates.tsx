"use client";

import { cn } from "@/lib/utils";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, X } from "lucide-react";
import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import { BlurIn } from "./primitives";

export type Cert = { title: string; description: string; image: string; dates: string; link?: string };

function CertFace({ c, className }: { c: Cert; className?: string }) {
  return (
    <div className={cn("overflow-hidden rounded-[16px] border border-black/10 bg-white text-[#0a0a0b] shadow-[0_18px_40px_-16px_rgba(0,0,0,0.55)]", className)}>
      <div className="relative h-[58%] border-b border-black/5 bg-[#fafafa]">
        <Image src={c.image} alt="" fill sizes="220px" className="object-contain p-4" />
      </div>
      <div className="p-3">
        <p className="truncate text-[13px] font-semibold">{c.title}</p>
        <p className="mt-0.5 font-mono text-[10px] text-black/45">{c.dates}</p>
      </div>
    </div>
  );
}

function Lightbox({ c, onClose }: { c: Cert; onClose: () => void }) {
  const ref = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    ref.current?.focus();
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [onClose]);
  return (
    <motion.div className="fixed inset-0 z-[85] flex items-center justify-center p-4" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
      <button type="button" aria-label="Close" onClick={onClose} className="absolute inset-0 bg-black/70 backdrop-blur-md" />
      <motion.div
        role="dialog"
        aria-modal="true"
        aria-label={c.title}
        initial={{ scale: 0.9, y: 20, opacity: 0, rotate: -2 }}
        animate={{ scale: 1, y: 0, opacity: 1, rotate: 0 }}
        exit={{ scale: 0.95, opacity: 0 }}
        transition={{ type: "spring", stiffness: 260, damping: 26 }}
        className="bezel relative w-full max-w-lg"
      >
        <div className="bezel-inner overflow-hidden">
          <div className="relative aspect-[4/3] bg-white">
            <Image src={c.image} alt={c.title} fill sizes="512px" className="object-contain p-8" />
            <button
              ref={ref}
              type="button"
              onClick={onClose}
              aria-label="Close"
              className="absolute right-3 top-3 inline-flex size-8 items-center justify-center rounded-full bg-black/80 text-white"
            >
              <X className="size-4" />
            </button>
          </div>
          <div className="p-6">
            <p className="font-mono text-[11px] text-s-mute">{c.dates}</p>
            <h3 className="font-display mt-1 text-2xl font-bold tracking-tight text-s-fg">{c.title}</h3>
            <p className="mt-2 text-[15px] leading-relaxed text-s-mute">{c.description}</p>
            {c.link && (
              <a href={c.link} target="_blank" rel="noreferrer" className="mt-4 inline-flex items-center gap-1.5 text-[14px] font-medium text-s-fg hover:text-[#e8452f]">
                View credential <ArrowUpRight className="size-4" />
              </a>
            )}
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}

/** Certificates held in a loose stack that fans out on hover. */
export function CertificateFan({ certs, achievements }: { certs: Cert[]; achievements: { title: string; description: string }[] }) {
  const reduce = useReducedMotion();
  const [spread, setSpread] = useState(false);
  const [hover, setHover] = useState<number | null>(null);
  const [open, setOpen] = useState<number | null>(null);
  const close = useCallback(() => setOpen(null), []);
  const n = certs.length;
  const mid = (n - 1) / 2;

  return (
    <div className="space-y-4">
      <div className="grid gap-4 md:grid-cols-2">
        {achievements.map((a, i) => (
          <BlurIn key={a.title} delay={i * 0.08}>
            <div className="bezel h-full">
              <div className="bezel-inner h-full p-6">
                <p className="font-mono text-[11px] uppercase tracking-wider text-[#e8452f]">{i === 0 ? "Competitive programming" : "Hackathons"}</p>
                <h3 className="font-display mt-2 text-xl font-bold tracking-tight text-s-fg">{a.title}</h3>
                <p className="mt-2 text-[14px] leading-relaxed text-s-mute">{a.description}</p>
              </div>
            </div>
          </BlurIn>
        ))}
      </div>

      <BlurIn>
        <div className="bezel">
          <div className="bezel-inner relative overflow-hidden">
            <div className="pointer-events-none absolute inset-0 s-dots [mask-image:radial-gradient(60%_70%_at_50%_50%,black,transparent)]" />
            <div className="flex items-center justify-between px-6 pt-5">
              <p className="text-[13px] text-s-mute">
                {n} certificates · <span className="hidden md:inline">hover to fan, </span>click to open
              </p>
            </div>

            {/* Desktop fan */}
            <div
              className="relative hidden h-[400px] md:block"
              onMouseEnter={() => setSpread(true)}
              onMouseLeave={() => {
                setSpread(false);
                setHover(null);
              }}
            >
              {certs.map((c, i) => {
                const off = i - mid;
                const fanned = spread || !!reduce;
                const x = fanned ? off * 112 : off * 22;
                const rot = fanned ? off * 3.2 : off * 2.4;
                const y = fanned ? Math.abs(off) * 9 : Math.abs(off) * 2;
                const lifted = hover === i;
                return (
                  <motion.button
                    key={c.title}
                    type="button"
                    onClick={() => setOpen(i)}
                    onMouseEnter={() => setHover(i)}
                    onFocus={() => {
                      setSpread(true);
                      setHover(i);
                    }}
                    aria-label={`Open certificate: ${c.title}`}
                    className="absolute left-1/2 top-12 h-[260px] w-[200px] -ml-[100px] outline-none"
                    style={{ zIndex: lifted ? 50 : i }}
                    animate={{ x, y: lifted ? y - 26 : y, rotate: lifted ? 0 : rot, scale: lifted ? 1.06 : 1 }}
                    transition={{ type: "spring", stiffness: 260, damping: 24, delay: spread && !lifted ? Math.abs(off) * 0.02 : 0 }}
                  >
                    <CertFace c={c} className="h-full" />
                  </motion.button>
                );
              })}
            </div>

            {/* Mobile row */}
            <div className="no-scrollbar flex snap-x snap-mandatory gap-3 overflow-x-auto px-6 pb-6 pt-4 md:hidden">
              {certs.map((c, i) => (
                <button key={c.title} type="button" onClick={() => setOpen(i)} className="h-[230px] w-[180px] shrink-0 snap-start text-left">
                  <CertFace c={c} className="h-full" />
                </button>
              ))}
            </div>
          </div>
        </div>
      </BlurIn>

      <AnimatePresence>{open !== null && <Lightbox key={open} c={certs[open]} onClose={close} />}</AnimatePresence>
    </div>
  );
}
