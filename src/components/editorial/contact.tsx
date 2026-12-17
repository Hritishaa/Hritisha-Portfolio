"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useState } from "react";
import { EASE } from "./motion";

/** Email row with copy-to-clipboard and open-in-mail actions. */
export function CopyEmail({ email }: { email: string }) {
  const [copied, setCopied] = useState(false);
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      window.location.href = `mailto:${email}`;
    }
  };
  return (
    <div className="flex flex-col gap-4">
      <a href={`mailto:${email}`} className="text-xl md:text-3xl font-medium tracking-tight text-ink hover:text-brand transition-colors whitespace-nowrap">
        {email}
      </a>
      <div className="flex items-center gap-2 shrink-0">
        <button
          type="button"
          onClick={copy}
          aria-label={`Copy ${email} to clipboard`}
          className="relative inline-grid overflow-hidden rounded-full border border-ink/20 px-4 py-2 text-[10px] uppercase tracking-[0.2em] hover:border-brand hover:text-brand transition-colors"
        >
          <AnimatePresence initial={false}>
            <motion.span
              key={copied ? "copied" : "copy"}
              initial={{ y: "120%" }}
              animate={{ y: "0%" }}
              exit={{ y: "-120%" }}
              transition={{ duration: 0.4, ease: EASE }}
              className="[grid-area:1/1] whitespace-nowrap"
            >
              {copied ? "Copied ✓" : "Copy"}
            </motion.span>
          </AnimatePresence>
        </button>
        <a
          href={`mailto:${email}`}
          className="rounded-full bg-ink text-paper px-4 py-2 text-[10px] uppercase tracking-[0.2em] hover:bg-brand hover:text-white transition-colors"
        >
          Write ↗
        </a>
      </div>
    </div>
  );
}

/** Live local time for a timezone. Renders a placeholder on the server. */
export function LocalClock({ timeZone = "Asia/Kolkata", label = "IST" }: { timeZone?: string; label?: string }) {
  const [now, setNow] = useState<string | null>(null);
  useEffect(() => {
    const fmt = new Intl.DateTimeFormat("en-GB", { hour: "2-digit", minute: "2-digit", timeZone, hour12: false });
    const tick = () => setNow(fmt.format(new Date()));
    tick();
    const id = setInterval(tick, 10000);
    return () => clearInterval(id);
  }, [timeZone]);
  return (
    <span className="tabular-nums">
      {now ?? "--:--"} {label}
    </span>
  );
}
