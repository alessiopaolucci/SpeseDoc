SpeseDoc PWA V0.6.1
- Intestatario ora menu a tendina: Nessuno o nomi definiti nella sezione familiari. L'elenco si aggiorna dopo aggiunta/rimozione e rimane locale sul dispositivo.
- Ricerca CF corretta: confronto di sequenze di 16 caratteri su singole righe OCR, gestione limitata di CF spaziati dopo etichette, livelli di corrispondenza. Riduce i falsi positivi dovuti a frammenti casuali ma NON migliora l'OCR stesso.
- Presente significa corrispondenza forte con CF familiare; Da verificare significa possibile corrispondenza o semplice etichetta; Non rilevato NON equivale ad assente. Correggere manualmente sempre quando necessario.
- Tesseract.js resta impreciso; documenti manoscritti e importi non sono risolti.
- Nessuna sincronizzazione; i CF familiari sono memorizzati in localStorage e i documenti in IndexedDB, senza garanzia di backup. Evitare documenti sanitari reali fino a soluzione sicura.
- Pubblicazione: sostituire gli 8 file nel repository GitHub Pages e commit main. Verificare V0.6.1 su Safari.
