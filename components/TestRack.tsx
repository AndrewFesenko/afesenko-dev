"use client";

import { useEffect, useRef, useState } from "react";

const STATES = ["Ready", "Locked", "Serial read", "Testing", "Pass", "Unlocked"] as const;
type State = (typeof STATES)[number];

const TOWER: Record<State, { color: string; label: string }> = {
	Ready: { color: "var(--color-ink-3)", label: "off" },
	Locked: { color: "var(--color-wait)", label: "amber" },
	"Serial read": { color: "var(--color-wait)", label: "amber" },
	Testing: { color: "var(--color-wait)", label: "amber, blinking" },
	Pass: { color: "var(--color-pass)", label: "green" },
	Unlocked: { color: "var(--color-pass)", label: "green" },
};

const BAYS = 4;
const STEP_MS = 650;

export default function TestRack() {
	const [steps, setSteps] = useState<number[]>(() => Array(BAYS).fill(0));
	const [running, setRunning] = useState(false);
	const tick = useRef(0);

	useEffect(() => {
		if (!running) return;
		tick.current = 0;
		const id = window.setInterval(() => {
			tick.current += 1;
			const t = tick.current;
			setSteps(Array.from({ length: BAYS }, (_, b) => Math.max(0, Math.min(STATES.length - 1, t - b))));
			if (t - (BAYS - 1) >= STATES.length - 1) {
				window.clearInterval(id);
				setRunning(false);
			}
		}, STEP_MS);
		return () => window.clearInterval(id);
	}, [running]);

	const done = steps.every((s) => s === STATES.length - 1);

	function run() {
		setSteps(Array(BAYS).fill(0));
		setRunning(true);
	}

	return (
		<figure className="rounded-[14px] bg-card p-5 sm:p-6" style={{ boxShadow: "0 0 0 1px var(--hairline), var(--shadow-sm)" }}>
			<div className="flex items-center justify-between gap-4">
				<p className="font-mono text-[12px] text-ink-3">What happens after a camera is loaded</p>
				<button
					type="button"
					onClick={run}
					disabled={running}
					className="inline-flex h-11 w-[152px] shrink-0 items-center justify-center whitespace-nowrap rounded-[8px] bg-ink font-medium text-card transition-[background-color,transform] duration-150 ease-out active:scale-[0.97] disabled:bg-ink-3 hover:bg-[#3a332b]"
				>
					{running ? "Running…" : done ? "Run it again" : "Run a test cycle"}
				</button>
			</div>
			<ol className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-4" aria-live="polite">
				{steps.map((s, b) => {
					const state = STATES[s];
					const tower = TOWER[state];
					const blinking = state === "Testing";
					return (
						<li key={b} className="rounded-[10px] bg-paper p-3 hairline">
							<div className="flex items-center justify-between">
								<span className="font-mono text-[12px] text-ink-3">Bay {b + 1}</span>
								<span
									aria-hidden
									className={`size-2.5 rounded-full transition-colors duration-150 ${blinking ? "animate-[blink_900ms_steps(2,jump-none)_infinite] motion-reduce:animate-none" : ""}`}
									style={{ background: tower.color }}
								/>
							</div>
							<p className="mt-3 whitespace-nowrap text-[16px] leading-5">{state}</p>
							<p className="sr-only">Status light {tower.label}</p>
						</li>
					);
				})}
			</ol>
			<ol aria-hidden className="mt-4 flex flex-wrap gap-x-2 gap-y-1 font-mono text-[12px] text-ink-3">
				{STATES.map((s, i) => (
					<li key={s} className={`whitespace-nowrap transition-colors duration-150 ${running && steps.some((v) => STATES[v] === s) ? "text-ink" : ""}`}>
						{s}
						{i < STATES.length - 1 && <span className="pl-2">→</span>}
					</li>
				))}
			</ol>
			<figcaption className="mt-4 border-t rule pt-3 font-mono text-[12px] leading-5 text-ink-3">
				A simplified sketch of how each bay steps through a test. Not Motorola’s code or interface.
			</figcaption>
		</figure>
	);
}
