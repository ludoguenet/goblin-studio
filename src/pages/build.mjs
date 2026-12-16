// Builds the site in French and English:
// - en/index.html: the English home, made from index.html (the French source, edited by hand)
//   with the replacements in src/i18n/home.en.mjs;
// - the service pages, /<slug>/ from content.mjs and /en/<slug>/ from content.en.mjs;
// - sitemap.xml with hreflang alternates.
// The header, footer, WhatsApp widget and <head> assets of every service page are read from
// the home of its language, so the home page stays the single source for the site's chrome.
// The build fails if a French string of home.en.mjs is gone from index.html, or if French
// text is left on an English page.
// Run: node src/pages/build.mjs (part of `npm run build`).
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { pages as pagesFr } from './content.mjs';
import { pagesEn } from './content.en.mjs';
import { replacements } from '../i18n/home.en.mjs';

const root = join(dirname(fileURLToPath(import.meta.url)), '..', '..');
const SITE = 'https://www.goblin-studio.com';
const TODAY = new Date().toISOString().slice(0, 10);
const homeFr = readFileSync(join(root, 'index.html'), 'utf8');

function between(str, start, end, { include = false } = {}) {
    const a = str.indexOf(start);
    const b = str.indexOf(end, a + start.length);
    if (a < 0 || b < 0) throw new Error(`Marker not found in index.html: ${start} / ${end}`);
    return include ? str.slice(a, b + end.length) : str.slice(a + start.length, b);
}

// ------------------------------------------------------------------
// Languages: every French page has an English twin
// ------------------------------------------------------------------
const BASE = { fr: '/', en: '/en/' };
const frSlugs = new Set(pagesFr.map((p) => p.slug));
for (const p of pagesEn) {
    if (!frSlugs.has(p.fr)) throw new Error(`content.en.mjs: "${p.slug}" points to an unknown French page "${p.fr}"`);
}
for (const p of pagesFr) {
    const twin = pagesEn.find((e) => e.fr === p.slug);
    if (!twin) throw new Error(`content.en.mjs: no English page for "${p.slug}"`);
    p.paths = { fr: `/${p.slug}/`, en: `/en/${twin.slug}/` };
    twin.paths = p.paths;
}
const HOME_PATHS = { fr: '/', en: '/en/' };

// The FR · EN pill (header + footer), pointing at this page's twin.
function langSwitch(lang, paths, dark) {
    const link = (l, label, aria) => `<a href="${paths[l]}" hreflang="${l}" lang="${l}"${l === lang ? ' aria-current="page"' : ` aria-label="${aria}"`}>${label}</a>`;
    return `<nav class="lang-switch${dark ? ' lang-switch-dark' : ''}" aria-label="${lang === 'en' ? 'Language' : 'Langue'}">${link('fr', 'FR', 'Version française')}${link('en', 'EN', 'English version')}</nav>`;
}
const setSwitch = (html, lang, paths) => html.replace(/<nav class="lang-switch( lang-switch-dark)?" aria-label="[^"]*">[\s\S]*?<\/nav>/g, (m, dark) => langSwitch(lang, paths, !!dark));

const hreflang = (paths) => `<link rel="alternate" hreflang="fr" href="${SITE}${paths.fr}">
    <link rel="alternate" hreflang="en" href="${SITE}${paths.en}">
    <link rel="alternate" hreflang="x-default" href="${SITE}${paths.fr}">`;

// ------------------------------------------------------------------
// English home: index.html + home.en.mjs
// ------------------------------------------------------------------
// French words or accents left in the visible text or the attributes of an English page.
const FRENCH = /[àâçéèêëîïôûùüœ]|\b(le|la|les|des|du|tu|ton|ta|tes|je|et|pour|avec|sur|une|est|pas|mon|mes|vous|chez|dans|qui|à)\b/i;
// Proper nouns that look French on purpose.
const ALLOWED = ['Guénet', 'Version française', 'Le Havre', 'Évreux', 'Alençon', 'Laravel France'];
function checkEnglish(html, file) {
    const body = html
        .replace(/<meta name="google-site-verification"[^>]*>/, '')
        .replace(/<style[\s\S]*?<\/style>/g, '')
        .replace(/<script>[\s\S]*?<\/script>/g, '');
    const attrs = [...body.matchAll(/\s(?:alt|aria-label|title|placeholder|content|data-label|data-wa-topic|data-wa-chip|value)="([^"]*)"/g)].map((m) => m[1]);
    const texts = body.replace(/<[^>]+>/g, '\n').split('\n');
    const bad = [...attrs, ...texts]
        .map((t) => t.replace(/&nbsp;/g, ' ').trim())
        .filter((t) => t && FRENCH.test(ALLOWED.reduce((acc, w) => acc.split(w).join(''), t)));
    if (bad.length) throw new Error(`French text left in ${file}:\n  - ${[...new Set(bad)].join('\n  - ')}`);
}

function buildHomeEn() {
    let html = homeFr;
    const missing = [];
    for (const [fr, en] of replacements) {
        if (!html.includes(fr)) missing.push(fr);
        else html = html.split(fr).join(en);
    }
    if (missing.length) throw new Error(`src/i18n/home.en.mjs: these French strings are no longer in index.html (update their translation):\n  - ${missing.join('\n  - ')}`);
    for (const p of pagesEn) html = html.split(`href="/${p.fr}/"`).join(`href="${p.paths.en}"`);
    html = setSwitch(html, 'en', HOME_PATHS);
    checkEnglish(html, 'en/index.html');
    return html;
}
const homeEn = buildHomeEn();
mkdirSync(join(root, 'en'), { recursive: true });
writeFileSync(join(root, 'en', 'index.html'), homeEn);

// ------------------------------------------------------------------
// Chrome of the service pages, read from the home of each language
// ------------------------------------------------------------------
// Same-page anchors on the home page become links back to it.
const toHome = (html, base) => html.replace(/href="#"/g, `href="${base}"`).replace(/href="#/g, `href="${base}#`);

function chromeOf(home, lang) {
    const base = BASE[lang];
    return {
        headAssets: between(home, '<!-- Favicon -->', '<!-- JSON-LD', { include: false }),
        headTail: between(home, "    <script>\n        document.documentElement.classList.add('js');", '<link rel="preload" as="image"', { include: false }),
        bodyTop: toHome(between(home, '<body class="font-sans antialiased">', '<main class="overflow-x-clip">'), base),
        bodyBottom: toHome(between(home, '    </main>', '    <script src="/js/site.js"></script>'), base),
    };
}
const CHROME = { fr: chromeOf(homeFr, 'fr'), en: chromeOf(homeEn, 'en') };

// ------------------------------------------------------------------
// Interface strings of the service pages
// ------------------------------------------------------------------
const UI = {
    fr: {
        locale: 'fr_FR', altLocale: 'en_US',
        card: 'social-card.png?v=7', cardAlt: 'Goblin Studio — Tes idées. Du code propre. Des apps qui tournent.',
        home: 'Accueil', crumbs: "Fil d'Ariane",
        available: 'Disponible pour de nouveaux projets', cta: 'Parlons de ton projet', seeWork: 'Voir les projets',
        reassure: ['Premier échange gratuit', 'Réponse sous 24 h', 'Je forme les devs sur YouTube'],
        examples: 'Exemples', casesNote: '* Projets réalisés en entreprise avant la création de Goblin Studio.',
        method: 'La méthode', methodTitle: 'Quatre étapes, <span class="serif-accent">sans surprise.</span>',
        methodLead: "Tu suis l'avancement sur une préprod et tu valides chaque étape avant la suivante. Le prix est fixé avant de commencer.",
        step: 'Étape', youGet: 'Tu reçois',
        steps: [
            ['On échange', 'On parle de tes besoins, de tes objectifs et de tes contraintes.', 'Un compte rendu écrit'],
            ['On réfléchit', 'On définit une solution technique et une direction claire.', 'Une proposition chiffrée'],
            ['On construit', 'Développement, tests et ajustements au fil du projet.', 'Un accès à la préprod'],
            ['On lance', 'Mise en production et accompagnement pour la suite.', 'La mise en ligne et le suivi'],
        ],
        ytAria: 'La chaîne YouTube de Ludo', ytEyebrow: 'Sur YouTube', ytLink: 'Voir la chaîne',
        ytTitle: 'Un dev qui code pour toi, <span class="serif-accent">et qui l\'enseigne aux autres.</span>',
        ytText: "Sur ma chaîne, j'apprends à d'autres développeurs à écrire du code propre : Laravel, PHP et Rust, en français. Expliquer son code à des devs, c'est le meilleur test qui soit.",
        faqTitle: 'Tu demandes. <span class="serif-accent">Je réponds.</span>',
        seeAlso: 'Voir aussi',
        ctaTitle: 'Parlons de ton projet, <span class="serif-accent">sans engagement.</span>',
        ctaText: 'Le premier échange est gratuit. Je te réponds sous 24 h.',
        whatsapp: 'Écrire sur WhatsApp', form: 'Remplir le formulaire',
        countries: ['France', 'Belgique'],
    },
    en: {
        locale: 'en_US', altLocale: 'fr_FR',
        card: 'social-card-en.png?v=1', cardAlt: 'Goblin Studio — Your ideas. Clean code. Apps that run.',
        home: 'Home', crumbs: 'Breadcrumb',
        available: 'Available for new projects', cta: 'Start a project', seeWork: 'See the work',
        reassure: ['Free first call', 'Reply within 24 h', 'I teach developers on YouTube'],
        examples: 'Examples', casesNote: '* Projects built in-house at previous companies, before Goblin Studio.',
        method: 'The process', methodTitle: 'Four steps, <span class="serif-accent">no surprises.</span>',
        methodLead: 'You follow progress on a staging site and approve each step before the next one. The price is set before we start.',
        step: 'Step', youGet: 'You get',
        steps: [
            ['We talk', 'We go over your needs, your goals and your constraints.', 'A written summary'],
            ['We plan', 'We settle on a technical solution and a clear direction.', 'A detailed quote'],
            ['We build', 'Development, testing and adjustments as the project goes.', 'Access to the staging site'],
            ['We launch', 'Going live, and support for what comes next.', 'Launch and follow-up'],
        ],
        ytAria: "Ludo's YouTube channel", ytEyebrow: 'On YouTube', ytLink: 'Visit the channel',
        ytTitle: 'A developer who codes for you, <span class="serif-accent">and teaches it to others.</span>',
        ytText: 'On my channel, I teach other developers to write clean code: Laravel, PHP and Rust, in French. Explaining your code to developers is the best test there is.',
        faqTitle: 'You ask. <span class="serif-accent">I answer.</span>',
        seeAlso: 'See also',
        ctaTitle: "Let's talk about your project, <span class=\"serif-accent\">no strings attached.</span>",
        ctaText: "The first call is free. I'll get back to you within 24 h.",
        whatsapp: 'Message on WhatsApp', form: 'Fill in the form',
        countries: ['France', 'Belgium'],
    },
};

const esc = (s) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');
const strip = (s) => s.replace(/<[^>]+>/g, '').replace(/&nbsp;/g, ' ').replace(/\s+/g, ' ').trim();

const ICONS = {
    app: '<rect x="3" y="4" width="18" height="16" rx="3"/><path d="M3 9h18"/><path d="M8 14h5"/>',
    api: '<path d="m8 6-6 6 6 6"/><path d="m16 6 6 6-6 6"/>',
    plug: '<path d="M9 2v6"/><path d="M15 2v6"/><path d="M6 8h12v4a6 6 0 0 1-12 0Z"/><path d="M12 18v4"/>',
    refresh: '<path d="M21 12a9 9 0 0 1-15.5 6.2L3 16"/><path d="M3 12a9 9 0 0 1 15.5-6.2L21 8"/><path d="M21 3v5h-5"/><path d="M3 21v-5h5"/>',
    bolt: '<path d="M13 2 4 14h7l-1 8 9-12h-7Z"/>',
    calendar: '<rect x="3" y="5" width="18" height="16" rx="3"/><path d="M3 10h18"/><path d="M8 3v4"/><path d="M16 3v4"/>',
    box: '<path d="M21 8 12 3 3 8v8l9 5 9-5Z"/><path d="m3 8 9 5 9-5"/><path d="M12 13v8"/>',
    chart: '<path d="M4 20V10"/><path d="M10 20V4"/><path d="M16 20v-7"/><path d="M22 20H2"/>',
    users: '<circle cx="9" cy="8" r="4"/><path d="M2 21a7 7 0 0 1 14 0"/><path d="M17 4a4 4 0 0 1 0 8"/><path d="M22 21a7 7 0 0 0-4-6.3"/>',
    shield: '<path d="M12 3 4 6v6c0 5 3.5 8 8 9 4.5-1 8-4 8-9V6Z"/><path d="m9 12 2 2 4-4"/>',
    check: '<path d="M9 11l3 3 8-8"/><path d="M20 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11"/>',
    search: '<circle cx="11" cy="11" r="7"/><path d="m21 21-4.3-4.3"/>',
    book: '<path d="M4 4h6a3 3 0 0 1 3 3v13a2 2 0 0 0-2-2H4Z"/><path d="M20 4h-6a3 3 0 0 0-3 3v13a2 2 0 0 1 2-2h7Z"/>',
    pin: '<path d="M12 21s7-6.1 7-12a7 7 0 0 0-14 0c0 5.9 7 12 7 12Z"/><circle cx="12" cy="9" r="2.5"/>',
    sparkle: '<path d="M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8Z"/>',
};
const icon = (name) => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round">${ICONS[name]}</svg>`;
const ARROW = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14"/><path d="m13 6 6 6-6 6"/></svg>';
const CHEV = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m6 9 6 6 6-6"/></svg>';
const WA_GLYPH = between(homeFr, '<span class="btn-glyph">', '</span>');

const btn = (label, { href, wa, cls = 'btn-dark', glyph = false } = {}) => {
    const inner = `${glyph ? `<span class="btn-glyph">${WA_GLYPH}</span>` : ''}<span class="btn-label" data-label="${esc(label)}"><span>${label}</span></span>${glyph ? '' : `<span class="btn-icon">${ARROW}</span>`}`;
    if (wa !== undefined) return `<button type="button" class="btn ${cls}" data-wa-open${wa ? ` data-wa-topic="${esc(wa)}"` : ''}>${inner}</button>`;
    return `<a href="${href}" class="btn ${cls}">${inner}</a>`;
};

// ------------------------------------------------------------------
// Sections
// ------------------------------------------------------------------
function hero(p, lang) {
    const h = p.hero;
    const t = UI[lang];
    const base = BASE[lang];
    return `
        <section class="page-hero container-site">
            <div>
                <nav class="crumbs" aria-label="${esc(t.crumbs)}"><a href="${base}">${t.home}</a><span aria-hidden="true">/</span><span aria-current="page">${p.crumb}</span></nav>
                <span class="badge mt-6"><span class="status-dot" aria-hidden="true"></span>${h.badge || t.available}</span>
                <h1 class="page-title mt-6">${h.title}</h1>
                <p class="lead mt-8 max-w-[520px]">${h.lead}</p>
                <div class="hero-actions mt-10">
                    ${btn(h.cta || t.cta, { wa: h.wa, cls: 'btn-dark btn-raise' })}
                    <a href="${base}#projets" class="hero-link">${t.seeWork} ${ARROW.replace('<path d="M5 12h14"/><path d="m13 6 6 6-6 6"/>', '<path d="M7 17 17 7"/><path d="M8 7h9v9"/>')}</a>
                </div>
                <p class="hero-reassure mt-5"><span>${t.reassure[0]}</span><span>${t.reassure[1]}</span><a href="${base}#youtube" class="hero-reassure-yt">${t.reassure[2]}</a></p>
            </div>
            <div class="page-hero-visual">
                <span class="page-hero-disc ${h.disc || ''}" aria-hidden="true"></span>
                <div class="app-window">
                    <div class="app-bar"><span class="app-dots" aria-hidden="true"><i></i><i></i><i></i></span><span class="app-url">${h.url}</span></div>
                    <img src="${h.img}" alt="${esc(h.alt)}" width="${h.w}" height="${h.h}" fetchpriority="high" decoding="async">
                </div>
                ${(h.stickers || []).map((s, i) => `<span class="sticker ${s.cls || ''} sticker-float ph-st-${i + 1}" style="--r:${s.r || '-4deg'};--delay:${-i * 1.5}s">${s.text}</span>`).join('\n                ')}
            </div>
        </section>`;
}

function features(s) {
    return `
        <div class="panel-wrap mt-6">
        <section class="panel panel-mist"${s.id ? ` id="${s.id}"` : ''}>
            <div class="text-center max-w-2xl mx-auto fade-up">
                <span class="eyebrow">${s.eyebrow}</span>
                <h2 class="section-title mt-4">${s.title}</h2>
                ${s.lead ? `<p class="lead mt-6">${s.lead}</p>` : ''}
            </div>
            <ul class="features mt-14 fade-up">
                ${s.items.map((it) => `<li class="feature">
                    <span class="feature-icon" aria-hidden="true">${icon(it.icon)}</span>
                    <h3>${it.title}</h3>
                    <p>${it.text}</p>
                </li>`).join('\n                ')}
            </ul>
            ${s.note ? `<p class="text-center text-sm font-medium mt-10 fade-up">${s.note}</p>` : ''}
        </section>
        </div>`;
}

function split(s) {
    return `
        <section class="container-site py-20 md:py-28">
            <div class="split fade-up">
                <div>
                    <span class="eyebrow">${s.eyebrow}</span>
                    <h2 class="section-title mt-4">${s.title}</h2>
                    ${(s.paragraphs || []).map((t) => `<p class="lead mt-6">${t}</p>`).join('\n                    ')}
                </div>
                <div class="split-card ${s.tone ? `split-${s.tone}` : ''}">
                    ${s.listTitle ? `<p class="font-medium">${s.listTitle}</p>` : ''}
                    <ul class="offer-list split-list">
                        ${s.items.map((t) => `<li>${t}</li>`).join('\n                        ')}
                    </ul>
                    ${s.after ? `<p class="text-sm text-grayish mt-6">${s.after}</p>` : ''}
                </div>
            </div>
        </section>`;
}

function bento(s) {
    const tones = ['bento-big', '', 'bento-sun', 'bento-blush', ''];
    return `
        <section class="container-site py-20 md:py-28">
            <div class="max-w-2xl fade-up">
                <span class="eyebrow">${s.eyebrow}</span>
                <h2 class="section-title mt-4">${s.title}</h2>
                ${s.lead ? `<p class="lead mt-6">${s.lead}</p>` : ''}
            </div>
            <div class="bento mt-12 fade-up">
                ${s.items.map((it, i) => `<div class="bento-card ${tones[i] || ''}"><span class="bento-num">${String(i + 1).padStart(2, '0')}</span><h3>${it.title}</h3><p>${it.text}</p></div>`).join('\n                ')}
            </div>
        </section>`;
}

function cases(s, lang) {
    const t = UI[lang];
    return `
        <section class="container-site py-20 md:py-28">
            <div class="max-w-2xl fade-up">
                <span class="eyebrow">${s.eyebrow || t.examples}</span>
                <h2 class="section-title mt-4">${s.title}</h2>
                ${s.lead ? `<p class="lead mt-6">${s.lead}</p>` : ''}
            </div>
            <div class="cases mt-12 fade-up">
                ${s.items.map((c) => `<article class="case">
                    <div class="app-window">
                        <div class="app-bar"><span class="app-dots" aria-hidden="true"><i></i><i></i><i></i></span><span class="app-url">${c.url}</span></div>
                        <img src="${c.img}" alt="${esc(c.alt)}" width="${c.w}" height="${c.h}" loading="lazy" decoding="async">
                    </div>
                    <span class="font-mono text-xs text-grayish mt-6 block">${c.sector}</span>
                    <h3 class="text-2xl font-medium mt-2">${c.name}</h3>
                    <p class="text-grayish mt-2 leading-relaxed">${c.text}</p>
                </article>`).join('\n                ')}
            </div>
            <p class="font-mono text-xs text-grayish mt-8">${t.casesNote}</p>
        </section>`;
}

function steps(s, lang) {
    const ui = UI[lang];
    const look = [['', '-3deg'], ['sticker-sun', '3deg'], ['sticker-blush', '-4deg'], ['sticker-goblin', '4deg']];
    const list = ui.steps.map((step, i) => [...look[i], ...step]);
    return `
        <div class="panel-wrap">
        <section class="panel panel-mist">
            <div class="text-center max-w-2xl mx-auto fade-up">
                <span class="eyebrow">${ui.method}</span>
                <h2 class="section-title mt-4">${ui.methodTitle}</h2>
                <p class="lead mt-6">${ui.methodLead}</p>
            </div>
            <ol class="steps mt-14 fade-up">
                ${list.map(([cls, r, t, d, get], i) => `<li class="step">
                    <span class="sticker ${cls} sticker-sm self-start" style="--r:${r}">${ui.step} ${i + 1}</span>
                    <h3>${t}</h3>
                    <p>${d}</p>
                    <p class="step-get"><span>${ui.youGet}</span>${get}</p>
                </li>`).join('\n                ')}
            </ol>
        </section>
        </div>`;
}

function youtube(p, lang) {
    const t = UI[lang];
    return `
        <section class="container-site py-20 md:py-28">
            <div class="yt-band fade-up">
                <a href="https://www.youtube.com/@ludovicguenet" target="_blank" rel="noopener noreferrer" class="yt-band-thumb" aria-label="${esc(t.ytAria)}">
                    <img src="/images/youtube/rust-ep1.webp" alt="" width="960" height="540" loading="lazy" decoding="async">
                </a>
                <div>
                    <span class="eyebrow">${t.ytEyebrow}</span>
                    <h2 class="section-title-sm mt-3">${p.ytTitle || t.ytTitle}</h2>
                    <p class="text-grayish mt-4 max-w-xl">${p.ytText || t.ytText}</p>
                    <a href="https://www.youtube.com/@ludovicguenet" target="_blank" rel="noopener noreferrer" class="hero-link mt-6">${t.ytLink} <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7 17 17 7"/><path d="M8 7h9v9"/></svg></a>
                </div>
            </div>
        </section>`;
}

function faq(p, lang) {
    const t = UI[lang];
    return `
        <section class="container-site pb-20 md:pb-28" id="faq">
            <div class="text-center fade-up">
                <span class="eyebrow">Questions</span>
                <h2 class="section-title mt-4">${t.faqTitle}</h2>
            </div>
            <div class="faq mt-12 fade-up">
                ${p.faq.map(([q, a]) => `<details>
                    <summary>${lang === 'fr' ? q.replace(/ \?$/, '&nbsp;?') : q}<span class="faq-chev" aria-hidden="true">${CHEV}</span></summary>
                    <p class="faq-answer">${a}</p>
                </details>`).join('\n                ')}
            </div>
        </section>`;
}

function related(p, lang) {
    const others = (lang === 'en' ? pagesEn : pagesFr).filter((o) => o.slug !== p.slug);
    return `
        <section class="container-site pb-20 md:pb-28">
            <div class="fade-up">
                <span class="eyebrow">${UI[lang].seeAlso}</span>
                <ul class="related mt-6">
                    ${others.map((o) => `<li><a href="${o.paths[lang]}" class="related-link"><span>${o.crumb}</span>${ARROW}</a></li>`).join('\n                    ')}
                </ul>
            </div>
        </section>`;
}

function cta(p, lang) {
    const t = UI[lang];
    return `
        <div class="panel-wrap mb-3">
        <section class="panel panel-goblin cta-band">
            <div class="cta-band-inner fade-up">
                <h2 class="cta-band-title">${p.ctaTitle || t.ctaTitle}</h2>
                <p class="text-lg mt-6 max-w-md mx-auto">${t.ctaText}</p>
                <div class="flex flex-wrap justify-center gap-3 mt-10">
                    ${btn(t.whatsapp, { wa: p.hero.wa, glyph: true })}
                    ${btn(t.form, { href: `${BASE[lang]}#contact`, cls: 'btn-outline' })}
                </div>
            </div>
        </section>
        </div>`;
}

const RENDER = { features, split, bento, cases, steps };

// ------------------------------------------------------------------
// Page
// ------------------------------------------------------------------
function jsonLd(p, lang) {
    const t = UI[lang];
    const url = `${SITE}${p.paths[lang]}`;
    const graph = [
        {
            '@type': 'Service',
            name: p.serviceName,
            serviceType: p.serviceName,
            description: p.description,
            url,
            inLanguage: lang,
            provider: { '@type': 'ProfessionalService', name: 'Goblin Studio', url: `${SITE}${BASE[lang]}` },
            areaServed: [
                ...t.countries.map((name) => ({ '@type': 'Country', name })),
                ...(lang === 'en' ? [{ '@type': 'Continent', name: 'Europe' }] : []),
            ],
        },
        {
            '@type': 'BreadcrumbList',
            itemListElement: [
                { '@type': 'ListItem', position: 1, name: t.home, item: `${SITE}${BASE[lang]}` },
                { '@type': 'ListItem', position: 2, name: p.crumb, item: url },
            ],
        },
        {
            '@type': 'FAQPage',
            mainEntity: p.faq.map(([q, a]) => ({ '@type': 'Question', name: strip(q), acceptedAnswer: { '@type': 'Answer', text: strip(a) } })),
        },
    ];
    return JSON.stringify({ '@context': 'https://schema.org', '@graph': graph }, null, 2);
}

function render(p, lang) {
    const t = UI[lang];
    const c = CHROME[lang];
    const url = `${SITE}${p.paths[lang]}`;
    const source = lang === 'en' ? 'content.en.mjs' : 'content.mjs';
    const html = `<!DOCTYPE html>
<html lang="${lang}">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>${p.title}</title>
    <!-- Generated by src/pages/build.mjs from src/pages/${source}: edit those, not this file. -->

    <meta name="description" content="${esc(p.description)}">
    <meta name="robots" content="index, follow, max-snippet:-1, max-image-preview:large">
    <link rel="canonical" href="${url}">
    ${hreflang(p.paths)}

    <meta property="og:type" content="website">
    <meta property="og:site_name" content="Goblin Studio">
    <meta property="og:locale" content="${t.locale}">
    <meta property="og:locale:alternate" content="${t.altLocale}">
    <meta property="og:title" content="${esc(p.title)}">
    <meta property="og:description" content="${esc(p.description)}">
    <meta property="og:image" content="${SITE}/images/${t.card}">
    <meta property="og:image:width" content="1200">
    <meta property="og:image:height" content="630">
    <meta property="og:image:alt" content="${esc(t.cardAlt)}">
    <meta property="og:url" content="${url}">
    <meta name="twitter:card" content="summary_large_image">
    <meta name="twitter:image" content="${SITE}/images/${t.card}">
    <meta name="twitter:site" content="@LudovicGuenet">

    <!-- Favicon -->${c.headAssets}
    <script type="application/ld+json">
${jsonLd(p, lang)}
    </script>

${"    <script>\n        document.documentElement.classList.add('js');"}${c.headTail}<link rel="preload" as="image" href="${p.hero.img}" type="image/webp">
</head>
<body class="font-sans antialiased">${c.bodyTop}<main class="overflow-x-clip">
${hero(p, lang)}
${p.sections.map((s) => RENDER[s.type](s, lang)).join('\n')}
${youtube(p, lang)}
${faq(p, lang)}
${related(p, lang)}
${cta(p, lang)}
${c.bodyBottom}    <script src="/js/site.js"></script>
</body>
</html>
`;
    return setSwitch(html, lang, p.paths);
}

for (const [lang, list] of [['fr', pagesFr], ['en', pagesEn]]) {
    for (const p of list) {
        const dir = join(root, p.paths[lang]);
        const html = render(p, lang);
        if (/undefined|\$\{/.test(html)) throw new Error(`Missing value ("undefined" or "\${") in ${p.paths[lang]}index.html`);
        if (lang === 'en') checkEnglish(html, `${p.paths.en}index.html`);
        mkdirSync(dir, { recursive: true });
        writeFileSync(join(dir, 'index.html'), html);
    }
}

// ------------------------------------------------------------------
// Sitemap: every page in both languages, with its hreflang alternates
// ------------------------------------------------------------------
const pairs = [{ paths: HOME_PATHS, priority: '1.0' }, ...pagesFr.map((p) => ({ paths: p.paths, priority: '0.8' }))];
const entry = (paths, lang, priority) => `  <url>
    <loc>${SITE}${paths[lang]}</loc>
    <lastmod>${TODAY}</lastmod>
    <changefreq>monthly</changefreq>
    <priority>${priority}</priority>
    <xhtml:link rel="alternate" hreflang="fr" href="${SITE}${paths.fr}"/>
    <xhtml:link rel="alternate" hreflang="en" href="${SITE}${paths.en}"/>
    <xhtml:link rel="alternate" hreflang="x-default" href="${SITE}${paths.fr}"/>
  </url>`;
writeFileSync(join(root, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${pairs.flatMap(({ paths, priority }) => [entry(paths, 'fr', priority), entry(paths, 'en', priority)]).join('\n')}
</urlset>
`);

console.log(`Built en/index.html, ${pagesFr.length} + ${pagesEn.length} service pages and sitemap.xml`);
