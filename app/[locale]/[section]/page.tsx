import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ScrollSections } from "@/components/scroll-sections";
import { ScrollToSection } from "@/components/scroll-to-section";
import { getDictionary, localeAlternates } from "@/lib/i18n";
import { isLocale, LOCALES } from "@/lib/i18n/config";
import { isSectionId, SECTION_IDS } from "@/lib/sections";
import { openGraphImage } from "@/lib/site-metadata";

type SectionPageProps = {
	params: Promise<{ locale: string; section: string }>;
};

export function generateStaticParams() {
	return LOCALES.flatMap((locale) =>
		SECTION_IDS.map((section) => ({ locale, section })),
	);
}

export async function generateMetadata({
	params,
}: SectionPageProps): Promise<Metadata> {
	const { locale, section } = await params;

	if (!isLocale(locale) || !isSectionId(section)) {
		return {};
	}

	const dictionary = getDictionary(locale);
	const content = dictionary.sections[section];
	// The `%s | <name>` template from the locale layout adds the suffix.
	const alternates = localeAlternates(locale, `/${section}`);

	return {
		title: content.heading,
		description: content.description,
		alternates,
		openGraph: {
			title: `${content.heading} | ${dictionary.meta.name}`,
			description: content.description,
			url: alternates.canonical,
			images: [openGraphImage(dictionary.meta.openGraphAlt)],
		},
	};
}

export default async function SectionPage({ params }: SectionPageProps) {
	const { locale, section } = await params;

	if (!isLocale(locale) || !isSectionId(section)) {
		notFound();
	}

	return (
		<>
			<ScrollToSection sectionId={section} />
			<ScrollSections dictionary={getDictionary(locale)} />
		</>
	);
}
