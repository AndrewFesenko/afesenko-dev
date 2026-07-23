"use client";

import {
  useCallback,
  useEffect,
  useRef,
  useState,
  useSyncExternalStore,
} from "react";
import { motion } from "motion/react";
import { CircuitBoard } from "./CircuitBoard";
import {
  announceBootDone,
  bootSeen,
  markBootSeen,
  serverBootSnapshot,
  subscribeBoot,
} from "./boot-gate";

// seconds from mount
const T = {
  checks: 1.1,
  checkStep: 0.42,
  name: 3.0,
  prompt: 3.9,
};

const CHECKS = ["HARDWARE", "EMBEDDED", "AI SYSTEMS", "SOFTWARE"];
const LABEL_WIDTH = 12; // keep the dot columns aligned

const NAME = "ANDREW FESENKO";

export function BootIntro() {
  const seen = useSyncExternalStore(subscribeBoot, bootSeen, serverBootSnapshot);
  const [exiting, setExiting] = useState(false);
  const [exitDone, setExitDone] = useState(false);

  const hidden = exitDone || (seen && !exiting);

  const exitStarted = useRef(false);
  const beginExit = useCallback(() => {
    if (exitStarted.current) return;
    exitStarted.current = true;
    setExiting(true);
    markBootSeen();
    announceBootDone();
  }, []);

  // skip entirely under reduced motion
  useEffect(() => {
    const reduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (reduced && !bootSeen()) {
      markBootSeen();
      announceBootDone();
    }
  }, []);

  // lock scroll while the intro is up
  useEffect(() => {
    if (hidden) return;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = "";
    };
  }, [hidden]);

  // any interaction advances
  useEffect(() => {
    if (hidden || exiting) return;
    const go = () => beginExit();
    window.addEventListener("wheel", go, { passive: true });
    window.addEventListener("touchmove", go, { passive: true });
    window.addEventListener("keydown", go);
    return () => {
      window.removeEventListener("wheel", go);
      window.removeEventListener("touchmove", go);
      window.removeEventListener("keydown", go);
    };
  }, [hidden, exiting, beginExit]);

  if (hidden) return null;

  return (
    <motion.div
      className="fixed inset-0 z-[100] bg-bg cursor-pointer select-none"
      onClick={beginExit}
      animate={exiting ? { opacity: 0, scale: 1.06 } : { opacity: 1, scale: 1 }}
      transition={{ duration: 0.55, ease: "easeInOut" }}
      onAnimationComplete={() => {
        if (exiting) setExitDone(true);
      }}
      aria-label="Intro animation — click, scroll, or press any key to continue"
      role="button"
    >
      <motion.div
        className="absolute inset-0 flex items-center justify-center"
        initial={{ opacity: 1 }}
        animate={{ opacity: 0.15 }}
        transition={{ delay: T.name, duration: 0.8 }}
      >
        <CircuitBoard
          animated
          className="w-[min(94vw,980px)] h-auto [filter:drop-shadow(0_0_6px_rgba(124,134,255,0.3))]"
        />
      </motion.div>

      <div className="absolute inset-0 flex flex-col items-center justify-center gap-5">
        <h1 className="font-sans font-medium tracking-[0.08em] text-2xl sm:text-5xl md:text-6xl whitespace-nowrap">
          {NAME.split("").map((ch, i) => (
            <motion.span
              key={i}
              className="inline-block"
              initial={{ opacity: 0, y: 10, filter: "blur(5px)" }}
              animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
              transition={{ delay: T.name + i * 0.035, duration: 0.4 }}
            >
              {ch === " " ? " " : ch}
            </motion.span>
          ))}
        </h1>
        <motion.p
          className="font-mono text-[11px] sm:text-xs text-muted tracking-[0.2em]"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: T.prompt, duration: 0.5 }}
        >
          SYSTEM READY — CLICK OR SCROLL{" "}
          <motion.span
            className="inline-block w-[0.6em] text-accent"
            animate={{ opacity: [1, 1, 0, 0] }}
            transition={{
              duration: 1,
              times: [0, 0.5, 0.5, 1],
              repeat: Infinity,
            }}
          >
            ▍
          </motion.span>
        </motion.p>
      </div>

      <div className="absolute bottom-8 left-6 sm:bottom-10 sm:left-10 font-mono text-[11px] sm:text-sm leading-relaxed whitespace-pre">
        {CHECKS.map((label, i) => {
          const at = T.checks + i * T.checkStep;
          return (
            <div key={label} className="text-muted">
              <motion.span
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: at, duration: 0.15 }}
              >
                {label.padEnd(LABEL_WIDTH, " ")}
              </motion.span>
              <motion.span
                className="inline-block"
                initial={{ clipPath: "inset(0 100% 0 0)", opacity: 1 }}
                animate={{ clipPath: "inset(0 0% 0 0)" }}
                transition={{ delay: at + 0.08, duration: 0.22, ease: "linear" }}
              >
                {".........."}
              </motion.span>
              <motion.span
                className="text-boot-ok [text-shadow:0_0_10px_rgba(91,217,138,0.5)]"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: at + 0.34, duration: 0.12 }}
              >
                {"  OK"}
              </motion.span>
            </div>
          );
        })}
      </div>

      <button
        className="absolute top-5 right-5 sm:top-8 sm:right-8 font-mono text-[11px] sm:text-xs tracking-[0.2em] text-faint hover:text-text transition-colors cursor-pointer"
        onClick={(e) => {
          e.stopPropagation();
          beginExit();
        }}
      >
        SKIP ▸
      </button>
    </motion.div>
  );
}
