// The share image of each language (1200×630), drawn at build time with satori, then
// turned into a PNG with resvg: what Discord and the other apps show for a link to the site.
import { readFile } from "node:fs/promises";
import { join } from "node:path";

import { Resvg } from "@resvg/resvg-js";
import type { APIRoute, GetStaticPaths } from "astro";
import satori from "satori";

import { dicts, langs, type Lang } from "../../i18n/index.ts";

export const getStaticPaths: GetStaticPaths = () => langs.map((lang) => ({ params: { lang } }));

// satori reads woff and ttf fonts, not the woff2 the pages use.
const font = (file: string) => readFile(join(process.cwd(), "node_modules/@fontsource", file));

// A corner of the weekly grid, in its colors: green from 4 players, yellow from 2.
const grid = [
	[1, 2, 4, 5, 4, 2],
	[0, 1, 2, 2, 1, 0],
	[1, 3, 5, 6, 5, 3],
	[2, 3, 4, 4, 3, 2],
	[1, 1, 2, 3, 2, 0],
];
const color = (n: number) => (n >= 4 ? "#248046" : n >= 2 ? "#B07A12" : n >= 1 ? "#4E5058" : "rgba(128,132,142,0.15)");

type Node = { type: string; props: Record<string, unknown> };
const el = (type: string, style: Record<string, unknown>, children?: unknown): Node => ({ type, props: { style, children } });

export const GET: APIRoute = async ({ params }) => {
	const t = dicts[params.lang as Lang];
	const [display, body] = await Promise.all([
		font("space-grotesk/files/space-grotesk-latin-700-normal.woff"),
		font("inter/files/inter-latin-500-normal.woff"),
	]);

	const square = (fill: string, size: number, radius: number) => el("div", { width: size, height: size, borderRadius: radius, backgroundColor: fill });
	const row = (children: Node[]) => el("div", { display: "flex", gap: 8 }, children);
	const logo = el(
		"div",
		{ display: "flex", flexDirection: "column", justifyContent: "center", alignItems: "center", gap: 8, width: 96, height: 96, borderRadius: 24, backgroundColor: "#5865F2" },
		[row([square("#57F287", 24, 6), square("#FEE75C", 24, 6)]), row([square("#FEE75C", 24, 6), square("rgba(255,255,255,0.35)", 24, 6)])],
	);
	const gridNode = el(
		"div",
		// 6 cells of 44 with gaps of 8 (satori doesn't size it by itself), plus padding and border.
		{ display: "flex", flexDirection: "column", flexShrink: 0, gap: 8, width: 304, padding: 24, borderRadius: 24, backgroundColor: "#2B2D31", borderLeft: "10px solid #FEE75C" },
		grid.map((r) => row(r.map((n) => square(color(n), 44, 9)))),
	);

	const svg = await satori(
		el(
			"div",
			{
				display: "flex",
				width: "100%",
				height: "100%",
				alignItems: "center",
				gap: 96,
				padding: "64px 72px",
				backgroundColor: "#111214",
				backgroundImage: "linear-gradient(135deg, rgba(88,101,242,0.45) 0%, rgba(17,18,20,0) 55%, rgba(36,128,70,0.25) 100%)",
				color: "#F2F3F5",
				fontFamily: "Inter",
			},
			[
				el("div", { display: "flex", flexDirection: "column", width: 600 }, [
					el("div", { display: "flex", alignItems: "center", gap: 20 }, [
						logo,
						el("div", { fontFamily: "Space Grotesk", fontSize: 44 }, "Squad Planner"),
					]),
					el("div", { marginTop: 48, fontFamily: "Space Grotesk", fontSize: 64, lineHeight: 1.05 }, t.og.title),
					el("div", { marginTop: 24, fontSize: 30, color: "#B5BAC1" }, t.og.subtitle),
				]),
				gridNode,
			],
		) as never,
		{
			width: 1200,
			height: 630,
			fonts: [
				{ name: "Space Grotesk", data: display, weight: 700, style: "normal" },
				{ name: "Inter", data: body, weight: 500, style: "normal" },
			],
		},
	);
	const png = new Resvg(svg).render().asPng();
	return new Response(new Uint8Array(png), { headers: { "Content-Type": "image/png" } });
};
