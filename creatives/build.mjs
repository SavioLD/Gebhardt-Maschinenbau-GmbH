/* =====================================================================
   CREATIVE-GENERATOR · Gebhardt Maschinenbau GmbH
   ---------------------------------------------------------------------
   Rendert alle Meta-Ads-Creatives, die Facebook-Seitenbilder und das
   Social-Vorschaubild der Karriereseite aus einer Config – im CI der
   Seite (Cyan #00aeef, Hellblau #a9dff7, Blaugrau; Schriften Exo 2 und
   Archivo aus ../fonts).

     node creatives/build.mjs

   Fotos:  creatives/fotos/  (hochaufgelöste Quellbilder)
   Logo:   bilder/gebhardt-logo-original.jpg – das Original, unverändert
           (kein Nachzeichnen, kein Umfärben, keine Verzerrung; es sitzt
           immer auf einer weißen Fläche, so wie es geliefert wurde).

   Motive
     A  "Benefits"      Arbeitsfoto + große Benefit-Kacheln
     B  "Kein Akkord"   Porträt + klare Ansage zum Arbeitsumfeld
     C  "Freitag 12:50" Feierabend-Foto, beide Stellen zusammen
   Formate
     4x5   1080 x 1350  (Feed)
     9x16  1080 x 1920  (Stories/Reels – oben 270 px und unten 380 px
                         bleiben frei von wichtigen Inhalten)
   ===================================================================== */

import { chromium } from '/opt/node-tools/node_modules/playwright/index.mjs';
import { readFileSync, writeFileSync, mkdirSync, rmSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';

const HERE = dirname(fileURLToPath(import.meta.url));
const ROOT = join(HERE, '..');
const TMP  = join(HERE, '.render.html');

/* ---------- CI (identisch mit dem :root-Block in index.html) ---------- */
const CI = {
  brand:'#00aeef', brandLight:'#a9dff7', onBrand:'#0d2130',
  ink:'#15222d', slate:'#1e2f3d', slate2:'#24384a', slate3:'#3b566b'
};

/* ---------- Schriften lokal einbetten ---------- */
const b64 = f => readFileSync(join(ROOT, 'fonts', f)).toString('base64');
const FONTS = `
@font-face{font-family:"Exo 2";src:url(data:font/woff2;base64,${b64('exo2-latin-wght.woff2')}) format("woff2");font-weight:100 900;font-display:block}
@font-face{font-family:"Archivo";src:url(data:font/woff2;base64,${b64('archivo-latin-wght.woff2')}) format("woff2");font-weight:100 900;font-display:block}`;

const LOGO = '../bilder/gebhardt-logo-original.jpg';
const foto = n => `fotos/${n}.jpg`;

/* ---------- Stellen ---------- */
const STELLEN = {
  dreher: {
    beruf:'Dreher', zusatz:'Zerspanungsmechaniker · konventionelles Drehen',
    arbeitsfoto:foto('dreher-hero'),      arbeitsPos:'82% 30%',
    portrait:foto('dreher-portrait'),     portraitPos:'72% 34%', portraitPos9:'72% 60%',
    sticker4:'left:300px;top:40px', sticker9:'left:300px;top:270px',
    kurz:'Als Dreher (m/w/d) an deinem eigenen Arbeitsplatz – lange Wellen genauso wie Kleinteile.'
  },
  rundschleifer: {
    beruf:'Rundschleifer', zusatz:'Walzen & Wellen zwischen Spitzen schleifen',
    arbeitsfoto:foto('rundschleifer-hero'), arbeitsPos:'78% 30%',
    portrait:foto('rundschleifer-portrait'), portraitPos:'30% 34%', portraitPos9:'30% 60%',
    sticker4:'left:300px;top:40px', sticker9:'left:56px;top:420px',
    kurz:'Als Rundschleifer (m/w/d) an deinem eigenen Arbeitsplatz – Walzen, Wellen, Lagersitze.'
  }
};

/* ---------- Bausteine ---------- */
const ICON = {
  check:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="M20 6 9 17l-5-5"/></svg>',
  arrow:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>'
};
const logoPlate = (cls='') => `<div class="logo ${cls}"><img src="${LOGO}" alt=""></div>`;
const sticker = () => `<div class="sticker"><div><b>Kein<br>Akkord</b><span>fester Stundenlohn</span></div></div>`;
const cta = (txt='Jetzt in 60 Sek. bewerben', sub='Ohne Lebenslauf') =>
  `<div class="cta"><span>${txt}</span><em>${sub}</em><i>${ICON.arrow}</i></div>`;
const chips = list => `<div class="chips">${list.map(t => `<span>${ICON.check}${t}</span>`).join('')}</div>`;
const tiles = () => `<div class="tiles">
  <div class="tile"><b>12:50</b><span>Uhr freitags<br>Feierabend</span></div>
  <div class="tile"><b>30</b><span>Tage<br>Urlaub</span></div>
  <div class="tile"><b>+50&nbsp;%</b><span>Urlaubsgeld-<br>Zuschlag</span></div>
</div>`;
const plusLine = () => `<div class="plus"><span>Kein Akkord</span><span>Weihnachtsgeld</span><span>Arbeitskleidung gestellt</span></div>`;

/* ---------- Gemeinsames CSS ---------- */
const BASE = (W, H) => `${FONTS}
*{margin:0;padding:0;box-sizing:border-box}
html,body{width:${W}px;height:${H}px;overflow:hidden;background:${CI.ink}}
body{font-family:"Archivo",sans-serif;color:#fff;-webkit-font-smoothing:antialiased}
.c{position:relative;width:${W}px;height:${H}px;overflow:hidden;background:${CI.ink}}
.photo{position:absolute;left:0;right:0;top:0;background-size:cover;background-repeat:no-repeat}
.shade{position:absolute;inset:0}
.logo{position:absolute;background:#fff;border-radius:16px;padding:14px 20px;box-shadow:0 16px 44px rgba(0,0,0,.32);z-index:5}
.logo img{display:block;height:74px;width:auto}
.hatch{height:12px;background:repeating-linear-gradient(45deg,${CI.brand} 0 5px,transparent 5px 12px)}
.eyebrow{display:flex;align-items:center;gap:16px;font-family:"Exo 2";font-weight:800;font-size:25px;letter-spacing:.2em;text-transform:uppercase;color:${CI.brandLight}}
.eyebrow::before{content:"";width:58px;height:13px;background:repeating-linear-gradient(45deg,${CI.brand} 0 5px,transparent 5px 12px)}
h1,h2{font-family:"Exo 2";font-weight:900;line-height:.98;letter-spacing:-.012em;color:#fff}
h1 em,h2 em{font-style:normal;color:${CI.brand}}
.sub{font-weight:600;color:#d7e2ea;line-height:1.35}
.block{position:absolute;left:56px;right:56px;z-index:4;display:flex;flex-direction:column}
.tiles{display:grid;grid-template-columns:1.12fr .8fr 1.08fr;gap:14px}
.tile{background:linear-gradient(160deg,rgba(255,255,255,.10),rgba(255,255,255,.04));border:1.5px solid rgba(169,223,247,.28);border-radius:20px;padding:20px 22px 20px;position:relative;overflow:hidden}
.tile::before{content:"";position:absolute;left:0;top:0;bottom:0;width:6px;background:${CI.brand}}
.tile b{display:block;font-family:"Exo 2";font-weight:900;font-size:66px;line-height:1;color:${CI.brand};letter-spacing:-.02em}
.tile span{display:block;margin-top:8px;font-size:23px;font-weight:700;line-height:1.2;color:#e8eff4}
.plus{display:flex;flex-wrap:wrap;gap:10px 26px;font-size:25px;font-weight:700;color:#e8eff4}
.plus span{display:inline-flex;align-items:center;gap:10px}
.plus span::before{content:"+";font-family:"Exo 2";font-weight:900;font-size:32px;line-height:1;color:${CI.brand}}
.chips{display:flex;flex-wrap:wrap;gap:12px}
.chips span{display:inline-flex;align-items:center;gap:10px;background:rgba(21,34,45,.72);border:2px solid rgba(0,174,239,.75);border-radius:999px;padding:11px 20px 11px 14px;font-size:25px;font-weight:700;color:#fff}
.chips svg{width:26px;height:26px;color:${CI.brand};flex:0 0 auto}
.cta{position:relative;display:flex;align-items:center;gap:18px;background:${CI.brand};color:${CI.onBrand};border-radius:20px;padding:0 30px 0 34px;height:104px;box-shadow:0 18px 50px rgba(0,174,239,.35)}
.cta span{font-family:"Exo 2";font-weight:900;font-size:39px;letter-spacing:-.005em}
.cta em{font-style:normal;font-weight:800;font-size:22px;opacity:.78;margin-left:auto;white-space:nowrap}
.cta i{display:grid;place-items:center;width:58px;height:58px;border-radius:50%;background:${CI.onBrand};color:${CI.brand};flex:0 0 auto}
.cta i svg{width:30px;height:30px}
.sticker{position:absolute;z-index:6;width:232px;height:232px;border-radius:50%;background:${CI.brand};color:${CI.onBrand};display:grid;place-items:center;text-align:center;transform:rotate(-9deg);box-shadow:0 18px 48px rgba(0,0,0,.35)}
.sticker::after{content:"";position:absolute;inset:11px;border-radius:50%;border:2.5px dashed rgba(13,33,48,.45)}
.sticker b{display:block;font-family:"Exo 2";font-weight:900;font-size:44px;line-height:.95;text-transform:uppercase;letter-spacing:-.01em}
.sticker span{display:block;margin-top:8px;font-size:19px;font-weight:800;line-height:1.15;padding:0 26px}
.badge{position:absolute;z-index:5;display:inline-flex;align-items:center;gap:12px;background:rgba(21,34,45,.82);border:1.5px solid rgba(169,223,247,.3);border-radius:12px;padding:12px 18px;font-family:"Exo 2";font-weight:800;font-size:24px;letter-spacing:.06em;text-transform:uppercase;color:#fff}
.badge::before{content:"";width:12px;height:12px;border-radius:50%;background:${CI.brand};box-shadow:0 0 0 6px rgba(0,174,239,.3)}
.bar{position:absolute;left:0;right:0;bottom:0;height:12px;background:linear-gradient(90deg,${CI.brand} 0 64%,transparent 64%),repeating-linear-gradient(45deg,${CI.brand} 0 5px,transparent 5px 12px)}
`;

/* ---------- Motiv A: Benefits ---------- */
function motivA(s, fmt){
  const story = fmt === '9x16';
  const W = 1080, H = story ? 1920 : 1350;
  const photoH = story ? 990 : 760;
  const blockTop = story ? 828 : 642;
  return { W, H, html:`<style>${BASE(W,H)}
    .photo{height:${photoH}px;background-image:url('${s.arbeitsfoto}');background-position:${s.arbeitsPos}}
    .shade{background:linear-gradient(180deg,rgba(21,34,45,.35) 0,rgba(21,34,45,0) ${story?20:18}%,rgba(21,34,45,0) ${story?34:34}%,rgba(21,34,45,.88) ${story?47:53}%,${CI.ink} ${story?52:58}%)}
    .logo{left:56px;top:${story?286:56}px}
    .sticker{${story ? s.sticker9 : s.sticker4}}
    .block{top:${blockTop}px}
    h1{font-size:${story?108:100}px;margin-top:16px}
    .sub{font-size:28px;margin-top:14px}
    .tiles{margin-top:${story?34:28}px}
    .plus{margin-top:${story?26:22}px}
    .cta{margin-top:${story?34:28}px}
  </style>
  <div class="c">
    <div class="photo"></div><div class="shade"></div>
    ${logoPlate()}${sticker()}
    <div class="block">
      <div class="eyebrow">Wir stellen ein · Egelsbach</div>
      <h1>${s.beruf}<br><em>(m/w/d)</em> gesucht</h1>
      <div class="sub">${s.zusatz}</div>
      ${tiles()}
      ${plusLine()}
      ${cta()}
    </div>
    ${story ? '' : '<div class="bar"></div>'}
  </div>`};
}

/* ---------- Motiv B: Kein Akkord ---------- */
function motivB(s, fmt){
  const story = fmt === '9x16';
  const W = 1080, H = story ? 1920 : 1350;
  const blockTop = story ? 872 : 640;
  return { W, H, html:`<style>${BASE(W,H)}
    .photo{bottom:0;background-image:url('${s.portrait}');background-position:${story ? s.portraitPos9 : s.portraitPos};${story ? 'background-size:auto 2150px;' : ''}}
    .shade{background:linear-gradient(180deg,rgba(21,34,45,.4) 0,rgba(21,34,45,0) 16%,rgba(21,34,45,0) ${story?36:34}%,rgba(21,34,45,.86) ${story?47:50}%,rgba(21,34,45,.96) ${story?54:58}%,${CI.ink} 100%)}
    .logo{left:56px;top:${story?286:56}px}
    .badge{right:56px;top:${story?300:72}px}
    .block{top:${blockTop}px}
    h2{font-size:${story?90:86}px;line-height:1.02}
    .sub{font-size:29px;margin-top:20px;max-width:930px}
    .chips{margin-top:${story?32:26}px}
    .cta{margin-top:${story?34:28}px}
  </style>
  <div class="c">
    <div class="photo"></div><div class="shade"></div>
    ${logoPlate()}<div class="badge">Wir stellen ein</div>
    <div class="block">
      <h2>Kein Akkord.<br>Eigener Arbeitsplatz.<br><em>Fester Stundenlohn.</em></h2>
      <div class="sub">${s.kurz}${story ? '' : ' Kleines Team in Egelsbach, der Chef ist täglich ansprechbar.'}</div>
      ${chips(['Freitags 12:50 Feierabend','30 Tage Urlaub','Urlaubs- &amp; Weihnachtsgeld'])}
      ${cta()}
    </div>
    ${story ? '' : '<div class="bar"></div>'}
  </div>`};
}

/* ---------- Motiv C: Freitag 12:50 (beide Stellen) ---------- */
function motivC(fmt){
  const story = fmt === '9x16';
  const W = 1080, H = story ? 1920 : 1350;
  return { W, H, html:`<style>${BASE(W,H)}
    .photo{top:${story?220:0}px;bottom:0;background-image:url('${foto('feierabend')}');background-position:50% ${story?'40%':'62%'};${story?'-webkit-mask-image:linear-gradient(180deg,transparent 0,#000 180px);':''}}
    .shade{background:linear-gradient(180deg,rgba(21,34,45,.82) 0,rgba(21,34,45,.55) ${story?28:27}%,rgba(21,34,45,0) ${story?40:40}%,rgba(21,34,45,0) ${story?53:58}%,rgba(21,34,45,.9) ${story?61:72}%,${CI.ink} ${story?68:80}%)}
    .logo{right:56px;top:${story?286:56}px}
    .logo img{height:62px}
    .head{position:absolute;left:56px;top:${story?276:60}px;z-index:4}
    .head .eyebrow{margin-bottom:18px}
    h1{font-size:${story?100:96}px;line-height:1}
    h1 .big{display:block;font-size:${story?146:136}px;color:${CI.brand};line-height:.98;margin-top:6px}
    .block{bottom:${story?400:56}px}
    h2{font-size:56px;line-height:1.04}
    .chips{margin-top:24px}
    .cta{margin-top:28px}
  </style>
  <div class="c">
    <div class="photo"></div><div class="shade"></div>
    ${logoPlate()}
    <div class="head">
      <div class="eyebrow">Bei Gebhardt</div>
      <h1>Freitag,<br>12:50 Uhr:<span class="big">Wochenende.</span></h1>
    </div>
    <div class="block">
      <h2>Dreher &amp; Rundschleifer<br><em>(m/w/d)</em> in Egelsbach gesucht</h2>
      ${chips(['Kein Akkord','30 Tage Urlaub','Urlaubs- &amp; Weihnachtsgeld'])}
      ${cta()}
    </div>
    ${story ? '' : '<div class="bar"></div>'}
  </div>`};
}

/* ---------- Facebook: Profilbild 1080 x 1080 ----------
   Logo mittig, Original unverändert auf Weiß; Breite so gewählt, dass
   auch der runde Zuschnitt (Kreis Ø 1080) das Logo nirgends anschneidet. */
function fbProfil(){
  const W = 1080, H = 1080;
  return { W, H, html:`<style>${BASE(W,H)}
    html,body,.c{background:#fefefe}   /* exakt der Grundton des Original-Logos */
    .c{display:grid;place-items:center}
    .c img{width:800px;height:auto;display:block}
  </style><div class="c"><img src="${LOGO}" alt=""></div>`};
}

/* ---------- Facebook: Titelbild 1640 x 856 ----------
   Alles Wichtige liegt in der mittleren Sicherheitszone 1092 x 616
   (x 274–1366, y 120–736). Unten rechts bleibt frei. */
function fbTitel(){
  const W = 1640, H = 856;
  return { W, H, html:`<style>${BASE(W,H)}
    .photo{bottom:0;background-image:url('${foto('team-hero')}');background-position:62% 30%}
    .shade{background:linear-gradient(90deg,rgba(21,34,45,.96) 0,rgba(21,34,45,.93) 30%,rgba(21,34,45,.72) 54%,rgba(21,34,45,.15) 78%,rgba(21,34,45,.05) 100%)}
    .safe{position:absolute;left:274px;top:120px;width:1092px;height:616px;z-index:4;display:flex;flex-direction:column;justify-content:center}
    .logo{position:relative;align-self:flex-start;margin-bottom:30px}
    .logo img{height:70px}
    h1{font-size:72px;line-height:1.02;max-width:760px;margin-top:16px}
    .chips{margin-top:28px;max-width:740px}
    .chips span{font-size:23px}
    .bar{height:10px}
  </style>
  <div class="c">
    <div class="photo"></div><div class="shade"></div>
    <div class="safe">
      ${logoPlate()}
      <div class="eyebrow">Wir stellen ein · Egelsbach</div>
      <h1>Dreher &amp; Rundschleifer <em>(m/w/d)</em> gesucht</h1>
      ${chips(['Kein Akkord','Freitags 12:50 Feierabend','30 Tage Urlaub'])}
    </div>
    <div class="bar"></div>
  </div>`};
}

/* ---------- Social-Vorschau der Karriereseite (og:image) 1200 x 630 ---------- */
function ogImage(){
  const W = 1200, H = 630;
  return { W, H, html:`<style>${BASE(W,H)}
    .photo{bottom:0;background-image:url('${foto('team-hero')}');background-position:70% 30%}
    .shade{background:linear-gradient(90deg,rgba(21,34,45,.97) 0,rgba(21,34,45,.92) 38%,rgba(21,34,45,.4) 66%,rgba(21,34,45,0) 85%)}
    .inner{position:absolute;left:64px;top:0;bottom:0;width:640px;z-index:4;display:flex;flex-direction:column;justify-content:center}
    .logo{position:relative;align-self:flex-start;margin-bottom:28px}
    .logo img{height:58px}
    h1{font-size:62px;line-height:1.02;margin-top:14px}
    .chips{margin-top:24px}
    .chips span{font-size:21px;padding:9px 16px 9px 12px}
    .chips svg{width:22px;height:22px}
    .eyebrow{font-size:21px}
    .bar{height:10px}
  </style>
  <div class="c">
    <div class="photo"></div><div class="shade"></div>
    <div class="inner">
      ${logoPlate()}
      <div class="eyebrow">Karriere · Egelsbach</div>
      <h1>Dreher &amp; Rundschleifer <em>(m/w/d)</em> gesucht</h1>
      ${chips(['Kein Akkord','Freitags 12:50','30 Tage Urlaub'])}
    </div>
    <div class="bar"></div>
  </div>`};
}

/* ---------- Auftrag ---------- */
const JOBS = [];
for (const fmt of ['4x5', '9x16']) {
  for (const [key, s] of Object.entries(STELLEN)) {
    JOBS.push([`meta-ads/${key}-benefits-${fmt}.png`,    motivA(s, fmt)]);
    JOBS.push([`meta-ads/${key}-kein-akkord-${fmt}.png`, motivB(s, fmt)]);
  }
  JOBS.push([`meta-ads/beide-freitag-1250-${fmt}.png`, motivC(fmt)]);
}
JOBS.push(['facebook/facebook-profilbild-1080x1080.png', fbProfil()]);
JOBS.push(['facebook/facebook-titelbild-1640x856.png',  fbTitel()]);
JOBS.push(['../bilder/og-image.jpg',                     ogImage()]);

const only = process.argv[2];   // optional: nur Dateien, die diesen Text enthalten
mkdirSync(join(HERE, 'meta-ads'), { recursive:true });
mkdirSync(join(HERE, 'facebook'), { recursive:true });

const browser = await chromium.launch();
const page = await browser.newPage({ deviceScaleFactor:1 });
for (const [out, { W, H, html }] of JOBS) {
  if (only && !out.includes(only)) continue;
  writeFileSync(TMP, `<!doctype html><html lang="de"><head><meta charset="utf-8"></head><body>${html}</body></html>`);
  await page.setViewportSize({ width:W, height:H });
  await page.goto('file://' + TMP, { waitUntil:'load' });
  await page.evaluate(() => document.fonts.ready);
  await page.waitForTimeout(150);
  const isJpg = out.endsWith('.jpg');
  await page.screenshot({ path:join(HERE, out), type:isJpg ? 'jpeg' : 'png', quality:isJpg ? 86 : undefined, clip:{ x:0, y:0, width:W, height:H } });
  console.log('✓', out, `${W}×${H}`);
}
await browser.close();
rmSync(TMP, { force:true });
