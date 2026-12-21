import { TRAVELER } from "@/lib/content";
import StatusTag from "./StatusTag";

export default function Traveler() {
	return (
		<div className="relative isolate">
			<div
				aria-hidden
				className="absolute inset-0 -z-10 translate-x-2 translate-y-2 rotate-[1.2deg] rounded-[14px] bg-raised"
				style={{ boxShadow: "0 0 0 1px var(--hairline)" }}
			/>
			<figure
				className="rounded-[14px] bg-card p-5 sm:p-6"
				style={{ boxShadow: "0 0 0 1px var(--hairline), var(--shadow-lg)" }}
				aria-label="Build traveler: where I've been and where I'm headed"
			>
				<div className="flex items-baseline justify-between gap-4 font-mono text-[12px] text-ink-3">
					<span>Build traveler</span>
					<span className="[font-variant-numeric:slashed-zero]">Part AF-2027 · Rev C</span>
				</div>
				<p className="mt-3 font-serif text-[20px] leading-7">Andrew Fesenko</p>
				<table className="mt-4 w-full border-collapse text-left">
					<thead className="sr-only">
						<tr>
							<th>Op</th>
							<th>Station</th>
							<th>Status</th>
						</tr>
					</thead>
					<tbody>
						{TRAVELER.map((row) => {
							const open = row.status === "open";
							return (
								<tr key={row.op} className="border-t rule align-middle">
									<td className="w-9 py-3 font-mono text-[12px] text-ink-3 tabular-nums">{row.op}</td>
									<td className="py-3 pr-3">
										<span className={`block text-[16px] leading-5 ${open ? "text-tag" : ""}`}>{row.station}</span>
										<span className="mt-1 block font-mono text-[12px] leading-4 text-ink-3">{row.detail}</span>
									</td>
									<td className="py-3 text-right">
										<StatusTag status={row.status} />
									</td>
								</tr>
							);
						})}
					</tbody>
				</table>
				<figcaption className="mt-2 flex items-end justify-between gap-4 border-t rule pt-4 font-mono text-[12px] text-ink-3">
					<span>Inspected by</span>
					<span aria-hidden className="font-serif text-[20px] leading-none text-ink-2" style={{ fontStyle: "italic" }}>
						A. Fesenko
					</span>
				</figcaption>
			</figure>
		</div>
	);
}
