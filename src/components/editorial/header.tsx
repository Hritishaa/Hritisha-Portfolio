"use client";

import { AnimatePresence, motion, useMotionValueEvent, useScroll } from "framer-motion";
import { useTheme } from "next-themes";
import { useEffect, useState, type MouseEvent } from "react";
import { flushSync } from "react-dom";
import { EASE, Magnetic, Scramble, useIntro } from "./motion";

const NAV = ["about", "work", "projects", "skills", "contact"] as const;

type Social = { name: string; url: string };

export function Header({ socials, email }: { socials: Social[]; email: string }) {
  const { ready } = useIntro();
  const { scrollY } = useScroll();
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [active, setActive] = useState("");
  const [open, setOpen] = useState(false);

  useMotionValueEvent(scrollY, "change", (v) => {
    const prev = scrollY.getPrevious() ?? 0;
    setScrolled(v > 40);
    setHidden(v > prev && v > 240);
  });

  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: "-45% 0px -50% 0px" }
    );
    NAV.forEach((id) => {
      const el = document.getElementById(id);
      if (el) io.observe(el);
    });
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (!open) return;
    const root = document.documentElement;
    root.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => {
      root.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <>
      <motion.header
        initial={{ y: -100, opacity: 0 }}
        animate={ready ? { y: hidden && !open ? -100 : 0, opacity: 1 } : undefined}
        transition={{ duration: 0.6, ease: EASE }}
        className={`fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-4 sm:px-6 md:px-10 transition-[padding,background-color,border-color] duration-500 border-b ${
          scrolled && !open ? "py-3 bg-paper/75 backdrop-blur-xl border-ink/10" : "py-5 bg-transparent border-transparent"
        }`}
      >
        <a href="#top" className="font-bebas text-xl tracking-widest text-ink group relative z-10" onClick={() => setOpen(false)}>
          H<span className="text-brand inline-block transition-transform duration-700 group-hover:rotate-[360deg]">✦</span>S
        </a>

        <nav className="hidden md:flex items-center gap-7">
          {NAV.map((s, i) => (
            <a
              key={s}
              href={`#${s}`}
              className={`relative text-xs uppercase tracking-[0.2em] transition-colors ${active === s ? "text-ink" : "text-ink/45 hover:text-ink"}`}
            >
              <span className="text-brand/70 mr-1 font-mono text-[9px]">0{i + 1}</span>
              <Scramble text={s} />
              {active === s && (
                <motion.span layoutId="nav-dot" className="absolute -bottom-2 left-1/2 -translate-x-1/2 size-1 rounded-full bg-brand" />
              )}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2 sm:gap-3 relative z-10">
          <a
            href="#contact"
            className="hidden lg:inline-flex items-center gap-2 rounded-full bg-ink text-paper px-4 py-2 text-[10px] uppercase tracking-[0.2em] hover:bg-brand hover:text-white transition-colors duration-300"
          >
            <span className="size-1.5 rounded-full bg-green-500 pulse-dot" />
            Get in touch
          </a>
          <ThemeToggle />
          <button
            type="button"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
            className="md:hidden relative size-9 rounded-full border border-ink/15 flex flex-col items-center justify-center gap-[5px]"
          >
            <motion.span animate={open ? { rotate: 45, y: 3.5 } : { rotate: 0, y: 0 }} className="block h-px w-4 bg-ink" />
            <motion.span animate={open ? { rotate: -45, y: -3.5 } : { rotate: 0, y: 0 }} className="block h-px w-4 bg-ink" />
          </button>
        </div>
      </motion.header>

      <AnimatePresence>
        {open && (
          <motion.div
            className="fixed inset-0 z-40 bg-paper md:hidden flex flex-col justify-between px-6 pt-24 pb-8 grid-bg"
            initial={{ clipPath: "circle(0% at calc(100% - 40px) 40px)" }}
            animate={{ clipPath: "circle(150% at calc(100% - 40px) 40px)" }}
            exit={{ clipPath: "circle(0% at calc(100% - 40px) 40px)" }}
            transition={{ duration: 0.7, ease: [0.76, 0, 0.24, 1] }}
          >
            <nav className="flex flex-col">
              {NAV.map((s, i) => (
                <motion.a
                  key={s}
                  href={`#${s}`}
                  onClick={() => setOpen(false)}
                  initial={{ y: 60, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  exit={{ y: 30, opacity: 0 }}
                  transition={{ delay: 0.15 + i * 0.06, duration: 0.6, ease: EASE }}
                  className="group flex items-baseline gap-4 border-b border-ink/10 py-3 active:text-brand"
                >
                  <span className="font-mono text-[10px] text-brand">0{i + 1}</span>
                  <span className="font-bebas text-6xl leading-none uppercase">{s}</span>
                  <span className="ml-auto text-2xl text-ink/30 group-active:text-brand">↗</span>
                </motion.a>
              ))}
            </nav>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ delay: 0.5 }}
              className="space-y-4"
            >
              <a href={`mailto:${email}`} className="block font-bebas text-2xl tracking-wide text-ink/80">
                {email}
              </a>
              <div className="flex flex-wrap gap-2">
                {socials.map((s) => (
                  <a key={s.name} href={s.url} target="_blank" rel="noreferrer" className="rounded-full border border-ink/20 px-4 py-2 text-[10px] uppercase tracking-widest">
                    {s.name} ↗
                  </a>
                ))}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

type VTDocument = Document & {
  startViewTransition?: (cb: () => void) => { ready: Promise<void> };
};

export function ThemeToggle() {
  const { resolvedTheme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);
  const dark = mounted && resolvedTheme === "dark";

  const toggle = (e: MouseEvent<HTMLButtonElement>) => {
    const next = dark ? "light" : "dark";
    const doc = document as VTDocument;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!doc.startViewTransition || reduce) {
      setTheme(next);
      return;
    }
    const rect = e.currentTarget.getBoundingClientRect();
    const x = rect.left + rect.width / 2;
    const y = rect.top + rect.height / 2;
    const r = Math.hypot(Math.max(x, window.innerWidth - x), Math.max(y, window.innerHeight - y));
    const transition = doc.startViewTransition(() => {
      const root = document.documentElement;
      root.classList.remove("light", "dark");
      root.classList.add(next);
      root.style.colorScheme = next;
      flushSync(() => setTheme(next));
    });
    transition.ready.then(() => {
      document.documentElement.animate(
        { clipPath: [`circle(0px at ${x}px ${y}px)`, `circle(${r}px at ${x}px ${y}px)`] },
        { duration: 800, easing: "cubic-bezier(0.76, 0, 0.24, 1)", pseudoElement: "::view-transition-new(root)" }
      );
    });
  };

  return (
    <Magnetic strength={0.25}>
      <button
        type="button"
        aria-label="Toggle theme"
        onClick={toggle}
        className="relative size-9 rounded-full border border-ink/15 hover:border-brand flex items-center justify-center overflow-hidden transition-colors"
      >
        <motion.span
          key={dark ? "moon" : "sun"}
          initial={{ y: 20, rotate: -90, opacity: 0 }}
          animate={{ y: 0, rotate: 0, opacity: 1 }}
          transition={{ duration: 0.4, ease: EASE }}
          className="text-ink"
        >
          {dark ? (
            <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z" /></svg>
          ) : (
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <circle cx="12" cy="12" r="4" fill="currentColor" />
              <path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
            </svg>
          )}
        </motion.span>
      </button>
    </Magnetic>
  );
}
