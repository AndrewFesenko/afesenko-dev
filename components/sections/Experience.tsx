"use client";

import { motion } from "motion/react";
import { SectionHeading } from "../SectionHeading";
import { EXPERIENCE } from "@/lib/content";

export function Experience() {
  return (
    <section id="experience" className="mx-auto max-w-6xl px-6 py-20 sm:py-24">
      <SectionHeading label="EXPERIENCE" />
      <div className="border-t border-line">
        {EXPERIENCE.map((entry, i) => {
          const multi = entry.roles.length > 1;
          return (
            <motion.div
              key={entry.org}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.45, delay: i * 0.05 }}
              className="py-7 border-b border-line"
            >
              <div className="flex items-baseline justify-between gap-4">
                <h3 className="text-base sm:text-lg font-medium tracking-tight">
                  {entry.org}
                </h3>
                <p className="font-mono text-[11px] tracking-[0.15em] text-faint whitespace-nowrap">
                  {entry.dates}
                </p>
              </div>
              <div
                className={
                  multi
                    ? "mt-4 border-l border-line-bright pl-5 flex flex-col gap-5"
                    : "mt-2"
                }
              >
                {entry.roles.map((role) => (
                  <div key={role.title}>
                    <div className="flex items-baseline justify-between gap-4">
                      <p className="text-sm text-text">{role.title}</p>
                      {multi && role.dates && (
                        <p className="font-mono text-[10px] tracking-[0.15em] text-faint whitespace-nowrap">
                          {role.dates}
                        </p>
                      )}
                    </div>
                    <p className="mt-1 text-sm text-muted leading-relaxed max-w-2xl">
                      {role.line}
                    </p>
                  </div>
                ))}
              </div>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}
