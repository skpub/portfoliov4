import type { Dictionary } from "@/lib/i18n/content";

export const ja: Dictionary = {
	locale: "ja",
	htmlLang: "ja",
	meta: {
		name: "佐藤海音",
		description: "佐藤海音のポートフォリオ",
		openGraphAlt: "佐藤海音",
	},
	nav: {
		ariaLabel: "メインナビゲーション",
		switchTo: { locale: "en", label: "English" },
	},
	hero: {
		name: "佐藤 海音",
		portraitAlt: "佐藤海音",
		profile: [
			{
				label: "お誕生日",
				blocks: [{ type: "paragraph", text: "2002.02.11 ({age}歳)" }],
			},
			{
				label: "学位",
				blocks: [{ type: "paragraph", text: "修士(理学)(新潟大学)" }],
			},
			{
				label: "現職",
				blocks: [
					{
						type: "paragraph",
						text: "サーバーサイドエンジニア\nフラー株式会社 (387A)",
					},
				],
			},
			{
				label: "お住まい",
				blocks: [
					{
						type: "paragraph",
						text: "宮城県石巻市雄勝町(生誕) → \n 岩手県一関市萩荘(高専) →\n 新潟県新潟市西区(大学・大学院) → \n千葉県柏市若柴(柏の葉)(オフィス近郊)",
					},
				],
			},
			{
				label: "資格",
				blocks: [{ type: "paragraph", text: "応用情報技術者試験 (R1年秋)" }],
			},
			{
				label: "メール",
				blocks: [{ type: "paragraph", text: "satodeyannsu♡gmail.com" }],
			},
		],
	},
	sections: {
		career: {
			navLabel: "略歴",
			kicker: "Career",
			heading: "略歴",
			description: "佐藤海音の略歴。",
			entries: [
				{
					label: "2017-2022",
					blocks: [
						{ type: "paragraph", text: "一関高専にいた。" },
						{
							type: "paragraph",
							text: "「電気分解の際、陽極が酸化で侵され溶けていく問題を解決するために金属酸化物素材の研究をします。化学をやりたいんです。」",
						},
						{
							type: "paragraph",
							text: "と言って推薦で入った。直後の合宿でスマホをいじっている人を見つけ、話しかけたら",
						},
						{ type: "paragraph", text: "「家サーバの管理をしている。」" },
						{
							type: "paragraph",
							text: "とのこと。いわゆる黒い画面に白い文字というやつ。スマホでやるやつがあるかね。ただ当時の私にはそんなことできるんだ！って感じで、情報・ソフトウェア系に進む。",
						},
						{
							type: "paragraph",
							text: "その後は教員の名言を管理する名言管理 API を作ってやんわり怒られたり、動的なライブラリ禁止の謎の Web 開発の課題に激昂して自前で SPA を開発したり、Haskell に興味を持って数学力が足りなくて諦めたり色々した。",
						},
						{ type: "paragraph", text: "あとは鬱になった。" },
					],
				},
				{
					label: "2022-2024",
					blocks: [
						{
							type: "paragraph",
							text: "新潟大学理学部理学科数学プログラムとかいう、いわゆる数学科にいた。\n線型代数に微積に位相の基本に関数解析の基本未満の内容を足した知識を得た。",
						},
						{
							type: "paragraph",
							text: "私は勉強人間ではなく研究人間なので学部の間はすんげー辛かった。当然鬱が酷いことになり、中央図書館で突如涙が出てきて母親に",
						},
						{ type: "paragraph", text: "「生きたくも死にたくもない」" },
						{
							type: "paragraph",
							text: "と電話した記憶がある。ADHD/ASD(診断が出た)、及び二次障害としての鬱・睡眠障害みたいな感じになった。この頃から精神科を元気屋さんと呼ぶようになる。使っていいよ。",
						},
					],
				},
				{
					label: "2024-2026",
					blocks: [
						{
							type: "paragraph",
							text: "新潟大学大学院自然科学研究科数理物質科学専攻数理科学コースとかいう、長い名前の数学科の院にいた。\n指導教員に勧められた問題を手伝い、また似たような問題を考えて部分的に解いて修士を出る。\n調和解析・抽象調和解析にまつわる保存問題だが、どうせ万人に一人単位でしか分からないから詳細は書かない。でも訊けば答えるよ。\n学生生活で一番やりがいがあって楽しかった時期だ。",
						},
						{
							type: "paragraph",
							text: "また2024年の9月くらいに内定が出て、2025年5月末くらいからフラー株式会社(387A)で内定者アルバイトを始める。\nクリーンアーキテクチャベースのモダンなアーキテクチャや、IaC についての理解を深めた。社内のなんかを任され、作り始めた。幾つかの案件でなんかした。またフラーのデジタルノートに寄稿した。",
						},
						{
							type: "paragraph",
							text: "なお、M1の時に Twitter(当時) で寄ってきた女性と付き合い始め同棲することになったが、秒で振られ、気が狂う。 折角そのために勤務地を新潟から柏の葉に変えたのにね...。 自薦他薦問わず私を可愛がってくれる方がいらっしゃったらデカい愛のほどご注入ください。",
						},
					],
				},
				{
					label: "2026-",
					blocks: [
						{
							type: "paragraph",
							text: "フラー株式会社(387A)に26卒として新卒入社する。なんだか研修を色々とやっている。",
						},
					],
				},
			],
		},
		hobbies: {
			navLabel: "趣味",
			kicker: "Hobbies",
			heading: "趣味",
			description: "好きなことや日々の関心ごと。",
			entries: [
				{
					label: "紅茶",
					blocks: [
						{
							type: "paragraph",
							text: "緑茶も中国茶(鐵觀音など)もほうじ茶も飲むが、メインは紅茶。ダージリンならマカイバリ茶園のオータムナルかセカンドフラッシュ、あとはウバが好き。",
						},
					],
				},
				{
					label: "万年筆",
					blocks: [
						{
							type: "paragraph",
							text: "小学生時代に書き初めで KAKUNO を使ったのが出会い。その後高専時代に万年筆ユーザを見て再燃。KAKUNO はもちろん好きだし、金ペンなら Pilot Custom 742 FM の半透明緑軸 (限定モデル。良いでしょ～)、Elabo 金属軸 M (赤) を使っている。 また、壊れてしまったが Sailor の名月 (雪月空葉) も使っていた時期がある。 KWZ IG Turquoise が廃盤になったのは悲しいね。 新潟大学時代に万年筆を布教できたのはいい思い出。 私が PENBOX (新潟市西区小針) を紹介したせいで友人たちは合計数十万円溶かしていると思う。",
						},
					],
				},
				{
					label: "ねこ",
					blocks: [{ type: "paragraph", text: "ねこは、好きだよ...？❤️" }],
				},
				{
					label: "短歌",
					blocks: [
						{
							type: "paragraph",
							text: "傑作の短歌だけ紹介していこう。テーマを絵文字で示すよ。",
						},
						{
							type: "quotes",
							items: [
								"❤️・🏥かたちなき淵にぞ映る青空の雲を眺むる君こそ知らね",
								"❤️燻らせた煙に咽ぶ朝ぼらけ留まるところを知らぬと知らば",
								"🏥衝動は潰えてもはやにべもなし俯瞰は愚かアデハデの鬱",
							],
						},
					],
				},
				{
					label: "カメラ",
					blocks: [
						{
							type: "paragraph",
							text: "Nikon ZR を買った。色々撮り始める予定。プロフの写真も Nikon ZR で撮ったもの。",
						},
					],
				},
				{
					label: "音楽",
					blocks: [
						{
							type: "paragraph",
							text: "親のバンドの練習場で育ったので、特に器楽の素養はないが絶対音感があり、ある程度リアルタイムでアナライズ出来る。",
						},
						{ type: "paragraph", text: "「今の B7(b9,b13)さぁ、(略)」" },
						{
							type: "paragraph",
							text: "などと突然レビューを始めることがある。",
						},
					],
				},
				{
					label: "数学",
					blocks: [
						{
							type: "paragraph",
							text: "修士論文の結果は数列空間のpositive-cone (\\ell^1(\\Z)_+) 間の (和と pointwise の積に関する) スペクトル保存写像がそれぞれ形を決定できるというもの (ただし前者の貢献は指導教員によるところが大きく、後者については私のオリジナルだが前者の結果を大いに参考にした上で特性関数に限定した結果であることに注意)。 これを完全に解いた上で、局所コンパクト群や順序 Banach 環に一般化出来ないか、と考えている最中。 私は勉強好きじゃなくて研究が好きなアイデアマンなので抽象調和解析詳しい人色々教えて。 特性関数に制限したところの結果を一般化するところの理論が作れたら、あとはギャップ少ないと思う。 非可換は、知らん。私の指導教員とその指導教員がなんかやっとる。",
						},
					],
				},
				{
					label: "ファッション",
					blocks: [
						{
							type: "paragraph",
							text: "基本的に可愛いものが好きなのでレディースの服ばかり着ている。ただ一人でレディースのコーナーに入るのは気が引けるので女性の友人に選ぶのを手伝ってもらって買っている。柏の葉のららぽーとに行くといるかもしれない。",
						},
						{ type: "paragraph", text: "たまにメンズの服を着て会社に行くと" },
						{
							type: "paragraph",
							text: "「佐藤さんそういうのも着るんですね？」",
						},
						{ type: "paragraph", text: "と言われるようになった。逆だろ。" },
					],
				},
			],
		},
		works: {
			navLabel: "製作",
			kicker: "Works",
			heading: "製作",
			description: "これまでに作ったものや取り組み。",
			entries: [
				{
					label: "IMFMSynth",
					blocks: [
						{ type: "paragraph", text: "[公式サイト](https://imfm-synth.com)" },
						{
							type: "paragraph",
							text: "8 オペレータの FM シンセサイザープラグイン。VST3 / CLAP / AU で出している。",
						},
						{
							type: "paragraph",
							text: "アルゴリズム固定をやめて、オペレータ同士を画面上で矢印を引いて変調ルーティングする方式にした。オペレータは Serum / Vital 形式のウェーブテーブルも読める。エンベロープは多点を手で描く方式で、セグメントごとにカーブが付く。他に 3 段のフィルタセクション、モジュレーションスロット 4 つ、ドライブ・コーラス・ディレイ・リバーブのエフェクトラック、DX7 の .syx バンク読み込み、10 言語対応の UI。",
						},
						{
							type: "paragraph",
							text: "「無料は辛い。万単位は高い。だから間を作った」というのがコンセプト。買い切りで 1 ライセンスにつき 3 台、初回アクティベーション後はオフラインで動く。",
						},
						{
							type: "paragraph",
							text: "サイトには C++ の DSP を WebAssembly にしたブラウザ実機デモを置いてあるので、その場で鳴らせる。",
						},
					],
				},
				{
					label: "短歌共有サイト",
					blocks: [
						{
							type: "paragraph",
							text: "[フロントエンド](https://github.com/skpub/tankas)",
						},
						{
							type: "paragraph",
							text: "[バックエンド](https://github.com/skpub/meigens-api)",
						},
						{
							type: "paragraph",
							text: "OIDCもOAuth2もクリーンアーキテクチャも知らなかった時代に作ったSNSみたいなもの これはフラーのインターン面接で見せるために meigens-api (高専教員の名言を管理するための最悪な API) の応用としてフロントだけ数日で作ったものの気がする。WebSocket を用いてサーバ側から TL の自動更新をかけるようになっているのがセールスポイント。あと何故か SvelteKit で作られている。",
						},
					],
				},
				{
					label: "インモラル大学公式サイト",
					blocks: [
						{
							type: "paragraph",
							text: "[リポジトリ](https://github.com/skpub/IMUweb2)",
						},
						{
							type: "paragraph",
							text: "[インモラル大学公式サイト](https://imu.sk-dev.org)\n20-30代ほどの男女20名強からなる、Discordサーバ・マイクラサーバを通じた雑談コミュニティ、インモラル大学を紹介します。 ブチ遊び、ブチ寄り添い、ブチ生きております。 Discordには部活チャンネル(ねこ・文具・短歌・ぬい・疾患・茶道・写真...)とTimes機能があります。 参加希望は公式サイトより...(などと [公式 X](https://x.com/IMU_gakucho) には書かれている)\nNext.js... で作られている。デザインにこだわった。昔の私はスマホでも PC でもタブを上に作っていたが、\n「普通に考えてスマホで上の方はタップしにくいので下の方に作ろう！」\nと気づいて作り変えてみたのがこれである。 なおこのポートフォリオ自体にもその改修が施されている。",
						},
					],
				},
			],
		},
		blog: {
			navLabel: "note",
			kicker: "Articles",
			heading: "note",
			description: "note記事への入り口。",
			entries: [
				{
					label: "準備中",
					blocks: [
						{
							type: "paragraph",
							text: "note に何か書いたらあとあと追記していくよ。",
						},
					],
				},
			],
		},
	},
};
