"use client";

import { motion, useInView } from "framer-motion";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { CountUp, EASE, GlowCard } from "./motion";
import { NeuralNet, PipelineVisual } from "./visuals";

const GROUPS = {
  languages: ["Java", "C++", "Python", "SQL", "TypeScript", "JavaScript"],
  backend: ["Spring Boot", "REST APIs", "Apache Kafka", "Docker", "CI/CD", "GCP / AWS", "Linux"],
  data: ["MongoDB", "MySQL", "Grafana Loki"],
  ml: ["PyTorch", "TensorFlow", "Keras", "OpenCV", "Vision Transformers", "CNNs"],
  concepts: ["Distributed Systems", "System Design", "Data Pipelines", "SDLC", "Debugging", "Observability"],
};

function Card({ children, className, delay = 0 }: { children: ReactNode; className?: string; delay?: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 40, scale: 0.97 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.8, delay, ease: EASE }}
      className={className}
    >
      <GlowCard className="h-full rounded-2xl border border-ink/10 bg-paper p-6 md:p-7 overflow-hidden flex flex-col">
        {children}
      </GlowCard>
    </motion.div>
  );
}

function Label({ n, children }: { n: string; children: ReactNode }) {
  return (
    <div className="flex items-center justify-between mb-4">
      <span className="font-bebas text-2xl tracking-wider">{children}</span>
      <span className="font-mono text-[10px] text-ink/35">{n}</span>
    </div>
  );
}

function Chips({ items, accent = 0 }: { items: string[]; accent?: number }) {
  return (
    <div className="flex flex-wrap gap-1.5">
      {items.map((s, i) => (
        <span
          key={s}
          className={`text-[11px] px-3 py-1.5 rounded-full border transition-all duration-300 hover:-translate-y-0.5 hover:bg-brand hover:text-white hover:border-brand ${
            i < accent ? "bg-ink text-paper border-ink" : "border-ink/15 text-ink/75"
          }`}
        >
          {s}
        </span>
      ))}
    </div>
  );
}

/** Rising rating curve that draws itself on view. Illustrative shape, labelled with the real peak. */
function RatingChart({ peak }: { peak: number }) {
  const ref = useRef<SVGSVGElement>(null);
  const inView = useInView(ref, { once: true, margin: "-40px" });
  const d = "M0,88 C30,86 45,80 70,78 S110,70 130,64 S170,58 190,50 S230,46 250,36 S290,22 320,12";
  return (
    <svg ref={ref} viewBox="0 0 320 100" className="w-full h-24 overflow-visible" fill="none">
      <defs>
        <linearGradient id="lc-fill" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#E63620" stopOpacity="0.25" />
          <stop offset="100%" stopColor="#E63620" stopOpacity="0" />
        </linearGradient>
      </defs>
      {[25, 50, 75].map((y) => (
        <line key={y} x1="0" x2="320" y1={y} y2={y} className="stroke-ink/10" strokeDasharray="2 4" />
      ))}
      <motion.path
        d={`${d} L320,100 L0,100 Z`}
        fill="url(#lc-fill)"
        initial={{ opacity: 0 }}
        animate={inView ? { opacity: 1 } : undefined}
        transition={{ delay: 1, duration: 0.8 }}
      />
      <motion.path
        d={d}
        stroke="#E63620"
        strokeWidth="2.5"
        strokeLinecap="round"
        initial={{ pathLength: 0 }}
        animate={inView ? { pathLength: 1 } : undefined}
        transition={{ duration: 1.6, ease: EASE }}
      />
      <motion.g initial={{ opacity: 0, scale: 0 }} animate={inView ? { opacity: 1, scale: 1 } : undefined} transition={{ delay: 1.5 }} style={{ originX: "320px", originY: "12px" }}>
        <circle cx="320" cy="12" r="5" fill="#E63620" />
        <circle cx="320" cy="12" r="10" stroke="#E63620" strokeOpacity="0.4" />
        <text x="306" y="8" textAnchor="end" className="fill-ink" fontSize="11" fontFamily="monospace">
          peak {peak}
        </text>
      </motion.g>
    </svg>
  );
}

const SCRIPT: { cmd: string; out: string }[] = [
  { cmd: "kafka-consumer-groups --describe loki-ingest", out: "✓ lag 0 · 3 partitions · IN EMEA APAC" },
  { cmd: "./gradlew test", out: "✓ BUILD SUCCESSFUL in 41s" },
  { cmd: "docker compose up -d", out: "✓ 4 services running" },
  { cmd: "python train.py --model vit-hybrid", out: "✓ checkpoint saved · mixed precision" },
];

/** Terminal that types commands in a loop while it is on screen. */
function LiveTerminal() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { margin: "-40px" });
  const [step, setStep] = useState(0);
  const [typed, setTyped] = useState(0);
  const [history, setHistory] = useState<typeof SCRIPT>([]);

  useEffect(() => {
    if (!inView) return;
    const cur = SCRIPT[step % SCRIPT.length];
    if (typed < cur.cmd.length) {
      const t = setTimeout(() => setTyped((v) => v + 1), 28 + Math.random() * 40);
      return () => clearTimeout(t);
    }
    const t = setTimeout(() => {
      setHistory((h) => [...h, cur].slice(-2));
      setTyped(0);
      setStep((s) => s + 1);
    }, 1100);
    return () => clearTimeout(t);
  }, [inView, typed, step]);

  const cur = SCRIPT[step % SCRIPT.length];
  return (
    <div ref={ref} className="flex-1 rounded-xl bg-[#121212] border border-white/10 font-mono text-[11px] leading-relaxed overflow-hidden">
      <div className="flex items-center gap-1.5 px-3 py-2 bg-white/[0.04] border-b border-white/5">
        <span className="size-2 rounded-full bg-[#ff5f57]" />
        <span className="size-2 rounded-full bg-[#febc2e]" />
        <span className="size-2 rounded-full bg-[#28c840]" />
        <span className="ml-auto text-white/30 text-[9px]">~/work · zsh</span>
      </div>
      <div className="p-4 space-y-1 min-h-[132px]">
        {history.map((h, i) => (
          <div key={`${h.cmd}-${i}`} className="opacity-50">
            <div className="text-white/80">
              <span className="text-[#ff7a5c]">$</span> {h.cmd}
            </div>
            <div className="text-green-400/90">{h.out}</div>
          </div>
        ))}
        <div className="text-white/90">
          <span className="text-[#ff7a5c]">$</span> {cur.cmd.slice(0, typed)}
          <span className="inline-block w-[7px] h-[13px] -mb-[2px] ml-0.5 bg-brand animate-pulse" />
        </div>
      </div>
    </div>
  );
}

export function Toolkit({ leetcode }: { leetcode: { peak: number; rank: string; contest: string } }) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-4 gap-4 md:grid-rows-[repeat(3,minmax(230px,auto))_auto]">
      <Card className="md:col-span-2 md:row-span-2">
        <Label n="01">Backend &amp; Cloud</Label>
        <p className="text-sm text-ink/55 max-w-sm mb-4">
          Event-driven services and the observability around them, from producer to dashboard.
        </p>
        <div className="flex-1 min-h-[180px] flex items-center py-2">
          <PipelineVisual />
        </div>
        <Chips items={GROUPS.backend} accent={3} />
      </Card>

      <Card delay={0.08}>
        <Label n="02">Languages</Label>
        <p className="flex-1 font-bebas text-[1.7rem] leading-[1.05] content-start">
          {GROUPS.languages.map((l, i) => (
            <span key={l} className="inline">
              <span className="transition-colors hover:text-brand">{l}</span>
              {i < GROUPS.languages.length - 1 && <span className="text-brand/60"> / </span>}
            </span>
          ))}
        </p>
      </Card>

      <Card delay={0.16}>
        <Label n="03">Data Stores</Label>
        <div className="flex-1 flex items-center gap-5">
          <svg viewBox="0 0 60 80" className="w-14 shrink-0" fill="none">
            {[0, 1, 2].map((i) => (
              <g key={i} transform={`translate(0 ${i * 22})`}>
                <ellipse cx="30" cy="10" rx="26" ry="8" className={i === 0 ? "fill-brand/20" : "fill-paper"} stroke="#E63620" strokeWidth="1.4" />
                <path d="M4,10 v14 a26,8 0 0 0 52,0 v-14" stroke="#E63620" strokeWidth="1.4" />
              </g>
            ))}
          </svg>
          <ul className="space-y-1.5">
            {GROUPS.data.map((d) => (
              <li key={d} className="font-bebas text-2xl leading-none">{d}</li>
            ))}
          </ul>
        </div>
      </Card>

      <Card className="md:col-span-2" delay={0.1}>
        <div className="flex items-start justify-between gap-4">
          <div>
            <span className="font-bebas text-2xl tracking-wider">LeetCode</span>
            <p className="font-bebas text-6xl md:text-7xl leading-none mt-1 text-brand">
              <CountUp to={9} prefix="Top " suffix="%" />
            </p>
          </div>
          <div className="text-right font-mono text-[10px] uppercase tracking-widest text-ink/50 space-y-1 pt-1">
            <p>{leetcode.contest}</p>
            <p className="text-ink">Rank {leetcode.rank}</p>
            <p>850+ solved</p>
          </div>
        </div>
        <div className="mt-auto pt-4">
          <RatingChart peak={leetcode.peak} />
        </div>
      </Card>

      <Card className="md:col-span-2" delay={0.05}>
        <Label n="04">ML &amp; Data</Label>
        <div className="flex-1 flex flex-col sm:flex-row items-center gap-6">
          <div className="shrink-0 scale-110">
            <NeuralNet />
          </div>
          <Chips items={GROUPS.ml} accent={2} />
        </div>
      </Card>

      <Card className="md:col-span-2" delay={0.12}>
        <div className="flex items-center justify-between mb-4">
          <span className="font-bebas text-2xl tracking-wider">Right now</span>
          <span className="inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-widest text-ink/50">
            <span className="size-1.5 rounded-full bg-green-500 pulse-dot" /> live
          </span>
        </div>
        <LiveTerminal />
      </Card>

      <Card className="md:col-span-4" delay={0.05}>
        <div className="flex flex-col md:flex-row md:items-center gap-4 md:gap-8">
          <span className="font-bebas text-2xl tracking-wider shrink-0">Concepts</span>
          <Chips items={GROUPS.concepts} />
        </div>
      </Card>
    </div>
  );
}
