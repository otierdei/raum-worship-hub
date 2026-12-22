# Raum Hub: Karte für Claude

Team App der Band Raum Worship: Songs, Parts, Aufgaben, Treffen, Projekte. PWA auf GitHub Pages, API als Cloudflare Worker mit D1. Kein Build Schritt. Öffentliches Repo: keine privaten Mailadressen, Drive IDs, Codes oder unveröffentlichten Songdaten hinein.

`backend-Code.gs` ist eine alte Kopie. Nicht lesen, nicht ändern. Es gilt `worker/worker.js`.

## Sparsam lesen
- `index.html` hat rund 214.000 Zeichen (etwa 60.000 Token). Nie ganz lesen. Erst suchen, dann nur den Bereich lesen (Read mit offset und limit).
- Zeilen sind bis 2.000 Zeichen lang: Suchtreffer immer mit `| cut -c1-160` kürzen.
- Abschnitte: `grep -nE '^/\* ?(-----|=====)' index.html worker/worker.js | cut -c1-140`
- Funktion finden: `grep -nE '(function|const|let) NAME\b' index.html worker/worker.js | cut -c1-160`

## Wo was steht
| Thema | Ort |
|---|---|
| CSS, dann App Code | `index.html` (CSS oben, JavaScript ab Abschnitt `i18n`) |
| Texte Deutsch und Englisch | `index.html`, Abschnitt `i18n` |
| Datenschutzhinweis | `index.html`, `LEGAL` |
| Neu Feed | `index.html`, `loadFeed`, `feedPanel` |
| Seiten | `index.html`, `VIEWS` |
| Detailfenster | `index.html`, `SHEETS` |
| Anmeldung | `index.html`, `renderGate`; Server: Abschnitt `auth` |
| Rechte | App: `canAll`, `canProj`, `canSongs`; Server: `canAll_`, `canProj_`, `need_` |
| Alle Schreibaktionen | `worker/worker.js`, `ACTIONS` |
| Datenbank lesen und schreiben | `worker/worker.js`, Abschnitt `Worker Kern` |
| Lesezugang der Coach App | `worker/worker.js`, `RaumFeed`; App: `#t=<id>` |
| Nur alte Editor Funktionen (Umzug, Rückweg) | `worker/worker.js`, `setup` bis `weeklyBackup` |

Der Worker führt früheren Apps Script Code aus und bildet die Google Dienste nach (`shimSheet_`, `SpreadsheetApp`). Namen mit `_` am Ende sind Server Funktionen.

## Regeln beim Ändern
- Ein Zweig pro Änderung (`claude/<thema>`). Push auf main ist sofort live, nur nach Otis Ja.
- Bei Änderungen an der App `rwh-vNN` in `sw.js` hochzählen.
- `RaumFeed` und `#t=<id>` nie entfernen.
- `PRAYER_CONSENT_V` in `index.html` und `worker/worker.js` gleich halten.
- Booleans in D1 sind Text (`"TRUE"`, `"FALSE"`). Taktarten nie als Datum speichern.
- Vor Design Änderungen fünf Optionen zeigen. Eckige Formen, nur Personenbilder rund.

## Testen
- `WSRC=worker/worker.js node --test --test-reporter=dot tests/raumhub-login-test.mjs`

Aktueller Stand und Offenes stehen nicht hier, sondern im Projekt OTI HQ: "claude/14-12-2026 raumhub-stand.md". Diese Datei nur ändern, wenn sich der Aufbau ändert.
