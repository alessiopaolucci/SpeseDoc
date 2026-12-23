SpeseDoc PWA V0.3 - sperimentale
Novita: ritaglio automatico approssimativo basato su contrasto, anteprima ritaglio, OCR in 3 sezioni sovrapposte (intestazione, corpo, piede), diagnostica per sezione.
Il ritaglio NON rileva geometricamente i 4 angoli e NON corregge la prospettiva. Può sbagliare con sfondi scuri, ombre o scontrini molto chiari. Per documenti importanti verificare sempre.
Pubblicazione: sostituire index.html, app.js, parser.js, manifest.json, sw.js e README.txt nella root del repository GitHub Pages; commit su main. Controllare V0.3. Se cache vecchia, ricaricare da Safari e attendere aggiornamento service worker.
OCR: richiede connessione per caricare Tesseract.js e i modelli. Se il caricamento fallisce, provare da Safari e verificare rete. OCR per sezioni usa contrasto se modalita Originale + contrasto o Solo contrasto; Solo originale disattiva contrasto. La modalita combinata non esegue piu due letture complete.
Dati salvati solo nella sessione; CSV dimostrativo. Non usare fatture mediche o dati personali reali; niente Dropbox, Excel XLSX, PDF o sincronizzazione.

Correzione V0.3.1: incluso esplicitamente lo script Tesseract.js v5.1.1 via CDN.
