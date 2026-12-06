// Where the site is served: canonical links, sitemap and share images use it.
export const SITE_URL = "https://squadplanner.andredr.fr";

// The ID of the production Discord application (portal → General Information →
// Application ID), for the invite links. Empty, the build warns.
export const DISCORD_CLIENT_ID = "1475549692447297739";

// The permissions the bot asks for, as in the README: view channels, send messages,
// embed links, attach files (the grid image), read history, mention roles, plus manage
// channels and roles to create a team's own from /help.
export const INVITE_PERMISSIONS = "268684304";

export const INVITE_URL = `https://discord.com/oauth2/authorize?client_id=${DISCORD_CLIENT_ID}&scope=bot+applications.commands&permissions=${INVITE_PERMISSIONS}`;

export const SUPPORT_URL = "https://revolut.me/adg01";
export const GITHUB_URL = "https://github.com/ADG08/Squad-Planner";
