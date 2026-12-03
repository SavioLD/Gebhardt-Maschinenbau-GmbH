# Gebhardt Maschinenbau – Karriereseite

Recruiting-Landingpage der **Gebhardt Maschinenbau GmbH**, Egelsbach.
Ausgeschriebene Stellen: **Dreher konventionell**, **CNC-Dreher / Zerspanungsmechaniker** und
**Rundschleifer** (m/w/d) – und ausschließlich diese drei. Aufbau 1:1 nach der ALWA-Karriereseite.

Das Briefing nannte „Dreher/Zerspanungsmechaniker“ als eine Stelle; auf Wunsch sind daraus zwei
geworden: **Dreher konventionell** (Briefing-Anforderungen: konventionelle Drehmaschinen,
Lünetten, Mikrometer, optional Zyklenprogrammierung) und **CNC-Dreher / Zerspanungsmechaniker**
(Anforderungen stellentypisch ergänzt, siehe unten – bitte mit dem Kunden abstimmen).

## Inhalt

- `index.html` – die komplette Seite (self-contained, kein Build-Schritt nötig)
- `impressum.html`, `datenschutz.html`, `legal.css` – Rechtstexte (es gibt noch keine Firmenwebsite)
- `bilder/` – Logo und Website-Fotos (siehe `bilder/BILDER-INFO.txt`)
- `creatives/` – Meta-Ads (Kompass-Stil), Facebook-Profil-/Titelbild, Quellfotos und Render-Skripte (siehe unten)
- `fonts/` – selbst gehostete Schriften (Exo 2, Archivo; SIL Open Font License)
- `.nojekyll` – GitHub Pages liefert die Dateien 1:1 aus

## Live schalten (GitHub Pages)

1. Repo-Settings → **Pages** → Source: **Deploy from a branch**, Branch: `main` / `/root`
2. Nach ein paar Minuten unter `https://saviold.github.io/Gebhardt-Maschinenbau-GmbH/` erreichbar

## CI

Es gibt noch keine Website – das CI ist deshalb **direkt aus dem Original-Logo** abgeleitet
und mit dem gewünschten Blaugrau kombiniert. Alles steht im `:root`-Block oben in `index.html`.

| Token | Wert | Herkunft |
|-------|------|----------|
| `--brand` | `#00aeef` | Cyan aus dem Logo (Schriftzug, Linie) |
| `--brand-light` | `#a9dff7` | Hellblau aus dem Logo (großes „G“) |
| `--brand-900` | `#1e2f3d` | Blaugrau (Überschriften, Hero, Footer) |
| `--on-brand` | `#0d2130` | Text auf Cyan (Kontrast) |
| `--f-display` | Exo 2 | technische, kantige Headline – nah am Logo-Schriftzug |
| `--f-body` | Archivo | sachliche Grotesk – nah an „MASCHINENBAU GMBH“ |

Die Schraffur aus dem Logo (`\\\\\\`) taucht als Gestaltungselement auf (Hero-Unterkante,
Stellenkarten, Kicker). Das Logo wird **unverändert** eingesetzt – auf dunklem Grund auf
einer weißen Platte, weil es nur mit weißem Hintergrund vorliegt.

Schriften liegen lokal in `fonts/` – es wird **keine** Verbindung zu Google Fonts aufgebaut.

## Stellen pflegen

Alle Stellen stehen in **einer** Config (`var JOBS` im `<script>` am Seitenende). Sie speist:
Stellenkarten, Stellenauswahl im Formular, **die Screening-Fragen**, Hero-Text bei `?stelle=…`,
FAQ „Voraussetzungen“ und die JobPosting-Structured-Data.

Der Kartenblock **„Das setzen wir voraus“** wird aus den Pflichtfragen erzeugt, **„Schön,
aber kein Muss“** aus den optionalen – die Anzeige verlangt also exakt das, was das Formular prüft.

## Stellen-Deeplinks für die Anzeige

Die Seite textet dann den Hero auf die Stelle, wählt sie vor und **überspringt den
Auswahl-Schritt** (aus 7 Schritten werden 6):

- `…/?stelle=dreher` (auch `konventionell`)
- `…/?stelle=cnc-dreher` (auch `cnc`, `zerspanungsmechaniker`, `zerspaner`)
- `…/?stelle=rundschleifer` (auch `schleifer`)

## Vorfilterung (Screening)

Je Stelle **5 Fragen, eine pro Schritt**, davor die Stellenauswahl (entfällt beim Deeplink),
danach die Kontaktdaten. Kein Lebenslauf-Upload, keine Dateianhänge. Nur berufsbezogene
Fragen (AGG).

**Dreher konventionell**

| # | Frage | Kategorie | Erfüllt bei |
|---|-------|-----------|-------------|
| 1 | Berufserfahrung im Drehen (konventionell, nach der Ausbildung) | **Pflicht** | mehrere Jahre oder 1–2 Jahre – *nicht*: nur Ausbildung, nur CNC / keine |
| 2 | Umgang mit Lünetten (Teile 0,5–2 m) | **Pflicht** | regelmäßig oder einige Male |
| 3 | Messen mit Mikrometer | **Pflicht** | sicher oder schon öfter |
| 4 | Selbstständiges Arbeiten an der Maschine | **Pflicht** | komplett selbstständig oder fragt nur bei ganz Neuem nach |
| 5 | Zyklenprogrammierung | optional | gute Kenntnisse oder Grundkenntnisse |

**CNC-Dreher / Zerspanungsmechaniker** (im Briefing ohne eigene Anforderungen – stellentypisch ergänzt)

| # | Frage | Kategorie | Erfüllt bei |
|---|-------|-----------|-------------|
| 1 | Berufserfahrung an CNC-Drehmaschinen (nach der Ausbildung) | **Pflicht** | mehrere Jahre oder 1–2 Jahre – *nicht*: nur Ausbildung, keine CNC-Erfahrung |
| 2 | Programmieren und Einrichten der Maschine | **Pflicht** | programmiert & richtet ein oder passt Programme an & richtet ein – *nicht*: nur bedienen |
| 3 | Messen mit Mikrometer | **Pflicht** | sicher oder schon öfter |
| 4 | Selbstständiges Arbeiten an der Maschine | **Pflicht** | komplett selbstständig oder fragt nur bei ganz Neuem nach |
| 5 | Erfahrung an konventionellen Drehmaschinen | optional | regelmäßig oder ab und zu |

**Rundschleifer**

| # | Frage | Kategorie | Erfüllt bei |
|---|-------|-----------|-------------|
| 1 | Berufserfahrung im Rundschleifen zwischen Spitzen (Stahl, VA, verchromt) | **Pflicht** | mehrere Jahre oder 1–2 Jahre – *nicht*: nur Ausbildung, kein Rundschleifen |
| 2 | Messen mit Mikrometer **und** Rachenlehre | **Pflicht** | beides sicher |
| 3 | Selbstständiges Arbeiten an der Maschine | **Pflicht** | komplett selbstständig oder fragt nur bei ganz Neuem nach |
| 4 | Richten von Wellen | optional | sicher oder ein paar Mal |
| 5 | Nachzentrieren von Teilen | optional | sicher oder ein paar Mal |

Kundenvorgaben aus dem Briefing zum Arbeitsalltag: **Berufserfahrung ist Pflicht** (reine
Ausbildung reicht nicht) und **selbstständiges Arbeiten ist Pflicht** – die Frage dazu ist für
alle Stellen identisch (`FRAGE_SELBSTSTAENDIG`). Beim Dreher konventionell ist „nur CNC“ ein K.-o.,
weil die Stelle ausdrücklich konventionelles Drehen ist – dafür gibt es die eigene CNC-Stelle.

**Logik**

- **Pflichtfrage nicht erfüllt** → Bewerbung endet sofort mit freundlichem Hinweis, keine
  weiteren Schritte, **kein Lead an die Lead Table**, keine anderen Stellen.
- **Optionale Frage nicht erfüllt** → Bewerber kommt normal weiter; der Wert wird mit
  `nicht erfüllt – …` übertragen, das Feld `nicht_erfuellt` nennt die betroffenen Kriterien.

## Mobile Laufruhe

Beim Schrittwechsel ändern sich ausschließlich Klassen und Texte – **kein** `window.scrollTo`,
**kein** `scrollIntoView`, **kein** `focus()`, kein Reload, kein Hash-Sprung. Der Formular-Inhalt
hat eine feste Mindesthöhe (`--form-min` 502 px / `--form-min-mobile` 488 px, gemessen am
höchsten Schritt), die auch mobil gilt – Fortschrittsbalken und Weiter-Button stehen fest.

Geprüft im Browser (Chromium, Touch-Emulation, echte Finger-Taps an Koordinaten), je Viewport
alle vier Wege (ohne Deeplink → Dreher / → Rundschleifer, beide Deeplinks), von der ersten
Frage bis zur Bestätigung:

| Viewport | scrollY | Kartenhöhe | Weiter-Button | Fortschritt | ganzer Schritt sichtbar |
|----------|---------|------------|---------------|-------------|-------------------------|
| 360 × 640 | konstant | 546 px | fix | fix | ja |
| 375 × 667 | konstant | 546 px | fix | fix | ja |
| 390 × 844 | konstant | 546 px | fix | fix | ja |
| 414 × 896 | konstant | 546 px | fix | fix | ja |

## Lead Table

Jede Stelle hat ihre eigene Kachel (URL beim jeweiligen `JOBS`-Eintrag unter `webhook`):

| Stelle | `tableID` |
|--------|-----------|
| Dreher konventionell (m/w/d) | `6b06be35515fe859a526203b` |
| CNC-Dreher / Zerspanungsmechaniker (m/w/d) | **vorübergehend** dieselbe Kachel wie Dreher – Feld `stelle` unterscheidet |
| Rundschleifer (m/w/d) | `6b06be480d3b4be96c6387cc` |

**Offen:** Für den CNC-Dreher eine eigene Kachel anlegen und deren Webhook-URL beim
`JOBS`-Eintrag `cnc-dreher` unter `webhook` eintragen.

Beide Kacheln gehören zu `customerID 6b06be1dbf4b78e6870d3a0c`. Gesendet wird **nur** bei vollständiger,
qualifizierter Bewerbung. Payload – **jedes Feld genau einmal**, Vor- und Nachname getrennt,
**kein** kombiniertes `name`/`fullname`/`vollstaendiger_name`:

```json
{
  "vorname": "Max",
  "nachname": "Mustermann",
  "telefon": "0151 23456789",
  "email": "max@beispiel.de",
  "stelle": "Dreher konventionell (m/w/d)",
  "erfahrung_drehen": "Mehrjährige Berufserfahrung im konventionellen Drehen",
  "luenetten": "Arbeitet regelmäßig mit Lünetten, auch bei langen Teilen",
  "messen_mikrometer": "Misst sicher mit dem Mikrometer (Alltag)",
  "selbststaendig_arbeiten": "Arbeitet komplett selbstständig",
  "zyklenprogrammierung": "nicht erfüllt – Keine Kenntnisse in Zyklenprogrammierung",
  "nicht_erfuellt": "Zyklenprogrammierung",
  "datum": "25.11.2026",
  "datenschutz": "Ja (Einwilligung mit Absenden, Art. 6 Abs. 1 lit. a DSGVO)",
  "quelle": "Karriere-Landingpage Gebhardt Maschinenbau",
  "seite": "https://…"
}
```

Rundschleifer statt der Dreher-Fragefelder: `erfahrung_rundschleifen`,
`messen_mikrometer_rachenlehre`, `selbststaendig_arbeiten`, `wellen_richten`, `nachzentrieren`.
CNC-Dreher: `erfahrung_cnc_drehen`, `programmieren_einrichten`, `messen_mikrometer`,
`selbststaendig_arbeiten`, `erfahrung_konventionell`.

Die CNC-Stelle wurde **ohne echten Testeintrag** geprüft (Anfrage im Browser abgefangen, damit kein
Test-Lead in der Dreher-Kachel landet): 5 Fragen, K.-o. bei „nur bedienen“, optionale Frage wird
als „nicht erfüllt“ übertragen, Kartenhöhe auf allen Viewports konstant.

Die Kachel stellt kein abrufbares Feldschema bereit; die Feldnamen folgen der Konvention der
bestehenden Anbindungen derselben Agentur (`vorname`, `nachname`, `telefon`, `email` als
Standardfelder, alles Weitere als Zusatzfelder).

**Testeintrag (25.11.2026):** je Kachel eine Bewerbung über das echte Formular – beide mit
HTTP 200 angenommen, Lead-IDs `6b06c3460d3b4be96c6e68cb` (Dreher) und
`6b06c34d0d3b4be96c6e6f11` (Rundschleifer). Nachname „Testeintrag … (bitte löschen)“.

**Testeintrag 2 (nach Umbau auf 5 Fragen):** erneut je Kachel eine Bewerbung über das echte
Formular (Handy-Ansicht) – beide HTTP 200, Lead-IDs `6b119101a76f70b22c0d85b2` (Dreher) und
`6b11910bbea38c2d4f4d9e80` (Rundschleifer), inkl. neuem Feld `selbststaendig_arbeiten`.
Nachname „Testeintrag 2 … (bitte löschen)“. **Alle vier Testeinträge bitte löschen.**

## Bilder

Es gab noch keine Firmenfotos – alle Fotos auf der Seite und in den Creatives sind
**KI-generierte Platzhalter** (dokumentarischer Werkstatt-Look, keine echten Mitarbeiter).
Motiv bewusst eine **kleine, lokale Werkstatt** (niedrige Decke, wenige Maschinen, keine
Kollegen im Hintergrund) – Gebhardt ist ein kleiner Betrieb und soll nicht wie ein Konzern wirken.
Weil die Bilder KI-generiert sind, sind **keine Gesichter zu sehen**: nur Hände an der Maschine,
Personen von hinten oder Werkstatt-Details (Seite, Meta-Ads und Facebook).
Sobald echte Fotos da sind, einfach unter demselben Dateinamen ersetzen (Seite) bzw. in
`creatives/fotos/` tauschen und neu rendern (Creatives). Meta kann KI-Bilder kennzeichnen.

| Datei | Verwendung |
|-------|------------|
| `bilder/hero.jpg` / `hero-m.jpg` | Hero ohne Deeplink (Desktop / Handy) |
| `bilder/hero-dreher.jpg` / `-m.jpg` | Hero bei `?stelle=dreher` |
| `bilder/hero-cnc-dreher.jpg` / `-m.jpg` | Hero bei `?stelle=cnc-dreher` |
| `bilder/hero-rundschleifer.jpg` / `-m.jpg` | Hero bei `?stelle=rundschleifer` |
| `bilder/stelle-dreher.jpg`, `stelle-cnc-dreher.jpg`, `stelle-rundschleifer.jpg` | Foto oben in der Stellenkarte |
| `bilder/team.jpg`, `kleinteile.jpg` | Abschnitt „Arbeitsalltag“ |
| `bilder/og-image.jpg` | Vorschaubild beim Teilen (1200 × 630) |

## Creatives (Meta-Ads & Facebook)

### Meta-Ads – Kompass-Stil, ohne Logo

Farben, Formen und Schrift wie [der-fachkraefte-kompass.com](https://www.der-fachkraefte-kompass.com/)
(dunkles Theme: Navy `#0B1220`, Karten `#121B2C` mit Linie `#26324A` und Akzentkante,
Akzent `#7FA2F0`, Plus Jakarta Sans). **Kein Firmenlogo**, die Benefits stehen im Vordergrund.
Oben in jeder Anzeige steht groß der **Beruf** („Wir suchen“ + z. B. „CNC-Dreher (m/w/d)“ +
Kurzbeschreibung), damit sofort klar ist, welche Stelle gemeint ist.

```bash
node creatives/ads.mjs              # alle 27 Motive
node creatives/ads.mjs freitag      # nur Dateien, deren Name „freitag“ enthält
```

Je Stelle (`dreher-…` → `?stelle=dreher`, `cnc-dreher-…` → `?stelle=cnc-dreher`, `rundschleifer-…` → `?stelle=rundschleifer`),
jeweils `-4x5.png` (Feed, 1080×1350), `-9x16.png` (Story/Reels, 1080×1920) und `-quer.png`
(Querformat 1,91:1, 1800×942 – Feed-Querformat, rechte Spalte, Marketplace, Audience Network):

| Datei | Motiv |
|-------|-------|
| `creatives/meta-ads/{stelle}-paket-…` | „Was du bei uns wirklich bekommst:“ – große Benefit-Karten 12:50 Uhr / 30 Tage / +50 % / Kein Akkord, dazu Weihnachtsgeld, Arbeitskleidung, eigener Arbeitsplatz |
| `creatives/meta-ads/{stelle}-freitag-1250-…` | „Freitag, 12:50 Uhr: Wochenende.“ mit Push-Nachricht „Feierabend“ auf dem Foto (Dreher: Kollege geht von hinten durchs offene Tor, CNC-Dreher und Rundschleifer: Werkstatt-Uhr auf 12:50) |
| `creatives/meta-ads/{stelle}-vergleich-…` | „Kennst du das?“ – Woanders oft vs. Bei uns (Akkord → fester Stundenlohn usw.) |

Die 9:16-Varianten halten oben 270 px und unten 380 px frei (Meta-Story-/Reels-UI); das
Skript prüft das bei jedem Rendern und meldet Überläufe.

### Facebook-Seite & Vorschaubild – CI Gebhardt

```bash
node creatives/build.mjs
```

| Datei | Format | Inhalt |
|-------|--------|--------|
| `creatives/facebook/facebook-profilbild-1080x1080.png` | 1080×1080 | Original-Logo mittig, rund beschnitt-sicher |
| `creatives/facebook/facebook-titelbild-1640x856.png` | 1640×856 | Inhalte im mittleren 1092×616-Bereich, unten rechts frei |
| `bilder/og-image.jpg` | 1200×630 | Vorschaubild beim Teilen der Karriereseite |

## Noch zu prüfen

- **Impressum:** Name der Geschäftsführung fehlt (`[bitte ergänzen]` in `impressum.html`).
- **Firmendaten** (Adresse Jahnstraße 5, Tel. 06103 49310, HRB 32074 AG Offenbach, „seit über
  35 Jahren“, Druckindustrie) stammen aus öffentlichen Verzeichnissen – bitte bestätigen.
- **Datenschutzerklärung** ist ein Mustertext für diese Seite – bitte vom Kunden freigeben lassen.
- Analytics-Snippet am Seitenende wie auf der Referenzseite (`data-website-id="gebhardt_maschinenbau_gmbh"`).
- Es gibt keine E-Mail-Adresse – Kontakt läuft über die Telefonnummer.
- **Fotos** sind KI-Platzhalter – durch echte Fotos aus dem Betrieb ersetzen, sobald vorhanden.
- **CNC-Dreher:** Aufgaben und Anforderungen sind stellentypisch ergänzt (u. a. Programmieren &
  Einrichten als Pflicht) – mit dem Kunden abstimmen; eigene Lead-Table-Kachel fehlt noch.
