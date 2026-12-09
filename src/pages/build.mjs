// Builds the service pages (/<slug>/index.html) and sitemap.xml.
// The header, footer, WhatsApp widget and <head> assets are read from index.html,
// so the home page stays the single source for the site's chrome.
// Run: node src/pages/build.mjs (part of `npm run build`).
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { pages } from './content.mjs';

const root = join(dirname(fileURLToPath(import.meta.url)), '..', '..');
const SITE = 'https://www.goblin-studio.com';
const TODAY = new Date().toISOString().slice(0, 10);
const home = readFileSync(join(root, 'index.html'), 'utf8');

function between(str, start, end, { include = false } = {}) {
    const a = str.indexOf(start);
    const b = str.indexOf(end, a + start.length);
    if (a < 0 || b < 0) throw new Error(`Marker not found in index.html: ${start} / ${end}`);
    return include ? str.slice(a, b + end.length) : str.slice(a + start.length, b);
}

// Same-page anchors on the home page become links back to it.
const toHome = (html) => html.replace(/href="#"/g, 'href="/"').replace(/href="#/g, 'href="/#');

const headAssets = between(home, '<!-- Favicon -->', '<!-- JSON-LD', { include: false });
const headTail = between(home, "    <script>\n        document.documentElement.classList.add('js');", '<link rel="preload" as="image"', { include: false });
const bodyTop = toHome(between(home, '<body class="font-sans antialiased">', '<main class="overflow-x-clip">'));
const bodyBottom = toHome(between(home, '    </main>', '    <script src="/js/site.js"></script>'));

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
const WA_GLYPH = between(home, '<span class="btn-glyph">', '</span>');

const btn = (label, { href, wa, cls = 'btn-dark', glyph = false } = {}) => {
    const inner = `${glyph ? `<span class="btn-glyph">${WA_GLYPH}</span>` : ''}<span class="btn-label" data-label="${esc(label)}"><span>${label}</span></span>${glyph ? '' : `<span class="btn-icon">${ARROW}</span>`}`;
    if (wa !== undefined) return `<button type="button" class="btn ${cls}" data-wa-open${wa ? ` data-wa-topic="${esc(wa)}"` : ''}>${inner}</button>`;
    return `<a href="${href}" class="btn ${cls}">${inner}</a>`;
};

// ------------------------------------------------------------------
// Sections
// ------------------------------------------------------------------
function hero(p) {
    const h = p.hero;
    return `
        <section class="page-hero container-site">
            <div>
                <nav class="crumbs" aria-label="Fil d'Ariane"><a href="/">Accueil</a><span aria-hidden="true">/</span><span aria-current="page">${p.crumb}</span></nav>
                <span class="badge mt-6"><span class="status-dot" aria-hidden="true"></span>${h.badge || 'Disponible pour de nouveaux projets'}</span>
                <h1 class="page-title mt-6">${h.title}</h1>
                <p class="lead mt-8 max-w-[520px]">${h.lead}</p>
                <div class="hero-actions mt-10">
                    ${btn(h.cta || 'Parlons de ton projet', { wa: h.wa })}
                    <a href="/#projets" class="hero-link">Voir les projets ${ARROW.replace('<path d="M5 12h14"/><path d="m13 6 6 6-6 6"/>', '<path d="M7 17 17 7"/><path d="M8 7h9v9"/>')}</a>
                </div>
                <p class="hero-reassure mt-5"><span>Premier échange gratuit</span><span>Réponse sous 24 h</span><a href="/#youtube" class="hero-reassure-yt">Je forme les devs sur YouTube</a></p>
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

function cases(s) {
    return `
        <section class="container-site py-20 md:py-28">
            <div class="max-w-2xl fade-up">
                <span class="eyebrow">${s.eyebrow || 'Exemples'}</span>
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
            <p class="font-mono text-xs text-grayish mt-8">* Projets réalisés en entreprise avant la création de Goblin Studio.</p>
        </section>`;
}

function steps() {
    const list = [
        ['', '-3deg', 'On échange', 'On parle de tes besoins, de tes objectifs et de tes contraintes.', 'Un compte rendu écrit'],
        ['sticker-sun', '3deg', 'On réfléchit', 'On définit une solution technique et une direction claire.', 'Une proposition chiffrée'],
        ['sticker-blush', '-4deg', 'On construit', 'Développement, tests et ajustements au fil du projet.', 'Un accès à la préprod'],
        ['sticker-goblin', '4deg', 'On lance', 'Mise en production et accompagnement pour la suite.', 'La mise en ligne et le suivi'],
    ];
    return `
        <div class="panel-wrap">
        <section class="panel panel-mist">
            <div class="text-center max-w-2xl mx-auto fade-up">
                <span class="eyebrow">La méthode</span>
                <h2 class="section-title mt-4">Quatre étapes, <span class="serif-accent">sans surprise.</span></h2>
                <p class="lead mt-6">Tu suis l'avancement sur une préprod et tu valides chaque étape avant la suivante. Le prix est fixé avant de commencer.</p>
            </div>
            <ol class="steps mt-14 fade-up">
                ${list.map(([cls, r, t, d, get], i) => `<li class="step">
                    <span class="sticker ${cls} sticker-sm self-start" style="--r:${r}">Étape ${i + 1}</span>
                    <h3>${t}</h3>
                    <p>${d}</p>
                    <p class="step-get"><span>Tu reçois</span>${get}</p>
                </li>`).join('\n                ')}
            </ol>
        </section>
        </div>`;
}

function youtube(p) {
    return `
        <section class="container-site py-20 md:py-28">
            <div class="yt-band fade-up">
                <a href="https://www.youtube.com/@ludovicguenet" target="_blank" rel="noopener noreferrer" class="yt-band-thumb" aria-label="La chaîne YouTube de Ludo">
                    <img src="/images/youtube/rust-ep1.webp" alt="" width="960" height="540" loading="lazy" decoding="async">
                </a>
                <div>
                    <span class="eyebrow">Sur YouTube</span>
                    <h2 class="section-title-sm mt-3">${p.ytTitle || 'Un dev qui code pour toi, <span class="serif-accent">et qui l\'enseigne aux autres.</span>'}</h2>
                    <p class="text-grayish mt-4 max-w-xl">${p.ytText || "Sur ma chaîne, j'apprends à d'autres développeurs à écrire du code propre : Laravel, PHP et Rust, en français. Expliquer son code à des devs, c'est le meilleur test qui soit."}</p>
                    <a href="https://www.youtube.com/@ludovicguenet" target="_blank" rel="noopener noreferrer" class="hero-link mt-6">Voir la chaîne <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7 17 17 7"/><path d="M8 7h9v9"/></svg></a>
                </div>
            </div>
        </section>`;
}

function faq(p) {
    return `
        <section class="container-site pb-20 md:pb-28" id="faq">
            <div class="text-center fade-up">
                <span class="eyebrow">Questions</span>
                <h2 class="section-title mt-4">Tu demandes. <span class="serif-accent">Je réponds.</span></h2>
            </div>
            <div class="faq mt-12 fade-up">
                ${p.faq.map(([q, a]) => `<details>
                    <summary>${q.replace(/ \?$/, '&nbsp;?')}<span class="faq-chev" aria-hidden="true">${CHEV}</span></summary>
                    <p class="faq-answer">${a}</p>
                </details>`).join('\n                ')}
            </div>
        </section>`;
}

function related(p) {
    const others = pages.filter((o) => o.slug !== p.slug);
    return `
        <section class="container-site pb-20 md:pb-28">
            <div class="fade-up">
                <span class="eyebrow">Voir aussi</span>
                <ul class="related mt-6">
                    ${others.map((o) => `<li><a href="/${o.slug}/" class="related-link"><span>${o.crumb}</span>${ARROW}</a></li>`).join('\n                    ')}
                </ul>
            </div>
        </section>`;
}

function cta(p) {
    return `
        <div class="panel-wrap mb-3">
        <section class="panel panel-goblin cta-band">
            <div class="cta-band-inner fade-up">
                <h2 class="cta-band-title">${p.ctaTitle || 'Parlons de ton projet, <span class="serif-accent">sans engagement.</span>'}</h2>
                <p class="text-lg mt-6 max-w-md mx-auto">Le premier échange est gratuit. Je te réponds sous 24 h.</p>
                <div class="flex flex-wrap justify-center gap-3 mt-10">
                    ${btn('Écrire sur WhatsApp', { wa: p.hero.wa, glyph: true })}
                    ${btn('Remplir le formulaire', { href: '/#contact', cls: 'btn-outline' })}
                </div>
            </div>
        </section>
        </div>`;
}

const RENDER = { features, split, bento, cases, steps };

// ------------------------------------------------------------------
// Page
// ------------------------------------------------------------------
function jsonLd(p) {
    const url = `${SITE}/${p.slug}/`;
    const graph = [
        {
            '@type': 'Service',
            name: p.serviceName,
            serviceType: p.serviceName,
            description: p.description,
            url,
            provider: { '@type': 'ProfessionalService', name: 'Goblin Studio', url: `${SITE}/` },
            areaServed: [{ '@type': 'Country', name: 'France' }, { '@type': 'Country', name: 'Belgique' }],
        },
        {
            '@type': 'BreadcrumbList',
            itemListElement: [
                { '@type': 'ListItem', position: 1, name: 'Accueil', item: `${SITE}/` },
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

function render(p) {
    const url = `${SITE}/${p.slug}/`;
    return `<!DOCTYPE html>
<html lang="fr">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>${p.title}</title>
    <!-- Generated by src/pages/build.mjs from src/pages/content.mjs: edit those, not this file. -->

    <meta name="description" content="${esc(p.description)}">
    <meta name="robots" content="index, follow, max-snippet:-1, max-image-preview:large">
    <link rel="canonical" href="${url}">

    <meta property="og:type" content="website">
    <meta property="og:site_name" content="Goblin Studio">
    <meta property="og:locale" content="fr_FR">
    <meta property="og:title" content="${esc(p.title)}">
    <meta property="og:description" content="${esc(p.description)}">
    <meta property="og:image" content="${SITE}/images/social-card.png?v=7">
    <meta property="og:image:width" content="1200">
    <meta property="og:image:height" content="630">
    <meta property="og:url" content="${url}">
    <meta name="twitter:card" content="summary_large_image">
    <meta name="twitter:site" content="@LudovicGuenet">

    <!-- Favicon -->${headAssets}
    <script type="application/ld+json">
${jsonLd(p)}
    </script>

${"    <script>\n        document.documentElement.classList.add('js');"}${headTail}<link rel="preload" as="image" href="${p.hero.img}" type="image/webp">
</head>
<body class="font-sans antialiased">${bodyTop}<main class="overflow-x-clip">
${hero(p)}
${p.sections.map((s) => RENDER[s.type](s)).join('\n')}
${youtube(p)}
${faq(p)}
${related(p)}
${cta(p)}
${bodyBottom}    <script src="/js/site.js"></script>
</body>
</html>
`;
}

for (const p of pages) {
    const dir = join(root, p.slug);
    mkdirSync(dir, { recursive: true });
    writeFileSync(join(dir, 'index.html'), render(p));
}

const urls = [{ loc: `${SITE}/`, priority: '1.0' }, ...pages.map((p) => ({ loc: `${SITE}/${p.slug}/`, priority: '0.8' }))];
writeFileSync(join(root, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.map((u) => `  <url>
    <loc>${u.loc}</loc>
    <lastmod>${TODAY}</lastmod>
    <changefreq>monthly</changefreq>
    <priority>${u.priority}</priority>
  </url>`).join('\n')}
</urlset>
`);

console.log(`Built ${pages.length} pages + sitemap.xml`);
