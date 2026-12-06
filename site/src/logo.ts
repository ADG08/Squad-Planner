// The logo: the one source of every place it shows, the header and footer, the favicon,
// the app icons, the share images, and /icons/512.png for the bot's avatar on Discord.
// Drawn on a 32×32 grid, at any size.

// A corner of the availability grid, in the bot's colors, on its blurple.
const shapes = `
	<rect width="32" height="32" rx="8" fill="#5865F2"/>
	<rect x="7" y="7" width="8" height="8" rx="2" fill="#57F287"/>
	<rect x="17" y="7" width="8" height="8" rx="2" fill="#FEE75C"/>
	<rect x="7" y="17" width="8" height="8" rx="2" fill="#FEE75C"/>
	<rect x="17" y="17" width="8" height="8" rx="2" fill="#fff" fill-opacity=".35"/>`;

export function logoSvg(size = 32): string {
	return `<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" viewBox="0 0 32 32" aria-hidden="true">${shapes}</svg>`;
}
