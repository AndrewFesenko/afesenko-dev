"use client";

import { motion } from "motion/react";
import { SectionHeading } from "../SectionHeading";
import { OTHER_PROJECTS, PROJECTS } from "@/lib/content";

export function Projects() {
  return (
    <section id="projects" className="mx-auto max-w-6xl px-6 py-20 sm:py-24">
      <SectionHeading
        label="PROJECTS"
        title="Systems that had to work in the real world."
      />

      <div className="border-t border-line">
        {PROJECTS.map((project, i) => {
          const inner = (
            <div className="grid grid-cols-1 md:grid-cols-[2fr_3fr] gap-4 md:gap-12 py-10 sm:py-12">
              <div>
                <div className="flex flex-wrap items-center gap-x-4 gap-y-2 mb-3">
                  {project.domains.map((d) => (
                    <span
                      key={d}
                      className="font-mono text-[10px] tracking-[0.2em] text-faint"
                    >
                      {d}
                    </span>
                  ))}
                </div>
                <h3 className="text-2xl sm:text-3xl font-medium tracking-tight group-hover:text-accent transition-colors">
                  {project.name}
                </h3>
                {project.award && (
                  <p className="mt-3 inline-block font-mono text-[10px] tracking-[0.2em] text-accent border border-accent-line rounded-full px-3 py-1">
                    {project.award}
                  </p>
                )}
                {project.status && (
                  <p className="mt-3 inline-block font-mono text-[10px] tracking-[0.2em] text-muted border border-line-bright rounded-full px-3 py-1">
                    {project.status}
                  </p>
                )}
              </div>
              <div>
                <p className="text-sm sm:text-[15px] text-muted leading-relaxed">
                  {project.summary}
                </p>
                <ul className="mt-5 flex flex-wrap gap-x-4 gap-y-2">
                  {project.tech.map((t) => (
                    <li
                      key={t}
                      className="font-mono text-[10px] tracking-[0.15em] text-faint"
                    >
                      {t}
                    </li>
                  ))}
                </ul>
                {project.href && (
                  <p className="mt-5 font-mono text-[11px] tracking-[0.2em] text-muted group-hover:text-text transition-colors">
                    VIEW ON GITHUB ↗
                  </p>
                )}
              </div>
            </div>
          );

          return (
            <motion.div
              key={project.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.5, delay: i * 0.05 }}
              className="border-b border-line"
            >
              {project.href ? (
                <a
                  href={project.href}
                  target="_blank"
                  rel="noreferrer"
                  className="group block"
                >
                  {inner}
                </a>
              ) : (
                <div className="group">{inner}</div>
              )}
            </motion.div>
          );
        })}
      </div>

      <p className="mt-14 mb-5 font-mono text-[11px] tracking-[0.25em] text-muted">
        ALSO BUILT
      </p>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {OTHER_PROJECTS.map((project, i) => {
          const card = (
            <div className="h-full rounded-xl border border-line bg-surface p-5 hover:border-line-bright transition-colors flex flex-col">
              <h3 className="text-base font-medium tracking-tight group-hover:text-accent transition-colors">
                {project.name}
              </h3>
              <p className="mt-2 text-[13px] text-muted leading-relaxed flex-1">
                {project.line}
              </p>
              <ul className="mt-4 flex flex-wrap gap-x-3 gap-y-1">
                {project.tech.map((t) => (
                  <li
                    key={t}
                    className="font-mono text-[10px] tracking-[0.1em] text-faint"
                  >
                    {t}
                  </li>
                ))}
              </ul>
            </div>
          );

          return (
            <motion.div
              key={project.name}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.45, delay: i * 0.06 }}
            >
              {project.href ? (
                <a
                  href={project.href}
                  target="_blank"
                  rel="noreferrer"
                  className="group block h-full"
                >
                  {card}
                </a>
              ) : (
                <div className="group h-full">{card}</div>
              )}
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}
