// Optional PaddleOCR browser experiment. Does not mutate saved data or OCR parser.
const button=document.getElementById('paddleTest');
const status=document.getElementById('paddleStatus');
const output=document.getElementById('paddleOutput');
let lastText=''; let engine;
button.addEventListener('click',async()=>{
 const preview=document.getElementById('crop');
 if(!preview||preview.hidden||!preview.width||!preview.height){status.textContent='Esegui prima OCR Tesseract per preparare il ritaglio.';document.getElementById('paddlePanel').open=true;return}
 button.disabled=true;document.getElementById('paddlePanel').open=true;
 try{
  status.textContent='Caricamento PaddleOCR e modelli: può richiedere tempo e memoria sul telefono.';
  if(!engine){const mod=await import('https://cdn.jsdelivr.net/npm/@paddleocr/paddleocr-js@0.4.2/+esm');engine=await mod.PaddleOCR.create({lang:'en',ocrVersion:'PP-OCRv5',ortOptions:{backend:'wasm'}})}
  status.textContent='Analisi del ritaglio in corso...';
  const [result]=await engine.predict(preview);
  const items=result?.items||[];
  lastText=items.map(item=>item.text||'').join('\n');
  output.textContent=items.map(item=>`${item.text||''}  [score ${Number(item.score||0).toFixed(2)}]`).join('\n')||'(Nessun testo riconosciuto)';
  status.textContent=`Completato: ${items.length} segmenti. Risultato sperimentale: verifica sulla foto.`;
 }catch(e){status.textContent='PaddleOCR non disponibile su questo dispositivo/browser: '+(e?.message||String(e));output.textContent='Tesseract resta utilizzabile.'}
 finally{button.disabled=false}
});
document.getElementById('paddleCopy').addEventListener('click',()=>{if(lastText){document.getElementById('raw').value=lastText;status.textContent='Testo copiato nel riquadro OCR. I campi non sono stati modificati; per ricalcolarli usa il pulsante esistente.'}});
