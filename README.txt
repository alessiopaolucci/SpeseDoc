SpeseDoc PWA V0.4 - PROTOTIPO sperimentale
- Ritaglio adattivo: identifica carta chiara su fondo scuro tramite luminanza; su fondo chiaro stima i margini laterali tramite transizioni. Non usa OpenCV e NON esegue correzione prospettica.
- Se il ritaglio automatico sbaglia, seleziona Nessun ritaglio oppure Manuale e inserisci percentuali Sinistra/Alto/Destra/Basso (0-100). L'anteprima mostra la regione elaborata.
- OCR in quattro passaggi: intestazione, corpo, piede e colonna destra importi. La lettura della colonna destra fornisce testo diagnostico aggiuntivo; non deduce automaticamente la corrispondenza tra numeri e righe.
- Parser importi: preferenza per importo pagato, pagamento elettronico e totale; esclusione IVA. Nessuna correzione automatica del nome esercente.
- Connessione necessaria per caricare Tesseract.js e modelli OCR. Non testato end-to-end su iPhone.
- Per pubblicare: sostituire i 6 file del repository GitHub Pages, commit main. Aprire da Safari, controllare V0.4.
- Non usare documenti sensibili reali: niente salvataggio permanente, Dropbox, XLSX, PDF o sincronizzazione. Registro dimostrativo in RAM e CSV.
