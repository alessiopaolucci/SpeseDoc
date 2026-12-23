(function(root){'use strict';
const norm=s=>String(s||'').normalize('NFKC').replace(/[\u00a0\t]+/g,' ').trim();
const money=s=>{let x=String(s||'').replace(/[€\s]/g,'').replace(/[^\d,.]/g,'');if(!x)return null;if(x.includes(',')&&x.includes('.'))x=x.replace(/\./g,'').replace(',','.');else if(x.includes(','))x=x.replace(',','.');else if((x.match(/\./g)||[]).length>1)x=x.replace(/\./g,'');let v=Number(x);return Number.isFinite(v)&&v>=0&&v<1000000?v:null};
function parse(text){const lines=String(text||'').split(/\r?\n/).map(norm).filter(Boolean),out={date:'',merchant:'',amount:'',type:'Documento commerciale',category:'Altro',number:'',cf:'',owner:'',notes:[]};
const full=lines.join('\n');let dates=[...full.matchAll(/\b([0-3]?\d)[.\/-]([01]?\d)[.\/-](20\d{2}|19\d{2})\b/g)];for(let m of dates){let d=Number(m[1]),mo=Number(m[2]),y=Number(m[3]),dt=new Date(Date.UTC(y,mo-1,d));if(dt.getUTCDate()===d&&dt.getUTCMonth()===mo-1){out.date=`${y}-${String(mo).padStart(2,'0')}-${String(d).padStart(2,'0')}`;break}}
if(!out.date)out.notes.push('Data non riconosciuta');
let n=full.match(/(?:DOCUMENTO\s*N[.°º]?|DOC\.?\s*N[.°º]?)\s*([0-9]{2,5}\s*[-/]\s*[0-9]{2,6})/i);if(n)out.number=n[1].replace(/\s/g,'');
if(/FATTURA/i.test(full))out.type='Fattura';else if(/RICEVUTA/i.test(full))out.type='Ricevuta';
const skip=/^(?:P\.?\s*IVA|PARTITA|TEL\.?|VIA\b|LARGO\b|PIAZZA\b|CORSO\b|\d{5}\b|DOCUMENTO\b|DI VENDITA|DESCRIZIONE|TOTALE|IVA\b|PREZZO|PAGAMENTO|IMPORTO|DATA\b|CODICE|CF\b|RT\b)/i;
for(let line of lines.slice(0,9)){if(!/^[A-ZÀ-Ü0-9 .&'’-]+$/i.test(line)||line.length<4||/^(?:pae e|ii:|hj store)$/i.test(line))continue;if(line.length>=3&&line.length<=55&&!skip.test(line)&&/[A-Z]{2}/i.test(line)&&!/\b\d{2}[.\/-]\d{2}\b/.test(line)){out.merchant=line.replace(/\s{2,}/g,' ');break}}
if(!out.merchant)out.notes.push('Esercente da verificare');
let candidates=[];const amountPattern=/(\d{1,5}(?:[.,]\d{3})*[.,]\d{2})\b/g;
for(let i=0;i<lines.length;i++){
 let l=lines[i];if(/IVA|IMPOSTA|RESTO|SUBTOTALE/i.test(l))continue;
 let score=/IMPORTO\s*PAGATO/i.test(l)?6:/PAGAMENTO\s*ELETTRONICO/i.test(l)?5:/TOTALE\s*COMPLESSIVO/i.test(l)?5:/SATISPAY|POS|BANCOMAT/i.test(l)?3:0;
 if(!score)continue;
 let found=[...l.matchAll(amountPattern)];if(!found.length)continue;
 let v=money(found[found.length-1][1]);if(v!==null)candidates.push({value:v,score,index:i});
}
if(candidates.length){let groups=new Map();for(let c of candidates){let k=c.value.toFixed(2),g=groups.get(k)||{score:0,count:0};g.score+=c.score;g.count++;groups.set(k,g)}let ranked=[...groups].sort((a,b)=>b[1].score-a[1].score);out.amount=ranked[0][0];if(ranked.length>1)out.notes.push('Importi discordanti: verifica il totale');if(ranked[0][1].count===1)out.notes.push('Importo trovato una sola volta: verifica')}
else out.notes.push('Totale non identificato: inseriscilo manualmente');
const cfs=[...full.toUpperCase().matchAll(/\b[A-Z]{6}[0-9]{2}[A-Z][0-9]{2}[A-Z][0-9]{3}[A-Z]\b/g)].map(m=>m[0]);if(cfs.length===1){out.cf=cfs[0];out.notes.push('CF trovato: verificare che sia del cliente, non dell’emittente')}else if(cfs.length>1)out.notes.push('Più codici fiscali: assegnazione manuale');
if(/FARMACIA|DENTISTA|FISIOTERAP|MEDIC[OA]|OSPEDALE|LABORATORIO ANALISI/i.test(full.slice(0,300)))out.category='Medica';else if(/CARBURANTE|BENZINA|DIESEL|OFFICINA|GOMMISTA/i.test(full.slice(0,300)))out.category='Auto';else if(/SUPERMERCATO|ALIMENTARI|CONAD|COOP|EUROSPIN|LIDL/i.test(full.slice(0,300)))out.category='Spesa';
return out}
root.SpeseParser={parse,money};if(typeof module!=='undefined')module.exports=root.SpeseParser;
})(typeof window!=='undefined'?window:globalThis);