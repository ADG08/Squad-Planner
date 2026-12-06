import type { Dict } from "./fr.ts";

export const en: Dict = {
	htmlLang: "en",
	ogLocale: "en_US",

	meta: {
		title: "Squad Planner · Find out when your team can play",
		description:
			"Free Discord bot that collects your team's availability every week and shows who can play, and when. Several teams, timezones, in English and French.",
		privacyTitle: "Privacy · Squad Planner",
		privacyDescription: "The data Squad Planner stores, why, and how to delete it.",
		notFoundTitle: "Page not found · Squad Planner",
	},

	nav: {
		how: "How it works",
		features: "Features",
		faq: "FAQ",
		add: "Add to Discord",
		switchTo: "🇫🇷 FR",
		switchLabel: "Lire en français",
		home: "Squad Planner home",
	},

	hero: {
		badge: "🎮 Discord bot · free",
		title: "Find out when your team can play.",
		subtitle:
			"Every week, Squad Planner posts an availability message in your team's channel. Everyone picks their slots in two clicks, and the grid shows right away who's in, and when.",
		cta: "Add to Discord",
		secondary: "How it works",
		perks: ["Free", "Any game", "English and French"],
	},

	preview: {
		label: "Preview of what players see on Discord",
		botName: "Squad Planner",
		app: "APP",
		today: "Today at 10:00 AM",
		role: "@Phoenix",
		title: "Availability for the week of Dec 7 · Team Phoenix",
		legend: "Team time (France) · 🟩 4+ · 🟨 2–3 · ⬛ 1",
		days: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"],
		hours: ["6 PM", "7 PM", "8 PM", "9 PM", "10 PM", "11 PM"],
		myDispos: "✏️ My availability",
		unavailable: "🚫 Not available this week",
		who: "👀 See who's available…",
		ephemeral: "Only you can see this",
		teamsTitle: "👥 My teams",
		teamsHint: "Click a team to set it up.",
		teams: [
			{ line: "✅ <strong>Team Phoenix</strong> · <span class='mention'>#availability-phoenix</span> · <span class='mention'>@Phoenix</span>", button: "Team Phoenix", ready: true },
			{ line: "✅ <strong>Team Hydra</strong> · <span class='mention'>#availability-hydra</span>", button: "Team Hydra", ready: true },
			{ line: "🛠️ <strong>The Rookies</strong> · ▰▱  1/2", button: "The Rookies", ready: false },
		],
		createTeam: "➕ Create a team",
		teamsFooter: "3/20 teams · 🔒 Admins only",
	},

	how: {
		title: "Ready in three steps",
		intro: "No website to open, no account to create: everything happens on Discord.",
		steps: [
			{
				title: "Invite the bot",
				body: "Click “Add to Discord”, then pick your server. The bot introduces itself and guides you.",
			},
			{
				title: "Create your team",
				body: "<code>/help</code> → <strong>➕ Create a team</strong>, then pick its channel, or let the bot create it. Done.",
			},
			{
				title: "Your players pick their slots",
				body: "Every week, a message lands in the channel. One click on <strong>✏️ My availability</strong> and the grid updates live.",
			},
		],
	},

	features: {
		title: "Everything to organize your sessions",
		intro: "Made for teams that play together every week, whatever the game.",
		items: [
			{ emoji: "👥", title: "Several teams", body: "Up to 20 teams per server, each with its own channel, role and settings." },
			{ emoji: "🟩", title: "A grid you can read", body: "As an image or as text. Pick from how many players a cell turns green." },
			{ emoji: "🌍", title: "Timezones", body: "Each team has its timezone, and each player can see the slots in their own time. Clock changes are followed by themselves." },
			{ emoji: "🌙", title: "Late nights", body: "Afternoon and evening, or hourly slots, up to 5 AM for the sessions that go on." },
			{ emoji: "📅", title: "Automatic posting", body: "The message goes out by itself every week, on the day and at the time you pick, mentioning the team's role." },
			{ emoji: "🚀", title: "Quick setup", body: "Type a name and the bot creates the team's channel and role itself." },
			{ emoji: "📣", title: "Announcements", body: "<code>/annonce</code> posts an announcement in a team's channel." },
			{ emoji: "🇬🇧", title: "English and French", body: "Each team picks its language, and the bot sticks to it everywhere." },
		],
	},

	faq: {
		title: "FAQ",
		items: [
			{
				q: "Is it free?",
				a: "Yes. If you want to chip in for the hosting, you can <a href='{support}'>support the bot</a>.",
			},
			{
				q: "Which permissions does the bot ask for?",
				a: "View channels, send messages, embed links, attach files (the grid image), read history and mention roles. <strong>Manage Channels</strong> and <strong>Manage Roles</strong> only create a team's channel or role: without them, you pick an existing channel and role.",
			},
			{
				q: "Can a player be in two teams?",
				a: "Yes. Each team has its own calendar: the player fills in their availability in each.",
			},
			{
				q: "Who can set up the bot?",
				a: "The server's admins. Players only click the buttons of the weekly message.",
			},
			{
				q: "What data is stored?",
				a: "Only what's needed: the slots each player picks, their timezone if they pick one, and the teams' settings. No message is read or kept. It's all in the <a href='{privacy}'>privacy policy</a>.",
			},
			{
				q: "How do I remove the bot?",
				a: "Kick it from the server: its teams are paused and it stops posting.",
			},
		],
	},

	final: {
		title: "Your next session starts here.",
		body: "Add Squad Planner to your server, create your team, and let the grid do the rest.",
		cta: "Add to Discord",
	},

	footer: {
		tagline: "Team planning, right on Discord.",
		support: "💸 Support the bot",
		github: "Source code",
		privacy: "Privacy",
	},

	privacy: {
		title: "Privacy",
		updated: "Last updated: December 6, 2026",
		intro: "Squad Planner only stores what it needs to show availability and post its messages. Nothing is sold, and nothing is used for advertising.",
		sections: [
			{
				title: "What the bot stores",
				items: [
					"For each player who uses the buttons: their Discord ID, the slots they pick and their “not available” marks, for each week, and their timezone if they pick one.",
					"For each server: its ID, its teams (name, IDs of the chosen channel and role, settings), the chosen language and the reference of the messages the bot posted.",
				],
			},
			{
				title: "What it doesn't store",
				items: [
					"The content of messages, usernames, avatars or email addresses.",
					"The bot's technical logs may hold the username of an admin who changes a setting, to track errors. They aren't kept in the database.",
				],
			},
			{
				title: "How long",
				items: [
					"The availability of past weeks is kept.",
					"When the bot is removed from a server, its teams are kept paused, in case it comes back.",
				],
			},
			{
				title: "Deleting your data",
				items: [
					"Open a request on <a href='{github}/issues'>GitHub</a> with your Discord ID or your server's, and its data will be erased.",
				],
			},
			{
				title: "This site",
				items: ["This site sets no cookies and uses no analytics. Its fonts are served with it."],
			},
		],
		back: "← Back to home",
	},

	notFound: {
		title: "This page doesn't exist.",
		body: "It may have left the team.",
		back: "Back to home",
	},

	og: {
		title: "Find out when your team can play.",
		subtitle: "Team planning, right on Discord.",
	},
};
