SpeseDoc V0.6 - prototipo gratuito
Nuovo: intestatari familiari configurabili localmente, riconoscimento parziale del CF noto dal testo OCR, proposta intestatario e stato CF Presente/Da verificare/Non rilevato modificabile manualmente.
La corrispondenza e probabilistica e puo produrre falsi positivi. Presente non certifica che il CF sia corretto o riferito al paziente; verificare sempre. Non rilevato non significa assente. Il CF OCR non viene archiviato nel registro, ma i CF di riferimento restano nel localStorage di Safari sul dispositivo.
Rimane Tesseract.js; nessun miglioramento dimostrato su ricevute manoscritte o OCR generale. L'importo scritto a mano va inserito e confermato manualmente.
IndexedDB e localStorage non sono backup affidabili. Evitare dati medici reali finche non e disponibile archivio sicuro e backup completo. CSV senza documenti. Nessuna sincronizzazione Dropbox/Excel.
Pubblicazione: sostituire i file precedenti e AGGIUNGERE family.js. In totale 8 file: index.html, app.js, parser.js, family.js, storage.js, manifest.json, sw.js, README.txt. Commit main; verificare V0.6.
