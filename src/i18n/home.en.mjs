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
    [`Ton tableur, <span class="serif-accent">en mieux.</span>`, `Your spreadsheet, <span class="serif-accent">but better.</span>`],
    [`Des doublons, des dates dans tous les sens, un fichier que personne n'ose toucher. J'en fais un outil clair, que toute ton équipe utilise sans se marcher dessus.`, `Duplicates, dates in every format, a file nobody dares to touch. I turn it into a clear tool your whole team can use without stepping on each other's toes.`],
    [`Bonjour Ludo, j'aimerais remplacer un tableur par un vrai outil :`, `Hi Ludo, I'd like to replace a spreadsheet with a real tool:`],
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
    [`aria-label="Choisir un exemple"`, `aria-label="Pick an example"`],
    [`data-cmp-tab="planning">Planning<`, `data-cmp-tab="planning">Schedule<`],
    [`data-cmp-tab="devis">Devis<`, `data-cmp-tab="devis">Quotes<`],
    [`<strong>Devis</strong><span class="cmp-add">Nouveau devis</span>`, `<strong>Quotes</strong><span class="cmp-add">New quote</span>`],
    [`<span>Montant</span><span>Envoyé le</span><span>Statut</span>`, `<span>Amount</span><span>Sent on</span><span>Status</span>`],
    [`<span>1 250 €</span>`, `<span>€1,250</span>`],
    [`<span>2 180 €</span>`, `<span>€2,180</span>`],
    [`<span>980 €</span>`, `<span>€980</span>`],
    [`<span>1 200 €</span>`, `<span>€1,200</span>`],
    [`<span>3 400 €</span>`, `<span>€3,400</span>`],
    [`cmp-wip">À relancer<`, `cmp-wip">Follow up<`],
    [`cmp-ok">Signé<`, `cmp-ok">Signed<`],
    [`cmp-done">Facturé<`, `cmp-done">Invoiced<`],
    [`Relance envoyée à Mme Martin`, `Follow-up sent to Ms. Martin`],
    [`<span>envoyé ?</span>`, `<span>sent ?</span>`],
    [`<span>GARAGE LEROY</span>`, `<span>LEROY GARAGE</span>`],
    [`<span>mardi</span>`, `<span>Tuesday</span>`],
    [`<span>signé</span>`, `<span>signed</span>`],
    [`<span>980 ht ?</span>`, `<span>980 excl. tax ?</span>`],
    [`facturé ??`, `invoiced ??`],
    [`<span>voir mail</span>`, `<span>see email</span>`],
    [`ROUX (doublon)`, `ROUX (duplicate)`],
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
    [`images/social-card.png?v=9`, `images/social-card-en.png?v=3`],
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
    [`Disponible dès maintenant`, `Available now`],
    [`<span class="sr-only">Goblin Studio, développeur web sur mesure en Normandie (PHP / Laravel) : </span>`, `<span class="sr-only">Goblin Studio, custom web development from Normandy, France (PHP / Laravel): </span>`],
    [`style="--d:0">Tes idées.</span>`, `style="--d:0">Your ideas.</span>`],
    [`style="--d:1">Du code propre.</span>`, `style="--d:1">Clean code.</span>`],
    [`style="--d:2">Des apps qui tournent.</span>`, `style="--d:2">Apps that run.</span>`],
    [`Je conçois et développe des <strong class="text-ink font-medium">applications web sur mesure</strong>, des outils métier et des API en PHP / Laravel, depuis la Normandie, pour la France et la Belgique.`, `I design and build <strong class="text-ink font-medium">custom web apps</strong>, business software and APIs in PHP / Laravel. Based in Normandy, France, working remotely with teams in France, Belgium and beyond.`],
    [`>Voir les projets <svg`, `>See the work <svg`],
    [`<span>Premier échange gratuit</span><span>Réponse sous 24 h</span><a href="#youtube" class="hero-reassure-yt">Je forme les devs sur YouTube</a>`, `<span>Free first call</span><span>Reply within 24 h</span><a href="#youtube" class="hero-reassure-yt">I teach developers on YouTube</a>`],
    [`alt="Avatar de Ludo, le développeur derrière Goblin Studio"`, `alt="Avatar of Ludo, the developer behind Goblin Studio"`],

    // ---------------------------------------------------------------- sectors
    [`>Immobilier<`, `>Real estate<`],
    [`>Restauration<`, `>Restaurants<`],

    // ---------------------------------------------------------------- métiers
    [`Un studio pour tous les métiers`, `A studio for every industry`],
    [`aria-label="Quelques projets réalisés"`, `aria-label="A few projects"`],
    [`, voir les projets"`, `, see the work"`],

    // ---------------------------------------------------------------- expertises
    [`<span class="sr-only">Mes expertises en développement web : </span>Ce que je construis`, `<span class="sr-only">My web development services: </span>What I build`],
    [`Sites &amp; applications`, `Websites &amp; apps`],
    [`Rapides, lisibles sur téléphone, pensés pour être trouvés sur Google.`, `Fast, easy to read on a phone, built to be found on Google.`],
    [`<li>Site vitrine</li><li>Refonte de site</li><li>Boutique en ligne</li><li>Espace client</li><li>Réservation en ligne</li><li>Application web</li>`, `<li>Business website</li><li>Website redesign</li><li>Online store</li><li>Customer portal</li><li>Online booking</li><li>Web app</li>`],
    [`Bonjour Ludo, j'ai un projet de site internet :`, `Hi Ludo, I have a website project:`],
    [`Outils métier &amp; API`, `Business tools &amp; APIs`],
    [`Ton activité, tes process, tes données : un outil qui travaille pour toi.`, `Your business, your processes, your data: a tool that works for you.`],
    [`<li>Outil sur mesure</li><li>Back-office</li><li>API &amp; intégrations</li><li>Automatisation</li><li>IA dans tes outils</li><li>Reprise d'un projet</li>`, `<li>Custom tool</li><li>Back office</li><li>APIs &amp; integrations</li><li>Automation</li><li>AI in your tools</li><li>Taking over a project</li>`],
    [`Bonjour Ludo, j'ai besoin d'un outil métier :`, `Hi Ludo, I need a business tool:`],
    [`<span class="chips-label">En détail</span>`, `<span class="chips-label">In detail</span>`],
    [`>Développeur Laravel<`, `>Laravel developer<`],
    [`>Application métier sur mesure<`, `>Custom business software<`],
    [`>Application métier<`, `>Business software<`],
    [`>API &amp; intégrations<`, `>APIs &amp; integrations<`],
    [`>Refonte &amp; maintenance<`, `>Redesign &amp; maintenance<`],
    [`>Vérification d'appli IA<`, `>AI-built app review<`],
    [`>Développeur web en Normandie<`, `>Web developer in Normandy<`],

    // ---------------------------------------------------------------- projets
    [`Projets réalisés*`, `Projects shipped*`],
    [`aria-label="Projet précédent"`, `aria-label="Previous project"`],
    [`aria-label="Projet suivant"`, `aria-label="Next project"`],
    [`<span class="cc-drag">Glisser</span><span class="cc-view">Voir le site ↗</span>`, `<span class="cc-drag">Drag</span><span class="cc-view">Visit site ↗</span>`],
    [`aria-label="Projets réalisés, faire défiler horizontalement"`, `aria-label="Projects, scroll horizontally"`],
    [` sur 6"`, ` of 6"`],
    [`alt="JeCherche — plateforme de matching propriétaires / chercheurs"`, `alt="JeCherche, a platform matching property owners with people looking for a home"`],
    [`text-grayish">Plateforme</span>`, `text-grayish">Platform</span>`],
    [`Mise en relation entre propriétaires et chercheurs de biens immobiliers en Belgique.`, `Matching property owners with people looking for a home in Belgium.`],
    [`alt="Stock Ath — e-commerce de matériaux de construction et de rénovation"`, `alt="Stock Ath, an online store for building and renovation materials"`],
    [`text-grayish">E-commerce · Matériaux</span>`, `text-grayish">E-commerce · Building materials</span>`],
    [`Boutique en ligne de matériaux de construction et de rénovation pour particuliers et professionnels en Belgique.`, `Online store for building and renovation materials, for individuals and trade customers in Belgium.`],
    [`alt="Ophtime — gestion de planning équipe médicale"`, `alt="Ophtime, scheduling for medical teams"`],
    [`text-grayish">Application web</span>`, `text-grayish">Web app</span>`],
    [`Gestion de planning et d'horaires pour équipes médicales en ophtalmologie.`, `Scheduling and shift planning for ophthalmology teams.`],
    [`alt="YouHome — agence immobilière premium"`, `alt="YouHome, a premium real estate agency"`],
    [`Site vitrine premium pour une agence immobilière avec gestion des biens et mandats.`, `Premium website for a real estate agency, with listings and mandates management.`],
    [`alt="Huggy's, application de gestion d'un réseau de restaurants : commandes fournisseurs, checklists et audits"`, `alt="Huggy's, an app that runs a restaurant chain: supplier orders, checklists and audits"`],
    [`Application de gestion pour un réseau de restaurants : commandes fournisseurs calées sur les jours de livraison, réceptions contrôlées avec réclamations automatiques, checklists hebdomadaires, audits qualité et inventaires.`, `Management app for a restaurant chain: supplier orders timed to delivery days, checked deliveries with automatic claims, weekly checklists, quality audits and stock counts.`],
    [`alt="Ville d'Aubange — site institutionnel"`, `alt="City of Aubange, municipal website"`],
    [`text-grayish">Site institutionnel</span>`, `text-grayish">Public website</span>`],
    [`>Ville d'Aubange<`, `>City of Aubange<`],
    [`Site officiel de la commune avec gestion des actualités, événements et services aux citoyens.`, `Official website of a Belgian town, with news, events and services for residents.`],
    [`* Projets réalisés en entreprise avant la création de Goblin Studio, principalement en Belgique et au Luxembourg.`, `* Projects built in-house at previous companies, before Goblin Studio, mostly in Belgium and Luxembourg.`],

    // ---------------------------------------------------------------- pourquoi moi
    [`Pourquoi me confier ton projet`, `Why trust me with your project`],
    [`<h3>Un seul interlocuteur, du premier appel à la mise en ligne.</h3>`, `<h3>One person, from the first call to launch.</h3>`],
    [`Pas de commercial, pas de chef de projet qui transmet : tu parles directement à celui qui code.`, `No sales rep, no project manager passing messages along: you talk directly to the person writing the code.`],
    [`<h3>Des outils faits pour ton activité</h3><p>Ton métier, tes mots, tes process. Pas un template qu'on tord pour qu'il rentre.</p>`, `<h3>Tools built for your business</h3><p>Your trade, your words, your processes. Not a template bent out of shape to fit.</p>`],
    [`<h3>Ton code t'appartient</h3><p>Le code source et tous les accès te reviennent. Tu n'es pas enfermé chez moi.</p>`, `<h3>Your code is yours</h3><p>You get the source code and every access. You're never locked in with me.</p>`],

    // ---------------------------------------------------------------- à propos
    [`Je m'appelle Ludo`, `I'm Ludo`],
    [`Je suis développeur fullstack en Normandie. Je travaille surtout en PHP, Laravel, Vue.js et MySQL.`, `I'm a full-stack developer based in Normandy, France. I mostly work with PHP, Laravel, Vue.js and MySQL.`],
    [`alt="Capture d'Ophtime, une application de planning pour équipes médicales"`, `alt="Screenshot of Ophtime, a scheduling app for medical teams"`],
    [`Réponse sous 24 h`, `Reply within 24 h`],

    // ---------------------------------------------------------------- youtube
    [`J'enseigne le code sur YouTube`, `I teach code on YouTube`],
    [`Sur ma chaîne, j'apprends à d'autres développeurs à écrire du code propre : Laravel, PHP et maintenant Rust, en français et sans blabla. Expliquer son code à des devs, c'est le meilleur test qui soit.`, `On my channel, I teach other developers to write clean code: Laravel, PHP and now Rust, in French and straight to the point. Explaining your code to developers is the best test there is.`],
    [`<li>Tutos Laravel et PHP</li>
                        <li>Série « Apprendre Rust »</li>
                        <li>Bonnes pratiques et archi</li>
                        <li>Articles sur Laravel France</li>`, `<li>Laravel and PHP tutorials</li>
                        <li>A “Learn Rust” series</li>
                        <li>Best practices and architecture</li>
                        <li>Articles for Laravel France</li>`],
    [`aria-label="Voir la chaîne YouTube de Ludo"`, `aria-label="Visit Ludo's YouTube channel (in French)"`],
    [`Voir la chaîne`, `Visit the channel`],
    [`S'abonner, c'est gratuit`, `Subscribe, it's free`],
    [`alt="Miniature de la vidéo « Apprendre Rust, épisode 1 : premiers pas »"`, `alt="Thumbnail of the video “Learn Rust, episode 1: first steps” (in French)"`],

    // ---------------------------------------------------------------- méthode
    [`Comment ça se passe`, `How it works`],
    [`Quatre étapes, sans surprise. Tu suis l'avancement sur une préprod et tu valides chaque étape avant la suivante.`, `Four steps, no surprises. You follow progress on a staging site and approve each step before the next one.`],
    [`<h3>On échange</h3>
                    <p>On parle de tes besoins, de tes objectifs et de tes contraintes.</p>`, `<h3>We talk</h3>
                    <p>We go over your needs, your goals and your constraints.</p>`],
    [`<h3>On réfléchit</h3>
                    <p>Je te propose une solution, un prix et un planning.</p>`, `<h3>We plan</h3>
                    <p>I suggest a solution, a price and a schedule.</p>`],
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
    [`Questions fréquentes`, `Frequently asked questions`],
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

    // ---------------------------------------------------------------- WhatsApp buttons
    [`Écrire sur WhatsApp`, `Message on WhatsApp`],

    // ---------------------------------------------------------------- contact
    [`Un projet.<br><span class="serif-accent">Une vraie discussion.</span>`, `One project.<br><span class="serif-accent">A real conversation.</span>`],
    [`Raconte-moi ton idée, je te réponds sous 24 heures. Tu préfères écrire directement&nbsp;?`, `Tell me about your idea, I'll get back to you within 24 hours. Prefer to write directly?`],
    [`tabular-nums text-ink/70 hover:text-ink transition-colors">06 42 49 86 53</a>`, `tabular-nums text-ink/70 hover:text-ink transition-colors">+33 6 42 49 86 53</a>`],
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
