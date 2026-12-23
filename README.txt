SpeseDoc PWA V0.8.3 - compilazione selettiva numero documento
- Numero precompilato SOLO se due diverse sezioni OCR riconoscono esattamente la stessa sequenza numerica, almeno una lettura vicina a DOCUMENTO N. e nessuna lettura numerica alternativa discordante. Non usa correzioni O/0 o I/1 per la compilazione automatica.
- Con una sola lettura, letture discordanti o simboli incerti, il campo resta vuoto. Sotto appare il testo OCR e l'eventuale numero candidato, con invito a trascrivere dalla foto.
- Anche una concordanza non garantisce esattezza: verificare prima di salvare. Ritaglio visivo, CF fuzzy, archivio locale e OCR restano quelli della V0.8.2.
- Il riconoscimento di scrittura a mano NON e migliorato. Nessuna sincronizzazione Dropbox/Excel. Archivio browser non e backup affidabile.
- Pubblicazione GitHub Pages: sostituire i 7 file index.html, app.js, matcher.js, docnum.js, sw.js, manifest.json, README.txt; commit su main. Verificare V0.8.3 su Safari. Non cancellare dati browser.
