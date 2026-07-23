"use client";

import { RESUME_PATH } from "@/lib/content";

const NAV = [
  { label: "PROJECTS", href: "#projects" },
  { label: "EXPERIENCE", href: "#experience" },
  { label: "CONTACT", href: "#contact" },
];

export function NavBar() {
  return (
    <nav className="fixed top-0 inset-x-0 z-50 border-b border-line/70 bg-bg/70 backdrop-blur-md">
      <div className="mx-auto max-w-6xl px-6 h-14 flex items-center justify-between">
        <a
          href="#top"
          className="font-mono text-xs tracking-[0.25em] text-text hover:text-accent transition-colors"
        >
          ANDREW FESENKO
        </a>
        <div className="flex items-center gap-6 sm:gap-8">
          {NAV.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="font-mono text-[11px] tracking-[0.2em] text-muted hover:text-text transition-colors"
            >
              {item.label}
            </a>
          ))}
          <a
            href={RESUME_PATH}
            target="_blank"
            rel="noreferrer"
            className="font-mono text-[11px] tracking-[0.2em] text-accent hover:brightness-125 transition"
          >
            RÉSUMÉ ↓
          </a>
        </div>
      </div>
    </nav>
  );
}
