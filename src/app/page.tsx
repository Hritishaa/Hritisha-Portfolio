import { AIVisual, SatelliteVisual, ScanVisual, WaveVisual } from "@/components/editorial/visuals";
import { CertificateFan } from "@/components/studio/certificates";
import { ContactCard, FooterLine } from "@/components/studio/contact";
import { Dock, TopBar } from "@/components/studio/dock";
import { ExperienceStory } from "@/components/studio/experience";
import { Ide, type IdeFile } from "@/components/studio/ide";
import { DynamicIsland } from "@/components/studio/island";
import { PortfolioHead } from "@/components/studio/primitives";
import { ProfileBento } from "@/components/studio/profile";
import { ProjectGrid, type Project } from "@/components/studio/projects";
import { DATA } from "@/data/resume";
import type { ReactNode } from "react";

const socials = Object.values(DATA.contact.social)
  .filter((s) => s.navbar)
  .map((s) => ({
    name: s.name === "Leetcode" ? "LeetCode" : s.name,
    url: s.url,
    handle: s.url.replace(/\/$/, "").split("/").pop() ?? "",
  }));

const [lung, moodsync, sumart, satellite] = DATA.projects;
const firstLink = (p: (typeof DATA.projects)[number]) => (p.links as readonly { href: string }[])[0]?.href;

const projects: Project[] = [
  {
    title: lung.title,
    category: "Machine learning · Medical imaging",
    year: "2025",
    summary: "Hybrid Vision Transformer and CNN models for detecting lung cancer in high-resolution medical images.",
    description: lung.description,
    stack: lung.technologies,
    facts: [
      { label: "Architecture", value: "ViT + CNN" },
      { label: "Optimised for", value: "Inference" },
    ],
    visual: <ScanVisual />,
  },
  {
    title: moodsync.title,
    category: "Computer vision · Real-time",
    summary: "Real-time emotion recognition from images, at 77% accuracy with sub-second latency.",
    description: moodsync.description,
    stack: moodsync.technologies,
    facts: [
      { label: "Images processed", value: "10K+" },
      { label: "Accuracy", value: "77%" },
    ],
    href: firstLink(moodsync),
    visual: <WaveVisual />,
  },
  {
    title: sumart.title,
    category: "NLP · Full-stack",
    year: "2023",
    summary: "An article summariser built with Next.js, TypeScript and the OpenAI API.",
    description:
      "Built an article summariser on Next.js and TypeScript that calls the OpenAI API for concise summaries. Summaries are stored in MongoDB, and usage is charted with Chart.js.",
    stack: ["Next.js", "TypeScript", "OpenAI API", "MongoDB", "Tailwind CSS", "Chart.js"],
    facts: [],
    visual: <AIVisual />,
  },
  {
    title: satellite.title,
    category: "Geospatial · Remote sensing",
    year: "2023",
    summary: "Classifying satellite imagery for geospatial analysis with deep learning models.",
    description:
      "Trained TensorFlow and PyTorch models to classify satellite imagery for geospatial applications. Prepared and processed the imagery with GDAL, scikit-image and Google Earth Engine, and visualised results with Folium and Matplotlib.",
    stack: ["TensorFlow", "PyTorch", "OpenCV", "GDAL", "Earth Engine", "Folium"],
    facts: [],
    href: firstLink(satellite),
    visual: <SatelliteVisual />,
  },
];

const ideFiles: IdeFile[] = [
  {
    name: "languages.ts",
    code: `// What I write day to day, and in contests
export const languages = [
  "Java",        // services and Spring Boot
  "C++",         // data structures and algorithms
  "Python",      // ML pipelines and tooling
  "SQL",
  "TypeScript",
  "JavaScript",
] as const;`,
  },
  {
    name: "backend.ts",
    code: `export const backend = {
  frameworks: ["Spring Boot", "REST APIs"],
  streaming: ["Apache Kafka"],
  observability: ["Fluent Bit", "Grafana Loki", "logs · traces · metrics"],
  cloud: ["AWS", "GCP"],
  delivery: ["Docker", "Jenkins", "CI/CD", "Linux"],
};`,
  },
  {
    name: "data.ts",
    code: `export const data = {
  databases: ["MySQL", "MongoDB"],
  logs: ["Fluent Bit", "Grafana Loki"],
  // trade and telemetry events, every day
  volume: "millions of events",
};`,
  },
  {
    name: "ml.ts",
    code: `export const ml = {
  frameworks: ["PyTorch", "TensorFlow", "Keras"],
  models: ["Vision Transformers", "CNNs"],
  vision: ["OpenCV"],
  focus: ["data pipelines", "inference latency"],
};`,
  },
  {
    name: "practices.md",
    code: `# Concepts I work with

- Distributed systems and system design
- Data pipelines and event streaming
- Observability: logs, dashboards, alerting
- The full SDLC, from design to production
- Debugging production issues across regions`,
  },
];

const terminal = [
  { cmd: "cat focus.txt", out: ["backend systems · distributed infrastructure · applied ML"] },
  { cmd: "leetcode --stats", out: ["1000+ problems solved", "peak rating 1587 · top 9% globally"] },
  { cmd: "whoami", out: ["associate engineer @ morgan stanley · mumbai"] },
];

function Block({ id, children, className = "" }: { id: string; children: ReactNode; className?: string }) {
  return (
    <section id={id} className={`scroll-mt-6 py-14 md:py-20 ${className}`}>
      <div className="mx-auto max-w-6xl px-5 md:px-8">{children}</div>
    </section>
  );
}

export default function Page() {
  const [ms] = DATA.work;
  const school = DATA.education[0];
  const certs = DATA.hackathons.map((h) => {
    const link = (h.links as readonly { href: string }[])[0]?.href;
    return {
      title: h.title,
      description: h.description,
      image: h.image,
      dates: h.dates,
      link: link && !link.includes("github.com/justinmichaud") ? link : undefined,
    };
  });

  return (
    <main className="font-satoshi min-h-screen bg-s-bg font-medium text-s-fg antialiased selection:bg-[#cd1c18]/30">
      <DynamicIsland />
      <TopBar name={DATA.name} location={DATA.location} />

      <section id="about" className="scroll-mt-6 pb-10 pt-8 md:pt-10">
        <div className="mx-auto max-w-6xl px-5 md:px-8">
          <ProfileBento
            name={DATA.name}
            avatar={DATA.avatarUrl}
            bio="Backend and machine learning engineer. I build global observability for trading platforms at Morgan Stanley, where I work full time after a year as a technology apprentice."
            location={DATA.location}
            email={DATA.contact.email}
            socials={socials}
            current={{
              company: ms.company,
              title: "Associate Engineer",
              team: "Global observability · Order Pulse",
              start: ms.start,
            }}
            education={{ school: school.school, degree: "BTech, Computer Science", start: school.start, end: school.end, cgpa: "9.1" }}
            leetcode={{ solved: "1000+", peak: DATA.leetcode.peak, contest: DATA.leetcode.contest }}
          />
        </div>
      </section>

      <Block id="work">
        <PortfolioHead index="01" label="Projects" title="Selected projects" note="Open a project to read the full case study." />
        <ProjectGrid projects={projects} />
      </Block>

      <Block id="experience">
        <PortfolioHead index="02" label="Experience" title="Where I've worked" note="Engineering roles first, then leadership and campus roles." />
        <ExperienceStory engineering={DATA.work.slice(0, 3)} other={DATA.work.slice(3)} />
      </Block>

      <Block id="skills">
        <PortfolioHead index="03" label="Skills" title="Skills and tools" note="Open a file in the editor to look around." />
        <Ide files={ideFiles} terminal={terminal} />
      </Block>

      <Block id="certificates">
        <PortfolioHead index="04" label="Certificates" title="Certificates and achievements" />
        <CertificateFan certs={certs} achievements={[...DATA.achievements]} />
      </Block>

      <Block id="contact">
        <PortfolioHead index="05" label="Contact" title="Get in touch" />
        <ContactCard email={DATA.contact.email} socials={socials} />
      </Block>

      <FooterLine name={DATA.name} />
      <Dock socials={socials} email={DATA.contact.email} />
    </main>
  );
}
