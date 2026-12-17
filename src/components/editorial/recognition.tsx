"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { useRef } from "react";
import { EASE } from "./motion";

type Cert = { title: string; description: string; image?: string };

/** Horizontally draggable strip of certificates and hackathons (mouse or touch). */
export function CertStrip({ items }: { items: readonly Cert[] }) {
  const bounds = useRef<HTMLDivElement>(null);
  return (
    <div ref={bounds} className="relative overflow-hidden -mx-6 md:-mx-12 px-6 md:px-12" data-cursor="drag">
      <motion.div
        drag="x"
        dragConstraints={bounds}
        dragElastic={0.12}
        dragTransition={{ power: 0.25, timeConstant: 260 }}
        className="flex gap-5 w-max cursor-grab active:cursor-grabbing pb-2"
      >
        {items.map((c, i) => (
          <motion.article
            key={c.title}
            initial={{ opacity: 0, x: 60 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.06, duration: 0.7, ease: EASE }}
            className="group w-[260px] md:w-[300px] shrink-0 rounded-2xl border border-ink/10 bg-paper overflow-hidden select-none"
          >
            <div className="relative h-40 md:h-44 bg-white overflow-hidden">
              {c.image ? (
                <Image
                  src={c.image}
                  alt={c.title}
                  fill
                  sizes="300px"
                  draggable={false}
                  className="object-contain p-5 transition-transform duration-700 group-hover:scale-105 pointer-events-none"
                />
              ) : (
                <div className="absolute inset-0 grid place-items-center font-bebas text-5xl text-brand">✦</div>
              )}
              <span className="absolute top-3 left-3 font-mono text-[9px] uppercase tracking-widest bg-ink text-paper px-2 py-0.5 rounded-full">
                {String(i + 1).padStart(2, "0")}
              </span>
            </div>
            <div className="p-5">
              <h4 className="font-bebas text-2xl leading-none mb-2 group-hover:text-brand transition-colors">{c.title}</h4>
              <p className="text-xs text-ink/55 leading-relaxed line-clamp-3">{c.description}</p>
            </div>
          </motion.article>
        ))}
      </motion.div>
    </div>
  );
}
