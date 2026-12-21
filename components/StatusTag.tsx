import type { Status } from "@/lib/content";

const MARK: Record<Status, string> = {
	done: "bg-ink-3",
	ongoing: "bg-ink",
	"in progress": "bg-tag",
	starting: "border border-tag bg-transparent",
	scheduled: "border border-ink-3 bg-transparent",
	open: "border border-dashed border-tag bg-transparent",
};

export default function StatusTag({ status, label }: { status: Status; label?: string }) {
	const open = status === "open";
	return (
		<span
			className={`inline-flex h-6 items-center gap-2 whitespace-nowrap rounded-[4px] px-2 font-mono text-[12px] leading-none ${
				open ? "text-tag" : "text-ink-2"
			}`}
			style={{ boxShadow: open ? "0 0 0 1px rgb(180 68 26 / 0.4)" : "0 0 0 1px var(--hairline-strong)" }}
		>
			<span aria-hidden className={`size-[7px] shrink-0 rounded-[1px] ${MARK[status]}`} />
			{label ?? status}
		</span>
	);
}
