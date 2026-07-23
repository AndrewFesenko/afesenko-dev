import { LINKS } from "@/lib/content";

export function Footer() {
  return (
    <footer className="border-t border-line">
      <div className="mx-auto max-w-6xl px-6 py-8 flex flex-col sm:flex-row items-center justify-between gap-4">
        <p className="font-mono text-[11px] tracking-[0.15em] text-faint">
          © 2026 ANDREW FESENKO
        </p>
        <p className="font-mono text-[11px] tracking-[0.15em] text-faint">
          ALL SYSTEMS .......... NOMINAL
        </p>
        <div className="flex items-center gap-6">
          <a
            href={LINKS.github}
            target="_blank"
            rel="noreferrer"
            className="font-mono text-[11px] tracking-[0.15em] text-muted hover:text-text transition-colors"
          >
            GITHUB
          </a>
          <a
            href={LINKS.linkedin}
            target="_blank"
            rel="noreferrer"
            className="font-mono text-[11px] tracking-[0.15em] text-muted hover:text-text transition-colors"
          >
            LINKEDIN
          </a>
        </div>
      </div>
    </footer>
  );
}
