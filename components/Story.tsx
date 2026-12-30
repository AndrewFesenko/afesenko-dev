import type { ReactNode } from "react";
import type { StoryMeta } from "@/lib/content";
import StatusTag from "./StatusTag";

type Props = StoryMeta & {
	figure?: ReactNode;
	children: ReactNode;
};

function ArrowDown() {
	return (
		<svg aria-hidden width="12" height="12" viewBox="0 0 12 12" className="shrink-0">
			<path d="M6 2v7M3 6.5 6 9.5l3-3" fill="none" stroke="currentColor" strokeWidth="1.25" strokeLinecap="round" strokeLinejoin="round" />
		</svg>
	);
}

export default function Story({ id, op, when, goal, result, decision, tags, status, statusLabel, link, next, figure, children }: Props) {
	return (
		<article id={id} aria-labelledby={`${id}-title`} className="scroll-mt-20 grid gap-x-12 gap-y-8 border-t rule pt-10 sm:pt-14 lg:grid-cols-12">
			<header className="lg:sticky lg:top-20 lg:col-span-4 lg:self-start">
				<div className="flex items-baseline justify-between gap-4 font-mono text-[12px] text-ink-3">
					<span className="[font-variant-numeric:slashed-zero]">Op {op}</span>
					<span>{when}</span>
				</div>
				<h3 id={`${id}-title`} className="mt-4 font-serif text-[32px] leading-[1.15] tracking-[-0.01em]">
					{goal}
				</h3>
				{result && (
					<div className="mt-5 border-l-2 border-tag pl-4">
						<p className="font-mono text-[12px] text-ink-3">Result</p>
						<p className="mt-1 leading-6">{result}</p>
					</div>
				)}
				{decision && (
					<div className="mt-4 border-l-2 border-[var(--hairline-strong)] pl-4">
						<p className="font-mono text-[12px] text-ink-3">Key decision</p>
						<p className="mt-1 leading-6 text-ink-2">{decision}</p>
					</div>
				)}
				<ul className="mt-6 flex flex-wrap gap-2" aria-label="Context">
					<li>
						<StatusTag status={status} label={statusLabel} />
					</li>
					{tags.map((t) => (
						<li key={t} className="inline-flex h-6 items-center rounded-[4px] bg-raised px-2 font-mono text-[12px] leading-none text-ink-2">
							{t}
						</li>
					))}
				</ul>
				{link && (
					<a href={link.href} target="_blank" rel="noreferrer" className="link mt-5 inline-flex min-h-11 items-center">
						{link.label}
					</a>
				)}
			</header>
			<div className="grid gap-8 lg:col-span-8">
				<div className="grid max-w-[66ch] gap-6">{children}</div>
				{figure}
				<a
					href={next.href}
					className="group flex min-h-11 items-center justify-between gap-4 rounded-[10px] px-4 py-3 transition-colors duration-150 hairline hover:bg-card"
				>
					<span className="whitespace-nowrap font-mono text-[12px] text-ink-3">
						<span className="sm:hidden">Next</span>
						<span className="hidden sm:inline">Carried into</span>
					</span>
					<span className="inline-flex min-w-0 items-center gap-2 whitespace-nowrap text-ink-2 group-hover:text-ink">
						<span className="font-mono text-[12px] text-ink-3 [font-variant-numeric:slashed-zero]">Op {next.op}</span>
						{next.label}
						<ArrowDown />
					</span>
				</a>
			</div>
		</article>
	);
}

export function Beat({ label, children }: { label: string; children: ReactNode }) {
	return (
		<section>
			<h4 className="font-mono text-[12px] text-ink-3">{label}</h4>
			<div className="mt-2 grid gap-4 leading-[1.6]">{children}</div>
		</section>
	);
}
