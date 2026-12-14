import type { Dictionary } from "@/lib/i18n/content";

export const en: Dictionary = {
	locale: "en",
	htmlLang: "en",
	meta: {
		name: "Kaito Sato",
		description: "Kaito Sato's portfolio",
		openGraphAlt: "Kaito Sato",
	},
	nav: {
		ariaLabel: "Main navigation",
		switchTo: { locale: "ja", label: "日本語" },
	},
	hero: {
		name: "Kaito Sato",
		portraitAlt: "Kaito Sato",
		profile: [
			{
				label: "Birthday",
				blocks: [{ type: "paragraph", text: "Feb 11, 2002 (age {age})" }],
			},
			{
				label: "Degree",
				blocks: [
					{
						type: "paragraph",
						text: "Master of Science (Niigata University)",
					},
				],
			},
			{
				label: "Current Role",
				blocks: [
					{
						type: "paragraph",
						text: "Server-Side Engineer\nFuller, Inc. (TSE: 387A)",
					},
				],
			},
			{
				label: "Places Lived",
				blocks: [
					{
						type: "paragraph",
						text: "Ogatsu, Ishinomaki, Miyagi (birthplace) →\nHagisho, Ichinoseki, Iwate (KOSEN) →\nNishi Ward, Niigata (undergrad & grad school) →\nWakashiba, Kashiwa, Chiba (Kashiwanoha, near the office)",
					},
				],
			},
			{
				label: "Certification",
				blocks: [
					{
						type: "paragraph",
						text: "Applied Information Technology Engineer Examination (Fall 2019)",
					},
				],
			},
			{
				label: "Email",
				blocks: [{ type: "paragraph", text: "satodeyannsu♡gmail.com" }],
			},
		],
	},
	sections: {
		career: {
			navLabel: "Career",
			kicker: "略歴",
			heading: "Career",
			description: "My education and career so far.",
			entries: [
				{
					label: "2017-2022",
					blocks: [
						{
							type: "paragraph",
							text: "Attended Ichinoseki KOSEN (National Institute of Technology, Ichinoseki College).",
						},
						{
							type: "paragraph",
							text: "\"I want to study chemistry and research metal-oxide materials to solve the problem of anodes corroding and dissolving from oxidation during electrolysis.\"",
						},
						{
							type: "paragraph",
							text: "That was my pitch to get in on a recommendation. Right after enrolling, at an orientation camp, I spotted someone tinkering on their phone. When I struck up a conversation, they told me:",
						},
						{
							type: "paragraph",
							text: "\"I'm managing my home server.\"",
						},
						{
							type: "paragraph",
							text: "You know—the classic white text on a black screen. Who even does that on a phone? Still, to me at the time, it blew my mind that you could pull that off, and I pivoted into information and software engineering.",
						},
						{
							type: "paragraph",
							text: "From there I got up to all sorts of things: built an API to archive my teachers' best quotes (and got gently scolded for it), got furious at a bizarre web dev assignment that banned dynamic libraries and ended up building my own SPA from scratch, and got into Haskell before giving up because my math wasn't quite there yet.",
						},
						{ type: "paragraph", text: "Oh, and I developed depression." },
					],
				},
				{
					label: "2022-2024",
					blocks: [
						{
							type: "paragraph",
							text: "Studied in what's officially called the Mathematics Program, Department of Science, Faculty of Science at Niigata University—in short, the math department.\nI picked up linear algebra, calculus, the basics of topology, and slightly less than the basics of functional analysis.",
						},
						{
							type: "paragraph",
							text: "I'm wired for research rather than textbook studying, so my undergrad years were brutally tough. Unsurprisingly, my depression spiraled. I still remember suddenly bursting into tears in the Central Library and calling my mom to say,",
						},
						{
							type: "paragraph",
							text: "\"I don't want to live, and I don't want to die.\"",
						},
						{
							type: "paragraph",
							text: "I was eventually diagnosed with ADHD and ASD, along with secondary depression and a sleep disorder. Around that time, I started calling the psychiatry clinic the \"pep shop\" (genkiya-san). Feel free to use that.",
						},
					],
				},
				{
					label: "2024-2026",
					blocks: [
						{
							type: "paragraph",
							text: "Entered a mouthful of a grad program: the Mathematical Science Course, Division of Mathematics and Physical Sciences, Graduate School of Science and Technology at Niigata University.\nI helped work on a problem my advisor suggested, then came up with a related problem of my own, solved it partially, and graduated with a master's degree.\nIt's a preserver problem in harmonic and abstract harmonic analysis—maybe one in ten thousand people would know what that means, so I'll spare the details here. Ask me about it and I'll gladly explain, though.\nHonestly, it was the most rewarding and fun chapter of my student life.",
						},
						{
							type: "paragraph",
							text: "Around September 2024 I received a job offer, and in late May 2025 I started working part-time as an incoming hire at Fuller, Inc. (387A).\nThere I deepened my understanding of modern Clean Architecture-based design and IaC, took charge of building an internal tool of sorts, pitched in on a handful of projects, and wrote an article for Fuller's Digital Note.",
						},
						{
							type: "paragraph",
							text: "On a personal note: during my first year of grad school, I started dating a woman who approached me on Twitter (as it was called then) and we even moved in together—only for her to dump me almost immediately, which drove me half-mad. And here I'd gone out of my way to transfer my work location from Niigata to Kashiwanoha for her... If anyone—self-nominated or referred—feels like spoiling me, please send a massive dose of love my way.",
						},
					],
				},
				{
					label: "2026-",
					blocks: [
						{
							type: "paragraph",
							text: "Joined Fuller, Inc. (387A) as a 2026 new graduate. Currently going through all kinds of onboarding and training.",
						},
					],
				},
			],
		},
		hobbies: {
			navLabel: "Hobbies",
			kicker: "趣味",
			heading: "Hobbies",
			description: "Things I love and everyday obsessions.",
			entries: [
				{
					label: "Black Tea",
					blocks: [
						{
							type: "paragraph",
							text: "I drink green tea, Chinese tea (like Tieguanyin), and hojicha too, but black tea is my main staple. For Darjeeling, I love Makaibari Estate's Autumnal or Second Flush; otherwise, Uva is a favorite.",
						},
					],
				},
				{
					label: "Fountain Pens",
					blocks: [
						{
							type: "paragraph",
							text: "My first encounter was using a Pilot Kakuno for New Year's calligraphy back in elementary school, and the obsession reignited at KOSEN when I saw classmates using fountain pens. I still love the Kakuno, of course, and for gold nibs I use a Pilot Custom 742 (FM) in translucent green (a limited edition—pretty slick, right?) and a red metal-body Pilot Elabo (M). I also used a Sailor Shikiori Meigetsu (Setsugetsu Soraha) for a while before it broke. It still hurts that KWZ IG Turquoise was discontinued. Getting people hooked on fountain pens during my Niigata University days is a fond memory—I'm pretty sure my friends have collectively burned through hundreds of thousands of yen ever since I introduced them to PENBOX (Kobari, Nishi Ward, Niigata).",
						},
					],
				},
				{
					label: "Cats",
					blocks: [
						{ type: "paragraph", text: "I do like cats, you know...? ❤️" },
					],
				},
				{
					label: "Tanka",
					blocks: [
						{
							type: "paragraph",
							text: "Here are just my finest tanka. Each theme is marked with an emoji.",
						},
						{
							type: "paragraph",
							text: "(Original Japanese followed by an English translation.)",
						},
						{
							type: "quotes",
							items: [
								"❤️・🏥かたちなき淵にぞ映る青空の雲を眺むる君こそ知らね\nMirrored in a formless abyss, the clouds of the blue sky—yet you, gazing up at them, never know.",
								"❤️燻らせた煙に咽ぶ朝ぼらけ留まるところを知らぬと知らば\nChoking at daybreak on smoke I let smolder—had I only known it knows no bounds.",
								"🏥衝動は潰えてもはやにべもなし俯瞰は愚かアデハデの鬱\nMy impulses shattered, nothing left but cold flatness—forget stepping back for perspective; such is ADHD depression.",
							],
						},
					],
				},
				{
					label: "Camera",
					blocks: [
						{
							type: "paragraph",
							text: "Picked up a Nikon ZR and planning to start shooting all kinds of things. My profile photo above was taken with it, too.",
						},
					],
				},
				{
					label: "Music",
					blocks: [
						{
							type: "paragraph",
							text: "I grew up around my parents' band rehearsals, so even without formal instrumental training, I have perfect pitch and can analyze chord progressions in real time to some extent.",
						},
						{
							type: "paragraph",
							text: "\"Man, that B7(b9,b13) just now... [snip]\"",
						},
						{
							type: "paragraph",
							text: "I'll sometimes launch into commentary like that completely out of nowhere.",
						},
					],
				},
				{
					label: "Mathematics",
					blocks: [
						{
							type: "paragraph",
							text: "My master's thesis characterizes spectrum-preserving maps (with respect to addition and pointwise multiplication) between the positive cones of sequence spaces (\\ell^1(\\Z)_+)—though to be fair, the additive case owes much to my advisor, while the multiplicative case is my own work, leaning heavily on the former and currently restricted to characteristic functions. Right now I'm exploring how to solve this completely and generalize it to locally compact groups or ordered Banach algebras. I'm not much for textbook studying—I'm an idea person who loves research—so if you know abstract harmonic analysis well, I'd love to learn from you. Once the theory for lifting the restriction on characteristic functions is in place, I think the remaining gap is pretty small. As for the noncommutative case, no clue—my advisor and their advisor are off doing something with that.",
						},
					],
				},
				{
					label: "Fashion",
					blocks: [
						{
							type: "paragraph",
							text: "I'm drawn to cute things, so I pretty much only wear women's clothes. Walking into the women's section alone still feels a little awkward, though, so I usually have female friends help me pick things out. You might spot me shopping at LaLaport Kashiwanoha.",
						},
						{
							type: "paragraph",
							text: "Lately, on the rare days I show up to the office in men's clothes, people say:",
						},
						{
							type: "paragraph",
							text: "\"Oh, Sato-san, you wear stuff like that too?\"",
						},
						{
							type: "paragraph",
							text: "Isn't that supposed to be the other way around?",
						},
					],
				},
			],
		},
		works: {
			navLabel: "Works",
			kicker: "製作",
			heading: "Works",
			description: "Projects and things I've built so far.",
			entries: [
				{
					label: "IMFMSynth",
					blocks: [
						{
							type: "paragraph",
							text: "[Official Site](https://imfm-synth.com)",
						},
						{
							type: "paragraph",
							text: "An 8-operator FM synthesizer plugin, available in VST3, CLAP, and AU formats.",
						},
						{
							type: "paragraph",
							text: "Instead of fixed algorithms, you route modulation by drawing arrows directly between operators on screen. Each operator can also load Serum/Vital-format wavetables. Envelopes are freehand multi-point curves with per-segment shaping. It also packs a 3-stage filter section, 4 modulation slots, an FX rack (drive, chorus, delay, reverb), DX7 .syx bank import, and a UI localized in 10 languages.",
						},
						{
							type: "paragraph",
							text: "The concept: \"Free plugins are rough. Flagship ones are too pricey. So I built the middle ground.\" It's a one-time purchase covering up to 3 machines per license, and works fully offline after initial activation.",
						},
						{
							type: "paragraph",
							text: "The website includes a live in-browser demo—powered by the actual C++ DSP compiled to WebAssembly—so you can play it right away.",
						},
					],
				},
				{
					label: "Tanka Sharing Site",
					blocks: [
						{
							type: "paragraph",
							text: "[Frontend](https://github.com/skpub/tankas)",
						},
						{
							type: "paragraph",
							text: "[Backend](https://github.com/skpub/meigens-api)",
						},
						{
							type: "paragraph",
							text: "A mini social network I built back when I knew nothing about OIDC, OAuth2, or Clean Architecture. If I remember right, I threw the frontend together in just a few days on top of meigens-api (my cursed API for archiving KOSEN teachers' quotes) so I'd have something to show at my Fuller internship interview. Its main selling point is real-time timeline auto-updates pushed from the server over WebSocket. Also, for some reason, it's built with SvelteKit.",
						},
					],
				},
				{
					label: "Immoral University Official Site",
					blocks: [
						{
							type: "paragraph",
							text: "[Repository](https://github.com/skpub/IMUweb2)",
						},
						{
							type: "paragraph",
							text: "[Immoral University Official Site](https://imu.sk-dev.org)\nIntroducing Immoral University—a hangout community of over 20 members in their 20s and 30s gathered around a Discord server and a Minecraft server. We play hard, look out for each other hard, and live life to the fullest. Our Discord features club channels (cats, stationery, tanka, plushies, health, tea ceremony, photography...) and personal \"times\" microblog channels. Apply via the official site... (or so [the official X account](https://x.com/IMU_gakucho) says.)\nBuilt with Next.js, with a lot of care put into the design. I used to put navigation tabs at the top on both desktop and mobile until it hit me:\n\"Wait—the top of a phone screen is awful to reach with your thumb. Why not put them at the bottom?\"\nSo I rebuilt it around that idea. Incidentally, this portfolio uses the exact same layout.",
						},
					],
				},
			],
		},
		blog: {
			navLabel: "note",
			kicker: "note",
			heading: "Articles",
			description: "Links to my articles on note.",
			entries: [
				{
					label: "Coming Soon",
					blocks: [
						{
							type: "paragraph",
							text: "I'll add links here once I publish something on note.",
						},
					],
				},
			],
		},
	},
};
