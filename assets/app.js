import {enableFeedback, endFeedback} from './study-feedback.js?v=1';
import {madridDay,dailySnapshot,readDailyStorage,saveDailyStorage} from './study-daily.js?v=2026.11.24.daily2';
import {extractQuickConcepts} from './study-quick-recap.js?v=2026.11.21.1';
const app = document.querySelector('#app');
const THEME_KEY = 'opoweb-theme';
const SELECTED_CALL_KEY = 'opoweb-selected-convocatoria';
const REQUEST_TIMEOUT_MS = 12000;

const CALLS = [
  {
    id: 'la-puebla-auxiliar-administrativo-2026',
    label: 'La Puebla de Montalbán · Auxiliar Administrativo C2',
    shortLabel: 'La Puebla · C2',
    programmeUrl: 'data/programa.json',
    trackingUrl: 'data/seguimiento-la-puebla.json',
    contentRoot: 'content/la-puebla',
    availableThemes: 19,
    practiceUrl: 'practice.html'
  },
  {
    id: 'diputacion-toledo-administrativo-c1-2026',
    label: 'Diputación Provincial de Toledo · Administrativo C1',
    shortLabel: 'Diputación de Toledo · C1',
    programmeUrl: 'data/programa-diputacion-administrativo-2026.json',
    trackingUrl: 'data/seguimiento-diputacion-c1.json',
    contentRoot: 'content/diputacion-toledo',
    availableThemes: 40,
    practiceUrl: 'practice.html'
  },
  {
    id: 'diputacion-toledo-auxiliar-c2-2026',
    label: 'Diputación Provincial de Toledo · Auxiliar Administrativo C2 (2026)',
    shortLabel: 'Diputación de Toledo · Auxiliar C2',
    programmeUrl: 'data/programa-diputacion-auxiliar-c2-2026.json',
    trackingUrl: 'data/seguimiento-diputacion-auxiliar-c2-2026.json',
    contentRoot: 'content/diputacion-toledo-auxiliar-c2',
    availableThemes: 20,
    practiceUrl: 'practice.html'
  },
  {
    id: 'uc3m-auxiliar-administrativa-c2-2026',
    label: 'Universidad Carlos III de Madrid · Escala Auxiliar Administrativa C2',
    shortLabel: 'UC3M · Auxiliar C2',
    programmeUrl: 'data/programa-uc3m-auxiliar-administrativa-2026.json',
    trackingUrl: 'data/seguimiento-uc3m.json',
    contentRoot: 'content/uc3m',
    availableThemes: 20,
    practiceUrl: 'practice.html'
  }
  ,
  {
    id: 'jccm-2025-2026-auxiliar-c2',
    label: 'JCCM · Cuerpo Auxiliar C2 · Turno libre 2025-2026',
    shortLabel: 'JCCM · Auxiliar C2',
    programmeUrl: 'data/programa-jccm-auxiliar-c2-2025-2026.json',
    infoUrl: 'content/jccm-2026/index.html',
    studySection: 'jccm-auxiliar',
    modelUrl: 'content/jccm-2026/simulacro-auxiliar-c2.html',
    programmePending: true,
    contentRoot: 'content/jccm-2026',
    availableThemes: 0,
    practiceUrl: null
  },
  {
    id: 'sescam-2026-auxiliar-administrativo-c2',
    label: 'SESCAM · Grupo Auxiliar de la Función Administrativa C2 · OEP 2026',
    shortLabel: 'SESCAM · Auxiliar C2',
    programmeUrl: 'data/programa-sescam-auxiliar-c2-2026.json',
    infoUrl: 'content/jccm-2026/index.html',
    programmePending: true,
    contentRoot: 'content/jccm-2026',
    availableThemes: 0,
    practiceUrl: null
  },
  {
    id: 'jccm-2025-2026-informatica-c1',
    label: 'JCCM · Escala Administrativa de Informática C1 · Turno libre 2025-2026',
    shortLabel: 'JCCM · Informática C1',
    programmeUrl: 'data/programa-jccm-informatica-c1-2025-2026.json',
    infoUrl: 'content/jccm-2026/index.html',
    studySection: 'jccm-informatica',
    modelUrl: 'content/jccm-2026/simulacro-informatica-c1.html',
    programmePending: true,
    contentRoot: 'content/jccm-2026',
    availableThemes: 0,
    practiceUrl: null
  },
  {
    id: 'olias-del-rey-auxiliar-edificios-c2-2026',
    label: 'Olías del Rey · Auxiliar de edificios e instalaciones C2',
    shortLabel: 'Olías del Rey · Auxiliar edificios C2',
    programmeUrl: 'data/programa-olias-auxiliar-edificios-2026.json',
    trackingUrl: 'data/seguimiento-olias-auxiliar-edificios-2026.json',
    contentRoot: 'content/olias-auxiliar-edificios',
    availableThemes: 0,
    practiceUrl: 'practice.html'
  },
  {
    id: 'casarrubios-del-monte-auxiliar-administrativo-c2-2026',
    label: 'Casarrubios del Monte · Auxiliar Administrativo C2',
    shortLabel: 'Casarrubios · C2',
    programmeUrl: 'data/programa-casarrubios-auxiliar-c2-2026.json',
    callSheetUrl: 'content/casarrubios-auxiliar-c2/index.html',
    callSheetCopy: { title: 'Convocatoria publicada en el BOE', summary: 'Tres plazas de carrera por oposición libre. BOE 24/12/2026: primer día hábil computable 28/12/2026 y fin calculado 26/01/2027. Consulta las bases, posibles rectificaciones y entrenamientos en la ficha.' },
    contentRoot: 'content/casarrubios-auxiliar-c2',
    availableThemes: 0,
    practiceUrl: null
  },
  {
    id: 'toledo-especialista-tic-c1-2026',
    label: 'Ayuntamiento de Toledo · Técnico Especialista TIC C1',
    shortLabel: 'Toledo · TIC C1',
    programmeUrl: 'data/programa-toledo-especialista-tic-c1-2026.json',
    callSheetUrl: 'content/toledo-especialista-tic-c1/index.html',
    wrongAnswerPenalty: { value: 1/3, label: '−1/3' },
    callSheetCopy: { title: 'Convocatoria publicada en el BOE', summary: 'Dos plazas por oposición libre. Consulta las bases, el trámite oficial y el primer bloque de preparación.' },
    contentRoot: 'content/toledo-especialista-tic-c1',
    availableThemes: 0,
    practiceUrl: null
  }
];

let activeCall = null;
let activeProgramme = null;
let latestCallLoad = 0;
let activeTracking = null;
let activeSearchQuery = '';
let searchBuildToken = 0;
const searchIndex = new Map();

const escapeHtml = value => String(value ?? '').replace(/[&<>"']/g, char => ({
  '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
}[char]));

function inlineMarkdown(value) {
  // Analizar enlaces en el texto original y escapar cada fragmento antes de
  // generar HTML. No ejecutar etiquetas incluidas en manuales o preguntas.
  const text = String(value ?? '');
  const formatText = segment => escapeHtml(segment)
    .replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>')
    .replace(/\x60([^\x60]+)\x60/g, '<code>$1</code>');
  const linkPattern = /\[([^\]\n]+)\]\((https:\/\/[^\s)]+|[A-Za-z0-9][A-Za-z0-9._-]*\.md(?:#[A-Za-z0-9_-]+)?)\)|(https:\/\/[^\s<)]+)/g;
  const output = [];
  let last = 0;
  let match;
  while ((match = linkPattern.exec(text)) !== null) {
    output.push(formatText(text.slice(last, match.index)));
    const label = match[1] || match[3];
    const url = match[2] || match[3];
    if (url.startsWith('https://')) {
      output.push('<a href="' + escapeHtml(url) + '" target="_blank" rel="noopener noreferrer">' +
        formatText(label) + '</a>');
    } else {
      // Enlace a un archivo Markdown del mismo tema: se abre dentro del visor,
      // no como texto sin formato ni como una URL no comprobada.
      output.push('<a href="#" data-manual-file="' + escapeHtml(url) + '">' +
        formatText(label) + '</a>');
    }
    last = linkPattern.lastIndex;
  }
  output.push(formatText(text.slice(last)));
  return output.join('');
}

function isTableSeparator(line) {
  return /^\|?\s*:?-{3,}/.test(line) && line.includes('|');
}

function tableCells(line) {
  return line.trim().replace(/^\|/, '').replace(/\|$/, '').split('|').map(cell => cell.trim());
}

function renderMarkdown(markdown) {
  const lines = markdown.replace(/\r/g, '').split('\n');
  const html = [];
  let index = 0;
  let inCode = false;
  let code = [];

  while (index < lines.length) {
    const line = lines[index];
    if (line.startsWith('```')) {
      if (inCode) { html.push(`<pre>${escapeHtml(code.join('\n'))}</pre>`); code = []; }
      inCode = !inCode;
      index += 1;
      continue;
    }
    if (inCode) { code.push(line); index += 1; continue; }
    if (!line.trim()) { index += 1; continue; }
    if (/^---+$/.test(line.trim())) { html.push('<hr>'); index += 1; continue; }

    const heading = line.match(/^(#{1,5})\s+(.+)$/);
    if (heading) {
      const level = Math.min(6, heading[1].length + 1);
      html.push(`<h${level}>${inlineMarkdown(heading[2])}</h${level}>`);
      index += 1;
      continue;
    }
    if (line.startsWith('> ')) {
      html.push(`<blockquote>${inlineMarkdown(line.slice(2))}</blockquote>`);
      index += 1;
      continue;
    }
    if (line.trim().startsWith('|') && index + 1 < lines.length && isTableSeparator(lines[index + 1])) {
      const head = tableCells(line);
      index += 2;
      const rows = [];
      while (index < lines.length && lines[index].trim().startsWith('|')) {
        rows.push(tableCells(lines[index]));
        index += 1;
      }
      html.push(`<div class="table-wrap" role="region" aria-label="Tabla del temario, desplazamiento horizontal disponible" tabindex="0"><table><thead><tr>${head.map(cell => `<th>${inlineMarkdown(cell)}</th>`).join('')}</tr></thead><tbody>${rows.map(row => `<tr>${row.map(cell => `<td>${inlineMarkdown(cell)}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`);
      continue;
    }
    if (/^\s*-\s+/.test(line)) {
      const items = [];
      while (index < lines.length && /^\s*-\s+/.test(lines[index])) {
        items.push(lines[index].replace(/^\s*-\s+/, ''));
        index += 1;
      }
      html.push(`<ul>${items.map(item => `<li>${inlineMarkdown(item)}</li>`).join('')}</ul>`);
      continue;
    }
    if (/^\s*\d+\.\s+/.test(line)) {
      const items = [];
      while (index < lines.length && /^\s*\d+\.\s+/.test(lines[index])) {
        items.push(lines[index].replace(/^\s*\d+\.\s+/, ''));
        index += 1;
      }
      html.push(`<ol>${items.map(item => `<li>${inlineMarkdown(item)}</li>`).join('')}</ol>`);
      continue;
    }

    const paragraph = [line.trim()];
    index += 1;
    while (index < lines.length && lines[index].trim() &&
      !/^(#{1,5})\s+/.test(lines[index]) &&
      !/^---+$/.test(lines[index].trim()) &&
      !/^\s*-\s+/.test(lines[index]) &&
      !/^\s*\d+\.\s+/.test(lines[index]) &&
      !lines[index].startsWith('> ') &&
      !lines[index].startsWith('```') &&
      !(lines[index].trim().startsWith('|') && index + 1 < lines.length && isTableSeparator(lines[index + 1]))) {
      paragraph.push(lines[index].trim());
      index += 1;
    }
    html.push(`<p>${inlineMarkdown(paragraph.join(' '))}</p>`);
  }
  return html.join('\n');
}

function normalise(value) {
  return String(value ?? '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
}

async function fetchWithTimeout(url, options = {}, timeout = REQUEST_TIMEOUT_MS) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeout);
  try {
    return await fetch(url, { ...options, signal: controller.signal });
  } finally {
    clearTimeout(timer);
  }
}

function setTheme(theme) {
  document.documentElement.dataset.theme = theme;
  localStorage.setItem(THEME_KEY, theme);
  const button = document.querySelector('#theme-toggle');
  if (button) button.textContent = theme === 'dark' ? '☀️ Claro' : '🌙 Oscuro';
}

function initTheme() {
  const saved = localStorage.getItem(THEME_KEY);
  const preferred = matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
  setTheme(saved || preferred);
  document.querySelector('#theme-toggle')?.addEventListener('click', () => {
    setTheme(document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark');
  });
}

function themePath(theme, kind) {
  if (theme[kind]) return theme[kind];
  const folder = `tema-${String(theme.numero).padStart(2, '0')}`;
  return `${activeCall.contentRoot}/${folder}/${kind}.json`.replace('/manual.json', '/manual.md');
}

function isThemeAvailable(theme) {
  return Boolean(theme.manual) || theme.numero <= activeCall.availableThemes;
}

function themeStatus(theme) {
  if (!isThemeAvailable(theme)) return 'PENDIENTE';
  // Los estados heredados o desconocidos NO prueban aprobación editorial.
  if (theme.estado === 'PUBLICADO' || theme.estado === 'APROBADO_USUARIO' || theme.estado === 'AUDITADO') return 'PUBLICADO';
  return 'BORRADOR';
}

function badge(theme) {
  const status = themeStatus(theme);
  if (status === 'BORRADOR') return '<span class="badge pending">Borrador · revisión pendiente</span>';
  const published = status === 'PUBLICADO';
  return `<span class="badge ${published ? 'approved' : 'pending'}">${published ? 'Contenido disponible' : 'Pendiente de desarrollo'}</span>`;
}

function studyNavigation(call) {
  if (call.practiceUrl) {
    return {href: call.practiceUrl + '?convocatoria=' + encodeURIComponent(call.id),
      full:'Tests y simulacros', short:'Practicar'};
  }
  if (call.callSheetUrl) return {href: call.callSheetUrl, full:'Ficha y ruta de estudio', short:'Ficha'};
  if (call.modelUrl) return {href:call.modelUrl, full:'Simulacro del cuerpo', short:'Simulacro'};
  return {href: call.infoUrl || 'index.html', full:'Programas de referencia', short:'Programas'};
}

function updateHeader() {
  const title = document.querySelector('.site-header h1');
  const subtitle = document.querySelector('.site-header .subtitle');
  const practice = document.querySelector('#nav-study-practice-label')?.closest('a');
  if (title) title.textContent = activeCall.label;
  if (subtitle) subtitle.textContent = 'Temarios en revisión jurídica continua. Consulta las fuentes y las fechas de control.';
  document.title = `OpoWeb v2 · ${activeCall.shortLabel}`;
  if (practice) {
    const target=studyNavigation(activeCall);
    practice.href=target.href;
    practice.querySelector('.nav-full').textContent=target.full;
    practice.querySelector('.nav-short').textContent=target.short;
  }
}

function initialiseSearchIndex(programme) {
  searchIndex.clear();
  programme.temas.forEach(theme => searchIndex.set(theme.numero, normalise(theme.titulo)));
}

async function buildSearchIndexInBackground(programme) {
  const token = ++searchBuildToken;
  const available = programme.temas.filter(isThemeAvailable);
  const concurrency = 3;
  let cursor = 0;

  async function worker() {
    while (cursor < available.length && token === searchBuildToken) {
      const theme = available[cursor++];
      try {
        const response = await fetchWithTimeout(themePath(theme, 'manual'), { cache: 'force-cache' }, 8000);
        if (response.ok && token === searchBuildToken) {
          const manualText = await response.text();
          searchIndex.set(theme.numero, normalise(`${theme.titulo}\n${manualText}`));
        }
      } catch (_) {}
    }
  }

  await Promise.all(Array.from({ length: Math.min(concurrency, available.length) }, worker));
}

function sourceText(programme) {
  const c = programme.convocatoria || {};
  if (c.fuentePrograma) return `${c.fuentePrograma.publicacion} · CSV ${c.fuentePrograma.codigoVerificacion}`;
  return `${c.bop || 'Programa oficial'} · CSV ${c.codigoVerificacion || 'no indicado'}`;
}

function callSelector() {
  return `<label class="search-box convocatoria-selector"><span>Convocatoria</span><select id="call-selector">${CALLS.map(call => `<option value="${call.id}" ${call.id === activeCall.id ? 'selected' : ''}>${escapeHtml(call.label)}</option>`).join('')}</select></label>`;
}

function humanizeApplicationStatus(value) {
  const known = {
    SOLICITUD_REGISTRADA_PENDIENTE_ADMISION: 'Solicitud registrada · pendiente de lista de admisión',
    SOLICITUD_PRESENTADA: 'Solicitud presentada',
    ADMITIDO_PROVISIONAL: 'Admitido provisionalmente',
    ADMITIDO_DEFINITIVO: 'Admitido definitivamente',
    EXCLUIDO_PROVISIONAL: 'Excluido provisionalmente',
    EXCLUIDO_DEFINITIVO: 'Excluido definitivamente'
  };
  const raw = String(value ?? '').trim();
  if (!raw) return 'Estado de inscripción sin actualizar';
  return known[raw] || raw.replaceAll('_', ' ').toLowerCase().replace(/^./, char => char.toUpperCase());
}

function renderTracking() {
  if (!activeTracking?.situacionPersonal) return '';
  const personal = activeTracking.situacionPersonal;
  const convocatoria = personal.convocatoria || activeCall.label;
  const siguienteHito = activeTracking.siguienteHito ? `<div><span>Siguiente hito</span><strong>${escapeHtml(activeTracking.siguienteHito)}</strong></div>` : '';
  return `<section class="panel tracking-panel" data-tracking-call="${escapeHtml(activeCall.id)}"><div class="section-heading"><div><p class="eyebrow section-eyebrow">Seguimiento personal</p><h2>Plazos y estado de la OPE</h2></div><span class="status-pill ${personal.inscrito ? 'status-ok' : 'status-warning'}">${personal.inscrito ? '✓ Solicitud registrada' : 'Inscripción no confirmada'}</span></div><div class="personal-status"><div><span>Estado</span><strong>${escapeHtml(humanizeApplicationStatus(personal.estado))}</strong></div><div><span>Convocatoria</span><strong>${escapeHtml(convocatoria)}</strong></div>${siguienteHito}</div><p class="privacy-note">🔒 ${escapeHtml(personal.notaPrivacidad || 'Los datos personales no se publican en el repositorio.')}</p></section>`;
}


const dailyKeys={
 'la-puebla-auxiliar-administrativo-2026':'opoweb-la-puebla-practice-progress-v2',
 'diputacion-toledo-administrativo-c1-2026':'opoweb-diputacion-practice-progress-v1',
 'diputacion-toledo-auxiliar-c2-2026':'opoweb-diputacion-auxiliar-c2-practice-progress-v1',
 'uc3m-auxiliar-administrativa-c2-2026':'opoweb-uc3m-practice-progress-v1',
 'olias-del-rey-auxiliar-edificios-c2-2026':'opoweb-olias-c2-practice-progress-v1'
};
function renderDailyStudy(){
 const key=dailyKeys[activeCall.id];if(!key)return;
 const id=activeCall.id,day=madridDay();
 let progress={};try{progress=JSON.parse(localStorage.getItem(key)||'{}')||{};}catch{}
 let saved=readDailyStorage(localStorage,id);
 const panel=document.createElement('section');panel.className='panel';panel.id='daily-study';
 app.querySelector('.panel.intro')?.after(panel);
 const themes=activeProgramme.temas.filter(isThemeAvailable);
 const practical=['la-puebla-auxiliar-administrativo-2026','diputacion-toledo-administrativo-c1-2026'].includes(id);
 const practice='practice.html?convocatoria='+encodeURIComponent(id);
 function draw(minutes,refresh=false){
  try{progress=JSON.parse(localStorage.getItem(key)||'{}')||{};}catch{progress={};}
  const input={themes,progress,minutes,day,exam:saved?.exam||null,practical};
  const plan=dailySnapshot(input,saved);
  plan.exam=input.exam;saved=plan;
  const stored=saveDailyStorage(localStorage,id,plan);
  const labels={review:'Repasar tema',test:'Test adaptativo del tema',errors:'Repaso espaciado vencido',practical:'Resolver supuesto práctico'};
  panel.innerHTML='<div class="section-heading"><div><p class="eyebrow section-eyebrow">Preparador personal</p><h2>Mi plan de hoy</h2><p class="small">Plan local basado en tus resultados, no en una predicción de aprobado.</p></div></div>'+
   '<div class="smart-controls"><label>Tiempo disponible <select id="daily-minutes">'+[60,120,180,240].map(n=>'<option value="'+n+'" '+(n===plan.minutes?'selected':'')+'>'+n/60+' h</option>').join('')+'</select></label>'+
   '<label>Fecha objetivo de examen (editable) <input id="daily-exam" type="date" value="'+escapeHtml(plan.exam||'')+'"></label></div>'+
   '<p>'+ (plan.remaining===null?'Sin fecha objetivo configurada.':plan.remaining<0?'Fecha objetivo pasada.':plan.remaining===0?'Hoy es la fecha objetivo.':plan.remaining+' días hasta tu fecha objetivo.')+' · '+plan.observedThemes+'/'+plan.totalThemes+' temas con al menos 5 respuestas · '+plan.due+' preguntas con repaso vencido.</p>'+
   '<p class="small">Las tareas pendientes de un día anterior conservan prioridad temática. Marca las realizadas al finalizar. El calendario de cada pregunta se actualiza al corregir los tests.</p>'+
   '<div id="daily-tasks">'+plan.tasks.map(t=>{const href=t.id==='review'?'index.html#'+id+'/tema-'+String(t.theme).padStart(2,'0'):t.id==='test'?practice+'&smart=adaptive&smartTheme='+t.theme:t.id==='errors'?practice+'&smart=spaced':practice;return '<div class="weak-theme" style="display:flex;align-items:center;gap:.75rem;flex-wrap:wrap"><label><input type="checkbox" data-daily-done="'+t.id+'" '+(t.done?'checked':'')+'> '+escapeHtml(labels[t.id])+(t.theme?' '+t.theme+' · '+escapeHtml(t.title):'')+' · '+t.minutes+' min</label><a class="btn secondary" href="'+escapeHtml(href)+'">Abrir</a></div>';}).join('')+'</div>'+
   '<p id="daily-count" role="status">'+plan.tasks.filter(t=>t.done).length+'/'+plan.tasks.length+' realizadas</p><button id="daily-refresh" class="btn secondary" type="button">Recalcular con mis resultados</button>'+
   (!stored?'<p class="notice">No se ha podido guardar el plan en este navegador.</p>':'');
  panel.querySelector('#daily-minutes').addEventListener('change',e=>draw(Number(e.target.value)));
  panel.querySelector('#daily-exam').addEventListener('change',e=>{saved.exam=e.target.value||null;draw(plan.minutes,true);});
  panel.querySelector('#daily-refresh').addEventListener('click',()=>draw(plan.minutes,true));
  panel.querySelectorAll('[data-daily-done]').forEach(el=>el.addEventListener('change',()=>{const task=plan.tasks.find(t=>t.id===el.dataset.dailyDone);task.done=el.checked;const ok=saveDailyStorage(localStorage,id,plan);panel.querySelector('#daily-count').textContent=plan.tasks.filter(t=>t.done).length+'/'+plan.tasks.length+' realizadas'+(ok?'':' · No guardado');}));
 }
 draw(saved?.minutes||120);
}

function programmeLinks(call) {
  if (!call.infoUrl) return '';
  if (!call.modelUrl) return `<section class="panel"><h2>SESCAM · Oferta de empleo público</h2>
    <p>La oferta por sí sola no abre la inscripción.</p>
    <a class="btn secondary" href="${escapeHtml(call.infoUrl)}#seguimiento-sescam">Consultar fuentes del SESCAM</a></section>`;
  return `<section class="panel"><h2>Preparar ${escapeHtml(call.shortLabel)}</h2>
    <p><a class="btn" href="${escapeHtml(call.modelUrl)}">Abrir simulacro del cuerpo</a></p>
    <p><a href="${escapeHtml(call.infoUrl)}#${escapeHtml(call.studySection)}">Temario y recursos del cuerpo</a></p>
    <p><a href="${escapeHtml(call.contentRoot)}/programas.html#tres-itinerarios">Comparar los tres programas</a></p>
    <p><a href="${escapeHtml(call.contentRoot)}/inscripcion-turno-libre-2026.html#fase-inscripcion">Consultar el plazo y las fuentes oficiales</a></p></section>`;
}

function renderProgramme(query = activeSearchQuery) {
  activeSearchQuery = query;
  const themes = activeProgramme.temas;
  const available = themes.filter(isThemeAvailable).length;
  const missing = themes.length - available;
  const underReview = themes.filter(theme => isThemeAvailable(theme) && themeStatus(theme) === 'BORRADOR').length;
  const term = normalise(query.trim());
  const visible = term
    ? themes.filter(theme => normalise(theme.titulo).includes(term) || searchIndex.get(theme.numero)?.includes(term))
    : themes;

  const oliaNotice = activeCall.id === 'olias-del-rey-auxiliar-edificios-c2-2026'
    ? '<section class="panel"><h2>Olías C2 · Inscripción y convocatoria</h2><p><strong>4 plazas de personal laboral fijo · Oposición libre · Tasa 10 €.</strong> <strong>Atención:</strong> las bases del BOP indican 20 días naturales y el anuncio del BOE 20 días hábiles. La fecha prudencial del <strong>20/11/2026</strong> ya pasó. Consulta los anuncios posteriores en la sede municipal.</p><p>Utiliza el <strong>Anexo I de Auxiliar de edificios del BOP (página 58)</strong>, con DNI, título, carné B, certificado negativo de delitos sexuales y justificante de tasa. <a href="https://bop.diputoledo.es/webEbop/csv.jsp" target="_blank" rel="noopener noreferrer">Verificar BOP código 2026.00004833</a> · <a href="https://www.boe.es/diario_boe/txt.php?id=BOE-A-2026-22826" target="_blank" rel="noopener noreferrer">BOE oficial</a> · <a href="https://oliasdelrey.sedelectronica.es/" target="_blank" rel="noopener noreferrer">Sede electrónica municipal</a>.</p><p><strong>Examen:</strong> 50 preguntas de temario y 20 psicotécnicas, dos pruebas eliminatorias con mínimo 25/50 cada una. Los 22 temas cuentan con manuales en auditoría, no equivalentes aún a una certificación editorial definitiva.</p></section>'
    : '';
  const callSheet=activeCall.callSheetUrl
    ? '<section class="panel"><h2>'+escapeHtml(activeCall.callSheetCopy?.title || 'Inscripción pendiente del BOE')+'</h2><p>'+escapeHtml(activeCall.callSheetCopy?.summary || '3 plazas de carrera por oposición libre. En la ficha están los entrenamientos de la convocatoria. El mapa de la ficha indica qué temas tienen manual específico y cuáles reutilizan material.')+'</p><a class="btn secondary" href="'+escapeHtml(activeCall.callSheetUrl)+'">Ver ficha y entrenamientos</a></section>'
    : '';
  const infoOnly=programmeLinks(activeCall);
  const programmePanel=activeCall.modelUrl || (activeCall.infoUrl && !themes.length) ? '' : `<section class="panel"><div class="section-heading"><div><h2>Programa oficial</h2><p class="notice">Referencia: ${escapeHtml(sourceText(activeProgramme))}. ${activeCall.callSheetUrl?'Títulos abreviados; consultar el Anexo I completo en la ficha.':'No equivale a desarrollo auditado.'}</p></div><label class="search-box"><span>Buscar</span><input id="theme-search" type="search" placeholder="Plazos, recursos, contratos, Windows…" value="${escapeHtml(query)}" autocomplete="off"></label></div><p class="search-count">${term ? `${visible.length} resultado(s)` : 'Busca por el título del tema. El manual se carga solo al abrirlo.'}</p><div class="theme-grid">${visible.map(theme => `<button class="theme-card" type="button" data-theme="${theme.numero}" ${isThemeAvailable(theme) ? '' : 'aria-disabled="true"'}>${badge(theme)}<h3>Tema ${theme.numero}. ${escapeHtml(theme.titulo)}</h3></button>`).join('')}</div></section>`;
  const introDescription=activeCall.modelUrl
    ? 'Turno libre · Plazo ordinario finalizado el <strong>29 de diciembre de 2026</strong>.'
    : activeCall.infoUrl
    ? 'Itinerario seleccionado: OEP 2026; consulta el estado de la convocatoria y las fuentes del SESCAM.'
    : 'Programa oficial de <strong>'+themes.length+' temas</strong>. Los temas disponibles se cargan directamente desde el repositorio.';
  const statLabel=activeCall.programmePending?'epígrafes de referencia':'temas oficiales';
  app.innerHTML = `${oliaNotice}<section class="panel intro"><div class="intro-row"><div><h2>${escapeHtml(activeCall.shortLabel)}</h2><p>${introDescription}</p></div>${callSelector()}</div>${activeCall.infoUrl ? '' : `<div class="summary-grid"><div class="summary-card"><strong>${themes.length}</strong><span>${statLabel}</span></div><div class="summary-card"><strong>${available}</strong><span>con contenido</span></div><div class="summary-card"><strong>${underReview}</strong><span>en revisión editorial</span></div><div class="summary-card"><strong>${missing}</strong><span>sin contenido</span></div></div>`}</section>${infoOnly}${callSheet}${renderTracking()}${programmePanel}`;

  renderDailyStudy();
  document.querySelector('#call-selector')?.addEventListener('change', event => {
    activeSearchQuery = '';
    history.pushState({ view: 'programme', callId: event.target.value }, '', location.pathname);
    loadCall(event.target.value);
  });
  document.querySelector('#theme-search')?.addEventListener('input', event => renderProgramme(event.target.value));
  app.querySelectorAll('.theme-card[data-theme]').forEach(button => {
    button.addEventListener('click', () => {
      const theme = activeProgramme.temas.find(item => item.numero === Number(button.dataset.theme));
      if (theme && isThemeAvailable(theme)) openTheme(theme);
    });
  });
}

function normaliseQuestions(payload) {
  const raw = Array.isArray(payload) ? payload : payload.preguntas || [];
  return raw.map(item => ({
    id: item.id,
    text: item.pregunta || item.enunciado,
    options: item.opciones || [],
    correct: Number(item.correcta ?? item.respuestaCorrecta),
    explanation: item.justificacion || item.explicacion || '',
    explicacionesOpciones: item.explicacionesOpciones,
    trap: item.trampa ?? item.trampaExamen ?? '',
    reference: item.referencia || ''
  }));
}

// Solo para los minitests TIC: una permutación por intento, compartida por
// representación y corrección. Los bancos y simulacros no se modifican.
function shuffleTopicOptions(question, random = Math.random) {
  const {options, correct, explicacionesOpciones: notes} = question;
  if (!Array.isArray(options) || !Number.isInteger(correct) || correct < 0 ||
      correct >= options.length || !Array.isArray(notes) || notes.length !== options.length) return question;
  const order = options.map((_, index) => index);
  for (let i = order.length - 1; i > 0; i--) {
    const j = Math.floor(random() * (i + 1));
    [order[i], order[j]] = [order[j], order[i]];
  }
  return {...question, options: order.map(i => options[i]),
    correct: order.indexOf(correct), explicacionesOpciones: order.map(i => notes[i])};
}

function renderTest(theme, questions) {
  return `<section id="theme-test" class="panel"><h2>Test del Tema ${theme.numero}</h2><p class="search-count">${questions.length} preguntas. Comprueba cada respuesta para ver la explicación y fijar tu elección, o corrige todo al final.</p><form id="test-form">${questions.map((question, qIndex) => `<fieldset class="question-card"><legend><strong>${qIndex + 1}. ${escapeHtml(question.text)}</strong></legend>${question.options.map((option, oIndex) => `<label class="answer-option"><input type="radio" name="q-${qIndex}" value="${oIndex}"><span>${escapeHtml(option)}</span></label>`).join('')}<div class="answer-feedback" id="feedback-${qIndex}" hidden></div></fieldset>`).join('')}<button class="btn" type="submit">Corregir test</button></form></section>`;
}

function activateTest(questions) {
  enableFeedback(document.querySelector('#test-form'), questions);
  document.querySelector('#test-form')?.addEventListener('submit', event => {
    event.preventDefault();
    endFeedback(event.currentTarget);
    const answers = new FormData(event.currentTarget);
    let correctCount = 0;
    let wrongCount = 0;
    let blankCount = 0;
    questions.forEach((question, index) => {
      const raw = answers.get(`q-${index}`);
      // FormData.get devuelve null en blanco: Number(null) === 0 NO es una respuesta.
      const hasAnswer = raw !== null && raw !== '';
      const selected = hasAnswer ? Number(raw) : -1;
      const correct = hasAnswer && selected === question.correct;
      if (correct) correctCount += 1;
      else if (hasAnswer) wrongCount += 1;
      else blankCount += 1;
      const feedback = document.querySelector(`#feedback-${index}`);
      feedback.hidden = false;
      feedback.className = `answer-feedback ${correct ? 'correct' : hasAnswer ? 'incorrect' : ''}`;
      const verdict = !hasAnswer ? 'Sin contestar' : correct ? 'Correcta' : 'Incorrecta';
      const correctOption = question.options[question.correct];
      const answerDetail = !correct && correctOption !== undefined
        ? `<p><strong>Respuesta correcta: ${escapeHtml(correctOption)}</strong></p>` : '';
      feedback.innerHTML = `<strong>${verdict}.</strong>${answerDetail} ${inlineMarkdown(question.explanation)}${question.trap ? `<br><em>Trampa: ${inlineMarkdown(question.trap)}</em>` : ''}${question.reference ? `<br><small>Referencia: ${inlineMarkdown(question.reference)}</small>` : ''}`;
      const notes = question.explicacionesOpciones;
      if (Array.isArray(notes) && notes.length === question.options.length) {
        const details = document.createElement('details');
        const title = document.createElement('summary');
        title.textContent = 'Por qué se descartan las otras opciones';
        details.append(title);
        notes.forEach((note, position) => {
          if (position === question.correct || typeof note !== 'string' || !note.trim()) return;
          const line = document.createElement('p');
          line.textContent = String.fromCharCode(65 + position) + ' · ' + note;
          details.append(line);
        });
        if (details.childElementCount > 1) feedback.append(details);
      }
    });
    // Minitest orientativo en escala de 10, con la penalización de la convocatoria.
    const penalty = activeCall.wrongAnswerPenalty || {value: 0.25, label: '-0,25'};
    const score10 = Math.max(0, (correctCount - wrongCount * penalty.value) * 10 / questions.length);
    const result = event.currentTarget.querySelector('.test-result') || document.createElement('div');
    result.className = 'notice test-result';
    result.setAttribute('role', 'status');
    result.innerHTML = `<strong>Resultado: ${correctCount} aciertos, ${wrongCount} errores y ${blankCount} en blanco</strong> · Puntuación equivalente: ${score10.toFixed(2).replace('.', ',')}/10 (sin contestar: 0; error: ${penalty.label} aciertos)`;
    event.currentTarget.prepend(result);
    result.scrollIntoView({ behavior: 'smooth', block: 'center' });
  });
}

async function loadManualDocument(theme, rawFile) {
  const manual = document.querySelector('#manual');
  if (!manual) return;
  const file = String(rawFile ?? '').split('#')[0];
  // Los enlaces internos solo permiten nombres .md del directorio del tema.
  // Impide rutas ascendentes, esquemas y URLs externas no intencionadas.
  if (!/^[A-Za-z0-9][A-Za-z0-9._-]*\.md$/.test(file) || file === 'manual.md') return;
  const back = '<div class="toolbar"><button type="button" class="btn secondary" data-back-manual>← Volver al manual completo</button></div>';
  manual.innerHTML = back + '<p>Cargando apartado…</p>';
  try {
    const folder = themePath(theme, 'manual').replace(/[^/]+$/, '');
    const response = await fetchWithTimeout(folder + file, { cache: 'no-cache' });
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    manual.innerHTML = back + renderMarkdown(await response.text());
  } catch (error) {
    const message = error.name === 'AbortError'
      ? 'La carga ha tardado demasiado.'
      : `No se ha podido cargar el apartado: ${error.message}.`;
    manual.innerHTML = back + '<p class="notice warning">' + escapeHtml(message) + '</p>';
  }
}

// Las fichas C1 citan BOE y también documentación oficial de proveedores.
// Comprobar el hostname exacto evita aceptar sitios que imiten una fuente.
const QUICK_FICHA_HOSTS = new Set([
  'www.boe.es', 'boe.es', 'eur-lex.europa.eu',
  'www.toledo.es', 'www.aepd.es', 'pages.nist.gov', 'kubernetes.io', 'www.ibm.com', 'www.ccn-cert.cni.es',
  'bop.diputoledo.es', 'www.diputoledo.es', 'diputoledo.es',
  'support.microsoft.com', 'www.rfc-editor.org', 'spec.openapis.org', 'openid.net', 'cpre.ireb.org', 'scrumguides.org', 'kanbanguides.org', 'docs.github.com', 'developer.hashicorp.com', 'ieeecs-media.computer.org', 'opentelemetry.io', 'sre.google', 'git-scm.com', 'semver.org', 'www.istqb.org', 'docs.kernel.org', 'www.juniper.net', 'www.ieee802.org', 'administracionelectronica.gob.es', 'www.itu.int', 'www.iana.org', 'www.nist.gov', 'data.europa.eu', 'docs.npmjs.com', 'learn.microsoft.com', 'www.w3.org', 'www.typescriptlang.org', 'web.dev', 'react.dev',
  'help.libreoffice.org', 'books.libreoffice.org',
  'www.novell.com', 'novell.com', 'www.usb.org', 'usb.org',
  'www.intel.com', 'intel.com', 'nvmexpress.org', 'www.nvmexpress.org', 'www.postgresql.org', 'www.sqlite.org', 'openstax.org', 'www.omg.org', 'swehb.nasa.gov', 'www.mongodb.com', 'csrc.nist.gov', 'top10.owasp.org', 'api-security.owasp.org', 'cheatsheetseries.owasp.org', 'www.cisa.gov', 'cisagov.github.io', 'docs.python.org'
]);
// Fuentes revisadas de los temas TIC 33–40; no habilitar hosts compartidos completos.
const QUICK_FICHA_EXACT_URLS = new Set([
  'https://scikit-learn.org/stable/modules/generated/sklearn.model_selection.TimeSeriesSplit.html',
  'https://nvlpubs.nist.gov/nistpubs/ai/NIST.AI.100-1.pdf',
  'https://www.cisco.com/c/en/us/td/docs/sanity/suman/CPwE-Physical-Infrastructure_Feb2023.html',
  'https://1.ieee802.org/maintenance/p802-1q-rev/',
  'https://1.ieee802.org/tsn/802-1ax-rev/',
  'https://1.ieee802.org/security/802-1x/',
  'https://github.com/cisagov/kev-data',
  'https://asvs.owasp.org/',
  'https://devguide.owasp.org/en/05-implementation/05-static-analysis/'
]);
function validQuickFichaSource(source) {
  if (!source || typeof source.label !== 'string' || !source.label.trim()) return false;
  try {
    const url = new URL(source.url);
    return url.protocol === 'https:' && (QUICK_FICHA_HOSTS.has(url.hostname) || QUICK_FICHA_EXACT_URLS.has(url.href)) &&
      !url.username && !url.password;
  } catch (_) { return false; }
}

async function renderVerifiedQuickFicha(theme, recap) {
  if (!theme.fichaRapida || !recap) return;
  try {
    const response=await fetchWithTimeout(theme.fichaRapida,{cache:'no-cache'},8000);
    if (!response.ok) throw new Error('HTTP '+response.status);
    const ficha=await response.json();
    // No mezclar una ficha asincrónica con otro tema abierto mientras cargaba.
    if (!recap.isConnected || document.querySelector('#quick-recap')!==recap) return;
    if (ficha.schemaVersion!==1 || ficha.kind!=='FICHA_COTEJO_FOCAL' ||
      !Array.isArray(ficha.cards) || !ficha.cards.length ||
      !validQuickFichaSource(ficha.source)) throw new Error('Esquema de ficha no cotejable');
    const cards=ficha.cards.filter(c=>c.title&&c.articles&&c.fact&&c.trap);
    if (cards.length!==ficha.cards.length) throw new Error('Ficha incompleta');
    const extra=Array.isArray(ficha.additionalSources)?ficha.additionalSources:[];
    if(extra.some(src=>!validQuickFichaSource(src)))
      throw new Error('Fuente complementaria no permitida');
    const sources=[ficha.source,...extra];
    recap.innerHTML='<h3>Ficha rápida · conceptos que caen en test</h3>'+
      '<p><strong>Cotejo focal:</strong> '+escapeHtml(ficha.asOf||'fecha no indicada')+
      '. No equivale a certificación integral del tema.</p>'+
      '<ol>'+cards.map(c=>'<li><strong>'+escapeHtml(c.title)+' · '+escapeHtml(c.articles)+'</strong>'+
      '<p>'+escapeHtml(c.fact)+'</p><p>⚠️ <strong>¡Foco Examen!:</strong> '+escapeHtml(c.trap)+'</p></li>').join('')+'</ol>'+
      '<p><strong>Normativa cotejada:</strong> '+sources.map(src=>'<a href="'+escapeHtml(src.url)+'" target="_blank" rel="noopener noreferrer">'+escapeHtml(src.label||'Texto oficial BOE')+'</a>').join(' · ')+'</p>'+
      '<p>'+escapeHtml(ficha.editorialNote||'Revisar manual íntegro')+'</p>';
  } catch (_) {
    // El resumen extractivo anterior permanece disponible y declara su carácter provisional.
    if (recap.isConnected) recap.insertAdjacentHTML('beforeend',
      '<p class="notice warning">La ficha contrastada no está disponible. Se mantiene el extracto orientativo del manual.</p>');
  }
}

async function loadManual(theme) {
  const manual = document.querySelector('#manual');
  if (!manual) return;
  manual.innerHTML = '<p>Cargando manual…</p>';
  try {
    const response = await fetchWithTimeout(themePath(theme, 'manual'), { cache: 'no-cache' });
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    const content = await response.text();
    manual.innerHTML = renderMarkdown(content);
    const recap=document.querySelector('#quick-recap');
    if(recap){
      const items=extractQuickConcepts(content);
      recap.innerHTML='<h3>Conceptos clave · repaso rápido</h3>'+
        (items.length?'<ol>'+items.map(item=>'<li><strong>'+escapeHtml(item.title)+'</strong>'+escapeHtml(item.summary)+'</li>').join('')+'</ol>':
        '<p>El manual no contiene suficientes apartados con texto extraíble para generar un resumen fiable. Consulta el contenido íntegro.</p>')+
        '<p>Extracto orientativo del manual de este tema; no sustituye su lectura completa ni la consulta de fuentes oficiales.</p>';
      if(theme.fichaRapida) await renderVerifiedQuickFicha(theme,recap);
    }
  } catch (error) {
    const message = error.name === 'AbortError' ? 'La carga ha tardado demasiado.' : `No se ha podido cargar el manual: ${error.message}.`;
    manual.innerHTML = `<p class="notice warning">${escapeHtml(message)}</p><button id="retry-manual" class="btn secondary" type="button">Reintentar manual</button>`;
    document.querySelector('#retry-manual')?.addEventListener('click', () => loadManual(theme));
  }
}

async function loadSources(theme) {
  const slot = document.querySelector('#sources-slot');
  if (!slot || !theme.fuentes) return;
  slot.hidden = false;
  slot.innerHTML = '<details><summary><strong>Fuentes oficiales, artículos y control de vigencia</strong></summary><p>Cargando referencias…</p></details>';
  try {
    const response = await fetchWithTimeout(theme.fuentes, { cache: 'no-cache' });
    if (!response.ok) throw new Error('HTTP ' + response.status);
    const sources = await response.text();
    slot.innerHTML = '<details><summary><strong>Fuentes oficiales, artículos y control de vigencia</strong></summary>'
      + '<p class="notice">Consulta la fecha y los límites de cada revisión. Un enlace normativo no equivale a auditoría jurídica completa.</p>'
      + renderMarkdown(sources) + '</details>';
  } catch (error) {
    slot.innerHTML = '<details><summary><strong>Fuentes oficiales (error de carga)</strong></summary>'
      + '<p class="notice warning">' + escapeHtml(error.message || 'No se pudieron consultar las fuentes.') + '</p></details>';
  }
}

async function loadQuestions(theme) {
  const slot = document.querySelector('#test-slot');
  if (!slot) return;
  const call = activeCall;
  if (theme.preguntasDisponible === false) {
    if (theme.preguntasMotivo) {
      slot.innerHTML = '<p class="panel notice" id="theme-test-unavailable">'+escapeHtml(theme.preguntasMotivo)+'</p>';
    }
    return;
  }
  slot.innerHTML = '<section class="panel"><p>Cargando test…</p></section>';
  try {
    const response = await fetchWithTimeout(themePath(theme, 'preguntas'), { cache: 'no-cache' });
    if (!response.ok) {
      if (response.status === 404) { slot.innerHTML = ''; return; }
      throw new Error(`HTTP ${response.status}`);
    }
    const normalised = normaliseQuestions(await response.json());
    if (!slot.isConnected || activeCall !== call) return;
    const questions = call.id === 'toledo-especialista-tic-c1-2026'
      ? normalised.map(question => shuffleTopicOptions(question))
      : normalised;
    if (!questions.length) { slot.innerHTML = ''; return; }
    slot.innerHTML = renderTest(theme, questions);
    activateTest(questions);
  } catch (error) {
    const message = error.name === 'AbortError' ? 'El test está tardando demasiado.' : `No se ha podido cargar el test: ${error.message}.`;
    slot.innerHTML = `<section class="panel"><p class="notice warning">${escapeHtml(message)}</p><button id="retry-test" class="btn secondary" type="button">Reintentar test</button></section>`;
    document.querySelector('#retry-test')?.addEventListener('click', () => loadQuestions(theme));
  }
}

function openTheme(theme, { push = true } = {}) {
  const url = `#${activeCall.id}/tema-${theme.numero}`;
  if (push) history.pushState({ view: 'theme', callId: activeCall.id, theme: theme.numero }, '', url);
  const ticExercises = {9:'protección de datos', 10:'administración electrónica', 11:'seguridad e implantación del ENS', 12:'interoperabilidad', 13:'ayuda de libros', 14:'identidad municipal', 15:'inscripción accesible', 16:'contratos y datos abiertos', 17:'sistemas operativos y continuidad', 18:'sede en la nube', 19:'mantenimiento del centro municipal', 20:'recuperación del archivo', 21:'continuidad y recuperación', 22:'SQL', 23:'modelado y trazabilidad', 24:'programación y diseño', 25:'arquitectura y resiliencia', 26:'reserva web accesible', 27:'integración de inscripciones', 28:'requisitos y flujo', 29:'entrega segura de reservas', 30:'continuidad de cita previa', 31:'release de sede municipal', 32:'calidad del portal de citas', 33:'panel municipal de citas', 34:'conectividad entre sedes', 35:'LAN de biblioteca municipal', 36:'monitorización de red municipal', 37:'diagnóstico por capas', 38:'interconexión administrativa municipal', 39:'seguridad defensiva municipal', 40:'desarrollo seguro de citas municipales'};
  const exerciseLabel = activeCall.id === 'toledo-especialista-tic-c1-2026' ? ticExercises[theme.numero] : null;
  const exerciseLink = exerciseLabel
    ? '<a class="btn secondary" href="content/toledo-especialista-tic-c1/tema-'+String(theme.numero).padStart(2,'0')+'/supuesto.html">Resolver supuesto de '+exerciseLabel+'</a>' : '';
  app.innerHTML = `<div class="toolbar sticky-toolbar"><button id="back" class="btn secondary" type="button">← Programa</button><button id="top" class="btn secondary" type="button">↑ Inicio</button></div><section class="panel" data-theme-test-available="${theme.preguntasDisponible !== false}">${badge(theme)}<h2>Tema ${theme.numero}. ${escapeHtml(theme.titulo)}</h2><p class="notice">Contenido conectado a la convocatoria ${escapeHtml(activeCall.shortLabel)}.</p>${exerciseLink}</section><section class="panel quick-recap" id="quick-recap" aria-label="Resumen rápido del tema"><h3>Conceptos clave · repaso rápido</h3><p>Cargando resumen del manual…</p></section><article id="manual" class="panel manual"><p>Cargando manual…</p></article><section id="sources-slot" class="panel manual" hidden></section><section id="test-slot"></section>`;
  document.querySelector('#back')?.addEventListener('click', () => {
    history.pushState({ view: 'programme', callId: activeCall.id }, '', location.pathname);
    renderProgramme(activeSearchQuery);
    scrollTo({ top: 0, behavior: 'smooth' });
  });
  document.querySelector('#top')?.addEventListener('click', () => scrollTo({ top: 0, behavior: 'smooth' }));
  document.querySelector('#manual')?.addEventListener('click', event => {
    const back = event.target.closest('[data-back-manual]');
    if (back) { loadManual(theme); return; }
    const link = event.target.closest('a[data-manual-file]');
    if (!link) return;
    event.preventDefault();
    const file = link.getAttribute('data-manual-file') || '';
    if (file.split('#')[0] === 'manual.md') loadManual(theme);
    else loadManualDocument(theme, file);
  });
  loadManual(theme);
  loadSources(theme);
  loadQuestions(theme);
}

async function loadTracking() {
  activeTracking = null;
  const call = activeCall;
  if (document.querySelector('meta[name="opoweb-build"][content="public"]') || !call.trackingUrl) return;
  try {
    const response = await fetchWithTimeout(call.trackingUrl, { cache: 'no-cache' }, 6000);
    if (response.ok) {
      const tracking = await response.json();
      if (activeCall !== call) return;
      activeTracking = tracking;
      if (!location.hash.includes('/tema-')) renderProgramme(activeSearchQuery);
    }
  } catch (_) {}
}

async function loadCall(id, selectedTheme = null, { preserveHistory = false } = {}) {
  const requestId = ++latestCallLoad;
  const call = CALLS.find(call => call.id === id) || CALLS[0];
  activeCall = call;
  activeProgramme = null;
  activeTracking = null;
  localStorage.setItem(SELECTED_CALL_KEY, call.id);
  updateHeader();
  app.innerHTML = '<section class="panel"><h2>Cargando convocatoria…</h2></section>';

  let programme;
  try {
    const response = await fetchWithTimeout(call.programmeUrl, { cache: 'no-cache' });
    if (requestId !== latestCallLoad) return;
    if (!response.ok) throw new Error(`Programa: HTTP ${response.status}`);
    programme = await response.json();
  } catch (error) {
    if (requestId !== latestCallLoad) return;
    app.innerHTML = `<section class="panel"><h2>Error de carga</h2><p>${escapeHtml(error.message)}</p><button id="retry-programme" class="btn secondary" type="button">Reintentar</button></section>`;
    document.querySelector('#retry-programme')?.addEventListener('click',
      () => loadCall(id, selectedTheme, { preserveHistory }), { once:true });
    return;
  }
  if (requestId !== latestCallLoad) return;
  activeProgramme = programme;
  initialiseSearchIndex(activeProgramme);

  if (!preserveHistory && !selectedTheme) {
    history.replaceState({ view: 'programme', callId: activeCall.id }, '', location.pathname);
  }

  renderProgramme();
  loadTracking();
  // Índice completo desactivado al arrancar: evita cargar todos los manuales y bloquear el scroll.
  if (selectedTheme) {
    const theme = activeProgramme.temas.find(item => item.numero === selectedTheme);
    if (theme && isThemeAvailable(theme)) openTheme(theme, { push: false });
  }
}

async function restoreFromHistory(state) {
  try {
    const route = location.hash.match(/^#([^/]+)\/tema-(\d+)$/);
    const callId = state?.callId || route?.[1] || localStorage.getItem(SELECTED_CALL_KEY) || CALLS[0].id;
    const themeNumber = state?.view === 'theme' ? state.theme : (route ? Number(route[2]) : null);

    if (!activeCall || activeCall.id !== callId || !activeProgramme) {
      await loadCall(callId, themeNumber, { preserveHistory: true });
      return;
    }

    if (themeNumber) {
      const theme = activeProgramme.temas.find(item => item.numero === Number(themeNumber));
      if (theme && isThemeAvailable(theme)) openTheme(theme, { push: false });
    } else {
      renderProgramme(activeSearchQuery);
      scrollTo({ top: 0 });
    }
  } catch (error) {
    app.innerHTML = `<section class="panel"><h2>Error de carga</h2><p>${escapeHtml(error.message)}</p></section>`;
  }
}

async function boot() {
  initTheme();
  try {
    const route = location.hash.match(/^#([^/]+)\/tema-(\d+)$/);
    const saved = localStorage.getItem(SELECTED_CALL_KEY);
    const requested = new URLSearchParams(location.search).get('convocatoria');
    const explicit = CALLS.some(call => call.id === requested) ? requested : null;
    const callId = route?.[1] || explicit || saved || CALLS[0].id;

    if (route) {
      // Conservar el enlace compartido: no borrar el hash ni añadir
      // una nueva entrada artificial al historial al abrirlo.
      history.replaceState({ view: 'theme', callId, theme: Number(route[2]) }, '', location.href);
      await loadCall(callId, Number(route[2]), { preserveHistory: true });
    } else {
      history.replaceState({ view: 'programme', callId }, '', explicit ? location.href : location.pathname);
      await loadCall(callId, null, { preserveHistory: true });
    }

    window.addEventListener('popstate', event => restoreFromHistory(event.state));
    // Service worker desactivado: la aplicación usa peticiones directas para evitar bloqueos.
  } catch (error) {
    app.innerHTML = `<section class="panel"><h2>Error de carga</h2><p>${escapeHtml(error.message)}</p><button class="btn secondary" type="button" onclick="location.reload()">Reintentar</button></section>`;
  }
}

boot();
