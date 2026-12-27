import {scoreSection,gateOpposition} from './jccm-rubrica-comun.mjs';
const $=id=>document.getElementById(id);
const base=new URL('../',import.meta.url), parser=new DOMParser();
const profiles=Object.freeze({
 'simulacro-auxiliar-c2.html':{id:'JCCM-AUX-M01',file:'jccm-auxiliar-modelo01.json',program:'programa-jccm-auxiliar-c2-2025-2026.json',sources:26,topics:24},
 'simulacro-informatica-c1.html':{id:'JCCM-INF-M01',file:'jccm-informatica-modelo01.json',program:'programa-jccm-informatica-c1-2025-2026.json',sources:43,topics:37},
 'simulacro-administrativo-c1.html':{id:'JCCM-ADM-M01',file:'jccm-administrativo-modelo01.json',program:'programa-jccm-administrativo-c1-2025-2026.json',sources:40,topics:36},
});
const profile=profiles[location.pathname.split('/').pop()];
const aux=profile?.id==='JCCM-AUX-M01';
const minutes=aux?140:190, printed=aux?105:109, primaryCount=aux?100:80;
const tidy=v=>String(v??'').replace(/\s+/g,' ').trim();
const letter=k=>'ABCD'[k];
const stripNumber=s=>tidy(s).replace(/^\d+\.\s*/,'');
const stripLetter=s=>tidy(s).replace(/^(?:Respuesta\s+|Correcta\s+)?[A-D][.:]\s*/i,'');
const fail=(ok,msg)=>{if(!ok)throw new Error(msg)};
const direct=(n,s)=>[...n.querySelectorAll(':scope > '+s)];
function el(tag,txt,cls){const n=document.createElement(tag);if(txt!==undefined)n.textContent=txt;if(cls)n.className=cls;return n}
function single(doc,id){const nodes=[...doc.querySelectorAll('[id]')].filter(n=>n.id===id);fail(nodes.length===1,'Selector no único: '+id);return nodes[0]}
function sourceUrl(path){fail(/^content\/[\w-]+(?:\/[\w-]+)*\.(?:html|json)$/.test(path),'Ruta no admitida');const url=new URL(path,base);fail(url.origin===base.origin&&url.href.startsWith(base.href),'Origen inválido');return url}
async function loadSource(path,sha){
 fail(/^[a-f0-9]{40}$/.test(sha),'Huella inválida');
 const r=await fetch(sourceUrl(path),{cache:'no-store',credentials:'same-origin',redirect:'error'});fail(r.ok,'Fuente no accesible: '+path);
 const raw=new Uint8Array(await r.arrayBuffer()), head=new TextEncoder().encode('blob '+raw.length+'\0'), bytes=new Uint8Array(head.length+raw.length);
 bytes.set(head);bytes.set(raw,head.length);
 const hash=[...new Uint8Array(await crypto.subtle.digest('SHA-1',bytes))].map(x=>x.toString(16).padStart(2,'0')).join('');
 fail(hash===sha,'Fuente desactualizada: '+path);
 const s=new TextDecoder('utf-8',{fatal:true}).decode(raw);
 // Never attach source DOM nodes to the active document; only extract plain strings.
 return path.endsWith('.json')?JSON.parse(s):parser.parseFromString(s,'text/html');
}
function explain(d,key){
 const p=direct(d,'p'),ol=direct(d,'ol')[0],ul=direct(d,'ul')[0];
 let reasons=Array(4).fill(''),info=[],trap='';
 if(ol){const rows=direct(ol,'li');fail(rows.length===4,'Explicaciones incompletas');reasons=rows.map(x=>tidy(x.textContent));}
 else if(ul){
  const first=tidy(p[0]?.textContent);fail(first.startsWith('Correcta '+letter(key)+'.'),'Solución original incoherente');
  reasons[key]=stripLetter(first);for(const li of direct(ul,'li')){
   const s=tidy(li.textContent),k='ABCD'.indexOf(s[0]);fail(k>=0&&k!==key&&!reasons[k],'Distractor original incoherente');reasons[k]=stripLetter(s);
  }fail(reasons.every(Boolean),'Razones incompletas');
 }else{
  info=[...p,...direct(d,'pre')].map(x=>stripLetter(x.textContent)).filter(Boolean);
 }
 if(ol||ul)info=p.slice(1).map(x=>tidy(x.textContent)).filter(Boolean);
 return {reasons,info,trap};
}
function question(q,doc){
 let stem,options,key,reasons=Array(4).fill(''),info=[],trap='',refs=[];
 if(q.tipo==='json'){
  const arr=Array.isArray(doc)?doc:doc.preguntas, matches=arr.filter(x=>x.id===q.id);fail(matches.length===1,'ID JSON no único');
  const z=matches[0];fail(z.activa!==false,'Pregunta inactiva');stem=z.enunciado||z.pregunta;options=z.opciones;key=z.correcta??(aux?z.respuestaCorrecta:undefined);
  const why=z.justificacion||z.explicacion;reasons[key]=why; if(Array.isArray(z.explicacionesOpciones))z.explicacionesOpciones.forEach((v,k)=>{if(k!==key&&v)reasons[k]=v});trap=z.trampa||z.trampaExamen||'';if(typeof z.referencia==='string')refs.push({href:z.referencia,text:'Referencia del material'});
 }else{
  let e;
  if(q.tipo==='caso-indice'){
   const list=[...doc.querySelectorAll('li.caso')];
   fail(profile.id==='JCCM-ADM-M01'&&q.origen==='content/jccm-2026/administrativo-c1-supuesto-01.html'&&list.length===12&&Number.isInteger(q.indice)&&q.indice>=1&&q.indice<=12&&q.indice===q.posicion&&q.id==='pregunta-'+q.indice,'Posición de caso inválida');
   e=list[q.indice-1];
   fail(e.dataset.seccion===(q.reserva?'reserva':'ordinaria')&&tidy(direct(e,'h3')[0]?.textContent)===(q.reserva?'Reserva '+(q.indice-10):'Pregunta '+q.indice),'Sección de caso no coincide');
  }else e=single(doc,q.id);
  const d=e.matches('details')?e:direct(e,'details')[0];fail(d,'Sin explicación: '+q.id);refs=[...d.querySelectorAll('a[href]')].map(a=>({href:a.getAttribute('href'),text:tidy(a.textContent)}));
  if(q.tipo==='adaptacion'){
   stem=q.enunciado;options=q.opciones;key=q.correcta;fail([...d.querySelectorAll('a')].some(a=>a.getAttribute('href')===q.norma),'Referencia de adaptación no encontrada');
   info=direct(d,'p').map(x=>tidy(x.textContent)).filter(Boolean);
  }else if(q.tipo==='fieldset'){
   stem=stripNumber(direct(e,'legend')[0]?.textContent);options=direct(e,'label').map(x=>stripLetter(x.textContent));key=Number(e.dataset.key);
   fail(new RegExp('^Correcta\\s+'+letter(key)+'(?:\\.|$)').test(tidy(direct(d,'p')[0]?.textContent)),'Clave de detalle no coincide');
   ({reasons,info,trap}=explain(d,key));
  }else{
   fail(['articulo','caso','caso-indice'].includes(q.tipo),'Tipo desconocido');
   stem=direct(e,q.tipo==='articulo'?'h3':'p').map(x=>stripNumber(x.textContent)).join(' ');
   options=direct(direct(e,'ol')[0],'li').map(x=>tidy(x.textContent));key='ABCD'.indexOf(tidy(d.querySelector('strong')?.textContent).replace(/^Respuesta\s+/,'')[0]);
   if(q.tipo==='caso-indice')fail(e.dataset.clave===letter(key),'Clave de caso no coincide');
   ({reasons,info,trap}=explain(d,key));
   // Explicitly state the assignment already present in the pinned SQL solution.
   if(q.origen.endsWith('/informatica-c1-supuesto-01.html')&&q.id==='pregunta-10'){
    fail(d.querySelector('pre')?.textContent.includes("SET estado='CONFIRMADA'"),'Clarificación SQL ya no coincide');
    stem=stem.replace('Se ejecuta UPDATE con las condiciones','Se ejecuta UPDATE para establecer estado = CONFIRMADA con las condiciones');
   }
  }
 }
 fail(typeof stem==='string'&&tidy(stem)&&Array.isArray(options)&&options.length===4&&options.every(x=>typeof x==='string'&&tidy(x))&&new Set(options.map(tidy)).size===4,'Pregunta inválida: '+q.id);
 fail(Number.isInteger(key)&&key>=0&&key<=3&&key===q.claveOrigen,'Clave incoherente: '+q.id);
 fail(Array.isArray(q.ordenOpciones)&&q.ordenOpciones.length===4&&[...q.ordenOpciones].sort().join(',')==='0,1,2,3','Permutación inválida');
 fail(reasons.some(x=>tidy(x))||info.some(x=>tidy(x)),'Falta explicación');
 const order=q.ordenOpciones;
 return {stem:tidy(stem),options:order.map(k=>tidy(options[k])),key:order.indexOf(key),reasons:order.map(k=>tidy(reasons[k])),info,trap:tidy(trap),refs,origin:q.origen,id:q.id,kind:q.tipo,reserve:q.reserva};
}
async function prepare(){
 fail(profile,'Ruta de simulacro desconocida');
 const r=await fetch(new URL('data/'+profile.file,base),{cache:'no-store',redirect:'error'});fail(r.ok,'Modelo no accesible');
 const m=await r.json();fail(m.schemaVersion===1&&m.id===profile.id&&m.programa==='data/'+profile.program&&m.minutos===minutes&&m.teoria.length===primaryCount+5&&m.layout?.teoria?.ordinarias===primaryCount&&m.layout.teoria.reservas===5&&(aux?
   m.casos.length===0&&m.layout.teoria.maximo===75&&m.layout.teoria.organizacion===50&&m.layout.teoria.ofimatica===50:
   m.casos.length===2&&m.layout.teoria.maximo===40&&m.layout?.casos?.cantidad===2&&m.layout.casos.ordinarias===10&&m.layout.casos.reservas===2&&m.layout.casos.maximo===35),'Modelo incompatible');
 const entries=Object.entries(m.fuentes);fail(entries.length===profile.sources,'Número de fuentes inesperado');
 const local=new Map(await Promise.all(entries.map(async ([p,h])=>[p,await loadSource(p,h)])));
 const seen=new Set(),sections=[{id:'theory',title:aux?'Cuestionario':'Teoría',primary:primaryCount,reserve:5,max:aux?75:40,questions:m.teoria},...m.casos.map((c,i)=>{
  const doc=local.get(c.enunciado.origen);let context;
  if(c.enunciado.tipo==='primer-panel'){
   fail(profile.id==='JCCM-ADM-M01'&&i===0&&c.enunciado.origen==='content/jccm-2026/administrativo-c1-supuesto-01.html','Enunciado de caso inválido');
   const parent=doc.querySelector('main > section.panel');
   fail(tidy(direct(parent,'h2')[0]?.textContent)==='Expediente ficticio','Panel de enunciado no coincide');
   context=[tidy(direct(parent,'p')[0]?.textContent)];fail(context[0].startsWith('Una asociación'),'Texto de supuesto no coincide');
  }else{
   const e=single(doc,c.enunciado.id),parent=e.parentElement;
   context=[...parent.children].filter(x=>['P','UL'].includes(x.tagName)&&!tidy(x.textContent).startsWith('Contesta primero')&&!tidy(x.textContent).startsWith('Contesta las 10')).map(x=>x.tagName==='UL'?direct(x,'li').map(li=>tidy(li.textContent)).join('\n'):tidy(x.textContent));
  }
  fail(context.length>0,'Falta enunciado de supuesto');
  return {id:'case'+(i+1),title:'Supuesto '+(i+1),primary:10,reserve:2,max:35,questions:c.preguntas,context};
 })];
 for(const s of sections){
  fail(s.questions.length===s.primary+s.reserve,'Número incorrecto de preguntas');
  s.questions=s.questions.map((q,i)=>{
   const id=q.origen+'#'+q.id;fail(!seen.has(id)&&local.has(q.origen)&&q.posicion===i+1&&q.reserva===(i>=s.primary),'Selector, posición o reserva inválidos');seen.add(id);
   return question(q,local.get(q.origen));
  });
 }
 fail(seen.size===printed&&new Set(m.teoria.slice(0,primaryCount).map(q=>q.tema)).size===profile.topics&&m.teoria.every(q=>Number.isInteger(q.tema)&&q.tema>=1&&q.tema<=profile.topics)&&(aux?m.teoria.slice(0,100).every((q,i)=>(q.tema<=12)===(i<50)):m.teoria.slice(0,80).filter(q=>q.tema<=10).length===26),'Cobertura editorial inesperada');
 return sections;
}
let sections,phase='loading',deadline=0,interval,answers=[],rendered=[];
const marks=(s,i)=>s.questions.map((q,j)=>answers[i][j]===null?'blank':answers[i][j]===q.key?'correct':'wrong');
function progress(){
 const n=answers.flat().filter(x=>x!==null).length;$('progress').textContent=n+' de '+printed+' respondidas';
 sections.forEach((s,i)=>s.questions.forEach((q,j)=>{
  const o=$('jump').querySelector('[value="q-'+i+'-'+(j+1)+'"]');
  if(o)o.textContent=s.title+' · '+(q.reserve?'R'+(j-s.primary+1):(j+1))+' · '+(answers[i][j]===null?'sin responder':'respondida');
 }));
}
function time(){
 const secs=Math.max(0,Math.ceil((deadline-Date.now())/1000));
 $('timer').textContent=[Math.floor(secs/3600),Math.floor(secs/60)%60,secs%60].map(x=>String(x).padStart(2,'0')).join(':');
 if(!secs&&phase==='running')finish('Tiempo agotado');
}
function allowed(){if(phase!=='running')return false;if(Date.now()>=deadline){finish('Tiempo agotado');return false}return true}
function restore(i,j){rendered[i][j].radios.forEach((r,k)=>r.checked=answers[i][j]===k)}
function build(){
 $('questions').replaceChildren();$('jump').replaceChildren(el('option','Seleccionar pregunta'));$('jump').firstChild.value='';rendered=[];answers=sections.map(s=>s.questions.map(()=>null));
 sections.forEach((s,i)=>{
  const section=el('section',undefined,'exam-section');section.id=s.id;section.append(el('h2',s.title));
  for(const t of s.context||[]){const p=el('p',t);p.style.whiteSpace='pre-line';section.append(p)}
  const rows=[];rendered.push(rows);const optgroup=el('optgroup');optgroup.label=s.title;$('jump').append(optgroup);
  s.questions.forEach((q,j)=>{
   if(aux&&(j===0||j===50))section.append(el('h3',j===0?'Organización administrativa':'Ofimática'));
   if(j===s.primary)section.append(el('h3','Preguntas de reserva'));
   const fs=el('fieldset',undefined,'exam-question');fs.id='q-'+i+'-'+(j+1);fs.tabIndex=-1;const option=el('option');option.value=fs.id;optgroup.append(option);
   fs.append(el('legend',(q.reserve?'Reserva '+(j-s.primary+1):'Pregunta '+(j+1))+'. '+q.stem));
   const radios=q.options.map((o,k)=>{
    const label=el('label',undefined,'exam-option'),input=el('input');input.type='radio';input.name=fs.id;input.value=String(k);label.append(input,el('span',letter(k)+'. '+o));fs.append(label);
    input.addEventListener('change',()=>{if(!allowed()){restore(i,j);return}answers[i][j]=k;clear.disabled=false;progress()});return input;
   });
   const clear=el('button','Dejar en blanco','exam-btn');clear.type='button';clear.disabled=true;clear.setAttribute('aria-label','Dejar en blanco '+s.title+', '+(j+1));
   clear.addEventListener('click',()=>{if(!allowed())return;answers[i][j]=null;restore(i,j);radios[0].focus();clear.disabled=true;progress()});fs.append(clear);
   rows.push({fs,radios,clear});section.append(fs);
  });$('questions').append(section);
 });
}
function start(){
 if(phase!=='ready')return;build();phase='running';$('start').disabled=true;$('result').hidden=true;$('exam').hidden=false;
 $('submit').disabled=$('submit-end').disabled=false;deadline=Date.now()+minutes*60*1000;progress();time();interval=setInterval(time,250);
 $('theory').querySelector('h2').tabIndex=-1;$('theory').querySelector('h2').focus();
}
function review(q,row,answer){
 const d=el('details',undefined,'exam-review'),status=answer===null?'En blanco':answer===q.key?'Acierto':'Error';
 d.append(el('summary',status+' · Correcta: '+letter(q.key)+'. '+q.options[q.key]));
 const ol=el('ol');ol.type='A';
 q.reasons.forEach((v,k)=>{const li=el('li',q.options[k]+(v?' — '+v:''));ol.append(li)});d.append(ol);
 q.info.forEach(t=>d.append(el('p',t)));if(q.trap)d.append(el('p',q.trap));
 const a=el('a','Repasar fuente original');const u=sourceUrl(q.origin);if(q.origin.endsWith('.html')&&q.kind!=='caso-indice')u.hash=q.id;a.href=u.href;d.append(a);
 const refs=el('ul'),seen=new Set();for(const ref of q.refs){try{const u=new URL(ref.href);if(u.protocol!=='https:'||u.username||u.password||seen.has(u.href))continue;seen.add(u.href);const li=el('li'),link=el('a',ref.text||u.hostname);link.href=u.href;li.append(link);refs.append(li)}catch{/* Relative and invalid URLs are omitted. */}}if(refs.children.length)d.append(refs);row.fs.append(d);
}
const fmt=x=>x.toLocaleString('es-ES',{maximumFractionDigits:2});
function finish(reason){
 if(phase!=='running')return;phase='finished';clearInterval(interval);$('timer').textContent=reason==='Tiempo agotado'?'00:00:00':$('timer').textContent;
 $('submit').disabled=$('submit-end').disabled=true;const scores=sections.map((s,i)=>scoreSection(s.title,s,{marks:marks(s,i)}));
 const gate=gateOpposition(scores[0]),[t,a,b]=scores;
 const practical=!aux&&5*a.q>=6*a.n&&5*b.q>=6*b.n&&a.q*b.n+b.q*a.n>=4*a.n*b.n;
 const output=$('scores');output.replaceChildren(el('p',reason));
 scores.forEach((v,i)=>output.append(el('p',sections[i].title+': '+fmt(v.score)+' / '+sections[i].max+' · '+v.correct+' aciertos, '+v.wrong+' errores, '+v.blank+' blancos (sin reservas).','exam-score')));
 if(aux){
   output.append(el('p',gate==='ORDINARIO'?'Alcanzas el mínimo ordinario de 37,5 sobre 75.':gate==='PENDIENTE_CORTE_TRIBUNAL'?'Más de 30 y menos de 37,5 puntos. Solo una decisión del tribunal sobre el conjunto de aspirantes podría modificar el corte.':'No alcanzas el mínimo. Con 30 puntos o menos tampoco se supera el umbral excepcional.'));
 }else{
 output.append(el('p',gate==='ORDINARIO'?'Teoría: supera el mínimo ordinario de 20/40.':gate==='PENDIENTE_CORTE_TRIBUNAL'?'Teoría: por encima de 16/40, pero sin alcanzar 20/40. Solo podría superar por decisión colectiva del tribunal; no se presume.':'Teoría: no supera el mínimo; 16/40 o menos.'));
 output.append(el('p','Media práctica: '+fmt((a.score+b.score)/2)+' / 35. '+(gate!=='ORDINARIO'?'Resultado práctico solo orientativo; no se computa como superación oficial.':practical?'Cumple mínimos prácticos (10,5 por supuesto y media 17,5).':'No cumple los mínimos prácticos de ambos supuestos y media.')));
 if(gate==='ORDINARIO'&&practical)output.append(el('p','Total orientativo: '+fmt(t.score+(a.score+b.score)/2)+' / 75.'));
 }
 sections.forEach((s,i)=>s.questions.forEach((q,j)=>{const row=rendered[i][j];restore(i,j);row.radios.forEach(r=>r.disabled=true);row.clear.disabled=true;review(q,row,answers[i][j])}));
 $('result').hidden=false;$('result').focus();
}
function submit(){if(!allowed())return;if(window.confirm('¿Entregar todo el simulacro? Las respuestas quedarán bloqueadas.')){if(allowed())finish('Entrega voluntaria');}}
$('jump').addEventListener('change',()=>{const q=$($('jump').value);if(q){q.focus({preventScroll:true});q.scrollIntoView({block:'start'});}$('jump').value='';});
$('submit').addEventListener('click',submit);$('submit-end').addEventListener('click',submit);$('start').addEventListener('click',start);
$('restart').addEventListener('click',()=>{if(phase!=='finished')return;$('questions').replaceChildren();$('exam').hidden=$('result').hidden=true;answers=[];rendered=[];phase='ready';$('start').disabled=false;$('load-status').textContent='Modelo verificado. Listo para un nuevo intento.';$('start').focus()});
prepare().then(s=>{sections=s;phase='ready';$('load-status').textContent=printed+' preguntas verificadas. Listo para empezar.';$('start').disabled=false}).catch(e=>{phase='failed';$('load-status').textContent='No se puede iniciar el simulacro: '+e.message+'. Recarga cuando estén disponibles las fuentes.';console.error(e)});
