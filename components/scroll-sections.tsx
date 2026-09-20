import Image from "next/image";
import type { ReactNode } from "react";
import { PageStroke } from "@/components/page-stroke";
import { RichText } from "@/components/rich-text";
import type { ContentBlock, Dictionary, ProfileEntry } from "@/lib/i18n/content";
import { SECTION_IDS } from "@/lib/sections";
import face from "@/public/face.webp";

const BIRTHDAY = new Date("2002-02-11T00:00:00+09:00");

const HERO_ID = "profile";

function calculateAge(birthday: Date) {
	const today = new Date();
	const hasBirthdayPassed =
		today.getMonth() > birthday.getMonth() ||
		(today.getMonth() === birthday.getMonth() &&
			today.getDate() >= birthday.getDate());

	return (
		today.getFullYear() - birthday.getFullYear() - (hasBirthdayPassed ? 0 : 1)
	);
}

function Blocks({ blocks, age }: { blocks: ContentBlock[]; age: number }) {
	return blocks.map((block, index) => {
		if (block.type === "quotes") {
			return (
				<div key={`quotes-${index}`} className="mt-4 space-y-3">
					{block.items.map((item) => (
						<blockquote
							key={item}
							className="whitespace-pre-line border-l-4 px-4 py-3 leading-8"
							style={{
								backgroundColor:
									"color-mix(in srgb, var(--color-b-weak) 45%, transparent)",
								borderColor: "var(--color-b-weak)",
							}}
						>
							{item}
						</blockquote>
					))}
				</div>
			);
		}

		return (
			<p key={`paragraph-${index}`} className={index === 0 ? undefined : "mt-4"}>
				<RichText text={block.text.replace("{age}", String(age))} />
			</p>
		);
	});
}

function ProfileRow({
	label,
	children,
}: {
	label: string;
	children: ReactNode;
}) {
	return (
		<div
			className="flex flex-col sm:flex-row sm:gap-8 border-b pb-4"
			style={{
				borderColor: "var(--color-b-weak)",
			}}
		>
			<dt
				className="w-32 font-bold shrink-0"
				style={{ color: "var(--color-f-shadow)" }}
			>
				{label}
			</dt>
			<dd className="whitespace-pre-line">{children}</dd>
		</div>
	);
}

function EntryList({
	entries,
	age,
}: {
	entries: ProfileEntry[];
	age: number;
}) {
	return (
		<dl className="space-y-4">
			{entries.map((entry) => (
				<ProfileRow key={entry.label} label={entry.label}>
					<Blocks blocks={entry.blocks} age={age} />
				</ProfileRow>
			))}
		</dl>
	);
}

export function ScrollSections({ dictionary }: { dictionary: Dictionary }) {
	const age = calculateAge(BIRTHDAY);

	return (
		<div className="flex flex-col">
			<PageStroke
				id={HERO_ID}
				className="flex min-h-[calc(100svh-4rem)] scroll-mt-20 flex-col items-center justify-center gap-5 px-8 py-20"
			>
				<div className="relative w-48 h-48 rounded-full overflow-hidden bg-stone-200">
					<Image
						src={face}
						alt={dictionary.hero.portraitAlt}
						className="object-cover"
						priority
					/>
				</div>
				<h1 className="text-[15px] font-normal tracking-[0.15em]">
					{dictionary.hero.name}
				</h1>
				<dl className="space-y-4 text-sm tracking-widest">
					{dictionary.hero.profile.map((entry) => (
						<ProfileRow key={entry.label} label={entry.label}>
							<Blocks blocks={entry.blocks} age={age} />
						</ProfileRow>
					))}
				</dl>
			</PageStroke>

			{SECTION_IDS.map((sectionId) => {
				const section = dictionary.sections[sectionId];

				return (
					<PageStroke
						key={sectionId}
						id={sectionId}
						className="flex min-h-[calc(100svh-4rem)] scroll-mt-20 flex-col justify-center px-8 py-20"
					>
						<div className="mx-auto w-full max-w-2xl">
							<p
								className="text-xs tracking-[0.25em]"
								style={{ color: "var(--color-f-shadow)" }}
							>
								{section.kicker}
							</p>
							<h2 className="mt-3 text-2xl font-normal tracking-[0.18em]">
								{section.heading}
							</h2>
							<p
								className="mt-4 text-sm leading-7 tracking-widest"
								style={{ color: "var(--color-f-shadow)" }}
							>
								{section.description}
							</p>
							<div className="mt-10 text-sm leading-7 tracking-widest">
								<EntryList entries={section.entries} age={age} />
							</div>
						</div>
					</PageStroke>
				);
			})}
		</div>
	);
}
