"use client";

import { animate, AnimatePresence, motion } from "framer-motion";
import { useEffect, useState } from "react";
import { EASE, useIntro } from "./motion";

const STEPS = ["Loading", "Loading work", "Loading projects", "Ready"];
const KEY = "hs-intro-seen";

/**
 * Full-screen intro: a counter runs to 100, then a dark panel and a red panel
 * wipe upward to uncover the hero. Plays once per browser session; skipped
 * entirely for reduced-motion users.
 */
export function Preloader() {
  const { setReady } = useIntro();
  const [count, setCount] = useState(0);
  const [done, setDone] = useState(false);
  const [quick, setQuick] = useState(false);

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let seen = false;
    try {
      seen = sessionStorage.getItem(KEY) === "1";
    } catch {}
    if (reduce || seen) {
      setQuick(true);
      setDone(true);
      setReady(true);
      return;
    }
    const root = document.documentElement;
    root.style.overflow = "hidden";
    const controls = animate(0, 100, {
      duration: 1.2,
      ease: [0.65, 0, 0.35, 1],
      onUpdate: (v) => setCount(Math.round(v)),
      onComplete: () => {
        try {
          sessionStorage.setItem(KEY, "1");
        } catch {}
        setDone(true);
        root.style.overflow = "";
        setTimeout(() => setReady(true), 350);
      },
    });
    return () => {
      controls.stop();
      root.style.overflow = "";
    };
  }, [setReady]);

  const step = STEPS[Math.min(STEPS.length - 1, Math.floor(count / 26))];

  return (
    <AnimatePresence>
      {!done && (
        <motion.div
          key="brand-layer"
          className="fixed inset-0 z-[99] bg-brand"
          initial={{ clipPath: "inset(0 0 0% 0)" }}
          exit={quick ? { opacity: 0 } : { clipPath: "inset(0 0 100% 0)" }}
          transition={{ duration: quick ? 0.3 : 0.9, delay: quick ? 0 : 0.12, ease: [0.76, 0, 0.24, 1] }}
        />
      )}
      {!done && (
        <motion.div
          key="ink-layer"
          className="fixed inset-0 z-[100] bg-[#111] text-[#f3eee4] flex flex-col justify-between p-6 md:p-10 select-none"
          initial={{ clipPath: "inset(0 0 0% 0)" }}
          exit={quick ? { opacity: 0 } : { clipPath: "inset(0 0 100% 0)" }}
          transition={{ duration: quick ? 0.3 : 0.9, ease: [0.76, 0, 0.24, 1] }}
          aria-hidden
        >
          <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.35em] text-white/50">
            <span className="font-bebas text-2xl tracking-widest text-[#f3eee4]">
              H<span className="text-brand inline-block spin-slow">✦</span>S
            </span>
            <span>Software Engineer</span>
          </div>

          <div className="flex items-end justify-between gap-6">
            <div className="font-mono text-[10px] md:text-xs uppercase tracking-[0.3em] text-white/50">
              <motion.span key={step} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4, ease: EASE }} className="block">
                <span className="text-brand">›</span> {step}
              </motion.span>
            </div>
            <div className="font-bebas leading-[0.8] text-[32vw] md:text-[22vw] tabular-nums">
              {String(count).padStart(3, "0")}
            </div>
          </div>

          <div className="absolute left-0 bottom-0 h-1 bg-brand origin-left" style={{ width: `${count}%` }} />
        </motion.div>
      )}
    </AnimatePresence>
  );
}
