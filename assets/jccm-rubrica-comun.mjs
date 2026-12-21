// Acierto menos un cuarto de error; reservas y recálculo del Anexo II.
const choices=new Set(['correct','wrong','blank']);

export function scoreSection(kind,{primary,reserve,max},{marks,cancelled=[]}={}){
 const printed=primary+reserve;
 if(!Array.isArray(marks)||marks.length!==printed
    ||Array.from(marks).some(x=>!choices.has(x)))
  throw new TypeError(kind+': se requieren '+printed+' marcas (correct, wrong o blank)');
 if(!Array.isArray(cancelled)||Array.from(cancelled).some(n=>!Number.isInteger(n)||n<1||n>printed)
    ||new Set(cancelled).size!==cancelled.length)
  throw new RangeError(kind+': posiciones impresas anuladas inválidas');
 const removed=new Set(cancelled), selected=[];
 // El orden de impresión agota primero las ordinarias no anuladas y después las reservas útiles.
 for(let pos=1;pos<=printed&&selected.length<primary;pos++)if(!removed.has(pos))selected.push(pos);
 if(!selected.length)throw new RangeError(kind+': sin preguntas evaluables');
 let correct=0, wrong=0;
 for(const pos of selected){
  if(marks[pos-1]==='correct')correct++;
  else if(marks[pos-1]==='wrong')wrong++;
 }
 const n=selected.length,q=Math.max(0,4*correct-wrong);
 return {selected,correct,wrong,blank:n-correct-wrong,n,q,score:max*q/(4*n)};
}

// Ambos turnos: mínimo ordinario al 50 % y posible corte colectivo solo por encima del 40 %.
export const gateOpposition=({q,n})=>q>=2*n?'ORDINARIO':5*q>8*n?'PENDIENTE_CORTE_TRIBUNAL':'NO_SUPERA';
