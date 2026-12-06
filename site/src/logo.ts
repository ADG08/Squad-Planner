// The logo: the one source of every place it shows, the header and footer, the favicon,
// the app icons, the share images, and /icons/512.png for the bot's avatar on Discord.
// Drawn on a 32×32 grid, at any size.

// A calendar on the bot's blurple: its two rings, and a week of slots colored as the
// availability grid (green: many players, yellow: some, grey: few).
const shapes = `
	<rect width="32" height="32" rx="8" fill="#5865F2"/>
	<rect x="5" y="9" width="22" height="18" rx="3" fill="#fff" fill-opacity=".18"/>
	<rect x="10" y="5" width="3" height="7" rx="1.5" fill="#fff"/>
	<rect x="19" y="5" width="3" height="7" rx="1.5" fill="#fff"/>
	<rect x="8" y="14" width="5" height="5" rx="1.2" fill="#fff" fill-opacity=".35"/>
	<rect x="13.5" y="14" width="5" height="5" rx="1.2" fill="#57F287"/>
	<rect x="19" y="14" width="5" height="5" rx="1.2" fill="#FEE75C"/>
	<rect x="8" y="20.5" width="5" height="5" rx="1.2" fill="#FEE75C"/>
	<rect x="13.5" y="20.5" width="5" height="5" rx="1.2" fill="#57F287"/>
	<rect x="19" y="20.5" width="5" height="5" rx="1.2" fill="#fff" fill-opacity=".35"/>`;

export function logoSvg(size = 32): string {
	return `<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" viewBox="0 0 32 32" aria-hidden="true">${shapes}</svg>`;
}
