export const LOCALES = ["ja", "en"] as const;

export type Locale = (typeof LOCALES)[number];

export const DEFAULT_LOCALE: Locale = "ja";

/** Name Next.js itself uses for a persisted locale choice. */
export const LOCALE_COOKIE = "NEXT_LOCALE";

export const LOCALE_COOKIE_MAX_AGE = 60 * 60 * 24 * 365;

export function isLocale(value: string): value is Locale {
	return (LOCALES as readonly string[]).includes(value);
}

type RankedTag = { tag: string; quality: number };

function parseAcceptLanguage(header: string): RankedTag[] {
	return header
		.split(",")
		.map((part) => {
			const [rawTag, ...params] = part.trim().split(";");
			const rawQuality = params
				.map((param) => param.trim())
				.find((param) => param.startsWith("q="));
			const quality = rawQuality ? Number.parseFloat(rawQuality.slice(2)) : 1;

			return {
				tag: rawTag.trim().toLowerCase(),
				quality: Number.isNaN(quality) ? 0 : quality,
			};
		})
		.filter(({ tag, quality }) => tag.length > 0 && quality > 0)
		.sort((a, b) => b.quality - a.quality);
}

/**
 * Picks the locale to serve from an Accept-Language header.
 *
 * A visitor who asks for neither `ja` nor `en` gets `en`: they told us they do
 * not read Japanese, and English is the likelier common ground. A visitor who
 * sends no header at all (or `*`) gets the default locale.
 */
export function negotiateLocale(
	acceptLanguage: string | null | undefined,
): Locale {
	if (!acceptLanguage) {
		return DEFAULT_LOCALE;
	}

	const ranked = parseAcceptLanguage(acceptLanguage);

	for (const { tag } of ranked) {
		if (tag === "*") {
			return DEFAULT_LOCALE;
		}

		const base = tag.split("-")[0];
		if (isLocale(base)) {
			return base;
		}
	}

	return ranked.length > 0 ? "en" : DEFAULT_LOCALE;
}
