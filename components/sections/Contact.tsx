"use client";

import { motion } from "motion/react";
import { SectionHeading } from "../SectionHeading";
import { TimeMachine } from "../TimeMachine";
import { LINKS, RESUME_PATH } from "@/lib/content";

export function Contact() {
  return (
    <section id="contact" className="mx-auto max-w-6xl px-6 py-20 sm:py-24">
      <SectionHeading label="CONTACT" />
      <div className="grid grid-cols-1 md:grid-cols-[1fr_auto] gap-10 items-center">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-60px" }}
        transition={{ duration: 0.5 }}
      >
        <h2 className="text-4xl sm:text-5xl md:text-6xl font-medium tracking-tight max-w-2xl">
          Let&apos;s build something.
        </h2>
        <p className="mt-6 text-base sm:text-lg text-muted leading-relaxed max-w-xl">
          Open to embedded, hardware, and systems engineering roles — from ASIC
          and board design to NPI and manufacturing. Or just a good conversation
          about robots, chips, and what to build next.
        </p>
        <div className="mt-10 flex flex-wrap items-center gap-x-4 gap-y-3">
          <a
            href={`mailto:${LINKS.email}`}
            className="inline-flex items-center gap-2 rounded-full bg-accent text-bg font-medium text-sm px-6 py-3 hover:brightness-110 transition"
          >
            Email me
          </a>
          <a
            href={`mailto:${LINKS.email}`}
            className="font-mono text-xs sm:text-sm text-muted hover:text-text transition-colors"
          >
            {LINKS.email}
          </a>
        </div>
        <div className="mt-6 flex flex-wrap items-center gap-4">
          <a
            href={LINKS.github}
            target="_blank"
            rel="noreferrer"
            className="font-mono text-[11px] tracking-[0.2em] text-muted hover:text-text transition-colors"
          >
            GITHUB ↗
          </a>
          <a
            href={LINKS.linkedin}
            target="_blank"
            rel="noreferrer"
            className="font-mono text-[11px] tracking-[0.2em] text-muted hover:text-text transition-colors"
          >
            LINKEDIN ↗
          </a>
          <a
            href={RESUME_PATH}
            target="_blank"
            rel="noreferrer"
            className="font-mono text-[11px] tracking-[0.2em] text-muted hover:text-text transition-colors"
          >
            RÉSUMÉ ↓
          </a>
        </div>
      </motion.div>
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true, margin: "-60px" }}
        transition={{ duration: 0.5, delay: 0.2 }}
        className="justify-self-center md:justify-self-end"
      >
        <TimeMachine />
      </motion.div>
      </div>
    </section>
  );
}
