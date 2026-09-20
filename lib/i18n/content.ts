import type { Locale } from "@/lib/i18n/config";
import type { SectionId } from "@/lib/sections";

/**
 * A block of prose. `[label](href)` is the only inline markup understood by
 * <RichText>; everything else is rendered literally, newlines included.
 */
export type ContentBlock =
	| { type: "paragraph"; text: string }
	| { type: "quotes"; items: string[] };

export type ProfileEntry = {
	label: string;
	blocks: ContentBlock[];
};

export type SectionContent = {
	/** Short label used in the navigation tabs. */
	navLabel: string;
	/** Small tracked line above the heading. */
	kicker: string;
	heading: string;
	description: string;
	entries: ProfileEntry[];
};

export type Dictionary = {
	locale: Locale;
	/** Value for <html lang>. */
	htmlLang: string;
	meta: {
		name: string;
		description: string;
		/** Alt text of the Open Graph image. */
		openGraphAlt: string;
	};
	nav: {
		ariaLabel: string;
		/** Locale the switcher moves to, and the label it shows. */
		switchTo: { locale: Locale; label: string };
	};
	hero: {
		name: string;
		portraitAlt: string;
		/** `{age}` is replaced with the age computed at render time. */
		profile: ProfileEntry[];
	};
	sections: Record<SectionId, SectionContent>;
};
