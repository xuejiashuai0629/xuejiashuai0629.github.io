export type KioLang = "en" | "zh";

export const KIO_EMAIL = "jiashuaixue94@gmail.com";

export interface KioNavItem {
	name: string;
	url: string;
}

export interface KioSocial {
	name: string;
	icon: string;
	url: string;
}

export function kioPath(lang: KioLang, path = "/"): string {
	const normalized = path === "/" ? "/" : `/${path.replace(/^\/+|\/+$/g, "")}/`;
	if (lang === "zh") {
		return normalized === "/" ? "/zh/" : `/zh${normalized}`;
	}
	return normalized;
}

export function getKioNav(lang: KioLang): KioNavItem[] {
	const labels =
		lang === "zh"
			? { home: "首页", writing: "文章", products: "产品", about: "关于" }
			: { home: "Home", writing: "Writing", products: "Products", about: "About" };

	return [
		{ name: labels.home, url: kioPath(lang, "/") },
		{ name: labels.writing, url: kioPath(lang, "/blog/") },
		{ name: labels.products, url: kioPath(lang, "/products/") },
		{ name: labels.about, url: kioPath(lang, "/about/") },
	];
}

const socials: Array<{ name: Record<KioLang, string>; icon: string; url: string }> = [
	{
		name: { en: "X / Twitter", zh: "X（推特）" },
		icon: "simple-icons:x",
		url: "https://x.com/xbbuon",
	},
	{
		name: { en: "Xiaohongshu", zh: "小红书" },
		icon: "simple-icons:xiaohongshu",
		url: "https://www.xiaohongshu.com/user/profile/6b2a5df7000000003301ad84",
	},
	{
		name: { en: "GitHub", zh: "GitHub" },
		icon: "fa6-brands:github",
		url: "https://github.com/xuejiashuai0629",
	},
	{
		name: { en: "Email", zh: "邮箱" },
		icon: "fa6-solid:envelope",
		url: `mailto:${KIO_EMAIL}`,
	},
];

export function getKioSocials(lang: KioLang): KioSocial[] {
	return socials.map((item) => ({
		name: item.name[lang],
		icon: item.icon,
		url: item.url,
	}));
}

export const commonCopy = {
	en: {
		footerNavLabel: "Footer navigation",
		footerMotto: "Building small software for global users.",
		footerSchool: "Zhejiang University · Chu Kochen Honors College",
		languageSwitch: "中文",
		languageSwitchLabel: "Switch to Chinese",
		navLabel: "Main navigation",
		homeLabel: "Kio · Home",
		menuLabel: "Open menu",
	},
	zh: {
		footerNavLabel: "页脚导航",
		footerMotto: "为全球用户做小而美的软件。",
		footerSchool: "浙江大学竺可桢学院",
		languageSwitch: "EN",
		languageSwitchLabel: "Switch to English",
		navLabel: "主导航",
		homeLabel: "Kio · 首页",
		menuLabel: "打开菜单",
	},
} as const;

export const homeCopy = {
	en: {
		metaTitle: "Building small software for global users",
		metaDescription:
			"Kio is a first-year student at Zhejiang University's Chu Kochen Honors College, building small software for global users. I write down what breaks. Shipping in public.",
		eyebrow: "Zhejiang University · Chu Kochen Honors College",
		heroTagline: "Small software, built in public",
		heroLeadTop: "Building small software",
		heroLeadBottom: "for global users.",
		heroLines: ["Freshman at ZJU.", "I write down what breaks.", "Shipping in public."],
		heroPrimary: "See what I'm building",
		heroGhost: "About me",
		scrollCue: "Preface",
		sideText: "Mist, rain, and hills",
		sideBy: "after Su Shi",
		portraitAlt: "Kio's avatar: a girl with blue hair, a black winged hat, and a red hanfu",
		portraitCaption: "Books · Code · Mountains",
		prefaceKicker: "Preface",
		prefaceTitle: "Small, beautiful things.",
		prefaceLead: "I'm Kio, a first-year student at Zhejiang University's Chu Kochen Honors College.",
		prefaceBody:
			"I write down what I've built, the mistakes I've made, and the lessons I've figured out along the way. If any of it interests you, I'd love to hear from you.",
		prefaceQuote: "Make it real. Then write it down.",
		nowKicker: "Now",
		nowTitle: "What I'm working on",
		nowSub: "Three things on my desk, in a season of building.",
		nowItems: [
			{
				index: "I",
				no: "01",
				glyph: "Quant",
				tag: "Quantitative Trading · Single Commodity Futures",
				title: "Quantitative Trading",
				desc: "Looking for edges in price and probability that can be validated again and again.",
				meta: "One market · Systematic trading",
			},
			{
				index: "II",
				no: "02",
				glyph: "Travel",
				tag: "Consumer · Creative Travel",
				title: "Creative Travel Ecosystem",
				desc: "A place where a trip's inspiration, routes, and fellow travelers come together.",
				meta: "For travelers · Consumer app",
			},
			{
				index: "III",
				no: "03",
				glyph: "Fuse",
				tag: "B2B · Australia",
				title: "Fuse",
				desc: "Helping Australian subcontractors chase payments and stand up for what they're owed.",
				meta: "Australian market · Subcontractors",
			},
		],
		status: "In progress",
		worksKicker: "Works",
		worksTitle: "Work & Writing",
		worksSub: "A little white space for now — stories will grow here.",
		productLabel: "Products",
		productTitle: "Products",
		productDesc: "New work is still taking shape.",
		productMark: "P",
		productLink: "See what I'm working on",
		writingLabel: "Writing",
		writingTitle: "Writing",
		writingDesc: "The ink isn't dry yet — more to come.",
		writingMark: "W",
		writingLink: "Visit the writing page",
		contactKicker: "Letters",
		contactTitle: "Say hello",
		contactSub: "If you're building something small and beautiful, I'd love to hear about it.",
		copy: "Copy",
		copied: "Copied",
		toast: "Copied to clipboard",
		ornamentLeft: "K",
		ornamentRight: "✦",
	},
	zh: {
		metaTitle: "做小而美的软件",
		metaDescription:
			"Kio，浙江大学竺可桢学院学生。为全球用户做小而美的软件。把做过的事、踩过的坑、想明白的道理写在这里。",
		eyebrow: "浙江大学 · 竺可桢学院",
		heroTagline: "做小而美的软件",
		heroLeadTop: "为全球用户，",
		heroLeadBottom: "做小而美的软件。",
		heroLines: ["浙江大学大一学生。", "把踩过的坑写下来。", "公开构建，持续交付。"],
		heroPrimary: "看看我在做的事",
		heroGhost: "关于我",
		scrollCue: "卷首",
		sideText: "山色空蒙雨亦奇",
		sideBy: "苏轼 · 饮湖上初晴后雨",
		portraitAlt: "Kio 的头像：蓝发、戴黑色长翅帽、身穿红色汉服的女孩",
		portraitCaption: "读书 · 写代码 · 看山水",
		prefaceKicker: "序",
		prefaceTitle: "写一些小而美的东西。",
		prefaceLead: "我是 Kio，浙江大学竺可桢学院的大一学生。",
		prefaceBody:
			"我把做过的事、踩过的坑、想明白的道理，都记在这里。如果你碰巧感兴趣，欢迎来信。",
		prefaceQuote: "把事做成，再把它写下来。",
		nowKicker: "今",
		nowTitle: "此刻在做的事",
		nowSub: "正在做的三件事，在一段专心做事的时节里。",
		nowItems: [
			{
				index: "壹",
				no: "01",
				glyph: "量",
				tag: "量化 · 单一商品期货",
				title: "单一商品期货量化",
				desc: "在 K 线与概率之间，寻找可以反复验证的边际。",
				meta: "单一品种 · 系统化交易",
			},
			{
				index: "贰",
				no: "02",
				glyph: "游",
				tag: "面向消费者 · 创意旅游生态",
				title: "创意旅游生态应用",
				desc: "把一趟旅行的灵感、路线与同行的人，安放在同一个地方。",
				meta: "面向旅行者 · 生态应用",
			},
			{
				index: "叁",
				no: "03",
				glyph: "信",
				tag: "面向企业 · 澳洲市场",
				title: "Fuse",
				desc: "帮助澳洲分包商催收维权，让应得的款项不再被拖延。",
				meta: "澳洲市场 · 分包商",
			},
		],
		status: "进行中",
		worksKicker: "作",
		worksTitle: "作品与文字",
		worksSub: "这里暂时留白，等故事长出来。",
		productLabel: "产品",
		productTitle: "产品",
		productDesc: "新作尚未揭幕，正在打磨中。",
		productMark: "作",
		productLink: "先看看我在做的事",
		writingLabel: "文章",
		writingTitle: "文章",
		writingDesc: "墨迹未干，留待来日。",
		writingMark: "文",
		writingLink: "去看看文章页",
		contactKicker: "信",
		contactTitle: "不妨来信",
		contactSub: "如果你也在做着什么小而美的东西，欢迎来信。",
		copy: "复制",
		copied: "已复制",
		toast: "已复制到剪贴板",
		ornamentLeft: "云",
		ornamentRight: "起",
	},
} as const;

export const productsCopy = {
	en: {
		metaTitle: "Products",
		metaDescription:
			"Three things Kio is building: quantitative trading in a single commodity future, a creative travel ecosystem, and Fuse for Australian subcontractors.",
		kicker: "Products",
		title: "What I'm building",
		lead: "Small software, built one at a time.",
		desc: "Three things in the works — some about numbers, some about faraway places, and some about getting people what they're owed.",
		heroWord: "W",
		projects: [
			{
				no: "01",
				glyph: "Quant",
				tag: "Quantitative Trading · Single Commodity Futures",
				title: "Quantitative Trading",
				desc: "A systematic research process built around a single commodity futures market — from data and signals to execution.",
				note: "More than predicting direction, I care whether the method can be validated again and again across different market regimes.",
				tags: ["Quant research", "Systematic trading", "Single market"],
				status: "In progress",
			},
			{
				no: "02",
				glyph: "Travel",
				tag: "Consumer · Creative Travel",
				title: "Creative Travel Ecosystem",
				desc: "A consumer app that connects inspiration, routes, and the people you travel with.",
				note: "So travel is more than a checklist — it becomes something you create together and remember well.",
				tags: ["Consumer", "Travel", "Ecosystem"],
				status: "In progress",
			},
			{
				no: "03",
				glyph: "Fuse",
				tag: "B2B · Australia",
				title: "Fuse",
				desc: "A collections and claims tool for Australian subcontractors.",
				note: "So the people who do the work don't have to keep chasing what they're owed.",
				tags: ["B2B", "Australia", "Collections"],
				status: "In progress",
			},
		],
		moreMark: "✦",
		moreKicker: "More to come",
		moreTitle: "More work, on the way.",
		moreText:
			"Some ideas are still on paper; some code isn't finished yet. When they're a little more grown up, they'll show up here.",
		backHome: "Back home",
		sayHello: "Say hello",
	},
	zh: {
		metaTitle: "产品",
		metaDescription:
			"Kio 正在做的三件事：单一商品期货量化、创意旅游生态应用，以及面向澳洲分包商的 Fuse。",
		kicker: "作",
		title: "在做的事",
		lead: "一件一件，把小软件做出来。",
		desc: "三件正在打磨的事。有的关于数字，有的关于远方，有的关于把应得的东西拿回来。",
		heroWord: "行",
		projects: [
			{
				no: "01",
				glyph: "量",
				tag: "量化 · 单一商品期货",
				title: "单一商品期货量化",
				desc: "围绕单一商品期货品种，搭建从数据、信号到执行的系统化研究。",
				note: "比起预测涨跌，我更关心的是：这套方法能不能在不同的市场阶段里被反复验证。",
				tags: ["量化研究", "系统化交易", "单一品种"],
				status: "进行中",
			},
			{
				no: "02",
				glyph: "游",
				tag: "面向消费者 · 创意旅游生态",
				title: "创意旅游生态应用",
				desc: "一个面向旅行者的应用，把灵感、路线与同行的人连接起来。",
				note: "让旅行不只是打卡，而是一段可以被共同创作、被好好记住的经历。",
				tags: ["面向消费者", "旅行", "生态应用"],
				status: "进行中",
			},
			{
				no: "03",
				glyph: "信",
				tag: "面向企业 · 澳洲市场",
				title: "Fuse",
				desc: "面向澳洲分包商的催收维权工具。",
				note: "让埋头干活的人，不必再为应得的款项反复奔走。",
				tags: ["面向企业", "澳洲市场", "催收维权"],
				status: "进行中",
			},
		],
		moreMark: "待",
		moreKicker: "留白",
		moreTitle: "更多作品，正在路上。",
		moreText:
			"有些想法还在纸上，有些代码还没写完。等它们长大一点，会出现在这里。",
		backHome: "回到首页",
		sayHello: "来信聊聊",
	},
} as const;

export const aboutCopy = {
	en: {
		metaTitle: "About",
		metaDescription:
			"Kio is a first-year student in the Mixed Class (Computer Science) at Zhejiang University's Chu Kochen Honors College.",
		kicker: "About",
		title: "About me",
		lead: "Hello, I'm Kio.",
		heroWord: "K",
		cardSubtitle: "Builder · Writer",
		meta: [
			"Zhejiang University · Chu Kochen Honors College",
			"Mixed Class · Computer Science",
			"First-year student",
		],
		tagline: "Building small software for global users.",
		avatarAlt: "Kio's avatar: a girl with blue hair, a black winged hat, and a red hanfu",
		whoTitle: "Who I am",
		whoP1: "I'm Kio. Born in 2008, I'm a first-year student in the Mixed Class (Computer Science track) at Zhejiang University's Chu Kochen Honors College.",
		whoP2:
			"My main focus right now is quantitative trading in a single commodity futures market. Alongside that, I'm building small software products for global users and documenting the process on X and Xiaohongshu. This site is my public notebook.",
		nowTitle: "What I'm doing now",
		items: [
			{
				glyph: "Quant",
				title: "Quantitative Trading in a Single Commodity Future",
				desc: "The thing I spend the most time on. Between probability and discipline, I'm sharpening a system that can be validated again and again.",
			},
			{
				glyph: "Travel",
				title: "Creative Travel Ecosystem",
				desc: "A consumer app for travelers that connects inspiration, routes, and the people you travel with.",
			},
			{
				glyph: "Fuse",
				title: "Fuse",
				desc: "A B2B tool for Australian subcontractors, helping them collect payments and defend their rights.",
			},
			{
				glyph: "Write",
				title: "Small Software & Writing",
				desc: "Writing about building products, growth, mistakes, and lessons — on X and Xiaohongshu.",
			},
		],
		siteTitle: "About this site",
		siteP1:
			"This is my public notebook. I write honest notes on shipping software, quantitative trading, products, and personal growth.",
		siteP2:
			"I can't promise every post is right, but I do promise each one comes from something I've actually done. If it happens to help you, even better.",
		futureTitle: "What's next",
		futureText:
			"I plan to build a company using the opportunities Zhejiang University offers; the direction isn't settled yet. Until then, I'll keep finishing the small things in my hands — and keep looking for a problem worth years of my life.",
		contactKicker: "Say hello",
		credit:
			"Built with Astro and the Fuwari theme, hosted on GitHub Pages. Avatar and visual assets generated with AI.",
	},
	zh: {
		metaTitle: "关于",
		metaDescription: "Kio，浙江大学竺可桢学院 2026 级本科生，混合班计算机科学方向。",
		kicker: "己",
		title: "关于我",
		lead: "你好，我是 Kio。",
		heroWord: "我",
		cardSubtitle: "做小而美的东西",
		meta: ["浙江大学 · 竺可桢学院", "混合班 · 计算机科学方向", "2026 级"],
		tagline: "为全球用户做小而美的软件。",
		avatarAlt: "Kio 的头像：蓝发、戴黑色长翅帽、身穿红色汉服的女孩",
		whoTitle: "我是谁",
		whoP1: "我是 Kio。2008 年出生，浙江大学竺可桢学院 2026 级本科生，混合班计算机科学方向。",
		whoP2:
			"目前在做的最主要的事是单一商品期货量化；同时在做小软件出海，并在 X、小红书上记录过程。我把这个网站当作自己的公开笔记本。",
		nowTitle: "现在在做的事",
		items: [
			{
				glyph: "量",
				title: "单一商品期货量化",
				desc: "目前投入最多的一件事。在概率与纪律之间，打磨一套可以反复验证的系统。",
			},
			{
				glyph: "游",
				title: "创意旅游生态应用",
				desc: "一个面向旅行者的应用，把灵感、路线与同行的人连在一起。",
			},
			{
				glyph: "信",
				title: "Fuse",
				desc: "为澳洲分包商做的工具，帮助他们催收、维权。",
			},
			{
				glyph: "文",
				title: "小软件出海与写作",
				desc: "把做产品、做增长、踩坑与想明白的事写下来，发在 X 和小红书。",
			},
		],
		siteTitle: "关于这个网站",
		siteP1: "这里是我的公开笔记本。我会写下出海、量化、产品和个人成长里的真实记录。",
		siteP2: "不保证每篇都正确，但保证每篇都来自做过的事。如果刚好对你有用，那就更好了。",
		futureTitle: "未来",
		futureText:
			"计划利用浙江大学的平台优势去创业，方向还没有确定。在那之前，先把手里的小事一件件做成，并持续寻找那个值得投入很多年的问题。",
		contactKicker: "不妨来信",
		credit: "本站使用 Astro 与 Fuwari 主题改造，托管于 GitHub Pages。头像与视觉素材由 AI 生成。",
	},
} as const;

export const blogCopy = {
	en: {
		metaTitle: "Writing",
		metaDescription: "Kio's writing on shipping software, quantitative trading, products, and lessons learned.",
		kicker: "Writing",
		title: "Writing",
		sub: "Notes on what I've built, what broke, and what I've figured out.",
		emptyMark: "E",
		emptyLabel: "Coming soon",
		emptyTitle: "The first essay is on its way.",
		emptyBefore: "The ink isn't dry yet, so I've left a little white space. For now, head back to the ",
		emptyLinkHome: "homepage",
		emptyMiddle: " to see what I'm working on, or drop by the ",
		emptyLinkAbout: "about page",
		emptyAfter: " to say hello.",
	},
	zh: {
		metaTitle: "文章",
		metaDescription: "Kio 的文章：出海、量化、产品与踩过的坑。",
		kicker: "文",
		title: "文章",
		sub: "把做过的事、踩过的坑、想明白的道理，写在这里。",
		emptyMark: "待",
		emptyLabel: "即将更新",
		emptyTitle: "第一篇文章，还在路上。",
		emptyBefore: "墨迹未干，先留一处白。你可以先去",
		emptyLinkHome: "首页",
		emptyMiddle: "看看我现在在做的事，或者去",
		emptyLinkAbout: "关于",
		emptyAfter: "认识我。",
	},
} as const;

export const archiveCopy = {
	en: {
		metaTitle: "Archive",
		metaDescription: "Every post on Kio's site, in one place.",
		kicker: "Archive",
		title: "Archive",
		sub: "Everything I've published, in one place.",
		empty: "No posts yet. The first one is on its way.",
		backHome: "Back home",
	},
	zh: {
		metaTitle: "归档",
		metaDescription: "Kio 的全部文章归档。",
		kicker: "归档",
		title: "归档",
		sub: "已经发布的全部内容。",
		empty: "还没有文章，第一篇正在路上。",
		backHome: "回到首页",
	},
} as const;
