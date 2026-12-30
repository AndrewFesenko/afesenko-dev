const FLOW = ["Chip design", "Synthesis", "Layout", "Design rule check", "Chip"];
const FOCUS = "Design rule check";

function Arrow() {
	return (
		<svg aria-hidden width="12" height="12" viewBox="0 0 12 12" className="shrink-0 text-ink-3">
			<path d="M2 6h7M6.5 3 9.5 6l-3 3" fill="none" stroke="currentColor" strokeWidth="1.25" strokeLinecap="round" strokeLinejoin="round" />
		</svg>
	);
}

export default function FlashFlow() {
	return (
		<figure className="rounded-[14px] bg-card p-5 sm:p-6" style={{ boxShadow: "0 0 0 1px var(--hairline), var(--shadow-sm)" }}>
			<p className="font-mono text-[12px] text-ink-3">The step we’re working on</p>
			<ol className="mt-4 flex flex-wrap items-center gap-x-2 gap-y-2">
				{FLOW.map((step, i) => (
					<li key={step} className="flex items-center gap-2">
						<span
							className={`rounded-[6px] px-2.5 py-1.5 font-mono text-[12px] leading-4 ${step === FOCUS ? "text-tag" : "bg-paper text-ink-2 hairline"}`}
							style={step === FOCUS ? { background: "rgb(180 68 26 / 0.06)", boxShadow: "0 0 0 1px rgb(180 68 26 / 0.4)" } : undefined}
						>
							{step}
						</span>
						{i < FLOW.length - 1 && <Arrow />}
					</li>
				))}
			</ol>
			<p className="mt-5 max-w-[56ch] text-[16px] leading-6">An AI assistant helps engineers find design rule errors and correct them.</p>
			<figcaption className="mt-5 border-t rule pt-4 font-mono text-[12px] leading-4 text-ink-3">Kept vague on purpose. This project is under NDA.</figcaption>
		</figure>
	);
}
