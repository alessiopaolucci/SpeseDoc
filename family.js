(()=>{'use strict';const $=id=>document.getElementById(id),KEY='SpeseDocFamilyV06';let people=[];try{people=JSON.parse(localStorage.getItem(KEY)||'[]')}catch(_){}const clean=s=>String(s||'').toUpperCase().replace(/[^A-Z0-9]/g,'');function save(){localStorage.setItem(KEY,JSON.stringify(people))}function render(){let selected=$('owner').value,menu=$('owner');menu.replaceChildren();let none=document.createElement('option');none.value='';none.textContent='Nessuno';menu.append(none);for(let p of people){let opt=document.createElement('option');opt.value=p.name;opt.textContent=p.name;menu.append(opt)}menu.value=people.some(p=>p.name===selected)?selected:'';let b=$('familyList');b.replaceChildren();for(let [i,p] of people.entries()){let row=document.createElement('div');row.textContent=p.name+' · CF terminante in '+p.cf.slice(-3)+' ';let del=document.createElement('button');del.className='secondary';del.textContent='Rimuovi';del.onclick=()=>{people.splice(i,1);save();render()};row.append(del);b.append(row)}}$('addFamily').onclick=()=>{let name=$('familyName').value.trim(),cf=clean($('familyCF').value);if(!name||!/^[A-Z]{6}[0-9]{2}[A-Z][0-9]{2}[A-Z][0-9]{3}[A-Z]$/.test(cf)){$('familyMessage').textContent='Inserisci nome e codice fiscale nel formato di 16 caratteri.';return}if(people.some(p=>p.cf===cf)){$('familyMessage').textContent='Codice fiscale già registrato.';return}people.push({name,cf});save();render();$('familyName').value='';$('familyCF').value='';$('familyMessage').textContent='Intestatario aggiunto soltanto su questo dispositivo.'};render();
// Position-specific OCR confusion correction. This is a similarity signal, NOT a validated CF transcription.
function score(candidate,reference){let c=clean(candidate),r=clean(reference);if(c.length!==16)return 0;let equal=0;for(let i=0;i<16;i++){let a=c[i],b=r[i];if(a===b){equal++;continue}let equiv={'0':'O','O':'0','1':'I','I':'1','5':'S','S':'5','8':'B','B':'8','2':'Z','Z':'2'};if(equiv[a]===b)equal+=.65}return equal/16}
function detect(text){
 let upper=String(text||'').toUpperCase(),label=/COD(?:ICE)?\s*FISC(?:ALE)?|\bC\.?F\.?\b/.test(upper),candidates=[];
 // Work on individual OCR lines, not arbitrary 30-character phrases across line breaks.
 for(let line of upper.split(/\r?\n/)){
  let pieces=line.match(/[A-Z0-9]{10,22}/g)||[];
  for(let piece of pieces){if(piece.length===16)candidates.push(piece)}
  // Accept spaced codes only when a CF/patient label appears on that line.
  if(/COD(?:ICE)?\s*FISC|C\.?F\.?|PAZIENTE|ASSISTITO/.test(line)){
   let after=line.replace(/^.*?(?:FISCALE|C\.?F\.?|PAZIENTE|ASSISTITO)\s*[:=-]?\s*/,'');
   let joined=clean(after);if(joined.length===16)candidates.push(joined)
  }
 }
 let best={value:0,person:null};for(let c of candidates)for(let p of people){let v=score(c,p.cf);if(v>best.value)best={value:v,person:p}}
 let state='Non rilevato',owner='';
 if(best.value>=.94){state='Presente';owner=best.person.name}
 else if(best.value>=.78){state='Da verificare';owner=best.person.name}
 else if(label||candidates.length){state='Da verificare'}
 return {state,owner,score:best.value}
}
const original=SpeseParser.parse;SpeseParser.parse=function(text){let result=original(text),d=detect(text);result.owner=d.owner;result.cf='';result.cfStatus=d.state;result.notes.push('CF: '+d.state+(d.owner?' · Intestatario proposto: '+d.owner:''));$('cfStatus').value=d.state;if(d.state!=='Presente')$('cfHelp').textContent='Non rilevato non significa assente. Verifica sul documento.';else $('cfHelp').textContent='Corrispondenza probabile con un CF familiare. Conferma visivamente.';return result};
})();
