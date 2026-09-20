import Link from "next/link";
import type { Dictionary } from "@/lib/i18n/content";
import { localePath } from "@/lib/i18n";
import { SECTION_IDS } from "@/lib/sections";

export function DesktopTab({ dictionary }: { dictionary: Dictionary }) {
	const { locale, nav, sections } = dictionary;

	return (
		<nav
			className="sticky top-0 z-50 flex w-full items-center justify-center"
			style={{ backgroundColor: "var(--color-accent)" }}
			aria-label={nav.ariaLabel}
		>
			{SECTION_IDS.map((id) => (
				<Link
					key={id}
					href={`${localePath(locale)}#${id}`}
					className="flex items-center justify-center px-12 py-5 text-white text-sm tracking-widest active:opacity-70 transition-opacity"
				>
					{sections[id].navLabel}
				</Link>
			))}
			<Link
				href={localePath(nav.switchTo.locale)}
				hrefLang={nav.switchTo.locale}
				lang={nav.switchTo.locale}
				className="absolute right-0 flex items-center justify-center px-6 py-5 text-white text-sm tracking-widest underline underline-offset-4 active:opacity-70 transition-opacity"
			>
				{nav.switchTo.label}
			</Link>
		</nav>
	);
}
