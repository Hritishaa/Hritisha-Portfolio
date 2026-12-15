import {
  CountUp,
  DrawLine,
  FloatIn,
  GhostText,
  Header,
  Magnetic,
  MotionProvider,
  MouseParallax,
  Reveal,
  ScrollProgress,
  SplitReveal,
  Spotlight,
  Stagger,
  StaggerItem,
  TiltCard,
} from "@/components/editorial/motion";
import { DATA } from "@/data/resume";
import Image from "next/image";

const skillGroups = [
  { label: "Languages", items: ["Java", "C++", "Python", "SQL", "JavaScript", "TypeScript"] },
  { label: "Backend & Cloud", items: ["Spring Boot", "REST APIs", "Apache Kafka", "Docker", "CI/CD", "GCP / AWS", "Linux"] },
  { label: "Databases", items: ["MongoDB", "MySQL", "Grafana Loki"] },
  { label: "ML & Data", items: ["PyTorch", "TensorFlow", "Keras", "OpenCV", "Vision Transformers", "CNNs"] },
  { label: "Concepts", items: ["Distributed Systems", "System Design", "Data Pipelines", "SDLC", "Debugging"] },
];

const marqueeItems = [
  "Morgan Stanley", "HERE Technologies", "Bennett University",
  "850+ DSA Problems", "Top 9% LeetCode", "Apache Kafka",
  "Distributed Systems", "ML Engineering", "Google Girl Hackathon",
];

const stackItems = ["Java", "C++", "Python", "Spring Boot", "Apache Kafka", "PyTorch", "TensorFlow", "Docker", "MongoDB", "GCP", "AWS", "Linux", "OpenCV", "Grafana Loki"];

function Marquee({ items, reverse, className }: { items: string[]; reverse?: boolean; className?: string }) {
  const doubled = [...items, ...items];
  return (
    <div className={`marquee-wrap overflow-hidden py-3 ${className ?? ""}`}>
      <div className={reverse ? "marquee-track-reverse" : "marquee-track"}>
        {doubled.map((item, i) => (
          <span key={i} className="inline-flex items-center gap-5 px-5 font-bebas text-lg md:text-xl tracking-widest uppercase">
            {item}
            <span className="text-sm opacity-70">✦</span>
          </span>
        ))}
      </div>
    </div>
  );
}

function SectionTitle({ kicker, a, b }: { kicker: string; a: string; b?: string }) {
  return (
    <div className="mb-14 md:mb-20">
      <Reveal y={20}>
        <span className="font-mono text-[10px] uppercase tracking-[0.4em] text-brand">{kicker}</span>
      </Reveal>
      <h2 className="font-bebas text-6xl md:text-8xl leading-[0.9] mt-2">
        <SplitReveal text={a} onView stagger={0.03} />
        {b && (
          <>
            {" "}
            <SplitReveal text={b} onView stagger={0.03} delay={0.15} className="text-brand" />
          </>
        )}
      </h2>
    </div>
  );
}

/* ───────── Hero decorations (animated SVG) ───────── */

function TerminalCard() {
  const lines = [
    { t: "$ deploy --env prod", c: "text-[#ff7a5c]" },
    { t: "Building artifacts...", c: "text-white/45" },
    { t: "✓ 10,000+ users live", c: "text-green-400" },
    { t: "latency ↓ 28%", c: "text-white/35" },
  ];
  return (
    <div className="rounded-xl bg-[#1a1a1a] border border-white/10 shadow-2xl w-52 font-mono text-[10px] overflow-hidden">
      <div className="bg-[#252525] px-3 py-2 flex gap-1.5 items-center">
        <span className="size-2.5 rounded-full bg-[#ff5f57]" />
        <span className="size-2.5 rounded-full bg-[#febc2e]" />
        <span className="size-2.5 rounded-full bg-[#28c840]" />
        <span className="ml-auto text-white/25 text-[8px]">zsh</span>
      </div>
      <div className="p-3 space-y-1.5">
        {lines.map((l, i) => (
          <div key={i} className={`type-line ${l.c}`} style={{ animationDelay: `${1.2 + i * 0.8}s` }}>
            {l.t}
          </div>
        ))}
        <div className="type-line caret text-white/40" style={{ animationDelay: "4.4s" }}>$</div>
      </div>
    </div>
  );
}

function KafkaNodes() {
  const flows = [
    "M31,30 L61,55", "M31,80 L61,55", "M89,50 L119,30", "M89,60 L119,80",
  ];
  return (
    <svg width="170" height="120" viewBox="0 0 150 110" fill="none">
      <circle cx="20" cy="30" r="11" stroke="#E63620" strokeWidth="1.5" />
      <circle cx="20" cy="80" r="11" stroke="#E63620" strokeWidth="1.5" />
      <circle cx="75" cy="55" r="14" fill="#E63620" fillOpacity="0.12" stroke="#E63620" strokeWidth="1.5">
        <animate attributeName="r" values="14;16;14" dur="2s" repeatCount="indefinite" />
      </circle>
      <circle cx="130" cy="30" r="11" className="stroke-ink/40" strokeWidth="1" />
      <circle cx="130" cy="80" r="11" className="stroke-ink/40" strokeWidth="1" />
      {flows.map((d, i) => (
        <g key={d}>
          <path d={d} stroke="#E63620" strokeWidth="1" strokeOpacity="0.4" />
          <circle r="2.5" fill="#E63620">
            <animateMotion dur="1.6s" begin={`${i * 0.4}s`} repeatCount="indefinite" path={d} />
          </circle>
        </g>
      ))}
      <text x="63" y="58" fill="#E63620" fontSize="6.5" fontFamily="monospace">KAFKA</text>
      <text x="15" y="32" className="fill-ink/50" fontSize="6" fontFamily="monospace">P0</text>
      <text x="15" y="82" className="fill-ink/50" fontSize="6" fontFamily="monospace">P1</text>
    </svg>
  );
}

function CodeCard() {
  const rows: [string, string][] = [
    ["regions", '["IN","EMEA","APAC"]'],
    ["users", "10_000"],
    ["loki", "true"],
  ];
  return (
    <div className="rounded-lg bg-[#1a1a1a] border border-white/10 px-4 py-3 font-mono text-[10px] shadow-2xl w-48">
      <div className="text-white/30 mb-1.5">{"// observability.ts"}</div>
      <div className="type-line" style={{ animationDelay: "1.6s" }}>
        <span className="text-purple-400">const</span> <span className="text-sky-300">platform</span>{" "}
        <span className="text-white/40">=</span> <span className="text-[#ff7a5c]">{"{"}</span>
      </div>
      {rows.map(([k, v], i) => (
        <div key={k} className="ml-3 type-line" style={{ animationDelay: `${2.3 + i * 0.6}s` }}>
          <span className="text-green-300">{k}</span>
          <span className="text-white/40">: </span>
          <span className="text-yellow-300">{v}</span>
        </div>
      ))}
      <div className="type-line caret text-[#ff7a5c]" style={{ animationDelay: "4.2s" }}>{"}"}</div>
    </div>
  );
}

function NeuralNet() {
  const inputs = [20, 50, 80];
  const hidden = [12, 38, 63, 88];
  const outputs = [35, 65];
  return (
    <svg width="150" height="115" viewBox="0 0 130 100" fill="none">
      {inputs.map((a) =>
        hidden.map((b) => (
          <path key={`${a}-${b}`} d={`M22,${a} L58,${b}`} className="stroke-ink/15" strokeWidth="0.6" />
        ))
      )}
      {hidden.map((a) =>
        outputs.map((b) => (
          <path key={`${a}-${b}`} d={`M72,${a} L107,${b}`} stroke="#E63620" strokeOpacity="0.3" strokeWidth="0.6" />
        ))
      )}
      {[["M22,50 L58,38", 0], ["M72,38 L107,35", 0.9], ["M22,20 L58,63", 0.5], ["M72,63 L107,65", 1.4]].map(([d, b]) => (
        <circle key={d as string} r="2" fill="#E63620">
          <animateMotion dur="0.9s" begin={`${b}s`} repeatCount="indefinite" path={d as string} />
        </circle>
      ))}
      {inputs.map((y) => <circle key={y} cx="15" cy={y} r="7" className="fill-paper stroke-ink/40" strokeWidth="0.8" />)}
      {hidden.map((y, i) => (
        <circle key={y} cx="65" cy={y} r="7" className="fill-paper" stroke="#E63620" strokeWidth="1.3">
          <animate attributeName="fill-opacity" values="1;0.3;1" dur="1.8s" begin={`${i * 0.3}s`} repeatCount="indefinite" />
        </circle>
      ))}
      {outputs.map((y) => <circle key={y} cx="115" cy={y} r="8" fill="#E63620" fillOpacity="0.2" stroke="#E63620" strokeWidth="1.3" />)}
      <text x="47" y="99" className="fill-ink/50" fontSize="6" fontFamily="monospace">ViT · CNN</text>
    </svg>
  );
}

/* ───────── Project visuals (animated SVG) ───────── */

function ScanVisual() {
  return (
    <svg viewBox="0 0 400 300" preserveAspectRatio="xMidYMid slice" className="absolute inset-0 w-full h-full">
      <defs>
        <radialGradient id="scanGlow">
          <stop offset="0%" stopColor="#E63620" stopOpacity="0.25" />
          <stop offset="100%" stopColor="#E63620" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="sweepGrad" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#E63620" stopOpacity="0" />
          <stop offset="100%" stopColor="#E63620" stopOpacity="0.45" />
        </linearGradient>
      </defs>
      <circle cx="200" cy="150" r="140" fill="url(#scanGlow)" />
      {[140, 100, 70, 49, 31, 17].map((r, i) => (
        <circle key={r} cx="200" cy="150" r={r} fill="none" stroke={i === 1 ? "#E63620" : "rgba(255,255,255,0.09)"} strokeWidth={i === 1 ? 1.5 : 1} />
      ))}
      <g>
        <path d="M200,150 L200,10 A140,140 0 0 1 321,80 Z" fill="url(#sweepGrad)" />
        <animateTransform attributeName="transform" type="rotate" from="0 200 150" to="360 200 150" dur="4s" repeatCount="indefinite" />
      </g>
      <line x1="200" y1="0" x2="200" y2="300" stroke="rgba(230,54,32,0.15)" />
      <line x1="0" y1="150" x2="400" y2="150" stroke="rgba(230,54,32,0.15)" />
      <circle cx="252" cy="108" r="5" fill="#E63620">
        <animate attributeName="opacity" values="0;0;1;0.2" keyTimes="0;0.1;0.15;1" dur="4s" repeatCount="indefinite" />
      </circle>
      <circle cx="252" cy="108" r="5" fill="none" stroke="#E63620">
        <animate attributeName="r" values="5;22" dur="4s" begin="0.6s" repeatCount="indefinite" />
        <animate attributeName="opacity" values="1;0" dur="4s" begin="0.6s" repeatCount="indefinite" />
      </circle>
      <circle cx="200" cy="150" r="6" fill="#E63620">
        <animate attributeName="r" values="5;8;5" dur="1.6s" repeatCount="indefinite" />
      </circle>
      <text x="22" y="38" fill="rgba(255,255,255,0.5)" fontSize="10" fontFamily="monospace">CT SCAN · ViT + CNN</text>
      <text x="22" y="54" fill="#E63620" fontSize="9" fontFamily="monospace">NODULE DETECTED · conf 0.94</text>
      <text x="22" y="268" fill="rgba(255,255,255,0.25)" fontSize="8" fontFamily="monospace">PyTorch · Mixed Precision · GPU</text>
    </svg>
  );
}

function wavePoints(amp: number, phase: number) {
  return Array.from({ length: 161 }, (_, i) => {
    const x = i * 5;
    const y = 140 + amp * Math.sin((2 * Math.PI * x) / 200 + phase) + amp * 0.45 * Math.sin((2 * Math.PI * x) / 100 + phase * 2);
    return `${x},${y.toFixed(1)}`;
  }).join(" ");
}

function WaveVisual() {
  const emotions = ["HAPPY", "ANGRY", "NEUTRAL", "SAD", "SURPRISE"];
  return (
    <svg viewBox="0 0 400 300" preserveAspectRatio="xMidYMid slice" className="absolute inset-0 w-full h-full">
      <g>
        <polyline points={wavePoints(22, 1)} fill="none" stroke="rgba(255,255,255,0.18)" strokeWidth="1" strokeDasharray="3 4" />
        <animateTransform attributeName="transform" type="translate" from="0 0" to="-400 0" dur="9s" repeatCount="indefinite" />
      </g>
      <g>
        <polyline points={wavePoints(38, 0)} fill="none" stroke="#E63620" strokeWidth="2.2" />
        <animateTransform attributeName="transform" type="translate" from="0 0" to="-400 0" dur="5s" repeatCount="indefinite" />
      </g>
      <line x1="300" y1="70" x2="300" y2="210" stroke="rgba(255,255,255,0.25)" strokeDasharray="2 3" />
      <circle cx="300" cy="140" r="4" fill="#E63620">
        <animate attributeName="cy" values="140;104;160;120;175;140" dur="2.5s" repeatCount="indefinite" />
      </circle>
      {emotions.map((e, i) => (
        <g key={e}>
          <text x={18 + i * 76} y={250} fill="#E63620" fontSize="9" fontFamily="monospace" opacity="0.25">
            {e}
            <animate attributeName="opacity" values="0.25;1;0.25;0.25" keyTimes="0;0.1;0.2;1" dur="5s" begin={`${i}s`} repeatCount="indefinite" />
          </text>
        </g>
      ))}
      <text x="22" y="38" fill="rgba(255,255,255,0.5)" fontSize="10" fontFamily="monospace">REAL-TIME · SUB-SECOND LATENCY</text>
      <text x="22" y="54" fill="#E63620" fontSize="9" fontFamily="monospace">77% ACC · 10K+ SAMPLES</text>
    </svg>
  );
}

function AIVisual() {
  const words = [
    ["summarize", 70, 70], ["extract", 300, 60], ["classify", 330, 160],
    ["distill", 60, 170], ["analyze", 120, 240], ["simplify", 270, 245],
    ["condense", 190, 40], ["refine", 330, 215],
  ] as const;
  return (
    <svg viewBox="0 0 400 300" preserveAspectRatio="xMidYMid slice" className="absolute inset-0 w-full h-full">
      {words.map(([w, x, y], i) => (
        <g key={w}>
          <line x1={x} y1={y - 4} x2="200" y2="150" stroke="#E63620" strokeOpacity="0.35" strokeDasharray="3 5">
            <animate attributeName="stroke-dashoffset" values="16;0" dur="1s" repeatCount="indefinite" />
          </line>
          <text x={x} y={y} textAnchor="middle" fill="white" fontSize={i === 0 ? 16 : 11} fontFamily="monospace" opacity="0.3">
            {w}
            <animate attributeName="opacity" values="0.2;1;0.2" dur="4s" begin={`${i * 0.5}s`} repeatCount="indefinite" />
          </text>
        </g>
      ))}
      <g>
        <circle cx="200" cy="150" r="42" fill="none" stroke="#E63620" strokeOpacity="0.5" strokeDasharray="4 6" />
        <animateTransform attributeName="transform" type="rotate" from="0 200 150" to="360 200 150" dur="12s" repeatCount="indefinite" />
      </g>
      <circle cx="200" cy="150" r="10" fill="none" stroke="#E63620">
        <animate attributeName="r" values="10;40" dur="2s" repeatCount="indefinite" />
        <animate attributeName="opacity" values="1;0" dur="2s" repeatCount="indefinite" />
      </circle>
      <circle cx="200" cy="150" r="9" fill="#E63620" />
      <text x="22" y="268" fill="rgba(255,255,255,0.3)" fontSize="8" fontFamily="monospace">Next.js · OpenAI API · NLP · MongoDB</text>
    </svg>
  );
}

function SatelliteVisual() {
  return (
    <svg viewBox="0 0 400 300" preserveAspectRatio="xMidYMid slice" className="absolute inset-0 w-full h-full">
      {Array.from({ length: 9 }, (_, row) =>
        Array.from({ length: 12 }, (_, col) => {
          const seed = (row * 7 + col * 13) % 11;
          const land = seed % 3 === 0;
          return (
            <rect
              key={`${row}-${col}`}
              x={col * 34 + 2}
              y={row * 34 + 2}
              width="32"
              height="32"
              fill={land ? "rgb(90,140,95)" : "white"}
              opacity={0.04 + (seed / 11) * 0.08}
            >
              {seed === 4 && (
                <animate attributeName="fill" values="white;#E63620;white" dur="3s" begin={`${(row + col) * 0.3}s`} repeatCount="indefinite" />
              )}
            </rect>
          );
        })
      )}
      <rect x={4 * 34 + 2} y={3 * 34 + 2} width="32" height="32" fill="#E63620" fillOpacity="0.55" stroke="#E63620">
        <animate attributeName="fill-opacity" values="0.55;0.15;0.55" dur="1.5s" repeatCount="indefinite" />
      </rect>
      <g>
        <rect x="0" y="0" width="400" height="2" fill="#E63620" opacity="0.8" />
        <rect x="0" y="-30" width="400" height="30" fill="#E63620" opacity="0.08" />
        <animateTransform attributeName="transform" type="translate" values="0 0;0 300;0 0" dur="6s" repeatCount="indefinite" />
      </g>
      <text x="22" y="38" fill="rgba(255,255,255,0.6)" fontSize="10" fontFamily="monospace">SATELLITE IMAGERY · GEE</text>
      <text x="22" y="54" fill="#E63620" fontSize="9" fontFamily="monospace">TensorFlow · PyTorch · GDAL</text>
    </svg>
  );
}

const projectMeta = [
  { visual: <ScanVisual />, category: "Machine Learning · Healthcare" },
  { visual: <WaveVisual />, category: "Real-time CV · Emotion AI" },
  { visual: <AIVisual />, category: "NLP · Full-stack AI" },
  { visual: <SatelliteVisual />, category: "Geospatial · Remote Sensing" },
];

function PillButton({ href, children, solid }: { href: string; children: React.ReactNode; solid?: boolean }) {
  return (
    <Magnetic>
      <a
        href={href}
        target="_blank"
        rel="noreferrer"
        className={`group relative inline-flex overflow-hidden rounded-full px-6 py-3 text-xs uppercase tracking-widest border transition-colors duration-500 ${
          solid ? "bg-brand border-brand text-white" : "border-ink/20 text-ink hover:text-white hover:border-brand"
        }`}
      >
        <span
          className={`absolute inset-0 translate-y-full group-hover:translate-y-0 transition-transform duration-500 [transition-timing-function:cubic-bezier(0.22,1,0.36,1)] ${
            solid ? "bg-ink" : "bg-brand"
          }`}
        />
        <span className={`relative ${solid ? "group-hover:text-paper transition-colors duration-500" : ""}`}>{children}</span>
      </a>
    </Magnetic>
  );
}

export default function Page() {
  const featuredProjects = DATA.projects.slice(0, 4);

  return (
    <MotionProvider>
      <main className="bg-paper text-ink overflow-x-clip">
        <ScrollProgress />
        <Header />

        {/* ── HERO ── */}
        <section id="top" className="grid-bg relative min-h-screen flex flex-col items-center justify-center overflow-hidden pt-24 pb-16">
          <Spotlight />

          <FloatIn delay={0.9} className="absolute top-[14%] left-[6%] hidden md:block">
            <MouseParallax strength={-30}>
              <div className="rotate-[-7deg] animate-float-slow">
                <TerminalCard />
              </div>
            </MouseParallax>
          </FloatIn>
          <FloatIn delay={1.1} className="absolute top-[12%] right-[6%] hidden md:block">
            <MouseParallax strength={25}>
              <div className="rotate-[6deg] animate-float-mid">
                <KafkaNodes />
              </div>
            </MouseParallax>
          </FloatIn>
          <FloatIn delay={1.3} className="absolute bottom-[12%] left-[5%] hidden lg:block">
            <MouseParallax strength={20}>
              <div className="rotate-[8deg] animate-float-mid">
                <CodeCard />
              </div>
            </MouseParallax>
          </FloatIn>
          <FloatIn delay={1.5} className="absolute bottom-[10%] right-[6%] hidden lg:block">
            <MouseParallax strength={-22}>
              <div className="rotate-[-5deg] animate-float-slow">
                <NeuralNet />
              </div>
            </MouseParallax>
          </FloatIn>

          <div className="relative z-10 text-center px-4">
            <FloatIn delay={0.1}>
              <div className="tape-label mb-8">Software Engineering · 2026</div>
            </FloatIn>

            <h1 className="font-bebas leading-[0.85] tracking-tight">
              <div className="text-[17vw] md:text-[14vw] lg:text-[12.5vw]"><SplitReveal text="ENGINEERING" delay={0.25} /></div>
              <div className="text-[17vw] md:text-[14vw] lg:text-[12.5vw] text-brand"><SplitReveal text="PORTFOLIO" delay={0.55} /></div>
            </h1>
            <div className="mx-auto w-40 md:w-64 mt-2">
              <DrawLine delay={1.2} />
            </div>

            <div className="flex items-center justify-center gap-4 mt-6 font-bebas text-4xl md:text-6xl tracking-wide">
              <SplitReveal text="HRITISHA" delay={1.1} stagger={0.05} />
              <span className="text-brand animate-spin-slow inline-block text-2xl md:text-3xl">✦</span>
              <SplitReveal text="SAHOTA" delay={1.3} stagger={0.05} className="text-brand" />
            </div>

            <Reveal delay={1.6} y={20}>
              <p className="mt-6 text-[10px] md:text-xs uppercase tracking-[0.35em] text-ink/50">
                Technology Apprentice @ Morgan Stanley · Bennett University
              </p>
            </Reveal>

            <Reveal delay={1.8} y={20}>
              <div className="flex flex-wrap items-center justify-center gap-3 md:gap-4 mt-10">
                <PillButton href={DATA.contact.social.GitHub.url}>GitHub</PillButton>
                <PillButton href={DATA.contact.social.LinkedIn.url} solid>LinkedIn ↗</PillButton>
                <PillButton href={DATA.contact.social.Leetcode.url}>LeetCode</PillButton>
              </div>
            </Reveal>
          </div>

          <a href="#about" className="absolute bottom-6 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-ink/40 hover:text-brand transition-colors">
            <span className="text-[9px] uppercase tracking-[0.4em]">Scroll</span>
            <span className="bob text-lg">↓</span>
          </a>
        </section>

        <Marquee items={marqueeItems} className="bg-brand text-white -rotate-1 scale-[1.02] relative z-10" />

        {/* ── STATS ── */}
        <section className="bg-paper-2 py-16 md:py-20 border-b border-ink/10">
          <div className="max-w-7xl mx-auto px-6 md:px-12 grid grid-cols-2 md:grid-cols-4 gap-y-10">
            {[
              { el: <CountUp to={10000} suffix="+" />, label: "Global users served" },
              { el: <CountUp to={850} suffix="+" />, label: "DSA problems solved" },
              { el: <CountUp to={9.1} decimals={1} />, label: "CGPA out of 10" },
              { el: <CountUp to={9} prefix="Top " suffix="%" />, label: "LeetCode globally" },
            ].map((s, i) => (
              <Reveal key={s.label} delay={i * 0.1} className="text-center md:border-l first:border-l-0 border-ink/10">
                <div className="font-bebas text-5xl md:text-7xl text-ink">{s.el}</div>
                <div className="text-[10px] uppercase tracking-widest text-ink/50 mt-1">{s.label}</div>
              </Reveal>
            ))}
          </div>
        </section>

        {/* ── ABOUT ── */}
        <section id="about" className="grid-bg py-24 md:py-32 relative overflow-hidden">
          <GhostText text="HRITISHA" className="top-6 left-0" />

          <div className="max-w-7xl mx-auto px-6 md:px-12 relative">
            <div className="grid md:grid-cols-[5fr_7fr] gap-12 md:gap-20 items-start">
              <Reveal className="relative">
                <div className="group relative max-w-xs mx-auto md:mx-0">
                  <div className="absolute inset-0 bg-brand translate-x-3 translate-y-3 transition-transform duration-500 group-hover:translate-x-5 group-hover:translate-y-5" />
                  <div className="relative overflow-hidden aspect-[3/4]">
                    <Image
                      src={DATA.avatarUrl}
                      alt={DATA.name}
                      fill
                      className="object-cover grayscale group-hover:grayscale-0 scale-105 group-hover:scale-100 transition-all duration-700"
                      sizes="320px"
                      priority
                    />
                  </div>
                  <div className="tape-label absolute -bottom-3 -left-3 rotate-[-4deg]">Noida / Mumbai · India</div>
                </div>
              </Reveal>

              <div className="space-y-8 mt-6 md:mt-10">
                <h2 className="font-bebas text-6xl md:text-8xl leading-[0.9]">
                  <SplitReveal text="HI! I'M" onView />{" "}
                  <SplitReveal text="HRITISHA" onView delay={0.2} className="text-brand" />
                </h2>
                <Reveal delay={0.2}>
                  <p className="text-ink/70 text-sm md:text-base leading-relaxed max-w-lg">
                    Technology Apprentice on the Core Observability & Trading Platform Squad at{" "}
                    <span className="text-ink font-semibold">Morgan Stanley</span>, architecting cross-regional
                    Kafka + Grafana Loki observability for 10,000+ global users. CSE student at{" "}
                    <span className="text-ink font-semibold">Bennett University</span> (CGPA 9.1). Builder of
                    ML systems, dancer, pianist, and lifelong problem solver.
                  </p>
                </Reveal>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 pt-6 border-t border-ink/10">
                  <Reveal delay={0.3}>
                    <h3 className="font-bebas text-lg tracking-widest mb-3 text-brand">Experience</h3>
                    <div className="space-y-3">
                      {[
                        { year: "2025 – Now", company: "Morgan Stanley", role: "Technology Apprentice" },
                        { year: "Jun – Jul 25", company: "HERE Technologies", role: "Backend Intern" },
                      ].map((e) => (
                        <div key={e.company} className="border-l-2 border-brand pl-3">
                          <p className="text-[9px] text-ink/45 uppercase tracking-widest">{e.year}</p>
                          <p className="text-xs font-semibold">{e.company}</p>
                          <p className="text-[10px] text-ink/55">{e.role}</p>
                        </div>
                      ))}
                    </div>
                  </Reveal>
                  <Reveal delay={0.4}>
                    <h3 className="font-bebas text-lg tracking-widest mb-3 text-brand">Education</h3>
                    <div className="border-l-2 border-ink/20 pl-3">
                      <p className="text-[9px] text-ink/45 uppercase tracking-widest">2022 – 2026</p>
                      <p className="text-xs font-semibold">Bennett University</p>
                      <p className="text-[10px] text-ink/55">BTech · CSE</p>
                      <p className="text-[10px] mt-1 text-brand font-semibold">CGPA 9.1 / 10.0</p>
                    </div>
                  </Reveal>
                  <Reveal delay={0.5}>
                    <h3 className="font-bebas text-lg tracking-widest mb-3 text-brand">Focus</h3>
                    <ul className="space-y-1.5">
                      {["Backend Systems", "Distributed Infra", "ML Engineering", "DSA / CP", "System Design"].map((f) => (
                        <li key={f} className="text-[11px] text-ink/60 flex items-center gap-1.5">
                          <span className="text-brand">✦</span> {f}
                        </li>
                      ))}
                    </ul>
                  </Reveal>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ── WORK ── */}
        <section id="work" className="py-24 md:py-32 relative overflow-hidden bg-paper-2">
          <GhostText text="EXPERIENCE" className="top-4 right-0" />
          <div className="max-w-7xl mx-auto px-6 md:px-12 relative">
            <SectionTitle kicker="01 — Where I've worked" a="WORK" b="EXPERIENCE" />

            <div className="border-t border-ink/10">
              {DATA.work.map((w, i) => (
                <Reveal key={w.company} delay={i * 0.05} y={30}>
                  <a
                    href={w.href}
                    target="_blank"
                    rel="noreferrer"
                    className="group relative block border-b border-ink/10 py-8 overflow-hidden"
                  >
                    <span className="absolute inset-0 bg-brand origin-bottom scale-y-0 group-hover:scale-y-100 transition-transform duration-500 [transition-timing-function:cubic-bezier(0.22,1,0.36,1)]" />
                    <div className="relative grid md:grid-cols-[180px_1fr_40px] gap-3 md:gap-8 items-start px-2 md:px-4">
                      <span className={`font-bebas text-xl tracking-wide transition-colors duration-500 group-hover:text-white ${i < 2 ? "text-brand" : "text-ink/40"}`}>
                        {w.start} – {w.end}
                      </span>
                      <div className="transition-transform duration-500 group-hover:translate-x-2">
                        <h3 className="font-bebas text-4xl md:text-5xl leading-none transition-colors duration-500 group-hover:text-white">
                          {w.company}
                        </h3>
                        <p className="text-ink/60 text-sm mt-1 transition-colors duration-500 group-hover:text-white/85">{w.title}</p>
                        <p className="text-ink/45 text-xs mt-2 max-w-2xl leading-relaxed line-clamp-2 transition-colors duration-500 group-hover:text-white/75">
                          {w.description}
                        </p>
                      </div>
                      <span className="hidden md:flex size-10 rounded-full border border-ink/20 items-center justify-center text-ink/60 transition-all duration-500 group-hover:rotate-45 group-hover:border-white group-hover:text-white">
                        ↗
                      </span>
                    </div>
                  </a>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        <Marquee items={stackItems} reverse className="bg-ink text-paper" />

        {/* ── PROJECTS ── */}
        <section id="projects" className="bg-paper py-24 md:py-32">
          <div className="max-w-7xl mx-auto px-6 md:px-12">
            <SectionTitle kicker="02 — Things I've built" a="SELECTED" b="PROJECTS" />
          </div>

          <div className="max-w-7xl mx-auto px-4 md:px-12 space-y-10 md:space-y-16">
            {featuredProjects.map((project, i) => {
              const isEven = i % 2 === 0;
              const firstLink = (project.links as readonly { href: string }[])[0];
              const meta = projectMeta[i];
              return (
                <Reveal key={project.title} y={60}>
                  <div className={`group flex flex-col ${isEven ? "md:flex-row" : "md:flex-row-reverse"} border border-ink/10 bg-paper-2 overflow-hidden hover:border-brand/50 transition-colors duration-500`}>
                    <div className="project-visual w-full md:w-[55%] aspect-[4/3] md:aspect-auto md:min-h-[400px]">
                      {meta.visual}
                    </div>
                    <div className="w-full md:w-[45%] p-8 md:p-12 flex flex-col justify-center relative">
                      <span className="absolute top-4 right-6 font-bebas text-8xl text-transparent [-webkit-text-stroke:1px_rgb(var(--ink)/0.12)] transition-all duration-700 group-hover:[-webkit-text-stroke:1px_#E63620] group-hover:-translate-y-2">
                        0{i + 1}
                      </span>
                      <span className="inline-block self-start text-[9px] uppercase tracking-widest border px-2.5 py-1 rounded-full text-ink/55 border-ink/20 mb-5">
                        {meta.category}
                      </span>
                      <h3 className="font-bebas text-4xl md:text-5xl leading-none mb-4 transition-colors duration-500 group-hover:text-brand">
                        {project.title}
                      </h3>
                      <p className="text-ink/60 text-sm leading-relaxed mb-6 max-w-md line-clamp-4">{project.description}</p>
                      <div className="flex flex-wrap gap-2 mb-6">
                        {project.technologies.slice(0, 5).map((t) => (
                          <span key={t} className="text-[9px] uppercase tracking-wider px-2.5 py-1 rounded-full bg-brand/10 text-brand border border-brand/20">
                            {t}
                          </span>
                        ))}
                      </div>
                      {firstLink && (
                        <a
                          href={firstLink.href}
                          target="_blank"
                          rel="noreferrer"
                          className="self-start text-xs uppercase tracking-widest text-ink underline-sweep pb-1 inline-flex items-center gap-2"
                        >
                          View Project <span className="transition-transform duration-500 group-hover:translate-x-1">→</span>
                        </a>
                      )}
                    </div>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </section>

        {/* ── SKILLS ── */}
        <section id="skills" className="grid-bg py-24 md:py-32 relative overflow-hidden">
          <GhostText text="TOOLKIT" className="top-6 left-0" />
          <div className="max-w-7xl mx-auto px-6 md:px-12 relative">
            <SectionTitle kicker="03 — What I work with" a="TECHNICAL" b="SKILLS" />
            <div className="grid sm:grid-cols-2 md:grid-cols-5 gap-10">
              {skillGroups.map((group, gi) => (
                <Reveal key={group.label} delay={gi * 0.08}>
                  <h3 className="font-bebas text-xl tracking-widest mb-4 pb-2 border-b-2 border-brand inline-block">{group.label}</h3>
                  <Stagger className="flex flex-wrap gap-2">
                    {group.items.map((skill) => (
                      <StaggerItem key={skill}>
                        <span className="inline-block text-xs px-3 py-1.5 rounded-full border border-ink/15 bg-paper text-ink/75 cursor-default transition-all duration-300 hover:bg-brand hover:text-white hover:border-brand hover:-translate-y-1 hover:shadow-[0_6px_0_rgb(var(--ink))]">
                          {skill}
                        </span>
                      </StaggerItem>
                    ))}
                  </Stagger>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* ── ACHIEVEMENTS ── */}
        <section className="bg-paper-2 py-24 md:py-32">
          <div className="max-w-7xl mx-auto px-6 md:px-12">
            <SectionTitle kicker="04 — Highlights" a="ACHIEVEMENTS" />
            <div className="grid md:grid-cols-2 gap-6">
              {DATA.achievements.map((a, i) => (
                <Reveal key={a.title} delay={i * 0.15}>
                  <TiltCard className="group relative h-full border border-ink/10 bg-paper p-8 md:p-10 overflow-hidden hover:border-brand transition-colors duration-500">
                    <span className="absolute -right-10 -top-10 size-40 rounded-full bg-brand/10 transition-transform duration-700 group-hover:scale-[3]" />
                    <div className="relative">
                      <div className="size-12 rounded-full flex items-center justify-center mb-6 bg-brand text-white transition-transform duration-500 group-hover:rotate-[360deg]">
                        {a.icon === "trophy" ? "🏆" : "</>"}
                      </div>
                      <h3 className="font-bebas text-3xl md:text-4xl mb-3">{a.title}</h3>
                      <p className="text-ink/60 text-sm leading-relaxed">{a.description}</p>
                    </div>
                  </TiltCard>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        <Marquee
          items={["Get in Touch", "Open to Opportunities", "Full-time Roles", "Collaborations", "Let's Build"]}
          className="bg-brand text-white rotate-1 scale-[1.02] relative z-10"
        />

        {/* ── CONTACT ── */}
        <section id="contact" className="grid-bg py-32 md:py-40 relative overflow-hidden">
          <Spotlight />
          <GhostText text="CONTACT" className="bottom-0 left-0" />
          <div className="max-w-7xl mx-auto px-6 md:px-12 relative text-center">
            <Reveal y={20}>
              <span className="font-mono text-[10px] tracking-[0.5em] uppercase text-brand">05 — Say hello</span>
            </Reveal>
            <h2 className="font-bebas text-[15vw] md:text-[9vw] leading-[0.85] my-8">
              <SplitReveal text="LET'S BUILD" onView />
              <br />
              <SplitReveal text="SOMETHING" onView delay={0.25} className="text-brand" />
            </h2>

            <Reveal delay={0.3}>
              <a
                href={`mailto:${DATA.contact.email}`}
                className="inline-block font-bebas text-2xl md:text-5xl tracking-wider text-ink/75 hover:text-ink underline-sweep pb-1 transition-colors"
              >
                {DATA.contact.email}
              </a>
            </Reveal>

            <Reveal delay={0.4}>
              <div className="flex flex-wrap items-center justify-center gap-3 md:gap-4 mt-12">
                {Object.values(DATA.contact.social)
                  .filter((s) => s.navbar)
                  .map((s) => (
                    <PillButton key={s.name} href={s.url}>{s.name}</PillButton>
                  ))}
              </div>
            </Reveal>

            <div className="mt-24 pt-8 border-t border-ink/10 flex flex-col sm:flex-row gap-3 items-center justify-between text-ink/40">
              <span className="font-bebas text-sm tracking-widest">Hritisha Sahota · 2026</span>
              <a href="#top" className="font-bebas text-sm tracking-widest text-brand hover:-translate-y-1 transition-transform">
                Back to top ↑
              </a>
              <span className="text-xs">Built with Next.js & Framer Motion</span>
            </div>
          </div>
        </section>
      </main>
    </MotionProvider>
  );
}
