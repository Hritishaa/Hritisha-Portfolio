import { Toolkit } from "@/components/editorial/bento";
import { CopyEmail, LocalClock } from "@/components/editorial/contact";
import { Cursor } from "@/components/editorial/cursor";
import { Experience } from "@/components/editorial/experience";
import { Header } from "@/components/editorial/header";
import {
  CountUp,
  DrawLine,
  FloatIn,
  GhostText,
  HeroIn,
  Magnetic,
  MotionProvider,
  MouseParallax,
  Reveal,
  RotatingWords,
  ScrollHighlight,
  ScrollProgress,
  SplitReveal,
  Spotlight,
  TiltCard,
  VelocityMarquee,
} from "@/components/editorial/motion";
import { Preloader } from "@/components/editorial/preloader";
import { ProjectsReel } from "@/components/editorial/projects";
import { CertStrip } from "@/components/editorial/recognition";
import { CodeCard, KafkaNodes, NeuralNet, TerminalCard } from "@/components/editorial/visuals";
import { DATA } from "@/data/resume";
import Image from "next/image";

const marqueeItems = [
  "Morgan Stanley", "HERE Technologies", "Bennett University",
  "850+ DSA Problems", "Top 9% LeetCode", "Apache Kafka",
  "Distributed Systems", "ML Engineering", "Google Girl Hackathon",
];

const stackItems = ["Java", "C++", "Python", "Spring Boot", "Apache Kafka", "PyTorch", "TensorFlow", "Docker", "MongoDB", "GCP", "AWS", "Linux", "OpenCV", "Grafana Loki"];

const socials = Object.values(DATA.contact.social)
  .filter((s) => s.navbar)
  .map((s) => ({ name: s.name, url: s.url, handle: s.url.replace(/\/$/, "").split("/").pop() ?? "" }));

function SectionTitle({ kicker, a, b, aside }: { kicker: string; a: string; b?: string; aside?: string }) {
  return (
    <div className="mb-14 md:mb-20 flex flex-col md:flex-row md:items-end md:justify-between gap-6">
      <div>
        <Reveal y={20}>
          <span className="font-mono text-[10px] uppercase tracking-[0.4em] text-brand">{kicker}</span>
        </Reveal>
        <h2 className="font-bebas text-6xl md:text-8xl lg:text-9xl leading-[0.88] mt-2">
          <SplitReveal text={a} onView stagger={0.03} />
          {b && (
            <>
              {" "}
              <SplitReveal text={b} onView stagger={0.03} delay={0.15} className="text-brand" />
            </>
          )}
        </h2>
      </div>
      {aside && (
        <Reveal delay={0.2} y={20}>
          <p className="max-w-xs text-sm text-ink/55 leading-relaxed md:text-right">{aside}</p>
        </Reveal>
      )}
    </div>
  );
}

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

export default function EditorialPage() {
  return (
    <MotionProvider>
      <Preloader />
      <Cursor />
      <div className="grain" aria-hidden />
      <main className="bg-paper text-ink overflow-x-clip">
        <ScrollProgress />
        <Header socials={socials} email={DATA.contact.email} />

        {/* ── HERO ── */}
        <section id="top" className="grid-bg relative min-h-[100svh] flex flex-col overflow-hidden pt-24 md:pt-28 pb-8 px-5 md:px-10">
          <Spotlight />

          <FloatIn delay={0.7} className="absolute top-[18%] left-[4%] hidden md:block">
            <MouseParallax strength={-30}>
              <div className="rotate-[-7deg] animate-float-slow">
                <TerminalCard />
              </div>
            </MouseParallax>
          </FloatIn>
          <FloatIn delay={0.85} className="absolute top-[16%] right-[5%] hidden md:block">
            <MouseParallax strength={25}>
              <div className="rotate-[6deg] animate-float-mid">
                <KafkaNodes />
              </div>
            </MouseParallax>
          </FloatIn>
          <FloatIn delay={1} className="absolute bottom-[16%] left-[4%] hidden xl:block">
            <MouseParallax strength={20}>
              <div className="rotate-[8deg] animate-float-mid">
                <CodeCard />
              </div>
            </MouseParallax>
          </FloatIn>
          <FloatIn delay={1.15} className="absolute bottom-[15%] right-[5%] hidden xl:block">
            <MouseParallax strength={-22}>
              <div className="rotate-[-5deg] animate-float-slow">
                <NeuralNet />
              </div>
            </MouseParallax>
          </FloatIn>

          {/* Meta row */}
          <HeroIn delay={0.1} className="relative z-10 flex items-center justify-between gap-4 font-mono text-[10px] uppercase tracking-[0.25em] text-ink/55">
            <span className="inline-flex items-center gap-2 rounded-full border border-ink/15 bg-paper/60 backdrop-blur px-3 py-1.5">
              <span className="size-1.5 rounded-full bg-green-500 pulse-dot" />
              {DATA.status}
            </span>
            <span className="hidden sm:inline">
              {DATA.location} · <LocalClock />
            </span>
          </HeroIn>

          {/* Headline */}
          <div className="relative z-10 flex-1 flex flex-col items-center justify-center text-center py-10">
            <HeroIn delay={0.05}>
              <div className="tape-label mb-6 md:mb-8">Software Engineer · Backend &amp; ML</div>
            </HeroIn>

            <h1 className="font-bebas leading-[0.85] tracking-tight text-[22vw] sm:text-[17vw] lg:text-[10.5vw]" aria-label={DATA.name}>
              <span className="block lg:inline">
                <SplitReveal text="HRITISHA" delay={0.1} stagger={0.045} />
              </span>
              <span className="hidden lg:inline">&nbsp;</span>
              <span className="block lg:inline">
                <SplitReveal text="SAHOTA" delay={0.3} stagger={0.045} className="text-brand" />
              </span>
            </h1>

            <div className="mx-auto w-40 md:w-72 mt-4">
              <DrawLine delay={0.9} />
            </div>

            <HeroIn delay={0.9} className="mt-6 text-base md:text-2xl text-ink/65 font-light">
              Software engineer working on{" "}
              <RotatingWords words={DATA.roles} className="font-medium text-ink border-b-2 border-brand" />
            </HeroIn>
          </div>

          {/* Bottom row */}
          <HeroIn delay={1.2} className="relative z-10 grid grid-cols-1 md:grid-cols-[1fr_auto_1fr] items-end gap-6">
            <p className="hidden md:block text-[10px] uppercase tracking-[0.3em] text-ink/50 leading-relaxed">
              Technology Apprentice
              <br />
              <span className="text-ink">@ Morgan Stanley</span>
            </p>
            <div className="flex flex-wrap items-center justify-center gap-3">
              <PillButton href={DATA.contact.social.GitHub.url}>GitHub</PillButton>
              <PillButton href={DATA.contact.social.LinkedIn.url} solid>
                LinkedIn ↗
              </PillButton>
              <PillButton href={DATA.contact.social.Leetcode.url}>LeetCode</PillButton>
            </div>
            <a href="#about" className="hidden md:flex justify-end items-center gap-3 text-[10px] uppercase tracking-[0.3em] text-ink/50 hover:text-brand transition-colors">
              Scroll to explore
              <span className="size-9 rounded-full border border-ink/20 grid place-items-center bob">↓</span>
            </a>
          </HeroIn>
        </section>

        <VelocityMarquee items={marqueeItems} baseVelocity={-2.5} className="bg-brand text-white -rotate-1 scale-[1.02] relative z-10" />

        {/* ── STATS ── */}
        <section className="bg-paper-2 py-16 md:py-20 border-b border-ink/10">
          <div className="max-w-7xl mx-auto px-6 md:px-12 grid grid-cols-2 md:grid-cols-4 gap-y-10">
            {DATA.stats.map((s, i) => (
              <Reveal key={s.label} delay={i * 0.1} className="text-center md:border-l first:border-l-0 border-ink/10">
                <div className="font-bebas text-5xl md:text-7xl text-ink">
                  <CountUp to={s.value} decimals={s.decimals} prefix={s.prefix} suffix={s.suffix} />
                </div>
                <div className="text-[10px] uppercase tracking-widest text-ink/50 mt-1">{s.label}</div>
              </Reveal>
            ))}
          </div>
        </section>

        {/* ── ABOUT ── */}
        <section id="about" className="grid-bg py-24 md:py-36 relative overflow-hidden">
          <GhostText text="ABOUT" className="top-6 left-0" />
          <div className="max-w-7xl mx-auto px-6 md:px-12 relative grid md:grid-cols-[4fr_8fr] gap-14 md:gap-20 items-start">
            <div className="md:sticky md:top-28">
              <Reveal>
                <div className="group relative max-w-[300px] mx-auto md:mx-0">
                  <div className="absolute inset-0 bg-brand translate-x-3 translate-y-3 rounded-2xl transition-transform duration-500 group-hover:translate-x-5 group-hover:translate-y-5" />
                  <div className="relative overflow-hidden aspect-[3/4] rounded-2xl">
                    <Image
                      src={DATA.avatarUrl}
                      alt={DATA.name}
                      fill
                      className="object-cover grayscale group-hover:grayscale-0 scale-105 group-hover:scale-100 transition-all duration-700"
                      sizes="300px"
                    />
                  </div>
                  <div className="tape-label absolute -bottom-3 -left-3 rotate-[-4deg]">Noida / Mumbai · India</div>
                </div>
              </Reveal>
            </div>

            <div>
              <Reveal y={20}>
                <span className="font-mono text-[10px] uppercase tracking-[0.4em] text-brand">01 — About</span>
              </Reveal>
              <ScrollHighlight
                text={DATA.manifesto}
                accent={["Morgan", "Stanley's"]}
                className="mt-6 text-[1.4rem] leading-[1.35] md:text-[2.1rem] md:leading-[1.25] font-normal tracking-tight"
              />

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 mt-16 pt-8 border-t border-ink/15">
                <Reveal delay={0.1}>
                  <h3 className="font-mono text-[10px] uppercase tracking-[0.3em] text-ink/45 mb-3">Education</h3>
                  <p className="font-bebas text-2xl leading-none">Bennett University</p>
                  <p className="text-xs text-ink/55 mt-1">BTech · CSE · 2022 – 2026</p>
                  <p className="text-xs mt-2 text-brand font-semibold">CGPA 9.1 / 10.0</p>
                </Reveal>
                <Reveal delay={0.2}>
                  <h3 className="font-mono text-[10px] uppercase tracking-[0.3em] text-ink/45 mb-3">Focus</h3>
                  <ul className="space-y-1">
                    {["Backend Systems", "Distributed Infra", "ML Engineering", "System Design"].map((f) => (
                      <li key={f} className="text-sm text-ink/70 flex items-center gap-2">
                        <span className="text-brand text-[10px]">✦</span> {f}
                      </li>
                    ))}
                  </ul>
                </Reveal>
                <Reveal delay={0.3}>
                  <h3 className="font-mono text-[10px] uppercase tracking-[0.3em] text-ink/45 mb-3">Outside work</h3>
                  <p className="text-sm text-ink/70">{DATA.outsideWork}</p>
                  <p className="text-xs text-ink/45 mt-3">Based in {DATA.location}</p>
                </Reveal>
              </div>
            </div>
          </div>
        </section>

        {/* ── WORK ── */}
        <section id="work" className="py-24 md:py-32 relative overflow-hidden bg-paper-2">
          <GhostText text="EXPERIENCE" className="top-4 right-0" />
          <div className="max-w-7xl mx-auto px-6 md:px-12 relative">
            <SectionTitle kicker="02 — Where I've worked" a="WORK" b="EXPERIENCE" aside="Tap a role to open it. Two engineering roles, plus leadership on campus." />
            <Experience items={DATA.work} />
          </div>
        </section>

        {/* ── PROJECTS (pinned horizontal reel) ── */}
        <ProjectsReel projects={DATA.projects} github={DATA.contact.social.GitHub.url} />

        <VelocityMarquee items={stackItems} baseVelocity={2} className="bg-paper-2 text-ink border-y border-ink/10" />

        {/* ── SKILLS ── */}
        <section id="skills" className="grid-bg py-24 md:py-32 relative overflow-hidden">
          <GhostText text="TOOLKIT" className="top-6 left-0" />
          <div className="max-w-7xl mx-auto px-6 md:px-12 relative">
            <SectionTitle kicker="04 — What I work with" a="THE" b="TOOLKIT" aside="From Kafka partitions to Vision Transformers. The tools I reach for and how they fit together." />
            <Toolkit leetcode={DATA.leetcode} />
          </div>
        </section>

        {/* ── RECOGNITION ── */}
        <section className="bg-paper-2 py-24 md:py-32 overflow-hidden">
          <div className="max-w-7xl mx-auto px-6 md:px-12">
            <SectionTitle kicker="✦ — Highlights" a="RECOGNITION" />
            <div className="grid md:grid-cols-2 gap-5">
              {DATA.achievements.map((a, i) => (
                <Reveal key={a.title} delay={i * 0.15}>
                  <TiltCard className="group relative h-full rounded-2xl border border-ink/10 bg-paper p-8 md:p-10 overflow-hidden hover:border-brand transition-colors duration-500">
                    <span className="absolute -right-10 -top-10 size-40 rounded-full bg-brand/10 transition-transform duration-700 group-hover:scale-[3]" />
                    <div className="relative">
                      <div className="size-12 rounded-full flex items-center justify-center mb-6 bg-brand text-white transition-transform duration-700 group-hover:rotate-[360deg]">
                        {a.icon === "trophy" ? (
                          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                            <path d="M8 21h8M12 17v4M7 4h10v5a5 5 0 0 1-10 0V4zM17 5h3v2a3 3 0 0 1-3 3M7 5H4v2a3 3 0 0 0 3 3" />
                          </svg>
                        ) : (
                          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                            <path d="m8 6-6 6 6 6M16 6l6 6-6 6" />
                          </svg>
                        )}
                      </div>
                      <h3 className="font-bebas text-3xl md:text-4xl mb-3">{a.title}</h3>
                      <p className="text-ink/60 text-sm leading-relaxed">{a.description}</p>
                    </div>
                  </TiltCard>
                </Reveal>
              ))}
            </div>

            <div className="flex items-end justify-between mt-20 mb-8">
              <h3 className="font-bebas text-4xl md:text-5xl leading-none">
                Certificates <span className="text-brand">&amp;</span> Hackathons
              </h3>
              <span className="font-mono text-[10px] uppercase tracking-[0.3em] text-ink/45">Drag ↔</span>
            </div>
            <CertStrip items={DATA.hackathons} />
          </div>
        </section>

        <VelocityMarquee
          items={["Backend Engineering", "Distributed Systems", "Observability", "Machine Learning", "Open to SDE Roles 2026"]}
          baseVelocity={-2.5}
          className="bg-brand text-white rotate-1 scale-[1.02] relative z-10"
        />

        {/* ── CONTACT ── */}
        <section id="contact" className="grid-bg py-24 md:py-32 relative overflow-hidden">
          <Spotlight />
          <GhostText text="CONTACT" className="bottom-0 left-0" />
          <div className="max-w-7xl mx-auto px-6 md:px-12 relative grid lg:grid-cols-[5fr_6fr] gap-14 lg:gap-20 items-start">
            <div>
              <Reveal y={20}>
                <span className="font-mono text-[10px] tracking-[0.4em] uppercase text-brand">05 — Contact</span>
              </Reveal>
              <h2 className="font-bebas text-7xl md:text-8xl lg:text-9xl leading-[0.88] mt-3">
                <SplitReveal text="GET IN" onView stagger={0.03} />
                <br />
                <SplitReveal text="TOUCH" onView stagger={0.03} delay={0.15} className="text-brand" />
              </h2>
              <Reveal delay={0.2}>
                <p className="mt-6 max-w-md text-sm md:text-base text-ink/60 leading-relaxed">
                  Open to full-time software engineering roles from 2026, and happy to talk about backend, observability
                  or machine learning work. Email is the quickest way to reach me.
                </p>
              </Reveal>
              <Reveal delay={0.3} className="mt-8 inline-flex items-center gap-2 rounded-full border border-ink/15 bg-paper/70 px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.25em] text-ink/60">
                <span className="size-1.5 rounded-full bg-green-500 pulse-dot" />
                {DATA.status}
              </Reveal>
            </div>

            <Reveal delay={0.15}>
              <div className="rounded-2xl border border-ink/10 bg-paper/80 backdrop-blur-sm">
                <div className="p-6 md:p-8 border-b border-ink/10">
                  <p className="font-mono text-[10px] uppercase tracking-[0.3em] text-ink/45 mb-3">Email</p>
                  <CopyEmail email={DATA.contact.email} />
                </div>
                {socials.map((s) => (
                  <a
                    key={s.name}
                    href={s.url}
                    target="_blank"
                    rel="noreferrer"
                    className="group flex items-center justify-between gap-4 px-6 md:px-8 py-5 border-b border-ink/10 hover:bg-ink/[0.03] transition-colors"
                  >
                    <span className="font-bebas text-3xl leading-none transition-transform duration-500 group-hover:translate-x-1 group-hover:text-brand">
                      {s.name}
                    </span>
                    <span className="flex items-center gap-4">
                      <span className="hidden sm:inline font-mono text-xs text-ink/45">@{s.handle}</span>
                      <span className="size-9 rounded-full border border-ink/20 grid place-items-center text-sm transition-all duration-500 group-hover:rotate-45 group-hover:border-brand group-hover:bg-brand group-hover:text-white">
                        ↗
                      </span>
                    </span>
                  </a>
                ))}
                <div className="px-6 md:px-8 py-5 flex flex-wrap items-center justify-between gap-x-6 gap-y-2 font-mono text-[10px] uppercase tracking-[0.25em] text-ink/50">
                  <span>{DATA.location}</span>
                  <span>
                    Local time · <LocalClock />
                  </span>
                </div>
              </div>
            </Reveal>
          </div>
        </section>

        {/* ── FOOTER ── */}
        <footer className="bg-ink text-paper">
          <div className="max-w-7xl mx-auto px-6 md:px-12 py-14 grid gap-10 md:grid-cols-[2fr_1fr_1fr]">
            <div>
              <a href="#top" className="font-bebas text-3xl tracking-widest">
                H<span className="text-brand">✦</span>S
              </a>
              <p className="mt-3 text-sm text-paper/60 max-w-xs leading-relaxed">
                Software engineer working on backend systems, observability and applied machine learning.
              </p>
            </div>
            <nav aria-label="Footer">
              <p className="font-mono text-[10px] uppercase tracking-[0.3em] text-paper/40 mb-4">Sections</p>
              <ul className="space-y-2 text-sm">
                {["About", "Work", "Projects", "Skills", "Contact"].map((l) => (
                  <li key={l}>
                    <a href={`#${l.toLowerCase()}`} className="text-paper/75 hover:text-brand transition-colors">
                      {l}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
            <div>
              <p className="font-mono text-[10px] uppercase tracking-[0.3em] text-paper/40 mb-4">Elsewhere</p>
              <ul className="space-y-2 text-sm">
                {socials.map((s) => (
                  <li key={s.name}>
                    <a href={s.url} target="_blank" rel="noreferrer" className="text-paper/75 hover:text-brand transition-colors">
                      {s.name} ↗
                    </a>
                  </li>
                ))}
                <li>
                  <a href={`mailto:${DATA.contact.email}`} className="text-paper/75 hover:text-brand transition-colors">
                    Email ↗
                  </a>
                </li>
              </ul>
            </div>
          </div>
          <div className="max-w-7xl mx-auto px-6 md:px-12 py-6 border-t border-paper/10 flex flex-col sm:flex-row gap-3 items-center justify-between text-xs text-paper/45">
            <span>© 2026 {DATA.name}</span>
            <a href="#top" className="uppercase tracking-[0.25em] text-[10px] hover:text-brand transition-colors">
              Back to top ↑
            </a>
          </div>
        </footer>
      </main>
    </MotionProvider>
  );
}
