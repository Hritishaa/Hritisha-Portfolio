import { DATA } from "@/data/resume";
import Image from "next/image";

const BRAND = "#E63620";

const skillGroups = [
  { label: "Languages", items: ["Java", "C++", "Python", "SQL", "JavaScript", "TypeScript"] },
  { label: "Backend & Cloud", items: ["Spring Boot", "REST APIs", "Apache Kafka", "Docker", "CI/CD", "GCP / AWS", "Linux"] },
  { label: "Databases", items: ["MongoDB", "MySQL", "Grafana Loki"] },
  { label: "ML & Data", items: ["PyTorch", "TensorFlow", "Keras", "OpenCV", "Vision Transformers (ViT)", "CNNs"] },
  { label: "Concepts", items: ["Distributed Systems", "System Design", "Data Pipelines", "SDLC", "Debugging"] },
];

const marqueeItems = [
  "Morgan Stanley", "HERE Technologies", "Bennett University",
  "850+ DSA Problems", "Top 9% LeetCode", "Apache Kafka",
  "Distributed Systems", "ML Engineering", "Google Girl Hackathon",
];

function MarqueeItems({ items, reverse }: { items: string[]; reverse?: boolean }) {
  const doubled = [...items, ...items, ...items, ...items];
  return (
    <div className="overflow-hidden">
      <div className={reverse ? "marquee-track-reverse" : "marquee-track"}>
        {doubled.map((item, i) => (
          <span key={i} className="inline-flex items-center gap-3 px-5 font-bebas text-sm tracking-widest uppercase">
            {item}
            <span className="text-[#E63620] text-base">◆</span>
          </span>
        ))}
      </div>
    </div>
  );
}

/* ── Floating hero decorations ── */
function TerminalCard() {
  return (
    <div className="rounded-xl bg-[#1a1a1a] border border-white/8 shadow-2xl w-48 font-mono text-[9px] overflow-hidden">
      <div className="bg-[#252525] px-3 py-2 flex gap-1.5 items-center">
        <span className="size-2.5 rounded-full bg-[#ff5f57]" />
        <span className="size-2.5 rounded-full bg-[#febc2e]" />
        <span className="size-2.5 rounded-full bg-[#28c840]" />
      </div>
      <div className="p-3 space-y-1.5">
        <div className="text-[#E63620]">$ deploy --env prod</div>
        <div className="text-white/40">Building artifacts...</div>
        <div className="text-green-400">✓ 10,000+ users live</div>
        <div className="text-white/25">uptime: 99.9%  latency: 28ms↓</div>
      </div>
    </div>
  );
}

function KafkaNodes() {
  return (
    <svg width="150" height="110" viewBox="0 0 150 110" fill="none" xmlns="http://www.w3.org/2000/svg">
      <circle cx="20" cy="30" r="11" stroke="#E63620" strokeWidth="1.5" />
      <circle cx="20" cy="80" r="11" stroke="#E63620" strokeWidth="1.5" />
      <circle cx="75" cy="55" r="14" fill="#E63620" fillOpacity="0.12" stroke="#E63620" strokeWidth="1.5" />
      <circle cx="130" cy="30" r="11" stroke="white" strokeWidth="0.8" strokeOpacity="0.25" />
      <circle cx="130" cy="80" r="11" stroke="white" strokeWidth="0.8" strokeOpacity="0.25" />
      <line x1="31" y1="30" x2="61" y2="55" stroke="#E63620" strokeWidth="1" strokeOpacity="0.5" />
      <line x1="31" y1="80" x2="61" y2="55" stroke="#E63620" strokeWidth="1" strokeOpacity="0.5" />
      <line x1="89" y1="50" x2="119" y2="30" stroke="white" strokeWidth="0.8" strokeOpacity="0.2" />
      <line x1="89" y1="60" x2="119" y2="80" stroke="white" strokeWidth="0.8" strokeOpacity="0.2" />
      <text x="62" y="59" fill="#E63620" fontSize="7" fontFamily="monospace">KAFKA</text>
      <text x="5" y="58" fill="rgba(255,255,255,0.3)" fontSize="6" fontFamily="monospace">P0</text>
      <text x="5" y="84" fill="rgba(255,255,255,0.3)" fontSize="6" fontFamily="monospace">P1</text>
    </svg>
  );
}

function CodeCard() {
  return (
    <div className="rounded-lg bg-[#1a1a1a] border border-white/8 px-4 py-3 font-mono text-[9px] shadow-2xl w-44">
      <div className="text-white/25 mb-1.5">{"// observability service"}</div>
      <div>
        <span className="text-purple-400">const</span>{" "}
        <span className="text-sky-300">platform</span>{" "}
        <span className="text-white/40">=</span>{" "}
        <span className="text-[#E63620]">{"{"}</span>
      </div>
      <div className="ml-3">
        <span className="text-green-300">regions</span>:{" "}
        <span className="text-yellow-300">[&quot;IN&quot;, &quot;EMEA&quot;, &quot;APAC&quot;]</span>,
      </div>
      <div className="ml-3">
        <span className="text-green-300">users</span>:{" "}
        <span className="text-yellow-300">10_000</span>,
      </div>
      <div className="ml-3">
        <span className="text-green-300">loki</span>:{" "}
        <span className="text-sky-300">true</span>
      </div>
      <div className="text-[#E63620]">{"}"}</div>
    </div>
  );
}

function NeuralNet() {
  return (
    <svg width="130" height="100" viewBox="0 0 130 100" fill="none" xmlns="http://www.w3.org/2000/svg">
      <circle cx="15" cy="20" r="7" stroke="white" strokeWidth="0.8" strokeOpacity="0.3" />
      <circle cx="15" cy="50" r="7" stroke="white" strokeWidth="0.8" strokeOpacity="0.3" />
      <circle cx="15" cy="80" r="7" stroke="white" strokeWidth="0.8" strokeOpacity="0.3" />
      <circle cx="65" cy="12" r="7" stroke="#E63620" strokeWidth="1.5" />
      <circle cx="65" cy="38" r="8" fill="#E63620" fillOpacity="0.2" stroke="#E63620" strokeWidth="1.5" />
      <circle cx="65" cy="63" r="7" stroke="#E63620" strokeWidth="1.5" />
      <circle cx="65" cy="88" r="7" stroke="#E63620" strokeWidth="1.5" />
      <circle cx="115" cy="35" r="8" fill="#E63620" fillOpacity="0.15" stroke="#E63620" strokeWidth="1.5" />
      <circle cx="115" cy="65" r="8" stroke="#E63620" strokeWidth="1" strokeOpacity="0.5" />
      <line x1="22" y1="20" x2="58" y2="12" stroke="rgba(230,54,32,0.25)" strokeWidth="0.8" />
      <line x1="22" y1="50" x2="58" y2="38" stroke="rgba(230,54,32,0.5)" strokeWidth="0.8" />
      <line x1="22" y1="80" x2="58" y2="63" stroke="rgba(230,54,32,0.25)" strokeWidth="0.8" />
      <line x1="22" y1="20" x2="58" y2="38" stroke="rgba(230,54,32,0.15)" strokeWidth="0.5" />
      <line x1="73" y1="38" x2="107" y2="35" stroke="#E63620" strokeWidth="1" strokeOpacity="0.6" />
      <line x1="73" y1="63" x2="107" y2="65" stroke="#E63620" strokeWidth="1" strokeOpacity="0.4" />
      <text x="45" y="97" fill="rgba(255,255,255,0.3)" fontSize="6" fontFamily="monospace">ViT · CNN</text>
    </svg>
  );
}

/* ── Project visual panels ── */
function ScanVisual() {
  return (
    <svg width="100%" height="100%" viewBox="0 0 400 300" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
      <rect width="400" height="300" fill="#0d0d0d" />
      {[1, 0.7, 0.5, 0.35, 0.22, 0.12].map((r, i) => (
        <circle key={i} cx="200" cy="150" r={r * 140} fill="none" stroke={i === 1 ? "#E63620" : "rgba(255,255,255,0.08)"} strokeWidth={i === 1 ? "1.5" : "1"} />
      ))}
      <circle cx="200" cy="150" r="8" fill="#E63620" fillOpacity="0.8" />
      <line x1="200" y1="0" x2="200" y2="300" stroke="rgba(230,54,32,0.15)" strokeWidth="1" />
      <line x1="0" y1="150" x2="400" y2="150" stroke="rgba(230,54,32,0.15)" strokeWidth="1" />
      <text x="12" y="20" fill="rgba(255,255,255,0.4)" fontSize="10" fontFamily="monospace">CT SCAN · ViT+CNN</text>
      <text x="12" y="38" fill="#E63620" fontSize="9" fontFamily="monospace">AUC: 0.943 · Acc: 94.1%</text>
      <text x="12" y="286" fill="rgba(255,255,255,0.2)" fontSize="8" fontFamily="monospace">PyTorch · Mixed Precision · GPU Optimized</text>
    </svg>
  );
}

function WaveVisual() {
  const pts = Array.from({ length: 60 }, (_, i) => {
    const x = (i / 59) * 400;
    const y = 150 + Math.sin(i * 0.4) * 40 * Math.sin(i * 0.1) + Math.sin(i * 0.8) * 20;
    return `${x},${y}`;
  }).join(" ");
  return (
    <svg width="100%" height="100%" viewBox="0 0 400 300" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
      <rect width="400" height="300" fill="#0d0d0d" />
      <polyline points={pts} fill="none" stroke="#E63620" strokeWidth="2" strokeOpacity="0.9" />
      {["HAPPY", "ANGRY", "NEUTRAL", "SAD", "SURPRISE"].map((e, i) => (
        <text key={e} x={16 + i * 74} y={240} fill={i === 0 ? "#E63620" : "rgba(255,255,255,0.3)"} fontSize="8" fontFamily="monospace">{e}</text>
      ))}
      <text x="12" y="20" fill="rgba(255,255,255,0.4)" fontSize="10" fontFamily="monospace">REAL-TIME · SUB-SECOND LATENCY</text>
      <text x="12" y="38" fill="#E63620" fontSize="9" fontFamily="monospace">77% ACC · 10K+ TRAINING SAMPLES</text>
    </svg>
  );
}

function SatelliteVisual() {
  return (
    <svg width="100%" height="100%" viewBox="0 0 400 300" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
      <rect width="400" height="300" fill="#0d0d0d" />
      {Array.from({ length: 8 }, (_, row) =>
        Array.from({ length: 11 }, (_, col) => (
          <rect
            key={`${row}-${col}`}
            x={col * 36 + 2}
            y={row * 36 + 2}
            width="34"
            height="34"
            fill={`rgba(${row === 2 && col === 7 ? "80,120,80" : "255,255,255"},${(((row * 7 + col * 13) % 9) / 9) * 0.08 + 0.03})`}
            stroke="rgba(255,255,255,0.05)"
            strokeWidth="0.5"
          />
        ))
      )}
      <rect x={4 * 36 + 2} y={3 * 36 + 2} width="34" height="34" fill="rgba(230,54,32,0.5)" stroke="#E63620" strokeWidth="1" />
      <text x="12" y="20" fill="rgba(255,255,255,0.4)" fontSize="10" fontFamily="monospace">SATELLITE IMAGERY · GEE</text>
      <text x="12" y="38" fill="#E63620" fontSize="9" fontFamily="monospace">TensorFlow · PyTorch · GDAL · Folium</text>
    </svg>
  );
}

function AIVisual() {
  return (
    <svg width="100%" height="100%" viewBox="0 0 400 300" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
      <rect width="400" height="300" fill="#0d0d0d" />
      {["summarize", "extract", "classify", "distill", "analyze", "simplify", "condense", "refine"].map((word, i) => (
        <text
          key={word}
          x={30 + (i % 3) * 120 + Math.sin(i) * 15}
          y={60 + Math.floor(i / 3) * 60 + Math.cos(i) * 10}
          fill={i === 0 ? "#E63620" : `rgba(255,255,255,${0.1 + (i % 4) * 0.08})`}
          fontSize={i === 0 ? "18" : "11"}
          fontFamily="monospace"
          transform={`rotate(${(i % 3 - 1) * 5}, ${30 + (i % 3) * 120}, ${60 + Math.floor(i / 3) * 60})`}
        >{word}</text>
      ))}
      <circle cx="200" cy="150" r="40" fill="none" stroke="#E63620" strokeWidth="1" strokeOpacity="0.3" strokeDasharray="4 4" />
      <circle cx="200" cy="150" r="6" fill="#E63620" />
      <text x="12" y="275" fill="rgba(255,255,255,0.3)" fontSize="8" fontFamily="monospace">Next.js · OpenAI API · NLP · MongoDB</text>
    </svg>
  );
}

export default function Page() {
  const featuredProjects = DATA.projects.slice(0, 4);

  return (
    <main className="bg-[#111111] text-white">

      {/* ── TOP BAR ── */}
      <header className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-4 sm:px-6 md:px-10 py-4 bg-[#111111]/85 backdrop-blur-md border-b border-white/5">
        <span className="font-bebas text-sm tracking-widest opacity-50 uppercase">
          <span className="sm:hidden">HS</span>
          <span className="hidden sm:inline">Hritisha · Software Engineer</span>
        </span>
        <div className="hidden sm:flex gap-2 items-center">
          <span className="size-2.5 rounded-full bg-[#E63620]" />
          <span className="size-2.5 rounded-full bg-yellow-400" />
          <span className="size-2.5 rounded-full bg-green-400" />
        </div>
        <nav className="flex items-center gap-4 sm:gap-6">
          {["About", "Work", "Projects", "Contact"].map((s) => (
            <a
              key={s}
              href={`#${s.toLowerCase()}`}
              className="text-xs uppercase tracking-widest text-white/40 hover:text-white transition-colors"
            >
              {s}
            </a>
          ))}
        </nav>
      </header>

      {/* ── HERO ── */}
      <section className="grid-bg relative min-h-screen flex flex-col items-center justify-center overflow-hidden pt-20">

        {/* Floating decorations */}
        <div className="absolute top-[12%] left-[7%] rotate-[-7deg] animate-float-slow opacity-80 hidden md:block">
          <TerminalCard />
        </div>
        <div className="absolute top-[8%] right-[7%] rotate-[6deg] animate-float-mid opacity-70 hidden md:block">
          <KafkaNodes />
        </div>
        <div className="absolute bottom-[16%] left-[6%] rotate-[9deg] animate-float-slow [animation-delay:1s] opacity-70 hidden lg:block">
          <CodeCard />
        </div>
        <div className="absolute bottom-[12%] right-[7%] rotate-[-5deg] animate-float-mid [animation-delay:2s] opacity-65 hidden lg:block">
          <NeuralNet />
        </div>

        {/* Center content */}
        <div className="relative z-10 text-center px-4">
          <div className="tape-label inline-block mb-6 rotate-[-1deg]">
            Software Engineering · 2026
          </div>

          <h1 className="font-bebas leading-none tracking-tight">
            <span className="block text-[18vw] md:text-[16vw] lg:text-[14vw] text-white">
              Engineering
            </span>
            <span className="block text-[18vw] md:text-[16vw] lg:text-[14vw]" style={{ color: BRAND }}>
              Portfolio
            </span>
          </h1>

          <div className="flex flex-wrap items-center justify-center gap-4 mt-4">
            <span className="font-bebas text-[8vw] md:text-5xl text-white/90 tracking-wide">
              Hritisha
            </span>
            <span className="text-white/20 font-bebas text-5xl hidden md:block">·</span>
            <span className="font-bebas text-[8vw] md:text-5xl tracking-wide" style={{ color: BRAND }}>
              Sahota
            </span>
          </div>

          <p className="mt-6 text-xs uppercase tracking-[0.3em] text-white/35">
            Morgan Stanley · Bennett University · Mumbai / Noida, India
          </p>

          <div className="flex items-center justify-center gap-6 mt-10">
            <a
              href={DATA.contact.social.GitHub.url}
              target="_blank"
              rel="noreferrer"
              className="text-xs uppercase tracking-widest text-white/40 hover:text-white border border-white/10 hover:border-white/40 px-5 py-2.5 transition-all"
            >
              GitHub
            </a>
            <a
              href={DATA.contact.social.LinkedIn.url}
              target="_blank"
              rel="noreferrer"
              className="text-xs uppercase tracking-widest px-5 py-2.5 transition-all"
              style={{ background: BRAND, color: "white" }}
            >
              LinkedIn
            </a>
            <a
              href={DATA.contact.social.Leetcode.url}
              target="_blank"
              rel="noreferrer"
              className="text-xs uppercase tracking-widest text-white/40 hover:text-white border border-white/10 hover:border-white/40 px-5 py-2.5 transition-all"
            >
              LeetCode
            </a>
          </div>
        </div>

        {/* Scroll hint */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-white/25">
          <span className="text-[9px] uppercase tracking-[0.4em]">Scroll</span>
          <span className="text-lg">↓</span>
        </div>
      </section>

      {/* ── MARQUEE 1 — dark band ── */}
      <div className="bg-[#E63620] py-3 border-y border-[#c42d1a]">
        <MarqueeItems items={marqueeItems} />
      </div>

      {/* ── ABOUT ── */}
      <section id="about" className="grid-bg py-24 md:py-32 relative overflow-hidden">
        <span className="ghost-text top-8 left-0 select-none">HRITISHA</span>

        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <div className="grid md:grid-cols-[5fr_7fr] gap-12 md:gap-20 items-start">

            {/* Left — Photo */}
            <div className="relative">
              <div
                className="relative overflow-hidden rounded-sm aspect-[3/4] max-w-xs mx-auto md:mx-0"
                style={{ boxShadow: `6px 6px 0 ${BRAND}, 12px 12px 0 rgba(230,54,32,0.2)` }}
              >
                <Image
                  src={DATA.avatarUrl}
                  alt={DATA.name}
                  fill
                  className="object-cover grayscale"
                  sizes="320px"
                />
                {/* Red overlay stripe */}
                <div className="absolute bottom-0 left-0 right-0 h-16 bg-gradient-to-t from-[#E63620]/60 to-transparent" />
              </div>
              <div className="tape-label mt-4 inline-block">
                Noida / Mumbai · India
              </div>
            </div>

            {/* Right — About text + columns */}
            <div className="space-y-8 mt-4 md:mt-14">
              <div>
                <h2 className="font-bebas text-5xl md:text-7xl leading-tight">
                  Hi! I&apos;m{" "}
                  <span style={{ color: BRAND }}>Hritisha</span>
                </h2>
                <p className="mt-4 text-white/60 text-sm leading-relaxed max-w-lg">
                  Technology Apprentice on the Core Observability & Trading Platform Squad at{" "}
                  <span className="text-white/90">Morgan Stanley</span>, architecting cross-regional
                  Kafka + Grafana Loki observability for 10,000+ global users. CSE student at{" "}
                  <span className="text-white/90">Bennett University</span> (CGPA 9.1). Builder of
                  ML systems, dancer, pianist, and lifelong problem solver.
                </p>
              </div>

              <div className="grid grid-cols-3 gap-6 pt-4 border-t border-white/8">
                {/* Experience col */}
                <div>
                  <h3 className="font-bebas text-sm tracking-widest mb-3" style={{ color: BRAND }}>Experience</h3>
                  <div className="space-y-3">
                    {[
                      { year: "2025–NOW", company: "Morgan Stanley", role: "Technology Apprentice" },
                      { year: "Jun–Jul 25", company: "HERE Tech", role: "Backend Intern" },
                    ].map((e) => (
                      <div key={e.company} className="border-l-2 pl-3" style={{ borderColor: BRAND }}>
                        <p className="text-[9px] text-white/35 uppercase tracking-widest">{e.year}</p>
                        <p className="text-xs font-semibold text-white/90">{e.company}</p>
                        <p className="text-[10px] text-white/45">{e.role}</p>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Education col */}
                <div>
                  <h3 className="font-bebas text-sm tracking-widest mb-3" style={{ color: BRAND }}>Education</h3>
                  <div className="border-l-2 pl-3 border-white/15">
                    <p className="text-[9px] text-white/35 uppercase tracking-widest">2022–2026</p>
                    <p className="text-xs font-semibold text-white/90">Bennett University</p>
                    <p className="text-[10px] text-white/45">BTech · CSE</p>
                    <p className="text-[10px] mt-1" style={{ color: BRAND }}>CGPA 9.1 / 10.0</p>
                  </div>
                </div>

                {/* Focus col */}
                <div>
                  <h3 className="font-bebas text-sm tracking-widest mb-3" style={{ color: BRAND }}>Focus</h3>
                  <ul className="space-y-1.5">
                    {["Backend Systems", "Distributed Infra", "ML Engineering", "DSA / CP", "System Design"].map((f) => (
                      <li key={f} className="text-[10px] text-white/50 flex items-center gap-1.5">
                        <span style={{ color: BRAND }}>•</span> {f}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── WORK EXPERIENCE ── */}
      <section id="work" className="py-20 md:py-28 relative overflow-hidden bg-[#0e0e0e]">
        <span className="ghost-text top-4 right-0 select-none" style={{ right: 0 }}>EXPERIENCE</span>

        <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
          <div className="flex items-baseline gap-6 mb-14">
            <h2 className="font-bebas text-5xl md:text-7xl">Work</h2>
            <span className="font-bebas text-5xl md:text-7xl" style={{ color: BRAND }}>Experience</span>
          </div>

          <div className="space-y-0 divide-y divide-white/8">
            {DATA.work.map((w, i) => (
              <div
                key={w.company}
                className="py-7 grid md:grid-cols-[160px_1fr_auto] gap-4 md:gap-8 items-start group"
              >
                <div>
                  <span className="font-bebas text-xl tracking-wide" style={{ color: i < 2 ? BRAND : "rgba(255,255,255,0.3)" }}>
                    {w.start}–{w.end ?? "NOW"}
                  </span>
                </div>
                <div>
                  <h3 className="font-bebas text-3xl md:text-4xl leading-tight group-hover:text-[#E63620] transition-colors">
                    {w.company}
                  </h3>
                  <p className="text-white/50 text-sm mt-1">{w.title}</p>
                  {w.description && (
                    <p className="text-white/35 text-xs mt-2 max-w-xl leading-relaxed">
                      {w.description.split("\n")[0]}
                    </p>
                  )}
                </div>
                {w.href && (
                  <a
                    href={w.href}
                    target="_blank"
                    rel="noreferrer"
                    className="text-xs uppercase tracking-widest text-white/25 hover:text-white/70 transition-colors mt-1"
                  >
                    ↗
                  </a>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── MARQUEE 2 — white/light band ── */}
      <div className="bg-white/5 py-3 border-y border-white/8 overflow-hidden">
        <MarqueeItems items={["Java", "C++", "Python", "Spring Boot", "Apache Kafka", "PyTorch", "TensorFlow", "Docker", "MongoDB", "GCP", "AWS", "Linux", "OpenCV", "CNNs"]} reverse />
      </div>

      {/* ── PROJECTS ── */}
      <section id="projects" className="bg-[#111111]">
        <div className="max-w-7xl mx-auto px-6 md:px-12 pt-24 pb-10">
          <div className="flex items-baseline gap-5 mb-16">
            <span className="font-bebas text-sm tracking-[0.5em] uppercase" style={{ color: BRAND }}>Selected</span>
            <h2 className="font-bebas text-5xl md:text-7xl">Projects</h2>
          </div>
        </div>

        {featuredProjects.map((project, i) => {
          const isEven = i % 2 === 0;
          const firstLink = (project.links as readonly { href: string }[])[0];
          const visuals = [<ScanVisual key={0} />, <WaveVisual key={1} />, <AIVisual key={2} />, <SatelliteVisual key={3} />];
          const categories = ["Machine Learning · Healthcare", "Real-time CV · Emotion AI", "NLP · Full-stack AI", "Geospatial · Remote Sensing"];

          return (
            <div
              key={project.title}
              className={`flex flex-col ${isEven ? "md:flex-row" : "md:flex-row-reverse"} min-h-[380px] border-t border-white/8`}
            >
              {/* Visual panel */}
              <div className="project-visual w-full md:w-[55%] min-h-[260px] md:min-h-0">
                {visuals[i]}
              </div>

              {/* Text panel */}
              <div className={`w-full md:w-[45%] p-8 md:p-12 flex flex-col justify-center bg-[#111111] ${isEven ? "md:border-l" : "md:border-r"} border-white/8`}>
                <div className="flex items-center gap-4 mb-4">
                  <span className="inline-block text-[9px] uppercase tracking-widest border px-2.5 py-1 rounded-sm text-white/40 border-white/15">
                    {categories[i]}
                  </span>
                </div>
                <div className="font-bebas text-sm mb-2 opacity-30">0{i + 1}</div>
                <h3 className="font-bebas text-3xl md:text-5xl leading-tight mb-4 hover:text-[#E63620] transition-colors">
                  {project.title}
                </h3>
                <p className="text-white/50 text-xs leading-relaxed mb-5 max-w-sm">
                  {project.description.slice(0, 180)}
                  {project.description.length > 180 ? "…" : ""}
                </p>
                <div className="flex flex-wrap gap-2 mb-6">
                  {project.technologies.slice(0, 5).map((t) => (
                    <span
                      key={t}
                      className="text-[9px] uppercase tracking-wider px-2 py-1 rounded-sm"
                      style={{ background: "rgba(230,54,32,0.1)", color: "#E63620", border: "1px solid rgba(230,54,32,0.2)" }}
                    >
                      {t}
                    </span>
                  ))}
                </div>
                {firstLink && (
                  <a
                    href={firstLink.href}
                    target="_blank"
                    rel="noreferrer"
                    className="text-xs uppercase tracking-widest text-white/40 hover:text-white transition-colors inline-flex items-center gap-2 group"
                  >
                    View Project
                    <span className="group-hover:translate-x-1 transition-transform">→</span>
                  </a>
                )}
              </div>
            </div>
          );
        })}
      </section>

      {/* ── SKILLS ── */}
      <section id="skills" className="grid-bg py-24 md:py-32 relative overflow-hidden">
        <span className="ghost-text top-6 left-0">SKILLS</span>

        <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
          <div className="flex items-baseline gap-5 mb-16">
            <h2 className="font-bebas text-5xl md:text-7xl">Technical</h2>
            <span className="font-bebas text-5xl md:text-7xl" style={{ color: BRAND }}>Skills</span>
          </div>

          <div className="grid md:grid-cols-5 gap-8">
            {skillGroups.map((group) => (
              <div key={group.label}>
                <h3 className="font-bebas text-sm tracking-widest mb-4 pb-2 border-b border-white/10" style={{ color: BRAND }}>
                  {group.label}
                </h3>
                <ul className="space-y-2">
                  {group.items.map((skill) => (
                    <li key={skill} className="text-xs text-white/55 flex items-center gap-2">
                      <span className="size-1 rounded-full flex-shrink-0" style={{ background: BRAND }} />
                      {skill}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── ACHIEVEMENTS ── */}
      <section className="bg-[#0e0e0e] py-20 md:py-28">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <div className="flex items-baseline gap-5 mb-14">
            <h2 className="font-bebas text-5xl md:text-7xl">Achievements</h2>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            {DATA.achievements.map((a) => (
              <div
                key={a.title}
                className="border border-white/8 p-7 rounded-sm group hover:border-[#E63620]/40 transition-colors"
              >
                <div
                  className="size-10 rounded-sm flex items-center justify-center mb-5"
                  style={{ background: "rgba(230,54,32,0.1)", border: "1px solid rgba(230,54,32,0.2)" }}
                >
                  {a.icon === "trophy" ? (
                    <svg className="size-5" fill="none" stroke="#E63620" strokeWidth="1.5" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M16.5 18.75h-9m9 0a3 3 0 0 1 3 3h-15a3 3 0 0 1 3-3m9 0v-3.375c0-.621-.503-1.125-1.125-1.125h-.871M7.5 18.75v-3.375c0-.621.504-1.125 1.125-1.125h.872m5.007 0H9.497m5.007 0a7.454 7.454 0 0 1-.982-3.172M9.497 14.25a7.454 7.454 0 0 0 .981-3.172M5.25 4.236c-.982.143-1.954.317-2.916.52A6.003 6.003 0 0 0 7.73 9.728M5.25 4.236V4.5c0 2.108.966 3.99 2.48 5.228M5.25 4.236V2.721C7.456 2.41 9.71 2.25 12 2.25c2.291 0 4.545.16 6.75.47v1.516M7.73 9.728a6.726 6.726 0 0 0 2.748 1.35m8.272-6.842V4.5c0 2.108-.966 3.99-2.48 5.228m2.48-5.492a46.32 46.32 0 0 1 2.916.52 6.003 6.003 0 0 1-5.395 4.972m0 0a6.726 6.726 0 0 1-2.749 1.35m0 0a6.772 6.772 0 0 1-3.044 0" />
                    </svg>
                  ) : (
                    <svg className="size-5" fill="none" stroke="#E63620" strokeWidth="1.5" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M17.25 6.75 22.5 12l-5.25 5.25m-10.5 0L1.5 12l5.25-5.25m7.5-3-4.5 16.5" />
                    </svg>
                  )}
                </div>
                <h3 className="font-bebas text-2xl md:text-3xl mb-3 group-hover:text-[#E63620] transition-colors">
                  {a.title}
                </h3>
                <p className="text-white/45 text-xs leading-relaxed">{a.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── MARQUEE 3 — dark band before contact ── */}
      <div className="bg-[#E63620] py-3 overflow-hidden">
        <MarqueeItems items={["Get in Touch", "Open to Opportunities", "Full-time Roles", "Internships", "Collaborations", "Let's Build"]} />
      </div>

      {/* ── CONTACT ── */}
      <section id="contact" className="grid-bg py-32 md:py-40 relative overflow-hidden">
        <span className="ghost-text bottom-0 left-0 select-none">CONTACT</span>

        <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10 text-center">
          <span className="font-bebas text-sm tracking-[0.5em] uppercase mb-4 block" style={{ color: BRAND }}>
            Say Hello
          </span>
          <h2 className="font-bebas text-[12vw] md:text-[8vw] leading-none mb-10">
            Let&apos;s Build
            <br />
            <span style={{ color: BRAND }}>Something</span>
          </h2>

          <a
            href={`mailto:${DATA.contact.email}`}
            className="inline-block font-bebas text-2xl md:text-4xl tracking-widest text-white/60 hover:text-white underline-offset-4 hover:underline transition-all"
          >
            {DATA.contact.email}
          </a>

          <div className="flex items-center justify-center gap-8 mt-12">
            {Object.values(DATA.contact.social)
              .filter((s) => s.navbar)
              .map((s) => (
                <a
                  key={s.name}
                  href={s.url}
                  target="_blank"
                  rel="noreferrer"
                  className="text-xs uppercase tracking-widest text-white/30 hover:text-white transition-colors"
                >
                  {s.name}
                </a>
              ))}
          </div>

          <div className="mt-16 pt-8 border-t border-white/8 flex items-center justify-between">
            <span className="font-bebas text-sm text-white/20 tracking-widest">
              Hritisha Sahota · 2026
            </span>
            <span className="font-bebas text-sm tracking-widest" style={{ color: BRAND }}>
              HS
            </span>
            <span className="text-white/20 text-xs">
              Built with Next.js
            </span>
          </div>
        </div>
      </section>

    </main>
  );
}
