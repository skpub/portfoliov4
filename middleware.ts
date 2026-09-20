import { NextResponse, type NextRequest } from "next/server";
import {
	DEFAULT_LOCALE,
	isLocale,
	LOCALE_COOKIE,
	LOCALE_COOKIE_MAX_AGE,
	type Locale,
	negotiateLocale,
} from "@/lib/i18n/config";
import { SECTION_IDS } from "@/lib/sections";

const IS_DEV = process.env.NODE_ENV !== "production";

/** Section URLs from before the site was translated. They were Japanese-only. */
const LEGACY_SECTION_PATHS = new Set<string>(
	SECTION_IDS.map((id) => `/${id}`),
);

function buildContentSecurityPolicy(nonce: string) {
	return [
		"default-src 'self'",
		`script-src 'self' 'nonce-${nonce}' 'strict-dynamic'${IS_DEV ? " 'unsafe-eval'" : ""}`,
		// The pages style themselves with React inline `style` attributes, which
		// a nonce in style-src would switch off along with 'unsafe-inline'.
		"style-src 'self' 'unsafe-inline'",
		"img-src 'self' data: blob:",
		"font-src 'self'",
		`connect-src 'self'${IS_DEV ? " ws:" : ""}`,
		"object-src 'none'",
		"base-uri 'self'",
		"form-action 'self'",
		"frame-ancestors 'none'",
		"upgrade-insecure-requests",
	].join("; ");
}

function preferredLocale(request: NextRequest): Locale {
	const stored = request.cookies.get(LOCALE_COOKIE)?.value;

	if (stored && isLocale(stored)) {
		return stored;
	}

	return negotiateLocale(request.headers.get("accept-language"));
}

function serve(request: NextRequest, locale: Locale) {
	const nonce = btoa(crypto.randomUUID());
	const csp = buildContentSecurityPolicy(nonce);

	// Next.js reads the nonce back off the request headers to stamp it onto the
	// scripts it emits.
	const requestHeaders = new Headers(request.headers);
	requestHeaders.set("x-nonce", nonce);
	requestHeaders.set("content-security-policy", csp);

	const response = NextResponse.next({ request: { headers: requestHeaders } });
	response.headers.set("content-security-policy", csp);

	// Remember the locale the visitor is actually reading, so that a later visit
	// to `/` lands on it instead of re-negotiating.
	if (request.cookies.get(LOCALE_COOKIE)?.value !== locale) {
		response.cookies.set(LOCALE_COOKIE, locale, {
			path: "/",
			maxAge: LOCALE_COOKIE_MAX_AGE,
			sameSite: "lax",
			secure: request.nextUrl.protocol === "https:",
		});
	}

	return response;
}

/**
 * Next.js internals and anything served as a file (`/icon.svg`, `/og-image.jpg`,
 * `/favicon.ico`, ...). Filtering here rather than in `config.matcher`, because
 * a negative lookahead in a matcher silently matches nothing.
 */
function isAssetRequest(pathname: string) {
	return pathname.startsWith("/_next/") || pathname.includes(".");
}

export function middleware(request: NextRequest) {
	const { pathname } = request.nextUrl;

	if (isAssetRequest(pathname)) {
		return NextResponse.next();
	}

	const [, firstSegment] = pathname.split("/");

	if (isLocale(firstSegment)) {
		return serve(request, firstSegment);
	}

	const url = request.nextUrl.clone();

	if (LEGACY_SECTION_PATHS.has(pathname)) {
		url.pathname = `/${DEFAULT_LOCALE}${pathname}`;
		return NextResponse.redirect(url, 308);
	}

	url.pathname = `/${preferredLocale(request)}${pathname === "/" ? "" : pathname}`;

	const response = NextResponse.redirect(url, 307);
	response.headers.set("Vary", "Accept-Language, Cookie");

	return response;
}

export const config = {
	matcher: ["/:path*"],
};
