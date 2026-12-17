"use client";

import { AnimatePresence, motion, useMotionValue, useSpring } from "framer-motion";
import { useEffect, useRef, useState } from "react";

type Kind = "default" | "link" | "view" | "drag" | "text";

/**
 * A dot that tracks the pointer exactly and a ring that trails it on a spring.
 * Links grow the ring; elements with data-cursor="view" | "drag" turn it into
 * a red label (data-cursor-label overrides the text). Fine pointers only, so
 * touch devices keep their native behaviour.
 */
export function Cursor() {
  const [enabled, setEnabled] = useState(false);
  const [kind, setKind] = useState<Kind>("default");
  const [label, setLabel] = useState("");
  const [visible, setVisible] = useState(false);
  const [pressed, setPressed] = useState(false);
  const last = useRef("");

  const x = useMotionValue(-100);
  const y = useMotionValue(-100);
  const rx = useSpring(x, { stiffness: 420, damping: 34, mass: 0.6 });
  const ry = useSpring(y, { stiffness: 420, damping: 34, mass: 0.6 });

  useEffect(() => {
    const fine = window.matchMedia("(pointer: fine)");
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (!fine.matches || reduce.matches) return;
    setEnabled(true);
    document.documentElement.classList.add("has-cursor");

    const onMove = (e: PointerEvent) => {
      x.set(e.clientX);
      y.set(e.clientY);
      setVisible(true);
      const target = e.target as Element | null;
      const el = target?.closest?.("[data-cursor], a, button, [role='button'], input, textarea") as HTMLElement | null;
      let k: Kind = "default";
      let l = "";
      if (el?.dataset.cursor) {
        k = el.dataset.cursor as Kind;
        l = el.dataset.cursorLabel ?? (k === "drag" ? "Drag" : "View");
      } else if (el && (el.tagName === "INPUT" || el.tagName === "TEXTAREA")) {
        k = "text";
      } else if (el) {
        k = "link";
      }
      const key = `${k}:${l}`;
      if (key !== last.current) {
        last.current = key;
        setKind(k);
        setLabel(l);
      }
    };
    const onLeave = () => setVisible(false);
    const onDown = () => setPressed(true);
    const onUp = () => setPressed(false);

    window.addEventListener("pointermove", onMove, { passive: true });
    document.documentElement.addEventListener("mouseleave", onLeave);
    window.addEventListener("pointerdown", onDown);
    window.addEventListener("pointerup", onUp);
    return () => {
      document.documentElement.classList.remove("has-cursor");
      window.removeEventListener("pointermove", onMove);
      document.documentElement.removeEventListener("mouseleave", onLeave);
      window.removeEventListener("pointerdown", onDown);
      window.removeEventListener("pointerup", onUp);
    };
  }, [x, y]);

  if (!enabled) return null;

  const labelled = kind === "view" || kind === "drag";
  const size = labelled ? 92 : kind === "link" ? 54 : kind === "text" ? 4 : 30;

  return (
    <>
      <motion.div
        aria-hidden
        className={`pointer-events-none fixed left-0 top-0 z-[90] ${labelled ? "" : "mix-blend-difference"}`}
        style={{ x: rx, y: ry, opacity: visible ? 1 : 0 }}
      >
        <motion.div
          className={`-translate-x-1/2 -translate-y-1/2 rounded-full flex items-center justify-center ${
            labelled ? "bg-brand text-white shadow-[0_10px_30px_rgba(230,54,32,0.35)]" : "border border-white"
          }`}
          animate={{ width: size, height: size, scale: pressed ? 0.85 : 1 }}
          transition={{ type: "spring", stiffness: 300, damping: 24 }}
        >
          <AnimatePresence>
            {labelled && (
              <motion.span
                key={label}
                initial={{ opacity: 0, scale: 0.5 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.5 }}
                className="font-bebas text-lg tracking-widest"
              >
                {label}
                {kind === "drag" ? " ↔" : " ↗"}
              </motion.span>
            )}
          </AnimatePresence>
        </motion.div>
      </motion.div>
      <motion.div
        aria-hidden
        className="pointer-events-none fixed left-0 top-0 z-[91] size-1.5 -ml-[3px] -mt-[3px] rounded-full bg-white mix-blend-difference"
        style={{ x, y, opacity: labelled || !visible ? 0 : 1 }}
      />
    </>
  );
}
