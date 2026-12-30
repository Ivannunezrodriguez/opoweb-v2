const UNKNOWN='DESCONOCIDO';
export const employmentLabels=Object.freeze({
 regime:Object.freeze({LABORAL:'Laboral',FUNCIONARIAL:'Funcionarial',ESTATUTARIO:'Estatutario',DESCONOCIDO:'Sin verificar'}),
 link:Object.freeze({CARRERA:'De carrera',FIJO:'Fijo',INTERINO:'Interino',TEMPORAL:'Temporal',INDEFINIDO_NO_FIJO:'Indefinido no fijo',DESCONOCIDO:'Sin verificar'}),
 modality:Object.freeze({PLAZA:'Plaza',PLAZA_Y_BOLSA:'Plaza y bolsa',BOLSA:'Solo bolsa',DESCONOCIDO:'Sin verificar'}),
 selectionSystem:Object.freeze({OPOSICION:'Oposición',CONCURSO_OPOSICION:'Concurso-oposición',CONCURSO:'Concurso',OTRO:'Otro sistema acreditado',DESCONOCIDO:'Sin verificar'})
});
export const employmentFields=Object.freeze({
 regime:'Régimen',link:'Vínculo principal',modality:'Modalidad',selectionSystem:'Sistema selectivo'
});
export const employmentDefaults=Object.freeze(Object.fromEntries(Object.keys(employmentFields).map(key=>[key,'TODAS'])));
const value=(key,code)=>typeof code==='string'&&Object.hasOwn(employmentLabels[key],code)?code:UNKNOWN;
export function employmentOf(row){
 const e=row?.employmentClassification;
 const result=Object.fromEntries(Object.keys(employmentFields).map(key=>[key,value(key,e?.[key])]));
 result.pool=result.modality==='PLAZA_Y_BOLSA'&&e?.pool?{regime:value('regime',e.pool.regime),link:value('link',e.pool.link)}:null;
 result.source=null;
 if(e?.evidence?.scope==='PARRAFO_DE_PUESTO'||e?.evidence?.scope==='BASES_DEL_PUESTO'){
  try{
   const url=new URL(e.evidence.url);
   const canonical=url.protocol==='https:'&&!url.username&&!url.password&&!url.port;
   const boe=e.evidence.scope==='PARRAFO_DE_PUESTO'&&['boe.es','www.boe.es'].includes(url.hostname)&&url.pathname==='/diario_boe/txt.php'&&/^BOE-A-\d{4}-\d+$/.test(url.searchParams.get('id')||'');
   const bop=e.evidence.scope==='BASES_DEL_PUESTO'&&url.hostname==='bop.diputoledo.es'&&url.pathname==='/webEbop/DocGet';
   const municipal=e.evidence.scope==='BASES_DEL_PUESTO'&&url.hostname==='www.pueblademontalban.com'&&url.pathname==='/wp-content/imagenes/Anuncio_2026-1965.pdf';
   if(canonical&&(boe||bop||municipal))result.source={url:url.href,label:boe?'Párrafo del puesto en el BOE':'Bases oficiales del puesto'};
  }catch{}
 }
 return result;
}
export function matchesEmployment(row,filters){
 return Object.keys(employmentFields).every(key=>{
  const selected=filters?.[key];
  return typeof selected!=='string'||!Object.hasOwn(employmentLabels[key],selected)||value(key,row?.employmentClassification?.[key])===selected;
 });
}
