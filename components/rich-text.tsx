import type { ReactNode } from "react";

/** `[label](href)` — the only inline markup dictionaries may use. */
const LINK_PATTERN = /\[([^\]]+)\]\(([^)\s]+)\)/g;

export function RichText({ text }: { text: string }) {
	const nodes: ReactNode[] = [];
	let cursor = 0;

	for (const match of text.matchAll(LINK_PATTERN)) {
		const [markup, label, href] = match;

		if (match.index > cursor) {
			nodes.push(text.slice(cursor, match.index));
		}

		nodes.push(
			<a key={`${match.index}-${href}`} className="text-accent underline" href={href}>
				{label}
			</a>,
		);
		cursor = match.index + markup.length;
	}

	if (cursor < text.length) {
		nodes.push(text.slice(cursor));
	}

	return <>{nodes}</>;
}
