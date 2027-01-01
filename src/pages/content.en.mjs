// Content of the English service pages (/en/<slug>/). Edit here, then run `npm run build`.
// Each page names its French twin in `fr` (the slug in content.mjs): build.mjs uses it for
// hreflang, the FR · EN switcher and the sitemap. Keep the two files in step.
// Rules: "you", US spelling, no em dash in body copy, no "!", no invented figures, reviews
// or clients. Pitch: based in Normandy, France, working remotely with teams in France,
// Belgium and beyond. YouTube videos are in French: say so.
// Portfolio projects were built in-house before Goblin Studio: the cases block says so.
import { IMG } from './content.mjs';

const CASE = {
    huggys: { ...IMG.huggys, name: "Huggy's", sector: 'Restaurants · Business tool*', alt: "Huggy's, an app that runs a restaurant chain", text: 'Running a restaurant chain: supplier orders timed to delivery days, checked deliveries with automatic claims, checklists, quality audits and stock counts.' },
    ophtime: { ...IMG.ophtime, name: 'Ophtime', sector: 'Healthcare · Web app*', alt: 'Ophtime, scheduling for medical teams', text: 'Scheduling and shift planning for ophthalmology teams.' },
    jecherche: { ...IMG.jecherche, name: 'JeCherche', sector: 'Real estate · Platform*', alt: 'JeCherche, a real estate matching platform', text: 'Matching property owners with people looking for a home in Belgium.' },
    stockath: { ...IMG.stockath, name: 'Stock Ath', sector: 'E-commerce · Building materials*', alt: 'Stock Ath, an online store for building materials', text: 'Online store for building and renovation materials, for individuals and trade customers in Belgium.' },
    youhome: { ...IMG.youhome, name: 'YouHome', sector: 'Real estate · Website*', alt: 'YouHome, a real estate agency website', text: 'Premium website for a real estate agency, with listings and mandates management.' },
    aubange: { ...IMG.aubange, name: 'City of Aubange', sector: 'Public sector · Municipal website*', alt: 'City of Aubange website', text: 'Official website of a Belgian town.' },
};

const PRICE = ['How much does it cost?', "It depends on what we build. After a free first call, I send you a detailed quote. The price is set before we start, with no surprises later."];
const CODE = ['Who owns the code?', "You do. Once the project is paid for, the source code and every access are yours. You're never locked in with me."];
const REMOTE = ['Do you work with teams outside France?', "Yes. I'm based in Normandy, France, and work remotely with teams in France, Belgium and beyond, with regular video calls. I work in English or French, and France's time zone (CET) overlaps well with the rest of Europe."];

export const pagesEn = [
    {
        slug: 'laravel-developer',
        fr: 'developpeur-laravel',
        crumb: 'Laravel developer',
        serviceName: 'Custom Laravel development',
        title: 'Freelance Laravel developer, remote from France | Goblin Studio',
        description: "Freelance Laravel developer: custom web apps, back offices and APIs in PHP / Laravel, working remotely with teams in France, Belgium and beyond. Laravel teacher on YouTube. Free first call.",
        hero: {
            title: 'Laravel developer, <span class="serif-accent">from first call to production.</span>',
            lead: "I design, build and maintain <strong class=\"text-ink font-medium\">custom Laravel applications</strong>: platforms, back offices, business tools and APIs. One developer, who teaches Laravel on YouTube and writes for Laravel France.",
            wa: 'Hi Ludo, I have a Laravel project:',
            ...IMG.jecherche,
            alt: 'Screenshot of JeCherche, a platform built with Laravel',
        },
        sections: [
            {
                type: 'features',
                title: 'Laravel, for your whole project.',
                lead: 'One codebase for your app, your back office and your API: simpler to grow, simpler to maintain.',
                items: [
                    { icon: 'app', title: 'Web apps', text: 'Platforms, customer portals, internal tools: designed for your users, not for a template.' },
                    { icon: 'chart', title: 'Back offices', text: 'Manage your content, orders or customers without calling a developer.' },
                    { icon: 'api', title: 'REST APIs', text: 'A clean, documented API for your mobile app, your partners or your other tools.' },
                    { icon: 'refresh', title: 'Takeovers & upgrades', text: 'Taking over an existing Laravel app, putting it back on its feet and moving it to recent versions.' },
                ],
            },
            {
                type: 'bento',
                title: 'A framework that doesn\'t lock you in.',
                lead: 'Laravel is the most widely used PHP framework. For you, that has very concrete consequences.',
                items: [
                    { title: "You don't depend on me.", text: 'Thousands of developers know Laravel. If you ever change developers, your code stays readable and easy to pick up.' },
                    { title: 'Quick to build', text: 'User accounts, emails, payments, queues: the building blocks already exist. Your budget goes into what makes you different.' },
                    { title: 'Secure by default', text: 'Protection against the most common vulnerabilities is built in from day one.' },
                    { title: 'Built to last', text: 'A new major version every year, regular security updates and a very active ecosystem.' },
                    { title: 'PHP runs everywhere', text: 'It can be hosted almost anywhere, with no exotic infrastructure or surprise costs.' },
                ],
            },
            {
                type: 'cases',
                title: 'Projects in production.',
                lead: 'Platforms, e-commerce and business tools built with PHP / Laravel.',
                items: [CASE.jecherche, CASE.huggys],
            },
            { type: 'steps' },
        ],
        ytTitle: "I don't just write Laravel, I teach it.",
        ytText: "On YouTube, I teach other developers to write clean Laravel code (in French). I also write articles for Laravel France, the French-speaking Laravel community.",
        faq: [
            ['Can you take over an existing Laravel app?', "Yes, it happens a lot. I look at the existing code first, then we decide together whether to improve it or start again on a clean base."],
            ['Which Laravel version do you use?', "The latest stable version when we start. After that, I can help you keep up with updates."],
            ["Isn't Laravel too big for a small project?", "No. Laravel works just as well for a small internal tool as for a large platform, and your project can grow without a rewrite."],
            REMOTE,
            PRICE,
            CODE,
        ],
    },
    {
        slug: 'custom-business-software',
        fr: 'application-metier-sur-mesure',
        crumb: 'Custom business software',
        serviceName: 'Custom business software development',
        title: 'Custom business software: internal tools and back offices | Goblin Studio',
        description: "Custom business software: scheduling, orders, inventory, customer portals, dashboards. Replace your spreadsheets with a tool built for the way you work. Remote, from France.",
        hero: {
            title: 'Business software <span class="serif-accent">cut to fit your business.</span>',
            lead: "Your spreadsheets, emails and paperwork replaced by <strong class=\"text-ink font-medium\">a tool built for the way you work</strong>: scheduling, orders, inventory, customer follow-up. Your words, your processes, your data.",
            wa: 'Hi Ludo, I need a business tool:',
            ...IMG.huggys,
            alt: "Screenshot of Huggy's, a restaurant management app",
            disc: 'is-sun',
        },
        sections: [
            {
                type: 'split',
                title: 'Your business grew, your tools didn\'t.',
                paragraphs: [
                    "Off-the-shelf software covers part of the job, and the rest gets done by hand. That rest is where you lose time every single day.",
                    'Custom business software starts from how you actually work, not the other way around.',
                ],
                listTitle: 'The telltale signs',
                items: ['A shared Excel file nobody dares to touch', 'The same data typed in two or three times', 'Processes that live in email threads', 'Mistakes in orders or schedules', "Software that doesn't fit your trade", 'No clear view of your numbers'],
            },
            {
                type: 'features',
                title: 'A tool that works for you.',
                items: [
                    { icon: 'calendar', title: 'Scheduling & shifts', text: 'Teams, appointments, jobs: everyone sees the same thing, up to date.' },
                    { icon: 'box', title: 'Orders & inventory', text: 'Supplier orders, deliveries, stock counts, alerts when something runs low.' },
                    { icon: 'users', title: 'Customer portal', text: 'Your customers follow their requests, documents and invoices without calling you.' },
                    { icon: 'check', title: 'Checklists & audits', text: 'Quality checks and procedures tracked, timestamped and searchable.' },
                    { icon: 'chart', title: 'Dashboards', text: 'Your key numbers at a glance, no exports or copy-pasting.' },
                    { icon: 'bolt', title: 'Automations', text: 'Reminders, emails, claims, reports: the repetitive stuff runs on its own.' },
                    { icon: 'plug', title: 'Connected to your tools', text: 'Accounting, payments, e-commerce: your tool talks to what you already use.' },
                    { icon: 'sparkle', title: 'Useful AI', text: 'Summarize, sort or pre-fill, when it genuinely saves you time.' },
                ],
                note: 'Works on desktop, tablet and phone, with nothing to install.',
            },
            {
                type: 'cases',
                title: 'Two business tools I built',
                items: [CASE.huggys, CASE.ophtime],
            },
            { type: 'steps' },
        ],
        faq: [
            ['Why not off-the-shelf software?', "Sometimes that's the right answer, and I'll tell you so. Custom software makes sense when your business has rules of its own, or when you pay for several subscriptions that don't talk to each other."],
            ['How long does it take?', "A business app takes a few months. We can start with a first version focused on the essentials, then grow it step by step."],
            ['Will my team find their way around it?', "That's the whole point of custom software: the tool uses your words and your way of doing things. You test every step on a staging site before it goes live."],
            ['I only have an idea. Is it too early?', "No, it's the right time. We talk it through, I help you sharpen it and define a realistic first version."],
            PRICE,
            CODE,
        ],
    },
    {
        slug: 'api-development',
        fr: 'developpement-api',
        crumb: 'APIs & integrations',
        serviceName: 'API development and integrations',
        title: 'Custom REST API development and integrations | Goblin Studio',
        description: "REST API development and integrations between your tools: CRM, accounting, payments, e-commerce. No more double data entry. PHP / Laravel developer, remote from France.",
        hero: {
            title: 'APIs and integrations: <span class="serif-accent">your tools finally talk.</span>',
            lead: "I build <strong class=\"text-ink font-medium\">REST APIs</strong> and connect the tools you already use, so your data flows on its own. No more double entry or manual exports.",
            wa: 'Hi Ludo, I need an API or an integration:',
            ...IMG.stockath,
            alt: 'Screenshot of Stock Ath, an online store',
        },
        sections: [
            {
                type: 'features',
                title: 'Data that flows, without you.',
                items: [
                    { icon: 'api', title: 'Custom APIs', text: 'For your mobile app, your partners or your own tools: clear, versioned, documented.' },
                    { icon: 'plug', title: 'Integrations', text: 'Connecting your website, CRM, accounting, payments or e-commerce.' },
                    { icon: 'refresh', title: 'Syncing', text: 'Stock, orders, customers: the same data, up to date everywhere, automatically.' },
                    { icon: 'shield', title: 'Security', text: 'Access with keys or tokens, per-client permissions, rate limits and logs.' },
                ],
            },
            {
                type: 'split',
                title: 'Less copy-pasting, fewer mistakes.',
                paragraphs: [
                    "Every time someone copies data from one tool to another, you pay twice: first in time, then in mistakes.",
                    'A well-built integration runs quietly, and warns you when something goes wrong.',
                ],
                listTitle: 'A few examples',
                tone: 'sun',
                items: ['An online order that creates the invoice', 'Stock updated across all your channels', 'A form that feeds your CRM', 'A report sent every Monday morning', 'An API for your mobile app', 'Webhooks to your partners'],
            },
            {
                type: 'cases',
                title: 'Projects plugged into their ecosystem.',
                items: [CASE.stockath, CASE.huggys],
            },
            { type: 'steps' },
        ],
        faq: [
            ["My software doesn't have an API. Is it still possible?", "Often, yes: file exports, database access or a middleware tool. I look at what exists and tell you honestly what's doable."],
            ['What if one of the tools changes?', "The integration is written to be easy to change, and I can maintain it. Errors are logged so we quickly see where a problem comes from."],
            ['Do you document the API?', "Yes. An API without documentation is no use to anyone: your partners and future developers know how to use it."],
            REMOTE,
            PRICE,
            CODE,
        ],
    },
    {
        slug: 'web-app-redesign-maintenance',
        fr: 'refonte-maintenance-application-web',
        crumb: 'Redesign & maintenance',
        serviceName: 'Web application takeover, redesign and maintenance',
        title: 'PHP / Laravel web app takeover, redesign and maintenance | Goblin Studio',
        description: "Takeover, redesign and maintenance of PHP / Laravel web apps: code audit, security updates, performance, new features. Remote, from France. Free first call.",
        hero: {
            title: 'Take over your app, <span class="serif-accent">without breaking it.</span>',
            lead: "Your developer left, your app is aging, or nobody dares touch it anymore? I <strong class=\"text-ink font-medium\">take over, upgrade and maintain</strong> your PHP / Laravel application.",
            wa: 'Hi Ludo, I have an existing app to take over:',
            ...IMG.ophtime,
            alt: 'Screenshot of Ophtime, a scheduling web app',
            disc: 'is-blush',
        },
        sections: [
            {
                type: 'split',
                title: 'An app that works, but for how long?',
                paragraphs: [
                    "An app that's no longer updated doesn't break overnight. It gets slower, more fragile, and every change costs a little more.",
                    'Rewriting everything is rarely the right answer. We start by looking at what\'s there.',
                ],
                listTitle: 'Situations I take on',
                tone: 'blush',
                items: ['The original developer is gone', 'An old version of PHP or Laravel', 'A slow or unstable app', 'Bugs that keep coming back', 'Nobody dares touch the code', 'New features stuck for months'],
            },
            {
                type: 'features',
                title: 'Understand first, then fix.',
                items: [
                    { icon: 'search', title: 'Audit', text: "I read the existing code and write you a plain-language report: what's fine, what's risky, what's costly." },
                    { icon: 'check', title: 'Decision', text: 'Improve what exists or start again on a clean base: we choose together, with the numbers in hand.' },
                    { icon: 'refresh', title: 'Upgrade', text: 'PHP and Laravel moved to recent versions, step by step, without interrupting your business.' },
                    { icon: 'shield', title: 'Maintenance', text: 'Fixes, security updates and new features, with regular follow-up if you need it.' },
                ],
            },
            {
                type: 'bento',
                title: 'An app you can grow again.',
                items: [
                    { title: 'You know where you stand.', text: "A clear assessment of your app that you can show to anyone, even if you don't work with me afterwards." },
                    { title: 'More secure', text: 'Maintained versions, with up-to-date security patches.' },
                    { title: 'Faster', text: 'Slowdowns found and fixed where they really are.' },
                    { title: 'Your code is yours', text: 'You get the source code and every access.' },
                    { title: 'One contact', text: 'A developer who knows your app and replies within 24 h.' },
                ],
            },
        ],
        faq: [
            ['Does everything need rewriting?', "Rarely. I look at the existing code first, then we decide together whether to improve it or start again on a clean base."],
            ["My app isn't built with Laravel. Can you take it over?", "If it's PHP, with or without a framework, yes. For other technologies, I'll tell you honestly after taking a look."],
            ['Do you offer ongoing maintenance?', "Yes: fixes, security updates and new features. We agree on the pace that suits you."],
            ['Do you handle hosting?', "If you want me to, yes. I recommend hosting that suits your project and set it all up."],
            PRICE,
        ],
    },
    {
        slug: 'ai-app-review',
        fr: 'verification-application-ia',
        crumb: 'AI-built app review',
        serviceName: 'Review of apps built with AI',
        title: 'Get your AI-built app reviewed before launch | Goblin Studio',
        description: "Built your app with AI? I check it before your customers do: access, data, payments, backups. A written report in plain language. Remote, from France. Free first call.",
        hero: {
            title: 'You built your app with AI. <span class="serif-accent">I check it before your customers do.</span>',
            lead: "It looks finished, but a security hole doesn't show on screen. I <strong class=\"text-ink font-medium\">read the code, test who can access what</strong> and tell you in writing what to fix before you launch.",
            wa: 'Hi Ludo, I have an app built with AI to review:',
            img: '/images/verification/report-en.webp', w: 1600, h: 875, url: 'report · example',
            alt: 'Illustrative example of a report: what to fix before launch, what can wait and what is fine',
            disc: 'is-sun',
        },
        sections: [
            {
                type: 'split',
                title: 'Three questions before you launch.',
                paragraphs: [
                    'To test an idea or show a mockup, AI is enough, and you can keep your money. It changes the day real customers arrive, with their names, emails and passwords.',
                    "If you can't answer even one of these questions, have your app reviewed. Not necessarily to redo it all: often, a fix in the right place is enough.",
                ],
                listTitle: 'Can you answer these?',
                tone: 'sun',
                items: ['Without logging in, what can people see?', "Can one customer see another customer's data?", 'If everything disappears tonight, do you have a backup, and do you know how to restore it?'],
            },
            {
                type: 'features',
                title: 'What I check',
                items: [
                    { icon: 'shield', title: 'Access', text: "I log in as a visitor, a customer and an admin, and try to see what I shouldn't." },
                    { icon: 'users', title: 'Data', text: "Where your customers' information lives, who can read it, and whether keys or passwords are left in the code." },
                    { icon: 'bolt', title: 'Edge cases', text: 'Two bookings in the same second, a declined payment, a form filled in with nonsense.' },
                    { icon: 'refresh', title: 'Backups', text: 'What is backed up, how often, and how to put everything back.' },
                ],
            },
            {
                type: 'bento',
                title: 'What you get',
                items: [
                    { title: 'A written report, in plain language.', text: 'Each problem comes with its real-life risk, so you understand it without knowing how to code.' },
                    { title: 'An order of priority', text: 'What blocks the launch, what can wait, and what is already fine.' },
                    { title: 'The fixes to make', text: 'Precise enough to hand to your developer, or to your AI.' },
                    { title: 'A call to go through it', text: 'We read the report together and you ask your questions.' },
                    { title: 'You stay free', text: 'Fix it yourself, with someone else or with me.' },
                ],
            },
            {
                type: 'steps',
                title: 'How it works',
                lead: 'The price is set before we start. I change nothing in your app without your approval.',
                items: [
                    ['We talk', 'You show me your app and tell me who uses it.', 'A fixed price'],
                    ['You open access', 'The code and, if possible, a test copy without real customer data.', 'The list of what I will check'],
                    ['I check', 'I read the sensitive parts and try to break everything.', 'A written report'],
                    ['You decide', 'We go through it together, then you choose who fixes it.', 'A quote, if you want me to do it'],
                ],
            },
        ],
        ctaTitle: 'Show me your app, <span class="serif-accent">no strings attached.</span>',
        faq: [
            ['My app was made with Lovable, Bolt, Cursor or Claude Code. Does that work?', "Yes, as long as we can get to the code. My home ground is PHP, Laravel and JavaScript. If your app uses a technology I don't know well enough, I tell you on the first call, before you pay anything."],
            ['Will everything need to be redone?', "Rarely. I start from what exists. If one part really has to be rebuilt, I explain which one and why."],
            ['Will my app be 100% secure afterwards?', "No, and nobody can promise you that. I look for the most common and most serious problems. This is not a certified penetration test: if your business needs one, I'll tell you."],
            ["Can't I ask AI to check it?", "You can, and it's a good idea. I use it too. But someone has to sort out the false alarms, understand the real ones and make sure the fix holds."],
            ['Does my data stay confidential?', "Yes. The best way is to work on a copy without real data. I can sign a non-disclosure agreement, and you remove my access at the end."],
            REMOTE,
            ['How much does it cost?', "It's a fixed price, given after the free first call and before we start. It depends on the size of your app."],
        ],
    },
    {
        slug: 'web-developer-normandy',
        fr: 'developpeur-web-normandie',
        crumb: 'Web developer in Normandy',
        serviceName: 'Custom web development in Normandy, France',
        title: 'Freelance web developer in Normandy, France (Caen, Rouen, Le Havre) | Goblin Studio',
        description: "Freelance web developer based in Normandy, France: custom web apps, business software and APIs in PHP / Laravel, for local companies and remote teams across Europe.",
        hero: {
            badge: 'Based in Normandy',
            title: 'Web developer in Normandy, <span class="serif-accent">working with teams everywhere.</span>',
            lead: "I'm an <strong class=\"text-ink font-medium\">independent web developer based in Normandy, France</strong>. Web apps, business software, APIs: I build what your company needs, and I'm the one who picks up the phone.",
            wa: "Hi Ludo, I'm in Normandy and I have a project:",
            ...IMG.youhome,
            alt: 'Screenshot of YouHome, a real estate agency website',
        },
        sections: [
            {
                type: 'split',
                title: 'Caen, Rouen, Le Havre, or anywhere else.',
                paragraphs: [
                    "Whether your company is in Caen, Rouen, Le Havre, Cherbourg, Évreux, Alençon or Lisieux, or further afield, we work the same way: a free first call, a detailed quote, then regular video calls.",
                    'In English or French, and one contact from start to finish. No sales rep, no project manager passing messages along.',
                ],
                listTitle: 'What I build for companies',
                items: ['<a href="/en/custom-business-software/" class="underline underline-offset-2">Custom business software</a>', '<a href="/en/laravel-developer/" class="underline underline-offset-2">Laravel development</a>', '<a href="/en/api-development/" class="underline underline-offset-2">APIs & integrations</a>', '<a href="/en/web-app-redesign-maintenance/" class="underline underline-offset-2">Redesign & maintenance</a>', 'Business websites and e-commerce', 'Task automation'],
                after: 'I also work remotely with teams in the rest of France, Belgium and beyond.',
            },
            {
                type: 'bento',
                title: 'An independent developer who picks up the phone.',
                items: [
                    { title: 'One person, from the first call to launch.', text: 'You talk directly to the person writing the code.' },
                    { title: 'Tools built for your business', text: 'Your trade, your words, your processes. Not a template bent out of shape to fit.' },
                    { title: 'You follow every step', text: 'A staging site to check progress whenever you like, and nothing goes live without your go-ahead.' },
                    { title: 'Your code is yours', text: 'You get the source code and every access.' },
                    { title: 'Reply within 24 h', text: 'The first call is free, with no commitment.' },
                ],
            },
            {
                type: 'cases',
                title: 'A few projects live online.',
                items: [CASE.youhome, CASE.ophtime],
            },
            { type: 'steps' },
        ],
        faq: [
            ['Do you only work in Normandy?', "No. I'm based in Normandy, France, and work remotely with teams in France, Belgium and beyond, with regular video calls."],
            ['How do we communicate during the project?', "Directly with me, by email, phone, WhatsApp or video call. You get access to a staging site to check progress at any time."],
            ['Do you build business websites too?', "Yes: fast, easy to read on a phone and built to be found on Google. And if your site needs a customer portal or online booking, we can go further."],
            PRICE,
            CODE,
        ],
    },
];
