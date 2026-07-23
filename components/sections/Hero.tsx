"use client";

import { useRef, useSyncExternalStore } from "react";
import { motion } from "motion/react";
import { CircuitBoard } from "../CircuitBoard";
import { bootSeen, serverBootSnapshot, subscribeBoot } from "../boot-gate";
import { HERO } from "@/lib/content";

const GLOW = "radial-gradient(circle 190px at var(--mx) var(--my), #000 0%, transparent 72%)";

// cursor glow only on a fine pointer and when motion is allowed
const REACTIVE_QUERY = "(pointer: fine) and (prefers-reduced-motion: no-preference)";

function subscribeReactive(cb: () => void) {
  const m = window.matchMedia(REACTIVE_QUERY);
  m.addEventListener("change", cb);
  return () => m.removeEventListener("change", cb);
}
function reactiveSnapshot() {
  return window.matchMedia(REACTIVE_QUERY).matches;
}
function reactiveServerSnapshot() {
  return false;
}

export function Hero() {
  // wait for the boot intro to hand off
  const go = useSyncExternalStore(subscribeBoot, bootSeen, serverBootSnapshot);
  const boardRef = useRef<HTMLDivElement>(null);
  const reactive = useSyncExternalStore(
    subscribeReactive,
    reactiveSnapshot,
    reactiveServerSnapshot
  );

  const onMove = (e: React.MouseEvent) => {
    const el = boardRef.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    el.style.setProperty("--mx", `${e.clientX - r.left}px`);
    el.style.setProperty("--my", `${e.clientY - r.top}px`);
  };

  const parkGlow = () => {
    boardRef.current?.style.setProperty("--mx", "-9999px");
  };

  const reveal = (delay: number) => ({
    initial: { opacity: 0, y: 24 },
    animate: go ? { opacity: 1, y: 0 } : {},
    transition: { delay, duration: 0.6, ease: "easeOut" as const },
  });

  return (
    <section
      id="top"
      className="relative min-h-svh flex items-center overflow-hidden"
      onMouseMove={reactive ? onMove : undefined}
      onMouseLeave={reactive ? parkGlow : undefined}
    >
      <div
        ref={boardRef}
        className="absolute inset-0 pointer-events-none"
        aria-hidden="true"
        style={{ ["--mx" as string]: "-9999px", ["--my" as string]: "50%" }}
      >
        <div className="absolute inset-0 flex items-center justify-end">
          <CircuitBoard className="w-[880px] max-w-none h-auto opacity-40 translate-x-1/4" />
        </div>
        {reactive && (
          <div
            className="absolute inset-0 flex items-center justify-end"
            style={{ maskImage: GLOW, WebkitMaskImage: GLOW }}
          >
            <CircuitBoard
              staticStroke="var(--accent)"
              className="w-[880px] max-w-none h-auto translate-x-1/4 [filter:drop-shadow(0_0_5px_rgba(124,134,255,0.55))]"
            />
          </div>
        )}
      </div>
      <div
        className="absolute inset-0 pointer-events-none"
        aria-hidden="true"
        style={{
          background:
            "radial-gradient(ellipse 60% 50% at 70% 50%, var(--accent-dim), transparent 70%)",
        }}
      />

      <div className="relative mx-auto max-w-6xl px-6 w-full pt-14">
        <motion.p
          {...reveal(0.05)}
          className="font-mono text-[11px] sm:text-xs tracking-[0.25em] text-muted mb-6"
        >
          {HERO.eyebrow}
        </motion.p>
        <motion.h1
          {...reveal(0.15)}
          className="text-4xl sm:text-6xl md:text-7xl font-medium tracking-tight leading-[1.05] max-w-3xl"
        >
          {HERO.headline}
        </motion.h1>
        <motion.p
          {...reveal(0.3)}
          className="mt-7 text-base sm:text-lg text-muted leading-relaxed max-w-xl"
        >
          {HERO.sub}
        </motion.p>
        <motion.div {...reveal(0.45)} className="mt-10 flex flex-wrap gap-4">
          <a
            href="#projects"
            className="inline-flex items-center gap-2 rounded-full bg-accent text-bg font-medium text-sm px-6 py-3 hover:brightness-110 transition"
          >
            See projects
          </a>
          <a
            href="#contact"
            className="inline-flex items-center gap-2 rounded-full border border-line-bright text-text font-medium text-sm px-6 py-3 hover:border-accent-line hover:bg-surface transition"
          >
            Get in touch
          </a>
        </motion.div>
      </div>

      <motion.div
        {...reveal(0.9)}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 font-mono text-[10px] tracking-[0.3em] text-faint"
        aria-hidden="true"
      >
        SCROLL ▾
      </motion.div>
    </section>
  );
}
