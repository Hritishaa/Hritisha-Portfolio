"use client";

import {
  motion,
  useMotionValue,
  useMotionValueEvent,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { SplitReveal } from "./motion";
import { AIVisual, BrowserVisual, SatelliteVisual, ScanVisual, WaveVisual } from "./visuals";

type Project = {
  title: string;
  description: string;
  technologies: readonly string[];
  links: readonly { href: string }[];
};

const META: { visual: ReactNode; category: string }[] = [
  { visual: <ScanVisual />, category: "Machine Learning · Healthcare" },
  { visual: <WaveVisual />, category: "Real-time CV · Emotion AI" },
  { visual: <AIVisual />, category: "NLP · Full-stack AI" },
  { visual: <SatelliteVisual />, category: "Geospatial · Remote Sensing" },
  { visual: <BrowserVisual />, category: "Web · Design Engineering" },
];

/**
 * Desktop: the section pins and the cards travel sideways as you scroll down.
 * Mobile: a plain vertical stack, no scroll hijacking.
 */
export function ProjectsReel({ projects, github }: { projects: readonly Project[]; github: string }) {
  const items = projects.slice(0, META.length);
  const sectionRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const [desktop, setDesktop] = useState(false);
  const [height, setHeight] = useState<number | undefined>(undefined);
  const [idx, setIdx] = useState(1);
  const distance = useMotionValue(0);

  useEffect(() => {
    const mq = window.matchMedia("(min-width: 768px)");
    const measure = () => {
      const isDesk = mq.matches;
      setDesktop(isDesk);
      if (!isDesk || !trackRef.current) {
        setHeight(undefined);
        distance.set(0);
        return;
      }
      const d = Math.max(0, trackRef.current.scrollWidth - window.innerWidth);
      distance.set(d);
      setHeight(d + window.innerHeight);
    };
    measure();
    const ro = new ResizeObserver(measure);
    if (trackRef.current) ro.observe(trackRef.current);
    window.addEventListener("resize", measure);
    mq.addEventListener("change", measure);
    return () => {
      ro.disconnect();
      window.removeEventListener("resize", measure);
      mq.removeEventListener("change", measure);
    };
  }, [distance]);

  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ["start start", "end end"] });
  const rawX = useTransform([scrollYProgress, distance], ([p, d]: number[]) => -p * d);
  const x = useSpring(rawX, { stiffness: 260, damping: 40, mass: 0.35 });
  const bar = useSpring(scrollYProgress, { stiffness: 200, damping: 40 });

  useMotionValueEvent(scrollYProgress, "change", (v) => {
    setIdx(Math.min(items.length, Math.max(1, Math.ceil(v * (items.length + 0.6)))));
  });

  return (
    <section
      id="projects"
      ref={sectionRef}
      style={{ height: desktop ? height : undefined }}
      className="relative bg-ink text-paper"
    >
      <div className="md:sticky md:top-0 md:h-screen md:overflow-hidden flex flex-col justify-center py-24 md:py-0">
        <motion.div
          ref={trackRef}
          style={{ x: desktop ? x : 0 }}
          className="flex flex-col md:flex-row md:items-stretch gap-8 md:gap-10 px-5 md:px-[6vw] md:w-max"
        >
          {/* Intro panel */}
          <div className="md:w-[34vw] shrink-0 flex flex-col justify-center md:pr-6">
            <span className="font-mono text-[10px] uppercase tracking-[0.4em] text-brand">03 — Things I&apos;ve built</span>
            <h2 className="font-bebas text-7xl md:text-[9vw] leading-[0.85] mt-3">
              <SplitReveal text="SELECTED" onView stagger={0.03} />
              <br />
              <SplitReveal text="PROJECTS" onView stagger={0.03} delay={0.15} className="text-brand" />
            </h2>
            <p className="mt-6 text-sm text-paper/60 max-w-sm leading-relaxed">
              Machine learning, real-time vision and the full-stack glue around them. Each one shipped end to end.
            </p>
            <div className="hidden md:flex items-center gap-3 mt-10 text-[10px] uppercase tracking-[0.35em] text-paper/50">
              Keep scrolling
              <motion.span animate={{ x: [0, 10, 0] }} transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }} className="text-brand text-lg">
                →
              </motion.span>
            </div>
          </div>

          {items.map((project, i) => {
            const link = project.links[0]?.href;
            const meta = META[i];
            const cls =
              "group relative shrink-0 md:w-[78vw] lg:w-[72vw] xl:w-[62vw] md:h-[68vh] lg:h-[70vh] flex flex-col lg:flex-row rounded-2xl overflow-hidden bg-paper text-ink border border-paper/10";
            const body = (
              <>
                <div className="project-visual relative w-full lg:w-[55%] aspect-[4/3] md:aspect-auto md:flex-1 lg:flex-none lg:h-full">
                  {meta.visual}
                  <span className="absolute top-4 right-4 font-mono text-[10px] uppercase tracking-widest text-white/50 bg-black/40 backdrop-blur px-2.5 py-1 rounded-full">
                    {String(i + 1).padStart(2, "0")} / {String(items.length).padStart(2, "0")}
                  </span>
                </div>
                <div className="relative w-full lg:w-[45%] p-6 md:p-8 xl:p-10 flex flex-col justify-end lg:justify-center">
                  <span className="absolute top-3 right-5 font-bebas text-7xl lg:text-9xl leading-none text-transparent [-webkit-text-stroke:1px_rgb(var(--ink)/0.12)] transition-all duration-700 group-hover:[-webkit-text-stroke:1px_#E63620] group-hover:-translate-y-2">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span className="self-start text-[9px] uppercase tracking-widest border px-2.5 py-1 rounded-full text-ink/55 border-ink/20 mb-4">
                    {meta.category}
                  </span>
                  <h3 className="font-bebas text-4xl xl:text-5xl leading-[0.95] mb-3 transition-colors duration-500 group-hover:text-brand">
                    {project.title}
                  </h3>
                  <p className="text-ink/60 text-sm leading-relaxed mb-5 line-clamp-3 xl:line-clamp-4">{project.description.trim()}</p>
                  <div className="flex flex-wrap gap-1.5 mb-5">
                    {project.technologies.slice(0, 4).map((t) => (
                      <span key={t} className="text-[9px] uppercase tracking-wider px-2.5 py-1 rounded-full bg-brand/10 text-brand border border-brand/20">
                        {t}
                      </span>
                    ))}
                  </div>
                  <span className="text-[10px] uppercase tracking-widest text-ink/70 inline-flex items-center gap-2">
                    {link ? (
                      <>
                        View code <span className="transition-transform duration-500 group-hover:translate-x-1 group-hover:-translate-y-1">↗</span>
                      </>
                    ) : (
                      <span className="text-ink/40">Private · details on request</span>
                    )}
                  </span>
                </div>
              </>
            );
            return link ? (
              <a key={project.title} href={link} target="_blank" rel="noreferrer" data-cursor="view" data-cursor-label="Code" className={cls}>
                {body}
              </a>
            ) : (
              <div key={project.title} className={cls}>
                {body}
              </div>
            );
          })}

          {/* Outro panel */}
          <a
            href={github}
            target="_blank"
            rel="noreferrer"
            data-cursor="view"
            data-cursor-label="GitHub"
            className="group shrink-0 md:w-[26vw] rounded-2xl border border-paper/15 flex flex-col justify-between p-8 min-h-[220px] hover:bg-brand hover:border-brand transition-colors duration-500"
          >
            <span className="font-mono text-[10px] uppercase tracking-[0.35em] text-paper/50 group-hover:text-white/80">More work</span>
            <span className="font-bebas text-6xl md:text-7xl leading-[0.9] group-hover:text-white">
              All repos
              <br />
              on GitHub
              <span className="inline-block ml-3 transition-transform duration-500 group-hover:rotate-45">↗</span>
            </span>
          </a>
        </motion.div>

        {/* Progress (desktop) */}
        <div className="hidden md:flex absolute bottom-8 left-[6vw] right-[6vw] items-center gap-6 text-paper/50">
          <span className="font-bebas text-xl tabular-nums text-paper">
            {String(idx).padStart(2, "0")}
            <span className="text-paper/40"> / {String(items.length).padStart(2, "0")}</span>
          </span>
          <div className="relative h-px flex-1 bg-paper/15">
            <motion.div style={{ scaleX: bar }} className="absolute inset-0 bg-brand origin-left" />
          </div>
        </div>
      </div>
    </section>
  );
}
