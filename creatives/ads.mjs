/* =====================================================================
   META-ADS · Kompass-Stil (ohne Logo)
   ---------------------------------------------------------------------
   Farben und Schrift wie der-fachkraefte-kompass.com (dunkles Theme):
   Navy #0B1220, Flächen #121B2C / #1A2438, Linien #26324A,
   Akzent #7FA2F0 / #9DB8F5, Text #E8ECF2 / #A3AEBF, Plus Jakarta Sans.

     node creatives/ads.mjs              # alle 27 Motive
     node creatives/ads.mjs freitag      # nur Dateien mit „freitag“ im Namen

   Motive (je Stelle)
     paket        Was du bei uns wirklich bekommst – große Benefit-Karten
     freitag-1250 „Freitag, 12:50 Uhr: Wochenende.“ + Push-Nachricht
     vergleich    Woanders oft  vs.  Bei uns
   Formate
     4x5   1080 x 1350  (Feed)
     9x16  1080 x 1920  (Stories/Reels – Inhalte nur zwischen y 270 und
                         y 1540; oben 270 px und unten 380 px bleiben frei)
     quer  1,91 : 1 – gestaltet auf 1200 x 628, ausgegeben als 1800 x 942
           (Feed Querformat, rechte Spalte, Marketplace, Audience Network)
   ===================================================================== */

import { chromium } from '/opt/node-tools/node_modules/playwright/index.mjs';
import { readFileSync, writeFileSync, mkdirSync, rmSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';

const HERE = dirname(fileURLToPath(import.meta.url));
const TMP  = join(HERE, '.render-ads.html');

const K = {
  bg:'#0B1220', fl:'#121B2C', fl2:'#1A2438', line:'#26324A',
  text:'#E8ECF2', text2:'#A3AEBF', akz:'#7FA2F0', akzText:'#9DB8F5',
  akzHell:'#1B2A4A', tief:'#2B59C3', gruen:'#5BD69A', rot:'#F28B82'
};
const FONT = readFileSync(join(HERE, 'fonts', 'plus-jakarta-sans-var.woff2')).toString('base64');
const foto = n => `fotos/${n}.jpg`;

/* ---------- Stellen ---------- */
const STELLEN = {
  dreher: {
    titel:'Dreher', beruf:'Dreher', zusatz:'An konventionellen Drehmaschinen · Egelsbach',
    paketFoto:foto('dreher-hero'),        paketPos:'55% 50%',  paketPos9:'60% 0%',  paketPosQ:'85% 50%', headQ:'left:18px;top:18px',
    freitagFoto:foto('feierabend-tor'),   freitagPos:'50% 62%', freitagPos9:'50% 55%', freitagPosQ:'50% 50%',
    vergleichFoto:foto('team'),           vergleichPos:'50% 12%', vergleichPos9:'50% 20%', vergleichPosQ:'52% 50%'
  },
  'cnc-dreher': {
    titel:'CNC-Dreher', beruf:'CNC-Dreher', zusatz:'Zerspanungsmechaniker · CNC-Drehen · Egelsbach',
    paketFoto:foto('cnc-hero'),           paketPos:'60% 45%',  paketPos9:'62% 0%',  paketPosQ:'62% 50%', headQ:'left:18px;top:18px',
    freitagFoto:foto('feierabend-uhr'),   freitagPos:'50% 24%', freitagPos9:'50% 10%', freitagPosQ:'50% 30%',
    vergleichFoto:foto('team'),           vergleichPos:'50% 12%', vergleichPos9:'50% 20%', vergleichPosQ:'52% 50%'
  },
  rundschleifer: {
    titel:'Rundschleifer', beruf:'Rundschleifer', zusatz:'Walzen &amp; Wellen zwischen Spitzen · Egelsbach',
    paketFoto:foto('rundschleifer-hero'), paketPos:'50% 30%',  paketPos9:'55% 0%',  paketPosQ:'50% 50%', headQ:'left:18px;bottom:18px',
    freitagFoto:foto('feierabend-uhr'),   freitagPos:'50% 24%', freitagPos9:'50% 10%', freitagPosQ:'50% 30%',
    vergleichFoto:foto('team'),           vergleichPos:'50% 12%', vergleichPos9:'50% 20%', vergleichPosQ:'52% 50%'
  }
};

/* ---------- Icons (Linien-Icons, 24er Raster) ---------- */
const I = p => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">${p}</svg>`;
const ICON = {
  clock: I('<circle cx="12" cy="12" r="9.5"/><path d="M12 6.5V12l3.6 2.1"/>'),
  sun:   I('<circle cx="12" cy="12" r="4"/><path d="M12 2.5v2M12 19.5v2M4.6 4.6 6 6M18 18l1.4 1.4M2.5 12h2M19.5 12h2M4.6 19.4 6 18M18 6l1.4-1.4"/>'),
  pct:   I('<path d="M19 5 5 19"/><circle cx="6.5" cy="6.5" r="2.5"/><circle cx="17.5" cy="17.5" r="2.5"/>'),
  ban:   I('<circle cx="12" cy="12" r="9.5"/><path d="m5.3 5.3 13.4 13.4"/>'),
  check: I('<path d="M20 6 9 17l-5-5"/>'),
  x:     I('<path d="M18 6 6 18M6 6l12 12"/>'),
  arrow: I('<path d="M5 12h14"/><path d="m12 5 7 7-7 7"/>')
};

/* ---------- Bausteine ---------- */
const rings = (cx, cy, r0 = 260, n = 5, step = 150) =>
  `<svg class="rings" width="100%" height="100%">${Array.from({ length:n }, (_, i) =>
    `<circle cx="${cx}" cy="${cy}" r="${r0 + i * step}" fill="none" stroke="rgba(127,162,240,${(.16 - i * .022).toFixed(3)})" stroke-width="2"/>`).join('')}</svg>`;
const pill = t => `<div class="pill"><i></i>${t}</div>`;
/* Berufs-Kopf: macht auf einen Blick klar, welcher Beruf gesucht wird */
const jobHead = (s, cls = '') => `<div class="jobhead ${cls}"><small><i></i>Wir suchen · Vollzeit · Kleines Team</small>
  <b class="fit">${s.beruf}<em> (m/w/d)</em></b><span>${s.zusatz}</span></div>`;
const cta = () => `<div class="cta-wrap">
  <div class="btn">Jetzt in 60 Sek. bewerben ${ICON.arrow}</div>
  <div class="checks"><span>${ICON.check}Ohne Lebenslauf</span><span>${ICON.check}Ohne Anschreiben</span></div>
</div>`;

/* ---------- Grund-CSS ---------- */
const BASE = (W, H) => `
@font-face{font-family:"PJS";src:url(data:font/woff2;base64,${FONT}) format("woff2");font-weight:400 800;font-display:block}
*{margin:0;padding:0;box-sizing:border-box}
html,body{width:${W}px;height:${H}px;overflow:hidden;background:${K.bg}}
body{font-family:"PJS",sans-serif;color:${K.text};-webkit-font-smoothing:antialiased;font-feature-settings:"ss01"}
.c{position:relative;width:${W}px;height:${H}px;overflow:hidden;background:radial-gradient(120% 70% at 85% 0%,#14203a 0,${K.bg} 60%)}
.rings{position:absolute;inset:0;z-index:0}
.col{position:absolute;left:60px;right:60px;z-index:2;display:flex;flex-direction:column}
.pill{align-self:flex-start;display:inline-flex;align-items:center;gap:14px;border:2px solid rgba(127,162,240,.32);background:rgba(18,27,44,.7);border-radius:999px;padding:12px 24px 12px 20px;font-size:21px;font-weight:700;letter-spacing:.14em;text-transform:uppercase;color:${K.akzText}}
.pill i{width:11px;height:11px;border-radius:50%;background:${K.akz}}
h1{font-weight:800;letter-spacing:-.035em;line-height:1.02;color:#fff}
h1 em{font-style:normal;color:${K.akz}}
.sub{font-size:30px;line-height:1.38;color:${K.text2};font-weight:500;letter-spacing:-.005em}
.sub b{color:${K.text};font-weight:700}
.photo{position:relative;flex:1 1 auto;min-height:200px;border-radius:30px}
.photo .img{position:absolute;inset:0;border-radius:30px;background-size:cover;background-repeat:no-repeat;overflow:hidden}
.photo .img::after{content:"";position:absolute;inset:0;border-radius:30px;background:linear-gradient(180deg,rgba(11,18,32,.18) 0,rgba(11,18,32,0) 30%,rgba(11,18,32,0) 70%,rgba(11,18,32,.35) 100%)}
.photo::before{content:"";position:absolute;inset:0;transform:translate(16px,16px);border:2px solid rgba(127,162,240,.38);border-radius:32px}
.chip{position:absolute;z-index:3;display:flex;align-items:center;gap:18px;background:rgba(11,18,32,.9);border:2px solid ${K.line};border-radius:18px;padding:16px 24px 16px 22px;box-shadow:0 20px 50px rgba(0,0,0,.4)}
.chip i{width:16px;height:16px;border-radius:50%;background:${K.gruen};box-shadow:0 0 0 7px rgba(91,214,154,.2);flex:none}
.chip small{display:block;font-size:17px;font-weight:800;letter-spacing:.14em;text-transform:uppercase;color:${K.akzText}}
.chip b{display:block;margin-top:4px;font-size:28px;font-weight:700;color:#fff;letter-spacing:-.01em;white-space:nowrap}
.card{position:relative;background:${K.fl};border:2px solid ${K.line};border-radius:22px;overflow:hidden}
.card::before{content:"";position:absolute;left:0;top:0;bottom:0;width:6px;background:${K.akz}}
.ico{display:grid;place-items:center;border-radius:14px;background:${K.akzHell};color:${K.akz}}
.ico svg{width:56%;height:56%}
.cta-wrap{display:flex;flex-direction:column;gap:18px}
.btn{display:flex;align-items:center;justify-content:center;gap:18px;height:104px;border-radius:18px;background:${K.akz};color:${K.bg};font-size:40px;font-weight:800;letter-spacing:-.02em;box-shadow:0 22px 50px rgba(127,162,240,.28)}
.btn svg{width:40px;height:40px;stroke-width:2.8}
.checks{display:flex;justify-content:center;gap:34px;font-size:24px;font-weight:600;color:${K.text2}}
.checks span{display:inline-flex;align-items:center;gap:10px}
.checks svg{width:26px;height:26px;padding:4px;border-radius:50%;background:${K.akzHell};color:${K.akz};stroke-width:3.4}
.fit{white-space:nowrap}
.jobhead{position:relative;z-index:3;display:flex;flex-direction:column;gap:6px;background:rgba(11,18,32,.9);border:2px solid ${K.line};border-radius:22px;padding:16px 26px 17px 34px;overflow:hidden;box-shadow:0 20px 50px rgba(0,0,0,.35)}
.jobhead::before{content:"";position:absolute;left:0;top:0;bottom:0;width:8px;background:${K.akz}}
.jobhead small{display:flex;align-items:center;gap:12px;font-size:17px;font-weight:800;letter-spacing:.14em;text-transform:uppercase;color:${K.akzText}}
.jobhead small i{width:11px;height:11px;border-radius:50%;background:${K.gruen};box-shadow:0 0 0 5px rgba(91,214,154,.2);flex:none}
.jobhead b{display:block;font-size:58px;font-weight:800;letter-spacing:-.035em;line-height:1.04;color:#fff}
.jobhead b em{font-style:normal;color:${K.akz}}
.jobhead span{font-size:23px;font-weight:600;color:${K.text2};white-space:nowrap}
.photo.under{margin-top:24px}
.col > :not(.photo):not(.spacer){flex-shrink:0}
`;

/* Story: Foto läuft oben randlos aus (dekorativ, darf unter die Story-Leiste),
   alle Inhalte liegen zwischen y 270 und y 1540. */
const storyPhoto = (src, pos, h, top = 0) => `<div class="sphoto${top ? ' offset' : ''}" data-top="${top}" style="top:${top}px;height:${h}px;background-image:url('${src}');background-position:${pos}"></div>`;
const STORY_CSS = `
.sphoto{position:absolute;left:0;right:0;top:0;z-index:1;background-size:cover;background-repeat:no-repeat;-webkit-mask-image:linear-gradient(180deg,#000 0,#000 58%,transparent 100%)}
.sphoto::after{content:"";position:absolute;inset:0;background:linear-gradient(180deg,rgba(11,18,32,.45) 0,rgba(11,18,32,0) 22%)}
.spacer{position:relative;flex:1 1 auto;display:flex;flex-direction:column;justify-content:flex-end;gap:22px;padding-bottom:34px}
.spacer .notif{position:relative !important;left:0 !important;bottom:auto !important}
.sphoto.offset{-webkit-mask-image:linear-gradient(180deg,transparent 0,#000 110px,#000 60%,transparent 100%)}
.sphoto.offset::after{display:none}
`;

/* ---------- Motiv 1: Paket ---------- */
function paket(s, fmt){
  const story = fmt === '9x16';
  const W = 1080, H = story ? 1920 : 1350;
  const top = story ? 270 : 56, bottom = story ? 380 : 50;
  const card = (ico, val, unit, label) => `<div class="card big">
      <div class="ico">${ICON[ico]}</div>
      <div class="val fit">${val}${unit ? `<small>${unit}</small>` : ''}</div>
      <div class="lab">${label}</div>
    </div>`;
  return { W, H, html:`<style>${BASE(W,H)}${story ? STORY_CSS : ''}
    .col{top:${top}px;bottom:${bottom}px}
    .photo .img{background-image:url('${s.paketFoto}');background-position:${s.paketPos}}
    h1{font-size:${story ? 88 : 68}px;margin-top:${story ? 0 : 34}px}
    .photo{min-height:${story ? 200 : 160}px}
    .grid{display:grid;grid-template-columns:1fr 1fr;gap:16px;margin-top:${story ? 36 : 32}px}
    .card.big{padding:${story ? 26 : 18}px 26px ${story ? 26 : 18}px 34px;min-height:${story ? 190 : 150}px}
    .card.big .ico{position:absolute;right:22px;top:22px;width:58px;height:58px}
    .val{font-size:${story ? 84 : 78}px;font-weight:800;letter-spacing:-.04em;line-height:1;color:#fff;max-width:100%;padding-right:62px}
    .val small{font-size:.5em;font-weight:800;letter-spacing:-.01em;color:${K.akz};margin-left:10px}
    .lab{margin-top:12px;font-size:26px;font-weight:600;line-height:1.25;color:${K.text2}}
    .extras{display:flex;flex-wrap:wrap;gap:12px;margin-top:22px}
    .extras{flex-wrap:nowrap !important;justify-content:space-between}
    .extras span{display:inline-flex;align-items:center;gap:9px;background:${K.fl};border:2px solid ${K.line};border-radius:999px;padding:10px 18px 10px 12px;font-size:22.5px;font-weight:700;color:${K.text};white-space:nowrap}
    .extras svg{width:30px;height:30px;padding:5px;border-radius:50%;background:${K.akzHell};color:${K.akz};stroke-width:3.4}
    .cta-wrap{margin-top:${story ? 40 : 30}px}
  </style>
  <div class="c">
    ${rings(980, story ? 1300 : 1050)}
    ${story ? storyPhoto(s.paketFoto, s.paketPos9, 900) : ''}
    <div class="col">
      ${story ? `<div class="spacer">${jobHead(s)}</div>` : `${jobHead(s)}<div class="photo under"><div class="img"></div></div>`}
      <h1>Was du bei uns<br><em>wirklich bekommst:</em></h1>
      <div class="grid">
        ${card('clock', '12:50', 'Uhr', 'Freitags Feierabend –<br>jede Woche')}
        ${card('sun',   '30',    'Tage', 'Urlaub im Jahr')}
        ${card('pct',   '+50',   '%',    'Zuschlag auf dein<br>Urlaubsgeld')}
        ${card('ban',   'Kein Akkord', '', 'Fester Stundenlohn,<br>kein Zeitdruck')}
      </div>
      <div class="extras">
        <span>${ICON.check}Weihnachtsgeld</span>
        <span>${ICON.check}Arbeitskleidung gestellt</span>
        <span>${ICON.check}Eigener Arbeitsplatz</span>
      </div>
      ${cta()}
    </div>
  </div>`};
}

/* ---------- Motiv 2: Freitag 12:50 ---------- */
function freitag(s, fmt){
  const story = fmt === '9x16';
  const W = 1080, H = story ? 1920 : 1350;
  const top = story ? 270 : 56, bottom = story ? 380 : 50;
  const notif = `<div class="notif">
      <div class="ico n">${ICON.clock}</div>
      <div class="nt"><div class="nh"><b>Freitag · 12:50 Uhr</b><span>jetzt</span></div>
      <p>Feierabend. Ab ins Wochenende!</p></div>
    </div>`;
  const mini = (val, unit, lab) => `<div class="card mini"><div class="val fit">${val}${unit ? `<small>${unit}</small>` : ''}</div><div class="lab">${lab}</div></div>`;
  return { W, H, html:`<style>${BASE(W,H)}${story ? STORY_CSS : ''}
    .col{top:${top}px;bottom:${bottom}px}
    .photo .img{background-image:url('${s.freitagFoto}');background-position:${s.freitagPos}}
    .notif{position:absolute;z-index:3;left:${story ? 0 : -22}px;bottom:${story ? 34 : -34}px;width:${story ? 720 : 700}px;display:flex;align-items:center;gap:22px;background:#fff;border-radius:26px;padding:22px 28px 22px 22px;box-shadow:0 26px 60px rgba(0,0,0,.45)}
    .ico.n{width:78px;height:78px;border-radius:18px;background:${K.tief};color:#fff;flex:none}
    .nt{flex:1}
    .nh{display:flex;align-items:baseline;justify-content:space-between}
    .nh b{font-size:31px;font-weight:800;color:#0F1B2D;letter-spacing:-.015em}
    .nh span{font-size:20px;font-weight:600;color:#8A94A6}
    .nt p{margin-top:4px;font-size:25px;font-weight:600;color:#4A5568}
    h1{font-size:${story ? 100 : 88}px;margin-top:${story ? 0 : 64}px;line-height:1}
    .sub{margin-top:22px}
    .row{display:grid;grid-template-columns:1fr 1fr 1fr;gap:14px;margin-top:30px}
    .card.mini{padding:22px 18px 20px 28px}
    .card.mini .val{font-size:56px;font-weight:800;letter-spacing:-.04em;line-height:1;color:#fff}
    .card.mini .val small{font-size:.52em;color:${K.akz};margin-left:6px;letter-spacing:-.01em}
    .card.mini .lab{margin-top:10px;font-size:23px;font-weight:600;line-height:1.22;color:${K.text2}}
    .cta-wrap{margin-top:${story ? 38 : 30}px}
  </style>
  <div class="c">
    ${rings(1000, story ? 1250 : 980)}
    ${story ? storyPhoto(s.freitagFoto, s.freitagPos9, 980) : ''}
    <div class="col">
      ${story ? `<div class="spacer">${jobHead(s)}${notif}</div>` : `${jobHead(s)}<div class="photo under"><div class="img"></div>${notif}</div>`}
      <h1>Freitag, 12:50 Uhr:<br><em>Wochenende.</em></h1>
      <div class="sub">Jede Woche – im kleinen Team in Egelsbach.<br>Und das ist noch nicht alles:</div>
      <div class="row">
        ${mini('30', 'Tage', 'Urlaub')}
        ${mini('+50', '%', 'Urlaubsgeld-<br>Zuschlag')}
        ${mini('Kein', 'Akkord', 'Fester<br>Stundenlohn')}
      </div>
      ${cta()}
    </div>
  </div>`};
}

/* ---------- Motiv 3: Vergleich ---------- */
function vergleich(s, fmt){
  const story = fmt === '9x16';
  const W = 1080, H = story ? 1920 : 1350;
  const top = story ? 270 : 56, bottom = story ? 380 : 50;
  const rows = [
    ['Akkord &amp; Stückzahl-Druck', 'Fester Stundenlohn'],
    ['Freitags bis 16 Uhr',          'Freitags 12:50 Feierabend'],
    ['Urlaub auf Minimum',           '30 Tage + 50 % Urlaubsgeld'],
    ['Ständig andere Maschine',      'Dein eigener Arbeitsplatz'],
    ['Du bist nur eine Nummer',      'Kleines Team, Chef täglich da']
  ];
  return { W, H, html:`<style>${BASE(W,H)}${story ? STORY_CSS : ''}
    .col{top:${top}px;bottom:${bottom}px}
    .photo{flex:${story ? '1 1 auto' : '0 0 160px'};min-height:0}
    .photo .img{background-image:url('${s.vergleichFoto}');background-position:${s.vergleichPos}}
    .pill{margin-top:${story ? 0 : 26}px}
    h1{font-size:${story ? 80 : 62}px;margin-top:${story ? 22 : 14}px;line-height:1.04}
    .tab{margin-top:${story ? 34 : 28}px;background:${K.fl};border:2px solid ${K.line};border-radius:24px;overflow:hidden;position:relative}
    .tab::after{content:"";position:absolute;top:0;bottom:0;right:0;width:56%;background:${K.akzHell};z-index:0}
    .tr{position:relative;z-index:1;display:grid;grid-template-columns:44% 56%;border-top:2px solid ${K.line}}
    .tr.h{border-top:0}
    .tr > div{display:flex;align-items:center;gap:14px;padding:${story ? 22 : 15}px 22px}
    .tr.h > div{padding:18px 22px;font-size:19px;font-weight:800;letter-spacing:.14em;text-transform:uppercase}
    .tr.h .l{color:${K.text2}}
    .tr.h .r{color:${K.akzText}}
    .l{font-size:25px;font-weight:600;color:#7E8AA0;line-height:1.2}
    .r{font-size:28px;font-weight:800;color:#fff;letter-spacing:-.015em;line-height:1.18}
    .l svg{width:28px;height:28px;flex:none;color:${K.rot};opacity:.75;stroke-width:3}
    .r svg{width:34px;height:34px;flex:none;padding:6px;border-radius:50%;background:${K.akz};color:${K.bg};stroke-width:3.6}
    .cta-wrap{margin-top:${story ? 38 : 30}px}
  </style>
  <div class="c">
    ${rings(1000, story ? 1250 : 1050)}
    ${story ? storyPhoto(s.vergleichFoto, s.vergleichPos9, 500, 0) : ''}
    <div class="col">
      ${story ? `<div class="spacer">${jobHead(s)}</div>` : `${jobHead(s)}<div class="photo under"><div class="img"></div></div>`}
      ${pill('Kennst du das?')}
      <h1>Akkord, Druck und<br>freitags bis 16 Uhr?<br><em>Bei uns nicht.</em></h1>
      <div class="tab">
        <div class="tr h"><div class="l">Woanders oft</div><div class="r">Bei uns als ${s.titel}</div></div>
        ${rows.map(([a, b]) => `<div class="tr"><div class="l">${ICON.x}${a}</div><div class="r">${ICON.check}${b}</div></div>`).join('')}
      </div>
      ${cta()}
    </div>
  </div>`};
}

/* ---------- Querformat 1,91 : 1 (alle Motive) ----------
   Links das Foto über die volle Höhe, rechts die Inhalte. */
const QW = 1200, QH = 628;
const QUER_CSS = pw => `
.q{position:absolute;inset:0;z-index:2;display:flex;align-items:stretch;padding:28px 0 28px 28px}
.q .photo{flex:0 0 ${pw}px;min-height:0;border-radius:22px}
.q .photo .img,.q .photo .img::after{border-radius:22px}
.q .photo::before{transform:translate(10px,10px);border-radius:24px}
.q .col{position:relative;left:auto;right:auto;top:auto;bottom:auto;flex:1 1 auto;min-width:0;justify-content:center;padding:4px 40px 4px 46px}
.jobhead.jq{position:absolute;max-width:calc(100% - 36px);gap:3px;padding:12px 18px 13px 24px;border-radius:15px}
.jobhead.jq::before{width:6px}
.jobhead.jq small{font-size:11px;gap:9px}
.jobhead.jq small i{width:8px;height:8px;box-shadow:0 0 0 4px rgba(91,214,154,.2)}
.jobhead.jq b{font-size:36px}
.jobhead.jq span{white-space:normal;line-height:1.3}
.jobhead.jq span{font-size:15px}
.q .card{border-radius:16px}
.q .card::before{width:5px}
.q .val small{font-weight:800;letter-spacing:-.01em;color:${K.akz}}
.q .cta-wrap{gap:10px;margin-top:20px}
.q .btn{height:62px;border-radius:14px;font-size:26px;gap:12px;box-shadow:0 14px 34px rgba(127,162,240,.26)}
.q .btn svg{width:26px;height:26px}
.q .checks{font-size:17px;gap:24px}
.q .checks span{gap:8px}
.q .checks svg{width:20px;height:20px;padding:3px}
`;
function quer(s, motiv){
  if (motiv === 'paket') {
    const card = (ico, val, unit, label) => `<div class="card big"><div class="ico">${ICON[ico]}</div>
      <div class="val fit">${val}${unit ? `<small>${unit}</small>` : ''}</div><div class="lab">${label}</div></div>`;
    return { W:QW, H:QH, scale:1.5, html:`<style>${BASE(QW, QH)}${QUER_CSS(470)}
      .photo .img{background-image:url('${s.paketFoto}');background-position:${s.paketPosQ}}
      .photo .jobhead{${s.headQ}}
      h1{font-size:48px}
      .grid{display:grid;grid-template-columns:1fr 1fr;gap:12px;margin-top:18px}
      .card.big{padding:16px 14px 15px 24px}
      .card.big .ico{position:absolute;right:14px;top:14px;width:40px;height:40px;border-radius:10px}
      .val{font-size:46px;font-weight:800;letter-spacing:-.04em;line-height:1;color:#fff;padding-right:44px}
      .val small{font-size:.5em;margin-left:7px}
      .lab{margin-top:8px;font-size:20px;font-weight:600;line-height:1.2;color:${K.text2}}
      .extras{display:flex;gap:10px;margin-top:14px}
      .extras span{display:inline-flex;align-items:center;gap:8px;background:${K.fl};border:2px solid ${K.line};border-radius:999px;padding:7px 15px 7px 9px;font-size:18px;font-weight:700;color:${K.text};white-space:nowrap}
      .extras svg{width:24px;height:24px;padding:4px;border-radius:50%;background:${K.akzHell};color:${K.akz};stroke-width:3.4}
    </style>
    <div class="c">${rings(1120, 600, 150, 5, 110)}
      <div class="q">
        <div class="photo"><div class="img"></div>${jobHead(s, 'jq')}</div>
        <div class="col">
          <h1>Was du bei uns<br><em>wirklich bekommst:</em></h1>
          <div class="grid">
            ${card('clock', '12:50', 'Uhr', 'Freitags Feierabend')}
            ${card('sun',   '30',    'Tage', 'Urlaub im Jahr')}
            ${card('pct',   '+50',   '%',    'Zuschlag Urlaubsgeld')}
            ${card('ban',   'Kein Akkord', '', 'Fester Stundenlohn')}
          </div>
          <div class="extras"><span>${ICON.check}Weihnachtsgeld</span><span>${ICON.check}Eigener Arbeitsplatz</span></div>
          ${cta()}
        </div>
      </div>
    </div>`};
  }
  if (motiv === 'freitag') {
    const mini = (val, unit, lab) => `<div class="card mini"><div class="val fit">${val}${unit ? `<small>${unit}</small>` : ''}</div><div class="lab">${lab}</div></div>`;
    return { W:QW, H:QH, scale:1.5, html:`<style>${BASE(QW, QH)}${QUER_CSS(500)}
      .photo .img{background-image:url('${s.freitagFoto}');background-position:${s.freitagPosQ}}
      .photo .jobhead{left:18px;top:18px}
      .notif{position:absolute;z-index:3;left:18px;right:18px;bottom:18px;display:flex;align-items:center;gap:14px;background:#fff;border-radius:18px;padding:14px 18px 14px 14px;box-shadow:0 18px 44px rgba(0,0,0,.45)}
      .ico.n{width:52px;height:52px;border-radius:13px;background:${K.tief};color:#fff;flex:none}
      .nt{flex:1}
      .nh{display:flex;align-items:baseline;justify-content:space-between}
      .nh b{font-size:22px;font-weight:800;color:#0F1B2D;letter-spacing:-.015em}
      .nh span{font-size:15px;font-weight:600;color:#8A94A6}
      .nt p{margin-top:2px;font-size:18px;font-weight:600;color:#4A5568}
      h1{font-size:62px;line-height:1.02}
      h1 .fit{display:block}
      .sub{font-size:21px;margin-top:14px}
      .row{display:grid;grid-template-columns:1fr 1fr 1fr;gap:10px;margin-top:18px}
      .card.mini{padding:14px 12px 13px 20px}
      .card.mini .val{font-size:38px;font-weight:800;letter-spacing:-.04em;line-height:1;color:#fff}
      .card.mini .val small{font-size:.52em;margin-left:5px}
      .card.mini .lab{margin-top:6px;font-size:18px;font-weight:600;line-height:1.22;color:${K.text2}}
    </style>
    <div class="c">${rings(1120, 600, 150, 5, 110)}
      <div class="q">
        <div class="photo"><div class="img"></div>
          ${jobHead(s, 'jq')}
          <div class="notif"><div class="ico n">${ICON.clock}</div>
            <div class="nt"><div class="nh"><b>Freitag · 12:50 Uhr</b><span>jetzt</span></div><p>Feierabend. Ab ins Wochenende!</p></div></div>
        </div>
        <div class="col">
          <h1><span class="fit">Freitag, 12:50 Uhr:</span><em class="fit">Wochenende.</em></h1>
          <div class="sub">Jede Woche – im kleinen Team in Egelsbach. Und das ist noch nicht alles:</div>
          <div class="row">
            ${mini('30', 'Tage', 'Urlaub')}
            ${mini('+50', '%', 'Urlaubsgeld-<br>Zuschlag')}
            ${mini('Kein', 'Akkord', 'Fester<br>Stundenlohn')}
          </div>
          ${cta()}
        </div>
      </div>
    </div>`};
  }
  const rows = [
    ['Akkord &amp; Stückzahl-Druck', 'Fester Stundenlohn'],
    ['Freitags bis 16 Uhr',          'Freitags 12:50 Feierabend'],
    ['Urlaub auf Minimum',           '30 Tage + 50 % Urlaubsgeld'],
    ['Ständig andere Maschine',      'Dein eigener Arbeitsplatz'],
    ['Du bist nur eine Nummer',      'Kleines Team, Chef täglich da']
  ];
  return { W:QW, H:QH, scale:1.5, html:`<style>${BASE(QW, QH)}${QUER_CSS(400)}
    .photo .img{background-image:url('${s.vergleichFoto}');background-position:${s.vergleichPosQ}}
    .photo .jobhead{left:18px;bottom:18px}
    .pill{font-size:14px;padding:7px 15px 7px 13px;gap:10px}
    .pill i{width:8px;height:8px}
    h1{font-size:42px;line-height:1.04;margin-top:14px}
    .tab{margin-top:16px;background:${K.fl};border:2px solid ${K.line};border-radius:16px;overflow:hidden;position:relative}
    .tab::after{content:"";position:absolute;top:0;bottom:0;right:0;width:56%;background:${K.akzHell};z-index:0}
    .tr{position:relative;z-index:1;display:grid;grid-template-columns:44% 56%;border-top:2px solid ${K.line}}
    .tr.h{border-top:0}
    .tr > div{display:flex;align-items:center;gap:10px;padding:9px 14px}
    .tr.h > div{padding:9px 14px;font-size:13px;font-weight:800;letter-spacing:.14em;text-transform:uppercase}
    .tr.h .l{color:${K.text2}}
    .tr.h .r{color:${K.akzText}}
    .l{font-size:18px;font-weight:600;color:#7E8AA0;line-height:1.2;white-space:nowrap}
    .r{font-size:20px;font-weight:800;color:#fff;letter-spacing:-.015em;line-height:1.18;white-space:nowrap}
    .l svg{width:19px;height:19px;flex:none;color:${K.rot};opacity:.75;stroke-width:3}
    .r svg{width:24px;height:24px;flex:none;padding:4px;border-radius:50%;background:${K.akz};color:${K.bg};stroke-width:3.6}
  </style>
  <div class="c">${rings(1120, 600, 150, 5, 110)}
    <div class="q">
      <div class="photo"><div class="img"></div>${jobHead(s, 'jq')}</div>
      <div class="col">
        ${pill('Kennst du das?')}
        <h1>Akkord, Druck und<br>freitags bis 16 Uhr?<br><em>Bei uns nicht.</em></h1>
        <div class="tab">
          <div class="tr h"><div class="l">Woanders oft</div><div class="r">Bei uns als ${s.titel}</div></div>
          ${rows.map(([a, b]) => `<div class="tr"><div class="l">${ICON.x}${a}</div><div class="r">${ICON.check}${b}</div></div>`).join('')}
        </div>
        ${cta()}
      </div>
    </div>
  </div>`};
}

/* ---------- Auftrag ---------- */
const JOBS = [];
for (const [key, s] of Object.entries(STELLEN)) {
  for (const fmt of ['4x5', '9x16']) {
    JOBS.push([`meta-ads/${key}-paket-${fmt}.png`,        paket(s, fmt)]);
    JOBS.push([`meta-ads/${key}-freitag-1250-${fmt}.png`, freitag(s, fmt)]);
    JOBS.push([`meta-ads/${key}-vergleich-${fmt}.png`,    vergleich(s, fmt)]);
  }
  JOBS.push([`meta-ads/${key}-paket-quer.png`,        quer(s, 'paket')]);
  JOBS.push([`meta-ads/${key}-freitag-1250-quer.png`, quer(s, 'freitag')]);
  JOBS.push([`meta-ads/${key}-vergleich-quer.png`,    quer(s, 'vergleich')]);
}

/* Texte mit .fit schrumpfen, bis sie in ihre Box passen (keine Umbrüche, kein Überlauf) */
const FIT = `<script>
document.fonts.ready.then(() => {
  const over = el => {
    const cs = getComputedStyle(el), r = document.createRange(); r.selectNodeContents(el);
    return r.getBoundingClientRect().width > el.clientWidth - parseFloat(cs.paddingLeft) - parseFloat(cs.paddingRight) + 1;
  };
  document.querySelectorAll('.fit').forEach(el => {
    let fs = parseFloat(getComputedStyle(el).fontSize);
    while (over(el) && fs > 20) { fs -= 1; el.style.fontSize = fs + 'px'; }
  });
  const sp = document.querySelector('.spacer'), ph = document.querySelector('.sphoto');
  if (sp && ph) {
    ph.style.height = Math.round(sp.getBoundingClientRect().bottom + 40 - (+ph.dataset.top || 0)) + 'px';
    if (ph.dataset.size) ph.style.backgroundSize = ph.dataset.size;
  }
  document.body.dataset.ready = '1';
});
</script>`;

const only = process.argv[2];
mkdirSync(join(HERE, 'meta-ads'), { recursive:true });
const browser = await chromium.launch();
const pages = { 1:await browser.newPage({ deviceScaleFactor:1 }), 1.5:await browser.newPage({ deviceScaleFactor:1.5 }) };
for (const [out, { W, H, html, scale = 1 }] of JOBS) {
  if (only && !out.includes(only)) continue;
  const page = pages[scale];
  writeFileSync(TMP, `<!doctype html><html lang="de"><head><meta charset="utf-8"></head><body>${html}${FIT}</body></html>`);
  await page.setViewportSize({ width:W, height:H });
  await page.goto('file://' + TMP, { waitUntil:'load' });
  await page.waitForSelector('body[data-ready="1"]');
  await page.waitForTimeout(150);
  /* Kontrolle: nichts darf über den Rand laufen, Story-Inhalte nur zwischen 270 und 1540 */
  const issues = await page.evaluate(([W, H, story]) => {
    const bad = [];
    document.querySelectorAll('.col *').forEach(el => {
      const r = el.getBoundingClientRect();
      if (!r.width || !r.height) return;
      if (r.left < -1 || r.top < -1 || r.right > W + 1 || r.bottom > H + 1) bad.push(el.className + ' außerhalb');
      const pa = el.parentElement.getBoundingClientRect();
      if (el.closest('.tab') && r.right > pa.right + 1) bad.push(el.className + ' Zelle zu schmal');
      if (story && (r.top < 269 || r.bottom > 1541)) bad.push(el.className + ` Story-Zone ${Math.round(r.top)}–${Math.round(r.bottom)}`);
      if (el.classList.contains('fit')) { const cs = getComputedStyle(el), rg = document.createRange(); rg.selectNodeContents(el);
        if (rg.getBoundingClientRect().width > el.clientWidth - parseFloat(cs.paddingLeft) - parseFloat(cs.paddingRight) + 1) bad.push('fit überläuft'); }
    });
    const p = document.querySelector('.photo');
    if (p && p.getBoundingClientRect().height < 150) bad.push('Foto zu klein: ' + Math.round(p.getBoundingClientRect().height));
    return [...new Set(bad)];
  }, [W, H, H === 1920]);
  await page.screenshot({ path:join(HERE, out), type:'png', clip:{ x:0, y:0, width:W, height:H } });
  console.log(issues.length ? '⚠' : '✓', out, `${W * scale}×${H * scale}`, issues.join(' | '));
}
await browser.close();
rmSync(TMP, { force:true });
