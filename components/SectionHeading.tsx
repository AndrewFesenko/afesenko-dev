"use client";

import { motion } from "motion/react";

export function SectionHeading({
  label,
  title,
}: {
  label: string;
  title?: string;
}) {
  return (
    <motion.header
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.5 }}
      className="mb-10 sm:mb-14"
    >
      <div className="flex items-center gap-3">
        <svg
          width="14"
          height="14"
          viewBox="0 0 14 14"
          aria-hidden="true"
          className="text-accent shrink-0"
        >
          <circle cx="7" cy="7" r="4.5" stroke="currentColor" fill="none" />
          <line x1="0" y1="7" x2="14" y2="7" stroke="currentColor" />
          <line x1="7" y1="0" x2="7" y2="14" stroke="currentColor" />
        </svg>
        <span className="font-mono text-[11px] sm:text-xs tracking-[0.25em] text-muted">
          {label}
        </span>
        <span className="h-px flex-1 bg-line" aria-hidden="true" />
      </div>
      {title && (
        <h2 className="mt-6 text-3xl sm:text-4xl md:text-5xl font-medium tracking-tight max-w-2xl">
          {title}
        </h2>
      )}
    </motion.header>
  );
}
