// The logo as PNG icons, drawn at build time with resvg: 48 for search results, 180 for
// Apple devices, 192 and 512 for Android, 512 for the bot's avatar on Discord.
import { Resvg } from "@resvg/resvg-js";
import type { APIRoute, GetStaticPaths } from "astro";

import { logoSvg } from "../../logo.ts";

export const getStaticPaths: GetStaticPaths = () => [48, 180, 192, 512].map((size) => ({ params: { size: String(size) } }));

export const GET: APIRoute = ({ params }) => {
	const size = Number(params.size);
	const png = new Resvg(logoSvg(size), { fitTo: { mode: "width", value: size } }).render().asPng();
	return new Response(new Uint8Array(png), { headers: { "Content-Type": "image/png" } });
};
