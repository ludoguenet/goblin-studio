// Goblin Studio: shared page script (home + service pages, French and English)
var LANG = document.documentElement.lang === 'en' ? 'en' : 'fr';
var T = {
    fr: {
        menuOpen: 'Ouvrir le menu',
        menuClose: 'Fermer le menu',
        waDefault: "Bonjour Ludo, j'ai un projet et j'aimerais en parler.",
        sending: 'Envoi en cours…',
        sent: 'Message envoyé. Je te réponds sous 24 heures',
        failed: "L'envoi a échoué. Réessaie ou écris-moi directement par email.",
        send: 'Envoyer le message'
    },
    en: {
        menuOpen: 'Open the menu',
        menuClose: 'Close the menu',
        waDefault: "Hi Ludo, I have a project I'd like to talk about.",
        sending: 'Sending…',
        sent: "Message sent. I'll get back to you within 24 hours",
        failed: 'Sending failed. Try again or email me directly.',
        send: 'Send message'
    }
}[LANG];

var footerYear = document.getElementById('footer-year');
if (footerYear) footerYear.textContent = new Date().getFullYear();

// Mobile navigation
var menuButton = document.getElementById('menu-button');
var mobileMenu = document.getElementById('mobile-menu');

function setMenu(open) {
    mobileMenu.classList.toggle('open', open);
    menuButton.setAttribute('aria-expanded', open ? 'true' : 'false');
    menuButton.setAttribute('aria-label', open ? T.menuClose : T.menuOpen);
    menuButton.classList.toggle('is-open', open);
}

if (menuButton && mobileMenu) {
    menuButton.addEventListener('click', function() {
        setMenu(!mobileMenu.classList.contains('open'));
    });
    mobileMenu.querySelectorAll('a').forEach(function(link) {
        link.addEventListener('click', function() { setMenu(false); });
    });
    document.addEventListener('keydown', function(event) {
        if (event.key === 'Escape' && mobileMenu.classList.contains('open')) {
            setMenu(false);
            menuButton.focus();
        }
    });
}

// Reveal on scroll
var prefersReducedMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

// Navbar: sliding highlight, current section, compact state on scroll
(function() {
    var header = document.querySelector('[data-header]');
    var nav = document.querySelector('[data-nav]');
    if (!header || !nav) return;
    var indicator = nav.querySelector('.nav-indicator');
    var links = Array.prototype.slice.call(nav.querySelectorAll('.nav-link'));
    var current = null;

    function moveTo(link) {
        if (!link) { indicator.classList.remove('is-on'); return; }
        indicator.style.width = link.offsetWidth + 'px';
        indicator.style.transform = 'translateX(' + link.offsetLeft + 'px)';
        indicator.classList.add('is-on');
    }
    links.forEach(function(link) {
        link.addEventListener('mouseenter', function() { moveTo(link); });
        link.addEventListener('focus', function() { moveTo(link); });
    });
    nav.addEventListener('mouseleave', function() { moveTo(current); });

    if ('IntersectionObserver' in window) {
        var spy = new IntersectionObserver(function(entries) {
            entries.forEach(function(entry) {
                if (!entry.isIntersecting) return;
                current = links.filter(function(l) { return l.getAttribute('href') === '#' + entry.target.id; })[0] || null;
                links.forEach(function(l) { l.classList.toggle('is-current', l === current); });
                if (!nav.matches(':hover')) moveTo(current);
            });
        }, { rootMargin: '-45% 0px -50% 0px' });
        ['projets', 'services', 'about', 'youtube', 'methode', 'faq', 'contact'].forEach(function(id) {
            var el = document.getElementById(id);
            if (el) spy.observe(el);
        });
    }

    var ticking = false;
    window.addEventListener('scroll', function() {
        if (ticking) return;
        ticking = true;
        requestAnimationFrame(function() {
            ticking = false;
            header.classList.toggle('is-scrolled', window.scrollY > 24);
            if (window.scrollY < 200 && current) {
                current = null;
                links.forEach(function(l) { l.classList.remove('is-current'); });
                if (!nav.matches(':hover')) moveTo(null);
            }
        });
    }, { passive: true });
})();

// WhatsApp chat widget: compose here, continue on wa.me
(function() {
    var root = document.querySelector('[data-wa]');
    if (!root) return;
    var NUMBER = '33642498653';
    var panel = root.querySelector('.wa-panel');
    var toggle = root.querySelector('[data-wa-toggle]');
    var teaser = root.querySelector('[data-wa-teaser]');
    var field = root.querySelector('#wa-message');
    var typed = false;
    // First open on this page: show "typing…" dots, then the greeting and chips
    function typeGreeting() {
        if (typed) return;
        typed = true;
        if (prefersReducedMotion) return;
        var body = root.querySelector('.wa-body');
        var dots = document.createElement('p');
        dots.className = 'wa-typing';
        dots.setAttribute('aria-hidden', 'true');
        dots.innerHTML = '<i></i><i></i><i></i>';
        body.insertBefore(dots, body.firstChild);
        root.classList.add('is-typing');
        setTimeout(function() {
            dots.remove();
            root.classList.remove('is-typing');
            root.classList.add('is-typed');
        }, 900);
    }
    function open(topic) {
        if (topic && !field.value.trim()) field.value = topic + ' ';
        typeGreeting();
        panel.hidden = false;
        void panel.offsetHeight; // reflow so the pop-in transition runs
        root.classList.add('is-open');
        toggle.setAttribute('aria-expanded', 'true');
        teaser.hidden = true;
        try { sessionStorage.setItem('wa-teased', '1'); } catch (e) {}
        setTimeout(function() { field.focus(); field.setSelectionRange(field.value.length, field.value.length); }, 60);
    }
    function close(focusBack) {
        root.classList.remove('is-open');
        toggle.setAttribute('aria-expanded', 'false');
        setTimeout(function() { if (!root.classList.contains('is-open')) panel.hidden = true; }, 200);
        if (focusBack) toggle.focus();
    }
    toggle.addEventListener('click', function() {
        root.classList.contains('is-open') ? close(false) : open();
    });
    root.querySelectorAll('[data-wa-close]').forEach(function(el) {
        el.addEventListener('click', function() { close(el.tagName === 'BUTTON'); });
    });
    root.querySelectorAll('[data-wa-chip]').forEach(function(chip) {
        chip.addEventListener('click', function() {
            field.value = chip.getAttribute('data-wa-chip') + ' ';
            field.focus();
        });
    });
    root.querySelector('[data-wa-form]').addEventListener('submit', function(e) {
        e.preventDefault();
        var text = field.value.trim() || T.waDefault;
        window.open('https://wa.me/' + NUMBER + '?text=' + encodeURIComponent(text), '_blank', 'noopener');
    });
    document.querySelectorAll('[data-wa-open]').forEach(function(btn) {
        btn.addEventListener('click', function(e) {
            e.preventDefault();
            open(btn.getAttribute('data-wa-topic'));
        });
    });
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape' && root.classList.contains('is-open')) close(true);
    });
    document.addEventListener('click', function(e) {
        if (root.classList.contains('is-open') && !root.contains(e.target) && !e.target.closest('[data-wa-open]')) close(false);
    });
    var teased = false;
    try { teased = sessionStorage.getItem('wa-teased') === '1'; } catch (e) {}
    if (!teased) {
        setTimeout(function() {
            if (root.classList.contains('is-open')) return;
            teaser.hidden = false;
            try { sessionStorage.setItem('wa-teased', '1'); } catch (e) {}
        }, 4000);
        teaser.addEventListener('click', function() { open(); });
    }
})();

// Shapes row: drag with the mouse when it overflows (touch scrolls natively)
document.querySelectorAll('[data-shapes]').forEach(function(row) {
    var startX = 0, startLeft = 0, dragging = false, moved = false;
    row.addEventListener('pointerdown', function(e) {
        if (e.pointerType !== 'mouse' || e.button !== 0) return;
        dragging = true; moved = false; startX = e.clientX; startLeft = row.scrollLeft;
        row.classList.add('is-dragging');
    });
    window.addEventListener('pointermove', function(e) {
        if (!dragging) return;
        var dx = e.clientX - startX;
        if (Math.abs(dx) > 4) moved = true;
        row.scrollLeft = startLeft - dx;
    });
    window.addEventListener('pointerup', function() {
        if (!dragging) return;
        dragging = false; row.classList.remove('is-dragging');
    });
    row.addEventListener('click', function(e) {
        if (moved) { e.preventDefault(); e.stopPropagation(); moved = false; }
    }, true);
});

// Projects carousel: native scroll-snap, header arrows, counter, mouse drag, drag cursor
document.querySelectorAll('[data-carousel]').forEach(function(root) {
    var section = root.closest('section');
    var track = root.querySelector('.car-track');
    var slides = track.querySelectorAll('.car-slide');
    var current = section.querySelector('[data-car-current]');
    var prev = section.querySelector('[data-car-prev]');
    var next = section.querySelector('[data-car-next]');
    var cursor = root.querySelector('.car-cursor');

    function step() {
        return slides.length > 1 ? slides[1].offsetLeft - slides[0].offsetLeft : track.clientWidth;
    }
    function index() {
        return Math.max(0, Math.min(slides.length - 1, Math.round(track.scrollLeft / step())));
    }
    function update() {
        var i = index();
        var max = track.scrollWidth - track.clientWidth;
        var atEnd = track.scrollLeft >= max - 4;
        if (atEnd) i = slides.length - 1;
        current.textContent = String(i + 1).padStart(2, '0');
        prev.disabled = track.scrollLeft <= 4;
        next.disabled = atEnd;
    }
    function go(dir) {
        track.scrollBy({ left: dir * step(), behavior: prefersReducedMotion ? 'auto' : 'smooth' });
    }
    prev.addEventListener('click', function() { go(-1); });
    next.addEventListener('click', function() { go(1); });
    track.addEventListener('scroll', function() { requestAnimationFrame(update); }, { passive: true });
    window.addEventListener('resize', update);

    // Drag cursor (mouse only)
    var fine = window.matchMedia('(pointer: fine)').matches;
    if (fine) {
        root.classList.add('has-cursor');
        track.addEventListener('pointerenter', function() { cursor.classList.add('is-on'); });
        track.addEventListener('pointerleave', function() { cursor.classList.remove('is-on'); });
        track.addEventListener('pointermove', function(e) {
            cursor.classList.toggle('is-link', !!e.target.closest('a'));
            var r = root.getBoundingClientRect();
            cursor.style.transform = 'translate(' + (e.clientX - r.left) + 'px,' + (e.clientY - r.top) + 'px)';
        });
    }

    // Drag with the mouse (touch already scrolls natively)
    var startX = 0, startLeft = 0, dragging = false, moved = false;
    track.addEventListener('pointerdown', function(e) {
        if (e.pointerType !== 'mouse' || e.button !== 0) return;
        dragging = true; moved = false;
        startX = e.clientX; startLeft = track.scrollLeft;
        track.classList.add('is-dragging');
        cursor.classList.add('is-pressed');
    });
    window.addEventListener('pointermove', function(e) {
        if (!dragging) return;
        var dx = e.clientX - startX;
        if (Math.abs(dx) > 4) moved = true;
        track.scrollLeft = startLeft - dx;
    });
    window.addEventListener('pointerup', function() {
        if (!dragging) return;
        dragging = false;
        track.classList.remove('is-dragging');
        cursor.classList.remove('is-pressed');
        var i = index();
        track.scrollTo({ left: slides[i].offsetLeft - slides[0].offsetLeft, behavior: 'smooth' });
    });
    track.addEventListener('click', function(e) {
        if (moved) { e.preventDefault(); e.stopPropagation(); moved = false; }
    }, true);
    track.addEventListener('dragstart', function(e) { e.preventDefault(); });

    // « Livré » stamp: lands once on each project as it comes into view
    if ('IntersectionObserver' in window && !prefersReducedMotion) {
        var stamp = new IntersectionObserver(function(entries) {
            entries.forEach(function(entry) {
                if (!entry.isIntersecting) return;
                var slide = entry.target;
                setTimeout(function() { slide.classList.add('is-in'); }, 250);
                stamp.unobserve(slide);
            });
        }, { threshold: 0.6 });
        slides.forEach(function(slide) { stamp.observe(slide); });
    } else {
        slides.forEach(function(slide) { slide.classList.add('is-in'); });
    }

    update();
});

// Before / after comparator: a range input drives the cut; it opens once when first seen
document.querySelectorAll('[data-compare]').forEach(function(root) {
    var range = root.querySelector('.cmp-range');
    var tabs = root.parentElement.querySelectorAll('[data-cmp-tab]');
    tabs.forEach(function(tab) {
        tab.addEventListener('click', function() {
            var set = tab.getAttribute('data-cmp-tab');
            tabs.forEach(function(t) { t.setAttribute('aria-selected', t === tab ? 'true' : 'false'); });
            root.querySelectorAll('[data-cmp-set]').forEach(function(view) {
                view.hidden = view.getAttribute('data-cmp-set') !== set;
            });
            // Replay the sweep so the new example shows its "after" side
            range.value = 50;
            root.classList.remove('is-touched');
            root.style.removeProperty('--cut');
            if (prefersReducedMotion) return;
            root.classList.add('is-waiting');
            requestAnimationFrame(function() { requestAnimationFrame(function() { root.classList.remove('is-waiting'); }); });
        });
    });
    range.addEventListener('input', function() {
        root.classList.remove('is-waiting');
        root.classList.add('is-touched');
        root.style.setProperty('--cut', range.value + '%');
    });
    if (prefersReducedMotion || !('IntersectionObserver' in window)) return;
    root.classList.add('is-waiting');
    var seen = new IntersectionObserver(function(entries) {
        if (!entries[0].isIntersecting) return;
        root.classList.remove('is-waiting');
        seen.disconnect();
    }, { threshold: 0.5 });
    seen.observe(root);
});

// Back to top: appears after the hero, ring shows reading progress
(function() {
    var btn = document.querySelector('[data-to-top]');
    if (!btn) return;
    var bar = btn.querySelector('.to-top-bar');
    var hero = document.querySelector('.hero');
    var ticking = false;
    function update() {
        ticking = false;
        var max = document.documentElement.scrollHeight - window.innerHeight;
        var p = max > 0 ? window.scrollY / max : 0;
        bar.style.strokeDashoffset = (100 - p * 100).toFixed(2);
        btn.classList.toggle('is-on', window.scrollY > (hero ? hero.offsetHeight * 0.8 : 600));
    }
    window.addEventListener('scroll', function() {
        if (!ticking) { ticking = true; requestAnimationFrame(update); }
    }, { passive: true });
    window.addEventListener('resize', update);
    btn.addEventListener('click', function(e) {
        e.preventDefault();
        window.scrollTo({ top: 0, behavior: prefersReducedMotion ? 'auto' : 'smooth' });
        btn.blur();
    });
    update();
})();

if (!prefersReducedMotion && 'IntersectionObserver' in window) {
    var fadeObserver = new IntersectionObserver(function(entries) {
        entries.forEach(function(entry) {
            if (entry.isIntersecting) {
                entry.target.classList.add('is-visible');
                fadeObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

    document.querySelectorAll('.fade-up').forEach(function(el) {
        fadeObserver.observe(el);
    });
} else {
    document.querySelectorAll('.fade-up').forEach(function(el) {
        el.classList.add('is-visible');
    });
}

// Glow buttons: the light follows the pointer
document.querySelectorAll('.btn-glow').forEach(function(btn) {
    function track(e) {
        var r = btn.getBoundingClientRect();
        btn.style.setProperty('--mx', (e.clientX - r.left) + 'px');
        btn.style.setProperty('--my', (e.clientY - r.top) + 'px');
    }
    btn.addEventListener('pointerenter', track);
    btn.addEventListener('pointermove', track);
});

function setBtnLabel(btn, text) {
    var label = btn.querySelector('.btn-label');
    label.setAttribute('data-label', text);
    label.firstElementChild.textContent = text;
}

// Contact form
var contactForm = document.getElementById('contact-form');
if (contactForm) contactForm.addEventListener('submit', function(e) {
    e.preventDefault();
    var form = this;
    var btn = document.getElementById('form-submit-btn');
    var status = document.getElementById('form-status');

    btn.disabled = true;
    btn.classList.remove('is-sent');
    btn.classList.add('is-sending');
    btn.setAttribute('aria-label', T.sending);
    setBtnLabel(btn, T.sending);
    status.className = 'mt-4 text-sm font-medium hidden';

    fetch(form.action, {
        method: 'POST',
        body: new FormData(form),
        headers: { 'Accept': 'application/json' }
    }).then(function(response) {
        if (response.ok) {
            status.textContent = T.sent;
            status.className = 'mt-4 text-sm font-medium text-ink';
            form.reset();
            btn.classList.add('is-sent');
            setTimeout(function() { btn.classList.remove('is-sent'); }, 2600);
        } else {
            throw new Error('Form submission failed');
        }
    }).catch(function() {
        status.textContent = T.failed;
        status.className = 'mt-4 text-sm font-medium text-red-700';
    }).finally(function() {
        btn.disabled = false;
        btn.classList.remove('is-sending');
        btn.removeAttribute('aria-label');
        setBtnLabel(btn, T.send);
    });
});

// Hero mascot: leans a little toward the cursor, hops when clicked
(function() {
    var mascot = document.querySelector('.hero-mascot');
    if (!mascot || prefersReducedMotion || !window.matchMedia('(pointer: fine)').matches) return;
    var hero = mascot.closest('.hero') || document.body;
    var frame = 0;
    hero.addEventListener('pointermove', function(e) {
        if (frame) return;
        frame = requestAnimationFrame(function() {
            frame = 0;
            var r = mascot.getBoundingClientRect();
            var dx = (e.clientX - (r.left + r.width / 2)) / window.innerWidth;
            dx = Math.max(-1, Math.min(1, dx * 2));
            mascot.style.setProperty('--mx', (dx * 10).toFixed(1) + 'px');
            mascot.style.setProperty('--mr', (dx * 3).toFixed(2) + 'deg');
        });
    });
    hero.addEventListener('pointerleave', function() {
        mascot.style.setProperty('--mx', '0px');
        mascot.style.setProperty('--mr', '0deg');
    });
    mascot.addEventListener('click', function() {
        mascot.classList.remove('is-hop');
        void mascot.offsetWidth;
        mascot.classList.add('is-hop');
    });
})();

// Highlight behind wrapped serif phrases: fit it to the last line only
(function() {
    var accents = document.querySelectorAll('.section-title .serif-accent');
    if (!accents.length || !document.createRange) return;
    function fit() {
        accents.forEach(function(el) {
            var range = document.createRange();
            range.selectNodeContents(el);
            var rects = Array.prototype.filter.call(range.getClientRects(), function(r) { return r.width > 0; });
            if (!rects.length) return;
            var box = el.getBoundingClientRect();
            var lastTop = rects[rects.length - 1].top;
            var left = Infinity, right = -Infinity;
            rects.forEach(function(r) {
                if (Math.abs(r.top - lastTop) > 4) return;
                left = Math.min(left, r.left);
                right = Math.max(right, r.right);
            });
            var wrapped = rects.some(function(r) { return Math.abs(r.top - lastTop) > 4; });
            el.classList.toggle('ul-fit', wrapped);
            if (!wrapped) return;
            el.style.setProperty('--ul-l', (left - box.left) + 'px');
            el.style.setProperty('--ul-w', (right - left) + 'px');
        });
    }
    var timer;
    window.addEventListener('resize', function() { clearTimeout(timer); timer = setTimeout(fit, 150); });
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(fit); else fit();
})();
