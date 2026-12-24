'use strict';
const byId=id=>document.getElementById(id);
const start=byId('cas-start'), status=byId('cas-state'), attempt=byId('cas-attempt'), form=byId('cas-form'), items=byId('cas-items'), clock=byId('cas-time'), result=byId('cas-result'), reset=byId('cas-reset'), submit=byId('cas-submit');
const settings={
 'practico-01.json':{questions:20,minutes:25},
 'psicotecnico-01.json':{questions:50,minutes:40},
 'test-general-01.json':{questions:50,minutes:40},
};
const bankFile=Object.hasOwn(settings,form.dataset.bank)?form.dataset.bank:'psicotecnico-01.json';
const mode=settings[bankFile];
const {questions:expected,minutes}=mode;
function sourceUrl(value){
 if(typeof value!=='string')return null;
 try{
  const url=new URL(value);
  if(url.protocol!=='https:'||url.port||url.username||url.password)return null;
  if(url.hostname==='www.boe.es'&&url.pathname==='/buscar/act.php'&&/^(BOE-A-\d{4}-\d+|DOCM-q-\d{4}-\d+)$/.test(url.searchParams.get('id')||''))return url.href;
  if(url.hostname==='casarrubiosdelmonte.es'&&url.pathname.startsWith('/documentos/ordenanzas/')&&url.pathname.endsWith('.pdf'))return url.href;
  if(['support.microsoft.com','learn.microsoft.com'].includes(url.hostname)&&url.pathname.startsWith('/es-es/'))return url.href;
 }catch{}
 return null;
}
let bank=[], interval=0, deadline=0, running=false;
const answers=new Map();
function el(tag, text, cls){
 const node=document.createElement(tag); if(text!==undefined) node.textContent=text; if(cls)node.className=cls; return node;
}
function render(){
 items.replaceChildren();
 bank.forEach((q,i)=>{
  const box=el('fieldset',undefined,'question-card'), legend=el('legend', (i+1)+'. '+q.pregunta);
  if(i===0 || bank[i-1].tipo!==q.tipo)items.append(el('h3',q.tipo));
  box.append(legend);
  q.opciones.forEach((s,j)=>{
   const label=el('label',undefined,'answer-option'), option=el('input'); option.type='radio'; option.name=q.id; option.value=String(j);
   label.append(option,el('span',s)); box.append(label);
  });
  const blank=el('button','Dejar en blanco','btn secondary'); blank.type='button';
  blank.setAttribute('aria-label','Dejar en blanco la pregunta '+(i+1));
  blank.addEventListener('click',()=>{
   if(!running)return;
   if(Date.now()>=deadline){finish(true);return;}
   answers.delete(q.id);
   box.querySelectorAll('input[type="radio"]').forEach(input=>{input.checked=false;});
  });
  box.append(blank);
  const note=el('p',undefined,'answer-feedback'); note.hidden=true; box.append(note); items.append(box);
 });
}
function finish(timeout){
 if(!running) return;
 running=false; clearInterval(interval);
 if(timeout) clock.textContent='00:00';
 const fields=[...items.querySelectorAll('fieldset')];
 let aciertos=0,errores=0,blancos=0;
 bank.forEach((q,i)=>{
  const raw=answers.get(q.id)??null, correct=raw!==null&&Number(raw)===q.correcta;
  fields[i].querySelectorAll('input[type="radio"]').forEach(input=>{input.checked=raw!==null&&input.value===raw;});
  if(raw===null) blancos++; else if(correct) aciertos++; else errores++;
  const note=fields[i].querySelector('.answer-feedback');
  note.classList.add(correct?'correct':raw===null?'unanswered':'incorrect');
  note.textContent=(correct?'Correcta. ':raw===null?'En blanco. ':'Incorrecta. ')+'Respuesta: '+q.opciones[q.correcta]+' '+q.explicacion;
  const sourceLink=q.fuente?.texto?sourceUrl(q.fuente.url):null;
  if(sourceLink){const source=el('a',q.fuente.texto);source.href=sourceLink;note.append(' ',source);}
  note.hidden=false; fields[i].disabled=true;
 });
 const direct=aciertos-errores/3, decimal=n=>n.toLocaleString('es-ES',{minimumFractionDigits:2,maximumFractionDigits:2});
 result.replaceChildren(el('h3', timeout?'Tiempo agotado · intento entregado':'Intento corregido'),el('p',aciertos+' aciertos · '+errores+' errores · '+blancos+' en blanco'),el('p','Puntuación directa: ' +decimal(direct)+' de '+expected+'. Equivalencia orientativa: '+decimal(Math.max(0,direct*10/expected))+'/10.'));
 status.textContent=timeout?'Tiempo agotado.':'Intento entregado.';
 result.hidden=false; reset.hidden=false; submit.disabled=true; result.focus();
}
function tick(){
 const seconds=Math.max(0,Math.ceil((deadline-Date.now())/1000));
 clock.textContent=String(Math.floor(seconds/60)).padStart(2,'0')+':'+String(seconds%60).padStart(2,'0');
 if(seconds===0) finish(true);
}
function begin(){
 if(running||!bank.length)return;
 answers.clear(); render(); result.hidden=true; reset.hidden=true; submit.disabled=false; attempt.hidden=false;
 running=true; start.disabled=true; status.textContent='Intento en curso.';
 deadline=Date.now()+minutes*60*1000; tick(); interval=setInterval(tick,250);
 items.querySelector('input')?.focus();
}
start.addEventListener('click',begin);
reset.addEventListener('click',begin);
form.addEventListener('change',e=>{
 const input=e.target;
 if(!running||!input.matches('input[type="radio"]')||!input.checked)return;
 if(Date.now()>=deadline){finish(true);return;}
 answers.set(input.name,input.value);
});
form.addEventListener('submit',e=>{e.preventDefault();finish(Date.now()>=deadline);});
fetch(bankFile,{cache:'no-cache'}).then(r=>{if(!r.ok)throw Error('HTTP '+r.status); return r.json();}).then(data=>{
 if(!Array.isArray(data.preguntas)||data.preguntas.length!==expected)throw Error('Banco incompleto');
 bank=data.preguntas; start.disabled=false; status.textContent='Listo para empezar.';
}).catch(()=>{status.textContent='No se pudieron cargar las preguntas. Recarga la página para volver a intentarlo.'});
