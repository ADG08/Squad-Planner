import { GITHUB_URL, SUPPORT_URL } from "../config.ts";
import { en } from "./en.ts";
import { fr, type Dict } from "./fr.ts";

export const langs = ["fr", "en"] as const;
export type Lang = (typeof langs)[number];

// French puts a no-break space before : ; ? ! » and after «, so a line never starts
// with them.
function frenchSpaces<T>(value: T): T {
	if (typeof value === "string") {
		return value.replace(/ ([:;?!»])/g, " $1").replace(/« /g, "« ") as T;
	}
	if (Array.isArray(value)) {
		return value.map(frenchSpaces) as T;
	}
	if (value && typeof value === "object") {
		return Object.fromEntries(Object.entries(value).map(([k, v]) => [k, frenchSpaces(v)])) as T;
	}
	return value;
}

export const dicts: Record<Lang, Dict> = { fr: frenchSpaces(fr), en };

// Each page's path per language: the privacy page has a translated slug.
export const paths = {
	fr: { home: "/", privacy: "/confidentialite/" },
	en: { home: "/en/", privacy: "/en/privacy/" },
} satisfies Record<Lang, Record<string, string>>;

export type Page = keyof (typeof paths)["fr"];

export function otherLang(lang: Lang): Lang {
	return lang === "fr" ? "en" : "fr";
}

// fill puts the site's links in a text: {support}, {github}, {privacy}.
export function fill(text: string, lang: Lang): string {
	return text
		.replaceAll("{support}", SUPPORT_URL)
		.replaceAll("{github}", GITHUB_URL)
		.replaceAll("{privacy}", paths[lang].privacy);
}
