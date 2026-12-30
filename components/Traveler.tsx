import { TRAVELER } from "@/lib/content";
import StatusTag from "./StatusTag";

function Jump() {
	return (
		<svg aria-hidden width="12" height="12" viewBox="0 0 12 12" className="shrink-0 text-ink-3">
			<path d="M6 2v7M3 6.5 6 9.5l3-3" fill="none" stroke="currentColor" strokeWidth="1.25" strokeLinecap="round" strokeLinejoin="round" />
		</svg>
	);
}

export default function Traveler() {
	return (
		<div className="relative isolate">
			<div
				aria-hidden
				className="absolute inset-0 -z-10 translate-x-2 translate-y-2 rotate-[1.2deg] rounded-[14px] bg-raised"
				style={{ boxShadow: "0 0 0 1px var(--hairline)" }}
			/>
			<figure
				className="rounded-[14px] bg-card px-4 pb-4 pt-5 sm:px-6 sm:pb-5 sm:pt-6"
				style={{ boxShadow: "0 0 0 1px var(--hairline), var(--shadow-lg)" }}
			>
				<div className="flex items-baseline justify-between gap-4 font-mono text-[12px] text-ink-3">
					<span>Build traveler</span>
					<span className="[font-variant-numeric:slashed-zero]">Part AF-2027 · Rev C</span>
				</div>
				<p className="mt-3 font-serif text-[20px] leading-7">Andrew Fesenko</p>
				<ol className="mt-3" aria-label="Where I've been and where I'm headed">
					{TRAVELER.map((row) => {
						const open = row.status === "open";
						const inner = (
							<>
								<span className="w-8 shrink-0 font-mono text-[12px] text-ink-3 tabular-nums">{row.op}</span>
								<span className="min-w-0 flex-1">
									<span className={`flex items-center gap-1.5 leading-5 ${open ? "text-tag" : ""}`}>
										{row.station}
										{row.href && <Jump />}
									</span>
									<span className="mt-0.5 block font-mono text-[12px] leading-4 text-ink-3">{row.detail}</span>
								</span>
								<StatusTag status={row.status} label={row.label} />
							</>
						);
						const cls = "flex items-center gap-3 py-2.5";
						return (
							<li key={row.op} className="border-t rule">
								{row.href ? (
									<a href={row.href} className={`${cls} -mx-2 rounded-[8px] px-2 transition-colors duration-150 hover:bg-raised/70`}>
										{inner}
									</a>
								) : (
									<div className={cls}>{inner}</div>
								)}
							</li>
						);
					})}
				</ol>
				<figcaption className="flex items-end justify-between gap-4 border-t rule pt-4 font-mono text-[12px] text-ink-3">
					<span>Inspected by</span>
					<span aria-hidden className="font-serif text-[20px] leading-none text-ink-2" style={{ fontStyle: "italic" }}>
						A. Fesenko
					</span>
				</figcaption>
			</figure>
		</div>
	);
}
