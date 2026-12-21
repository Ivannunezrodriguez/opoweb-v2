import {scoreSection} from './jccm-rubrica-comun.mjs';

const rows=[...document.querySelectorAll('li.caso')];
const keys=rows.map(row=>row.querySelector('details strong')?.textContent.trim().match(/^([A-D])\.$/)?.[1]);
const options=rows.map(row=>[...row.querySelectorAll(':scope > ol > li')]);
const regular=rows.slice(0,10), reserves=rows.slice(10);

function make(tag, label){
 const el=document.createElement(tag);
 if(label)el.textContent=label;
 return el;
}

if(rows.length===12 && keys.every(Boolean) && options.every(items=>items.length===4)){
 const panel=make('section');
 panel.className='panel';
 const title=make('h2','Autocorrección del supuesto');
 const instructions=make('p','Marca las respuestas en cada pregunta. Las reservas se corrigen aparte y no cambian la nota: en esta práctica no hay anulaciones.');
 const jump=make('a','Ir al resultado');
 jump.href='#resultado-supuesto';
 panel.append(title,instructions,jump);
 regular[0].parentElement.before(panel);

 const selects=rows.map((row,i)=>{
  const label=make('label',i<10?'Respuesta a la pregunta '+(i+1)+': ':'Respuesta de reserva '+(i-9)+': ');
  const choice=make('select');
  const empty=make('option','En blanco');empty.value='';
  choice.append(empty);
  for(const letter of ['A','B','C','D']){
   const opt=make('option',letter);opt.value=letter;choice.append(opt);
  }
  label.append(choice);
  const control=make('p');control.append(label);
  row.querySelector('details').before(control);
  return choice;
 });
 const feedback=rows.map(row=>{
  const message=make('p');message.hidden=true;
  row.querySelector('details').before(message);return message;
 });

 const result=make('section');
 result.className='panel';result.id='resultado-supuesto';result.tabIndex=-1;
 const score=make('p','Todavía no has corregido tus respuestas.');
 score.setAttribute('role','status');
 const check=make('button','Corregir respuestas');check.type='button';
 const reset=make('button','Borrar respuestas');reset.type='button';
 const actions=make('p');actions.append(check,' ',reset);
 result.append(make('h2','Resultado del supuesto'),actions,score);
 document.querySelector('main').append(result);

 const display=new Intl.NumberFormat('es-ES',{maximumFractionDigits:3});
 check.addEventListener('click',()=>{
  const marks=selects.map((select,i)=>!select.value?'blank':select.value===keys[i]?'correct':'wrong');
  const {correct,wrong,blank,score:points}=scoreSection('case',{primary:10,reserve:2,max:35},{marks});
  feedback.forEach((note,i)=>{
   const kind=marks[i]==='correct'?'Correcta':marks[i]==='wrong'?'Incorrecta':'En blanco';
   note.textContent=kind+'. Respuesta correcta: '+keys[i]+'.'+(i>=10?' Reserva sin puntuación.':'');
   note.hidden=false;
  });
  score.textContent=display.format(points)+' de 35 puntos. '+'Aciertos: '+correct+'. Errores: '+wrong+'. En blanco: '+blank+'. Esta nota no determina si superas la parte práctica.';
 });
 const invalidate=()=>{
  if(feedback.some(note=>!note.hidden)){
   feedback.forEach(note=>{note.hidden=true;note.textContent='';});
   score.textContent='Has cambiado las respuestas. Vuelve a corregir para ver la nota.';
  }
 };
 selects.forEach(select=>select.addEventListener('change',invalidate));
 reset.addEventListener('click',()=>{
  selects.forEach(select=>{select.value='';});
  feedback.forEach(note=>{note.hidden=true;note.textContent='';});
  rows.forEach(row=>{row.querySelector('details').open=false;});
  score.textContent='Respuestas borradas.';
  selects[0].focus();
 });
}
