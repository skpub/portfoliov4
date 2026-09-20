export const ORIGIN =
	process.env.ORIGIN ??
	process.env.NEXT_PUBLIC_SITE_URL ??
	"https://www.sk-dev.org";

export function openGraphImage(alt: string) {
	return {
		url: new URL("/og-image.jpg", ORIGIN).toString(),
		width: 1200,
		height: 1200,
		alt,
		type: "image/jpeg",
	} as const;
}
