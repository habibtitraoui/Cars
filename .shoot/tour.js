/* OBSIDIAN — cinematic website tour recorder (playwright-core + sparticuz chromium) */
const fs = require('fs');
const path = require('path');
const { chromium } = require('playwright-core');

const BASE = process.env.SHOT_BASE || 'http://localhost:3000';
const OUT_DIR = process.env.SHOT_OUT || '/tmp/obsidian-rec';
const W = 1600;
const H = 900;

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

(async () => {
  fs.rmSync(OUT_DIR, { recursive: true, force: true });
  fs.mkdirSync(OUT_DIR, { recursive: true });

  const exe = process.env.CHROMIUM_PATH || '/tmp/chromium';
  const browser = await chromium.launch({
    executablePath: exe,
    headless: true,
    env: {
      ...process.env,
      LD_LIBRARY_PATH: `/tmp/al2023/lib${process.env.LD_LIBRARY_PATH ? ':' + process.env.LD_LIBRARY_PATH : ''}`,
    },
    args: [
      '--no-sandbox',
      '--disable-dev-shm-usage',
      '--disable-gpu',
      '--use-gl=angle',
      '--use-angle=swiftshader',
      '--enable-unsafe-swiftshader',
      '--font-render-hinting=none',
      '--force-color-profile=srgb',
      '--hide-scrollbars',
    ],
  });

  const context = await browser.newContext({
    viewport: { width: W, height: H },
    deviceScaleFactor: 1,
    locale: 'en-US',
    reducedMotion: 'no-preference',
    colorScheme: 'dark',
    recordVideo: { dir: OUT_DIR, size: { width: W, height: H } },
  });

  const page = await context.newPage();
  page.on('pageerror', (e) => console.log('[pageerror]', String(e).slice(0, 200)));

  const t0 = Date.now();
  const timeline = [];
  const seg = async (name) => {
    const t = (Date.now() - t0) / 1000;
    timeline.push({ name, t: Number(t.toFixed(2)) });
    console.log(`SEG ${name} @ ${t.toFixed(1)}s`);
  };

  /* ---------- camera helpers ---------- */
  const boot = async () => {
    await page.addStyleTag({
      content: `
        #shoot-cursor{position:fixed;top:-40px;left:-40px;width:14px;height:14px;border-radius:50%;
          background:#fff;mix-blend-mode:difference;pointer-events:none;z-index:99999;
          transform:translate(-50%,-50%);transition:width .18s ease,height .18s ease,background .18s ease;opacity:0}
        #shoot-cursor.on{opacity:1}
        #shoot-cursor.hot{width:30px;height:30px;background:#D4A84F;mix-blend-mode:normal;opacity:.9}
        #shoot-cursor.hot::after{content:'';position:absolute;inset:-7px;border:1px solid rgba(212,168,79,.55);border-radius:50%}
        html{scrollbar-width:none}
        ::-webkit-scrollbar{display:none}
      `,
    });
    await page.evaluate(() => {
      const c = document.createElement('div');
      c.id = 'shoot-cursor';
      document.body.appendChild(c);
      window.addEventListener('mousemove', (e) => {
        c.style.left = e.clientX + 'px';
        c.style.top = e.clientY + 'px';
        c.classList.add('on');
      });
      document.addEventListener('mouseover', (e) => {
        c.classList.toggle('hot', !!(e.target && e.target.closest && e.target.closest('a,button,input,select,textarea')));
      });
    });
  };

  const wheelBurst = async (px, step = 90, delay = 24) => {
    await page.mouse.move(W / 2, H / 2);
    const n = Math.ceil(Math.abs(px) / step);
    for (let i = 0; i < n; i++) {
      await page.mouse.wheel(0, Math.sign(px) * step);
      await sleep(delay);
    }
    await sleep(700);
  };

  /* Conditions are plain data — page.evaluate cannot see closure variables. */
  const evalCond = (c) =>
    page.evaluate((c) => {
      if (c.kind === 'stage') {
        const el =
          document.querySelector(`[data-cinematic-stage="${c.n}"] .journey-stage-frame`) ||
          document.querySelector(`[data-cinematic-stage="${c.n}"]`);
        if (!el) return false;
        const r = el.getBoundingClientRect();
        const mid = window.innerHeight * 0.5;
        return r.top <= mid && r.bottom >= mid;
      }
      if (c.kind === 'sel') {
        const el = document.querySelector(c.sel);
        if (!el) return false;
        const r = el.getBoundingClientRect();
        return r.top > -60 && r.top < c.top && r.bottom > 120;
      }
      if (c.kind === 'h2') {
        const norm = (s) => (s || '').replace(/\u00A0/g, ' ');
        const el = [...document.querySelectorAll('h2')].find((h) =>
          norm(h.textContent).includes(c.text)
        );
        if (!el) return false;
        const r = el.getBoundingClientRect();
        // visible anywhere in the upper 2/3 of the viewport (approaching or just passed)
        return r.bottom > 60 && r.top < c.top;
      }
      if (c.kind === 'sec') {
        const el = document.querySelector(c.sel);
        if (!el) return false;
        const host = el.closest('section') || el.parentElement;
        if (!host) return false;
        const r = host.getBoundingClientRect();
        return r.top < c.top && r.bottom > 150;
      }
      if (c.kind === 'bottom') {
        return window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 6;
      }
      if (c.kind === 'callouts') {
        const el = document.querySelector('.reveal-callouts');
        if (!el) return false;
        return parseFloat(getComputedStyle(el).opacity) > 0.85;
      }
      return false;
    }, c);

  const wheelUntil = async (cond, { step = 110, delay = 26, maxMs = 14000 } = {}) => {
    await page.mouse.move(W / 2, H / 2);
    const start = Date.now();
    let ok = false;
    while (Date.now() - start < maxMs) {
      ok = await evalCond(cond).catch(() => false);
      if (ok) break;
      await page.mouse.wheel(0, step);
      await sleep(delay);
    }
    await sleep(650);
    if (!ok) console.log(`  [wheel-timeout] ${JSON.stringify(cond)}`);
    return ok;
  };

  // hover only if already in view — never jump-scroll (keeps the shot smooth)
  const hoverSel = async (sel, idx = 0) => {
    const box = await page
      .evaluate(
        ([s, i]) => {
          const els = [...document.querySelectorAll(s)];
          const el = els[i];
          if (!el) return null;
          const r = el.getBoundingClientRect();
          return { x: r.x + r.width / 2, y: r.y + r.height / 2 };
        },
        [sel, idx]
      )
      .catch(() => null);
    if (box && box.y > 40 && box.y < H - 40 && box.x > 40 && box.x < W - 40) {
      await page.mouse.move(box.x, box.y, { steps: 18 });
      await sleep(950);
      return true;
    }
    console.log(`  [hover-miss] ${sel} #${idx}`, box ? `y=${Math.round(box.y)}` : 'not found');
    return false;
  };

  const gotoMenu = async (href) => {
    await page.click('.menu-trigger');
    await page.waitForSelector('#obsidian-menu', { state: 'visible', timeout: 6000 });
    await sleep(700);
    await page.click(`#obsidian-menu a[href$="${href}"]`);
    await page.waitForURL((u) => u.pathname.endsWith(href), { timeout: 8000 }).catch(() => {});
    await sleep(1700); // curtain cover + uncover
  };

  /* ---------- THE SHOOT ---------- */
  await page.goto(`${BASE}/en`, { waitUntil: 'networkidle', timeout: 45000 });
  await boot();

  // 01 — PRELOADER + HERO
  await seg('hero');
  await page.waitForFunction(() => sessionStorage.getItem('obsidian-intro-seen') === '1', { timeout: 12000 }).catch(() => {});
  await sleep(1800);
  await wheelBurst(700);
  await sleep(600);
  await hoverSel('.reveal-model-link');
  await sleep(700);
  await wheelUntil({ kind: 'callouts' }, { maxMs: 9000 });
  await sleep(800);

  // 02 — LIGHTING
  await seg('lighting');
  await wheelUntil({ kind: 'stage', n: 2 });
  await sleep(2600);

  // 03 — CONTROL
  await seg('control');
  await wheelUntil({ kind: 'stage', n: 3 });
  await wheelBurst(150);
  await hoverSel('a.scene-text-link');
  await sleep(2200);

  // 04 — PERFORMANCE
  await seg('performance');
  await wheelUntil({ kind: 'stage', n: 4 });
  await sleep(3200); // power curve draws

  // 05 — NIGHT VISION
  await seg('nightvision');
  await wheelUntil({ kind: 'stage', n: 5 });
  await sleep(2800);

  // 06 — FINALE
  await seg('finale');
  await wheelUntil({ kind: 'stage', n: 6 });
  await wheelBurst(260);
  await hoverSel('.finale-button-gold');
  await sleep(1800);

  // 07 — MARQUEE + FEATURED VEHICLES
  await seg('featured');
  await wheelUntil({ kind: 'sel', sel: '#featured-title', top: 420 }, { maxMs: 16000 });
  await sleep(900);
  await hoverSel('section:has(#featured-title) a[href$="/inventory"]', 0);
  await sleep(700);
  await wheelBurst(420); // bring the grid into frame
  await sleep(800);
  await hoverSel('section:has(#featured-title) a[href*="/inventory/"]', 0);
  await sleep(650);
  await hoverSel('section:has(#featured-title) a[href*="/inventory/"]', 1);
  await sleep(800);

  // 08 — HORIZONTAL GALLERY (pinned)
  await seg('gallery');
  await wheelUntil({ kind: 'sel', sel: '#gallery-title', top: 400 }, { maxMs: 14000 });
  await sleep(900);
  const pinDistance = await page.evaluate(() => {
    const s = [...document.querySelectorAll('section')].find((x) => x.querySelector('#gallery-title'));
    if (!s) return 1600;
    const track = s.querySelector('[class*="w-max"]');
    return Math.max(400, (track ? track.scrollWidth : 3200) - window.innerWidth + 200);
  });
  await wheelBurst(pinDistance * 0.55, 130, 22);
  await sleep(700);
  await wheelBurst(pinDistance * 0.5, 130, 22);
  await sleep(900);

  // 09 — EXPERIENCE + STATS
  await seg('experience');
  await wheelUntil({ kind: 'sec', sel: '#experience-title', top: 460 }, { maxMs: 14000 });
  await sleep(2600); // stats counters tick up

  // 10 — QUOTE + CTA + FOOTER
  await seg('quote');
  await wheelUntil({ kind: 'h2', text: 'Your next motorcar is waiting', top: 480 }, { maxMs: 14000 });
  await sleep(1300);
  await hoverSel('a[href$="/contact"]', 0);
  await sleep(800);
  await wheelUntil({ kind: 'bottom' }, { maxMs: 12000 });
  await sleep(1400); // footer at rest

  // 11 — MENU → COLLECTION (search / filters / sort)
  await seg('collection');
  const mark = (l) => console.log(`  step ${l} @ ${((Date.now() - t0) / 1000).toFixed(1)}s`);
  await gotoMenu('/inventory');
  mark('menu-done');
  await sleep(1100);
  await page.click('#inventory-search');
  await page.type('#inventory-search', 'solar', { delay: 140 });
  mark('typed');
  await sleep(1300);
  await page.fill('#inventory-search', '');
  await sleep(700);
  await page.click('button:has-text("Sports cars")');
  mark('filter');
  await sleep(1200);
  await page.selectOption('#inventory-sort', 'powerDesc');
  mark('sort');
  await sleep(1200);
  await wheelBurst(480);
  await sleep(600);
  await hoverSel('main a[href*="/inventory/"]', 0);
  mark('hover-card');
  await sleep(800);

  // 12 — VEHICLE DETAIL
  await seg('vehicle');
  await page.click('main a[href*="/inventory/"]');
  await page.waitForURL((u) => /\/inventory\/[^/]+$/.test(u.pathname), { timeout: 8000 }).catch(() => {});
  await sleep(1900);
  await hoverSel('main a[href$="/contact"]', 0); // CTAs visible on landing
  await sleep(500);
  await wheelBurst(950);
  await sleep(1000);
  await wheelBurst(750);
  await sleep(1200);
  await wheelBurst(1800);
  await sleep(1300); // specifications / equipment

  // 13 — SHOWROOM
  await seg('showroom');
  await gotoMenu('/showroom');
  await sleep(1500);
  await wheelBurst(1500);
  await sleep(1400);
  await wheelBurst(1700);
  await sleep(1500); // location card
  await wheelBurst(1500);
  await sleep(1300); // services

  // 14 — ABOUT / MAISON
  await seg('about');
  await gotoMenu('/about');
  await sleep(1500);
  await wheelBurst(1600);
  await sleep(1400);
  await wheelBurst(1700);
  await sleep(1400);
  await wheelBurst(1700);
  await sleep(1400); // values / milestones

  // 15 — CONTACT
  await seg('contact');
  await gotoMenu('/contact');
  await sleep(1600);
  await page.fill('input[placeholder="Your name"]', 'Alexandra Moreau').catch(() => {});
  await sleep(700);
  await wheelBurst(950);
  await sleep(900);
  await hoverSel('button[type="submit"]', 0);
  await sleep(900);
  await wheelBurst(1300);
  await sleep(1100);

  // 16 — OUTRO (back home, hold on hero)
  await seg('outro');
  await page.click('.obsidian-wordmark');
  await page.waitForURL((u) => u.pathname === '/en' || u.pathname === '/', { timeout: 8000 }).catch(() => {});
  await sleep(2800);
  await page.mouse.move(W / 2, H * 0.62, { steps: 24 });
  await sleep(2600);

  const total = (Date.now() - t0) / 1000;
  timeline.push({ name: 'END', t: Number(total.toFixed(2)) });
  console.log(`DONE in ${total.toFixed(1)}s`);

  await context.close();
  await browser.close();

  const files = fs.readdirSync(OUT_DIR).filter((f) => f.endsWith('.webm'));
  const videoPath = path.join(OUT_DIR, files[0]);
  fs.writeFileSync(
    path.join(__dirname, 'timeline.json'),
    JSON.stringify({ total, video: videoPath, segments: timeline }, null, 2)
  );
  console.log('VIDEO', videoPath);
  console.log('TIMELINE', JSON.stringify(timeline));
})().catch((e) => {
  console.error('FATAL', e);
  process.exit(1);
});
