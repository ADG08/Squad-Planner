import { SITE_URL } from "./config.ts";
import { dicts, fill, paths, type Lang } from "./i18n/index.ts";

// The text of a catalog entry without its HTML, as structured data wants it.
function plain(html: string): string {
	return html.replace(/<[^>]+>/g, "").replace(/\s+/g, " ").trim();
}

// The structured data of the home page, for search engines: the bot as a free app, and
// its questions and answers.
export function homeStructuredData(lang: Lang): object[] {
	const t = dicts[lang];
	return [
		{
			"@context": "https://schema.org",
			"@type": "SoftwareApplication",
			name: "Squad Planner",
			url: new URL(paths[lang].home, SITE_URL).href,
			description: t.meta.description,
			image: new URL("/icons/512.png", SITE_URL).href,
			applicationCategory: "GameApplication",
			operatingSystem: "Discord",
			inLanguage: t.htmlLang,
			offers: { "@type": "Offer", price: "0", priceCurrency: "EUR" },
		},
		{
			"@context": "https://schema.org",
			"@type": "FAQPage",
			inLanguage: t.htmlLang,
			mainEntity: t.faq.items.map((item) => ({
				"@type": "Question",
				name: plain(item.q),
				acceptedAnswer: { "@type": "Answer", text: plain(fill(item.a, lang)) },
			})),
		},
	];
}
