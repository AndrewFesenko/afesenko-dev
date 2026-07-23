"use client";

import { useEffect, useState } from "react";
import dynamic from "next/dynamic";
import { AnimatePresence, motion } from "motion/react";
import { ARCHIVE } from "@/lib/content";

const ChipCanvas = dynamic(() => import("./ChipCanvas"), { ssr: false });

export function TimeMachine() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <div className="text-center">
      <div className="w-44 sm:w-48 mx-auto">
        <ChipCanvas onOpen={() => setOpen(true)} />
      </div>
      <p className="font-mono text-[9px] tracking-[0.2em] text-faint mt-1">
        CLICK TO GO BACK IN TIME
      </p>

      <AnimatePresence>
        {open && (
          <motion.div
            className="fixed inset-0 z-[90] flex items-center justify-center p-6 bg-bg/80 backdrop-blur-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setOpen(false)}
            role="dialog"
            aria-modal="true"
            aria-label="Previous versions of this site"
          >
            <motion.div
              className="w-full max-w-lg rounded-xl border border-line bg-surface p-6 sm:p-8 text-left"
              initial={{ opacity: 0, y: 24, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 24, scale: 0.97 }}
              transition={{ duration: 0.25 }}
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="font-mono text-[10px] tracking-[0.25em] text-accent">
                    SITE ARCHIVE
                  </p>
                  <h2 className="mt-2 text-xl sm:text-2xl font-medium tracking-tight">
                    Go back in time.
                  </h2>
                </div>
                <button
                  onClick={() => setOpen(false)}
                  className="font-mono text-[11px] tracking-[0.2em] text-faint hover:text-text transition-colors cursor-pointer"
                >
                  ESC ✕
                </button>
              </div>

              <div className="mt-6 grid grid-cols-1 gap-4">
                {ARCHIVE.map((site) => (
                  <a
                    key={site.version}
                    href={site.href}
                    target="_blank"
                    rel="noreferrer"
                    className="group block rounded-lg border border-line bg-surface-2 overflow-hidden hover:border-accent-line transition-colors"
                  >
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={site.img}
                      alt={`Screenshot of ${site.version} of this site`}
                      className="w-full aspect-[16/10] object-cover object-top border-b border-line"
                    />
                    <div className="flex items-baseline justify-between gap-4 p-4">
                      <p className="font-mono text-xs tracking-[0.2em] text-text group-hover:text-accent transition-colors">
                        {site.version} · {site.years}
                      </p>
                      <p className="font-mono text-[10px] tracking-[0.15em] text-faint">
                        {site.tech} ↗
                      </p>
                    </div>
                  </a>
                ))}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
