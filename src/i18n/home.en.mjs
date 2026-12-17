// English version of the home page.
// build.mjs reads index.html (the French source), applies these [french, english]
// replacements in order (every occurrence), and writes en/index.html.
// The build FAILS if a French string is no longer found in index.html, and if French
// text is left over after the replacements: when you change French copy on the home,
// update the matching line here.
// Not listed here because build.mjs handles them: the service-page links
// (/developpeur-laravel/ → /en/laravel-developer/ …) and the FR · EN switcher.
// Copy rules: "you", direct and a little mischievous, US spelling, no "!", no em dash
// in body copy, no invented figures, reviews or clients. YouTube videos are in French: say so.

export const replacements = [
    // Before / after comparator
    [`<span class="eyebrow">Avant / après</span>`, `<span class="eyebrow">Before / after</span>`],
    [`Ton tableur, <span class="serif-accent">en mieux.</span>`, `Your spreadsheet, <span class="serif-accent">but better.</span>`],
    [`Des doublons, des dates dans tous les sens, un fichier que personne n'ose toucher. J'en fais un outil clair, que toute ton équipe utilise sans se marcher dessus.`, `Duplicates, dates in every format, a file nobody dares to touch. I turn it into a clear tool your whole team can use without stepping on each other's toes.`],
    [`Bonjour Ludo, j'aimerais remplacer un tableur par un vrai outil :`, `Hi Ludo, I'd like to replace a spreadsheet with a real tool:`],
    [`Remplacer mon tableur`, `Replace my spreadsheet`],
    [`<strong>Interventions</strong><span class="cmp-add">Ajouter</span>`, `<strong>Jobs</strong><span class="cmp-add">Add</span>`],
    [`<span>Date</span><span>Équipe</span><span>Statut</span>`, `<span>Date</span><span>Team</span><span>Status</span>`],
    [`<span>12 mars</span>`, `<span>Mar 12</span>`],
    [`<span>13 mars</span>`, `<span>Mar 13</span>`],
    [`<span>14 mars</span>`, `<span>Mar 14</span>`],
    [`<span>15 mars</span>`, `<span>Mar 15</span>`],
    [`cmp-ok">Confirmé<`, `cmp-ok">Confirmed<`],
    [`cmp-wip">En cours<`, `cmp-wip">In progress<`],
    [`cmp-done">Terminé<`, `cmp-done">Done<`],
    [`</i>Léa</span>`, `</i>Lea</span>`],
    [`<b>Mme Martin</b>`, `<b>Ms. Martin</b>`],
    [`<b>Garage Leroy</b>`, `<b>Leroy's Garage</b>`],
    [`<b>Boulangerie Petit</b>`, `<b>Petit Bakery</b>`],
    [`<b>M. Roux</b>`, `<b>Mr. Roux</b>`],
    [`<b>SCI Les Tilleuls</b>`, `<b>Linden Properties</b>`],
    [`Rappel envoyé à Mme Martin`, `Reminder sent to Ms. Martin`],
    [`<span>Mme Martin</span>`, `<span>Ms. Martin</span>`],
    [`<span>GARAGE LEROY</span><span>mardi</span><span>Paul/Léa</span><span>en cours</span>`, `<span>LEROY GARAGE</span><span>Tuesday</span><span>Paul/Lea</span><span>in progress</span>`],
    [`<span>boulang. Petit</span>`, `<span>petit bakery</span>`],
    [`fait ??`, `done ??`],
    [`<span>M. Roux</span>`, `<span>Mr. Roux</span>`],
    [`#VALEUR`, `#VALUE`],
    [`<span>sci tilleuls</span>`, `<span>linden prop.</span>`],
    [`<span>léa</span><span>voir mail</span>`, `<span>lea</span><span>see email</span>`],
    [`MARTIN (doublon)`, `MARTIN (duplicate)`],
    [`Comparer le tableur et l'outil`, `Compare the spreadsheet and the tool`],
    [`cmp-st-1" aria-hidden="true">Avant<`, `cmp-st-1" aria-hidden="true">Before<`],
    [`cmp-st-2" aria-hidden="true">Après<`, `cmp-st-2" aria-hidden="true">After<`],
    [`Exemple illustratif. Fais glisser la poignée pour comparer.`, `Illustrative example. Drag the handle to compare.`],
    // ---------------------------------------------------------------- <head>
    [`<html lang="fr">`, `<html lang="en">`],
    [`<title>Goblin Studio — Développeur web Laravel sur mesure en Normandie</title>`, `<title>Goblin Studio — Laravel developer for custom web apps and business software</title>`],
    [`content="Développeur PHP / Laravel indépendant en Normandie : applications web sur mesure, outils métier et API pour la France et la Belgique. Formateur Laravel sur YouTube. Premier échange gratuit."`, `content="Independent PHP / Laravel developer based in Normandy, France: custom web apps, business software and APIs for teams in France, Belgium and beyond, fully remote. Laravel teacher on YouTube. Free first call."`],
    [`content="développeur web Normandie, développement web sur mesure, application web sur mesure, outil métier, développeur PHP Laravel, API REST, Goblin Studio"`, `content="freelance Laravel developer, custom web application development, business software, internal tools, PHP developer, REST API, remote web developer Europe, Goblin Studio"`],
    [`<link rel="canonical" href="https://www.goblin-studio.com/">`, `<link rel="canonical" href="https://www.goblin-studio.com/en/">`],
    [`<meta property="og:locale" content="fr_FR">
    <meta property="og:locale:alternate" content="en_US">`, `<meta property="og:locale" content="en_US">
    <meta property="og:locale:alternate" content="fr_FR">`],
    [`content="Goblin Studio — Développement web sur mesure"`, `content="Goblin Studio — Custom web development"`],
    [`content="Applications web sur mesure, outils métier et API en PHP / Laravel. Tes idées, du code propre, des apps qui tournent."`, `content="Custom web apps, business software and APIs in PHP / Laravel. Your ideas, clean code, apps that run."`],
    [`images/social-card.png?v=7`, `images/social-card-en.png?v=1`],
    [`content="Goblin Studio — Tes idées. Du code propre. Des apps qui tournent."`, `content="Goblin Studio — Your ideas. Clean code. Apps that run."`],
    [`<meta property="og:url" content="https://www.goblin-studio.com/">`, `<meta property="og:url" content="https://www.goblin-studio.com/en/">`],

    // JSON-LD: ProfessionalService
    [`"description": "Goblin Studio conçoit et développe des applications web sur mesure, des outils métier et des API en PHP / Laravel. Studio indépendant basé en Normandie."`, `"description": "Goblin Studio designs and builds custom web apps, business software and APIs in PHP / Laravel. Independent studio based in Normandy, France, working remotely with clients in France, Belgium and beyond."`],
    [`"url": "https://www.goblin-studio.com/",`, `"url": "https://www.goblin-studio.com/en/",
      "inLanguage": ["en", "fr"],`],
    [`"image": "https://www.goblin-studio.com/images/social-card.png"`, `"image": "https://www.goblin-studio.com/images/social-card-en.png"`],
    [`"addressRegion": "Normandie"`, `"addressRegion": "Normandy"`],
    [`"knowsAbout": ["Développement web sur mesure", "Applications métier", "PHP", "Laravel", "API REST", "Automatisation", "Maintenance web"]`, `"knowsAbout": ["Custom web development", "Business software", "PHP", "Laravel", "REST APIs", "Automation", "Web application maintenance"]`],
    [`"name": "Services web"`, `"name": "Web services"`],
    [`{ "@type": "Service", "name": "Développement web sur mesure", "description": "Sites web, plateformes personnalisées et applications métier pensées pour leurs utilisateurs." }`, `{ "@type": "Service", "name": "Custom web development", "description": "Websites, custom platforms and business apps designed around the people who use them." }`],
    [`"description": "Architecture robuste, API REST, gestion des données et intégrations entre outils."`, `"description": "Solid architecture, REST APIs, data management and integrations between tools."`],
    [`{ "@type": "Service", "name": "Refonte & optimisation", "description": "Amélioration de l'existant, performances, maintenance et évolution d'applications." }`, `{ "@type": "Service", "name": "Redesign & optimization", "description": "Improving existing apps: performance, maintenance and new features." }`],
    [`{ "@type": "Service", "name": "Automatisation & outils métier", "description": "Réduction des tâches répétitives et connexion des outils de l'entreprise." }`, `{ "@type": "Service", "name": "Automation & business tools", "description": "Fewer repetitive tasks, and the company's tools connected to each other." }`],
    [`"jobTitle": "Développeur fullstack PHP / Laravel et formateur"`, `"jobTitle": "Full-stack PHP / Laravel developer and teacher"`],
    [`"url": "https://www.goblin-studio.com/#about"`, `"url": "https://www.goblin-studio.com/en/#about"`],

    // JSON-LD: FAQ questions (answers are shared with the visible FAQ further down)
    [`"name": "Combien coûte un projet ?"`, `"name": "How much does a project cost?"`],
    [`"name": "Combien de temps faut-il ?"`, `"name": "How long does it take?"`],
    [`"name": "Tu travailles aussi en Belgique ?"`, `"name": "Do you work with clients outside France?"`],
    [`"name": "À qui appartient le code ?"`, `"name": "Who owns the code?"`],
    [`"name": "Et après la mise en ligne ?"`, `"name": "What happens after launch?"`],
    [`"name": "Tu peux reprendre un site existant ?"`, `"name": "Can you take over an existing app?"`],
    [`"name": "Pourquoi PHP et Laravel ?"`, `"name": "Why PHP and Laravel?"`],
    [`"name": "Comment on communique pendant le projet ?"`, `"name": "How do we communicate during the project?"`],
    [`"name": "Tu t'occupes de l'hébergement ?"`, `"name": "Do you handle hosting?"`],
    [`"name": "Je n'ai qu'une idée, c'est trop tôt ?"`, `"name": "I only have an idea. Is it too early?"`],

    // ---------------------------------------------------------------- noscript + header
    [`Pour profiter pleinement du site (animations, formulaire de contact), active JavaScript dans ton navigateur.
            Tu peux aussi me contacter directement par`, `To get the most out of this site (animations, contact form), turn on JavaScript in your browser.
            You can also reach me directly by`],
    [`<a href="tel:+33642498653" class="font-medium underline underline-offset-2">téléphone</a>`, `<a href="tel:+33642498653" class="font-medium underline underline-offset-2">phone</a>`],
    [`underline-offset-2">email</a>
            ou par`, `underline-offset-2">email</a>
            or by`],
    [`aria-label="Goblin Studio, retour en haut"`, `aria-label="Goblin Studio, back to top"`],
    [`aria-label="Navigation principale"`, `aria-label="Main navigation"`],
    [`aria-label="Navigation mobile"`, `aria-label="Mobile navigation"`],
    [`aria-label="Navigation de pied de page"`, `aria-label="Footer navigation"`],
    [`aria-label="Ouvrir le menu"`, `aria-label="Open the menu"`],
    [`>Expertises</a>`, `>Services</a>`],
    [`>Projets</a>`, `>Work</a>`],
    [`>À propos</a>`, `>About</a>`],
    [`>Méthode</a>`, `>Process</a>`],
    [`Parlons de ton projet`, `Start a project`],

    // ---------------------------------------------------------------- hero
    [`Disponible pour de nouveaux projets`, `Available for new projects`],
    [`<span class="sr-only">Goblin Studio, développeur web sur mesure en Normandie (PHP / Laravel) : </span>`, `<span class="sr-only">Goblin Studio, custom web development from Normandy, France (PHP / Laravel): </span>`],
    [`style="--d:0">Tes idées.</span>`, `style="--d:0">Your ideas.</span>`],
    [`style="--d:1">Du code propre.</span>`, `style="--d:1">Clean code.</span>`],
    [`style="--d:2">Des apps qui tournent.</span>`, `style="--d:2">Apps that run.</span>`],
    [`Je conçois et développe des <strong class="text-ink font-medium">applications web sur mesure</strong>, des outils métier et des API en PHP / Laravel, depuis la Normandie, pour la France et la Belgique.`, `I design and build <strong class="text-ink font-medium">custom web apps</strong>, business software and APIs in PHP / Laravel. Based in Normandy, France, working remotely with teams in France, Belgium and beyond.`],
    [`>Voir les projets <svg`, `>See the work <svg`],
    [`<span>Premier échange gratuit</span><span>Sans engagement</span><a href="#youtube" class="hero-reassure-yt">Je forme les devs sur YouTube</a>`, `<span>Free first call</span><span>No commitment</span><a href="#youtube" class="hero-reassure-yt">I teach developers on YouTube</a>`],
    [`<li><strong>24 h</strong><span>pour te répondre</span></li>`, `<li><strong>24 h</strong><span>to get back to you</span></li>`],
    [`<li><strong>FR · BE</strong><span>France et Belgique</span></li>`, `<li><strong>Remote</strong><span>France, Belgium and beyond</span></li>`],
    [`<span>du back-office à l'API</span>`, `<span>from back office to API</span>`],
    [`alt="Avatar de Ludo, le développeur derrière Goblin Studio"`, `alt="Avatar of Ludo, the developer behind Goblin Studio"`],
    [`<strong class="font-medium block">Codé avec du café</strong><span class="text-grayish text-xs">Beaucoup de café, zéro template</span>`, `<strong class="font-medium block">Brewed with coffee</strong><span class="text-grayish text-xs">Lots of coffee, zero templates</span>`],

    // ---------------------------------------------------------------- marquee + sectors
    [`aria-label="Projets et secteurs"`, `aria-label="Projects and sectors"`],
    [`>Immobilier<`, `>Real estate<`],
    [`>Santé<`, `>Healthcare<`],
    [`>Collectivités<`, `>Public sector<`],
    [`>Plateformes<`, `>Platforms<`],
    [`>Restauration<`, `>Restaurants<`],
    [`>Sites vitrines<`, `>Business websites<`],

    // ---------------------------------------------------------------- métiers
    [`Un studio pour <span class="serif-accent">tous les métiers.</span>`, `A studio for <span class="serif-accent">every industry.</span>`],
    [`Immobilier, santé, e-commerce, collectivités : chaque projet part d'un vrai besoin, pas d'un template.`, `Real estate, healthcare, e-commerce, public sector: every project starts from a real need, not a template.`],
    [`aria-label="Quelques projets réalisés"`, `aria-label="A few projects"`],
    [`, voir les projets"`, `, see the work"`],

    // ---------------------------------------------------------------- expertises
    [`<span class="eyebrow">Expertises</span>`, `<span class="eyebrow">Services</span>`],
    [`<span class="sr-only">Mes expertises en développement web : </span>Ce que je construis, <span class="serif-accent">à ta façon.</span>`, `<span class="sr-only">My web development services: </span>What I build, <span class="serif-accent">your way.</span>`],
    [`Du développement technique à la mise en production, je remplace ce qui te ralentit par des outils qui tiennent la route.`, `From the first line of code to production, I replace what slows you down with tools that hold up.`],
    [`Sites &amp; <span class="serif-accent">applications</span>`, `Websites &amp; <span class="serif-accent">apps</span>`],
    [`Rapides, lisibles sur téléphone, pensés pour être trouvés sur Google.`, `Fast, easy to read on a phone, built to be found on Google.`],
    [`<li>Site vitrine</li><li>Refonte de site</li><li>Boutique en ligne</li><li>Espace client</li><li>Réservation en ligne</li><li>Application web</li>`, `<li>Business website</li><li>Website redesign</li><li>Online store</li><li>Customer portal</li><li>Online booking</li><li>Web app</li>`],
    [`Bonjour Ludo, j'ai un projet de site internet :`, `Hi Ludo, I have a website project:`],
    [`Parler de mon site`, `Talk about my website`],
    [`Outils métier <span class="serif-accent">&amp; API</span>`, `Business tools <span class="serif-accent">&amp; APIs</span>`],
    [`Ton activité, tes process, tes données : un outil qui travaille pour toi.`, `Your business, your processes, your data: a tool that works for you.`],
    [`<li>Outil sur mesure</li><li>Back-office</li><li>API &amp; intégrations</li><li>Automatisation</li><li>IA dans tes outils</li><li>Reprise d'un projet</li>`, `<li>Custom tool</li><li>Back office</li><li>APIs &amp; integrations</li><li>Automation</li><li>AI in your tools</li><li>Taking over a project</li>`],
    [`Bonjour Ludo, j'ai besoin d'un outil métier :`, `Hi Ludo, I need a business tool:`],
    [`Parler de mon outil`, `Talk about my tool`],
    [`<h3>Sur mesure</h3>
                    <p>Sites, plateformes et applications métier pensés pour tes utilisateurs et ton activité.</p>`, `<h3>Custom-built</h3>
                    <p>Websites, platforms and business apps designed around your users and your business.</p>`],
    [`<p>Architecture robuste, API REST, gestion des données et intégrations entre tes outils.</p>`, `<p>Solid architecture, REST APIs, data management and integrations between your tools.</p>`],
    [`<h3>Refonte</h3>
                    <p>Amélioration de l'existant, performances, maintenance et évolution de tes applications.</p>`, `<h3>Redesign</h3>
                    <p>Improving what you have: performance, maintenance and new features for your apps.</p>`],
    [`<h3>Automatisation</h3>
                    <p>Moins de tâches répétitives&nbsp;: tes outils connectés, tes process simplifiés.</p>`, `<h3>Automation</h3>
                    <p>Fewer repetitive tasks: your tools connected, your processes simplified.</p>`],
    [`Pas de template recyclé : ton outil est écrit pour toi, et tu sais toujours à qui tu parles.`, `No recycled templates: your tool is written for you, and you always know who you're talking to.`],
    [`<span class="chips-label">En détail</span>`, `<span class="chips-label">In detail</span>`],
    [`>Développeur Laravel<`, `>Laravel developer<`],
    [`>Application métier sur mesure<`, `>Custom business software<`],
    [`>Application métier<`, `>Business software<`],
    [`>API &amp; intégrations<`, `>APIs &amp; integrations<`],
    [`>Refonte &amp; maintenance<`, `>Redesign &amp; maintenance<`],
    [`>Développeur web en Normandie<`, `>Web developer in Normandy<`],

    // ---------------------------------------------------------------- projets
    [`<span class="eyebrow">Sélection</span>`, `<span class="eyebrow">Selected work</span>`],
    [`Projets <span class="serif-accent">réalisés*</span>`, `Projects <span class="serif-accent">shipped*</span>`],
    [`aria-label="Projet précédent"`, `aria-label="Previous project"`],
    [`aria-label="Projet suivant"`, `aria-label="Next project"`],
    [`<span>Glisser</span>`, `<span>Drag</span>`],
    [`aria-label="Projets réalisés, faire défiler horizontalement"`, `aria-label="Projects, scroll horizontally"`],
    [` sur 6"`, ` of 6"`],
    [`alt="JeCherche — plateforme de matching propriétaires / chercheurs"`, `alt="JeCherche, a platform matching property owners with people looking for a home"`],
    [`· Plateforme</span>`, `· Platform</span>`],
    [`Mise en relation entre propriétaires et chercheurs de biens immobiliers en Belgique.`, `Matching property owners with people looking for a home in Belgium.`],
    [`alt="Stock Ath — e-commerce de matériaux de construction et de rénovation"`, `alt="Stock Ath, an online store for building and renovation materials"`],
    [`· E-commerce · Matériaux</span>`, `· E-commerce · Building materials</span>`],
    [`Boutique en ligne de matériaux de construction et de rénovation pour particuliers et professionnels en Belgique.`, `Online store for building and renovation materials, for individuals and trade customers in Belgium.`],
    [`alt="Ophtime — gestion de planning équipe médicale"`, `alt="Ophtime, scheduling for medical teams"`],
    [`· Application web</span>`, `· Web app</span>`],
    [`Gestion de planning et d'horaires pour équipes médicales en ophtalmologie.`, `Scheduling and shift planning for ophthalmology teams.`],
    [`alt="YouHome — agence immobilière premium"`, `alt="YouHome, a premium real estate agency"`],
    [`· Immobilier</span>`, `· Real estate</span>`],
    [`Site vitrine premium pour une agence immobilière avec gestion des biens et mandats.`, `Premium website for a real estate agency, with listings and mandates management.`],
    [`alt="Huggy's, application de gestion d'un réseau de restaurants : commandes fournisseurs, checklists et audits"`, `alt="Huggy's, an app that runs a restaurant chain: supplier orders, checklists and audits"`],
    [`· Restauration</span>`, `· Restaurants</span>`],
    [`Application de gestion pour un réseau de restaurants : commandes fournisseurs calées sur les jours de livraison, réceptions contrôlées avec réclamations automatiques, checklists hebdomadaires, audits qualité et inventaires.`, `Management app for a restaurant chain: supplier orders timed to delivery days, checked deliveries with automatic claims, weekly checklists, quality audits and stock counts.`],
    [`alt="Ville d'Aubange — site institutionnel"`, `alt="City of Aubange, municipal website"`],
    [`· Site institutionnel</span>`, `· Public website</span>`],
    [`>Ville d'Aubange<`, `>City of Aubange<`],
    [`Site officiel de la commune avec gestion des actualités, événements et services aux citoyens.`, `Official website of a Belgian town, with news, events and services for residents.`],
    [`* Projets réalisés en entreprise avant la création de Goblin Studio, principalement en Belgique et au Luxembourg.`, `* Projects built in-house at previous companies, before Goblin Studio, mostly in Belgium and Luxembourg.`],
    [`<span class="chips-label">Par secteur</span>`, `<span class="chips-label">By sector</span>`],
    [`Bonjour Ludo, j'ai un projet dans le secteur Immobilier :`, `Hi Ludo, I have a real estate project:`],
    [`Bonjour Ludo, j'ai un projet dans le secteur Santé :`, `Hi Ludo, I have a healthcare project:`],
    [`Bonjour Ludo, j'ai un projet dans le secteur E-commerce :`, `Hi Ludo, I have an e-commerce project:`],
    [`Bonjour Ludo, j'ai un projet dans le secteur Collectivités :`, `Hi Ludo, I have a public sector project:`],
    [`Bonjour Ludo, j'ai un projet dans le secteur Artisans &amp; commerces :`, `Hi Ludo, I have a project for a trade or shop:`],
    [`Bonjour Ludo, j'ai un projet dans le secteur Associations :`, `Hi Ludo, I have a nonprofit project:`],
    [`>Artisans &amp; commerces<`, `>Trades &amp; shops<`],
    [`>Associations<`, `>Nonprofits<`],

    // ---------------------------------------------------------------- pourquoi moi
    [`<span class="eyebrow">Pourquoi moi</span>`, `<span class="eyebrow">Why me</span>`],
    [`Pourquoi <span class="serif-accent">me confier</span> ton projet.`, `Why <span class="serif-accent">trust me</span> with your project.`],
    [`Un dev indépendant, qui écrit ton code et qui répond au téléphone.`, `An independent developer who writes your code and picks up the phone.`],
    [`<h3>Un seul interlocuteur, du premier appel à la mise en ligne.</h3>`, `<h3>One person, from the first call to launch.</h3>`],
    [`Pas de commercial, pas de chef de projet qui transmet : tu parles directement à celui qui code. Ce que tu dis le lundi est dans le code le mardi.`, `No sales rep, no project manager passing messages along: you talk directly to the person writing the code. What you say on Monday is in the code on Tuesday.`],
    [`<h3>Des outils faits pour ton activité</h3><p>Ton métier, tes mots, tes process. Pas un template qu'on tord pour qu'il rentre.</p>`, `<h3>Tools built for your business</h3><p>Your trade, your words, your processes. Not a template bent out of shape to fit.</p>`],
    [`<h3>Tu suis chaque étape</h3><p>Une préprod pour voir l'avancement quand tu veux, et rien ne part en ligne sans ton accord.</p>`, `<h3>You follow every step</h3><p>A staging site to check progress whenever you like, and nothing goes live without your go-ahead.</p>`],
    [`<h3>Ton code t'appartient</h3><p>Le code source et tous les accès te reviennent. Tu n'es pas enfermé chez moi.</p>`, `<h3>Your code is yours</h3><p>You get the source code and every access. You're never locked in with me.</p>`],
    [`<h3>Réponse sous 24 h</h3><p>Le premier échange est gratuit et sans engagement. On regarde ton besoin avant de parler devis.</p>`, `<h3>Reply within 24 h</h3><p>The first call is free, with no commitment. We look at what you need before we talk quotes.</p>`],
    [`Un projet en tête&nbsp;?`, `Got a project in mind?`],
    [`Parlons-en`, `Let's talk`],

    // ---------------------------------------------------------------- à propos
    [`<span class="eyebrow">À propos</span>`, `<span class="eyebrow">About</span>`],
    [`Un seul dev, <span class="serif-accent">du début à la fin.</span>`, `One developer, <span class="serif-accent">start to finish.</span>`],
    [`Derrière Goblin, il y a Ludo, développeur fullstack basé en Normandie, qui préfère les outils bien pensés aux solutions copiées-collées. Chaque projet commence par une discussion, et c'est lui qui le livre.`, `Behind Goblin is Ludo, a full-stack developer based in Normandy, France, who prefers well-thought-out tools to copy-pasted solutions. Every project starts with a conversation, and he's the one who ships it.`],
    [`<dt>Basé à</dt><dd>Normandie, France</dd>`, `<dt>Based in</dt><dd>Normandy, France</dd>`],
    [`<dt>Zone d'intervention</dt><dd>Partout en France et en Belgique</dd>`, `<dt>Working with</dt><dd>Teams in France, Belgium and beyond, remotely</dd>`],
    [`<dd>PHP, Laravel, Vue.js, MySQL : des outils éprouvés, faits pour durer</dd>`, `<dd>PHP, Laravel, Vue.js, MySQL: proven tools, built to last</dd>`],
    [`<dt>Ton interlocuteur</dt><dd>Ludo, du premier échange à la production</dd>`, `<dt>Your contact</dt><dd>Ludo, from the first call to production</dd>`],
    [`alt="Capture d'Ophtime, une application de planning pour équipes médicales"`, `alt="Screenshot of Ophtime, a scheduling app for medical teams"`],
    [`>Fait main<`, `>Handmade<`],
    [`Réponse sous 24 h`, `Reply within 24 h`],
    [`📍 Normandie`, `📍 Normandy`],
    [`Prof sur YouTube`, `Teaching on YouTube`],

    // ---------------------------------------------------------------- youtube
    [`<span class="eyebrow">Sur YouTube</span>`, `<span class="eyebrow">On YouTube</span>`],
    [`Je code pour toi, <span class="serif-accent">je l'enseigne aux devs.</span>`, `I code for you, <span class="serif-accent">and teach it to devs.</span>`],
    [`Sur ma chaîne, j'apprends à d'autres développeurs à écrire du code propre : Laravel, PHP et maintenant Rust, en français et sans blabla. Expliquer son code à des devs, c'est le meilleur test qui soit. Ton projet est entre de bonnes mains.`, `On my channel, I teach other developers to write clean code: Laravel, PHP and now Rust, in French and straight to the point. Explaining your code to developers is the best test there is. Your project is in good hands.`],
    [`<li>Tutos Laravel et PHP</li>
                        <li>Série « Apprendre Rust »</li>
                        <li>Bonnes pratiques et archi</li>
                        <li>Articles sur Laravel France</li>`, `<li>Laravel and PHP tutorials</li>
                        <li>A “Learn Rust” series</li>
                        <li>Best practices and architecture</li>
                        <li>Articles for Laravel France</li>`],
    [`Voir la chaîne`, `Visit the channel`],
    [`S'abonner, c'est gratuit`, `Subscribe, it's free`],
    [`aria-label="Regarder « Apprendre Rust, épisode 1 » sur la chaîne YouTube de Ludo"`, `aria-label="Watch “Learn Rust, episode 1” (in French) on Ludo's YouTube channel"`],
    [`alt="Miniature de la vidéo « Apprendre Rust, épisode 1 : premiers pas »"`, `alt="Thumbnail of the video “Learn Rust, episode 1: first steps” (in French)"`],
    [`>Nouvelle série<`, `>New series<`],
    [`>Tutos gratuits<`, `>Free tutorials<`],
    [`<strong class="font-medium block">Prof pour les devs</strong>`, `<strong class="font-medium block">Teaching devs</strong>`],

    // ---------------------------------------------------------------- méthode
    [`<span class="eyebrow">La méthode</span>`, `<span class="eyebrow">The process</span>`],
    [`Ton projet, <span class="serif-accent">de A à Z.</span>`, `Your project, <span class="serif-accent">from A to Z.</span>`],
    [`Quatre étapes, sans surprise. Tu suis l'avancement sur une préprod et tu valides chaque étape avant la suivante.`, `Four steps, no surprises. You follow progress on a staging site and approve each step before the next one.`],
    [`preprod.ton-projet.fr`, `staging.your-project.com`],
    [`<i></i>Valider l'étape</span><span class="text-xs text-grayish">Retour envoyé à Ludo</span>`, `<i></i>Approve step</span><span class="text-xs text-grayish">Feedback sent to Ludo</span>`],
    [`>En ligne bientôt<`, `>Live soon<`],
    [`>Étape `, `>Step `],
    [`<h3>On échange</h3>
                    <p>On parle de tes besoins, de tes objectifs et de tes contraintes.</p>`, `<h3>We talk</h3>
                    <p>We go over your needs, your goals and your constraints.</p>`],
    [`<h3>On réfléchit</h3>
                    <p>On définit une solution technique et une direction claire.</p>`, `<h3>We plan</h3>
                    <p>We settle on a technical solution and a clear direction.</p>`],
    [`<h3>On construit</h3>
                    <p>Développement, tests et ajustements au fil du projet.</p>`, `<h3>We build</h3>
                    <p>Development, testing and adjustments as the project goes.</p>`],
    [`<h3>On lance</h3>
                    <p>Mise en production et accompagnement pour la suite.</p>`, `<h3>We launch</h3>
                    <p>Going live, and support for what comes next.</p>`],
    [`<span>Tu reçois</span>`, `<span>You get</span>`],
    [`Un compte rendu écrit</p>`, `A written summary</p>`],
    [`Une proposition chiffrée</p>`, `A detailed quote</p>`],
    [`Un accès à la préprod</p>`, `Access to the staging site</p>`],
    [`La mise en ligne et le suivi</p>`, `Launch and follow-up</p>`],

    // ---------------------------------------------------------------- FAQ
    [`>C'est cher&nbsp;?<`, `>Is it expensive?<`],
    [`>Et la Belgique&nbsp;?<`, `>Outside France?<`],
    [`>Le code est à moi&nbsp;?<`, `>Do I own the code?<`],
    [`>Pourquoi Laravel&nbsp;?<`, `>Why Laravel?<`],
    [`<span class="eyebrow">Questions</span>
                <h2 class="section-title mt-4">Tu demandes. <span class="serif-accent">Je réponds.</span></h2>`, `<span class="eyebrow">Questions</span>
                <h2 class="section-title mt-4">You ask. <span class="serif-accent">I answer.</span></h2>`],
    [`Combien coûte un projet&nbsp;?<`, `How much does a project cost?<`],
    [`Ça dépend de ce qu'on construit. Après un premier échange gratuit, je t'envoie une proposition chiffrée et détaillée. Le prix est fixé avant de commencer, sans surprise ensuite.`, `It depends on what we build. After a free first call, I send you a detailed quote. The price is set before we start, with no surprises later.`],
    [`Combien de temps faut-il&nbsp;?<`, `How long does it take?<`],
    [`Un site sur mesure se compte en semaines, une application métier en quelques mois. Le planning est fixé ensemble dans la proposition, avec des étapes que tu valides au fur et à mesure.`, `A custom website takes weeks, a business app a few months. We set the schedule together in the proposal, with steps you approve along the way.`],
    [`Tu travailles aussi en Belgique&nbsp;?<`, `Do you work with clients outside France?<`],
    [`Oui. Je suis basé en Normandie et je travaille partout en France et en Belgique, à distance, avec des points réguliers en visio.`, `Yes. I'm based in Normandy, France, and work remotely with teams in France, Belgium and beyond, with regular video calls. I work in English or French.`],
    [`À qui appartient le code&nbsp;?<`, `Who owns the code?<`],
    [`À toi. Une fois le projet réglé, le code source et tous les accès te reviennent. Tu n'es pas enfermé chez moi.`, `You do. Once the project is paid for, the source code and every access are yours. You're never locked in with me.`],
    [`Et après la mise en ligne&nbsp;?<`, `What happens after launch?<`],
    [`Je reste là : corrections, mises à jour de sécurité et nouvelles fonctionnalités. On peut prévoir un suivi régulier si tu en as besoin.`, `I stick around: fixes, security updates and new features. We can set up regular maintenance if you need it.`],
    [`Tu peux reprendre un site existant&nbsp;?<`, `Can you take over an existing app?<`],
    [`Oui, c'est même fréquent. Je regarde d'abord le code en place, puis on décide ensemble s'il vaut mieux l'améliorer ou repartir sur une base saine.`, `Yes, it happens a lot. I look at the existing code first, then we decide together whether to improve it or start again on a clean base.`],
    [`Pourquoi PHP et Laravel&nbsp;?<`, `Why PHP and Laravel?<`],
    [`Ce sont des outils éprouvés, rapides à développer et faciles à maintenir. Beaucoup de développeurs les connaissent : tu n'es jamais bloqué, même si un jour tu changes de prestataire.`, `They're proven tools, quick to build with and easy to maintain. Plenty of developers know them: you're never stuck, even if you change developers one day.`],
    [`Comment on communique pendant le projet&nbsp;?<`, `How do we communicate during the project?<`],
    [`Directement avec moi, par email, téléphone ou visio. Tu as accès à une préprod pour voir l'avancement à tout moment.`, `Directly with me, by email, phone or video call. You get access to a staging site to check progress at any time.`],
    [`Tu t&#x27;occupes de l&#x27;hébergement&nbsp;?<`, `Do you handle hosting?<`],
    [`Si tu veux, oui. Je te conseille un hébergement adapté à ton projet et je m'occupe de la mise en place.`, `If you want me to, yes. I recommend hosting that suits your project and set it all up.`],
    [`Je n&#x27;ai qu&#x27;une idée, c&#x27;est trop tôt&nbsp;?<`, `I only have an idea. Is it too early?<`],
    [`Non, c'est le bon moment. On en parle, je t'aide à la clarifier et à définir une première version réaliste.`, `No, it's the right time. We talk it through, I help you sharpen it and define a realistic first version.`],

    // ---------------------------------------------------------------- CTA band
    [`Construisons l'outil qui <span class="serif-accent">te fait gagner du temps.</span>`, `Let's build the tool that <span class="serif-accent">saves you time.</span>`],
    [`Tu me parles de ton métier, je le transforme en une appli qui tourne.`, `You tell me about your business, I turn it into an app that runs.`],
    [`Écrire sur WhatsApp`, `Message on WhatsApp`],
    [`Remplir le formulaire`, `Fill in the form`],

    // ---------------------------------------------------------------- contact
    [`<span class="eyebrow">Le prochain projet</span>`, `<span class="eyebrow">Your next project</span>`],
    [`Un projet.<br><span class="serif-accent">Une vraie discussion.</span>`, `One project.<br><span class="serif-accent">A real conversation.</span>`],
    [`Raconte-moi ton idée, je te réponds sous 24 heures. Tu préfères écrire directement&nbsp;?`, `Tell me about your idea, I'll get back to you within 24 hours. Prefer to write directly?`],
    [`tabular-nums text-ink/70 hover:text-ink transition-colors">06 42 49 86 53</a>`, `tabular-nums text-ink/70 hover:text-ink transition-colors">+33 6 42 49 86 53</a>`],
    [`<span class="text-grayish text-xs">Ludo, en personne</span>`, `<span class="text-grayish text-xs">Ludo, in person</span>`],
    [`<input type="hidden" name="langue" value="fr">`, `<input type="hidden" name="langue" value="en">`],
    [`Bonjour Ludo, je m'appelle`, `Hi Ludo, my name is`],
    [`<label class="sr-only" for="form-name">Ton nom</label>`, `<label class="sr-only" for="form-name">Your name</label>`],
    [`placeholder="ton nom"`, `placeholder="your name"`],
    [`et je voudrais te parler de&nbsp;:`, `and I'd like to talk about:`],
    [`<legend class="sr-only">Type de projet</legend>`, `<legend class="sr-only">Project type</legend>`],
    [`value="Un site sur mesure" required><span>Un site sur mesure</span>`, `value="A custom website" required><span>A custom website</span>`],
    [`value="Une application métier"><span>Une application métier</span>`, `value="A business app"><span>A business app</span>`],
    [`value="Une API"><span>Une API</span>`, `value="An API"><span>An API</span>`],
    [`value="Une refonte"><span>Une refonte</span>`, `value="A redesign"><span>A redesign</span>`],
    [`value="Autre chose"><span>Autre chose</span>`, `value="Something else"><span>Something else</span>`],
    [`Tu peux me répondre à`, `You can reach me at`],
    [`<label class="sr-only" for="form-email">Ton email</label>`, `<label class="sr-only" for="form-email">Your email</label>`],
    [`placeholder="toi@email.com"`, `placeholder="you@email.com"`],
    [`<label class="sr-only" for="form-message">Quelques mots sur ton projet</label>`, `<label class="sr-only" for="form-message">A few words about your project</label>`],
    [`placeholder="Quelques mots sur ton projet (facultatif)"`, `placeholder="A few words about your project (optional)"`],
    [`Tes informations servent uniquement à te répondre. Aucun spam, aucun partage.`, `Your details are only used to reply to you. No spam, no sharing.`],
    [`Envoyer le message`, `Send message`],

    // ---------------------------------------------------------------- footer
    [`Applications web sur mesure en PHP / Laravel. Studio indépendant en Normandie, pour la France et la Belgique.`, `Custom web apps in PHP / Laravel. Independent studio in Normandy, France, working remotely with teams in France, Belgium and beyond.`],
    [`>Retrouve-moi<`, `>Find me<`],
    [`title="Système d'Identification du Répertoire des Établissements"`, `title="French company registration number"`],
    [`Infusé au café, servi en production.`, `Brewed with coffee, served in production.`],
    [`aria-label="Revenir en haut de la page"`, `aria-label="Back to top"`],

    // ---------------------------------------------------------------- WhatsApp widget
    [`<strong id="wa-title">Ludo, de Goblin Studio</strong>`, `<strong id="wa-title">Ludo, from Goblin Studio</strong>`],
    [`aria-label="Fermer la discussion"`, `aria-label="Close the chat"`],
    [`Salut&nbsp;! Un site, une appli ou un outil métier en tête&nbsp;? Écris-moi ici, la conversation continue sur WhatsApp.`, `Hi there. A website, an app or a business tool in mind? Write to me here, and the conversation carries on in WhatsApp.`],
    [`>Un site internet<`, `>A website<`],
    [`Bonjour Ludo, j'ai besoin d'une appli / d'un outil métier :`, `Hi Ludo, I need an app or a business tool:`],
    [`>Une appli, un outil métier<`, `>An app or business tool<`],
    [`Bonjour Ludo, j'ai un projet existant à reprendre :`, `Hi Ludo, I have an existing project to take over:`],
    [`>Reprendre un projet existant<`, `>Take over an existing project<`],
    [`Bonjour Ludo, j'ai une question :`, `Hi Ludo, I have a question:`],
    [`>Une question<`, `>A question<`],
    [`<label for="wa-message" class="sr-only">Ton message</label>`, `<label for="wa-message" class="sr-only">Your message</label>`],
    [`placeholder="Ton message…"`, `placeholder="Your message…"`],
    [`Pas de WhatsApp&nbsp;? <a href="#contact" data-wa-close>Passe par le formulaire</a>.`, `No WhatsApp? <a href="#contact" data-wa-close>Use the form instead</a>.`],
    [`>Écris-moi sur WhatsApp<`, `>Message me on WhatsApp<`],
    [`aria-label="Discuter sur WhatsApp"`, `aria-label="Chat on WhatsApp"`],
    [`</svg>Continuer sur WhatsApp</button>`, `</svg>Continue in WhatsApp</button>`],
];
