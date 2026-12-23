SpeseDoc PWA V0.1 - PROTOTIPO NON PRODUTTIVO

Contenuto: index.html, app.js, manifest.json, sw.js.

Per provare da Windows: estrarre lo ZIP e nella cartella eseguire python -m http.server 8000, poi aprire http://localhost:8000.
Per provare su iPhone: pubblicare i file su hosting HTTPS statico (es. GitHub Pages o Netlify); aprire il link in Safari e usare Condividi > Aggiungi alla schermata Home.
OCR Tesseract.js caricato da CDN, richiede Internet al primo utilizzo. OCR locale nel browser; non carica la foto su un nostro server.
LIMITI: niente PDF, Dropbox, XLSX, riconoscimento affidabile CF o sincronizzazione; estrazione euristica, dati demo in localStorage e CSV provvisorio. Non caricare documenti sanitari reali o CF personali per test.
