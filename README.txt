SpeseDoc V0.2 - OCR sperimentale

PUBBLICAZIONE GITHUB PAGES
1. Apri il repository alessiopaolucci/SpeseDoc.
2. Add file > Upload files, carica i 5 file estratti: index.html, app.js, parser.js, manifest.json, sw.js.
3. Conferma sovrascrittura dei file omonimi tramite commit su main. NON caricare lo ZIP.
4. Settings > Pages: Deploy from a branch, main, /(root).
5. Da iPhone apri https://alessiopaolucci.github.io/SpeseDoc/ e aggiorna la pagina; se la vecchia versione resta in cache, chiudi la PWA e riaprila o elimina l'icona e i dati del sito.

NOVITA: doppio OCR originale/contrasto, diagnostica e parser con totale complessivo, importo pagato, data e numero documento. Nessun importo viene inventato.
LIMITI: nessun ritaglio manuale, prospettiva, PDF, Dropbox, XLSX, validazione completa CF o persistenza dei dati. La versione NON e' pronta per documenti sanitari reali. La libreria Tesseract e i modelli lingua vengono scaricati via Internet.
