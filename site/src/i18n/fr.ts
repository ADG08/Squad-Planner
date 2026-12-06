// The site's texts in French, the default language. en.ts gives the same keys in English:
// its type is this catalog's, so a text missing there fails the check. Strings rendered
// with set:html may hold <strong>, <code> and links.
export const fr = {
	htmlLang: "fr",
	ogLocale: "fr_FR",

	meta: {
		// Search results show about 60 characters of a title and 155 of a description.
		title: "Squad Planner · Bot Discord pour les dispos de ton équipe",
		description:
			"Bot Discord gratuit qui organise les dispos de ton équipe : chacun coche ses créneaux, la grille montre qui peut jouer, et quand. Tous les jeux.",
		privacyTitle: "Confidentialité · Squad Planner",
		privacyDescription: "Les données que Squad Planner enregistre, pourquoi, et comment les supprimer.",
		notFoundTitle: "Page introuvable · Squad Planner",
	},

	nav: {
		how: "Comment ça marche",
		features: "Fonctionnalités",
		faq: "FAQ",
		add: "Ajouter à Discord",
		switchTo: "🇬🇧 EN",
		switchLabel: "Read in English",
		home: "Accueil de Squad Planner",
	},

	hero: {
		badge: "🎮 Bot Discord · gratuit",
		title: "Trouve quand ton équipe peut jouer.",
		subtitle:
			"Chaque semaine, Squad Planner poste un message de dispos dans le salon de ton équipe. Chacun coche ses créneaux en deux clics, et la grille montre tout de suite qui est là, et quand.",
		cta: "Ajouter à Discord",
		secondary: "Comment ça marche",
		perks: ["Gratuit", "Tous les jeux", "Français et anglais"],
	},

	preview: {
		label: "Aperçu de ce que voient les joueurs sur Discord",
		botName: "Squad Planner",
		app: "APPLI",
		today: "Aujourd'hui à 10:00",
		role: "@Phoenix",
		title: "Dispos de la semaine du 07/12 · Team Phoenix",
		legend: "Heure de l'équipe (France) · 🟩 4+ · 🟨 2–3 · ⬛ 1",
		days: ["Lun", "Mar", "Mer", "Jeu", "Ven", "Sam", "Dim"],
		hours: ["18h", "19h", "20h", "21h", "22h", "23h"],
		myDispos: "✏️ Mes dispos",
		unavailable: "🚫 Pas dispo cette semaine",
		who: "👀 Voir qui est dispo…",
		ephemeral: "Seul toi peux voir ceci",
		teamsTitle: "👥 Mes équipes",
		teamsHint: "Clique sur une équipe pour la configurer.",
		teams: [
			{ line: "✅ <strong>Team Phoenix</strong> · <span class='mention'>#dispos-phoenix</span> · <span class='mention'>@Phoenix</span>", button: "Team Phoenix", ready: true },
			{ line: "✅ <strong>Team Hydra</strong> · <span class='mention'>#dispos-hydra</span>", button: "Team Hydra", ready: true },
			{ line: "🛠️ <strong>Les Rookies</strong> · ▰▱  1/2", button: "Les Rookies", ready: false },
		],
		createTeam: "➕ Créer une équipe",
		teamsFooter: "3/20 équipes · 🔒 Réservé aux administrateurs",
	},

	how: {
		title: "Prêt en trois étapes",
		intro: "Pas de site à ouvrir, pas de compte à créer : tout se passe sur Discord.",
		steps: [
			{
				title: "Invite le bot",
				body: "Un clic sur « Ajouter à Discord », puis choisis ton serveur. Le bot se présente et te guide.",
			},
			{
				title: "Crée ton équipe",
				body: "<code>/help</code> → <strong>➕ Créer une équipe</strong>, puis choisis son salon, ou laisse le bot le créer. C'est prêt.",
			},
			{
				title: "Tes joueurs cochent leurs dispos",
				body: "Chaque semaine, un message arrive dans le salon. Un clic sur <strong>✏️ Mes dispos</strong> et la grille se met à jour en direct.",
			},
		],
	},

	features: {
		title: "Tout pour organiser tes sessions",
		intro: "Pensé pour les équipes qui jouent ensemble chaque semaine, quel que soit le jeu.",
		items: [
			{ emoji: "👥", title: "Plusieurs équipes", body: "Jusqu'à 20 équipes par serveur, chacune avec son salon, son rôle et ses réglages." },
			{ emoji: "🟩", title: "Une grille lisible", body: "En image ou en texte. Choisis à partir de combien de joueurs une case passe au vert." },
			{ emoji: "🌍", title: "Fuseaux horaires", body: "Chaque équipe a son fuseau, et chaque joueur peut voir les créneaux à son heure. Les changements d'heure sont suivis tout seuls." },
			{ emoji: "🌙", title: "Soirées tardives", body: "Après-midi et soir, ou un créneau par heure, jusqu'à 5h du matin pour les sessions qui s'éternisent." },
			{ emoji: "📅", title: "Publication automatique", body: "Le message part tout seul chaque semaine, le jour et à l'heure de ton choix, en mentionnant le rôle de l'équipe." },
			{ emoji: "🚀", title: "Mise en place express", body: "Tape un nom et le bot crée lui-même le salon et le rôle de l'équipe." },
			{ emoji: "📣", title: "Annonces", body: "<code>/annonce</code> publie une annonce dans le salon d'une équipe." },
			{ emoji: "🇫🇷", title: "Français et anglais", body: "Chaque équipe choisit sa langue, et le bot s'y tient partout." },
		],
	},

	faq: {
		title: "Questions fréquentes",
		items: [
			{
				q: "C'est gratuit ?",
				a: "Oui. Si tu veux participer aux frais d'hébergement, tu peux <a href='{support}'>soutenir le bot</a>.",
			},
			{
				q: "Quelles permissions demande le bot ?",
				a: "Voir les salons, envoyer des messages, intégrer des liens, joindre des fichiers (l'image de la grille), lire l'historique et mentionner les rôles. <strong>Gérer les salons</strong> et <strong>Gérer les rôles</strong> servent seulement à créer le salon ou le rôle d'une équipe : sans elles, tu choisis un salon et un rôle existants.",
			},
			{
				q: "Un joueur peut-il être dans deux équipes ?",
				a: "Oui. Chaque équipe a son propre calendrier : le joueur remplit ses dispos dans chacune.",
			},
			{
				q: "Qui peut configurer le bot ?",
				a: "Les administrateurs du serveur. Les joueurs, eux, n'ont qu'à cliquer sur les boutons du message de la semaine.",
			},
			{
				q: "Quelles données sont stockées ?",
				a: "Le strict nécessaire : les créneaux cochés par chaque joueur, son fuseau s'il en choisit un, et les réglages des équipes. Aucun message n'est lu ni conservé. Tout est détaillé dans la <a href='{privacy}'>politique de confidentialité</a>.",
			},
			{
				q: "Comment retirer le bot ?",
				a: "Expulse-le du serveur : ses équipes sont mises en pause et il ne publie plus rien.",
			},
		],
	},

	final: {
		title: "Ta prochaine session commence ici.",
		body: "Ajoute Squad Planner à ton serveur, crée ton équipe, et laisse la grille faire le reste.",
		cta: "Ajouter à Discord",
	},

	footer: {
		tagline: "Le planning d'équipe, directement sur Discord.",
		support: "💸 Soutenir le bot",
		github: "Code source",
		privacy: "Confidentialité",
	},

	privacy: {
		title: "Confidentialité",
		updated: "Dernière mise à jour : 6 décembre 2026",
		intro: "Squad Planner n'enregistre que ce qu'il lui faut pour afficher les dispos et publier ses messages. Rien n'est vendu, et rien ne sert à de la publicité.",
		sections: [
			{
				title: "Ce que le bot enregistre",
				items: [
					"Pour chaque joueur qui utilise les boutons : son identifiant Discord, les créneaux qu'il coche et ses « pas dispo », pour chaque semaine, et son fuseau horaire s'il en choisit un.",
					"Pour chaque serveur : son identifiant, ses équipes (nom, identifiants du salon et du rôle choisis, réglages), la langue choisie et la référence des messages publiés par le bot.",
				],
			},
			{
				title: "Ce qu'il n'enregistre pas",
				items: [
					"Le contenu des messages, les pseudos, les avatars ou les adresses e-mail.",
					"Les journaux techniques du bot peuvent contenir le pseudo d'un admin qui modifie un réglage, pour suivre les erreurs. Ils ne sont pas gardés dans la base de données.",
				],
			},
			{
				title: "Combien de temps",
				items: [
					"Les dispos des semaines passées sont conservées.",
					"Si le bot est retiré d'un serveur, ses équipes sont gardées en pause, pour le cas où il reviendrait.",
				],
			},
			{
				title: "Supprimer ses données",
				items: [
					"Ouvre une demande sur <a href='{github}/issues'>GitHub</a> en indiquant ton identifiant Discord ou celui du serveur, et ses données seront effacées.",
				],
			},
			{
				title: "Ce site",
				items: ["Ce site ne dépose aucun cookie et n'utilise aucun outil de mesure d'audience. Ses polices sont hébergées avec lui."],
			},
		],
		back: "← Retour à l'accueil",
	},

	notFound: {
		title: "Cette page n'existe pas.",
		body: "Elle a peut-être quitté l'équipe.",
		back: "Retour à l'accueil",
	},

	og: {
		title: "Trouve quand ton équipe peut jouer.",
		subtitle: "Le planning d'équipe, directement sur Discord.",
	},
};

export type Dict = typeof fr;
