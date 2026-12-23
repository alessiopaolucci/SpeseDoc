SpeseDoc V0.8.1 - aggiornamento mirato numero documento
- Aggiunge docnum.js: riconoscimento di numeri documento anche con simboli e caratteri OCR confusi, normalizzazione limitata O/0, I/1, separatori.
- Esclude SC.N. come candidato principale, confronta letture multiple; se discordanti segnala 'Letture discordanti: verifica'. Non ricostruisce cifre non lette e non garantisce il numero esatto.
- Ritaglio visuale, matcher CF e archivio locale invariati rispetto a V0.8. Stesse chiavi IndexedDB e localStorage.
- Ricevute manoscritte NON migliorate: Tesseract.js continua a ignorare spesso numeri e testo a penna. Inserimento e verifica manuale necessari.
- Pubblicazione: sostituire index.html, app.js, matcher.js, sw.js, manifest.json, README.txt e AGGIUNGERE docnum.js. GitHub Pages commit main. Verificare V0.8.1.
- Non cancellare dati di Safari; archivio locale non e un backup affidabile. Non usare come conservazione definitiva di documenti medici.
