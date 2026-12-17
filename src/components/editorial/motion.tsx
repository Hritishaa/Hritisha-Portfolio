"use client";

import {
  animate,
  AnimatePresence,
  motion,
  MotionConfig,
  useAnimationFrame,
  useInView,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  useVelocity,
  type MotionValue,
} from "framer-motion";
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
  type ReactNode,
} from "react";

export const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

/* ───────── Intro gate: hero animations wait until the preloader lifts ───────── */

const IntroCtx = createContext<{ ready: boolean; setReady: (v: boolean) => void }>({
  ready: true,
  setReady: () => {},
});

export const useIntro = () => useContext(IntroCtx);

export function MotionProvider({ children }: { children: ReactNode }) {
  const [ready, setReady] = useState(false);
  return (
    <MotionConfig reducedMotion="user">
      <IntroCtx.Provider value={{ ready, setReady }}>{children}</IntroCtx.Provider>
    </MotionConfig>
  );
}

/** Fades content in once the intro is done (for above-the-fold content). */
export function HeroIn({
  children,
  delay = 0,
  y = 24,
  className,
}: {
  children: ReactNode;
  delay?: number;
  y?: number;
  className?: string;
}) {
  const { ready } = useIntro();
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y, filter: "blur(6px)" }}
      animate={ready ? { opacity: 1, y: 0, filter: "blur(0px)" } : undefined}
      transition={{ duration: 0.9, delay, ease: EASE }}
    >
      {children}
    </motion.div>
  );
}

/** Clip-path reveal that opens from the centre, used for the hero portrait pill. */
export function ExpandIn({ children, delay = 0, className }: { children: ReactNode; delay?: number; className?: string }) {
  const { ready } = useIntro();
  return (
    <motion.span
      className={`inline-block ${className ?? ""}`}
      initial={{ clipPath: "inset(0% 50% 0% 50% round 999px)" }}
      animate={ready ? { clipPath: "inset(0% 0% 0% 0% round 999px)" } : undefined}
      transition={{ duration: 1.2, delay, ease: EASE }}
    >
      {children}
    </motion.span>
  );
}

export function Reveal({
  children,
  delay = 0,
  y = 40,
  className,
}: {
  children: ReactNode;
  delay?: number;
  y?: number;
  className?: string;
}) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y, filter: "blur(6px)" }}
      whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.9, delay, ease: EASE }}
    >
      {children}
    </motion.div>
  );
}

export function SplitReveal({
  text,
  className,
  delay = 0,
  stagger = 0.04,
  onView = false,
}: {
  text: string;
  className?: string;
  delay?: number;
  stagger?: number;
  onView?: boolean;
}) {
  const { ready } = useIntro();
  const trigger = onView
    ? { whileInView: "show", viewport: { once: true, margin: "-60px" } }
    : { animate: ready ? "show" : "hidden" };
  return (
    <motion.span
      className={`inline-flex flex-wrap ${className ?? ""}`}
      initial="hidden"
      {...trigger}
      transition={{ staggerChildren: stagger, delayChildren: delay }}
      aria-label={text}
    >
      {text.split("").map((ch, i) => (
        <span key={i} className="inline-block overflow-hidden pb-[0.04em] -mb-[0.04em]" aria-hidden>
          <motion.span
            className="inline-block"
            variants={{
              hidden: { y: "110%", rotate: 8 },
              show: { y: "0%", rotate: 0, transition: { duration: 0.9, ease: EASE } },
            }}
          >
            {ch === " " ? "\u00A0" : ch}
          </motion.span>
        </span>
      ))}
    </motion.span>
  );
}

export function DrawLine({ delay = 0, className }: { delay?: number; className?: string }) {
  const { ready } = useIntro();
  return (
    <motion.span
      className={`block h-[3px] bg-brand origin-left ${className ?? ""}`}
      initial={{ scaleX: 0 }}
      animate={ready ? { scaleX: 1 } : undefined}
      transition={{ duration: 1.1, delay, ease: EASE }}
    />
  );
}

export function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 120, damping: 30 });
  return (
    <motion.div
      style={{ scaleX }}
      className="fixed top-0 left-0 right-0 h-[3px] bg-brand origin-left z-[60]"
    />
  );
}

export function CountUp({
  to,
  decimals = 0,
  suffix = "",
  prefix = "",
}: {
  to: number;
  decimals?: number;
  suffix?: string;
  prefix?: string;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true });
  const [val, setVal] = useState(0);
  useEffect(() => {
    if (!inView) return;
    const controls = animate(0, to, {
      duration: 2,
      ease: EASE,
      onUpdate: (v) => setVal(v),
    });
    return () => controls.stop();
  }, [inView, to]);
  return (
    <span ref={ref}>
      {prefix}
      {val.toLocaleString("en-US", { minimumFractionDigits: decimals, maximumFractionDigits: decimals })}
      {suffix}
    </span>
  );
}

export function MouseParallax({
  children,
  strength = 20,
  className,
}: {
  children: ReactNode;
  strength?: number;
  className?: string;
}) {
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 60, damping: 18 });
  const sy = useSpring(y, { stiffness: 60, damping: 18 });
  useEffect(() => {
    const onMove = (e: MouseEvent) => {
      x.set((e.clientX / window.innerWidth - 0.5) * strength);
      y.set((e.clientY / window.innerHeight - 0.5) * strength);
    };
    window.addEventListener("mousemove", onMove);
    return () => window.removeEventListener("mousemove", onMove);
  }, [x, y, strength]);
  return (
    <motion.div style={{ x: sx, y: sy }} className={className}>
      {children}
    </motion.div>
  );
}

export function FloatIn({
  children,
  delay = 0,
  className,
}: {
  children: ReactNode;
  delay?: number;
  className?: string;
}) {
  const { ready } = useIntro();
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, scale: 0.6, y: 40 }}
      animate={ready ? { opacity: 1, scale: 1, y: 0 } : undefined}
      transition={{ duration: 1.1, delay, ease: EASE }}
    >
      {children}
    </motion.div>
  );
}

export function Spotlight() {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current?.parentElement;
    if (!el) return;
    const onMove = (e: MouseEvent) => {
      const r = el.getBoundingClientRect();
      ref.current!.style.setProperty("--mx", `${e.clientX - r.left}px`);
      ref.current!.style.setProperty("--my", `${e.clientY - r.top}px`);
    };
    el.addEventListener("mousemove", onMove);
    return () => el.removeEventListener("mousemove", onMove);
  }, []);
  return <div ref={ref} className="spotlight pointer-events-none absolute inset-0" />;
}

export function GhostText({ text, className }: { text: string; className?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const x = useTransform(scrollYProgress, [0, 1], ["8%", "-18%"]);
  return (
    <motion.span ref={ref} style={{ x }} className={`ghost-text ${className ?? ""}`} aria-hidden>
      {text}
    </motion.span>
  );
}

export function Magnetic({ children, className, strength = 0.35 }: { children: ReactNode; className?: string; strength?: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 200, damping: 15 });
  const sy = useSpring(y, { stiffness: 200, damping: 15 });
  return (
    <motion.div
      ref={ref}
      style={{ x: sx, y: sy }}
      className={`inline-block ${className ?? ""}`}
      onMouseMove={(e) => {
        const r = ref.current!.getBoundingClientRect();
        x.set((e.clientX - r.left - r.width / 2) * strength);
        y.set((e.clientY - r.top - r.height / 2) * strength);
      }}
      onMouseLeave={() => {
        x.set(0);
        y.set(0);
      }}
    >
      {children}
    </motion.div>
  );
}

export function TiltCard({ children, className }: { children: ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const rx = useMotionValue(0);
  const ry = useMotionValue(0);
  const srx = useSpring(rx, { stiffness: 150, damping: 15 });
  const sry = useSpring(ry, { stiffness: 150, damping: 15 });
  return (
    <motion.div
      ref={ref}
      style={{ rotateX: srx, rotateY: sry, transformPerspective: 900 }}
      className={className}
      onMouseMove={(e) => {
        const r = ref.current!.getBoundingClientRect();
        ry.set(((e.clientX - r.left) / r.width - 0.5) * 10);
        rx.set(-((e.clientY - r.top) / r.height - 0.5) * 10);
      }}
      onMouseLeave={() => {
        rx.set(0);
        ry.set(0);
      }}
    >
      {children}
    </motion.div>
  );
}

export function Stagger({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <motion.div
      className={className}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, margin: "-60px" }}
      transition={{ staggerChildren: 0.05 }}
    >
      {children}
    </motion.div>
  );
}

export function StaggerItem({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <motion.div
      className={className}
      variants={{
        hidden: { opacity: 0, y: 16, scale: 0.9 },
        show: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.6, ease: EASE } },
      }}
    >
      {children}
    </motion.div>
  );
}

/* ───────── Scroll-linked reading: words fill in as you scroll past ───────── */

function Word({ children, progress, range }: { children: string; progress: MotionValue<number>; range: [number, number] }) {
  const opacity = useTransform(progress, range, [0.14, 1]);
  return (
    <span className="relative inline-block mr-[0.25em]">
      <motion.span style={{ opacity }}>{children}</motion.span>
    </span>
  );
}

export function ScrollHighlight({ text, className, accent = [] }: { text: string; className?: string; accent?: string[] }) {
  const ref = useRef<HTMLParagraphElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.85", "end 0.5"] });
  const words = text.split(" ");
  return (
    <p ref={ref} className={`flex flex-wrap ${className ?? ""}`} aria-label={text}>
      {words.map((w, i) => {
        const start = i / words.length;
        const isAccent = accent.some((a) => w.replace(/[.,]/g, "").includes(a));
        return (
          <span key={i} aria-hidden className={isAccent ? "text-brand" : undefined}>
            <Word progress={scrollYProgress} range={[start, start + 1 / words.length]}>
              {w}
            </Word>
          </span>
        );
      })}
    </p>
  );
}

/* ───────── Marquee that speeds up, skews and flips with scroll velocity ───────── */

const wrap = (min: number, max: number, v: number) => {
  const range = max - min;
  return ((((v - min) % range) + range) % range) + min;
};

export function VelocityMarquee({
  items,
  baseVelocity = -3,
  className,
}: {
  items: string[];
  baseVelocity?: number;
  className?: string;
}) {
  const reduce = useReducedMotion();
  const baseX = useMotionValue(0);
  const { scrollY } = useScroll();
  const scrollVelocity = useVelocity(scrollY);
  const smooth = useSpring(scrollVelocity, { damping: 50, stiffness: 400 });
  const factor = useTransform(smooth, [0, 1000], [0, 4], { clamp: false });
  const skewX = useTransform(smooth, [-2500, 2500], [10, -10]);
  const x = useTransform(baseX, (v) => `${wrap(-50, 0, v)}%`);
  const dir = useRef(1);

  useAnimationFrame((_, delta) => {
    if (reduce) return;
    let moveBy = dir.current * baseVelocity * (delta / 1000);
    const f = factor.get();
    if (f < 0) dir.current = -1;
    else if (f > 0) dir.current = 1;
    moveBy += dir.current * moveBy * f;
    baseX.set(baseX.get() + moveBy);
  });

  const base = items.length < 10 ? [...items, ...items] : items;
  const doubled = [...base, ...base];

  return (
    <div className={`overflow-hidden py-3 ${className ?? ""}`}>
      <motion.div className="flex whitespace-nowrap w-max" style={{ x, skewX }}>
        {doubled.map((item, i) => (
          <span key={i} className="inline-flex items-center gap-5 px-5 font-bebas text-lg md:text-2xl tracking-widest uppercase">
            {item}
            <span className="text-sm opacity-70">✦</span>
          </span>
        ))}
      </motion.div>
    </div>
  );
}

/* ───────── Text that scrambles through glyphs, then settles ───────── */

const GLYPHS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789#%&*+<>/";

export function Scramble({ text, className, trigger = "hover" }: { text: string; className?: string; trigger?: "hover" | "view" }) {
  const [out, setOut] = useState(text);
  const frame = useRef<number>();
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-40px" });

  const run = useCallback(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let i = 0;
    const total = text.length * 3;
    cancelAnimationFrame(frame.current!);
    const tick = () => {
      i++;
      setOut(
        text
          .split("")
          .map((ch, idx) => (ch === " " || idx < i / 3 ? ch : GLYPHS[Math.floor(Math.random() * GLYPHS.length)]))
          .join("")
      );
      if (i < total) frame.current = requestAnimationFrame(tick);
      else setOut(text);
    };
    frame.current = requestAnimationFrame(tick);
  }, [text]);

  useEffect(() => {
    if (trigger === "view" && inView) run();
  }, [trigger, inView, run]);
  useEffect(() => () => cancelAnimationFrame(frame.current!), []);

  return (
    <span ref={ref} className={className} onMouseEnter={trigger === "hover" ? run : undefined} aria-label={text}>
      <span aria-hidden>{out}</span>
    </span>
  );
}

/* ───────── Cycling word with a vertical slot-machine swap ───────── */

export function RotatingWords({ words, className, interval = 2400 }: { words: readonly string[]; className?: string; interval?: number }) {
  const [i, setI] = useState(0);
  const { ready } = useIntro();
  useEffect(() => {
    if (!ready) return;
    // Skip ticks in background tabs: exit animations need frames to finish.
    const id = setInterval(() => !document.hidden && setI((v) => (v + 1) % words.length), interval);
    return () => clearInterval(id);
  }, [ready, words.length, interval]);
  return (
    <span className={`relative inline-grid overflow-hidden align-bottom ${className ?? ""}`}>
      <AnimatePresence initial={false}>
        <motion.span
          key={words[i]}
          initial={{ y: "100%", opacity: 0 }}
          animate={{ y: "0%", opacity: 1 }}
          exit={{ y: "-100%", opacity: 0 }}
          transition={{ duration: 0.6, ease: EASE }}
          className="[grid-area:1/1] whitespace-nowrap text-center"
        >
          {words[i]}
        </motion.span>
      </AnimatePresence>
    </span>
  );
}

/** Sets --gx/--gy on the element so `.glow-card` can follow the pointer. */
export function GlowCard({ children, className }: { children: ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  return (
    <div
      ref={ref}
      className={`glow-card ${className ?? ""}`}
      onMouseMove={(e) => {
        const r = ref.current!.getBoundingClientRect();
        ref.current!.style.setProperty("--gx", `${e.clientX - r.left}px`);
        ref.current!.style.setProperty("--gy", `${e.clientY - r.top}px`);
      }}
    >
      {children}
    </div>
  );
}
