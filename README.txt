SpeseDoc PWA V0.8 - prototipo gratuito
- Conserva il ritaglio visuale rettangolare V0.7 e l'archivio IndexedDB SpeseDocLocal v1; CF familiari dalla stessa chiave localStorage SpeseDocFamilyV06.
- Nuovo matcher.js: distanza di Levenshtein pesata per errori OCR comuni e inserzioni/omissioni, confronto con tutti i familiari; proposta se somiglianza >60% e margine >=10 punti rispetto al secondo. 60-90% richiede conferma. >=90% preselezione, da verificare. Percentuali NON sono probabilita.
- Quando OCR trova nome e cognome registrati, puo proporre l'intestatario senza dichiarare il CF presente.
- Il motore OCR resta Tesseract.js, non e un riconoscitore affidabile di scrittura a mano. Importi manoscritti e CF manoscritti potrebbero rimanere illeggibili e richiedono conferma manuale.
- Nessuna modifica al modello dati locale, niente sincronizzazione Dropbox/Excel. Non cancellare i dati di Safari. Il CSV non comprende le immagini. Non usare come archivio definitivo di documenti sanitari.
- Pubblicazione GitHub Pages: sostituire index.html, app.js, sw.js, manifest.json, README.txt e AGGIUNGERE matcher.js. Gli script vecchi parser.js, family.js e storage.js non vengono piu caricati. Verificare V0.8.
- Testati sintassi JavaScript e casi campione del confronto CF; non ancora testato OCR end-to-end su iPhone.
