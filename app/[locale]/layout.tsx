import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { notFound } from "next/navigation";
import "../globals.css";
import { DesktopTab } from "@/components/desktop-tab";
import { DeviceWrapper } from "@/components/device-wrapper";
import { MobileTab } from "@/components/mobile-tab";
import { getDictionary, localeAlternates } from "@/lib/i18n";
import { isLocale, LOCALES } from "@/lib/i18n/config";
import { getDevice } from "@/lib/server-device";
import { openGraphImage, ORIGIN } from "@/lib/site-metadata";

const geistSans = Geist({
	variable: "--font-geist-sans",
	subsets: ["latin"],
});

const geistMono = Geist_Mono({
	variable: "--font-geist-mono",
	subsets: ["latin"],
});

type LocaleLayoutProps = {
	children: React.ReactNode;
	params: Promise<{ locale: string }>;
};

export function generateStaticParams() {
	return LOCALES.map((locale) => ({ locale }));
}

export async function generateMetadata({
	params,
}: Pick<LocaleLayoutProps, "params">): Promise<Metadata> {
	const { locale } = await params;

	if (!isLocale(locale)) {
		return {};
	}

	const { meta } = getDictionary(locale);

	return {
		metadataBase: new URL(ORIGIN),
		title: {
			default: meta.name,
			template: `%s | ${meta.name}`,
		},
		description: meta.description,
		alternates: localeAlternates(locale),
		openGraph: {
			type: "website",
			locale,
			title: meta.name,
			description: meta.description,
			images: [openGraphImage(meta.openGraphAlt)],
		},
	};
}

export default async function LocaleLayout({
	children,
	params,
}: LocaleLayoutProps) {
	const { locale } = await params;

	if (!isLocale(locale)) {
		notFound();
	}

	const dictionary = getDictionary(locale);
	const device = await getDevice();

	return (
		<html
			lang={dictionary.htmlLang}
			className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
		>
			<body className="min-h-full flex flex-col">
				<DeviceWrapper>
					{device === "mobile" ? (
						<div
							className="flex flex-col min-h-screen"
							style={{ backgroundColor: "var(--background)" }}
						>
							<main className="flex flex-col flex-1 overflow-x-hidden pb-[calc(7.5rem+env(safe-area-inset-bottom,0px))]">
								{children}
							</main>
							<MobileTab dictionary={dictionary} />
						</div>
					) : (
						<div
							className="flex flex-col min-h-screen"
							style={{ backgroundColor: "var(--background)" }}
						>
							<DesktopTab dictionary={dictionary} />
							<main className="flex flex-col flex-1 overflow-x-hidden">
								{children}
							</main>
						</div>
					)}
				</DeviceWrapper>
			</body>
		</html>
	);
}
