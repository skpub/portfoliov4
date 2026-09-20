import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ScrollSections } from "@/components/scroll-sections";
import { getDictionary, localeAlternates } from "@/lib/i18n";
import { isLocale } from "@/lib/i18n/config";
import { openGraphImage } from "@/lib/site-metadata";

type LocalePageProps = {
	params: Promise<{ locale: string }>;
};

export async function generateMetadata({
	params,
}: LocalePageProps): Promise<Metadata> {
	const { locale } = await params;

	if (!isLocale(locale)) {
		return {};
	}

	const { meta } = getDictionary(locale);

	return {
		title: meta.name,
		description: meta.description,
		alternates: localeAlternates(locale),
		openGraph: {
			title: meta.name,
			description: meta.description,
			url: localeAlternates(locale).canonical,
			images: [openGraphImage(meta.openGraphAlt)],
		},
	};
}

export default async function Home({ params }: LocalePageProps) {
	const { locale } = await params;

	if (!isLocale(locale)) {
		notFound();
	}

	return <ScrollSections dictionary={getDictionary(locale)} />;
}
