"use client";

import { cn } from "@/lib/utils";
import { motion, useReducedMotion } from "framer-motion";
import type { ReactNode } from "react";

export const EASE = [0.22, 1, 0.36, 1] as const;

/** Fade, lift and un-blur into place the first time it scrolls into view. */
export function BlurIn({
  children,
  delay = 0,
  y = 14,
  className,
  as = "div",
}: {
  children: ReactNode;
  delay?: number;
  y?: number;
  className?: string;
  as?: "div" | "li" | "span";
}) {
  const reduce = useReducedMotion();
  const Comp = motion[as];
  return (
    <Comp
      className={className}
      initial={reduce ? false : { opacity: 0, y, filter: "blur(8px)" }}
      whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.8, delay, ease: EASE }}
    >
      {children}
    </Comp>
  );
}

/** Two-tone section heading: a metallic lead and a red accent phrase, word by word. */
export function Heading({
  lead,
  accent,
  as: Tag = "h2",
  className,
  delay = 0,
}: {
  lead: string;
  accent?: string;
  as?: "h1" | "h2";
  className?: string;
  delay?: number;
}) {
  const reduce = useReducedMotion();
  const words = [
    ...lead.split(" ").map((w) => ({ w, red: false })),
    ...(accent ? accent.split(" ").map((w) => ({ w, red: true })) : []),
  ];
  return (
    <Tag className={cn("font-display font-bold tracking-[-0.035em] leading-[1.02]", className)}>
      {words.map(({ w, red }, i) => (
        <motion.span
          key={i}
          className={cn("inline-block pb-[0.08em]", red ? "red-text" : "metal-text")}
          initial={reduce ? false : { opacity: 0, y: "0.35em", filter: "blur(10px)" }}
          whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          viewport={{ once: true }}
          transition={{ duration: 0.9, delay: delay + i * 0.05, ease: EASE }}
        >
          {w}
          {i < words.length - 1 && " "}
        </motion.span>
      ))}
    </Tag>
  );
}

export function SectionHead({
  lead,
  accent,
  intro,
  aside,
}: {
  lead: string;
  accent: string;
  intro: string;
  aside?: ReactNode;
}) {
  return (
    <div className="mb-10 md:mb-14 flex flex-col md:flex-row md:items-end md:justify-between gap-6">
      <div className="max-w-2xl">
        <Heading lead={lead} accent={accent} className="text-[2.1rem] md:text-5xl" />
        <BlurIn delay={0.15}>
          <p className="mt-4 text-base md:text-[17px] leading-relaxed text-s-mute">{intro}</p>
        </BlurIn>
      </div>
      {aside && <BlurIn delay={0.2}>{aside}</BlurIn>}
    </div>
  );
}

export function Section({ id, children, className }: { id?: string; children: ReactNode; className?: string }) {
  return (
    <section id={id} className={cn("relative scroll-mt-24 py-20 md:py-28", className)}>
      <div className="mx-auto max-w-6xl px-5 md:px-8">{children}</div>
    </section>
  );
}

/** Double-bezel card: a shell with a hairline holding a raised panel. */
export function Bezel({
  children,
  className,
  innerClassName,
}: {
  children: ReactNode;
  className?: string;
  innerClassName?: string;
}) {
  return (
    <div className={cn("bezel", className)}>
      <div className={cn("bezel-inner h-full", innerClassName)}>{children}</div>
    </div>
  );
}

export function GlossButton({
  href,
  children,
  className,
  external,
}: {
  href: string;
  children: ReactNode;
  className?: string;
  external?: boolean;
}) {
  return (
    <a
      href={href}
      {...(external ? { target: "_blank", rel: "noreferrer" } : {})}
      className={cn("btn-gloss inline-flex items-center gap-2 rounded-[14px] px-5 h-11 text-[15px] font-medium", className)}
    >
      {children}
    </a>
  );
}

export function GhostButton({
  href,
  children,
  className,
  external,
  onClick,
}: {
  href?: string;
  children: ReactNode;
  className?: string;
  external?: boolean;
  onClick?: () => void;
}) {
  const cls = cn("btn-ghost inline-flex items-center gap-2 rounded-[14px] px-5 h-11 text-[14px] font-medium text-s-fg", className);
  if (!href)
    return (
      <button type="button" onClick={onClick} className={cls}>
        {children}
      </button>
    );
  return (
    <a href={href} {...(external ? { target: "_blank", rel: "noreferrer" } : {})} className={cls}>
      {children}
    </a>
  );
}

export function Chip({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full border s-hairline bg-s-line/[0.03] px-2.5 py-1 text-[12px] text-s-mute",
        className
      )}
    >
      {children}
    </span>
  );
}

export function Arrow({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 16 16" fill="none" className={cn("size-4", className)} aria-hidden>
      <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function ArrowUpRight({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 16 16" fill="none" className={cn("size-3.5", className)} aria-hidden>
      <path d="M5 11L11 5M6 5h5v5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

/** Portfolio section title: index and label, a plain heading, an optional note. */
export function PortfolioHead({ index, label, title, note }: { index: string; label: string; title: string; note?: string }) {
  return (
    <div className="mb-8 flex flex-col gap-3 md:mb-10 md:flex-row md:items-end md:justify-between">
      <div>
        <BlurIn y={8}>
          <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-s-mute">
            <span className="text-[#e8452f]">{index}</span> / {label}
          </p>
        </BlurIn>
        <BlurIn delay={0.05}>
          <h2 className="font-display metal-text mt-2 pb-1 text-[2rem] font-bold leading-[1.05] tracking-[-0.035em] md:text-[2.6rem]">{title}</h2>
        </BlurIn>
      </div>
      {note && (
        <BlurIn delay={0.1}>
          <p className="max-w-sm text-[14px] leading-relaxed text-s-mute md:text-right">{note}</p>
        </BlurIn>
      )}
    </div>
  );
}
