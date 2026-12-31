// Shared, deterministic presentation rules for the public-employment radar.
// No title/location/group/deadline/eligibility is considered verified unless present in an official source.
const followup = /\b(?:acta(?:s)?(?:\s+(?:final|de|del))?|lista(?:do)?s?\s+(?:provisional(?:es)?|definitiv[ao]s?|de\s+(?:personas?\s+)?admitid[oa]s?|de\s+(?:personas?\s+)?excluid[oa]s?)|resoluci[oó]n\s+de\s+aprobados|calificacion(?:es)?|resultado(?:s)?|propuesta\s+de\s+adjudicaci[oó]n|adjudicaci[oó]n|nombramiento(?:s)?|toma\s+de\s+posesi[oó]n|plantilla\s+(?:correctora|de respuestas)|correcci[oó]n\s+de\s+errores|subsanaci[oó]n|tribunal\s+calificador|fecha\s+de\s+examen|aviso\s+de\s+celebraci[oó]n\s+de\s+pruebas)\b/i;
// Una actualización de funcionamiento de bolsa ya constituida no es una nueva inscripción.
const existingBagStatus=/\b(?:estado\s+(?:actual\s+)?de\s+(?:la\s+)?bolsa|diligencia\s+(?:de\s+)?activaci[oó]n\s+(?:de\s+)?(?:la\s+)?bolsa|relaci[oó]n\s+de\s+integrantes\s+de\s+(?:la\s+)?bolsa|bolsa\s+(?:ya\s+)?constituida|orden\s+de\s+llamamiento\s+(?:de\s+)?(?:la\s+)?bolsa)\b/i;
const qualificationDefault=/^(?:revisar bases|por revisar|pendiente|no consta|—)$/i;
const amendNotice=/\b(?:acumulaci[oó]n\s+de\s+(?:una\s+)?plaza|ampliaci[oó]n\s+del\s+plazo|modificaci[oó]n\s+de\s+(?:bases|convocatoria)|rectificaci[oó]n\s+de\s+(?:bases|convocatoria)|ampliaci[oó]n\s+de\s+bolsa)\b/i;
const roleNames=/\b(?:auxiliar(?:es)?(?:\s+administrativ[oa]s?)?|administrativ[oa]s?|limpiador(?:a|es|as)?|conserje(?:s)?|ordenanza(?:s)?|subaltern[oa]s?|pe[oó]n(?:es)?|oficial(?:es)?\s+(?:de|primera|segunda)|t[eé]cnic[oa]s?(?:\s+(?:auxiliar|de apoyo|inform[aá]tic[oa]|de sistemas|de mantenimiento))?|programador(?:a|es)?|inform[aá]tic[oa]s?|electronic[oa]s?|vigilante(?:s)?\s*\/?(?:a)?\s+controlador|jardiner[oa]s?|electricista(?:s)?|socorrista(?:s)?|personal\s+de\s+(?:limpieza|mantenimiento)|operari[oa]s?|trabajador(?:a|es|as)?\s+social(?:es)?)\b/i;
const numbers={un:1,uno:1,una:1,dos:2,tres:3,cuatro:4,cinco:5,seis:6,siete:7,ocho:8,nueve:9,diez:10,once:11,doce:12,quince:15,veinte:20};
const generic=/^(?:resoluci[oó]n|anuncio|convocatoria|oferta de empleo p[uú]blico|aprobaci[oó]n de bases|plazas?\s+(?:de|para)\s+(?:personal|la plantilla))\b/i;

function clean(s){return String(s??'').replace(/\s+/g,' ').trim()}
function rawRole(title){
  const t=clean(title);
  // BOE role paragraphs may use the official spelling Auxiliar-Administrativo/a.
  // Match only the explicitly named compound after plaza(s) de/para; do not infer group or qualification.
  if(/\bplazas?\s+(?:de|para)\s+auxiliar(?:es)?\s*[-–‑]\s*administrativ[oa]s?(?:\s*\/\s*[ao]s?)?(?=\s*(?:[,.;—]|$)|\s+(?:pertenecient[ea]s?|por|mediante|en\s+turno)\b)/i.test(t))return 'Auxiliar Administrativo';
  let match=t.match(/(?:\b(?:\d+|un[ao]?|dos|tres|cuatro|cinco|seis|siete|ocho|nueve|diez|once|doce)\s+)?plazas?\s+(?:de|para)\s+(.{2,110}?)(?=\s+(?:de la plantilla|de personal|por el sistema|con car[aá]cter|mediante|en turno|en acceso|a tiempo|por concurso|,|\.|;|—)|$)/i);
  if(match){
    const value=clean(match[1]).replace(/^(?:personal\s+(?:laboral|funcionario)\s+de\s+)/i,'').replace(/\s+(?:por\s+(?:turno|el|concurso)|en\s+turno|en\s+(?:Getafe|Toledo)|adscrit[oa]\s+al|del\s+Ayuntamiento).*$/i,'').trim();
    if(roleNames.test(value) && !/^(?:personal|puestos|trabajo)$/i.test(value))return value.slice(0,90);
  }
  match=t.match(/\bbolsa(?:\s+(?:de\s+)?trabajo|\s+de\s+empleo)?\s+(?:de|para)\s+(.{2,100}?)(?=[,.;—]|\s+(?:del|de la|por|con|en el|para sustituciones)\b|$)/i);
  if(match && roleNames.test(match[1]))return clean(match[1]).replace(/^personal\s+laboral\s+temporal\s+para\s+/i,'').replace(/\s+por\s+(?:turno|el).*$/i,'').slice(0,90);
  match=t.match(/\b(?:contrataci[oó]n|selecci[oó]n|convocatoria)\s+(?:urgente\s+)?(?:temporal\s+)?(?:de|para)\s+((?:personal\s+)?(?:auxiliar|administrativ|limpiador|conserje|ordenanza|t[eé]cnic|pe[oó]n|jardiner|electricista|inform[aá]tic|socorrista)[\wÀ-ÿ /-]{0,80})/i);
  if(match)return clean(match[1]).replace(/\s+(?:adscrit[oa]|de la plantilla|por|mediante|en Getafe|en Toledo)\b.*$/i,'').slice(0,90);
  // A named, short call can be sufficient even when its title does not use "plaza".
  if(t.length<120 && roleNames.test(t) && /\b(?:bolsa|selecci[oó]n|contrataci[oó]n|convocatoria)\b/i.test(t)){
    const start=t.search(roleNames);
    return t.slice(start).replace(/[.;,].*$/,'').slice(0,90);
  }
  return null;
}
function countVacancies(title){
  const m=clean(title).match(/\b(\d+|un[ao]?|dos|tres|cuatro|cinco|seis|siete|ocho|nueve|diez|once|doce|quince|veinte)\s+plazas?\b/i);
  return m? (/^\d+$/.test(m[1])?Number(m[1]):numbers[m[1].toLowerCase()]||null):null;
}
function dateISO(value){
 const raw=clean(value);
 if(/^\d{4}-\d{2}-\d{2}$/.test(raw)){
  const d=new Date(raw+'T12:00:00Z');
  return Number.isNaN(d.getTime())||d.toISOString().slice(0,10)!==raw?null:raw;
 }
 const m=raw.match(/^(\d{1,2})\/(\d{1,2})\/(\d{4})$/);
 if(!m)return null;
 const iso=m[3]+'-'+m[2].padStart(2,'0')+'-'+m[1].padStart(2,'0');
 const d=new Date(iso+'T12:00:00Z');
 return Number.isNaN(d.getTime())||d.toISOString().slice(0,10)!==iso?null:iso;
}
function municipality(o){
 const t=clean(o.title), org=clean(o.organism);
 const m=t.match(/\b(?:del|de la)\s+(?:Ayuntamiento de|Diputaci[oó]n Provincial de|Universidad de)\s+([^,(.;—]+)/i);
 if(m)return clean(m[1]);
 if(/^AYUNTAMIENTO DE\s+/i.test(org))return org.replace(/^AYUNTAMIENTO DE\s+/i,'');
 const l=clean(o.location);
 if(l && !/\b(?:verificar destino|comprobar destino)\b/i.test(l))return l;
 return o.zone==='TOLEDO'?'Provincia de Toledo (municipio por comprobar)':'Sur de Madrid (centro por comprobar)';
}
function institution(o){
 const org=clean(o.organism);
 const m=clean(o.title).match(/\b(?:Ayuntamiento de|Diputaci[oó]n Provincial de|Universidad Carlos III de Madrid|Universidad de)\s+([^,(.;—]+)/i);
 if(/^II\.\s*Autoridades|^Consultar anuncio$/i.test(org) && m){
   if(/Ayuntamiento/i.test(o.title))return 'Ayuntamiento de '+clean(m[1]);
   if(/Diputaci[oó]n/i.test(o.title))return 'Diputación Provincial de '+clean(m[1]);
   return 'Universidad '+clean(m[1]);
 }
 return org||'Organismo por identificar';
}
// Explicit review of admission conditions. This helper is for private/manual
// assessment only; never serialize personal review results into the public feed.
export function evaluateReviewedAdmission(requirements,{complete=false}={}){
 if(!Array.isArray(requirements)||!requirements.length)return 'REVISAR';
 const valid=r=>{
  if(!r||typeof r.literal!=='string'||!r.literal.trim()||!['CUMPLE','NO_CUMPLE','REVISAR'].includes(r.result))return false;
  try{const u=new URL(r.sourceUrl);return u.protocol==='https:'&&!u.username&&!u.password;}catch{return false;}
 };
 if(requirements.some(r=>valid(r)&&r.result==='NO_CUMPLE'))return 'NO_CUMPLE';
 return complete===true&&requirements.every(r=>valid(r)&&r.result==='CUMPLE')?'CUMPLE':'REVISAR';
}
export function normalizeOpportunity(o,asOf){
 const title=clean(o.title);
 // A subscription link is navigation, not a call. Restrict to the observed official RSS endpoint.
 const madridSubscription=o.source==='DIRECT'&&/^https:\/\/sede\.comunidad\.madrid\/bolsa-empleo\/feed\/?(?:\?[^#]*)?$/i.test(o.officialUrl||'')&&/^suscribirse\s+a\s+bolsa\s+de\s+empleo$/i.test(title);
 const navigationOnly=madridSubscription||(o.source==='DIRECT'&&/^(?:contrataci[oó]n(?:\s+p[uú]blica)?|selecci[oó]n(?:\s+de\s+personal)?|personal|recursos\s+humanos)$/i.test(title));
 // Madrid's permanent labour pools: Block I derives from previous selection;
 // Block II may admit new applicants. Keep Block I visible as follow-up,
 // not an inscribable new opportunity. Restrict to the exact official host
 // and explicit title; never infer a closure date or merge different pools.
 // https://www.comunidad.madrid/empleo/bolsas-unicas-permanentemente-abiertas
 const madridFirstBlock=o.source==='DIRECT'&&/^https:\/\/sede\.comunidad\.madrid\/oferta-empleo\/[a-z0-9-]+(?:\?[^#]*)?$/i.test(o.officialUrl||'')&&/^Bolsa de trabajo\b.*\bBloque I\s*$/i.test(title);
 const uclmFinalPool=o.source==='DIRECT'&&/^UCLM tablón(?:\s*·|$)/i.test(o.organism||'')&&/^https:\/\/www\.sede\.uclm\.es\/eAdmin\/Tablon\.do\?action=verAnuncio&id=[0-9a-f]{16}$/i.test(o.officialUrl||'')&&/\bbolsa de trabajo definitiva por campus\b/i.test(title)&&!/\b(?:convocatori[ao]s?|solicitud(?:es)?|inscripci[oó]n|apertura|ampliaci[oó]n)\b/i.test(title);
 // Exact reviewed phase documents, not new applications. Keep the notice and
 // suppress registration dates: a publication/exposure period is not a deadline.
 const reviewedPhases=[
  ['DIRECT','bff86b9b55f4d0128113','https://sede.escalona.es/eAdmin/Tablon.do?action=verAnuncio&id=43CE56B021599246',/^2 PLAZAS LIBRES POLICIA LOCAL - CONVOCATORIA/i,'Tablón de Escalona, anuncio 571997 de 30/12/2026: contenido «ANUNCIO RESOLUCIÓN NOMBRAMIENTO»; período de exposición, no inscripción.'],
  ['DIRECT','e9d1edc9ba962ccdeaf2','https://sede.comunidad.madrid/oferta-empleo/bupa-personal-auxiliar-servicios-b-i',/^Bolsa única permanentemente abierta Personal Auxiliar de Servicios Bloque I \(2021\)$/i,'E4717: primer bloque derivado de Orden 557/2021, exige 8 puntos en el primer ejercicio; acreditación cerrada el 12/08/2026, no nueva inscripción.'],
  ['DIRECT','3ac260822a8221b12017','https://www.diputoledo.es/global/50/1155/7171/opcion',/constituci[oó]n bolsa/i,'Decreto 37970 de constitución de bolsa tras proceso selectivo; no nueva inscripción.'],
  ['DIRECT','d2f9499a95810e1aa285','https://www.toledo.es/wp-content/uploads/2026/10/bolsa-informador-auxiliar-turistico.pdf',/Resoluci[oó]n n[ºo.]?\s*9762/i,'Relación de posición en bolsa ya constituida, firmada 12/11/2026; no nueva inscripción.'],
  ['DIRECT','8791b326111a8da3cc39','https://sede.fuensalida.es/eAdmin/Tablon.do?action=verAnuncio&id=689D7B54B3FA4F47',/59\/2025 PROCESO SELECTIVO/i,'Resultado final y alegaciones del tercer ejercicio; exposición en tablón, no plazo de inscripción.'],
  ['BOCM','cfbe9ff90459a10e2821','https://www.bocm.es/bocm-20261228-84',/Pinto.*Proceso selectivo/i,'Decreto 2026/11794: nueva designación de tribunal de Técnico/a Auxiliar de Emergencias; no nueva inscripción.']
 ];
 const reviewedPhase=reviewedPhases.find(([source,id,url,pattern])=>o.source===source&&o.id===id&&o.officialUrl===url&&pattern.test(title));
 const reviewedMunicipalityConflict=o.source==='BOCM'&&o.id==='7e295814a5e36393e1db'&&o.officialUrl==='https://www.bocm.es/bocm-20261229-78'&&/San Mart[ií]n de la Vega/i.test(title);
 const phaseFollowup=!!reviewedPhase||uclmFinalPool||madridFirstBlock||followup.test(title)||amendNotice.test(title)||existingBagStatus.test(title)||/\b(?:composici[oó]n\s+de\s+(?:la\s+)?(?:ampliaci[oó]n\s+de\s+)?bolsa|bolsa\s+[uú]nica\s+provisional|exclusi[oó]n\s+temporal\s+o\s+alta\s+de\s+la\s+bolsa)\b/i.test(title);
 const role=clean(o.position)||rawRole(title);
 const knownRole=!!role && roleNames.test(role);
 // Exact reviewed restrictions: preserve the historical entry but do not
 // present a closed access route as a candidate for general recruitment.
 const restrictedAccess=o.source==='BOE'&&o.id==='6313802c46276877fb24'&&
  /^https:\/\/(?:www\.)?boe\.es\/diario_boe\/txt\.php\?id=BOE-A-2026-27058$/.test(o.officialUrl||'')&&/Ayuntamiento de Alcorc[oó]n/i.test(title)?
  'Promoción interna según BOE-A-2026-27058; no acceso libre.':
  o.source==='BOP Toledo'&&o.id==='8e77c185e0380180e1ea'&&
  /^https:\/\/bop\.diputoledo\.es\/webEbop\/DocGet\?id=26125875(?:;|%3B)0&insert_number=5884&insert_year=2026$/i.test(o.officialUrl||'')&&/funcionarizaci[oó]n del personal laboral activo/i.test(title)?
  'Funcionarización reservada al personal laboral fijo activo de Montesclaros (base tercera BOP 5884/2026).':null;
 const officialUrl=/^https:\/\//i.test(o.officialUrl||'')?o.officialUrl:null;
 // Discrepancias entre reglas documentadas bloquean la fecha automática hasta cotejo oficial.
 const deadlineConflict=Boolean(o.applicationRuleConflict||o.deadlineDisputed);
 const vacancyConflict=Boolean(o.vacanciesDisputed||o.vacancyConflict);
 const iso=deadlineConflict?null:dateISO(o.deadline);
 const reviewedDeadline=reviewedPhase||reviewedMunicipalityConflict?null:iso;
 // Una OEP anuncia plazas futuras: no abre solicitudes. Ni una fecha importada,
 // ni un estado heredado del feed pueden convertirla en plazo abierto.
 const offersMention=/\bOEP\b|ofertas?\s+(?:de\s+)?empleo\s+p[uú]blico/i.test(title);
 const explicitCall=/\bconvocatori[ao]s?\s+(?:para\s+proveer|de\s+plazas|de\s+proceso|del\s+proceso)|\bse\s+convoca(?:n)?\b|\bconvocatoria\s+de\s+acceso\b/i.test(title);
 const isOffer=!reviewedPhase&&(o.tipoPublicacion==='OFERTA_EMPLEO_PUBLICO_NO_CONVOCATORIA' || (offersMention&&!explicitCall));
 // Valdemoro reports completed/archived recruitment in the official detail
 // title AND slug. Keep its historical record without inventing a deadline.
 // If an explicit current/future deadline conflicts, leave review unchanged.
 const valdemoroTerminal=o.source==='DIRECT'&&(/^https:\/\/www\.valdemoro\.es\/ope\/[a-z0-9-]+-(?:archivad[oa]|concluid[oa])\/?(?:\?[^#]*)?$/i.test(o.officialUrl||'')||(o.id==='15baae9f0ef50e18aa4a'&&o.officialUrl==='https://www.valdemoro.es/ope/una-plaza-de-recaudadora-interinoarchivado'))&&/\b(?:archivad[oa]|concluid[oa])\)?$/i.test(title)&&(!iso||iso<asOf)&&!deadlineConflict;
 const closed=!!iso && iso<asOf;
 const status=valdemoroTerminal?'CERRADA':reviewedMunicipalityConflict?'REVISAR':isOffer?'PREVISTA':phaseFollowup?'SEGUIMIENTO':closed?'CERRADA':iso?'PLAZO_ABIERTO':'REVISAR';
 const vacancies=vacancyConflict?null:((Number.isInteger(o.vacancies)&&o.vacancies>0)?o.vacancies:countVacancies(title));
 // Exact official SERMAS pool requirements, independently read in the institutional
 // information sheet (not the whole bases, and not a successful crawler attempt).
 // Do not infer incompatibility from the C1/C2 group or from the word Técnico.
 const madridReviewedQualifications=[
  ['0877ac583ff1c962010b','ts-higiene-bucodental','Bolsa Única de empleo temporal de Técnico Superior en Higiene Bucodental. Inscripción y aportación de méritos','Técnico Superior de Higiene Bucodental','E4599'],
  ['ffe326166ed43223a982','bolsa-sanidad-tecnico-superior-dietetica','Bolsa única de empleo temporal de Técnico Superior en Dietética y Nutrición. Inscripción y aportación de méritos','Título de Formación Profesional de Grado Superior en Dietética y Nutrición o titulación equivalente','E5850'],
  ['511d9efbc81bde73613a','tecnico-emergencias-sanitarias','Bolsa única de empleo temporal de Técnico en Emergencias Sanitarias SUMMA 112. Inscripción y aportación de méritos','Formación Profesional de Grado Medio de Técnico en Emergencias Sanitarias','E3635'],
  ['6e1aa20c15ec3df4b8d7','trabajador-social-2','Bolsa única de empleo temporal de Trabajador Social. Inscripción y aportación de méritos','Grado en Trabajo Social o Diplomado Universitario en Trabajo Social','E3679']
 ];
 const incomingQualification=clean(o.qualification);
 const madridReviewed=o.source==='DIRECT'&&madridReviewedQualifications.find(([id,slug,expected,qualification])=>
   o.id===id&&o.officialUrl==='https://sede.comunidad.madrid/oferta-empleo/'+slug&&title===expected&&
   (!incomingQualification||qualificationDefault.test(incomingQualification)||incomingQualification===qualification)&&
   (!o.qualificationEvidence||o.qualificationEvidence.qualification===qualification));
 const qualification=madridReviewed?madridReviewed[3]:incomingQualification;
 const knownQualification=qualification&&!qualificationDefault.test(qualification);
 const group=/^(?:AP|B|C1|C2|A1|A2)$/.test(o.group||'')?o.group:(clean(o.organism).match(/(?:^|[·|,;])\s*(A1|A2|B|C1|C2|AP)(?=\s*(?:[·|,;]|$))/i)?.[1]||'REVISAR');
 const specificDegree=/^Grado\s+en\s+/i.test(qualification)&&!/\b(?:t[eé]cnic[oa]|formaci[oó]n\s+profesional|bachiller|ESO)\b/i.test(qualification);
 // El grupo es una señal de revisión, nunca prueba literal de un requisito.
 const explicitUniversity= /\b(?:t[ií]tulo\s+de\s+grado\s+universitario|licenciatura|diplomatura|doctorado|graduad[oa]\s+universitari[oa])\b/i.test(qualification)||specificDegree;
 const alternativeFP=/\b(?:o|alternativamente)\s+(?:(?:el|la|un|una)\s+)?(?:t[ií]tulo\s+de\s+)?(?:t[eé]cnic[oa](?:\s+superior)?|formaci[oó]n\s+profesional|bachiller|ESO|graduad[oa]\s+en\s+educaci[oó]n\s+secundaria)\b/i.test(qualification);
 const ineligible=(!!madridReviewed&&o.detailsStatus==='LEIDO')||(knownQualification&&explicitUniversity&&!alternativeFP&&o.detailsStatus==='LEIDO');
 // An academic match is not an admission decision. A complete, manually
 // reviewed assessment must be tied to the actual qualification evidence
 // and all mandatory requirements, not to a job group or a stale flag.
 const compatibility=restrictedAccess||ineligible?'NO_CUMPLE':'REVISAR';
 const qualificationAssessment=ineligible?'NO_CUMPLE':knownQualification?'REVISAR':'SIN_ACREDITAR';
 const additionalAdmissionPending=Array.isArray(o.additionalRequirements)&&o.additionalRequirements.some(r=>r&&typeof r.literal==='string'&&r.literal.trim());
 const access=clean(o.access);
 const kind=isOffer?'Oferta de empleo (sin convocatoria)':/\b(?:bolsa|lista\s+de\s+espera)\b/i.test(title)?'Bolsa':/\bsustituci[oó]n(?:es)?\b|\bsuplencia(?:s)?\b/i.test(title)?'Sustitución':/\binterin(?:o|a|os|as|idad|idades)\b/i.test(title)?'Interinidad':/contrataci[oó]n\s+temporal|personal\s+laboral\s+temporal|contrato\s+temporal/i.test(title)?'Temporal':/personal\s+laboral\s+fijo|contrato\s+indefinido/i.test(title)?'Laboral fijo':/funcionari[oa]\s+de\s+carrera/i.test(title)?'Funcionario de carrera':/plazas?|convocatoria|bases/i.test(title)?'Oposición / proceso selectivo':'Por determinar';
 const actionable=(!madridReviewed||o.detailsStatus==='LEIDO')&&!reviewedMunicipalityConflict&&!valdemoroTerminal && !navigationOnly && !isOffer && !phaseFollowup && !restrictedAccess && !ineligible && !deadlineConflict && !vacancyConflict && knownRole && !!officialUrl;
 return {
  ...o,title,navigationOnly,position:knownRole?role:null,organism:institution(o),
  location:reviewedMunicipalityConflict?'Municipio por comprobar (BOCM: encabezado y cuerpo discrepantes)':municipality(o),vacancies,deadlineConflict,vacancyConflict,deadline:isOffer||reviewedPhase||reviewedMunicipalityConflict?null:(iso?o.deadline:null),
  deadlineIso:isOffer||reviewedPhase||reviewedMunicipalityConflict?null:iso,group,qualification:knownQualification?qualification:null,
  access:access&&!qualificationDefault.test(access)?access:null,
  ...(restrictedAccess?{reason:restrictedAccess}:{}),
  ...(madridReviewed?{qualificationEvidence:{qualification,literal:qualification,sourceUrl:o.officialUrl,reviewedBase:'ficha SERMAS '+madridReviewed[4],checkedAt:'2026-12-30'}}:{}),
  ...(reviewedPhase?{reason:reviewedPhase[4]}:{}),
  ...(reviewedMunicipalityConflict?{reason:'BOCM 20261229-78: encabezado San Martín de la Vega, cuerpo y sede San Martín de Valdeiglesias; verificar municipio y bases antes de computar plazo.'}:{}),
  kind:reviewedPhase?(['3ac260822a8221b12017','d2f9499a95810e1aa285','e9d1edc9ba962ccdeaf2'].includes(reviewedPhase[1])?'Bolsa':'Oposición / proceso selectivo'):kind,state:valdemoroTerminal?'CERRADA':restrictedAccess||ineligible?'NO_ACCESIBLE':(vacancyConflict&&!isOffer&&!phaseFollowup?'REVISAR':status),phaseFollowup,offerWithoutCall:isOffer,notAccessible:!!(restrictedAccess||ineligible),actionable,knownQualification:!!knownQualification,
  completeness:(knownRole?1:0)+(vacancies!=null?1:0)+(reviewedDeadline?1:0)+(knownQualification?1:0)+(group!=='REVISAR'?1:0),
  informationPending:!knownRole||!reviewedDeadline||!knownQualification,
  ...(valdemoroTerminal?{reason:'El detalle oficial municipal identifica el proceso como archivado o concluido. No abre un nuevo plazo.'}:{}),
  compatibility,qualificationAssessment,additionalAdmissionPending,
  officialUrl
 };
}
// Prefer verified vacancy counts and grounded locality, never invent distances.
const nearToledo=new Set(['toledo','olias del rey','bargas','cobisa','argas','nambroca','burguillos de toledo','mocejon','magán','magan','layos','guadamur','polan','polán']);
function localityTier(o){
 const location=clean(o.location).normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase();
 if(!location || /por comprobar|sin verificar|provincia de|sur de madrid/.test(location))return 0;
 if(location==='toledo'||/^toledo[, (]/.test(location))return 4;
 for(const place of nearToledo)if(location===place||location.startsWith(place+',')||location.startsWith(place+' ('))return 3;
 // Named destination in province: geographic closeness cannot be inferred from the province alone.
 return o.zone==='TOLEDO'?2:o.zone==='MADRID_SUR'?1:0;
}
function priorityScore(o){
 const vacancyScore=o.vacancies==null?0:Math.min(40,40*Math.log1p(o.vacancies)/Math.log(35));
 const locationScore=localityTier(o)*7.5;
 // Only official-source-confirmed C2/AP and named administrative/technical roles receive a fit signal.
 const fitScore=o.group==='C2'?12:o.group==='AP'?9:o.group==='C1'?10:0;
 const roleScore=/auxiliar|administrativ|informat|electr[oó]nic|mantenimiento/i.test(o.position||'')?8:0;
 const urgency=o.state==='PLAZO_ABIERTO'?10:o.state==='REVISAR'?5:0;
 return vacancyScore+locationScore+fitScore+roleScore+urgency;
}
export function classifyRadarEntries(items,asOf){
 return items.map(x=>normalizeOpportunity(x,asOf)).sort((a,b)=>{
  const pri=x=>x.state==='PLAZO_ABIERTO'?3:x.state==='REVISAR'?2:x.state==='PREVISTA'?1:0;
  return Number(b.actionable)-Number(a.actionable)||pri(b)-pri(a)||
    priorityScore(b)-priorityScore(a)||b.completeness-a.completeness||
    String(b.firstSeen||'').localeCompare(String(a.firstSeen||''));
 });
}

const TOLEDO_BOE='https://www.boe.es/diario_boe/txt.php?id=BOE-A-2026-26602';
// Requisitos cotejados con la base 2.c de los dos anuncios, página inicial.
const toledoQualifications={
 '5689':{
  qualification:'Bachiller o Técnico',
  literal:'Bachiller o Técnico expedido por la Administración Educativa competente',
  accepted:/^Bachiller o T[eé]cnico$/i
 },
 '5690':{
  qualification:'Graduado en Educación Secundaria Obligatoria o equivalente',
  literal:'Graduado en Educación Secundaria Obligatoria o equivalente',
  accepted:/^Graduado en Educaci[oó]n Secundaria Obligatoria o equivalente(?:, o estar en condiciones de obtenerlo en la fecha en que finalice el plazo de presentaci[oó]n de solicitudes)?$/i
 }
};
const reviewedToledoPairs=[
 ['9c29637580d355580923','d88e12797eaac125e0ea','26125674','5689','C1',
  /Tecnolog[ií]as de la Informaci[oó]n y Comunicaciones/i,/Especialista TIC.*F\/AE\/C1\/22/i,
  'Técnico/a Especialista en Tecnologías de la Información y Comunicaciones'],
 ['12684533122106303f2a','018fada4f712b2970e65','26125675','5690','C2',
  /Vigilante\/a Controlador de la Estaci[oó]n de Autobuses/i,/Vigilante\/a Controlador\/a de la Estaci[oó]n de Autobuses/i,
  'Vigilante/a Controlador/a de la Estación de Autobuses']
];
// BOE 314/26602 remite al BOP 235 y enumera dos puestos distintos. Emparejar solo
// sus registros cotejados, no por URL BOE común ni por similitud de títulos.
export function groupReviewedToledoCards(rows){
 const byId=new Map(), repeated=new Set(), replacements=new Map(), hidden=new Set();
 for(const row of rows){
  if(byId.has(row.id))repeated.add(row.id);
  byId.set(row.id,row);
 }
 const cleanRow=r=>r&&/^ayuntamiento de toledo$/i.test(clean(r.organism))&&r.vacancies===2&&
  !r.phaseFollowup&&!r.offerWithoutCall&&!r.navigationOnly&&!r.vacancyConflict&&!r.vacanciesDisputed&&
  !r.deadlineConflict&&!r.deadlineDisputed&&!r.applicationRuleConflict;
 for(const [boeId,bopId,doc,number,group,boeRole,bopRole,position] of reviewedToledoPairs){
  const a=byId.get(boeId), b=byId.get(bopId);
  const bop='https://bop.diputoledo.es/webEbop/DocGet?id='+doc+';0&insert_number='+number+'&insert_year=2026';
  if(repeated.has(boeId)||repeated.has(bopId)||!cleanRow(a)||!cleanRow(b)||
     a.source!=='BOE'||a.officialUrl!==TOLEDO_BOE||!boeRole.test(a.title||'')||
     b.source!=='BOP Toledo'||String(b.officialUrl).replace('%3B',';')!==bop||!bopRole.test(b.title||'')||
     b.group!==group||!['REVISAR',group].includes(a.group)||b.deadline||b.deadlineIso||
     (b.applicationRule?.trigger&&!['SIN_IDENTIFICAR','BOE'].includes(b.applicationRule.trigger))||
     (b.applicationRule?.days!=null&&b.applicationRule.days!==20)||
     (b.applicationRule?.unit&&!['SIN_IDENTIFICAR','HABILES'].includes(b.applicationRule.unit)))continue;
  const q=toledoQualifications[number];
  const baseUrl=bop.replace(';','%3B');
  // If the feed starts reporting a different academic requirement, leave both
  // notices available rather than obscuring the discrepancy.
  if([a,b].some(r=>clean(r.qualification)&&!qualificationDefault.test(clean(r.qualification))&&
    !q.accepted.test(clean(r.qualification))))continue;
  replacements.set(boeId,{...a,position,group,relatedDismissalId:bopId,isNew:!!(a.isNew||b.isNew),
   qualification:q.qualification,
   qualificationEvidence:{qualification:q.qualification,literal:q.literal,sourceUrl:baseUrl+'#page=1',reviewedBase:'2.c',checkedAt:'2026-12-20'},
   sourceReferences:[...(Array.isArray(a.sourceReferences)?a.sourceReferences:[]),
    {source:'BOP Toledo',label:'Bases · BOP Toledo '+number+'/2026',url:baseUrl}]
  });
  hidden.add(bopId);
 }
 return rows.filter(r=>!hidden.has(r.id)).map(r=>replacements.get(r.id)||r);
}
