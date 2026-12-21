import type { ReactNode } from "react";
import type { Status } from "@/lib/content";
import StatusTag from "./StatusTag";

type Props = {
	id: string;
	n: string;
	title: string;
	org: string;
	meta: { k: string; v: string }[];
	status: Status;
	statusLabel?: string;
	link?: { href: string; label: string };
	figure: ReactNode;
	children: ReactNode;
};

export default function Story({ id, n, title, org, meta, status, statusLabel, link, figure, children }: Props) {
	return (
		<article id={id} className="grid gap-x-12 gap-y-8 border-t rule pt-12 lg:grid-cols-12 sm:pt-16">
			<header className="lg:sticky lg:top-8 lg:col-span-4 lg:self-start">
				<p className="font-mono text-[12px] text-ink-3 tabular-nums">{n}</p>
				<h3 className="mt-3 font-serif text-[32px] leading-[1.15] tracking-[-0.01em]">{title}</h3>
				<p className="mt-3 text-ink-2">{org}</p>
				<div className="mt-5">
					<StatusTag status={status} label={statusLabel} />
				</div>
				<dl className="mt-6 grid gap-3">
					{meta.map((m) => (
						<div key={m.k}>
							<dt className="font-mono text-[12px] text-ink-3">{m.k}</dt>
							<dd className="mt-0.5 text-[16px] leading-6">{m.v}</dd>
						</div>
					))}
				</dl>
				{link && (
					<a href={link.href} target="_blank" rel="noreferrer" className="link mt-6 inline-flex min-h-11 items-center text-[16px]">
						{link.label}
					</a>
				)}
			</header>
			<div className="grid gap-8 lg:col-span-8">
				<div className="grid max-w-[66ch] gap-6">{children}</div>
				{figure}
			</div>
		</article>
	);
}

export function Beat({ label, children }: { label: string; children: ReactNode }) {
	return (
		<section>
			<h4 className="font-mono text-[12px] text-ink-3">{label}</h4>
			<div className="mt-2 grid gap-4 text-[16px] leading-[1.6] text-ink">{children}</div>
		</section>
	);
}
