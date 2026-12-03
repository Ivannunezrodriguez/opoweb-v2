// Answer positions only; no questionnaire text or private data.
export const effectiveKey=Object.freeze([[1,"A"],[2,"B"],[3,"A"],[4,"B"],[5,"C"],[6,"D"],[7,"A"],[8,"C"],[9,"C"],[10,"B"],[11,"C"],[12,"D"],[13,"B"],[14,"B"],[15,"A"],[16,"D"],[17,"A"],[18,"B"],[19,"B"],[20,"B"],[22,"A"],[23,"B"],[24,"D"],[25,"B"],[26,"D"],[27,"B"],[28,"B"],[29,"C"],[30,"A"],[31,"D"],[32,"D"],[33,"B"],[34,"A"],[35,"D"],[36,"A"],[37,"B"],[38,"B"],[39,"A"],[40,"C"],[41,"C"],[42,"A"],[43,"D"],[44,"B"],[45,"D"],[46,"D"],[48,"C"],[49,"B"],[50,"A"],[51,"A"],[52,"D"],[53,"C"],[54,"B"],[55,"C"],[56,"B"],[57,"B"],[58,"D"],[59,"A"],[60,"C"],[61,"B"],[62,"C"],[63,"C"],[64,"D"],[65,"D"],[66,"B"],[67,"A"],[68,"C"],[69,"B"],[70,"C"],[72,"C"],[73,"B"],[74,"D"],[75,"A"],[76,"A"],[77,"D"],[78,"B"],[79,"B"],[80,"D"],[81,"C"],[82,"D"],[83,"A"],[84,"B"],[85,"D"],[86,"C"],[87,"B"],[88,"C"],[89,"A"],[90,"C"],[91,"D"],[92,"B"],[93,"D"],[94,"A"],[95,"D"],[96,"C"],[97,"C"],[98,"B"],[99,"A"],[100,"C"],[101,"B"],[102,"C"],[103,"D"]].map(x=>Object.freeze(x)));
export function gradeHistorical(entries, answers) {
 let correct=0,incorrect=0,blank=0;
 const results=entries.map(([number,key])=>{const given=answers[number]||"";const status=given===""?"blank":given===key?"correct":"incorrect";if(status==="blank")blank++;else if(status==="correct")correct++;else incorrect++;return {number,given,key,status};});
 return {correct,incorrect,blank,results};
}
export function mount(root){
 const form=root.querySelector('form'), out=root.querySelector('#historical-result'), details=root.querySelector('#historical-details');
 const grid=root.querySelector('#historical-grid'), summary=root.querySelector('#historical-progress');
 const excluded=new Set([21,47,71,104,105]);
 for(let n=1;n<=105;n++){
  const label=document.createElement('label');label.textContent='Pregunta '+n+(n>100?' (reserva)':'')+(excluded.has(n)?' · No computa':'');
  const select=document.createElement('select');select.name='q'+n;select.setAttribute('aria-label','Respuesta pregunta '+n);
  for(const [v,t] of [['','En blanco'],['A','A'],['B','B'],['C','C'],['D','D']]){const opt=document.createElement('option');opt.value=v;opt.textContent=t;select.append(opt);}
  label.append(select);grid.append(label);
 }
 const answers=()=>Object.fromEntries(Array.from(new FormData(form),([k,v])=>[Number(k.slice(1)),v]));
 function update(){const a=answers();summary.textContent=effectiveKey.filter(([n])=>a[n]).length+' / 100 respuestas evaluables marcadas';}
 form.addEventListener('change',()=>{update();out.textContent='';details.replaceChildren();});
 form.addEventListener('submit',e=>{e.preventDefault();const result=gradeHistorical(effectiveKey,answers());out.textContent='Aciertos: '+result.correct+' · Errores: '+result.incorrect+' · Blancos: '+result.blank+' (100 evaluables).';details.replaceChildren();for(const x of result.results){const li=document.createElement('li');li.textContent='Pregunta '+x.number+': '+(x.given||'En blanco')+' / clave '+x.key+' · '+({correct:'Correcta',incorrect:'Incorrecta',blank:'Sin responder'}[x.status]);details.append(li);} });
 form.addEventListener('reset',()=>{out.textContent='';details.replaceChildren();summary.textContent='0 / 100 respuestas evaluables marcadas';});
 update();
}
if(typeof document!=='undefined'){const root=document.querySelector('#historical-answer-sheet');if(root)mount(root);}
