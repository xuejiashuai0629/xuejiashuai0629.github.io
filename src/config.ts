import type {
	ExpressiveCodeConfig,
	LicenseConfig,
	NavBarConfig,
	ProfileConfig,
	SiteConfig,
} from "./types/config";

export const siteConfig: SiteConfig = {
	title: "Kio",
	subtitle: "Building small software for global users.",
	lang: "en",
	themeColor: {
		hue: 158,
		fixed: true,
	},
	banner: {
		enable: false,
		src: "assets/images/kio-banner.jpg",
		position: "center",
		credit: {
			enable: false,
			text: "",
			url: "",
		},
	},
	toc: {
		enable: true,
		depth: 2,
	},
	favicon: [
		{
			src: "/favicon.svg",
			sizes: "any",
		},
	],
};

export const navBarConfig: NavBarConfig = {
	links: [
		{ name: "Home", url: "/" },
		{ name: "Writing", url: "/blog/" },
		{ name: "Products", url: "/products/" },
		{ name: "About", url: "/about/" },
	],
};

export const profileConfig: ProfileConfig = {
	avatar: "assets/images/kio-avatar.jpg",
	name: "Kio",
	bio: "Building small software for global users.",
	links: [
		{
			name: "X / Twitter",
			icon: "simple-icons:x",
			url: "https://x.com/xbbuon",
		},
		{
			name: "Xiaohongshu",
			icon: "simple-icons:xiaohongshu",
			url: "https://www.xiaohongshu.com/user/profile/6b2a5df7000000003301ad84",
		},
		{
			name: "GitHub",
			icon: "fa6-brands:github",
			url: "https://github.com/xuejiashuai0629",
		},
		{
			name: "Email",
			icon: "fa6-solid:envelope",
			url: "mailto:jiashuaixue94@gmail.com",
		},
	],
};

export const licenseConfig: LicenseConfig = {
	enable: true,
	name: "CC BY-NC-SA 4.0",
	url: "https://creativecommons.org/licenses/by-nc-sa/4.0/",
};

export const expressiveCodeConfig: ExpressiveCodeConfig = {
	theme: "github-dark",
};
