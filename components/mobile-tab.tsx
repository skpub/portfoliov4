import Link from "next/link";
import type { Dictionary } from "@/lib/i18n/content";
import { localePath } from "@/lib/i18n";
import { SECTION_IDS } from "@/lib/sections";

const MAIN_SECTION_IDS = SECTION_IDS.filter((id) => id !== "blog");

export function MobileTab({ dictionary }: { dictionary: Dictionary }) {
	const { locale, nav, sections } = dictionary;
	const bottomRowPadding = {
		paddingBottom: "calc(1.25rem + env(safe-area-inset-bottom, 0px))",
	};

	return (
		<nav
			className="fixed inset-x-0 bottom-0 z-50 flex flex-col items-center"
			style={{ backgroundColor: "var(--color-accent)" }}
			aria-label={nav.ariaLabel}
		>
			<div className="flex w-full">
				{MAIN_SECTION_IDS.map((id) => (
					<Link
						key={id}
						href={`${localePath(locale)}#${id}`}
						className="flex flex-1 items-center justify-center py-5 text-white text-sm tracking-widest active:opacity-70 transition-opacity"
					>
						{sections[id].navLabel}
					</Link>
				))}
			</div>
			<div className="flex w-full border-t border-white/20">
				<Link
					href={`${localePath(locale)}#blog`}
					className="flex flex-1 items-center justify-center py-5 text-white text-sm tracking-widest active:opacity-70 transition-opacity"
					style={bottomRowPadding}
				>
					{sections.blog.navLabel}
				</Link>
				<Link
					href={localePath(nav.switchTo.locale)}
					hrefLang={nav.switchTo.locale}
					lang={nav.switchTo.locale}
					className="flex shrink-0 items-center justify-center border-l border-white/20 px-6 py-5 text-white text-sm tracking-widest underline underline-offset-4 active:opacity-70 transition-opacity"
					style={bottomRowPadding}
				>
					{nav.switchTo.label}
				</Link>
			</div>
		</nav>
	);
}
