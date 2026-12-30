import type { Project } from "@/lib/content";

export default function ProjectCard({ project: p }: { project: Project }) {
	return (
		<li className="flex flex-col rounded-[14px] bg-card p-5 shadow-[0_0_0_1px_var(--hairline),var(--shadow-sm)] sm:p-6">
			<p className="font-mono text-[12px] leading-4 text-ink-3">{p.kind}</p>
			<h4 className="mt-3 font-serif text-[24px] leading-[1.2]">{p.name}</h4>
			<p className="mt-3 leading-[1.6] text-ink-2">{p.line}</p>
			{p.part && (
				<div className="mt-5 border-t rule pt-4">
					<p className="font-mono text-[12px] text-ink-3">My part</p>
					<p className="mt-1 leading-[1.6]">{p.part}</p>
				</div>
			)}
			<div className="mt-auto pt-5">
				{p.stack && (
					<ul className="flex flex-wrap gap-2" aria-label="Built with">
						{p.stack.map((t) => (
							<li key={t} className="inline-flex h-6 items-center rounded-[4px] bg-raised px-2 font-mono text-[12px] leading-none text-ink-2">
								{t}
							</li>
						))}
					</ul>
				)}
				{p.href && (
					<a href={p.href} target="_blank" rel="noreferrer" className="link mt-3 inline-flex min-h-11 items-center">
						Code on GitHub
						<span className="sr-only"> for {p.name}, opens in a new tab</span>
					</a>
				)}
			</div>
		</li>
	);
}
