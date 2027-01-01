// Content of the French service pages (English: content.en.mjs). Edit here, then run `npm run build`.
// Rules: "tu", no em dash in body copy, no invented figures, reviews or clients.
// Portfolio projects were built in-house before Goblin Studio: the cases block says so.

export const IMG = {
    ophtime: { img: '/images/portfolio/ophtime.webp', w: 1600, h: 875, url: 'ophtime.be/planning', href: 'https://ophtime.be' },
    huggys: { img: '/images/portfolio/huggys.webp', w: 1600, h: 875, url: "huggys · back-office" },
    jecherche: { img: '/images/portfolio/jecherche.webp', w: 1600, h: 891, url: 'jecherche.be', href: 'https://jecherche.be' },
    stockath: { img: '/images/portfolio/stockath.webp', w: 1393, h: 840, url: 'stock-ath.be', href: 'https://www.stock-ath.be' },
    youhome: { img: '/images/portfolio/youhome.webp', w: 1600, h: 875, url: 'youhome.immo', href: 'https://youhome.immo' },
    aubange: { img: '/images/portfolio/aubange.webp', w: 1600, h: 885, url: 'aubange.be', href: 'https://aubange.be' },
};

const CASE = {
    huggys: { ...IMG.huggys, name: "Huggy's", sector: 'Restauration · Outil métier*', alt: "Huggy's, application de gestion d'un réseau de restaurants", text: 'Gestion d\'un réseau de restaurants : commandes fournisseurs calées sur les jours de livraison, réceptions contrôlées avec réclamations automatiques, checklists, audits qualité et inventaires.' },
    ophtime: { ...IMG.ophtime, name: 'Ophtime', sector: 'Santé · Application web*', alt: 'Ophtime, planning pour équipes médicales', text: "Gestion de planning et d'horaires pour équipes médicales en ophtalmologie." },
    jecherche: { ...IMG.jecherche, name: 'JeCherche', sector: 'Immobilier · Plateforme*', alt: 'JeCherche, plateforme de mise en relation immobilière', text: 'Mise en relation entre propriétaires et chercheurs de biens immobiliers en Belgique.' },
    stockath: { ...IMG.stockath, name: 'Stock Ath', sector: 'E-commerce · Matériaux*', alt: 'Stock Ath, boutique en ligne de matériaux', text: 'Boutique en ligne de matériaux de construction et de rénovation pour particuliers et professionnels en Belgique.' },
    youhome: { ...IMG.youhome, name: 'YouHome', sector: 'Immobilier · Site vitrine*', alt: "YouHome, site d'agence immobilière", text: 'Site vitrine premium pour une agence immobilière avec gestion des biens et mandats.' },
    aubange: { ...IMG.aubange, name: "Ville d'Aubange", sector: 'Collectivité · Site institutionnel*', alt: "Site de la ville d'Aubange", text: "Site institutionnel d'une commune belge." },
};

const PRICE = ['Combien ça coûte ?', "Ça dépend de ce qu'on construit. Après un premier échange gratuit, je t'envoie une proposition chiffrée et détaillée. Le prix est fixé avant de commencer, sans surprise ensuite."];
const CODE = ['À qui appartient le code ?', "À toi. Une fois le projet réglé, le code source et tous les accès te reviennent. Tu n'es pas enfermé chez moi."];

export const pages = [
    {
        slug: 'developpeur-laravel',
        crumb: 'Développeur Laravel',
        serviceName: 'Développement Laravel sur mesure',
        title: 'Développeur Laravel freelance en Normandie | Goblin Studio',
        description: "Développeur Laravel freelance : applications web, back-offices et API sur mesure en PHP / Laravel, pour la France et la Belgique. Formateur Laravel sur YouTube. Premier échange gratuit.",
        hero: {
            title: 'Développeur Laravel, <span class="serif-accent">du premier appel à la prod.</span>',
            lead: "Je conçois, développe et maintiens des applications <strong class=\"text-ink font-medium\">Laravel sur mesure</strong> : plateformes, back-offices, outils métier et API. Un seul dev, qui enseigne Laravel sur YouTube et écrit pour Laravel France.",
            wa: "Bonjour Ludo, j'ai un projet Laravel :",
            ...IMG.jecherche,
            alt: 'Capture de JeCherche, une plateforme développée avec Laravel',
        },
        sections: [
            {
                type: 'features',
                title: 'Laravel, pour tout ton projet.',
                lead: 'Une seule base de code pour ton application, ton back-office et ton API : plus simple à faire évoluer, plus simple à maintenir.',
                items: [
                    { icon: 'app', title: 'Applications web', text: 'Plateformes, espaces clients, outils internes : pensés pour tes utilisateurs, pas pour un template.' },
                    { icon: 'chart', title: 'Back-offices', text: 'Gérer tes contenus, tes commandes ou tes clients sans passer par un développeur.' },
                    { icon: 'api', title: 'API REST', text: 'Une API propre et documentée pour ton appli mobile, tes partenaires ou tes autres outils.' },
                    { icon: 'refresh', title: 'Reprise & mises à jour', text: "Reprendre une appli Laravel existante, la remettre d'aplomb et la faire passer aux versions récentes." },
                ],
            },
            {
                type: 'bento',
                title: 'Un framework qui ne t\'enferme pas.',
                lead: 'Laravel est le framework PHP le plus utilisé. Pour toi, ça a des conséquences très concrètes.',
                items: [
                    { title: 'Tu ne dépends pas de moi.', text: "Des milliers de développeurs connaissent Laravel. Si un jour tu changes de prestataire, ton code reste lisible et repris facilement." },
                    { title: 'Rapide à développer', text: 'Comptes utilisateurs, emails, paiements, files d\'attente : les briques de base existent déjà. Ton budget va dans ce qui fait ta différence.' },
                    { title: 'Sûr par défaut', text: 'Les protections contre les failles les plus courantes sont intégrées dès le départ.' },
                    { title: 'Fait pour durer', text: 'Une nouvelle version majeure chaque année, des mises à jour de sécurité suivies et un écosystème très actif.' },
                    { title: 'PHP partout', text: 'Hébergeable presque partout, sans infrastructure exotique ni coûts surprises.' },
                ],
            },
            {
                type: 'cases',
                title: 'Des projets en production.',
                lead: 'Plateformes, e-commerce et outils métier développés en PHP / Laravel.',
                items: [CASE.jecherche, CASE.huggys],
            },
            { type: 'steps' },
        ],
        ytTitle: 'Je ne fais pas que coder en Laravel, je l\'enseigne.',
        ytText: "Sur YouTube, j'apprends à d'autres développeurs à écrire du code Laravel propre, en français. J'écris aussi des articles pour Laravel France, la communauté francophone du framework.",
        faq: [
            ['Tu peux reprendre une application Laravel existante ?', "Oui, c'est même fréquent. Je regarde d'abord le code en place, puis on décide ensemble s'il vaut mieux l'améliorer ou repartir sur une base saine."],
            ['Quelle version de Laravel utilises-tu ?', "La dernière version stable au moment du démarrage. Ensuite, je peux t'accompagner pour suivre les mises à jour."],
            ['Laravel, ce n\'est pas trop gros pour un petit projet ?', "Non. Laravel s'adapte aussi bien à un petit outil interne qu'à une grosse plateforme, et ton projet pourra grandir sans tout réécrire."],
            PRICE,
            CODE,
        ],
    },
    {
        slug: 'application-metier-sur-mesure',
        crumb: 'Application métier sur mesure',
        serviceName: "Développement d'application métier sur mesure",
        title: 'Application métier sur mesure : outils internes et back-offices | Goblin Studio',
        description: "Création d'applications métier sur mesure : planning, commandes, stocks, espace client, tableaux de bord. Remplace tes tableurs par un outil fait pour ton activité. France et Belgique.",
        hero: {
            title: 'Une application métier <span class="serif-accent">taillée pour ton activité.</span>',
            lead: "Tes tableurs, tes emails et tes papiers remplacés par <strong class=\"text-ink font-medium\">un outil fait pour ta façon de travailler</strong> : planning, commandes, stocks, suivi clients. Tes mots, tes process, tes données.",
            wa: "Bonjour Ludo, j'ai besoin d'un outil métier :",
            ...IMG.huggys,
            alt: "Capture de Huggy's, une application de gestion de restaurants",
            disc: 'is-sun',
        },
        sections: [
            {
                type: 'split',
                title: 'Ton activité a grandi, tes outils non.',
                paragraphs: [
                    "Les logiciels du marché couvrent une partie du travail, et le reste se fait à la main. Ce reste, c'est là que tu perds du temps tous les jours.",
                    "Une application métier sur mesure part de ton fonctionnement réel, pas l'inverse.",
                ],
                listTitle: 'Les signes qui ne trompent pas',
                items: ['Un fichier Excel partagé que personne n\'ose toucher', 'Les mêmes infos saisies deux ou trois fois', 'Des process qui vivent dans les emails', 'Des erreurs de commande ou de planning', 'Un logiciel qui ne colle pas à ton métier', 'Aucune vue claire sur tes chiffres'],
            },
            {
                type: 'features',
                title: 'Un outil qui travaille pour toi.',
                items: [
                    { icon: 'calendar', title: 'Planning & horaires', text: 'Équipes, rendez-vous, interventions : tout le monde voit la même chose, à jour.' },
                    { icon: 'box', title: 'Commandes & stocks', text: 'Commandes fournisseurs, réceptions, inventaires, alertes quand ça manque.' },
                    { icon: 'users', title: 'Espace client', text: 'Tes clients suivent leurs demandes, documents et factures sans t\'appeler.' },
                    { icon: 'check', title: 'Checklists & audits', text: 'Contrôles qualité et procédures suivis, horodatés et consultables.' },
                    { icon: 'chart', title: 'Tableaux de bord', text: 'Tes chiffres clés en un coup d\'œil, sans export ni copier-coller.' },
                    { icon: 'bolt', title: 'Automatisations', text: 'Relances, emails, réclamations, rapports : ce qui est répétitif part tout seul.' },
                    { icon: 'plug', title: 'Connecté à tes outils', text: 'Compta, paiement, e-commerce : ton outil échange avec ce que tu utilises déjà.' },
                    { icon: 'sparkle', title: 'IA utile', text: 'Résumer, trier ou pré-remplir, quand ça te fait vraiment gagner du temps.' },
                ],
                note: 'Lisible sur ordinateur, tablette et téléphone, sans rien installer.',
            },
            {
                type: 'cases',
                title: 'Deux outils métier que j\'ai développés',
                items: [CASE.huggys, CASE.ophtime],
            },
            { type: 'steps' },
        ],
        faq: [
            ['Pourquoi pas un logiciel du marché ?', "Parfois c'est la bonne réponse, et je te le dirai. Le sur mesure devient intéressant quand ton activité a des règles bien à elle, ou quand tu paies plusieurs abonnements qui ne se parlent pas."],
            ['Combien de temps faut-il ?', "Une application métier se compte en quelques mois. On peut commencer par une première version centrée sur l'essentiel, puis l'enrichir étape par étape."],
            ['Mes équipes vont-elles s\'y retrouver ?', "C'est le but du sur mesure : l'outil reprend tes mots et ta façon de faire. Tu testes chaque étape sur une préprod avant la mise en ligne."],
            ['Je n\'ai qu\'une idée, c\'est trop tôt ?', "Non, c'est le bon moment. On en parle, je t'aide à la clarifier et à définir une première version réaliste."],
            PRICE,
            CODE,
        ],
    },
    {
        slug: 'developpement-api',
        crumb: 'API & intégrations',
        serviceName: "Développement d'API et intégrations",
        title: "Développement d'API REST et intégrations sur mesure | Goblin Studio",
        description: "Développement d'API REST et intégrations entre tes outils : CRM, compta, paiement, e-commerce. Fini la double saisie. Développeur PHP / Laravel, France et Belgique.",
        hero: {
            title: 'API et intégrations : <span class="serif-accent">tes outils se parlent enfin.</span>',
            lead: "Je développe des <strong class=\"text-ink font-medium\">API REST</strong> et je connecte les outils que tu utilises déjà, pour que tes données circulent toutes seules. Fini la double saisie et les exports à la main.",
            wa: "Bonjour Ludo, j'ai un besoin d'API ou d'intégration :",
            ...IMG.stockath,
            alt: 'Capture de Stock Ath, une boutique en ligne',
        },
        sections: [
            {
                type: 'features',
                title: 'Des données qui circulent, sans toi.',
                items: [
                    { icon: 'api', title: 'API sur mesure', text: 'Pour ton appli mobile, tes partenaires ou tes propres outils : claire, versionnée, documentée.' },
                    { icon: 'plug', title: 'Intégrations', text: 'Relier ton site, ton CRM, ta compta, ton paiement ou ton e-commerce.' },
                    { icon: 'refresh', title: 'Synchronisations', text: 'Stocks, commandes, clients : la même info, à jour partout, automatiquement.' },
                    { icon: 'shield', title: 'Sécurité', text: 'Accès par clés ou jetons, droits par client, limites d\'usage et journaux.' },
                ],
            },
            {
                type: 'split',
                title: 'Moins de copier-coller, moins d\'erreurs.',
                paragraphs: [
                    'Chaque fois que quelqu\'un recopie une info d\'un outil à l\'autre, tu paies deux fois : en temps, puis en erreurs.',
                    "Une intégration bien faite tourne en silence, et te prévient quand quelque chose cloche.",
                ],
                listTitle: 'Quelques exemples',
                tone: 'sun',
                items: ['Une commande en ligne qui crée la facture', 'Un stock mis à jour sur tous tes canaux', 'Un formulaire qui alimente ton CRM', 'Un rapport envoyé chaque lundi matin', 'Une API pour ton application mobile', 'Des webhooks vers tes partenaires'],
            },
            {
                type: 'cases',
                title: 'Des projets branchés sur leur écosystème.',
                items: [CASE.stockath, CASE.huggys],
            },
            { type: 'steps' },
        ],
        faq: [
            ['Mon logiciel n\'a pas d\'API, c\'est possible quand même ?', "Souvent, oui : export de fichiers, accès à la base de données, ou outil intermédiaire. Je regarde ce qui existe et je te dis franchement ce qui est faisable."],
            ['Et si un des outils change ?', "L'intégration est écrite pour être modifiée facilement, et je peux en assurer le suivi. Les erreurs sont journalisées pour qu'on voie vite d'où vient un problème."],
            ['Tu documentes l\'API ?', 'Oui. Une API sans documentation ne sert à personne : tes partenaires ou tes futurs développeurs savent comment l\'utiliser.'],
            PRICE,
            CODE,
        ],
    },
    {
        slug: 'refonte-maintenance-application-web',
        crumb: 'Refonte & maintenance',
        serviceName: "Refonte, reprise et maintenance d'application web",
        title: 'Refonte, reprise et maintenance d\'application web PHP / Laravel | Goblin Studio',
        description: "Reprise, refonte et maintenance d'applications web PHP / Laravel : audit du code, mises à jour de sécurité, performances, nouvelles fonctionnalités. Premier échange gratuit.",
        hero: {
            title: 'Reprendre ton appli, <span class="serif-accent">sans tout casser.</span>',
            lead: "Ton prestataire est parti, ton application vieillit ou plus personne n'ose y toucher ? Je <strong class=\"text-ink font-medium\">reprends, remets à niveau et maintiens</strong> ton application PHP / Laravel.",
            wa: "Bonjour Ludo, j'ai une application existante à reprendre :",
            ...IMG.ophtime,
            alt: "Capture d'Ophtime, une application web de planning",
            disc: 'is-blush',
        },
        sections: [
            {
                type: 'split',
                title: 'Une appli qui marche, mais pour combien de temps ?',
                paragraphs: [
                    "Une application qui n'est plus mise à jour ne casse pas du jour au lendemain. Elle devient plus lente, plus fragile, et chaque modification coûte un peu plus cher.",
                    "Tout réécrire est rarement la bonne réponse. On commence par regarder ce qui est là.",
                ],
                listTitle: 'Les situations que je reprends',
                tone: 'blush',
                items: ['Le prestataire d\'origine a disparu', 'Une vieille version de PHP ou de Laravel', 'Une application lente ou instable', 'Des bugs qui reviennent', 'Personne n\'ose toucher au code', 'Des évolutions bloquées depuis des mois'],
            },
            {
                type: 'features',
                title: 'D\'abord comprendre, ensuite réparer.',
                items: [
                    { icon: 'search', title: 'Audit', text: 'Je lis le code en place et je te fais un compte rendu écrit, sans jargon : ce qui va, ce qui risque, ce qui coûte.' },
                    { icon: 'check', title: 'Décision', text: "Améliorer l'existant ou repartir sur une base saine : on choisit ensemble, chiffres en main." },
                    { icon: 'refresh', title: 'Mise à niveau', text: 'PHP et Laravel passés aux versions récentes, étape par étape, sans interrompre ton activité.' },
                    { icon: 'shield', title: 'Maintenance', text: 'Corrections, mises à jour de sécurité et nouvelles fonctionnalités, avec un suivi régulier si tu en as besoin.' },
                ],
            },
            {
                type: 'bento',
                title: 'Une appli que tu peux de nouveau faire évoluer.',
                items: [
                    { title: 'Tu sais où tu en es.', text: "Un état des lieux clair de ton application, que tu peux montrer à qui tu veux, même si tu ne travailles pas avec moi ensuite." },
                    { title: 'Plus de sécurité', text: 'Des versions maintenues, avec les correctifs de sécurité à jour.' },
                    { title: 'Plus rapide', text: 'Les lenteurs repérées et corrigées là où elles se trouvent vraiment.' },
                    { title: 'Ton code t\'appartient', text: 'Le code source et tous les accès te reviennent.' },
                    { title: 'Un interlocuteur', text: 'Un dev qui connaît ton application et qui répond sous 24 h.' },
                ],
            },
        ],
        faq: [
            ['Faut-il tout réécrire ?', "Rarement. Je regarde d'abord le code en place, puis on décide ensemble s'il vaut mieux l'améliorer ou repartir sur une base saine."],
            ['Mon application n\'est pas en Laravel, tu peux la reprendre ?', "Si elle est en PHP, avec ou sans framework, oui. Pour une autre technologie, je te le dis franchement après avoir regardé."],
            ['Tu proposes un suivi régulier ?', "Oui : corrections, mises à jour de sécurité et nouvelles fonctionnalités. On définit ensemble le rythme qui te convient."],
            ['Tu t\'occupes de l\'hébergement ?', "Si tu veux, oui. Je te conseille un hébergement adapté à ton projet et je m'occupe de la mise en place."],
            PRICE,
        ],
    },
    {
        slug: 'verification-application-ia',
        crumb: "Vérification d'appli IA",
        serviceName: "Vérification d'application créée avec l'IA",
        title: "Faire vérifier une application créée avec l'IA | Goblin Studio",
        description: "Ton appli a été codée avec l'IA ? Je la vérifie avant tes clients : accès, données, paiements, sauvegardes. Compte rendu écrit, sans jargon. Premier échange gratuit.",
        hero: {
            title: 'Ton appli est faite avec l\'IA. <span class="serif-accent">Je la vérifie avant tes clients.</span>',
            lead: "Elle a l'air terminée, mais une faille ne se voit pas à l'écran. Je <strong class=\"text-ink font-medium\">relis le code, je teste les accès</strong> et je te dis par écrit ce qu'il faut corriger avant la mise en ligne.",
            wa: "Bonjour Ludo, j'ai une appli faite avec l'IA à faire vérifier :",
            img: '/images/verification/compte-rendu.webp', w: 1600, h: 875, url: 'compte-rendu · exemple',
            alt: "Exemple illustratif de compte rendu : ce qui est à corriger avant la mise en ligne, ce qui peut attendre et ce qui va bien",
            disc: 'is-sun',
        },
        sections: [
            {
                type: 'split',
                title: 'Trois questions avant la mise en ligne.',
                paragraphs: [
                    "Pour tester une idée ou montrer une maquette, l'IA suffit, et tu peux garder ton argent. Ça change le jour où de vrais clients arrivent, avec leur nom, leur email et leur mot de passe.",
                    "Si tu ne sais pas répondre à une seule de ces questions, fais relire ton appli. Pas forcément pour tout refaire : souvent, il suffit de corriger au bon endroit.",
                ],
                listTitle: 'Tu sais répondre ?',
                tone: 'sun',
                items: ['Sans être connecté, qu\'est-ce qu\'on peut voir ?', 'Un client peut-il voir les données d\'un autre client ?', 'Si tout disparaît ce soir, as-tu une sauvegarde, et sais-tu la remettre en place ?'],
            },
            {
                type: 'features',
                title: 'Ce que je vérifie',
                items: [
                    { icon: 'shield', title: 'Les accès', text: 'Je me connecte comme visiteur, client et admin, et j\'essaie de voir ce que je ne devrais pas voir.' },
                    { icon: 'users', title: 'Les données', text: 'Où sont les infos de tes clients, qui peut les lire, et si des clés ou des mots de passe traînent dans le code.' },
                    { icon: 'bolt', title: 'Les cas tordus', text: 'Deux réservations à la même seconde, un paiement refusé, un formulaire rempli n\'importe comment.' },
                    { icon: 'refresh', title: 'Les sauvegardes', text: 'Ce qui est sauvegardé, à quelle fréquence, et comment on remet tout en place.' },
                ],
            },
            {
                type: 'bento',
                title: 'Ce que tu reçois',
                items: [
                    { title: 'Un compte rendu écrit, sans jargon.', text: 'Chaque problème est expliqué avec son risque concret, pour que tu comprennes sans savoir coder.' },
                    { title: 'Un ordre de priorité', text: 'Ce qui bloque la mise en ligne, ce qui peut attendre, et ce qui va déjà bien.' },
                    { title: 'Les corrections à faire', text: 'Assez précises pour que tu les donnes à ton développeur, ou à ton IA.' },
                    { title: 'Un échange pour tout revoir', text: 'On parcourt le compte rendu ensemble et tu poses tes questions.' },
                    { title: 'Tu restes libre', text: 'Tu corriges toi-même, avec quelqu\'un d\'autre ou avec moi.' },
                ],
            },
            {
                type: 'steps',
                title: 'Comment ça se passe',
                lead: 'Le prix est fixé avant de commencer. Je ne modifie rien dans ton appli sans ton accord.',
                items: [
                    ['On échange', 'Tu me montres ton appli et tu me dis à qui elle sert.', 'Un prix fixe'],
                    ['Tu m\'ouvres l\'accès', 'Le code et, si possible, une copie de test sans vraies données clients.', 'La liste de ce que je vais vérifier'],
                    ['Je vérifie', 'Je relis les parties sensibles et j\'essaie de tout casser.', 'Un compte rendu écrit'],
                    ['Tu décides', 'On relit ensemble, puis tu choisis qui corrige.', 'Un devis, si tu veux que je m\'en charge'],
                ],
            },
        ],
        yt: { href: 'https://youtu.be/PJ-74c3yZkE', img: '/images/youtube/payer-un-dev.webp', label: 'Voir la vidéo' },
        ctaTitle: 'Montre-moi ton appli, <span class="serif-accent">sans engagement.</span>',
        ytTitle: "L'IA code une appli en 10 minutes. Pourquoi payer un développeur ?",
        ytText: "J'y réponds honnêtement en vidéo, y compris quand la réponse est : ne me payez pas. Avec l'histoire d'une appli qui avait l'air parfaite.",
        faq: [
            ['Mon appli est faite avec Lovable, Bolt, Cursor ou Claude Code, ça marche ?', "Oui, tant qu'on peut accéder au code. Mon terrain, c'est PHP, Laravel et JavaScript. Si ton appli utilise une technologie que je ne maîtrise pas assez, je te le dis au premier échange, avant que tu paies quoi que ce soit."],
            ['Il va falloir tout refaire ?', "Rarement. Je pars de ce qui existe. Si une partie doit vraiment être reprise, je t'explique laquelle et pourquoi."],
            ['Après ça, mon appli sera sûre à 100 % ?', "Non, et personne ne peut te le promettre. Je cherche les problèmes les plus courants et les plus graves. Ce n'est pas un test d'intrusion certifié : si ton activité en demande un, je te le dirai."],
            ['Je ne peux pas demander à l\'IA de vérifier ?', "Si, et c'est une bonne idée. Je m'en sers aussi. Mais il faut quelqu'un pour trier les fausses alertes, comprendre les vraies et vérifier que la correction tient."],
            ['Mes données restent confidentielles ?', "Oui. Le mieux est de travailler sur une copie sans vraies données. Je peux signer un accord de confidentialité, et tu retires mes accès à la fin."],
            ['Combien ça coûte ?', "C'est un prix fixe, annoncé après le premier échange gratuit et avant de commencer. Il dépend de la taille de ton appli."],
        ],
    },
    {
        slug: 'developpeur-web-normandie',
        crumb: 'Développeur web en Normandie',
        serviceName: 'Développement web sur mesure en Normandie',
        title: 'Développeur web freelance en Normandie (Caen, Rouen, Le Havre) | Goblin Studio',
        description: "Développeur web freelance basé en Normandie : applications web, outils métier et API sur mesure en PHP / Laravel pour les entreprises normandes, partout en France et en Belgique.",
        hero: {
            badge: 'Basé en Normandie',
            title: 'Développeur web en Normandie, <span class="serif-accent">pour la France et la Belgique.</span>',
            lead: "Je suis un <strong class=\"text-ink font-medium\">développeur web indépendant basé en Normandie</strong>. Applications web, outils métier, API : je construis ce dont ton entreprise a besoin, et c'est moi que tu as au téléphone.",
            wa: "Bonjour Ludo, je suis en Normandie et j'ai un projet :",
            ...IMG.youhome,
            alt: "Capture de YouHome, un site d'agence immobilière",
        },
        sections: [
            {
                type: 'split',
                title: 'Caen, Rouen, Le Havre, ou ailleurs.',
                paragraphs: [
                    "Que ton entreprise soit à Caen, Rouen, Le Havre, Cherbourg, Évreux, Alençon ou Lisieux, on travaille de la même façon : un premier échange gratuit, une proposition chiffrée, puis des points réguliers en visio.",
                    'Même langue, même fuseau horaire, et un seul interlocuteur du début à la fin. Pas de commercial, pas de chef de projet qui transmet.',
                ],
                listTitle: 'Ce que je fais pour les entreprises normandes',
                items: ['<a href="/application-metier-sur-mesure/" class="underline underline-offset-2">Applications métier sur mesure</a>', '<a href="/developpeur-laravel/" class="underline underline-offset-2">Développement Laravel</a>', '<a href="/developpement-api/" class="underline underline-offset-2">API & intégrations</a>', '<a href="/refonte-maintenance-application-web/" class="underline underline-offset-2">Refonte & maintenance</a>', 'Sites vitrines et e-commerce', 'Automatisation de tâches'],
                after: 'Je travaille aussi partout en France et en Belgique, à distance.',
            },
            {
                type: 'bento',
                title: 'Un dev indépendant, qui répond au téléphone.',
                items: [
                    { title: 'Un seul interlocuteur, du premier appel à la mise en ligne.', text: 'Tu parles directement à celui qui code.' },
                    { title: 'Des outils faits pour ton activité', text: 'Ton métier, tes mots, tes process. Pas un template qu\'on tord pour qu\'il rentre.' },
                    { title: 'Tu suis chaque étape', text: 'Une préprod pour voir l\'avancement quand tu veux, et rien ne part en ligne sans ton accord.' },
                    { title: 'Ton code t\'appartient', text: 'Le code source et tous les accès te reviennent.' },
                    { title: 'Réponse sous 24 h', text: 'Le premier échange est gratuit et sans engagement.' },
                ],
            },
            {
                type: 'cases',
                title: 'Quelques projets en ligne.',
                items: [CASE.youhome, CASE.ophtime],
            },
            { type: 'steps' },
        ],
        faq: [
            ['Tu travailles uniquement en Normandie ?', 'Non. Je suis basé en Normandie et je travaille partout en France et en Belgique, à distance, avec des points réguliers en visio.'],
            ['Comment on communique pendant le projet ?', "Directement avec moi, par email, téléphone, WhatsApp ou visio. Tu as accès à une préprod pour voir l'avancement à tout moment."],
            ['Tu fais aussi des sites vitrines ?', "Oui : rapides, lisibles sur téléphone et pensés pour être trouvés sur Google. Et si ton site a besoin d'un espace client ou d'une réservation en ligne, on peut aller plus loin."],
            PRICE,
            CODE,
        ],
    },
];
