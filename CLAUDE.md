# Raum Hub: Karte für Claude

Team App der Band Raum Worship: Songs, Parts, Aufgaben, Treffen, Projekte. PWA auf GitHub Pages, API als Cloudflare Worker mit D1. Kein Build Schritt. Öffentliches Repo: keine privaten Mailadressen, Drive IDs, Codes oder unveröffentlichten Songdaten hinein.

## Sparsam lesen
- `app.js` hat rund 190.000 Zeichen (etwa 55.000 Token). Nie ganz lesen. Erst suchen, dann nur den Bereich lesen (Read mit offset und limit).
- Zeilen sind bis 2.000 Zeichen lang: Suchtreffer immer mit `| cut -c1-160` kürzen.
- Abschnitte: `grep -nE '^/\* ?(-----|=====)' app.js worker/worker.js | cut -c1-140`
- Funktion finden: `grep -nE '(function|const|let) NAME\b' app.js worker/worker.js | cut -c1-160`

## Wo was steht
| Thema | Ort |
|---|---|
| Gerüst, CSS, Content Security Policy | `index.html` |
| App Code | `app.js` |
| Entwürfe (Getipptes behalten) | `app.js`, `DR`, `keepFields`, `takeForm` |
| Speichern: Warteschlange, Zusammenführen | `app.js`, `run`, `send`, `merge`, `SRV` |
| Texte Deutsch und Englisch | `app.js`, Abschnitt `i18n` |
| Datenschutzhinweis | `app.js`, `LEGAL` |
| Neu Feed | `app.js`, `loadFeed`, `feedPanel` |
| Seiten | `app.js`, `VIEWS` |
| Detailfenster | `app.js`, `SHEETS` |
| Anmeldung | `app.js`, `renderGate`; Server: Abschnitt `auth` |
| Rechte | App: `canAll`, `canProj`, `canSongs`; Server: `canAll_`, `canProj_`, `need_` |
| Alle Schreibaktionen | `worker/worker.js`, `ACTIONS` |
| Datenbank lesen und schreiben | `worker/worker.js`, Abschnitt `Worker Kern` |
| Push Nachrichten | `worker/worker.js`: `notify_` und `drop_` in den Aktionen, Abschnitt `Push`; `app.js`: Abschnitt `Push Nachrichten`; `sw.js` |
| Lesezugang der Coach App | `worker/worker.js`, `RaumFeed`; App: `#t=<id>` |
| Nur alte Editor Funktionen (Umzug, Rückweg) | `worker/worker.js`, `setup` bis `weeklyBackup` |

Der Worker führt früheren Apps Script Code aus und bildet die Google Dienste nach (`shimSheet_`, `SpreadsheetApp`). Namen mit `_` am Ende sind Server Funktionen.

## Regeln beim Ändern
- Ein Zweig pro Änderung (`claude/<thema>`). Push auf main ist sofort live, nur nach Otis Ja.
- GitHub Actions prüft jeden Zweig (`tests.yml`); der Server geht nur mit grünen Servertests live (`worker.yml`). Vor dem Push auf main müssen die Checks des Zweigs grün sein.
- Bei Änderungen an der App hochzählen: `rwh-vNN` in `sw.js` und `app.js?v=NN` in `index.html` und `sw.js`, überall dieselbe Zahl.
- Keine Inline Skripte und keine `onclick` Attribute: die Content Security Policy blockiert sie.
- IDs und Texte in HTML immer mit `esc()`, Links mit `safeUrl()`.
- `RaumFeed` und `#t=<id>` nie entfernen.
- `PRAYER_CONSENT_V` in `app.js` und `worker/worker.js` gleich halten.
- Booleans in D1 sind Text (`"TRUE"`, `"FALSE"`). Taktarten nie als Datum speichern.
- Vor Design Änderungen fünf Optionen zeigen. Eckige Formen, nur Personenbilder rund.

## Testen
- `WSRC=worker/worker.js node --test --test-reporter=dot tests/raumhub-login-test.mjs`
- `node --test --test-reporter=dot tests/server-22-12.test.mjs`
- `node --test --test-reporter=dot tests/push.test.mjs` (Push: Empfänger, Ruhezeit, Bündeln, Erinnerungen)
- `node --test --test-reporter=dot tests/browser-22-12.test.mjs` (echter Worker Code, erfundene Mitglieder, braucht Playwright, Pfad über `PW`)

Aktueller Stand und Offenes stehen nicht hier, sondern im Projekt OTI HQ: "claude/14-12-2026 raumhub-stand.md". Diese Datei nur ändern, wenn sich der Aufbau ändert.
