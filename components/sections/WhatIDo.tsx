"use client";

import { motion } from "motion/react";
import { SectionHeading } from "../SectionHeading";
import { CAPABILITIES } from "@/lib/content";

export function WhatIDo() {
  return (
    <section className="mx-auto max-w-6xl px-6 py-20 sm:py-24">
      <SectionHeading
        label="WHAT I DO"
        title="One person, both sides of the stack."
      />
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-4">
        {CAPABILITIES.map((cap, i) => (
          <motion.article
            key={cap.title}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.5, delay: (i % 3) * 0.08 }}
            className={`rounded-xl border border-line bg-surface p-6 sm:p-8 hover:border-line-bright transition-colors ${
              cap.wide
                ? "lg:col-span-4 sm:col-span-2"
                : i === 4
                  ? "lg:col-span-2 sm:col-span-2"
                  : "lg:col-span-2"
            }`}
          >
            <h3 className="text-lg sm:text-xl font-medium tracking-tight">
              {cap.title}
            </h3>
            <p className="mt-3 text-sm sm:text-[15px] text-muted leading-relaxed">
              {cap.body}
            </p>
            <ul className="mt-5 flex flex-wrap gap-x-4 gap-y-2">
              {cap.tags.map((tag) => (
                <li
                  key={tag}
                  className="font-mono text-[10px] tracking-[0.15em] text-faint"
                >
                  {tag}
                </li>
              ))}
            </ul>
          </motion.article>
        ))}
      </div>
    </section>
  );
}
