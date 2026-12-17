"use client";

import { Icons } from "@/components/icons";
import { ArrowUpRight, Copy } from "lucide-react";
import { copyText, type Social } from "./nav";
import { BlurIn } from "./primitives";

export function ContactCard({ email, socials }: { email: string; socials: Social[] }) {
  const brand = (n: string) =>
    n === "GitHub" ? <Icons.github className="size-4" /> : n === "LinkedIn" ? <Icons.linkedin className="size-4" /> : <Icons.leetcode className="size-4" />;

  return (
    <BlurIn>
      <div className="bezel">
        <div className="bezel-inner grid overflow-hidden md:grid-cols-[1.3fr_1fr]">
          <div className="relative p-7 md:p-10">
            <div className="pointer-events-none absolute -left-16 -top-20 h-64 w-96 rounded-full bg-[radial-gradient(closest-side,rgba(205,28,24,0.16),transparent)]" />
            <p className="relative max-w-md text-[15px] leading-relaxed text-s-mute">
              I&apos;m always happy to talk about observability, distributed systems or machine learning, or to compare notes on a
              hard problem. Email is the quickest way to reach me.
            </p>
            <div className="relative mt-7 flex flex-wrap items-center gap-2 rounded-2xl border s-hairline bg-s-line/[0.03] p-2 pl-4">
              <a href={`mailto:${email}`} className="mr-auto truncate text-[15px] font-medium text-s-fg hover:text-[#e8452f] transition-colors">
                {email}
              </a>
              <button
                type="button"
                onClick={() => copyText(email, "Email copied to clipboard")}
                className="btn-ghost inline-flex h-9 items-center gap-1.5 rounded-[10px] px-3 text-[13px] font-medium text-s-fg"
              >
                <Copy className="size-3.5" /> Copy
              </button>
              <a href={`mailto:${email}`} className="btn-gloss inline-flex h-9 items-center gap-1.5 rounded-[10px] px-3.5 text-[13px] font-medium">
                Write <ArrowUpRight className="size-3.5" />
              </a>
            </div>
          </div>

          <ul className="divide-y divide-s-line/[0.07] border-t s-hairline md:border-l md:border-t-0">
            {socials.map((s) => (
              <li key={s.name}>
                <a href={s.url} target="_blank" rel="noreferrer" className="group flex items-center gap-4 px-6 py-5 transition-colors hover:bg-s-line/[0.03] md:px-8">
                  <span className="inline-flex size-9 items-center justify-center rounded-[10px] border s-hairline text-s-fg">{brand(s.name)}</span>
                  <span className="min-w-0 flex-1">
                    <span className="block text-[14px] font-medium text-s-fg">{s.name}</span>
                    <span className="block truncate font-mono text-[11px] text-s-mute">@{s.handle}</span>
                  </span>
                  <ArrowUpRight className="size-4 text-s-mute transition-all group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[#e8452f]" />
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </BlurIn>
  );
}

export function FooterLine({ name }: { name: string }) {
  return (
    <footer className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-2 px-5 pb-32 pt-10 text-[12px] text-s-mute sm:flex-row md:px-8">
      <span>© 2026 {name}</span>
      <span>Built with Next.js and Tailwind CSS</span>
    </footer>
  );
}
