// Enlace conservador entre oportunidades y convocatorias seguidas.
// No identifica personas ni incorpora credenciales a las fichas del radar.
const norm=s=>String(s||'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/[^a-z0-9]+/g,' ').trim();
const orgKey=s=>{
 const t=norm(s);
 if(/diputacion (provincial )?de toledo/.test(t))return 'diputacion-toledo';
 if(/ayuntamiento de toledo\b/.test(t))return 'ayuntamiento-toledo';
 if(/la puebla de montalban/.test(t))return 'la-puebla';
 if(/olias del rey/.test(t))return 'olias';
 if(/las ventas con pena aguilera/.test(t))return 'las-ventas';
 if(/carranque/.test(t))return 'carranque';
 if(/universidad carlos iii|uc3m/.test(t))return 'uc3m';
 if(/cpeis/.test(t))return 'cpeis';
 return '';
};
const roleKey=s=>{
 const t=norm(s);
 if(/especialista (?:tic|(?:en )?tecnologias de la informacion y comunicaciones)\b/.test(t))return 'especialista-tic';
 if(/limpiador/.test(t))return 'limpieza';
 if(/auxiliar de edificios|auxiliar edificios|edificios e instalaciones/.test(t))return 'edificios';
 if(/auxiliar administrativ/.test(t))return 'auxiliar-administrativo';
 if(/administrativ/.test(t))return 'administrativo';
 return '';
};
export function matchTrackedCall(o,calls){
 const raw=[o.title,o.position,o.organism,o.location].filter(Boolean).join(' ');
 const org=orgKey(raw), role=roleKey([o.position,o.title].filter(Boolean).join(' '));
 if(!org||!role)return null;
 const candidates=calls.filter(c=>orgKey(c.nombre)===org && roleKey(c.nombre)===role);
 if(candidates.length!==1)return null; // Un solo candidato: no asignar seguimiento a procesos homónimos.
 const call=candidates[0];
 // El BOE enumera TIC y Vigilante: exige el rol y la referencia de esta convocatoria concreta.
 if(org==='ayuntamiento-toledo' && role==='especialista-tic' && (call.id!=='toledo-especialista-tic-c1-2026'||call.expediente!=='F/AE/C1/22'||!(/BOE-A-2026-26602$/.test(o.officialUrl||'')||/insert_number=5689&insert_year=2026$/.test(o.officialUrl||''))))return null;
 const boe=call.publicacionBOE?.referencia;
 const radarBoe=String(o.officialUrl||'').match(/BOE-A-\d{4}-\d+/i)?.[0];
 if(boe&&radarBoe&&boe.toUpperCase()!==radarBoe.toUpperCase())return null;
 // Comparar grupo si se conoce en ambos extremos.
 if(call.subgrupo&&o.group&&o.group!=='REVISAR'&&o.group!==call.subgrupo)return null;
 // Si la fuente permite conocer un número distinto, no igualar convocatorias diferentes
 // salvo la diferenciación explícita de turnos (4 plazas totales / 3 libres en Diputación).
 const counts=[call.plazas,call.plazasTurnoLibre].filter(x=>Number.isInteger(x));
 if(Number.isInteger(o.vacancies)&&counts.length&&!counts.includes(o.vacancies))return null;
 return call;
}
export function trackingState(call){
 const s=String(call?.estadoUsuario||'');
 if(/ADMITIDO|LISTADO_OFICIAL_ADMITIDOS/.test(s))return {label:/PROVISIONAL/.test(s)?'Admitido provisionalmente':'Admisión registrada en seguimiento',className:'admitted'};
 if(/INSCRITO|SOLICITUD_REGISTRADA|SOLICITUD_PRESENTADA/.test(s))return {label:/PENDIENTE_ADMISION/.test(s)?'Solicitud registrada · admisión pendiente':'Inscripción registrada',className:'registered'};
 if(/PENDIENTE_INSCRIPCION/.test(s))return {label:'Inscripción pendiente',className:'pending'};
 if(/DESCARTADO/.test(s))return {label:'Descartada en seguimiento',className:'excluded'};
 if(/PENDIENTE_DECISION/.test(s))return {label:'Decisión pendiente',className:'pending'};
 return {label:'En seguimiento · sin inscripción acreditada',className:'pending'};
}

export function trackedDeadline(call){
 const p=call?.plazoSolicitudes||{};
 // Solo plazos concretos asentados en la ficha. Nunca convertir un margen de seguimiento en plazo legal.
 if(p.fechaConfirmada && /^\d{4}-\d{2}-\d{2}$/.test(p.fechaConfirmada))return {iso:p.fechaConfirmada,verified:true};
 if(p.hasta && /^\d{4}-\d{2}-\d{2}$/.test(p.hasta))return {iso:p.hasta,verified:true};
 if(call?.id==='toledo-especialista-tic-c1-2026'&&p.estado==='ABIERTO'&&/^\d{4}-\d{2}-\d{2}$/.test(p.fechaTeoricaBOE||''))return {iso:p.fechaTeoricaBOE,verified:false,estimated:true,warning:p.advertencia||''};
 // Las bases de Olías contienen una contradicción; la fecha teórica BOE no es confirmación de cierre.
 if(p.fechaTeoricaBOE && /^\d{4}-\d{2}-\d{2}$/.test(p.fechaTeoricaBOE))return {iso:p.fechaTeoricaBOE,verified:false,disputed:true};
 return null;
}
export function decorateTracking(o,call,asOf){
 if(!call)return {...o,trackedCall:null};
 const deadline=trackedDeadline(call);
 const out={...o,trackedCall:call,trackingDeadline:deadline};
 if(deadline?.verified){
   out.deadline=out.deadline||deadline.iso;
   out.deadlineIso=out.deadlineIso||deadline.iso;
   if(deadline.iso<asOf)out.state='CERRADA';
   else if(out.state!=='NO_ACCESIBLE')out.state='PLAZO_ABIERTO';
 }
 if(deadline?.estimated && !out.deadlineIso && out.state!=='NO_ACCESIBLE' && !out.deadlineDisputed && !out.deadlineConflict){
   out.state=deadline.iso<asOf?'CIERRE_PROBABLE':'PLAZO_ABIERTO_ESTIMADO';
   out.applicationTerm=call.plazoSolicitudes.regla;
 }
 if(deadline?.disputed && !out.deadlineIso){
   out.applicationTerm=out.applicationTerm||'BOE: 20 días hábiles; BOP: 20 días naturales. Fecha final pendiente de aclaración.';
   out.deadlineDisputed=true;
   // Transcurridas ambas fechas posibles, señalar el cierre probable sin atribuir confirmación oficial.
   if(deadline.iso<asOf)out.state='CIERRE_PROBABLE';
 }
 return out;
}
