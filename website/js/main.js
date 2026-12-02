/* ==========================================================================
   ‘AQIIL — AWX VISUAL PORTFOLIO · main.js
   Unslopped: 1.5px stroke icons, sentence-case labels, GPU transforms, no looping motion
   ========================================================================== */
(() => {
    'use strict';

    /* ---------- 1. CONFIG ---------- */
    const OWNER = {
        name: 'Aqiil',
        email: 'awxfilm@gmail.com',
        phone: '+60 11-1405 1298',
        wa: 'https://wa.me/601114051298?text=Hi%20Aqiil%2C%20I%20saw%20your%20portfolio.',
        tiktok: 'https://www.tiktok.com/@awx_visual',
        instagram: 'https://www.instagram.com/awawo_48',
        youtube: 'https://www.youtube.com/@shizfaz1708',
        github: 'https://github.com/awawo48'
    };

    const PAGES = [
        { id: 'home', href: 'index.html', label: 'Opening', nav: 'Home', desc: 'Overview and showreel' },
        { id: 'about', href: 'about.html', label: 'Profile', nav: 'About', desc: 'Personal details, kit and printable CV' },
        { id: 'education', href: 'education.html', label: 'Academics', nav: 'Education', desc: 'UTeM, PSMZA and track record' },
        { id: 'works', href: 'works.html', label: 'Works', nav: 'Works', desc: 'Films, documentaries and brand reels' },
        { id: 'case', href: 'case-study.html', label: 'Case study', nav: 'Case Study', desc: 'Behind the edit of Delivery' },
        { id: 'photo', href: 'photography.html', label: 'Photography', nav: 'Photo', desc: 'Convocation, HIMSAK and MHS UTeM stills' },
        { id: 'qualities', href: 'qualities.html', label: 'Qualities', nav: 'Qualities', desc: 'Working style and soft skills' },
        { id: 'contact', href: 'contact.html', label: 'Contact', nav: 'Contact', desc: 'Start a project or internship brief' }
    ];

    /* Pass 3: Single line icon set, 1.5 stroke */
    const I = {
        search: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg>',
        sun: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg>',
        moon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"/></svg>',
        sound: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M11 5 6 9H2v6h4l5 4V5z"/><path d="M15.5 8.5a5 5 0 0 1 0 7M19 5a10 10 0 0 1 0 14"/></svg>',
        mute: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M11 5 6 9H2v6h4l5 4V5z"/><path d="m22 9-6 6M16 9l6 6"/></svg>',
        help: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="6" width="20" height="12" rx="2"/><path d="M6 10h.01M10 10h.01M14 10h.01M18 10h.01M7 14h10"/></svg>',
        comment: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/><path d="M8 9h8M8 13h5"/></svg>',
        arrow: '<svg class="arrow" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14M13 6l6 6-6 6"/></svg>',
        prev: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M19 20 9 12l10-8v16zM5 19V5"/></svg>',
        next: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="m5 4 10 8-10 8V4zM19 5v14"/></svg>',
        page: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="4" width="20" height="16" rx="2"/><path d="M2 9h20M7 4v5M12 4v5M17 4v5"/></svg>',
        mail: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="4" width="20" height="16" rx="2"/><path d="m22 7-10 7L2 7"/></svg>',
        wa: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M21 11.5a8.4 8.4 0 0 1-12.4 7.4L3 21l1.9-5.6A8.5 8.5 0 1 1 21 11.5z"/></svg>',
        print: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M6 9V2h12v7M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"/><rect x="6" y="14" width="12" height="8"/></svg>',
        up: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="m18 15-6-6-6 6"/></svg>',
        check: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M20 6 9 17l-5-5"/></svg>',
        close: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M18 6 6 18M6 6l12 12"/></svg>',
        play: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M7 4v16l13-8z"/></svg>',
        tiktok: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M19.6 6.7a4.8 4.8 0 0 1-3.8-4.3V2h-3.4v13.7a2.9 2.9 0 1 1-2-2.8V9.4a6.3 6.3 0 1 0 5.4 6.2V9.2a8.2 8.2 0 0 0 4.8 1.5V7.2a4.8 4.8 0 0 1-1-.5z"/></svg>',
        ig: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="2" width="20" height="20" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="1" fill="currentColor"/></svg>',
        yt: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M23.5 6.2a3 3 0 0 0-2.1-2.1C19.5 3.5 12 3.5 12 3.5s-7.5 0-9.4.6A3 3 0 0 0 .5 6.2 31 31 0 0 0 0 12a31 31 0 0 0 .5 5.8 3 3 0 0 0 2.1 2.1c1.9.6 9.4.6 9.4.6s7.5 0 9.4-.6a3 3 0 0 0 2.1-2.1A31 31 0 0 0 24 12a31 31 0 0 0-.5-5.8zM9.5 15.6V8.4l6.3 3.6-6.3 3.6z"/></svg>',
        gh: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.9a3.4 3.4 0 0 0-.9-2.6c3.1-.3 6.4-1.5 6.4-7a5.4 5.4 0 0 0-1.5-3.8 5 5 0 0 0-.1-3.8s-1.2-.4-3.9 1.5a13.4 13.4 0 0 0-7 0C6.3 1.5 5.1 1.9 5.1 1.9a5 5 0 0 0-.1 3.8A5.4 5.4 0 0 0 3.5 9.5c0 5.4 3.3 6.6 6.4 7a3.4 3.4 0 0 0-.9 2.6V22"/></svg>',
        menu: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M4 7h16M4 12h16M4 17h16"/></svg>',
        copy: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><rect x="9" y="9" width="13" height="13" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/></svg>'
    };
    window.ICONS = I;

    const $ = (s, r = document) => r.querySelector(s);
    const $$ = (s, r = document) => [...r.querySelectorAll(s)];
    const body = document.body;
    const pageId = body.dataset.page || 'home';
    const pageIdx = Math.max(0, PAGES.findIndex(p => p.id === pageId));
    const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;
    const store = {
        get: (k, d) => { try { const v = localStorage.getItem('aq_' + k); return v === null ? d : JSON.parse(v); } catch { return d; } },
        set: (k, v) => { try { localStorage.setItem('aq_' + k, JSON.stringify(v)); } catch { } }
    };

    /* ---------- 2. PREFERENCES ---------- */
    const prefs = {
        theme: store.get('theme', 'dark'),
        sound: store.get('sound', false)
    };
    document.documentElement.dataset.theme = prefs.theme;

    /* ---------- SOUND ---------- */
    let actx;
    function blip(freq = 1400, dur = 0.035, type = 'sine', vol = 0.04) {
        if (!prefs.sound) return;
        try {
            actx = actx || new (window.AudioContext || window.webkitAudioContext)();
            const o = actx.createOscillator(), g = actx.createGain();
            o.type = type; o.frequency.value = freq;
            g.gain.setValueAtTime(vol, actx.currentTime);
            g.gain.exponentialRampToValueAtTime(0.0001, actx.currentTime + dur);
            o.connect(g).connect(actx.destination);
            o.start(); o.stop(actx.currentTime + dur);
        } catch { }
    }
    window.blip = blip;

    /* ---------- TOAST ---------- */
    let toastT;
    function toast(msg) {
        const t = $('#toast');
        t.innerHTML = I.check + '<span>' + msg + '</span>';
        t.classList.add('show');
        clearTimeout(toastT);
        toastT = setTimeout(() => t.classList.remove('show'), 2200);
    }
    window.toast = toast;

    async function copyText(text, label = 'Copied to clipboard') {
        try { await navigator.clipboard.writeText(text); }
        catch {
            const ta = document.createElement('textarea'); ta.value = text; body.appendChild(ta); ta.select();
            document.execCommand('copy'); ta.remove();
        }
        blip(1800, 0.05); toast(label);
    }
    window.copyText = copyText;

    /* ---------- 3. APP CHROME ---------- */
    function buildChrome() {
        const sceneNo = String(pageIdx + 1).padStart(2, '0');

        body.insertAdjacentHTML('afterbegin', `
<a class="skip-link" href="#main">Skip to content</a>
<header class="topbar" role="banner">
  <a class="topbar__brand" href="index.html" aria-label="AWX Visual home">
    <img class="topbar__logo" src="assets/img/logo-full.png" alt="AWX">
    <span class="topbar__file">Visual</span>
  </a>
  <nav class="topbar__nav" aria-label="Primary">
    ${PAGES.map(p => `<a class="topbar__link" href="${p.href}" ${p.id === pageId ? 'aria-current="page"' : ''}>${p.nav}</a>`).join('')}
  </nav>
  <div class="topbar__tools">
    <span class="rec" aria-hidden="true"><span class="rec__dot"></span><span id="clock">00:00:00</span></span>
    <button class="search-btn" id="openPalette" aria-label="Open command palette (Ctrl+K)">${I.search}<span class="search-btn__label">Search</span><span class="kbd">Ctrl K</span></button>
    <button class="icon-btn" id="themeBtn" data-tip="Theme (T)" aria-label="Toggle light or dark theme"></button>
    <button class="icon-btn" id="soundBtn" data-tip="UI sound (M)" aria-label="Toggle interface sound" aria-pressed="false"></button>
    <button class="icon-btn" id="commentBtn" data-tip="Director's notes (C)" aria-label="Toggle director's notes" aria-pressed="false">${I.comment}</button>
    <button class="icon-btn" id="helpBtn" data-tip="Shortcuts (?)" aria-label="Keyboard shortcuts">${I.help}</button>
    <button class="icon-btn menu-btn" id="menuBtn" aria-label="Open navigation menu" aria-expanded="false" aria-controls="mobileNav">${I.menu}</button>
  </div>
</header>
<div class="mobile-nav" id="mobileNav" hidden aria-label="Mobile navigation">
  <div class="mobile-nav__inner">
    ${PAGES.map((p, i) => `<a class="mobile-nav__link" href="${p.href}" ${p.id === pageId ? 'aria-current="page"' : ''}><span class="mono small muted">${String(i + 1).padStart(2, '0')}</span><span>${p.nav}</span><small class="muted">${p.desc}</small></a>`).join('')}
  </div>
</div>
<div class="scroll-progress" id="scrollProgress" aria-hidden="true"></div>
<div class="commentary-banner" role="status"><span class="rec__dot"></span>Director's notes active · hover a numbered pin · press C to exit</div>`);

        const prev = PAGES[pageIdx - 1], next = PAGES[pageIdx + 1];
        const main = $('#main');
        if (main && !body.hasAttribute('data-no-cut')) {
            main.insertAdjacentHTML('beforeend', `
<div class="container"><nav class="cut-to" aria-label="Previous and next scene">
  ${prev ? `<a href="${prev.href}"><small>← Previous · Scene ${String(pageIdx).padStart(2, '0')}</small><span>${prev.label}</span></a>` : '<span></span>'}
  ${next ? `<a href="${next.href}"><small>Next · Scene ${String(pageIdx + 2).padStart(2, '0')} →</small><span>${next.label}</span></a>` : `<a href="index.html"><small>Return to start</small><span>Opening</span></a>`}
</nav></div>`);
        }
        body.insertAdjacentHTML('beforeend', `
<footer class="footer" role="contentinfo"><div class="container footer__grid">
  <div style="display:flex;align-items:center;gap:12px"><img class="footer__logo" src="assets/img/logo-full.png" alt="AWX Visual"><span>© ${new Date().getFullYear()} ‘Aqiil · AWX Visual · Kelantan &amp; Melaka, Malaysia</span></div>
  <div class="footer__links">${PAGES.map(p => `<a href="${p.href}">${p.nav}</a>`).join('')}</div>
  <div class="social-row">
    <a class="icon-btn" href="${OWNER.tiktok}" target="_blank" rel="noopener" aria-label="TikTok">${I.tiktok}</a>
    <a class="icon-btn" href="${OWNER.instagram}" target="_blank" rel="noopener" aria-label="Instagram">${I.ig}</a>
    <a class="icon-btn" href="${OWNER.youtube}" target="_blank" rel="noopener" aria-label="YouTube">${I.yt}</a>
    <a class="icon-btn" href="${OWNER.github}" target="_blank" rel="noopener" aria-label="GitHub">${I.gh}</a>
  </div>
</div></footer>

<nav class="timeline" aria-label="Scene timeline">
  <div class="timeline__tc" aria-live="off"><span id="tc">00:00:00:00</span><small>Scene ${sceneNo} of ${String(PAGES.length).padStart(2, '0')}</small></div>
  <div class="timeline__track-wrap" id="trackWrap">
    <div class="timeline__track" id="track">
      <div class="timeline__ruler" id="ruler" aria-hidden="true"></div>
      <div class="timeline__clips">
        ${PAGES.map((p, i) => `<a class="clip" href="${p.href}" ${p.id === pageId ? 'aria-current="page"' : ''} title="${p.label} — ${p.desc} (press ${i + 1})">
            <span class="clip__num">${String(i + 1).padStart(2, '0')}</span><span class="clip__label">${p.label}</span></a>`).join('')}
      </div>
      <div class="playhead" id="playhead" role="slider" tabindex="0" aria-label="Playhead: drag to scrub this page or drop on another scene" aria-valuemin="0" aria-valuemax="100" aria-valuenow="0"></div>
    </div>
  </div>
  <div class="timeline__nav">
    <a class="icon-btn" href="${(prev || PAGES[PAGES.length - 1]).href}" data-tip="Previous (J)" aria-label="Previous scene">${I.prev}</a>
    <a class="icon-btn" href="${(next || PAGES[0]).href}" data-tip="Next (L)" aria-label="Next scene">${I.next}</a>
  </div>
</nav>

<div class="overlay" id="palette" role="dialog" aria-modal="true" aria-label="Command palette">
  <div class="dialog">
    <div class="palette__input-wrap">${I.search}<input class="palette__input" id="paletteInput" placeholder="Jump to scene or action" autocomplete="off" aria-controls="paletteList"></div>
    <div class="palette__list" id="paletteList" role="listbox"></div>
    <div class="palette__foot"><span><span class="kbd">↑</span> <span class="kbd">↓</span> navigate</span><span><span class="kbd">Enter</span> select</span><span><span class="kbd">Esc</span> close</span></div>
  </div>
</div>

<div class="overlay" id="help" role="dialog" aria-modal="true" aria-labelledby="helpTitle">
  <div class="dialog">
    <div class="panel__bar"><span id="helpTitle">Keyboard shortcuts</span><button class="icon-btn" data-close aria-label="Close">${I.close}</button></div>
    <div class="help__body">
      ${[['Jump to scene 1–8', ['1', '…', '8']], ['Previous / next scene', ['J', 'L']], ['Command palette', ['Ctrl', 'K']], ['Toggle theme', ['T']], ['Toggle UI sound', ['M']], ['Director\'s notes', ['C']], ['Back to top', ['Home']], ['Close dialog', ['Esc']], ['Shortcuts', ['?']]]
            .map(([l, k]) => `<div class="help__row"><span>${l}</span><span class="help__keys">${k.map(x => `<span class="kbd">${x}</span>`).join('')}</span></div>`).join('')}
    </div>
  </div>
</div>
<div class="toast" id="toast" role="status" aria-live="polite"></div>
<div class="cut" aria-hidden="true"><i></i><i></i></div>`);

        setThemeIcon(); setSoundIcon();
        $('#themeBtn').addEventListener('click', toggleTheme);
        $('#soundBtn').addEventListener('click', toggleSound);
        $('#helpBtn').addEventListener('click', () => openOverlay('help'));
        $('#openPalette').addEventListener('click', () => openOverlay('palette'));
        $('#commentBtn').addEventListener('click', toggleCommentary);
        const menuBtn = $('#menuBtn'), mobileNav = $('#mobileNav');
        const toggleMenu = (force) => {
            const open = typeof force === 'boolean' ? force : mobileNav.hidden;
            mobileNav.hidden = !open;
            menuBtn.setAttribute('aria-expanded', open);
            menuBtn.innerHTML = open ? I.close : I.menu;
            body.style.overflow = open ? 'hidden' : '';
            blip(open ? 1200 : 900, 0.03);
        };
        menuBtn?.addEventListener('click', () => toggleMenu());
        mobileNav?.addEventListener('click', e => { if (e.target === mobileNav) toggleMenu(false); });
        addEventListener('resize', () => { if (innerWidth > 1120 && !mobileNav.hidden) toggleMenu(false); });
        $$('.overlay').forEach(o => o.addEventListener('click', e => { if (e.target === o || e.target.closest('[data-close]')) closeOverlay(o); }));

        const clock = $('#clock');
        const tick = () => { clock.textContent = new Date().toLocaleTimeString('en-GB'); };
        tick(); setInterval(tick, 1000);
    }

    function setThemeIcon() { const b = $('#themeBtn'); if (b) b.innerHTML = prefs.theme === 'dark' ? I.sun : I.moon; }
    function setSoundIcon() { const b = $('#soundBtn'); if (b) { b.innerHTML = prefs.sound ? I.sound : I.mute; b.setAttribute('aria-pressed', prefs.sound); } }
    function toggleTheme() {
        prefs.theme = prefs.theme === 'dark' ? 'light' : 'dark';
        document.documentElement.dataset.theme = prefs.theme;
        store.set('theme', prefs.theme); setThemeIcon(); blip(900);
        toast(prefs.theme === 'dark' ? 'Dark theme' : 'Light theme');
        window.dispatchEvent(new Event('themechange'));
    }
    function toggleSound() {
        prefs.sound = !prefs.sound; store.set('sound', prefs.sound); setSoundIcon();
        blip(1200, 0.08); toast(prefs.sound ? 'UI sound on' : 'UI sound off');
    }

    /* ---------- Overlays ---------- */
    let lastFocus = null;
    function openOverlay(id) {
        const o = typeof id === 'string' ? $('#' + id) : id;
        $$('.overlay.open').forEach(x => x !== o && closeOverlay(x));
        lastFocus = document.activeElement;
        o.classList.add('open'); body.style.overflow = 'hidden'; blip(1100);
        if (o.id === 'palette') { renderPalette(''); const inp = $('#paletteInput'); inp.value = ''; setTimeout(() => inp.focus(), 20); }
        else setTimeout(() => (o.querySelector('[data-autofocus]') || o.querySelector('button, a, input'))?.focus(), 20);
        o.dispatchEvent(new Event('open'));
    }
    function closeOverlay(o) {
        if (!o || !o.classList.contains('open')) return;
        o.classList.remove('open'); body.style.overflow = '';
        o.dispatchEvent(new Event('close'));
        lastFocus && lastFocus.focus && lastFocus.focus();
    }
    window.openOverlay = openOverlay; window.closeOverlay = closeOverlay;
    document.addEventListener('keydown', e => {
        const o = $('.overlay.open'); if (!o || e.key !== 'Tab') return;
        const f = $$('button, a[href], input, select, textarea, iframe, [tabindex]:not([tabindex="-1"])', o).filter(x => x.offsetParent !== null);
        if (!f.length) return;
        if (e.shiftKey && document.activeElement === f[0]) { e.preventDefault(); f[f.length - 1].focus(); }
        else if (!e.shiftKey && document.activeElement === f[f.length - 1]) { e.preventDefault(); f[0].focus(); }
    });

    /* ---------- 4. TIMELINE NAV (GPU transform) ---------- */
    function initTimeline() {
        const track = $('#track'), ph = $('#playhead'), tc = $('#tc'), wrap = $('#trackWrap');
        const clips = $$('.clip', track);
        const cur = clips[pageIdx];
        let dragging = false;

        const progress = () => {
            const max = document.documentElement.scrollHeight - innerHeight;
            return max > 0 ? Math.min(1, Math.max(0, scrollY / max)) : 0;
        };
        const fmtTC = p => {
            const total = p * 60, s = Math.floor(total), f = Math.floor((total - s) * 24);
            return `00:0${pageIdx}:${String(s).padStart(2, '0')}:${String(f).padStart(2, '0')}`;
        };
        function place() {
            if (dragging) return;
            const p = progress();
            const x = cur.offsetLeft + cur.offsetWidth * p;
            ph.style.transform = `translateX(${x}px)`;
            ph.setAttribute('aria-valuenow', Math.round(p * 100));
            ph.setAttribute('aria-valuetext', `${Math.round(p * 100)}% through ${PAGES[pageIdx].label}`);
            tc.textContent = fmtTC(p);
        }
        requestAnimationFrame(() => { wrap.scrollLeft = cur.offsetLeft - wrap.clientWidth / 2 + cur.offsetWidth / 2; place(); });
        addEventListener('scroll', place, { passive: true });
        addEventListener('resize', place);

        const clipAt = x => clips.findIndex(c => x >= c.offsetLeft && x <= c.offsetLeft + c.offsetWidth);
        const localX = e => e.clientX - track.getBoundingClientRect().left;

        ph.addEventListener('pointerdown', e => {
            dragging = true; ph.setPointerCapture(e.pointerId); e.preventDefault();
        });
        ph.addEventListener('pointermove', e => {
            if (!dragging) return;
            const x = Math.max(0, Math.min(track.offsetWidth, localX(e)));
            ph.style.transform = `translateX(${x}px)`;
            const i = clipAt(x);
            clips.forEach((c, j) => c.style.outline = (j === i && i !== pageIdx) ? '1px solid var(--accent)' : '');
            if (i === pageIdx) {
                const p = (x - cur.offsetLeft) / cur.offsetWidth;
                scrollTo({ top: p * (document.documentElement.scrollHeight - innerHeight), behavior: 'instant' });
                tc.textContent = fmtTC(p);
            } else if (i >= 0) tc.textContent = '→ ' + PAGES[i].label;
        });
        const end = e => {
            if (!dragging) return;
            dragging = false;
            clips.forEach(c => c.style.outline = '');
            const i = clipAt(Math.max(0, Math.min(track.offsetWidth, localX(e))));
            if (i >= 0 && i !== pageIdx) go(PAGES[i].href); else place();
        };
        ph.addEventListener('pointerup', end);
        ph.addEventListener('pointercancel', end);
        ph.addEventListener('keydown', e => {
            const max = document.documentElement.scrollHeight - innerHeight;
            if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') {
                e.preventDefault(); e.stopPropagation();
                scrollBy({ top: (e.key === 'ArrowRight' ? 1 : -1) * max * 0.1, behavior: 'smooth' });
            }
        });
        $('#ruler').addEventListener('click', e => {
            const x = localX(e), i = clipAt(x);
            if (i === pageIdx) scrollTo({ top: ((x - cur.offsetLeft) / cur.offsetWidth) * (document.documentElement.scrollHeight - innerHeight), behavior: 'smooth' });
            else if (i >= 0) go(PAGES[i].href);
        });
    }

    /* ---------- 5. COMMAND PALETTE ---------- */
    const COMMANDS = () => [
        ...PAGES.map((p, i) => ({ group: 'Scenes', label: p.nav, hint: p.desc, icon: I.page, key: String(i + 1), run: () => go(p.href), kw: p.label + ' ' + p.desc })),
        { group: 'Actions', label: 'Toggle light / dark theme', icon: I.sun, key: 'T', run: toggleTheme, kw: 'theme dark light mode grade' },
        { group: 'Actions', label: prefs.sound ? 'Turn UI sound off' : 'Turn UI sound on', icon: I.sound, key: 'M', run: toggleSound, kw: 'sound audio mute' },
        { group: 'Actions', label: 'Toggle Director\'s notes', icon: I.comment, key: 'C', run: toggleCommentary, kw: 'notes ux design commentary' },
        { group: 'Actions', label: 'Copy email address', icon: I.copy, run: () => copyText(OWNER.email, 'Email copied: ' + OWNER.email), kw: 'email mail contact copy' },
        { group: 'Actions', label: 'Chat on WhatsApp', icon: I.wa, run: () => open(OWNER.wa, '_blank'), kw: 'whatsapp phone chat message' },
        { group: 'Actions', label: 'Print / save CV as PDF', icon: I.print, run: () => pageId === 'about' ? print() : go('about.html#print'), kw: 'cv resume pdf print download' },
        { group: 'Actions', label: 'Back to top', icon: I.up, key: 'Home', run: () => scrollTo({ top: 0, behavior: 'smooth' }), kw: 'top scroll up' },
        { group: 'Actions', label: 'Keyboard shortcuts', icon: I.help, key: '?', run: () => openOverlay('help'), kw: 'help keys shortcuts' }
    ];
    let palItems = [], palIdx = 0;
    function renderPalette(q) {
        q = q.trim().toLowerCase();
        palItems = COMMANDS().filter(c => !q || (c.label + ' ' + (c.kw || '')).toLowerCase().includes(q));
        palIdx = 0;
        const list = $('#paletteList');
        if (!palItems.length) { list.innerHTML = `<div class="palette__empty">No matches for “${q.replace(/</g, '&lt;')}”</div>`; return; }
        let g = '', html = '';
        palItems.forEach((c, i) => {
            if (c.group !== g) { g = c.group; html += `<div class="palette__group">${g}</div>`; }
            html += `<button class="palette__item${i === 0 ? ' active' : ''}" role="option" data-i="${i}">${c.icon}<span>${c.label}${c.hint ? ` <span class="muted small">· ${c.hint}</span>` : ''}</span>${c.key ? `<span class="kbd">${c.key}</span>` : ''}</button>`;
        });
        list.innerHTML = html;
    }
    function palMove(d) {
        const btns = $$('.palette__item'); if (!btns.length) return;
        palIdx = (palIdx + d + btns.length) % btns.length;
        btns.forEach((b, i) => b.classList.toggle('active', i === palIdx));
        btns[palIdx].scrollIntoView({ block: 'nearest' }); blip(1600, 0.02);
    }
    function palRun(i = palIdx) { const c = palItems[i]; if (!c) return; closeOverlay($('#palette')); c.run(); }
    function initPalette() {
        const inp = $('#paletteInput');
        inp.addEventListener('input', () => renderPalette(inp.value));
        inp.addEventListener('keydown', e => {
            if (e.key === 'ArrowDown') { e.preventDefault(); palMove(1); }
            else if (e.key === 'ArrowUp') { e.preventDefault(); palMove(-1); }
            else if (e.key === 'Enter') { e.preventDefault(); palRun(); }
        });
        $('#paletteList').addEventListener('click', e => { const b = e.target.closest('.palette__item'); if (b) palRun(+b.dataset.i); });
    }

    /* ---------- Global shortcuts ---------- */
    function initShortcuts() {
        document.addEventListener('keydown', e => {
            const typing = /INPUT|TEXTAREA|SELECT/.test(document.activeElement?.tagName) || document.activeElement?.isContentEditable;
            if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') { e.preventDefault(); openOverlay('palette'); return; }
            if (e.key === 'Escape') { const o = $('.overlay.open'); if (o) { closeOverlay(o); return; } if (body.classList.contains('commentary')) toggleCommentary(); return; }
            if (typing || e.ctrlKey || e.metaKey || e.altKey || $('.overlay.open')) return;
            const k = e.key;
            if (/^[1-8]$/.test(k)) { go(PAGES[+k - 1].href); }
            else if (k === 'j' || k === 'J') go(PAGES[(pageIdx - 1 + PAGES.length) % PAGES.length].href);
            else if (k === 'l' || k === 'L') go(PAGES[(pageIdx + 1) % PAGES.length].href);
            else if (k === 't' || k === 'T') toggleTheme();
            else if (k === 'm' || k === 'M') toggleSound();
            else if (k === 'c' || k === 'C') toggleCommentary();
            else if (k === '?' || k === '/') { e.preventDefault(); openOverlay(k === '/' ? 'palette' : 'help'); }
        });
    }

    /* ---------- 6. PAGE TRANSITIONS ---------- */
    function go(href) {
        blip(700, 0.06, 'triangle');
        if (reduceMotion) { location.href = href; return; }
        try { sessionStorage.setItem('aq_cut', '1'); } catch { }
        $('.cut').classList.add('closing');
        setTimeout(() => { location.href = href; }, 300);
    }
    window.go = go;
    function initTransitions() {
        let came = false; try { came = sessionStorage.getItem('aq_cut') === '1'; sessionStorage.removeItem('aq_cut'); } catch { }
        if (came && !reduceMotion) { const c = $('.cut'); c.classList.add('opening'); setTimeout(() => c.classList.remove('opening'), 500); }
        document.addEventListener('click', e => {
            const a = e.target.closest('a[href]');
            if (!a || a.target === '_blank' || e.ctrlKey || e.metaKey || e.shiftKey || e.button !== 0) return;
            const href = a.getAttribute('href');
            if (!href || href.startsWith('#') || href.startsWith('mailto:') || href.startsWith('tel:') || /^https?:/.test(href)) return;
            if (!/\.html(#.*)?$/.test(href)) return;
            e.preventDefault(); go(href);
        });
        addEventListener('pageshow', e => { if (e.persisted) $('.cut').classList.remove('closing'); });
    }

    /* ---------- 7. DIRECTOR'S NOTES ---------- */
    let pins = [];
    function drawPins() {
        pins.forEach(p => p.remove()); pins = [];
        if (!body.classList.contains('commentary')) return;
        $$('[data-hci]').forEach((el, i) => {
            if (!el.offsetParent && el !== body) return;
            const r = el.getBoundingClientRect();
            const [title, text] = el.dataset.hci.split('|');
            const pin = document.createElement('span');
            pin.className = 'hci-pin'; pin.tabIndex = 0; pin.textContent = i + 1;
            pin.setAttribute('aria-label', `Note ${i + 1}: ${title}. ${text}`);
            pin.innerHTML = `${i + 1}<span class="hci-pin__note"><b>${title}</b>${text || ''}</span>`;
            const fixed = getComputedStyle(el).position === 'fixed' || el.closest('.topbar, .timeline');
            pin.style.position = fixed ? 'fixed' : 'absolute';
            pin.style.top = (r.top + (fixed ? 0 : scrollY) - 8) + 'px';
            pin.style.left = Math.min(innerWidth - 36, Math.max(4, r.left - 8)) + 'px';
            if (r.left > innerWidth - 320) pin.classList.add('flip');
            pin.style.zIndex = fixed ? 1001 : 50;
            body.appendChild(pin); pins.push(pin);
        });
    }
    function toggleCommentary() {
        const on = body.classList.toggle('commentary');
        $('#commentBtn').setAttribute('aria-pressed', on);
        store.set('commentary', on);
        drawPins(); blip(on ? 1500 : 800, 0.06);
        if (on) toast(`${$$('[data-hci]').length} director's notes on this scene`);
    }
    window.addEventListener('resize', () => { clearTimeout(window.__pinT); window.__pinT = setTimeout(drawPins, 150); });

    /* ---------- 8. REVEAL ON SCROLL + PROGRESS BAR ---------- */
    function initReveal() {
        // Add scroll-reveal to common cards/sections/steps automatically if not already marked
        $$('.page-hero .container, .card, .step, .edu, .cut-to a, .faq details').forEach(el => {
            if (!el.closest('.overlay') && !el.classList.contains('reveal')) el.classList.add('reveal');
        });
        // Auto-stagger cards inside grids (0..2 across each 3-col row)
        $$('.bin .work, .gallery .shot, .grid .card, .process .step').forEach((el, i) => {
            if (!el.hasAttribute('data-delay')) el.setAttribute('data-delay', String(i % 3));
        });

        const els = $$('.reveal, .meter, .console');
        if (!('IntersectionObserver' in window) || reduceMotion) { els.forEach(e => e.classList.add('in')); }
        else {
            const io = new IntersectionObserver(es => es.forEach(en => {
                if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); }
            }), { threshold: 0.08, rootMargin: '0px 0px -48px 0px' });
            els.forEach(e => io.observe(e));
        }

        // Top hairline scroll progress bar
        const bar = $('#scrollProgress');
        if (bar && !reduceMotion) {
            const upd = () => {
                const max = document.documentElement.scrollHeight - innerHeight;
                const p = max > 0 ? Math.min(1, Math.max(0, scrollY / max)) : 0;
                bar.style.transform = `scaleX(${p})`;
            };
            addEventListener('scroll', upd, { passive: true });
            addEventListener('resize', upd);
            upd();
        }
    }
    function countUp(el) {
        const to = +el.dataset.count, dur = 500, t0 = performance.now();
        const step = t => { const p = Math.min(1, (t - t0) / dur); el.textContent = Math.round(to * (1 - Math.pow(1 - p, 3))); if (p < 1) requestAnimationFrame(step); };
        reduceMotion ? (el.textContent = to) : requestAnimationFrame(step);
    }

    /* ======================================================================
       9. PAGE MODULES
       ====================================================================== */
    const modules = {};

    /* ---- HOME ---- */
    modules.home = () => {
        const slate = $('#slate');
        let seen = false; try { seen = sessionStorage.getItem('aq_slate'); } catch { }
        if (slate) {
            if (seen || reduceMotion) slate.remove();
            else {
                const hide = () => { slate.classList.add('hide'); setTimeout(() => slate.remove(), 400); try { sessionStorage.setItem('aq_slate', '1'); } catch { } };
                setTimeout(() => blip(220, 0.1, 'square', 0.03), 850);
                const t = setTimeout(hide, 1600);
                $('#slateSkip').addEventListener('click', () => { clearTimeout(t); hide(); });
                document.addEventListener('keydown', function k() { clearTimeout(t); hide(); document.removeEventListener('keydown', k); }, { once: true });
            }
        }
        $$('[data-count]').forEach(countUp);
        $('#monPlay')?.addEventListener('click', () => go('works.html'));
        $('#monGrade')?.addEventListener('click', e => {
            const img = $('#monImg'); const on = img.style.filter === '';
            img.style.filter = on ? 'grayscale(1) contrast(1.18)' : '';
            e.currentTarget.setAttribute('aria-pressed', on); blip(1000);
            toast(on ? 'LUT: Monochrome Noir' : 'LUT: Rec.709 Natural');
        });
    };

    /* ---- ABOUT ---- */
    modules.about = () => {
        const tabs = $$('[role="tab"]');
        const select = t => {
            tabs.forEach(x => { const on = x === t; x.setAttribute('aria-selected', on); x.tabIndex = on ? 0 : -1; $('#' + x.getAttribute('aria-controls')).hidden = !on; });
            blip(1300, 0.03);
            $$('.meter', $('#' + t.getAttribute('aria-controls'))).forEach(m => m.classList.add('in'));
        };
        tabs.forEach((t, i) => {
            t.addEventListener('click', () => select(t));
            t.addEventListener('keydown', e => {
                const d = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0;
                if (d) { e.preventDefault(); const n = tabs[(i + d + tabs.length) % tabs.length]; n.focus(); select(n); }
            });
        });
        $('#printCV')?.addEventListener('click', () => print());
        $('#copyEmail')?.addEventListener('click', () => copyText(OWNER.email, 'Email copied: ' + OWNER.email));
        if (location.hash === '#print') setTimeout(() => print(), 500);
    };

    /* ---- EDUCATION ---- */
    modules.education = () => {
        const items = $$('.edu');
        items.forEach(it => {
            const btn = $('.edu__head', it);
            btn.addEventListener('click', () => {
                const open = it.classList.toggle('open'); btn.setAttribute('aria-expanded', open); blip(open ? 1200 : 900, 0.03);
                setTimeout(drawPins, 250);
            });
        });
        $('#expandAll')?.addEventListener('click', e => {
            const anyClosed = items.some(i => !i.classList.contains('open'));
            items.forEach(i => { i.classList.toggle('open', anyClosed); $('.edu__head', i).setAttribute('aria-expanded', anyClosed); });
            e.currentTarget.textContent = anyClosed ? 'Collapse all' : 'Expand all';
            setTimeout(drawPins, 250);
        });
        const links = $$('.edu-index a'), reel = $('.reel'), bar = $('.reel__progress');
        const spy = () => {
            let active = 0;
            items.forEach((it, i) => { if (it.getBoundingClientRect().top < innerHeight * 0.45) active = i; });
            items.forEach((it, i) => it.classList.toggle('active', i <= active));
            links.forEach((l, i) => l.classList.toggle('active', i === active));
            if (reel && bar) {
                const r = reel.getBoundingClientRect();
                const p = Math.min(1, Math.max(0, (innerHeight * 0.45 - r.top) / r.height));
                bar.style.transform = `scaleY(${p})`;
            }
        };
        addEventListener('scroll', spy, { passive: true }); spy();
    };

    /* ---- WORKS (9 real projects) ---- */
    const WORKS = [
        {
            id: 'delivery', title: 'Delivery', cat: 'film', catLabel: 'Screenlife horror', year: '2024', dur: '03:13', poster: 'delivery_thumb.jpg',
            badge: 'Top 10 · Kuman Pictures', media: { type: 'youtube', id: 'EWJ9qZjwFkE' },
            desc: 'A solo Screenlife horror short built around the badminton prompt for the Kuman Pictures Challenge at MIFFest (Top 10 of 121 entries).',
            role: 'Writer · Director · DOP · Editor', tools: ['DaVinci Resolve', 'Sony A6400'], client: 'Kuman Pictures Challenge (MIFFest)', link: 'https://youtu.be/EWJ9qZjwFkE', case: true
        },
        {
            id: 'putar', title: 'Putar', cat: 'film', catLabel: 'Horror short', year: '2026', dur: '06:30', poster: 'putar_thumb.jpg',
            media: { type: 'youtube', id: 'ClRQkhqDQBc' },
            desc: 'A solo short horror film written, shot, graded and edited by me with slow pacing and a dark low-light grade.',
            role: 'Solo creator (Director · DOP · Editor)', tools: ['Premiere Pro', 'DaVinci Resolve', 'Sony A6400'], client: 'Solo project', link: 'https://www.youtube.com/watch?v=ClRQkhqDQBc'
        },
        {
            id: 'senyuman', title: 'Di Balik Senyuman', cat: 'doc', catLabel: 'Cinematic interview', year: '2025', dur: '02:48', poster: 'pekayatim_thumb.jpg',
            media: { type: 'tiktok', id: '7528496875758980359' }, vertical: true,
            desc: 'A documentary interview about the children at PEKAYATIM orphanage care centre in Kelantan, directed, filmed and edited independently.',
            role: 'Director · Videographer · Editor', tools: ['Premiere Pro', 'DaVinci Resolve', 'Sony A6400'], client: 'UKeKWa Kelantan × PEKAYATIM', link: 'https://www.tiktok.com/@awx_visual/video/7528496875758980359'
        },
        {
            id: 'albanna', title: 'AlBanna Academy — Book Promos', cat: 'promo', catLabel: 'Product promo', year: '2026', dur: '5 clips', poster: 'albanna_thumb.jpg',
            media: { type: 'video', src: 'assets/video/albanna/waqiah_part1.mp4' }, vertical: true,
            playlist: [
                { label: 'Waqiah Part 1', type: 'video', src: 'assets/video/albanna/waqiah_part1.mp4' },
                { label: 'Quran Jadi Lawyer', type: 'video', src: 'assets/video/albanna/quran_jadi_lawyer.mp4' },
                { label: 'CTA A–Z', type: 'video', src: 'assets/video/albanna/cta_a_z.mp4' },
                { label: 'CTA 30', type: 'video', src: 'assets/video/albanna/cta_30.mp4' },
                { label: 'CTA Muhammad', type: 'video', src: 'assets/video/albanna/cta_muhammad.mp4' }
            ],
            desc: 'Product promotion videos edited for AlBanna Academy\'s books. Select any clip below to preview.',
            role: 'Freelance Editor', tools: ['CapCut', 'Premiere Pro'], client: 'AlBanna Academy', link: 'https://www.tiktok.com/@albannaacademy'
        },
        {
            id: 'bedaie', title: 'BeDaie — Book Promos', cat: 'promo', catLabel: 'Product promo', year: '2026', dur: '5 clips', poster: 'bedaie_thumb.jpg',
            media: { type: 'video', src: 'assets/video/bedaie/ustazah_najihah.mp4' }, vertical: true,
            playlist: [
                { label: 'Ustazah Najihah', type: 'video', src: 'assets/video/bedaie/ustazah_najihah.mp4' },
                { label: 'BeDaie Cilik', type: 'video', src: 'assets/video/bedaie/bedaie_cilik.mp4' },
                { label: 'Fenzy', type: 'video', src: 'assets/video/bedaie/fenzy.mp4' },
                { label: 'Kak Ida', type: 'video', src: 'assets/video/bedaie/kak_ida.mp4' },
                { label: 'Indo Campaign', type: 'video', src: 'assets/video/bedaie/indo.mp4' }
            ],
            desc: 'Product promotion videos edited for BeDaie Ilmu Agama\'s Islamic books across multiple hosts and formats.',
            role: 'Freelance Editor', tools: ['CapCut', 'Premiere Pro'], client: 'BeDaie Ilmu Agama', link: 'https://www.tiktok.com/@bedaie.hq'
        },
        {
            id: 'dikir', title: 'Dikir Barat Perdana', cat: 'campus', catLabel: 'Event coverage', year: '2026', dur: '01:05', poster: 'dikir_thumb.jpg',
            media: { type: 'tiktok', id: '7714010693053205767' }, vertical: true,
            desc: 'Event highlight video for Dikir Barat Perdana at UTeM, filmed and edited as media crew for HAAK Club.',
            role: 'Videographer · Photographer · Editor', tools: ['Premiere Pro', 'CapCut', 'Sony Alpha'], client: 'HAAK Club UTeM', link: 'https://www.tiktok.com/@awx_visual/video/7714010693053205767'
        },
        {
            id: 'saf', title: 'Sukan Antara Fakulti (SAF)', cat: 'campus', catLabel: 'Sports coverage', year: '2026', dur: '00:50', poster: 'saf_thumb.jpg',
            media: { type: 'instagram', id: 'DfdxogLxGDX' }, vertical: true,
            desc: 'Event coverage reel for Sukan Antara Fakulti (SAF) at UTeM, edited for UTeM TV.',
            role: 'Video Editor', tools: ['Premiere Pro', 'CapCut'], client: 'UTeM TV', link: 'https://www.instagram.com/reel/DfdxogLxGDX/'
        },
        {
            id: 'mhs', title: 'MHS Malam Ancala', cat: 'campus', catLabel: 'Campus reel', year: '2026', dur: '00:45', poster: 'mhs_ancala_thumb.jpg',
            media: { type: 'instagram', id: 'DbdTrUMpGwc' }, vertical: true,
            desc: 'Event highlight reel for MHS Malam Ancala at UTeM, edited for MHS UTeM\'s Instagram.',
            role: 'Videographer · Editor', tools: ['Premiere Pro', 'CapCut'], client: 'MHS UTeM', link: 'https://www.instagram.com/reel/DbdTrUMpGwc/'
        },
        {
            id: 'tenaga', title: 'Kecekapan Tenaga', cat: 'campus', catLabel: 'Awareness video', year: '2023', dur: '01:00', poster: 'tenaga_thumb.jpg',
            media: { type: 'tiktok', id: '7299562790220614919' }, vertical: true,
            desc: 'A one-minute energy-saving awareness video produced for a TNB × Polytechnic campaign, handling concept, filming and editing.',
            role: 'Concept · Filming · Editing', tools: ['Premiere Pro', 'After Effects'], client: 'PSMZA × TNB', link: 'https://www.tiktok.com/@awx_visual/video/7299562790220614919'
        }
    ];
    const CATS = [['all', 'All'], ['film', 'Films'], ['doc', 'Documentary'], ['promo', 'Product Promo'], ['campus', 'Campus & Events']];

    modules.works = () => {
        const bin = $('#bin'), filters = $('#filters'), q = $('#q'), note = $('#resultsNote'), empty = $('#empty');
        bin.innerHTML = WORKS.map(w => `
<button class="work reveal" data-id="${w.id}" data-cat="${w.cat}" aria-haspopup="dialog" aria-label="Open ${w.title}, ${w.catLabel}">
  <div class="work__thumb"><img src="assets/img/${w.poster}" alt="" loading="lazy">
    <div class="work__badge">${w.badge ? `<span class="tag tag--accent">${w.badge}</span>` : `<span class="tag">${w.catLabel}</span>`}</div>
    <span class="work__dur">${w.dur}</span>
    <div class="work__play"><span>${I.play}</span></div>
  </div>
  <div class="work__info">
    <span class="eyebrow">${w.catLabel} · ${w.year}</span>
    <h3 class="work__title">${w.title}</h3>
    <p class="work__desc">${w.desc.split('. ')[0]}</p>
    <div class="work__meta">${w.tools.slice(0, 3).map(t => `<span class="tag">${t}</span>`).join('')}</div>
  </div>
</button>`).join('');
        filters.innerHTML = CATS.map(([k, l], i) => `<button class="chip" aria-pressed="${i === 0}" data-f="${k}">${l} <span class="chip__count">${k === 'all' ? WORKS.length : WORKS.filter(w => w.cat === k).length}</span></button>`).join('');

        let cat = 'all';
        const apply = (instant = false) => {
            const term = q.value.trim().toLowerCase();
            let n = 0;
            $$('.work', bin).forEach(el => {
                const w = WORKS.find(x => x.id === el.dataset.id);
                const hay = (w.title + w.desc + w.client + w.tools.join(' ') + w.catLabel).toLowerCase();
                const show = (cat === 'all' || w.cat === cat) && (!term || hay.includes(term));
                el.classList.toggle('hidden', !show); if (show) { n++; if (instant) el.classList.add('in'); }
            });
            note.textContent = `Showing ${n} of ${WORKS.length} clips${cat !== 'all' ? ' · ' + CATS.find(c => c[0] === cat)[1] : ''}${term ? ` · “${term}”` : ''}`;
            empty.classList.toggle('show', n === 0);
        };
        filters.addEventListener('click', e => {
            const b = e.target.closest('.chip'); if (!b) return;
            cat = b.dataset.f; $$('.chip', filters).forEach(c => c.setAttribute('aria-pressed', c === b)); blip(1300, 0.03); apply(true);
        });
        q.addEventListener('input', () => apply(true));
        $('#clearFilters').addEventListener('click', () => { q.value = ''; cat = 'all'; $$('.chip', filters).forEach((c, i) => c.setAttribute('aria-pressed', i === 0)); apply(true); q.focus(); });
        $$('.seg button').forEach(b => b.addEventListener('click', () => {
            $$('.seg button').forEach(x => x.setAttribute('aria-pressed', x === b));
            bin.classList.toggle('list', b.dataset.view === 'list'); store.set('view', b.dataset.view); blip(1100, 0.03);
        }));
        if (store.get('view', 'grid') === 'list') $('.seg [data-view="list"]').click();
        apply();

        const modal = $('#workModal'), dlg = $('.dialog', modal), media = $('#modalMedia'), info = $('#modalInfo');
        const embed = (m, poster, link) => {
            if (m.type === 'youtube') {
                if (location.protocol === 'file:') {
                    return `<a href="${link}" target="_blank" rel="noopener" class="ratio" style="display:block;position:relative;overflow:hidden"><img src="assets/img/${poster}" alt="" style="width:100%;height:100%;object-fit:cover"><div class="work__play" style="opacity:1;background:rgba(0,0,0,0.35)"><span>${I.play}</span></div><span class="work__dur">Watch on YouTube ↗</span></a>`;
                }
                return `<div class="ratio"><iframe src="https://www.youtube.com/embed/${m.id}?autoplay=1&rel=0&modestbranding=1" title="Video player" referrerpolicy="strict-origin-when-cross-origin" allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowfullscreen></iframe></div>`;
            }
            if (m.type === 'video') return `<div class="ratio"><video src="${m.src}" controls autoplay playsinline preload="metadata" style="position:absolute;inset:0;width:100%;height:100%;object-fit:contain;background:#000"></video></div>`;
            if (m.type === 'tiktok') return `<div class="ratio"><iframe src="https://www.tiktok.com/embed/v2/${m.id}?lang=en" title="TikTok video player" allow="autoplay; encrypted-media; fullscreen" allowfullscreen></iframe></div>`;
            if (m.type === 'instagram') return `<div class="ratio"><iframe src="https://www.instagram.com/reel/${m.id}/embed" title="Instagram reel player" allowfullscreen></iframe></div>`;
            return `<div class="ratio" style="aspect-ratio:auto;height:100%"><img src="${m.src}" alt="" style="width:100%;height:100%;object-fit:contain"></div>`;
        };
        const openWork = (id, push = true) => {
            const w = WORKS.find(x => x.id === id); if (!w) return;
            dlg.classList.toggle('vertical', !!w.vertical);
            media.innerHTML = `<div class="modal__fallback">Loading player…</div>` + embed(w.media, w.poster, w.link);
            info.innerHTML = `
<span class="eyebrow">${w.catLabel} · ${w.year}</span>
<h2 class="h3" id="modalTitle">${w.title}</h2>
${w.badge ? `<span class="tag tag--accent" style="justify-self:start">${w.badge}</span>` : ''}
<p class="muted">${w.desc}</p>
${w.playlist ? `<div><div class="eyebrow" style="margin-bottom:8px">Clips in this series (${w.playlist.length})</div><div class="chips" id="playlist">${w.playlist.map((p, i) => `<button class="chip" aria-pressed="${i === 0}" data-idx="${i}">${String(i + 1).padStart(2, '0')} · ${p.label}</button>`).join('')}</div></div>` : ''}
<dl class="meta-list"><dt>Role</dt><dd>${w.role}</dd><dt>Client</dt><dd>${w.client}</dd><dt>Tools</dt><dd>${w.tools.join(', ')}</dd><dt>Length</dt><dd>${w.dur}</dd></dl>
<div class="btn-row">
  ${w.case ? `<a class="btn btn--primary btn--sm" href="case-study.html">Read case study ${I.arrow}</a>` : ''}
  <a class="btn btn--ghost btn--sm" href="${w.link}" ${/^https?:/.test(w.link) ? 'target="_blank" rel="noopener"' : ''}>${/^https?:/.test(w.link) ? 'Watch on platform' : 'Open related page'}</a>
  <button class="btn btn--ghost btn--sm" id="shareWork">${I.copy} Copy link</button>
</div>`;
            dlg.setAttribute('aria-labelledby', 'modalTitle');
            $('#playlist')?.addEventListener('click', e => {
                const b = e.target.closest('[data-idx]'); if (!b) return;
                const item = w.playlist[+b.dataset.idx]; if (!item) return;
                $$('#playlist .chip').forEach(c => c.setAttribute('aria-pressed', c === b));
                media.innerHTML = embed(item.type === 'video' ? { type: 'video', src: item.src } : { type: 'tiktok', id: item.id }, w.poster, w.link);
                blip(1300, 0.03);
            });
            $('#shareWork').addEventListener('click', () => copyText(location.href.split('#')[0] + '#' + w.id, 'Link to “' + w.title + '” copied'));
            if (push) history.replaceState(null, '', '#' + w.id);
            openOverlay(modal);
        };
        modal.addEventListener('close', () => { media.innerHTML = ''; history.replaceState(null, '', location.pathname); });
        bin.addEventListener('click', e => { const c = e.target.closest('.work'); if (c) openWork(c.dataset.id); });
        if (location.hash.length > 1) setTimeout(() => openWork(location.hash.slice(1), false), 350);
    };

    /* ---- CASE STUDY ---- */
    modules.case = () => {
        const cmp = $('#compare'); if (!cmp) return;
        const set = v => {
            v = Math.max(0, Math.min(100, v));
            cmp.style.setProperty('--pos', v + '%'); cmp.setAttribute('aria-valuenow', Math.round(v));
            const s = $('#scopeSat'), c = $('#scopeCon'), b = $('#scopeLook');
            if (s) { s.textContent = Math.round(25 + (100 - v) * 0.75) + '%'; c.textContent = (0.62 + (100 - v) * 0.0038).toFixed(2); b.textContent = v > 50 ? 'S-Log3 flat' : 'Final grade'; }
        };
        let drag = false;
        const fromEvent = e => { const r = cmp.getBoundingClientRect(); set(((e.clientX - r.left) / r.width) * 100); };
        cmp.addEventListener('pointerdown', e => { drag = true; cmp.setPointerCapture(e.pointerId); fromEvent(e); });
        cmp.addEventListener('pointermove', e => drag && fromEvent(e));
        cmp.addEventListener('pointerup', () => { drag = false; blip(1000, 0.03); });
        cmp.addEventListener('keydown', e => {
            const v = +cmp.getAttribute('aria-valuenow');
            if (e.key === 'ArrowLeft') { e.preventDefault(); set(v - 5); }
            if (e.key === 'ArrowRight') { e.preventDefault(); set(v + 5); }
            if (e.key === 'Home') { e.preventDefault(); set(0); }
            if (e.key === 'End') { e.preventDefault(); set(100); }
        });
        set(50);
        $$('[data-pos]').forEach(b => b.addEventListener('click', () => { set(+b.dataset.pos); blip(1100, 0.03); }));
    };

    /* ---- QUALITIES ---- */
    modules.qualities = () => {
        const chs = $$('.channel'), panel = $('#soloPanel');
        const emptyHTML = panel.innerHTML;
        chs.forEach(ch => {
            const lvl = +ch.dataset.level;
            ch.style.setProperty('--lvl-px', Math.round((lvl / 100) * 152) + 'px');
            ch.style.setProperty('--lvl-num', (lvl / 100).toFixed(2));
            $('.knob', ch).style.setProperty('--rot', (lvl / 100 * 270 - 135) + 'deg');
            $('.channel__db', ch).textContent = (lvl >= 100 ? '+0.0' : '-' + ((100 - lvl) / 4).toFixed(1)) + ' dB';
        });
        $$('.solo').forEach(b => b.addEventListener('click', () => {
            const ch = b.closest('.channel'); const on = b.getAttribute('aria-pressed') !== 'true';
            $$('.solo').forEach(x => x.setAttribute('aria-pressed', 'false'));
            chs.forEach(c => c.classList.toggle('dim', on && c !== ch));
            if (on) {
                b.setAttribute('aria-pressed', 'true');
                const t = $('template', ch).content.cloneNode(true);
                panel.innerHTML = ''; panel.appendChild(t);
                blip(1500, 0.05);
            } else { panel.innerHTML = emptyHTML; blip(800, 0.05); }
        }));

        const sets = {
            soft: { Communication: 88, Teamwork: 85, 'Time Mgmt': 82, Creativity: 95, Leadership: 80, Adaptability: 90 },
            tech: { Editing: 95, 'Colour Grading': 85, 'Motion GFX': 72, Cinematography: 86, 'Sound Design': 75, 'UI & Web': 68 }
        };
        const svg = $('#radar'); if (!svg) return;
        const C = 160, R = 120;
        const pt = (i, n, v) => { const a = -Math.PI / 2 + i * 2 * Math.PI / n; return [C + Math.cos(a) * R * v, C + Math.sin(a) * R * v]; };
        function draw(key) {
            const d = sets[key], ks = Object.keys(d), n = ks.length;
            let g = '';
            [0.25, 0.5, 0.75, 1].forEach(s => g += `<polygon class="grid-line" points="${ks.map((_, i) => pt(i, n, s).join(',')).join(' ')}"/>`);
            ks.forEach((k, i) => { const [x, y] = pt(i, n, 1); g += `<line class="grid-line" x1="${C}" y1="${C}" x2="${x}" y2="${y}"/>`; const [lx, ly] = pt(i, n, 1.2); g += `<text x="${lx}" y="${ly}" text-anchor="middle" dominant-baseline="middle">${k} · ${d[k]}</text>`; });
            const poly = ks.map((k, i) => pt(i, n, d[k] / 100).join(',')).join(' ');
            g += `<polygon class="area" points="${poly}"/>`;
            ks.forEach((k, i) => { const [x, y] = pt(i, n, d[k] / 100); g += `<circle class="dot" cx="${x}" cy="${y}" r="3.5"><title>${k}: ${d[k]}/100</title></circle>`; });
            svg.innerHTML = g;
            svg.setAttribute('aria-label', `Radar chart of ${key === 'soft' ? 'soft' : 'technical'} skills: ` + ks.map(k => `${k} ${d[k]}`).join(', '));
        }
        draw('soft');
        $$('#radarSeg button').forEach(b => b.addEventListener('click', () => {
            $$('#radarSeg button').forEach(x => x.setAttribute('aria-pressed', x === b)); draw(b.dataset.set); blip(1200, 0.03);
        }));
    };

    /* ---- CONTACT ---- */
    modules.contact = () => {
        $$('[data-copy]').forEach(b => b.addEventListener('click', () => copyText(b.dataset.copy, 'Copied: ' + b.dataset.copy)));
        const form = $('#hireForm'); if (!form) return;
        const steps = $$('.form-step', form), dots = $$('.stepper__item');
        let s = 0;
        const rules = {
            name: v => v.trim().length >= 2 || 'Enter your name (at least 2 characters)',
            email: v => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.trim()) || 'Enter a valid email address, such as name@company.com',
            type: v => !!v || 'Select one option',
            message: v => v.trim().length >= 20 || `Add ${Math.max(0, 20 - v.trim().length)} more characters`
        };
        const validate = (input) => {
            const rule = rules[input.name]; if (!rule) return true;
            const val = input.type === 'radio' ? (form.querySelector(`[name="${input.name}"]:checked`)?.value || '') : input.value;
            const res = rule(val), field = input.closest('.field');
            field.classList.toggle('invalid', res !== true); field.classList.toggle('valid', res === true);
            const err = $('.field__error span', field); if (err && res !== true) err.textContent = res;
            input.setAttribute('aria-invalid', res !== true);
            return res === true;
        };
        $$('input, textarea, select', form).forEach(inp => {
            inp.addEventListener('blur', () => inp.type !== 'radio' && inp.value && validate(inp));
            inp.addEventListener('input', () => { if (inp.closest('.field')?.classList.contains('invalid')) validate(inp); saveDraft(); });
            inp.addEventListener('change', () => { if (inp.type === 'radio') validate(inp); saveDraft(); });
        });
        const msg = $('#message'), cnt = $('#msgCount');
        const upd = () => cnt.textContent = `${msg.value.length} / 1000`;
        msg.addEventListener('input', upd);

        function show(i) {
            s = i;
            steps.forEach((st, j) => st.classList.toggle('active', j === i));
            dots.forEach((d, j) => { d.classList.toggle('done', j < i); d.classList.toggle('current', j === i); d.setAttribute('aria-current', j === i ? 'step' : 'false'); });
            if (i === 2) buildReview();
            const f = $('input:not([type=radio]), textarea, input[type=radio]', steps[i]); f && f.focus({ preventScroll: true });
            form.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
        }
        function stepValid(i) {
            const seen = new Set(); let ok = true, first;
            $$('[name]', steps[i]).forEach(inp => {
                if (seen.has(inp.name)) return; seen.add(inp.name);
                if (!validate(inp)) { ok = false; first = first || inp; }
            });
            if (!ok) { first.focus(); blip(200, 0.12, 'sawtooth', 0.03); }
            return ok;
        }
        $$('[data-next]', form).forEach(b => b.addEventListener('click', () => { if (stepValid(s)) { blip(1300, 0.04); show(s + 1); } }));
        $$('[data-back]', form).forEach(b => b.addEventListener('click', () => { blip(900, 0.04); show(s - 1); }));
        function data() { const fd = new FormData(form); return Object.fromEntries(fd.entries()); }
        function buildReview() {
            const d = data();
            $('#review').innerHTML = [['Name', d.name], ['Email', d.email], ['Organisation', d.org || '—'], ['Scope', d.type], ['Start', d.when || 'Flexible']]
                .map(([k, v]) => `<div><dt>${k}</dt><dd>${(v || '').replace(/</g, '&lt;')}</dd></div>`).join('') +
                `<div style="grid-template-columns:1fr"><button type="button" class="chip" data-edit style="justify-self:start">Edit details</button></div>`;
            $('[data-edit]').addEventListener('click', () => show(0));
        }
        function saveDraft() { store.set('draft', data()); }
        const draft = store.get('draft', null);
        if (draft) {
            Object.entries(draft).forEach(([k, v]) => {
                const els = $$(`[name="${k}"]`, form);
                els.forEach(el => { if (el.type === 'radio') el.checked = el.value === v; else el.value = v; });
            });
            upd();
            if (draft.name || draft.message) $('#draftNote').hidden = false;
        }
        $('#clearDraft')?.addEventListener('click', () => { form.reset(); store.set('draft', null); $('#draftNote').hidden = true; $$('.field', form).forEach(f => f.classList.remove('valid', 'invalid')); upd(); show(0); });

        form.addEventListener('submit', e => {
            e.preventDefault();
            if (!stepValid(2)) return;
            const btn = $('#sendBtn'); btn.disabled = true; btn.textContent = 'Preparing message…';
            const d = data();
            const mail = `mailto:${OWNER.email}?subject=${encodeURIComponent(`[Portfolio] ${d.type}: ${d.name}`)}&body=${encodeURIComponent(`Hi Aqiil,\n\n${d.message}\n\n— ${d.name}${d.org ? ' (' + d.org + ')' : ''}\n${d.email}\nStart: ${d.when || 'Flexible'}`)}`;
            setTimeout(() => {
                form.hidden = true; $('.stepper').hidden = true;
                $('#success').classList.add('show');
                $('#successName').textContent = d.name.split(' ')[0];
                $('#mailFallback').href = mail;
                store.set('draft', null); blip(1200, 0.08); setTimeout(() => blip(1800, 0.1), 110);
            }, 600);
        });
        $('#newMsg')?.addEventListener('click', () => { form.reset(); form.hidden = false; $('.stepper').hidden = false; $('#success').classList.remove('show'); const b = $('#sendBtn'); b.disabled = false; b.innerHTML = 'Send message ' + I.arrow; $$('.field', form).forEach(f => f.classList.remove('valid', 'invalid')); upd(); show(0); });
        show(0); window.scrollTo(0, 0);
    };

    /* ---- PHOTOGRAPHY GALLERY + LIGHTBOX ---- */
    const PHOTOS = [
        { src: 'assets/img/gallery/convo/_DSC6821.jpg', cat: 'convo', set: 'Convocation', title: 'Convocation portrait 01' },
        { src: 'assets/img/gallery/convo/_DSC6837.jpg', cat: 'convo', set: 'Convocation', title: 'Convocation portrait 02' },
        { src: 'assets/img/gallery/convo/_DSC6849.jpg', cat: 'convo', set: 'Convocation', title: 'Convocation portrait 03' },
        { src: 'assets/img/gallery/convo/_DSC6857.jpg', cat: 'convo', set: 'Convocation', title: 'Convocation portrait 04' },
        { src: 'assets/img/gallery/himsak/himsak_1.jpg', cat: 'himsak', set: 'HIMSAK Leadership', title: 'HIMSAK Leadership 01' },
        { src: 'assets/img/gallery/himsak/himsak_2.jpg', cat: 'himsak', set: 'HIMSAK Leadership', title: 'HIMSAK Leadership 02' },
        { src: 'assets/img/gallery/himsak/himsak_3.jpg', cat: 'himsak', set: 'HIMSAK Leadership', title: 'HIMSAK Leadership 03' },
        { src: 'assets/img/gallery/himsak/himsak_4.jpg', cat: 'himsak', set: 'HIMSAK Leadership', title: 'HIMSAK Leadership 04' },
        { src: 'assets/img/gallery/mhs/_DSC6990.jpg', cat: 'mhs', set: 'MHS UTeM', title: 'MHS UTeM 01' },
        { src: 'assets/img/gallery/mhs/_DSC7118.jpg', cat: 'mhs', set: 'MHS UTeM', title: 'MHS UTeM 02' },
        { src: 'assets/img/gallery/mhs/_DSC7184.jpg', cat: 'mhs', set: 'MHS UTeM', title: 'MHS UTeM 03' },
        { src: 'assets/img/gallery/mhs/_DSC7267.jpg', cat: 'mhs', set: 'MHS UTeM', title: 'MHS UTeM 04' },
        { src: 'assets/img/gallery/mhs/_DSC7573.jpg', cat: 'mhs', set: 'MHS UTeM', title: 'MHS UTeM 05' },
        { src: 'assets/img/gallery/mhs/_DSC8707.jpg', cat: 'mhs', set: 'MHS UTeM', title: 'MHS UTeM 06' },
        { src: 'assets/img/gallery/mhs/_DSC8867.jpg', cat: 'mhs', set: 'MHS UTeM', title: 'MHS UTeM 07' },
        { src: 'assets/img/gallery/mhs/_DSC8868.jpg', cat: 'mhs', set: 'MHS UTeM', title: 'MHS UTeM 08' },
        { src: 'assets/img/gallery/mhs/_DSC9081.jpg', cat: 'mhs', set: 'MHS UTeM', title: 'MHS UTeM 09' }
    ];
    const PHOTO_CATS = [['all', 'All'], ['convo', 'Convocation'], ['himsak', 'HIMSAK Leadership'], ['mhs', 'MHS UTeM']];

    modules.photo = () => {
        const grid = $('#gallery'), filters = $('#photoFilters'), note = $('#photoNote');
        if (!grid) return;
        grid.innerHTML = PHOTOS.map((p, i) => `
<button class="shot reveal" data-idx="${i}" data-cat="${p.cat}" aria-label="View ${p.title}">
  <img src="${p.src}" alt="${p.title}" loading="lazy">
  <span class="shot__meta"><span>${p.set}</span><span>${String(i + 1).padStart(2, '0')} / ${PHOTOS.length}</span></span>
</button>`).join('');

        filters.innerHTML = PHOTO_CATS.map(([k, l], i) => `<button class="chip" aria-pressed="${i === 0}" data-f="${k}">${l} <span class="chip__count">${k === 'all' ? PHOTOS.length : PHOTOS.filter(p => p.cat === k).length}</span></button>`).join('');

        let cat = 'all', visible = PHOTOS.map((_, i) => i), curPos = 0;
        const apply = (instant = false) => {
            visible = [];
            $$('.shot', grid).forEach((el, i) => {
                const show = cat === 'all' || PHOTOS[i].cat === cat;
                el.classList.toggle('hidden', !show);
                if (show) { visible.push(i); if (instant) el.classList.add('in'); }
            });
            note.textContent = `Showing ${visible.length} of ${PHOTOS.length} frames${cat !== 'all' ? ' · ' + PHOTO_CATS.find(c => c[0] === cat)[1] : ''}`;
        };
        filters.addEventListener('click', e => {
            const b = e.target.closest('.chip'); if (!b) return;
            cat = b.dataset.f;
            $$('.chip', filters).forEach(c => c.setAttribute('aria-pressed', c === b));
            blip(1300, 0.03); apply(true);
        });
        $$('#photoCols button').forEach(b => b.addEventListener('click', () => {
            $$('#photoCols button').forEach(x => x.setAttribute('aria-pressed', x === b));
            grid.classList.toggle('cols-2', b.dataset.cols === '2'); blip(1100, 0.03);
        }));

        // Deep-link filter (#himsak, #convo, #mhs)
        const hash = location.hash.slice(1);
        if (PHOTO_CATS.some(c => c[0] === hash)) {
            const btn = $(`[data-f="${hash}"]`, filters);
            if (btn) btn.click();
        } else apply();

        // Lightbox
        const lb = $('#lightbox'), lbImg = $('#lbImg'), lbTitle = $('#lbTitle'), lbMeta = $('#lbMeta');
        const showShot = pos => {
            curPos = (pos + visible.length) % visible.length;
            const p = PHOTOS[visible[curPos]];
            lbImg.src = p.src; lbImg.alt = p.title;
            lbTitle.textContent = p.title;
            lbMeta.textContent = `${p.set} · ${String(curPos + 1).padStart(2, '0')} / ${String(visible.length).padStart(2, '0')} · Sony A6400`;
        };
        grid.addEventListener('click', e => {
            const s = e.target.closest('.shot'); if (!s) return;
            const pos = visible.indexOf(+s.dataset.idx);
            if (pos >= 0) { showShot(pos); openOverlay(lb); }
        });
        $('#lbPrev').addEventListener('click', () => { showShot(curPos - 1); blip(1100, 0.03); });
        $('#lbNext').addEventListener('click', () => { showShot(curPos + 1); blip(1100, 0.03); });
        document.addEventListener('keydown', e => {
            if (!lb.classList.contains('open')) return;
            if (e.key === 'ArrowLeft') { e.preventDefault(); showShot(curPos - 1); }
            else if (e.key === 'ArrowRight') { e.preventDefault(); showShot(curPos + 1); }
        });
    };

    /* ---------- BOOT ---------- */
    buildChrome();
    initTimeline();
    initPalette();
    initShortcuts();
    initTransitions();
    modules[pageId] && modules[pageId]();
    initReveal();
    document.addEventListener('pointerdown', e => { if (e.target.closest('button, .chip, .clip')) blip(1500, 0.02, 'sine', 0.03); });
    if (store.get('commentary', false)) setTimeout(toggleCommentary, 250);
    addEventListener('load', drawPins);
})();
