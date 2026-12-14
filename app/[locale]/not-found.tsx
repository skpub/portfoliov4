import Link from "next/link";
import { PageStroke } from "@/components/page-stroke";
import { DEFAULT_LOCALE } from "@/lib/i18n/config";
import { localePath } from "@/lib/i18n";

export default function NotFound() {
	return (
		<PageStroke className="flex min-h-[calc(100svh-4rem)] flex-col items-center justify-center gap-5 px-8 py-20">
			<p className="text-xs tracking-[0.25em]" style={{ color: "var(--color-f-shadow)" }}>
				404
			</p>
			<h1 className="text-[15px] font-normal tracking-[0.15em]">
				Not Found / ページが見つかりません
			</h1>
			<Link
				href={localePath(DEFAULT_LOCALE)}
				className="text-accent text-sm tracking-widest underline underline-offset-4"
			>
				Back to home / トップへ
			</Link>
		</PageStroke>
	);
}
