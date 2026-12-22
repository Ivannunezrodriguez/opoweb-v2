import {enableFeedback, endFeedback} from './study-feedback.js?v=1';
import {nextReview,adaptiveQuestions,cleanSchedule} from './practice-adaptive.js?v=2026.11.24.2';
import {smartPool,smartSizeOptions,chooseSmartQuestions,smartScore} from './practice-smart.js';

import {scoreLaPueblaRectified} from './practice-la-puebla-second.js?v=2026.12.06.03';

const app = document.querySelector('#practice-app');
const THEME_KEY = 'opoweb-theme';
const SELECTED_CALL_KEY = 'opoweb-selected-convocatoria';

const CALLS = [
  {
    id: 'la-puebla-auxiliar-administrativo-2026',
    label: 'La Puebla de Montalbán · Auxiliar Administrativo C2',
    shortLabel: 'La Puebla · C2',
    programmeUrl: 'data/programa.json',
    contentRoot: 'content/la-puebla',
    themeCount: 19,
    supuestosUrl: 'content/la-puebla/supuestos-practicos.json',
    simulacrosUrl: 'content/la-puebla/simulacros.json',
    progressKey: 'opoweb-la-puebla-practice-progress-v2',
    legacyProgressKey: 'opoweb-la-puebla-practice-progress-v1',
    questionPrefix: 'LP-T'
  },
  {
    id: 'diputacion-toledo-administrativo-c1-2026',
    label: 'Diputación Provincial de Toledo · Administrativo C1',
    shortLabel: 'Diputación de Toledo · C1',
    programmeUrl: 'data/programa-diputacion-administrativo-2026.json',
    contentRoot: 'content/diputacion-toledo',
    themeCount: 40,
    supuestosUrl: 'content/diputacion-toledo/supuestos-practicos.json',
    simulacrosUrl: 'content/diputacion-toledo/simulacros.json',
    progressKey: 'opoweb-diputacion-practice-progress-v1',
    legacyProgressKey: null,
    questionPrefix: 'DIP-T'
  },
  {
    id: 'diputacion-toledo-auxiliar-c2-2026',
    label: 'Diputación Provincial de Toledo · Auxiliar Administrativo C2',
    shortLabel: 'Diputación de Toledo · Auxiliar C2',
    programmeUrl: 'data/programa-diputacion-auxiliar-c2-2026.json',
    contentRoot: 'content/diputacion-toledo-auxiliar-c2',
    themeCount: 20,
    // Modelos propios teóricos y prácticos en simulacros.json; sin banco separado de supuestos.
    supuestosUrl: null,
    simulacrosUrl: 'content/diputacion-toledo-auxiliar-c2/simulacros.json',
    progressKey: 'opoweb-diputacion-auxiliar-c2-practice-progress-v1',
    legacyProgressKey: null,
    questionPrefix: 'DT-C2-T'
  },
  {
    id: 'uc3m-auxiliar-administrativa-c2-2026',
    label: 'Universidad Carlos III de Madrid · Escala Auxiliar Administrativa C2',
    shortLabel: 'UC3M · Auxiliar C2',
    programmeUrl: 'data/programa-uc3m-auxiliar-administrativa-2026.json',
    contentRoot: 'content/uc3m',
    themeCount: 20,
    supuestosUrl: 'content/uc3m/supuestos-practicos.json',
    simulacrosUrl: 'content/uc3m/simulacros.json',
    progressKey: 'opoweb-uc3m-practice-progress-v1',
    legacyProgressKey: null,
    questionPrefix: 'UC3M-T'
  },
  {
    id: 'olias-del-rey-auxiliar-edificios-c2-2026',
    label: 'Olías del Rey · Auxiliar de edificios e instalaciones C2',
    shortLabel: 'Olías del Rey · Auxiliar C2',
    programmeUrl: 'data/programa-olias-auxiliar-edificios-2026.json',
    contentRoot: 'content/olias-auxiliar-edificios',
    themeCount: 22,
    supuestosUrl: 'content/olias-auxiliar-edificios/supuestos-practicos.json',
    simulacrosUrl: 'content/olias-auxiliar-edificios/simulacros.json',
    progressKey: 'opoweb-olias-c2-practice-progress-v1',
    legacyProgressKey: null,
    questionPrefix: 'OLIAS-T'
  }
];

let activeCall = null;
let programme = null;
let supuestos = null;
let simulacros = null;
let questionMap = new Map();
let extraRepasos = [];
let extraRepasoErrors = [];
let latestCallLoad = 0;


const escapeHtml = value => String(value ?? '').replace(/[&<>"']/g, char => ({
  '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
}[char]));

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

function emptyProgress() {
  return { attempts: [], errors: {}, themeStats: {}, openedThemes: [], schedule: {} };
}

function readProgress() {
  try {
    const raw = localStorage.getItem(activeCall.progressKey);
    if (raw) {
      const value = JSON.parse(raw);
      return {
        attempts: Array.isArray(value.attempts) ? value.attempts : [],
        errors: value.errors && typeof value.errors === 'object' ? value.errors : {},
        schedule: cleanSchedule(value.schedule),
        themeStats: value.themeStats && typeof value.themeStats === 'object' ? value.themeStats : {},
        openedThemes: Array.isArray(value.openedThemes) ? value.openedThemes.filter(n => Number.isInteger(n) && n >= 1 && n <= activeCall.themeCount) : []
      };
    }
    if (activeCall.legacyProgressKey) {
      const legacy = JSON.parse(localStorage.getItem(activeCall.legacyProgressKey) || '{"attempts":[]}');
      return { ...emptyProgress(), attempts: Array.isArray(legacy.attempts) ? legacy.attempts : [] };
    }
  } catch (_) {}
  return emptyProgress();
}

function writeProgress(progress) {
  localStorage.setItem(activeCall.progressKey, JSON.stringify(progress));
  if (typeof window !== 'undefined' && window.dispatchEvent) window.dispatchEvent(new Event('opoweb-progress'));
}

function markThemeOpened(theme) {
  if(!Number.isInteger(theme) || theme < 1 || theme > activeCall.themeCount) return;
  const progress=readProgress();
  if(progress.openedThemes.includes(theme))return;
  progress.openedThemes.push(theme);
  progress.openedThemes.sort((a,b)=>a-b);
  writeProgress(progress);
}

function themeFromQuestion(question) {
  if (Number.isInteger(question.tema)) return question.tema;
  const match = String(question.id || '').match(/^(?:LP|DIP)-T(\d{2})-/);
  return match ? Number(match[1]) : null;
}

function normaliseQuestion(item, fallbackTheme = null) {
  return {
    id: item.id,
    tema: Number(item.tema ?? fallbackTheme) || null,
    titulo: item.titulo || item.id,
    pregunta: item.pregunta || item.enunciado || '',
    enunciado: item.enunciado && item.pregunta ? item.enunciado : '',
    opciones: item.opciones || [],
    correcta: Number(item.correcta ?? item.respuestaCorrecta),
    justificacion: item.justificacion || item.explicacion || '',
    explicacionesOpciones: item.explicacionesOpciones,
    trampa: item.trampa ?? item.trampaExamen ?? '',
    referencia: item.referencia || (Array.isArray(item.referencias) ? item.referencias.join(' · ') : ''),
    fuenteNormativa: item.fuenteNormativa && typeof item.fuenteNormativa==='object' ? item.fuenteNormativa : null
  };
}

function saveAttempt(attempt, results) {
  const progress = readProgress();
  progress.attempts.unshift(attempt);
  progress.attempts = progress.attempts.slice(0, 100);
  results.forEach(result => {
    // Las preguntas en blanco no son errores y no alteran las estadísticas por tema.
    if (result.answered === false || result.reserve === true) return;
    const theme = themeFromQuestion(result.question);
    if (!theme) return;
    const key = String(theme);
    const stat = progress.themeStats[key] || { answered: 0, correct: 0 };
    stat.answered += 1;
    if (result.correct) stat.correct += 1;
    progress.themeStats[key] = stat;
    if(questionMap.has(result.question.id)) progress.schedule[result.question.id]={...nextReview(progress.schedule[result.question.id],result.correct,attempt.completedAt),theme};
    if (result.correct) {
      if (progress.errors[result.question.id]) {
        progress.errors[result.question.id].count -= 1;
        if (progress.errors[result.question.id].count <= 0) delete progress.errors[result.question.id];
      }
    } else {
      const previous = progress.errors[result.question.id] || { count: 0, theme };
      previous.count += 1;
      previous.theme = theme;
      previous.lastWrongAt = attempt.completedAt;
      progress.errors[result.question.id] = previous;
    }
  });
  writeProgress(progress);
}

function progressSummary() {
  const progress = readProgress();
  const average = progress.attempts.length
    ? Math.round(progress.attempts.reduce((sum, item) => sum + item.percentage, 0) / progress.attempts.length)
    : 0;
  const best = progress.attempts.length ? Math.max(...progress.attempts.map(item => item.percentage)) : 0;
  const weakThemes = Object.entries(progress.themeStats)
    .map(([theme, stat]) => ({
      theme: Number(theme), answered: stat.answered, correct: stat.correct,
      percentage: stat.answered ? Math.round((stat.correct / stat.answered) * 100) : 0
    }))
    .sort((a, b) => a.percentage - b.percentage || b.answered - a.answered);
  return { ...progress, average, best, weakThemes };
}

function formatAttemptDate(value) {
  return new Intl.DateTimeFormat('es-ES', {
    day: '2-digit', month: '2-digit', year: 'numeric', hour: '2-digit', minute: '2-digit'
  }).format(new Date(value));
}

// Static Pages may briefly fail a resource request during deployment.
// Retry only transient failures, with a strict per-request timeout; never
// substitute a missing question bank or silently render a reduced exam.
async function fetchPracticeResource(path){
 for(let attempt=0;attempt<2;attempt++){
  try{
   const response=await fetch(path,{cache:'no-cache',signal:AbortSignal.timeout(8000)});
   if(attempt===0&&(response.status===429||response.status>=500)){await new Promise(resolve=>setTimeout(resolve,350));continue;}
   return response;
  }catch(error){
   if(attempt===1)throw error;
   await new Promise(resolve=>setTimeout(resolve,350));
  }
 }
 throw new Error('No se pudo cargar '+path);
}

async function loadQuestionBanks(call = activeCall) {
  const banks = await Promise.all(Array.from({ length: call.themeCount }, async (_, index) => {
    const tema = index + 1;
    // T06 contiene preguntas provisionales que dependen de Estatutos OAPGT por confirmar.
    // Excluirlas de la práctica evaluable hasta concluir la verificación jurídica.
    if (call.id === 'diputacion-toledo-auxiliar-c2-2026' && tema === 6) return [];
    // C1 T22 y Olías T13 también mantienen reservas legales/documentales:
    // no pueden ser evaluables mientras no concluyan sus auditorías.
    if (call.id === 'diputacion-toledo-administrativo-c1-2026' && tema === 22) return [];
    const path = `${call.contentRoot}/tema-${String(tema).padStart(2, '0')}/preguntas.json`;
    const response = await fetchPracticeResource(path).catch(error=>{
      throw new Error(`Error de conexión al cargar el banco del tema ${tema}: ${path} (${error.message})`);
    });
    if (!response.ok) throw new Error(`No se pudo cargar el banco del tema ${tema}: ${path} (HTTP ${response.status})`);
    const payload = await response.json();
    const raw = Array.isArray(payload) ? payload : payload.preguntas || [];
    return raw.map(item => normaliseQuestion(item, tema));
  }));
  return new Map(banks.flat().map(question => [question.id, question]));
}

async function loadExtraRepasos(call = activeCall) {
  // Recursos creados por OpoWeb, diferentes de los bancos originales y de los simulacros.
  // Un fallo de esta carga opcional no debe impedir estudiar los tests históricos.
  const errors = [];
  if (call.id !== 'uc3m-auxiliar-administrativa-c2-2026') return { packs: [], errors };
  const sources = [
    { url: 'data/uc3m-repasos-complementarios-20261106.json', title: 'Repasos documentales de temas' },
    { url: 'data/uc3m-repaso-temas-13-20-20261106.json', title: 'Repaso final de los temas 13–20' },
    { url: 'data/uc3m-presupuesto-supuestos-20261106.json', title: 'Supuestos de presupuesto UC3M 2026' },
    { url: 'data/uc3m-repaso-juridico-t02-t07-20261106.json', title: 'Contrastes jurídicos · Temas 2 a 7' },
    { url: 'data/uc3m-repaso-presupuesto-contratacion-t18-t20-20261106.json', title: 'Presupuesto y contratación · Temas 18 a 20' }
  ];
  const results = await Promise.all(sources.map(async source => {
    try {
      const response = await fetch(source.url, { cache: 'no-cache' });
      if (!response.ok) throw new Error('No se ha podido leer el recurso complementario.');
      const payload = await response.json();
      const packs = Array.isArray(payload.paquetes)
        ? payload.paquetes
        : [{ id: payload.id, titulo: source.title, preguntas: payload.preguntas }];
      if (!packs.length) throw new Error('Sin paquetes de repaso.');
      return packs.map(pack => {
        if (!pack.id || !Array.isArray(pack.preguntas) || !pack.preguntas.length) {
          throw new Error('Banco complementario sin estructura válida.');
        }
        const preguntas = pack.preguntas.map(item =>
          normaliseQuestion({ ...item, titulo: 'Tema ' + item.tema + ' · ' + pack.titulo })
        );
        if (preguntas.some(q =>
          !q.id || !q.pregunta || !Number.isInteger(q.tema) || q.tema < 1 ||
          q.tema > call.themeCount || q.opciones.length !== 4 ||
          !Number.isInteger(q.correcta) || q.correcta < 0 || q.correcta > 3 ||
          !q.justificacion || !q.referencia
        )) throw new Error('Preguntas complementarias incompletas.');
        return { id: String(pack.id), titulo: String(pack.titulo), preguntas };
      });
    } catch (error) {
      errors.push(source.title);
      return [];
    }
  }));
  return { packs: results.flat(), errors };
}

function renderExtraRepasos() {
  if (activeCall.id !== 'uc3m-auxiliar-administrativa-c2-2026') return '';
  const total = extraRepasos.reduce((sum, pack) => sum + pack.preguntas.length, 0);
  const cards = extraRepasos.map(pack => {
    const temas = [...new Set(pack.preguntas.map(q => q.tema))].sort((a, b) => a - b);
    return '<button class="practice-card" type="button" data-extra-repaso="' +
      escapeHtml(pack.id) + '"><span class="badge">' + pack.preguntas.length +
      ' preguntas · Tema' + (temas.length > 1 ? 's ' : ' ') + temas.join(', ') +
      '</span><h3>' + escapeHtml(pack.titulo) +
      '</h3><p>Práctica complementaria. Respuestas razonadas con fuentes.</p></button>';
  }).join('');
  const warning = extraRepasoErrors.length
    ? '<p class="notice">Algunos repasos no han podido cargarse. Los tests ordinarios siguen disponibles.</p>'
    : '';
  return '<section class="panel" id="uc3m-extra-repasos"><h2>Repasos adicionales UC3M</h2>' +
    '<p class="search-count">' + total + ' preguntas de elaboración propia en ' +
    extraRepasos.length + ' bloques, distintas de los tests por tema y de los simulacros.' +
    ' No son exámenes oficiales; el corte normativo de la convocatoria sigue pendiente de contraste primario.</p>' +
    '<div class="practice-grid">' + cards + '</div>' + warning + '</section>';
}

function buildUC3MQuickReview() {
  // Repaso breve a partir de preguntas YA publicadas: no crea ni aumenta bancos.
  // 19 temas (T2–T20) con una pregunta de cada uno; el resto refuerza plazos,
  // órganos, ofimática, universidades y presupuestos sin duplicar IDs.
  const all = extraRepasos.flatMap(pack => pack.preguntas);
  const unique = [...new Map(all.map(q => [q.id, q])).values()];
  const chosen = [];
  const selected = new Set();
  const addTheme = tema => {
    const next = unique.find(q => q.tema === tema && !selected.has(q.id));
    if (!next) return;
    selected.add(next.id);
    chosen.push(next);
  };
  for (let tema = 2; tema <= 20; tema += 1) addTheme(tema);
  for (const tema of [2,3,4,8,9,10,12,13,14,15,16]) addTheme(tema);
  return chosen;
}

function renderHistory(progress) {
  if (!progress.attempts.length) return '<p class="empty-state">Todavía no hay ejercicios corregidos en este dispositivo.</p>';
  return `<div class="history-summary"><div><span>Intentos</span><strong>${progress.attempts.length}</strong></div><div><span>Media</span><strong>${progress.average}%</strong></div><div><span>Mejor resultado</span><strong>${progress.best}%</strong></div></div><div class="history-list">${progress.attempts.slice(0, 8).map(item => `<article class="history-item"><div><strong>${escapeHtml(item.title)}</strong><span>${formatAttemptDate(item.completedAt)}</span></div><b>${item.notaPractica != null ? `${Number(item.notaPractica).toFixed(2).replace('.', ',')}/${Number(item.notaPracticaMax) || item.total} práctica` : item.notaExamen != null ? `${Number(item.notaExamen).toFixed(2).replace('.', ',')}/10` : `${item.notaDirecta != null ? `${Number(item.notaDirecta).toFixed(2).replace('.', ',')}/${item.total} directa` : `${item.correct}/${item.total} · ${item.percentage}%`}`}</b></article>`).join('')}</div>`;
}

// Repaso dirigido C1: reutiliza exclusivamente el mapa de preguntas evaluables.
function c1TrapPool(pool, errors = {}) {
  const unique = new Map();
  const count = q => Number(errors[q.id]?.count) || 0;
  for (const q of pool) {
    if (Number(q.tema) === 22 || typeof q.trampa !== 'string' || !q.trampa.trim() ||
        typeof q.pregunta !== 'string') continue;
    const key = q.pregunta.normalize('NFC').trim().toLocaleLowerCase('es').replace(/\s+/g, ' ');
    if (!key) continue;
    const previous = unique.get(key);
    if (!previous || count(q) > count(previous)) unique.set(key, q);
  }
  return [...unique.values()].sort((a,b) => count(b)-count(a));
}
function smartTrainingPanel(progress) {
  const available=questionMap.size;
  const failures=smartPool([...questionMap.values()],{mode:'errors',errors:progress.errors}).length;
  return `<section class="panel" id="smart-training"><h2>Entrenamiento inteligente</h2>
    <p>Selecciona un tema o mezcla varios. Práctica con preguntas reales y sin repetir. Repite los errores guardados hasta acertarlos; el historial local se organiza por convocatoria.</p>
    <div class="smart-controls">
      <label>Tema <select id="smart-theme"><option value="all">Todos los temas disponibles</option>${programme.temas.filter(t=>[...questionMap.values()].some(q=>q.tema===t.numero)).map(t=>`<option value="${t.numero}">Tema ${t.numero} · ${escapeHtml(t.titulo)}</option>`).join('')}</select></label>
      <label>Tipo <select id="smart-mode"><option value="mix">Test aleatorio sin duplicados</option><option value="adaptive">Test adaptado a mi rendimiento</option><option value="spaced">Repaso espaciado vencido</option><option value="errors">Repetir errores pendientes (${failures})</option>${activeCall.id === 'diputacion-toledo-administrativo-c1-2026' ? '<option value="traps">Repaso final C1 · trampas de examen</option>' : ''}</select></label>
      <label>Preguntas <select id="smart-count"></select></label>
    </div>
    <p class="search-count" id="smart-availability" role="status">${available} preguntas reales disponibles en esta convocatoria.</p>
    <button id="smart-start" class="btn" type="button">Iniciar test inteligente</button>
    <p class="small">La puntuación es orientativa: aplica la penalización conocida cuando corresponde. No confunde un test reducido con un examen oficial ni incluye preguntas apartadas del banco.</p>
  </section>`;
}

function connectSmartTraining() {
  const themeInput=document.querySelector('#smart-theme');
  const modeInput=document.querySelector('#smart-mode');
  const sizeInput=document.querySelector('#smart-count');
  const startButton=document.querySelector('#smart-start');
  const availability=document.querySelector('#smart-availability');
  if(!themeInput||!modeInput||!sizeInput||!startButton)return;
  const refresh=()=>{
    const theme=themeInput.value==='all'?null:Number(themeInput.value);
    const mode=modeInput.value;
    const progress=readProgress();
    let pool=smartPool([...questionMap.values()],{theme,mode,errors:progress.errors});
    if(mode==='traps')pool=c1TrapPool(pool,progress.errors);
    if(['adaptive','spaced'].includes(mode))pool=adaptiveQuestions(pool,progress,mode);
    const sizes=smartSizeOptions(pool.length);
    const previous=Number(sizeInput.value);
    sizeInput.innerHTML=sizes.map(n=>`<option value="${n}">${n} preguntas</option>`).join('');
    if(sizes.includes(previous))sizeInput.value=String(previous);
    startButton.disabled=!pool.length;
    availability.textContent=pool.length
      ? `${pool.length} preguntas diferentes disponibles. ${mode==='traps'?'Preguntas con trampa explicada; los errores guardados tienen prioridad.':mode==='errors'?'Los fallos repetidos tienen prioridad.':mode==='spaced'?'Preguntas cuyo repaso ya corresponde.':mode==='adaptive'?'Prioridad por vencimiento, cobertura y rendimiento.':'Selección aleatoria en cada intento.'}`
      : (mode==='spaced'?'No hay repasos vencidos en esta selección.':mode==='errors'?'No tienes errores pendientes en este tema. Corrige un test o elige otro tema.':'No hay preguntas evaluables para esta selección.');
  };
  themeInput.addEventListener('change',refresh);
  modeInput.addEventListener('change',refresh);
  startButton.addEventListener('click',()=>{
    const theme=themeInput.value==='all'?null:Number(themeInput.value);
    const mode=modeInput.value;
    const progress=readProgress();
    let pool=smartPool([...questionMap.values()],{theme,mode,errors:progress.errors});
    if(mode==='traps')pool=c1TrapPool(pool,progress.errors);
    if(['adaptive','spaced'].includes(mode))pool=adaptiveQuestions(pool,progress,mode);
    const size=Number(sizeInput.value);
    if(!smartSizeOptions(pool.length).includes(size)){
      refresh();return;
    }
    const chosen=['adaptive','spaced'].includes(mode)?pool.slice(0,size):chooseSmartQuestions(pool,{size,mode:mode==='traps'?'errors':mode,errors:progress.errors});
    if(theme!==null)markThemeOpened(theme);
    const title=`${mode==='traps'?'Repaso final C1 · trampas':mode==='errors'?'Repaso de errores':'Test inteligente'} · ${theme===null?'todos los temas':'Tema '+theme} · ${size} preguntas`;
    renderExercise(chosen,title,`SMART-${activeCall.id}-${mode}-${theme??'all'}-${Date.now()}`,'inteligente');
  });
  refresh();
}

function renderProgressDetails(progress) {
  const themeStats=Object.entries(progress.themeStats);
  const totalAnswered=themeStats.reduce((sum,[,stat])=>sum+(Number(stat.answered)||0),0);
  const totalCorrect=themeStats.reduce((sum,[,stat])=>sum+(Number(stat.correct)||0),0);
  const percentage=totalAnswered?Math.round(totalCorrect*100/totalAnswered):0;
  const opened=progress.openedThemes.length;
  const wrong=Object.values(progress.errors).filter(value=>Number(value?.count)>0).length;
  const weak=progress.weakThemes
    .filter(item=>item.answered>0 && [...questionMap.values()].some(q=>q.tema===item.theme))
    .slice(0,5);
  const weakest=weak.length
    ? '<h3>Temas que conviene reforzar</h3><div class="weak-theme-list">'+
      weak.map(stat=>{
        const name=programme.temas.find(t=>t.numero===stat.theme)?.titulo||'';
        return '<button type="button" class="weak-theme" data-weak-theme="'+stat.theme+'"><span><strong>Tema '+stat.theme+' · '+escapeHtml(name)+'</strong><small>'+stat.correct+'/'+stat.answered+' respuestas correctas acumuladas</small></span><b>'+stat.percentage+'%</b></button>';
      }).join('')+'</div>'
    : '<p class="empty-state">Los temas débiles aparecerán cuando corrijas preguntas.</p>';
  return '<div class="smart-summary" aria-label="Resumen de progreso">'+
    '<div><span>Temas abiertos</span><strong>'+opened+' / '+activeCall.themeCount+'</strong></div>'+
    '<div><span>Respuestas corregidas</span><strong>'+totalAnswered+'</strong></div>'+
    '<div><span>Acierto acumulado</span><strong>'+percentage+'%</strong></div>'+
    '<div><span>Errores por repasar</span><strong>'+wrong+'</strong></div>'+
    '</div>'+weakest;
}

function exportProgressBackup() {
  const progress=readProgress();
  const safe={schemaVersion:1,callId:activeCall.id,exportedAt:new Date().toISOString(),progress};
  const blob=new Blob([JSON.stringify(safe,null,2)],{type:'application/json'});
  const url=URL.createObjectURL(blob);
  const link=document.createElement('a');
  link.href=url;
  link.download='opoweb-progreso-'+activeCall.id+'.json';
  document.body.appendChild(link);
  link.click();
  link.remove();
  setTimeout(()=>URL.revokeObjectURL(url),1000);
}

function validateProgressBackup(payload) {
  if(!payload||payload.schemaVersion!==1||payload.callId!==activeCall.id||
     !payload.progress||typeof payload.progress!=='object')
    throw new Error('La copia no corresponde a esta convocatoria o a esta versión.');
  const input=payload.progress;
  if(!Array.isArray(input.attempts)||input.attempts.length>100||
     !input.errors||typeof input.errors!=='object'||Array.isArray(input.errors)||
     !input.themeStats||typeof input.themeStats!=='object'||Array.isArray(input.themeStats))
    throw new Error('La copia de progreso no tiene la estructura esperada.');
  const attempts=input.attempts.map(a=>{
    if(!a||typeof a!=='object'||typeof a.title!=='string'||a.title.length>300||
       typeof a.completedAt!=='string'||!Number.isFinite(Date.parse(a.completedAt))||
       !Number.isInteger(a.total)||a.total<1||a.total>1000||
       !Number.isInteger(a.correct)||a.correct<0||a.correct>a.total||
       !Number.isFinite(a.percentage)||a.percentage<0||a.percentage>100)
      throw new Error('La copia contiene un intento no válido.');
    const item={title:a.title,completedAt:a.completedAt,total:a.total,
      correct:a.correct,percentage:a.percentage};
    for(const key of ['id','type']){
      if(typeof a[key]==='string'&&a[key].length<=180)item[key]=a[key];
    }
    if(Number.isInteger(a.answered)&&a.answered>=0&&a.answered<=a.total)
      item.answered=a.answered;
    for(const key of ['notaExamen','notaDirecta','notaOliasTeoria','notaOliasPsico',
                       'notaPractica','notaPracticaMax','notaLpA','notaLpB']){
      if(a[key]===null)item[key]=null;
      else if(typeof a[key]==='number'&&Number.isFinite(a[key])&&Math.abs(a[key])<=1000)
        item[key]=a[key];
    }
    return item;
  });
  const errors=Object.create(null);
  const wrongEntries=Object.entries(input.errors);
  if(wrongEntries.length>2000)throw new Error('La copia contiene demasiados errores.');
  for(const [id,v] of wrongEntries){
    if(['__proto__','prototype','constructor'].includes(id)||
       !/^[A-Za-z0-9._:-]{1,100}$/.test(id)||!v||
      !Number.isInteger(v.count)||v.count<1||v.count>10000||
      !Number.isInteger(v.theme)||v.theme<1||v.theme>activeCall.themeCount)
      throw new Error('Error pendiente no válido en la copia.');
    errors[id]={count:v.count,theme:v.theme};
    if(typeof v.lastWrongAt==='string'&&Number.isFinite(Date.parse(v.lastWrongAt)))
      errors[id].lastWrongAt=v.lastWrongAt;
  }
  const themeStats=Object.create(null);
  for(const [theme,stat] of Object.entries(input.themeStats)){
    const n=Number(theme);
    if(!/^\d{1,3}$/.test(theme)||!Number.isInteger(n)||n<1||n>activeCall.themeCount||
       !stat||!Number.isInteger(stat.answered)||stat.answered<0||
       !Number.isInteger(stat.correct)||stat.correct<0||stat.correct>stat.answered)
      throw new Error('Estadística temática no válida en la copia.');
    themeStats[theme]={answered:stat.answered,correct:stat.correct};
  }
  const openedThemes=input.openedThemes??[];
  if(!Array.isArray(openedThemes)||openedThemes.some(n=>!Number.isInteger(n)||n<1||n>activeCall.themeCount))
    throw new Error('Temas abiertos no válidos en la copia.');
  return {attempts,errors,themeStats,schedule:cleanSchedule(input.schedule),openedThemes:[...new Set(openedThemes)].sort((a,b)=>a-b)};
}

async function restoreProgressBackup(file) {
  if(!file)return;
  try {
    if(file.size>2_000_000)throw new Error('La copia supera el límite de 2 MB.');
    const payload=JSON.parse(await file.text());
    const validated=validateProgressBackup(payload);
    if(!confirm('¿Restaurar esta copia? Sustituirá el historial local de la convocatoria seleccionada.'))return;
    writeProgress(validated);
    renderHub();
  } catch(error){
    const notice=document.createElement('p');
    notice.className='notice warning';
    notice.setAttribute('role','alert');
    notice.textContent='No se ha restaurado el historial: '+error.message;
    document.querySelector('#backup-progress')?.after(notice);
  }
}

function callSelector() {
  return `<label class="search-box convocatoria-selector"><span>Convocatoria</span><select id="practice-call-selector">${CALLS.map(call => `<option value="${call.id}" ${call.id === activeCall.id ? 'selected' : ''}>${escapeHtml(call.label)}</option>`).join('')}</select></label>`;
}

function renderC1CallNotice() {
  const phase = programme.convocatoria?.plantillaProvisional;
  if (phase?.estado === 'PLANTILLA_PROVISIONAL_PUBLICADA' &&
      phase.urlOficial === 'https://www.diputoledo.es/global/ver-pdf/37913' &&
      phase.fechaFirma === '2026-12-16' && phase.plazoAlegacionesDiasHabiles === 5) {
    return `<section class="panel" id="c1-official-call" aria-labelledby="c1-official-call-title">
      <h2 id="c1-official-call-title">Diputación C1 · plantilla provisional del primer ejercicio</h2>
      <p>El Tribunal ha publicado la clave provisional. La plantilla definitiva y las notas no se deducen de este anuncio.</p>
      <p><strong>Alegaciones: cinco días hábiles</strong> desde el día siguiente a la publicación por el Tribunal, según el anuncio. No se cuentan desde el examen.</p>
      <p><a href="${phase.urlOficial}">Anuncio y plantilla provisional oficiales (PDF)</a> · <a href="https://www.diputoledo.es/global/50/1964/7099/opcion">Tablón de Empleo Público: apartado Administrativo/a</a></p>
    </section>`;
  }
  const notice = programme.convocatoria?.primerEjercicio;
  const officialPdf = value => typeof value === 'string' && /^https:\/\/www\.diputoledo\.es\/global\/ver-pdf\/\d+$/.test(value);
  if (!notice || !/^\d{4}-\d{2}-\d{2}$/.test(notice.fecha) ||
      !/^\d{2}:\d{2}$/.test(notice.horaLlamamiento) || notice.zonaHoraria !== 'Europe/Madrid' ||
      typeof notice.lugar !== 'string' || !officialPdf(notice.urlLlamamiento) || !officialPdf(notice.urlDistribucion)) return '';
  const shownDate = notice.fecha.split('-').reverse().join('/');
  return `<section class="panel" id="c1-official-call" aria-labelledby="c1-official-call-title">
    <h2 id="c1-official-call-title">Diputación C1 · llamamiento al primer ejercicio</h2>
    <p><strong><time datetime="${escapeHtml(notice.fecha)}T${escapeHtml(notice.horaLlamamiento)}">${escapeHtml(shownDate)} a las ${escapeHtml(notice.horaLlamamiento)}</time> (hora peninsular).</strong> Es la hora del llamamiento, no la hora exacta de inicio. ${escapeHtml(notice.lugar)}.</p>
    <p>Lleva DNI o documento identificativo y bolígrafo azul o negro, no Pilot. No se admite el acceso una vez terminado el llamamiento. Consulta en el aviso de distribución la nave o aula asignada.</p>
    <p><strong>Dispositivos electrónicos.</strong> No puedes llevarlos encima durante el ejercicio. Si llevas móvil, reloj inteligente, gafas inteligentes o similar, entrégalo al Tribunal para que lo custodie hasta que termine el ejercicio (<a href="https://www.diputoledo.es/global/ver-pdf/37527#page=10">base 9.7</a>).</p>
    <p><a href="${escapeHtml(notice.urlLlamamiento)}">Llamamiento oficial</a> · <a href="${escapeHtml(notice.urlDistribucion)}">Distribución oficial por nave o aula</a></p>
  </section>`;
}

function renderHub(smartQuery = '') {
  // Retirar parámetros de ejercicio obsoletos, conservando enlaces de entrenamiento inteligente al entrar.
  history.replaceState(null, '', `practice.html?convocatoria=${encodeURIComponent(activeCall.id)}${smartQuery}`);
  const progress = progressSummary();
  const uc3mPending = activeCall.id === 'uc3m-auxiliar-administrativa-c2-2026'
    ? programme.temas.filter(theme => theme.estado !== 'AUDITADO').map(theme => theme.numero)
    : [];
  const uc3mAuditNote = uc3mPending.length
    ? `<p><strong>Estado editorial UC3M: ${programme.temas.length - uc3mPending.length}/${programme.temas.length} temas AUDITADO.</strong> Temas con reservas editoriales: ${uc3mPending.join(', ')}. Puedes practicar sus preguntas, pero no tomes las referencias dudosas como actualización legal definitiva. Esto no bloquea el entrenamiento previo al examen.</p>`
    : '';
  const examBanner = activeCall.id === 'la-puebla-auxiliar-administrativo-2026'
    ? '<section class="panel"><h2>La Puebla · primer ejercicio, sábado 14/11/2026</h2><p><strong>9:30 h · IES Universidad Laboral de Toledo, Avenida de Europa 28.</strong> Acude con DNI o identificación equivalente.</p><p><strong>50 preguntas titulares + 5 de reserva · 60 minutos · 4 opciones.</strong> Acierto +0,20; error −0,05; blanco 0; se exige un mínimo de 5 sobre 10. <strong>Umbral real: aciertos − 0,25 × errores ≥ 25</strong> (por ejemplo, 25 aciertos y 25 blancos = 5,00; 30 aciertos y 20 errores = 5,00). El segundo ejercicio es práctico; aprobar solo el test puede dar acceso a la bolsa, pero no significa haber superado toda la oposición.</p><p>Los simulacros de 50+5 muestran y permiten responder las reservas, pero su nota normal se calcula solo con las 50 titulares. Fuente: bases publicadas en BOP Toledo n.º 82, de 05/05/2026, base undécima, y anuncio del tribunal aportado el 02/11/2026.</p></section>'
    : activeCall.id === 'diputacion-toledo-administrativo-c1-2026'
      ? '<section class="panel"><h2>Diputación C1 · Control de calidad de preguntas</h2><p>El tema <strong>22 (Estatutos OAPGT)</strong> permanece en revisión jurídica de su texto completo: sus preguntas no están disponibles como test evaluable hasta concluir el cotejo oficial. <strong>Hay 5 repasos breves y 10 modelos de 50 preguntas titulares + 5 reservas en 60 minutos. Acierto +0,20, error −0,05, blanco 0, mínimo 5/10, según base 7.3.B del BOP Toledo 118 de 25/06/2026. Las reservas se corrigen por separado y no suman a la nota ordinaria. Los diez modelos representan conjuntamente 39/40 temas; T22 OAPGT permanece excluido. Son modelos de entrenamiento, no exámenes oficiales.</strong> La trazabilidad al manual o al banco temático no equivale a una auditoría jurídica integral de cada respuesta. Los demás tests permanecen accesibles.</p></section>'
      : activeCall.id === 'diputacion-toledo-auxiliar-c2-2026'
      ? '<section class="panel"><h2>Diputación de Toledo · Auxiliar Administrativo C2</h2><p><strong>Entrenamiento por temas del Anexo XI (20 temas).</strong> Son preguntas de preparación, no modelos de examen oficial. El tema 6 (Acuerdo Regulador y Estatutos OAPGT) permanece bloqueado en los tests porque su consolidación normativa está pendiente.</p><p><strong>Modelo propio: 50 titulares, 5 reservas y 60 minutos (BOP Toledo 197, 14/10/2026, base 7.3).</strong> +0,20 por acierto, −0,05 por error, blanco 0; mínimo de referencia 5/10. No es una calificación oficial. Las reservas se corrigen aparte. El modelo práctico disponible se presenta en el apartado de simulacros prácticos, con autocorrección orientativa; el formato definitivo del segundo ejercicio queda pendiente de confirmación.</p></section>'
    : activeCall.id === 'uc3m-auxiliar-administrativa-c2-2026'
      ? '<section class="panel"><h2>UC3M C2 · Ejercicio único 21/11/2026</h2><p><strong>70 preguntas + 5 reservas, 60 minutos, cuatro respuestas.</strong> Puntuación directa = aciertos − errores/3; en blanco 0.</p><p><strong>La nota de corte directa la establece el tribunal.</strong> La puntuación transformada sobre 70 y la condición de aprobado no pueden deducirse de un simulacro. Los tres modelos son entrenamiento creado a partir de preguntas de OpoWeb, no exámenes oficiales. La legislación exigible es la vigente en la fecha de publicación de la resolución de admitidos definitivos y anuncio del ejercicio (base primera.7), no necesariamente el día del examen.</p>' + uc3mAuditNote + '<p>Fuente: convocatoria de 34 plazas, BOE-A-2026-14624, anexos II y III. Llamamiento oficial: <strong>sábado 21/11/2026, a las 10:00 h, Campus de Getafe</strong>. Consulta la resolución actualizada de distribución de aulas en el portal de empleo UC3M y confirma tu admisión y aula antes del desplazamiento.</p></section>'
      : activeCall.id === 'olias-del-rey-auxiliar-edificios-c2-2026'
        ? '<section class="panel"><h2>Olías C2 · Dos pruebas eliminatorias</h2><p><strong>Primera: 50 preguntas del temario, máximo 50 puntos, mínimo 25.</strong> <strong>Segunda: 20 preguntas psicotécnicas, máximo 50 puntos, mínimo 25.</strong> Cada error penaliza un tercio del acierto. Las dos pruebas se realizan consecutivamente el mismo día; el tribunal fijará su duración.</p><p><strong>Reserva editorial:</strong> el tema 13 (callejero municipal) continúa en revisión de la fuente primaria INE; por ello no se ofrece su banco como test ni se utiliza en los simulacros de 50+20.</p><p>Los simulacros de 50+20 son <strong>entrenamiento propio de OpoWeb, no exámenes oficiales</strong>. Se califican las dos pruebas por separado, con mínimo 25/50 en cada una. Fuente: BOP Toledo n.º 204 de 23/10/2026, anuncio 4833, bases y anexo II.</p></section>'
        : '';
  const practicalModels = Array.isArray(simulacros.simulacrosPracticos) ? simulacros.simulacrosPracticos : [];
  const lpNextExercise = activeCall.id === 'la-puebla-auxiliar-administrativo-2026';
  const lpSecondModels = lpNextExercise ? (simulacros.segundoEjercicioModelos || []).filter(isLpSecondReady) : [];
  const lpReviewItems = lpSecondModels.flatMap(model => model.supuestos.flatMap(part => part.preguntas.map(q => normaliseQuestion({...q,enunciado:part.enunciado})))).filter(q => Number(progress.errors[q.id]?.count)>0).sort((a,b)=>Number(progress.errors[b.id].count)-Number(progress.errors[a.id].count));
  const openCases = supuestos.supuestos.filter(item => Array.isArray(item.cuestiones));
  const testCases = supuestos.supuestos.filter(item => !Array.isArray(item.cuestiones));
  app.innerHTML = `
    <section class="panel intro"><div class="intro-row"><div><h2>Centro de entrenamiento · ${escapeHtml(activeCall.shortLabel)}</h2><p>Tests por tema, supuestos prácticos y simulacros con justificación, trampa y referencia.</p></div>${callSelector()}</div><div class="summary-grid"><div class="summary-card"><strong>${supuestos.supuestos.length}</strong><span>${lpNextExercise ? "casos complementarios" : "supuestos prácticos"}</span></div><div class="summary-card"><strong>${simulacros.simulacros.length + practicalModels.length}</strong><span>${lpNextExercise ? "modelos anteriores" : "simulacros"}</span></div><div class="summary-card"><strong>${progress.attempts.length}</strong><span>intentos guardados</span></div></div></section>
    ${lpNextExercise ? '<section class="panel" id="lp-next-exercise"><h2>La Puebla C2 · preparación activa del segundo ejercicio</h2><p><strong>15/01/2027 · 10:00 · dos bloques de hasta 40 minutos.</strong> Rectificación del Tribunal de 04/12/2026: 25 preguntas y cinco reservas en cada bloque. Se entrega el primero antes de comenzar el segundo y la nota final es la media de ambos. Cálculo de entrenamiento por supuesto: +0,40 acierto, −0,10 error, blanco 0.</p><p><a href="https://lapueblademontalban.sedelectronica.es/preview-document/893bfce4-e68e-4543-860a-cd15384906c2">Anuncio oficial del 3 de diciembre</a> · <a href="https://lapueblademontalban.sedelectronica.es/preview-document/4d342b8d-b0d8-4d42-ae98-ee341677f9b4">Rectificación oficial del 4 de diciembre</a></p><p><strong>Modelos nuevos ajustados: '+lpSecondModels.length+' disponibles.</strong> Los modelos anteriores no reproducen este formato y no se contabilizan como preparación específica. '+(lpSecondModels.length ? '' : 'Pendiente de revisión e incorporación de los nuevos ejercicios. ')+'Entrenamiento no oficial: se aplica la escala de 0 a 10 por supuesto del anuncio del 03/12/2026, antes de calcular la media. Mínimo 5/10 de media, sin mínimo individual. Las bases exigen la legislación vigente en la fecha del examen; pendiente cotejo final antes del 15/01/2027.</p>'+lpSecondModels.map(m=>'<p><button class="btn" type="button" data-lp-second="'+escapeHtml(m.id)+'">'+escapeHtml(m.titulo)+' · 2 × (25 + 5)</button></p>').join('')+'<p><button id="lp-second-errors" class="btn secondary" type="button" '+(lpReviewItems.length?'':'disabled')+'>Repasar fallos del segundo ejercicio ('+lpReviewItems.length+')</button></p><p class="small">Repaso específico sin nota de simulacro; las preguntas de reserva no se incluyen en el historial ordinario.</p><p>El temario oficial continúa siendo la referencia; no se excluyen epígrafes sin respaldo del programa o las bases.</p></section><details class="panel"><summary>Consultar información histórica del primer ejercicio</summary>'+examBanner+'</details>' : examBanner}
    ${activeCall.id === 'diputacion-toledo-administrativo-c1-2026' ? `
      ${renderC1CallNotice()}
      <section class="panel" id="c1-final-review" aria-labelledby="c1-final-review-title">
        <h2 id="c1-final-review-title">Diputación C1 · ruta de repaso final</h2>
        <p>Itinerario de entrenamiento recomendado, no ponderación oficial del temario. Utiliza los bancos existentes y registra tus resultados en este navegador.</p>
        <ol>
          <li><strong>Diagnóstico:</strong> completa un simulacro largo de 50 preguntas en 60 minutos; después revisa cada error y cada respuesta dudosa.</li>
          <li><strong>Procedimiento y organización (T1–11):</strong> plazos, silencio, eficacia, recursos, competencia y notificaciones. <a href="practice.html?convocatoria=diputacion-toledo-administrativo-c1-2026&amp;smart=traps&amp;smartTheme=5">Empezar por las trampas del T5</a>.</li>
          <li><strong>Régimen local y personal (T12–21, T23–24):</strong> órganos, competencias, contratación, empleo público, trabajo, prevención e igualdad. T22 sigue reservado por revisión jurídica.</li>
          <li><strong>Tributos, presupuesto y administración digital (T25–31):</strong> distingue recargos, fases de gasto, impuestos, protección de datos y certificados.</li>
          <li><strong>Informática (T32–40):</strong> Windows 11 Pro, Edge, GroupWise 24, LibreOffice 24 y hardware. Comprueba especialmente los procedimientos y formatos de archivo.</li>
          <li><strong>Consolidación:</strong> alterna los modelos largos restantes con los errores guardados y los supuestos ya disponibles. El día anterior prioriza los fallos recurrentes y las fichas rápidas.</li>
        </ol>
        <p><a class="btn secondary" href="practice.html?convocatoria=diputacion-toledo-administrativo-c1-2026&amp;smart=traps">Repasar trampas de todos los temas</a> <a class="btn secondary" href="practice.html?convocatoria=diputacion-toledo-administrativo-c1-2026&amp;smart=errors">Repetir mis errores</a> <a class="btn secondary" href="practice.html?convocatoria=diputacion-toledo-administrativo-c1-2026&amp;smart=adaptive">Repaso adaptativo</a></p>
        <p class="small">Los modelos largos cubren conjuntamente 39 de 40 temas, sin el T22. La presencia de preguntas no acredita una auditoría jurídica integral ni predice el examen.</p>
      </section>` : ''}

    <section class="panel"><div class="section-heading"><div><h2>Mi progreso</h2><p class="search-count">Se guarda en este navegador y por convocatoria. Activa la sincronización en Mi progreso, al principio de la página.</p></div><div class="progress-actions"><button id="backup-progress" class="btn secondary" type="button">Guardar copia JSON</button><button id="restore-progress" class="btn secondary" type="button">Restaurar copia JSON</button><input id="restore-progress-file" type="file" accept=".json,application/json" hidden>${progress.attempts.length || progress.openedThemes.length ? '<button id="reset-progress" class="btn secondary" type="button">Borrar historial</button>' : ''}</div></div>${renderProgressDetails(progress)}${renderHistory(progress)}</section>
    ${smartTrainingPanel(progress)}
    <section class="panel"><h2>Test por tema</h2><p class="search-count">Preguntas disponibles por tema de los ${activeCall.themeCount} temas.</p><div class="practice-grid">${programme.temas.map(theme => { const stat = progress.themeStats[String(theme.numero)]; const score = stat?.answered ? `${Math.round((stat.correct / stat.answered) * 100)}% acumulado` : 'Sin intentos'; const count = [...questionMap.values()].filter(q => q.tema === theme.numero).length; return `<button class="practice-card" type="button" data-theme-test="${theme.numero}" ${count ? '' : 'disabled aria-disabled="true"'}><span class="badge">${count ? `${count} preguntas · ${escapeHtml(score)}${activeCall.id === 'uc3m-auxiliar-administrativa-c2-2026' ? (theme.estado === 'AUDITADO' ? ' · AUDITADO documental' : ' · EN REVISIÓN jurídica') : ''}` : 'Preguntas en revisión jurídica'}</span><h3>Tema ${theme.numero}. ${escapeHtml(theme.titulo)}</h3></button>`; }).join('')}</div></section>
    ${activeCall.id === 'uc3m-auxiliar-administrativa-c2-2026' ? '<section class="panel"><h2>Itinerario específico · 24 apartados de repaso</h2><p>Mapa de los apartados que no tenían preguntas históricas en sus matrices. Reutiliza bancos complementarios sin duplicar los ítems ni contarlos como oficiales.</p><a class="btn secondary" href="uc3m-24-bloques.html">Abrir los 24 apartados y sus repasos</a></section>' : ''}
    ${activeCall.id === 'uc3m-auxiliar-administrativa-c2-2026' ? '<section class="panel"><h2>Repaso exprés · antes del examen</h2><p><strong>30 preguntas en 30 minutos</strong>, desde los temas 2 a 20, con penalización de <strong>−1/3</strong> por error. Es un entrenamiento original que reutiliza bancos existentes, no un examen oficial ni una predicción de nota de corte.</p><button type="button" class="btn" id="uc3m-quick-review">Empezar repaso exprés (30 min)</button></section>' : ''}
    ${renderExtraRepasos()}
    ${lpNextExercise ? '<details class="panel" id="lp-complementary"><summary>Material complementario e histórico · abrir solo para reforzar contenidos</summary><p>No reproduce el segundo ejercicio de enero.</p>' : ''}
    ${supuestos.supuestos.length ? `<section class="panel"><h2>${lpNextExercise ? "Casos complementarios" : "Supuestos prácticos"}</h2><p class="search-count">Casos transversales con solución razonada y trazabilidad.</p><div class="practice-grid">${[...testCases, ...openCases].map(item => `<button class="practice-card" type="button" data-case="${item.id}"><span class="badge">Temas ${(item.temas || []).join(', ')}</span><h3>${escapeHtml(item.titulo)}</h3><p>${escapeHtml(item.enunciado)}</p></button>`).join('')}</div></section>` : ''}
    ${practicalModels.length ? `<section class="panel" id="simulacros-practicos"><h2>${lpNextExercise ? "Prácticos anteriores · material complementario" : "Simulacros prácticos · segundo ejercicio"}</h2><p class="search-count">${lpNextExercise ? "Modelos anteriores de desarrollo y test; no ajustados al formato de enero." : "Casos originales de desarrollo y test con soluciones orientativas. Formato y duración definitivos pendientes del Tribunal."} Autocorrección manual en desarrollo y corrección objetiva en test; ninguna nota es oficial.</p><div class="practice-grid">${practicalModels.map(item => `<button class="practice-card" type="button" data-practical-sim="${escapeHtml(item.id)}"><span class="badge">${item.cuestiones.length} apartados · ${item.tiempoSugeridoMinutos} min sugeridos (no oficiales)</span><h3>${escapeHtml(item.titulo)}</h3><p>${escapeHtml(item.enunciado)}</p></button>`).join("")}</div></section>` : ""}
    ${simulacros.simulacros.length ? `<section class="panel"><h2>${lpNextExercise ? "Tests y simulacros del primer ejercicio · histórico" : "Simulacros transversales"}</h2><div class="practice-grid">${simulacros.simulacros.map(item => `<button class="practice-card" type="button" data-sim="${item.id}"><span class="badge">${item.preguntas.length} preguntas${item.preguntasReserva?.length ? ' + 5 de reserva' : ''} · ${item.duracionMinutos ? `${item.duracionMinutos} min` : "Duración oficial pendiente"}</span><h3>${escapeHtml(item.titulo)}</h3><p>${escapeHtml(item.instrucciones || 'Corrección al finalizar.')}</p></button>`).join('')}</div></section>` : ''}${lpNextExercise ? '</details>' : ''}`;

  document.querySelector('#practice-call-selector')?.addEventListener('change', event => {
    const requestId = latestCallLoad + 1;
    loadCall(event.target.value).catch(error => {
      if (requestId !== latestCallLoad) return;
      app.innerHTML = `<section class="panel"><h2>Error de carga</h2><p>${escapeHtml(error.message)}</p></section>`;
    });
  });
  document.querySelectorAll('[data-lp-second]').forEach(button => button.addEventListener('click', () => {
    const model = lpSecondModels.find(m => m.id === button.dataset.lpSecond);
    if (!model || !isLpSecondReady(model)) return;
    renderLpSecond(model);
  }));
  document.querySelector('#lp-second-errors')?.addEventListener('click', () => {
    if (!lpReviewItems.length) return;
    renderExercise(lpReviewItems.slice(0,50), 'La Puebla · repaso de fallos del segundo ejercicio', 'LP-P2-ERRORS-'+Date.now(), 'lp-second-review');
  });
  document.querySelector('#backup-progress')?.addEventListener('click', exportProgressBackup);
  document.querySelector('#restore-progress')?.addEventListener('click',()=>document.querySelector('#restore-progress-file')?.click());
  document.querySelector('#restore-progress-file')?.addEventListener('change',event=>restoreProgressBackup(event.target.files?.[0]));
  document.querySelectorAll('[data-weak-theme]').forEach(button=>button.addEventListener('click',()=>startThemeTest(Number(button.dataset.weakTheme))));
  document.querySelector('#reset-progress')?.addEventListener('click', () => {
    if (confirm('¿Borrar el historial de esta convocatoria? Si activas la sincronización, también se borrará en tus dispositivos conectados.')) {
      for (const key of [activeCall.progressKey,activeCall.legacyProgressKey].filter(Boolean)) {
        if (localStorage.getItem('opoweb-sync-owner')) localStorage.setItem('opoweb-sync-reset:'+key,String(Date.now()));
      }
      localStorage.removeItem(activeCall.progressKey);
      if (activeCall.legacyProgressKey) localStorage.removeItem(activeCall.legacyProgressKey);
      window.dispatchEvent(new Event('opoweb-progress'));
      renderHub();
    }
  });
  connectSmartTraining();
  document.querySelectorAll('[data-theme-test]').forEach(button => button.addEventListener('click', () => startThemeTest(Number(button.dataset.themeTest))));
  document.querySelector('#uc3m-quick-review')?.addEventListener('click', () => {
    const questions = buildUC3MQuickReview();
    if (questions.length !== 30) {
      const message = document.createElement('p');
      message.className = 'notice';
      message.setAttribute('role', 'status');
      message.textContent = 'El repaso exprés necesita los 30 ítems previstos; usa mientras tanto los repasos complementarios o los simulacros.';
      document.querySelector('#uc3m-quick-review')?.after(message);
      return;
    }
    renderExercise(questions, 'UC3M · Repaso exprés 30 preguntas / 30 minutos', 'UC3M-REPASO-EXPRES-30', 'repaso-final-uc3m', 30);
  });
  document.querySelectorAll('[data-extra-repaso]').forEach(button => button.addEventListener('click', () => {
    const pack = extraRepasos.find(item => item.id === button.dataset.extraRepaso);
    if (pack) {
      history.replaceState(null, '', `practice.html?convocatoria=${encodeURIComponent(activeCall.id)}&repaso=${encodeURIComponent(pack.id)}`);
      renderExercise(pack.preguntas, pack.titulo, pack.id, 'repaso');
    }
  }));
  document.querySelectorAll('[data-case]').forEach(button => button.addEventListener('click', () => {
    const selected = supuestos.supuestos.find(item => item.id === button.dataset.case);
    if (Array.isArray(selected.cuestiones)) renderOpenCase(selected);
    else renderExercise([normaliseQuestion(selected)], selected.titulo, selected.id, 'supuesto');
  }));
  document.querySelectorAll('[data-practical-sim]').forEach(button => button.addEventListener('click', () => {
    const model = (simulacros.simulacrosPracticos || []).find(item => item.id === button.dataset.practicalSim);
    if (model?.formato === 'TEST') {
      const items = model.cuestiones.map((q, i) => ({id: model.id + '-' + (i+1), pregunta:q.pregunta, opciones:q.opciones, correcta:q.correcta, justificacion:q.respuesta, trampa:q.trampa, referencia:q.referencias.join(' · ')}));
      renderExercise(items, model.titulo + ' · entrenamiento no oficial', model.id, 'practico-test', model.tiempoSugeridoMinutos);
    } else if (model) renderOpenCase(model);
  }));
  document.querySelectorAll('[data-sim]').forEach(button => button.addEventListener('click', () => {
    const sim = simulacros.simulacros.find(item => item.id === button.dataset.sim);
    const questions = sim.preguntas.map(item => typeof item === 'string' ? questionMap.get(item) : normaliseQuestion(item));
    const reserves = (sim.preguntasReserva || []).map(item => typeof item === 'string' ? questionMap.get(item) : normaliseQuestion(item));
    renderExercise([...questions.filter(Boolean), ...reserves.filter(Boolean)], sim.titulo, sim.id, 'simulacro', sim.duracionMinutos, questions.length);
  }));
}

function startThemeTest(theme) {
  const questions = [...questionMap.values()].filter(question => question.tema === theme);
  if(questions.length)markThemeOpened(theme);
  if (!questions.length) {
    renderHub();
    const warning = document.createElement('p');
    warning.className = 'notice';
    warning.setAttribute('role', 'status');
    warning.textContent = `El test del Tema ${theme} no está disponible porque sus preguntas están pendientes de revisión. No se ha iniciado ni calificado ningún ejercicio.`;
    const section = document.querySelector('#practice-app .panel.intro');
    if (section) section.after(warning);
    return;
  }
  renderExercise(questions, `Test del Tema ${theme}`, `${activeCall.id}-TEMA-${String(theme).padStart(2, '0')}`, 'tema');
}

function renderOpenCase(item) {
  const criteriaFor = question => (Array.isArray(question.rubrica?.criterios) ? question.rubrica.criterios : []).filter(criterion => typeof criterion.descripcion === 'string' && Number.isFinite(criterion.puntos) && criterion.puntos > 0);
  const rubricMax = item.cuestiones.reduce((sum, question) => sum + criteriaFor(question).reduce((total, criterion) => total + criterion.puntos, 0), 0);
  const rubricHtml = question => {
    const criteria = criteriaFor(question);
    if (!criteria.length) return '';
    return `<fieldset class="case-rubric"><legend>Autocorrección orientativa</legend>${criteria.map(criterion => `<label style="display:block;margin:.5rem 0"><input type="checkbox" data-rubric-points="${criterion.puntos}"> ${escapeHtml(criterion.descripcion)} (${criterion.puntos} p.)</label>`).join('')}</fieldset>`;
  };
  app.innerHTML = `<div class="toolbar sticky-toolbar practice-toolbar"><button id="practice-back" class="btn secondary" type="button">← Entrenamiento</button><button id="reveal-case" class="btn" type="button">Mostrar soluciones</button></div><section class="panel"><h2>${escapeHtml(item.titulo)}</h2><p class="notice">${item.modalidad === "SIMULACRO_SEGUNDO_EJERCICIO" ? "Modelo de entrenamiento, no examen oficial. Tiempo orientativo; redacta antes de mostrar las soluciones. La plataforma no asigna una nota automática a la respuesta libre. " : ""}${escapeHtml(item.enunciado)}</p>${rubricMax ? `<p class="notice">Marca los criterios que cumple tu respuesta después de mostrar las soluciones. La nota es orientativa, no oficial.</p><p id="case-rubric-score" role="status" aria-live="polite" hidden></p>` : ''}</section><div class="exercise-list">${item.cuestiones.map((question, index) => `<article class="panel question-card"><h3>${index + 1}. ${escapeHtml(question.pregunta)}</h3><textarea rows="5" aria-label="Respuesta a la cuestión ${index + 1}" placeholder="Redacta tu respuesta antes de mostrar la solución"></textarea><div class="solution" hidden><p><strong>Solución orientativa:</strong> ${escapeHtml(question.respuesta)}</p><blockquote>⚠️ <strong>¡Foco Examen!:</strong> ${escapeHtml(question.trampa)}</blockquote><p class="reference"><strong>Referencias:</strong> ${escapeHtml((question.referencias || []).join(' · '))}</p>${rubricHtml(question)}</div></article>`).join('')}</div>`;
  const updateRubric = () => {
    const score = app.querySelector('#case-rubric-score');
    if (!score || !rubricMax) return;
    const points = Array.from(app.querySelectorAll('[data-rubric-points]:checked')).reduce((sum, input) => sum + Number(input.dataset.rubricPoints), 0);
    score.textContent = 'Autocorrección orientativa: ' + points + '/' + rubricMax + ' puntos · ' + (10 * points / rubricMax).toFixed(2).replace('.', ',') + '/10. No es nota oficial.';
  };
  app.querySelectorAll('[data-rubric-points]').forEach(input => input.addEventListener('change', updateRubric));
  document.querySelector('#practice-back').addEventListener('click', renderHub);
  document.querySelector('#reveal-case').addEventListener('click', event => {
    document.querySelectorAll('.solution').forEach(node => { node.hidden = false; });
    document.querySelectorAll('textarea').forEach(node => { node.disabled = true; });
    const score = app.querySelector('#case-rubric-score');
    if (score) { score.hidden = false; updateRubric(); }
    event.currentTarget.disabled = true;
    event.currentTarget.textContent = 'Soluciones mostradas';
  });
  scrollTo({ top: 0, behavior: 'smooth' });
}

function isLpSecondReady(model) {
  if (!model || model.formato !== 'LA_PUEBLA_P2_RECTIFICACION_20261204' ||
      !['VALIDADO_EVALUABLE','ENTRENAMIENTO_PROVISIONAL'].includes(model.estado) ||
      !Array.isArray(model.supuestos) || model.supuestos.length !== 2 ||
      !model.supuestos.every((p,i) => p?.id === (i===0 ? 'A' : 'B') &&
        typeof p.enunciado === 'string' && Array.isArray(p.preguntas) && p.preguntas.length === 25 &&
        Array.isArray(p.preguntasReserva) && p.preguntasReserva.length === 5)) return false;
  const items = model.supuestos.flatMap(p => [...p.preguntas,...p.preguntasReserva]);
  return items.every(q => q && typeof q.id === 'string' && typeof q.pregunta === 'string' &&
    Array.isArray(q.opciones) && q.opciones.length === 4 && new Set(q.opciones).size === 4 &&
    Number.isInteger(q.correcta) && q.correcta >= 0 && q.correcta < 4) &&
    new Set(items.map(q=>q.id)).size === 60;
}

function renderLpSecond(model) {
  const blocks = model.supuestos.map(part => [...part.preguntas, ...part.preguntasReserva]
    .map(q => normaliseQuestion({...q,enunciado:part.enunciado})));
  const selections = [];
  const title = escapeHtml(model.titulo);
  const focusHeading = () => {
    document.querySelector('#lp-stage-title')?.focus({preventScroll:true});
    scrollTo({top:0,behavior:'instant'});
  };
  const showFinal = () => {
    // Conserva el orden que usa el historial ordinario: 50 titulares, luego 10 reservas.
    const items = [...blocks[0].slice(0,25),...blocks[1].slice(0,25),...blocks[0].slice(25),...blocks[1].slice(25)];
    const picked = [...selections[0].slice(0,25),...selections[1].slice(0,25),...selections[0].slice(25),...selections[1].slice(25)];
    app.innerHTML = '<div class="toolbar sticky-toolbar practice-toolbar"><button id="practice-back" class="btn secondary" type="button">← Entrenamiento</button><button id="finish" class="btn" type="button">Corregir</button></div><div id="exercise-form" class="exercise-list">' +
      items.map((item,i) => {
        const heading = ({0:'Supuesto A · titulares',25:'Supuesto B · titulares',50:'Supuesto A · reservas',55:'Supuesto B · reservas'})[i];
        const localIndex = i < 50 ? i % 25 + 1 : 'R' + ((i - 50) % 5 + 1);
        return (heading ? '<section class="panel"><h3>'+heading+'</h3></section>' : '') + renderQuestion(item,i,i>=50,50,localIndex);
      }).join('') + '</div>';
    document.querySelector('#practice-back').addEventListener('click',renderHub);
    picked.forEach((value,i) => {
      if (value !== null) document.querySelector('input[name="q-'+i+'"][value="'+value+'"]').checked = true;
    });
    finishExercise(items,null,{exerciseId:model.id,title:model.titulo,type:'lp-second',primaryCount:50});
  };
  const start = index => {
    const letter = index===0 ? 'A' : 'B';
    const items = blocks[index];
    const picked = Array(30).fill(null);
    const deadline = Date.now() + 40 * 60_000;
    let timerId, done = false;
    app.innerHTML = '<div class="toolbar sticky-toolbar practice-toolbar"><button id="practice-back" class="btn secondary" type="button">Salir del simulacro</button><strong id="timer" class="timer" role="timer" aria-label="Tiempo restante del supuesto '+letter+'" aria-live="off"></strong><button id="finish" class="btn" type="button">Entregar supuesto '+letter+'</button></div><section class="panel"><h2 id="lp-stage-title" tabindex="-1">'+title+' · supuesto '+letter+'</h2><p>40 minutos. Una vez entregado este bloque no podrás cambiar sus respuestas. Si se agota el tiempo, se entrega automáticamente.</p></section><form id="exercise-form" class="exercise-list">' +
      items.map((item,i) => (i===25 ? '<section class="panel"><h3>Reservas del supuesto '+letter+'</h3><p>Son de este bloque y no puntúan por defecto.</p></section>' : '') + renderQuestion(item,i,i>=25,25)).join('') + '</form>';
    const timer = document.querySelector('#timer');
    const submit = () => {
      if (done) return;
      done = true; clearInterval(timerId); selections[index] = picked;
      if (index===1) { showFinal(); return; }
      app.innerHTML = '<section class="panel"><h2 id="lp-stage-title" tabindex="-1">Supuesto A entregado</h2><p>Las respuestas del primero están cerradas. El segundo reloj empieza al pulsar el botón.</p><button class="btn" type="button" id="lp-start-b">Empezar supuesto B · 40 min</button> <button class="btn secondary" type="button" id="practice-back">Salir del simulacro</button></section>';
      document.querySelector('#lp-start-b').addEventListener('click',()=>start(1),{once:true});
      document.querySelector('#practice-back').addEventListener('click',renderHub);
      focusHeading();
    };
    document.querySelector('#practice-back').addEventListener('click',()=>{done=true;clearInterval(timerId);renderHub();});
    document.querySelector('#finish').addEventListener('click',submit);
    const form=document.querySelector('#exercise-form');
    form.addEventListener('submit',event=>event.preventDefault());
    form.addEventListener('change',event=>{
      if (Date.now() >= deadline) {submit();return;}
      const field = event.target;
      const match = field.name?.match(/^q-(\d+)$/);
      if (match && field.type==='radio') picked[Number(match[1])] = Number(field.value);
    });
    const tick = () => {
      const remaining = Math.max(0,Math.ceil((deadline-Date.now())/1000));
      timer.textContent = '⏱ '+String(Math.floor(remaining/60)).padStart(2,'0')+':'+String(remaining%60).padStart(2,'0');
      if (remaining<=300) timer.classList.add('timer-warning');
      if (remaining===0) submit();
    };
    timerId = setInterval(tick,250);
    tick();
    focusHeading();
  };
  start(0);
}

function renderExercise(items, title, exerciseId, type, durationMinutes = null, primaryCount = items.length) {
  const learn = !durationMinutes && ['tema','inteligente','repaso','lp-second-review','supuesto','practico-test'].includes(type);
  const oliaModel = String(exerciseId).startsWith('OLIAS-SIM-');
  const deadline = durationMinutes ? Date.now() + durationMinutes * 60000 : null;
  let timerId = null;
  app.innerHTML = `<div class="toolbar sticky-toolbar practice-toolbar"><button id="practice-back" class="btn secondary" type="button">← Entrenamiento</button>${durationMinutes ? '<strong id="timer" class="timer" role="timer" aria-label="Tiempo restante" aria-live="off"></strong>' : ''}<button id="finish" class="btn" type="button">Corregir</button></div><section class="panel"><h2>${escapeHtml(title)}</h2><p class="notice">${learn ? 'Comprobar una respuesta muestra la explicación y fija tu elección. ' : ''}Responde las que consideres oportunas y pulsa <strong>Corregir</strong>. Si hay penalización por errores, dejar una pregunta en blanco no penaliza.</p></section><form id="exercise-form" class="exercise-list">${items.map((item, index) => `${oliaModel && index === 50 ? '<section class="panel"><h3>Segunda prueba · Psicotécnicos (20 preguntas)</h3><p>Corregidos con mínimo independiente 25/50.</p></section>' : ''}${index === primaryCount ? '<section class="panel"><h3>Preguntas de reserva (R1–R5)</h3><p>Respóndelas dentro de los mismos 60 minutos. No computan en la nota salvo que el tribunal anule preguntas titulares; el simulador muestra su corrección por separado.</p></section>' : ''}${renderQuestion(item, index, index >= primaryCount, primaryCount)}`).join('')}</form>`;
  document.querySelector('#practice-back').addEventListener('click', () => { if (timerId) clearInterval(timerId); renderHub(); });
  if (learn) enableFeedback(document.querySelector('#exercise-form'), items);
  document.querySelector('#finish').addEventListener('click', () => finishExercise(items, timerId, { exerciseId, title, type, primaryCount }));
  if (durationMinutes) {
    const timer = document.querySelector('#timer');
    const updateTimer = () => {
      // El reloj real evita que los intervalos retrasados (móvil en segundo plano) regalen tiempo.
      const remaining = Math.max(0, Math.ceil((deadline - Date.now()) / 1000));
      const minutes = Math.floor(remaining / 60);
      const seconds = remaining % 60;
      timer.textContent = `⏱ ${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;
      if (remaining <= 300) timer.classList.add('timer-warning');
      if (remaining <= 0) { clearInterval(timerId); finishExercise(items, null, { exerciseId, title, type, primaryCount }); return; }
    };
    updateTimer();
    timerId = setInterval(updateTimer, 1000);
  }
  scrollTo({ top: 0, behavior: 'smooth' });
}

function renderQuestion(item, index, isReserve = false, primaryCount = 0, labelOverride = null) {
  const questionLabel = labelOverride ?? (isReserve ? 'R' + (index - primaryCount + 1) : String(index + 1));
  const prompt = item.enunciado ? `${item.enunciado} ${item.pregunta}` : item.pregunta;
  return `<fieldset class="panel question-card" data-question="${index}" aria-describedby="question-prompt-${index}"><legend><span>${questionLabel}</span> ${escapeHtml(item.titulo || item.id)}</legend><p class="question-text" id="question-prompt-${index}">${escapeHtml(prompt)}</p><div class="option-list">${item.opciones.map((option, optionIndex) => `<label class="option-row"><input type="radio" name="q-${index}" value="${optionIndex}"><span><strong>${String.fromCharCode(65 + optionIndex)}.</strong> ${escapeHtml(option)}</span></label>`).join('')}</div><div class="solution" hidden></div></fieldset>`;
}

function finishExercise(items, timerId, metadata) {
  if (document.querySelector('#finish')?.disabled) return;
  endFeedback(document.querySelector('#exercise-form'));
  if (timerId) clearInterval(timerId);
  const primaryCount = metadata.primaryCount ?? items.length;
  let correct = 0;
  let answered = 0;
  let reserveCorrect = 0;
  let reserveAnswered = 0;
  const results = [];
  items.forEach((item, index) => {
    const card = document.querySelector(`[data-question="${index}"]`);
    const selected = card.querySelector('input:checked');
    const selectedIndex = selected ? Number(selected.value) : null;
    const isCorrect = selectedIndex === item.correcta;
    const isReserve = index >= primaryCount;
    if (isReserve) {
      if (selected) reserveAnswered += 1;
      if (isCorrect) reserveCorrect += 1;
    } else {
      if (selected) answered += 1;
      if (isCorrect) correct += 1;
    }
    results.push({ question: item, correct: isCorrect, answered: Boolean(selected), reserve: isReserve });
    card.classList.add(isCorrect ? 'question-correct' : selected ? 'question-wrong' : 'question-unanswered');
    card.querySelectorAll('input').forEach(input => { input.disabled = true; });
    card.querySelectorAll('.option-row').forEach((row, optionIndex) => {
      if (optionIndex === item.correcta) row.classList.add('correct-option');
      if (selectedIndex === optionIndex && optionIndex !== item.correcta) row.classList.add('wrong-option');
    });
    const solution = card.querySelector('.solution');
    solution.hidden = false;
    const source = item.fuenteNormativa;
    const safeOfficialLink = source && typeof source.url === 'string' && /^https:\/\/(?:www\.boe\.es\/buscar\/act\.php\?id=BOE-A-\d{4}-\d+|support\.microsoft\.com\/[\w\-/]+)(?:\?.*)?$/.test(source.url);
    const primarySource = safeOfficialLink ? `<p class="reference"><strong>Fuente primaria:</strong> <a href="${escapeHtml(source.url)}" target="_blank" rel="noopener noreferrer">${escapeHtml(source.name||'Normativa oficial')} · ${escapeHtml(source.article||'')}</a> <small>(consulta normativa; no certificación integral)</small></p>` : '';
    solution.innerHTML = `<p><strong>Respuesta correcta:</strong> ${String.fromCharCode(65 + item.correcta)}. ${escapeHtml(item.opciones[item.correcta])}</p><p><strong>Justificación:</strong> ${escapeHtml(item.justificacion)}</p>${item.trampa ? `<blockquote>⚠️ <strong>¡Foco Examen!:</strong> ${escapeHtml(item.trampa)}</blockquote>` : ''}${item.referencia ? `<p class="reference"><strong>Referencia:</strong> ${escapeHtml(item.referencia)}</p>` : ''}${primarySource}`;
  });
  const percentage = Math.round((correct / primaryCount) * 100);
  const examFormat = metadata.type === 'simulacro'
    ? simulacros?.simulacros?.find(sim => sim.id === metadata.exerciseId)?.tipoPuntuacion
    : null;
  const officialExam = examFormat === 'EXAMEN_LA_PUEBLA_2026';
  const diputacionC1Exam = examFormat === 'EXAMEN_DIPUTACION_C1_2026' && primaryCount===50 && (items.length===50 || items.length===55);
  const c2Bases = simulacros?.basesCotejadas;
  const diputacionC2Exam = activeCall.id === 'diputacion-toledo-auxiliar-c2-2026' && metadata.type === 'simulacro' && primaryCount === 50 && items.length === 55 && c2Bases?.csv === '2026.00004759' && c2Bases?.base === '7.3' && c2Bases?.primerEjercicio?.acierto === 0.2 && c2Bases?.primerEjercicio?.error === -0.05 && c2Bases?.primerEjercicio?.blanco === 0;
  const uc3mExam = examFormat === 'EXAMEN_UC3M_2026';
  const uc3mQuick = metadata.type === 'repaso-final-uc3m';
  const oliaExam = examFormat === 'EXAMEN_OLIAS_2026' && primaryCount === 70 && items.length === 70;
  const oliaPart = (from, to, weight) => {
    const subset = results.slice(from, to);
    const hits = subset.filter(r => r.answered && r.correct).length;
    const misses = subset.filter(r => r.answered && !r.correct).length;
    return { hits, misses, blank: subset.length - hits - misses, score: Number(((hits - misses / 3) * weight).toFixed(2)) };
  };
  const theory = oliaExam ? oliaPart(0, 50, 1) : null;
  const psych = oliaExam ? oliaPart(50, 70, 2.5) : null;
  const oliaPass = oliaExam && theory.score >= 25 && psych.score >= 25;
  const errors = answered - correct;
  // La Puebla y Diputación C1: +0,20/acierto, -0,05/error, 0/en blanco; reservas fuera de la nota ordinaria.
  const scoreLpSecond = substitutions => {
    const marks = results.map(r=>!r.answered?'blank':r.correct?'correct':'wrong');
    return scoreLaPueblaRectified([...marks.slice(0,25),...marks.slice(50,55)],[...marks.slice(25,50),...marks.slice(55,60)],substitutions);
  };
  const lpSecondScore = metadata.type === 'lp-second' && activeCall.id === 'la-puebla-auxiliar-administrativo-2026' && primaryCount===50 && items.length===60 ? scoreLpSecond() : null;
  const examGrade = lpSecondScore ? lpSecondScore.mean : (officialExam || diputacionC1Exam) ? Number(Math.max(0, correct * 0.2 - errors * 0.05).toFixed(2)) : diputacionC2Exam ? Number((correct * 0.2 - errors * 0.05).toFixed(2)) : null;
  // UC3M: nota DIRECTA A-E/3; no declarar APTO ni inferir transformación, su corte lo fija el tribunal.
  const directScore = (uc3mExam || uc3mQuick) ? Number((correct - errors / 3).toFixed(2)) : null;
  const smartResult=metadata.type==='inteligente'
    ? smartScore(activeCall.id,{correct,wrong:errors,total:primaryCount}) : null;
  const completedAt = new Date().toISOString();
  saveAttempt({ id: metadata.exerciseId, type: metadata.type, title: metadata.title, correct, answered, total: primaryCount, percentage, notaExamen: examGrade, notaDirecta: directScore, notaOliasTeoria: theory?.score, notaOliasPsico: psych?.score, notaPractica: smartResult?.value, notaPracticaMax: smartResult?.maximum, notaLpA: lpSecondScore?.first.score, notaLpB: lpSecondScore?.second.score, completedAt }, results);
  const result = document.createElement('section');
  result.className = 'panel result-panel';
  result.setAttribute?.('tabindex', '-1');
  result.setAttribute?.('role', 'status');
  result.innerHTML = `<h2>${lpSecondScore ? `La Puebla · segundo ejercicio: ${lpSecondScore.mean.toFixed(2)}/10 · ${lpSecondScore.passes?'Mínimo de entrenamiento alcanzado':'Mínimo no alcanzado'}` : officialExam ? `La Puebla · primer ejercicio (simulacro): ${examGrade.toFixed(2).replace('.', ',')}/10 · ${examGrade >= 5 ? 'MÍNIMO DEL TEST SUPERADO' : 'MÍNIMO DEL TEST NO SUPERADO'}` : diputacionC1Exam ? `Diputación C1 · entrenamiento 50 preguntas: ${examGrade.toFixed(2).replace('.', ',')}/10 · ${examGrade >= 5 ? 'REFERENCIA DE 5/10 ALCANZADA' : 'REFERENCIA DE 5/10 NO ALCANZADA'} (sin validez oficial)` : diputacionC2Exam ? `Diputación C2 · entrenamiento: ${examGrade.toFixed(2).replace('.', ',')}/10 · ${examGrade >= 5 ? 'MÍNIMO DE REFERENCIA ALCANZADO' : 'MÍNIMO DE REFERENCIA NO ALCANZADO'}` : uc3mExam ? `Puntuación directa UC3M: ${directScore.toFixed(2).replace('.', ',')}/70 · corte pendiente del tribunal` : uc3mQuick ? `Repaso exprés UC3M: ${directScore.toFixed(2).replace('.', ',')}/${primaryCount} puntos directos · entrenamiento` : oliaExam ? `Olías C2: teoría ${theory.score.toFixed(2).replace('.', ',')}/50 · psicotécnico ${psych.score.toFixed(2).replace('.', ',')}/50 · ${oliaPass ? 'SUPERADOS ambos mínimos de entrenamiento' : 'NO superados ambos mínimos de entrenamiento'}` : smartResult ? `${escapeHtml(smartResult.label)}: ${smartResult.value.toFixed(2).replace('.', ',')}/${smartResult.maximum} · ${percentage}% aciertos` : `Resultado: ${correct}/${primaryCount} · ${percentage}%`}</h2><p>Aciertos: ${correct}. Errores: ${errors}. En blanco: ${primaryCount - answered}.${lpSecondScore ? ` Supuesto A: ${lpSecondScore.first.score.toFixed(2)}/10; supuesto B: ${lpSecondScore.second.score.toFixed(2)}/10. Media de ambos, sin mínimo individual. Reservas excluidas. El mínimo de la escala es 0 por supuesto; la nota es orientativa.` : officialExam ? ' Criterio: +0,20 por acierto, -0,05 por error, 0 en blanco. Las 5 reservas están excluidas de esta nota. Esta calificación no supone superar la oposición completa ni obtener plaza; la bolsa exige aprobar al menos el primer ejercicio.' : diputacionC1Exam ? ' Entrenamiento C1: +0,20 acierto, −0,05 error, blanco 0. Se califican exclusivamente las 50 titulares; las reservas se corrigen por separado. Material del banco existente, sin T22 OAPGT. Alcanzar 5/10 aquí NO acredita el aprobado oficial ni la cobertura íntegra del temario.' : diputacionC2Exam ? ' Criterio BOP base 7.3: +0,20 acierto, −0,05 error, blanco 0. Reservas fuera de la nota. No acredita aprobado oficial ni plaza.' : uc3mExam ? ' UC3M: puntuación directa = aciertos − errores/3. La calificación transformada y la superación dependen del corte que determine el tribunal; este simulacro NO declara APTO. Las reservas no puntúan salvo anulaciones oficiales.' : uc3mQuick ? ' Repaso exprés: aciertos − errores/3. Resultado solo orientativo, sin corte de aprobado ni certificación jurídica integral.' : oliaExam ? ` Olías: teoría ${theory.hits} aciertos, ${theory.misses} errores y ${theory.blank} en blanco; psicotécnico ${psych.hits} aciertos, ${psych.misses} errores y ${psych.blank} en blanco. Aciertos menos un tercio por error, cada parte sobre 50 puntos; entrenamiento no determina el aprobado oficial.` : smartResult ? ' '+escapeHtml(smartResult.explanation) : ''}${items.length > primaryCount ? ` Reservas respondidas: ${reserveAnswered}/${items.length - primaryCount}; reservas acertadas: ${reserveCorrect}/${items.length - primaryCount}.` : ''} Resultado guardado en este dispositivo.</p><div class="score-bar" role="meter" aria-label="Porcentaje de aciertos" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${percentage}"><span aria-hidden="true" style="width:${percentage}%"></span></div>`;
  if (lpSecondScore) {
    const scenario = document.createElement('fieldset');
    scenario.innerHTML = '<legend>Simulación de anulaciones (hipotética, no oficial)</legend><label>Pares titular:reserva del supuesto A <input id="lp-reserve-scenario-a" type="text" placeholder="12:1, 20:2"></label> <label>Pares titular:reserva del supuesto B <input id="lp-reserve-scenario-b" type="text" placeholder="6:1"></label> <button type="button" id="lp-reserve-calculate">Calcular sustitución</button><p id="lp-reserve-result" role="status"></p><p class="small">La nota ordinaria guardada no cambia. El Tribunal determinará las sustituciones reales.</p>';
    result.append(scenario);
    scenario.querySelector('#lp-reserve-calculate').addEventListener('click', () => {
      const readPairs = part => scenario.querySelector('#lp-reserve-scenario-'+part).value.trim();
      const output = scenario.querySelector('#lp-reserve-result');
      try {
        const parse = raw => raw ? raw.split(',').map(v=>{
          const match=v.trim().match(/^(\d+)\s*:\s*(\d+)$/);
          if(!match)throw new RangeError('Formato inválido');
          return {question:Number(match[1]),reserve:Number(match[2])};
        }) : [];
        const score=scoreLpSecond({A:parse(readPairs('a')),B:parse(readPairs('b'))});
        const fmt=n=>n.toFixed(2).replace('.',',');
        output.textContent='Nota hipotética: A '+fmt(score.first.score)+'/10 · B '+fmt(score.second.score)+'/10 · media '+fmt(score.mean)+'/10. '+score.substitutions+' sustituciones; 25 titulares efectivos por supuesto.';
      } catch (_) {
        output.textContent='En cada supuesto introduce hasta cinco pares (titular 1–25:reserva 1–5), sin repetir titulares ni reservas.';
      }
    });
  }
  if (diputacionC1Exam && items.length === 55) {
    const scenario = document.createElement('fieldset');
    scenario.innerHTML = '<legend>Simulación hipotética de anulaciones (no oficial)</legend><label>Preguntas titulares anuladas (números separados por comas, máximo 5) <input id="dip-reserve-scenario" type="text" placeholder="1, 12"></label> <button type="button" id="dip-reserve-calculate">Calcular sustitución</button><p id="dip-reserve-result" role="status"></p>';
    result.append(scenario);
    scenario.querySelector('#dip-reserve-calculate').addEventListener('click', () => {
      const raw = scenario.querySelector('#dip-reserve-scenario').value.trim();
      const tokens = raw ? raw.split(',').map(v => v.trim()) : [];
      const numbers = tokens.map(Number);
      const output = scenario.querySelector('#dip-reserve-result');
      if (tokens.some(v => !/^\d+$/.test(v)) || numbers.some(n => n < 1 || n > 50) || new Set(numbers).size !== numbers.length || numbers.length > 5) {
        output.textContent = 'Introduce hasta cinco números distintos entre 1 y 50.';
        return;
      }
      const effective = results.slice(0, 50).filter((_, i) => !numbers.includes(i + 1)).concat(results.slice(50, 50 + numbers.length));
      const hits = effective.filter(r => r.correct).length;
      const misses = effective.filter(r => r.answered && !r.correct).length;
      const grade = Math.max(0, hits * 0.2 - misses * 0.05);
      output.textContent = 'Nota hipotética: ' + grade.toFixed(2).replace('.', ',') + '/10 · ' + hits + ' aciertos, ' + misses + ' errores, ' + (50 - hits - misses) + ' blancos. 50 preguntas computadas; historial ordinario sin cambios.';
    });
  }
  document.querySelector('#exercise-form').prepend(result);
  // Tras corregir, llevar el foco al resultado para usuarios de teclado y lectores de pantalla.
  if (typeof result.focus === 'function') result.focus({ preventScroll: true });
  document.querySelector('#finish').disabled = true;
  document.querySelector('#finish').textContent = 'Corregido';
  scrollTo({ top: 0, behavior: 'smooth' });
}

async function loadCall(id, requestedTheme = null, requestedRepaso = null, requestedRepasoTema = null, requestedSmart = null, requestedSmartTheme = null) {
  const requestId = ++latestCallLoad;
  const call = CALLS.find(candidate => candidate.id === id) || CALLS[0];
  activeCall = call;
  localStorage.setItem(SELECTED_CALL_KEY, call.id);
  // Conservar el tema solicitado al entrar desde un enlace directo; al cambiar
  // de convocatoria mediante el selector, no arrastrar el tema anterior.
  const parsedTheme = requestedTheme === null || requestedTheme === '' ? null : Number(requestedTheme);
  const selectedTheme = Number.isInteger(parsedTheme) && parsedTheme >= 1 && parsedTheme <= call.themeCount ? parsedTheme : null;
  const themeQuery = selectedTheme === null ? '' : `&tema=${selectedTheme}`;
  // Conservar la URL de un repaso profundo al refrescar o compartir el enlace.
  const repasoQuery = selectedTheme === null && call.id === 'uc3m-auxiliar-administrativa-c2-2026' && requestedRepaso
    ? `&repaso=${encodeURIComponent(requestedRepaso)}${requestedRepasoTema ? `&temaRepaso=${encodeURIComponent(requestedRepasoTema)}` : ''}`
    : '';
  const smartMode=['adaptive','spaced','errors'].includes(requestedSmart) ||
    (requestedSmart==='traps' && call.id==='diputacion-toledo-administrativo-c1-2026')
    ? requestedSmart : null;
  const smartTheme=Number(requestedSmartTheme);
  const smartQuery=smartMode?'&smart='+smartMode+(Number.isInteger(smartTheme)&&smartTheme>0&&smartTheme<=call.themeCount?'&smartTheme='+smartTheme:''):'';
  history.replaceState(null, '', `practice.html?convocatoria=${encodeURIComponent(call.id)}${themeQuery}${repasoQuery}${smartQuery}`);
  document.title = `OpoWeb v2 · Práctica · ${call.shortLabel}`;
  app.innerHTML = '<section class="panel intro"><h2>Cargando entrenamiento…</h2></section>';
  const [programmeResponse, supuestosResponse, simulacrosResponse, banks] = await Promise.all([
    fetchPracticeResource(call.programmeUrl),
    call.supuestosUrl ? fetchPracticeResource(call.supuestosUrl) : Promise.resolve(null),
    call.simulacrosUrl ? fetchPracticeResource(call.simulacrosUrl) : Promise.resolve(null),
    loadQuestionBanks(call)
  ]);
  // Los resultados de una convocatoria anterior nunca deben sustituir a la
  // selección más reciente si las solicitudes terminan fuera de orden.
  if (requestId !== latestCallLoad) return;
  if (!programmeResponse.ok || (supuestosResponse && !supuestosResponse.ok) || (simulacrosResponse && !simulacrosResponse.ok)) throw new Error('No se pudieron cargar todos los recursos de práctica');
  const [loadedProgramme, loadedSupuestos, loadedSimulacros] = await Promise.all([
    programmeResponse.json(),
    supuestosResponse ? supuestosResponse.json() : Promise.resolve({ supuestos: [] }),
    simulacrosResponse ? simulacrosResponse.json() : Promise.resolve({ simulacros: [] })
  ]);
  if (requestId !== latestCallLoad) return;
  const loadedRepasos = await loadExtraRepasos(call);
  if (requestId !== latestCallLoad) return;
  programme = loadedProgramme;
  supuestos = loadedSupuestos;
  simulacros = loadedSimulacros;
  questionMap = banks;
  extraRepasos = loadedRepasos.packs;
  extraRepasoErrors = loadedRepasos.errors;
  if (selectedTheme !== null) startThemeTest(selectedTheme);
  else if (requestedRepaso !== null) {
    const requestedPack = extraRepasos.find(pack => pack.id === requestedRepaso);
    if (requestedPack) {
      const filterTema = requestedRepasoTema === null || requestedRepasoTema === '' ? null : Number(requestedRepasoTema);
      const validFilter = Number.isInteger(filterTema) && filterTema >= 1 && filterTema <= call.themeCount;
      const selectedQuestions = validFilter
        ? requestedPack.preguntas.filter(question => question.tema === filterTema)
        : requestedPack.preguntas;
      if (selectedQuestions.length) {
        renderExercise(
          selectedQuestions,
          validFilter ? requestedPack.titulo + ' · Tema ' + filterTema : requestedPack.titulo,
          validFilter ? requestedPack.id + '-T' + String(filterTema).padStart(2, '0') : requestedPack.id,
          'repaso'
        );
      } else {
        renderHub();
        const warning = document.createElement('p');
        warning.className = 'notice';
        warning.textContent = 'Este paquete no contiene preguntas del tema solicitado; puedes usar el repaso completo desde el centro de entrenamiento.';
        app.querySelector('.panel.intro')?.after(warning);
      }
    } else renderHub();
  } else {
    renderHub(smartQuery);
    if(smartMode){
      const mode=document.querySelector('#smart-mode'), theme=document.querySelector('#smart-theme');
      if(mode&&theme){mode.value=smartMode;if([...theme.options].some(o=>o.value===String(smartTheme)))theme.value=String(smartTheme);mode.dispatchEvent(new Event('change'));document.querySelector('#smart-training')?.scrollIntoView();}
    }
  }
}

async function boot() {
  initTheme();
  try {
    const params = new URLSearchParams(location.search);
    await loadCall(params.get('convocatoria') || localStorage.getItem(SELECTED_CALL_KEY) || CALLS[0].id, params.get('tema'), params.get('repaso'), params.get('temaRepaso'), params.get('smart'), params.get('smartTheme'));
  } catch (error) {
    app.innerHTML = `<section class="panel"><h2>Error de carga</h2><p>${escapeHtml(error.message)}</p></section>`;
  }
}

boot();

if (typeof window !== 'undefined' && window.addEventListener) window.addEventListener('opoweb-pulled', () => {
  if (activeCall && programme && document.querySelector('#practice-call-selector') && !document.querySelector('#finish')) renderHub();
});
