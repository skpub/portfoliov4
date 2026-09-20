import { DEFAULT_LOCALE, type Locale } from "@/lib/i18n/config";
import type { Dictionary } from "@/lib/i18n/content";
import { en } from "@/lib/i18n/dictionaries/en";
import { ja } from "@/lib/i18n/dictionaries/ja";

const DICTIONARIES: Record<Locale, Dictionary> = { ja, en };

export function getDictionary(locale: Locale): Dictionary {
	return DICTIONARIES[locale];
}

/** Prefixes an in-site path (`""`, `"/career"`, ...) with its locale segment. */
export function localePath(locale: Locale, path = ""): string {
	return `/${locale}${path}`;
}

/** `alternates` metadata: canonical plus the hreflang set for one page. */
export function localeAlternates(locale: Locale, path = "") {
	return {
		canonical: localePath(locale, path),
		languages: {
			ja: localePath("ja", path),
			en: localePath("en", path),
			"x-default": localePath(DEFAULT_LOCALE, path),
		},
	};
}
