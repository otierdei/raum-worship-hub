# Raum Worship Hub

Team App von Raum Worship: Songs, Parts, Aufgaben, Creative Sessions, Projekte, Ideen.

* `index.html` (Gerüst und Stil), `app.js` (Logik), `manifest.webmanifest`, `sw.js`, Icons: die App (statische PWA auf GitHub Pages). Bei jeder Änderung `rwh-vNN` in `sw.js` und `app.js?v=NN` in `index.html` und `sw.js` gemeinsam hochzählen.
* `worker/worker.js`: das Backend (Cloudflare Worker mit Datenbank D1).
* `backend-Code.gs`: alte Kopie des früheren Google Backends, nicht mehr in Betrieb.
* `tests/`: `WSRC=worker/worker.js node --test tests/raumhub-login-test.mjs`, `node --test tests/server-22-12.test.mjs`, `node --test tests/browser-22-12.test.mjs` (Browser Tests brauchen Playwright, Pfad über `PW`).

Der Code ist öffentlich, die Daten nicht. Ohne persönlichen Code aus einer Einladung liefert das Backend keine Daten der Band.
