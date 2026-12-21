const FLOW = ["SystemVerilog RTL", "Synthesis", "Timing analysis", "Layout", "Design rule check"];

const ASSIST = ["Group the violations", "Look up the foundry rule", "Explain it, with a citation", "Suggest a fix"];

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
			<p className="font-mono text-[12px] text-ink-3">Where the assistant sits in the flow</p>
			<ol className="mt-4 flex flex-wrap items-center gap-x-2 gap-y-2">
				{FLOW.map((step, i) => (
					<li key={step} className="flex items-center gap-2">
						<span className="rounded-[6px] bg-paper px-2.5 py-1.5 font-mono text-[12px] leading-4 text-ink-2 hairline">{step}</span>
						{i < FLOW.length - 1 && <Arrow />}
					</li>
				))}
			</ol>
			<div className="ml-4 h-5 w-px bg-[var(--hairline-strong)] sm:ml-auto sm:mr-16" aria-hidden />
			<div className="rounded-[10px] p-4" style={{ background: "rgb(180 68 26 / 0.06)", boxShadow: "0 0 0 1px rgb(180 68 26 / 0.25)" }}>
				<p className="font-mono text-[12px] text-tag">AI assistant, through a fixed set of tools</p>
				<ol className="mt-3 grid gap-2 sm:grid-cols-2">
					{ASSIST.map((step, i) => (
						<li key={step} className="flex items-baseline gap-3 text-[16px] leading-6">
							<span className="font-mono text-[12px] text-ink-3 tabular-nums">0{i + 1}</span>
							{step}
						</li>
					))}
				</ol>
			</div>
			<div className="mt-4 grid gap-3 sm:grid-cols-2">
				<div className="rounded-[10px] bg-paper p-3 hairline">
					<p className="font-mono text-[12px] text-ink-3">Routine violations</p>
					<p className="mt-1 text-[16px] leading-6">Built to clear them, with a record of why</p>
				</div>
				<div className="rounded-[10px] bg-paper p-3 hairline">
					<p className="font-mono text-[12px] text-ink-3">Hard ones</p>
					<p className="mt-1 text-[16px] leading-6">Handed to the engineer, explained</p>
				</div>
			</div>
		</figure>
	);
}
