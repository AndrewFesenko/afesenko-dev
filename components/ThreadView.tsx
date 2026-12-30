"use client";

import { useEffect, useState, type ReactNode } from "react";
import { flushSync } from "react-dom";
import type { StoryMeta } from "@/lib/content";
import StatusTag from "./StatusTag";

type View = "stories" | "grid";

function ListIcon() {
	return (
		<svg aria-hidden width="12" height="12" viewBox="0 0 12 12" className="shrink-0">
			<path d="M2 3h8M2 6h8M2 9h8" fill="none" stroke="currentColor" strokeWidth="1.25" strokeLinecap="round" />
		</svg>
	);
}

function GridIcon() {
	return (
		<svg aria-hidden width="12" height="12" viewBox="0 0 12 12" className="shrink-0">
			<path d="M2 2h3v3H2zM7 2h3v3H7zM2 7h3v3H2zM7 7h3v3H7z" fill="none" stroke="currentColor" strokeWidth="1.25" strokeLinejoin="round" />
		</svg>
	);
}

function ArrowDown() {
	return (
		<svg aria-hidden width="12" height="12" viewBox="0 0 12 12" className="shrink-0">
			<path d="M6 2v7M3 6.5 6 9.5l3-3" fill="none" stroke="currentColor" strokeWidth="1.25" strokeLinecap="round" strokeLinejoin="round" />
		</svg>
	);
}

export default function ThreadView({ stories, children }: { stories: StoryMeta[]; children: ReactNode }) {
	const [view, setView] = useState<View>("stories");
	const [active, setActive] = useState(stories[0].id);

	function openStory(id: string) {
		flushSync(() => setView("stories"));
		const el = document.getElementById(id);
		if (!el) return;
		const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
		el.scrollIntoView({ behavior: still ? "auto" : "smooth", block: "start" });
		const heading = el.querySelector("h3");
		if (heading) {
			heading.setAttribute("tabindex", "-1");
			heading.focus({ preventScroll: true });
		}
		history.replaceState(null, "", `#${id}`);
	}

	useEffect(() => {
		if (view !== "grid") return;
		const ids = new Set(stories.map((s) => s.id));
		function onClick(e: MouseEvent) {
			const a = (e.target as Element).closest?.("a[href^='#']");
			const id = a?.getAttribute("href")?.slice(1);
			if (!id || !ids.has(id)) return;
			e.preventDefault();
			openStory(id);
		}
		document.addEventListener("click", onClick);
		return () => document.removeEventListener("click", onClick);
	}, [view, stories]);

	useEffect(() => {
		if (view !== "stories") return;
		const io = new IntersectionObserver(
			(entries) => {
				for (const e of entries) if (e.isIntersecting) setActive(e.target.id);
			},
			{ rootMargin: "-45% 0px -50% 0px" },
		);
		for (const s of stories) {
			const el = document.getElementById(s.id);
			if (el) io.observe(el);
		}
		return () => io.disconnect();
	}, [view, stories]);

	const at = stories.findIndex((s) => s.id === active);
	const seg = "inline-flex h-11 items-center gap-2 whitespace-nowrap rounded-[8px] px-4 transition-[background-color,color,box-shadow] duration-150";

	return (
		<div className="pb-20 sm:pb-28">
			<div className="mt-10 flex flex-wrap items-center justify-between gap-4">
				<p className="font-mono text-[12px] text-ink-3 [font-variant-numeric:slashed-zero]">
					{stories.length} stops · Op {stories[0].op} to {stories[stories.length - 1].op}
				</p>
				<div role="group" aria-label="How to show the stories" className="inline-flex rounded-[10px] bg-raised p-1 text-[16px]">
					{(
						[
							["stories", "Full stories", <ListIcon key="l" />],
							["grid", "Grid", <GridIcon key="g" />],
						] as const
					).map(([v, label, icon]) => {
						const on = view === v;
						return (
							<button
								key={v}
								type="button"
								aria-pressed={on}
								onClick={() => setView(v)}
								className={`${seg} ${on ? "bg-card text-ink shadow-[0_0_0_1px_var(--hairline),var(--shadow-sm)]" : "text-ink-3 hover:text-ink"}`}
							>
								{icon}
								{label}
							</button>
						);
					})}
				</div>
			</div>

			<div className={`enter ${view === "stories" ? "block" : "hidden"}`}>
				<nav aria-label="Stops in this thread" className="sticky top-3 z-10 mx-auto mt-8 w-fit max-w-full">
					<ol className="flex items-center gap-1 rounded-[12px] bg-card p-1 shadow-[0_0_0_1px_var(--hairline),var(--shadow-lg)]">
						<li aria-hidden className="hidden px-3 font-mono text-[12px] text-ink-3 sm:block">
							Traveler
						</li>
						{stories.map((s, i) => {
							const on = i === at;
							const mark = on ? "bg-tag" : i < at ? "bg-ink-3" : "border border-ink-3";
							return (
								<li key={s.id}>
									<a
										href={`#${s.id}`}
										aria-current={on ? "step" : undefined}
										className={`inline-flex h-11 items-center gap-2 whitespace-nowrap rounded-[8px] px-3 font-mono text-[12px] transition-colors duration-200 ${
											on ? "bg-raised text-ink" : "text-ink-3 hover:text-ink"
										}`}
									>
										<span aria-hidden className={`size-[7px] shrink-0 rounded-[1px] transition-colors duration-200 ${mark}`} />
										<span className="[font-variant-numeric:slashed-zero]">{s.op}</span>
										<span className={on ? "inline" : "hidden sm:inline"}>{s.short}</span>
									</a>
								</li>
							);
						})}
					</ol>
				</nav>
				<div className="mt-2 grid gap-16 sm:gap-20">{children}</div>
			</div>

			{view === "grid" && (
				<ol className="mt-8 grid gap-4 sm:grid-cols-2">
					{stories.map((s, i) => (
						<li
							key={s.id}
							className="enter group relative flex flex-col rounded-[14px] bg-card p-6 shadow-[0_0_0_1px_var(--hairline),var(--shadow-sm)] transition-shadow duration-150 hover:shadow-[0_0_0_1px_var(--hairline-strong),var(--shadow-sm)]"
							style={{ "--i": i } as React.CSSProperties}
						>
							<div className="flex items-baseline justify-between gap-4 font-mono text-[12px] text-ink-3">
								<span className="[font-variant-numeric:slashed-zero]">Op {s.op}</span>
								<span>{s.when}</span>
							</div>
							<h3 className="mt-3 font-serif text-[20px] leading-[1.3]">{s.goal}</h3>
							{s.result && (
								<div className="mt-4 border-l-2 border-tag pl-4">
									<p className="font-mono text-[12px] text-ink-3">Result</p>
									<p className="mt-1 leading-6 text-ink-2">{s.result}</p>
								</div>
							)}
							<ul className="mt-5 flex flex-wrap gap-2" aria-label="Context">
								<li>
									<StatusTag status={s.status} label={s.statusLabel} />
								</li>
								{s.tags.map((t) => (
									<li key={t} className="inline-flex h-6 items-center rounded-[4px] bg-raised px-2 font-mono text-[12px] leading-none text-ink-2">
										{t}
									</li>
								))}
							</ul>
							<div className="mt-auto flex flex-wrap items-center justify-between gap-x-4 gap-y-1 pt-5">
								<span className="font-mono text-[12px] text-ink-3 [font-variant-numeric:slashed-zero]">
									Carried into Op {s.next.op} · {s.next.label}
								</span>
								<button
									type="button"
									onClick={() => openStory(s.id)}
									className="-mx-2 inline-flex min-h-11 items-center gap-2 rounded-[8px] px-2 font-medium after:absolute after:inset-0 after:rounded-[14px] after:content-['']"
								>
									Read the story
									<ArrowDown />
								</button>
							</div>
						</li>
					))}
				</ol>
			)}
		</div>
	);
}
