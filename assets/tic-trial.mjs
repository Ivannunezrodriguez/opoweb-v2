export const key='opoweb-toledo-tic-c1-practice-progress-v1';
function shuffle(values){
  const a=[...values];
  for(let i=a.length-1;i>0;i--){
    const j=Math.floor(Math.random()*(i+1));
    [a[i],a[j]]=[a[j],a[i]];
  }
  return a;
}
export function generate(banks){
  const full=banks.length===40;
  if(!full&&banks.length!==20)throw Error('Faltan temas');
  const main=[],extra=[],ids=new Set();
  banks.forEach(({tema,preguntas},i)=>{
    if(tema!==(full?1:21)+i||preguntas.length<3)throw Error('Banco incompleto');
    const chosen=shuffle(preguntas).slice(0,3).map(q=>{
      if(!q.id||ids.has(q.id)||!q.enunciado||!q.justificacion||q.opciones.length!==4||
        !Number.isInteger(q.correcta)||!q.opciones[q.correcta]||q.explicacionesOpciones?.length!==4)throw Error('Pregunta incompleta');
      ids.add(q.id);
      const order=shuffle([0,1,2,3]);
      return {...q,tema,correcta:order.indexOf(q.correcta),opciones:order.map(j=>q.opciones[j]),
        explicacionesOpciones:order.map(j=>q.explicacionesOpciones[j])};
    });
    main.push(chosen[0]);
    if(!full)main.push(chosen[1]);
    extra.push(chosen[2]);
  });
  return [...shuffle(main),...shuffle(extra).slice(0,5)];
}
export function score(items,answers){
  const result=items.map((q,i)=>answers[i]==null?'blank':answers[i]===q.correcta?'hit':'miss');
  const count=(arr,v)=>arr.filter(x=>x===v).length;
  const main=result.slice(0,40),reserve=result.slice(40);
  const correct=count(main,'hit'),wrong=count(main,'miss'),blank=count(main,'blank');
  return {correct,wrong,blank,result,grade:Math.max(0,3*correct-wrong)/12,
    reserveCorrect:count(reserve,'hit'),reserveWrong:count(reserve,'miss')};
}
if(typeof document!=='undefined')init();
function init(){
  const root=document.querySelector('#tic-trial');
  const get=id=>root.querySelector('[data-'+id+']');
  const dialog=get('dialog'),start=get('start'),form=get('form'),summary=get('summary');
  const scope=get('scope');
  const pending=get('pending'),header=dialog.querySelector('header');
  function sizeHeader(){
    dialog.style.setProperty('--tic-head',(header.offsetHeight+12)+'px');
  }
  if(typeof ResizeObserver!=='undefined')new ResizeObserver(sizeHeader).observe(header);
  pending.onclick=()=>{
    if(!state||finished)return;
    const i=state.answers.findIndex(v=>v==null);
    if(i<0)return;
    const card=form.querySelectorAll('fieldset')[i];
    card.querySelector('input').focus({preventScroll:true});
    card.scrollIntoView({block:'start'});
  };
  const draft=key+'-draft', duration=3600000;
  const tabId=crypto.randomUUID();
  let state=null,interval,finished=false,volatileDraft=false,lostDraft=false;
  const format=n=>n.toFixed(2).replace('.',',');
  function add(parent,tag,text){
    const node=document.createElement(tag);
    node.textContent=text;
    parent.append(node);
    return node;
  }
  function stored(k){
    return JSON.parse(localStorage.getItem(k)||'null');
  }
  function history(){
    try{
      const latest=stored(key)?.attempts?.[0];
      get('last').textContent=Number.isFinite(latest?.notaExamen)?'Última nota · '+(latest.title||'TIC Toledo')+' · '+format(latest.notaExamen)+'/10 · '+new Date(latest.completedAt).toLocaleDateString('es-ES'):'';
    }catch{get('last').textContent='No se pudo leer el historial local.';}
  }
  function resume(){
    try{return stored(draft);}catch{return null;}
  }
  function distribution(){
    get('distribution').textContent=(scope.value==='full'
      ?'Una pregunta titular por cada uno de los 40 temas.'
      :'Dos preguntas titulares por cada tema del 21 al 40.')+
      ' Reparto didáctico. Las bases no fijan cuotas por tema.';
  }
  scope.onchange=distribution;
  function label(){
    const d=resume();
    // Los borradores anteriores al selector pertenecen al simulacro parcial.
    if(d)scope.value=d.scope||'partial';
    scope.disabled=!!d;
    distribution();
    start.textContent=d?(d.end<=Date.now()?'Corregir intento vencido':'Continuar simulacro'):'Empezar simulacro';
  }
  function persist(){
    try{localStorage.setItem(draft,JSON.stringify(state));return true;}
    catch{get('warning').textContent='Sin espacio local. Mantén esta página abierta hasta corregir.';return false;}
  }
  // Una pestaña que retoma el borrador lo reclama; una anterior no puede
  // sobrescribir respuestas ni resucitar un intento ya corregido.
  function ownsDraft(){
    if(!state)return false;
    try{
      const current=stored(draft);
      return current?current.id===state.id&&current.owner===tabId:volatileDraft;
    }catch{return volatileDraft;}
  }
  function ensureOwner(){
    if(ownsDraft())return true;
    lostDraft=true;
    clearInterval(interval);
    if(dialog.open)dialog.close();
    return false;
  }
  function finish(){
    if(finished||!state||!ensureOwner())return;
    finished=true;
    clearInterval(interval);
    const {items,answers}=state;
    const r=score(items,answers);
    get('finish').hidden=true;
    pending.hidden=true;
    get('time').textContent='Corregido';
    summary.hidden=false;
    summary.replaceChildren();
    add(summary,'h2',format(r.grade)+' / 10 · '+(r.grade>=5?'Alcanzas el mínimo ordinario':'Por debajo del mínimo ordinario'));
    add(summary,'p',r.correct+' aciertos · '+r.wrong+' errores · '+r.blank+' en blanco. Netas: '+format(r.correct-r.wrong/3)+'.');
    add(summary,'p','Reservas sin efecto en la nota · '+r.reserveCorrect+' aciertos · '+r.reserveWrong+' errores · '+(5-r.reserveCorrect-r.reserveWrong)+' en blanco.');
    const missed=new Map();
    [...form.querySelectorAll('fieldset')].forEach((card,i)=>{
      const q=items[i],status=r.result[i];
      card.disabled=true;
      card.querySelector('button').hidden=true;
      if(i<40&&status!=='hit')missed.set(q.tema,(missed.get(q.tema)||0)+1);
      card.dataset.result=status;
      const title=status==='hit'?'Acierto':status==='miss'?'Error':'En blanco';
      add(card,'strong',title+' · Tema '+q.tema+' · Correcta '+String.fromCharCode(65+q.correcta)+'. '+q.opciones[q.correcta]);
      add(card,'p',q.justificacion);
      if(q.trampa)add(card,'p','Foco examen · '+q.trampa);
      const details=add(card,'details','');
      add(details,'summary','Revisar las demás opciones · '+(i<40?'Pregunta '+(i+1):'Reserva '+(i-39)));
      q.explicacionesOpciones.forEach((v,j)=>{if(j!==q.correcta)add(details,'p',String.fromCharCode(65+j)+' · '+v);});
      if(q.referencia)add(card,'small',q.referencia);
    });
    if(missed.size){
      const links=add(summary,'p','Repasa errores y blancos de las titulares · ');
      for(const [theme,n] of [...missed].sort((a,b)=>b[1]-a[1])){
        const link=add(links,'a','Tema '+theme+' ('+n+')');
        link.href='index.html?convocatoria=toledo-especialista-tic-c1-2026#toledo-especialista-tic-c1-2026/tema-'+theme;
        link.target='_blank';link.rel='noopener';
        links.append(' ');
      }
    }
    const filter=add(summary,'button','Ver solo errores y blancos');
    filter.className='btn secondary';
    filter.hidden=!r.result.some(x=>x!=='hit');
    let hide=false;
    filter.onclick=()=>{
      hide=!hide;
      form.querySelectorAll('[data-result=hit]').forEach(x=>x.hidden=hide);
      filter.textContent=hide?'Ver todas las preguntas':'Ver solo errores y blancos';
    };
    try{
      const data=stored(key)||{attempts:[],themeStats:{},errors:{},openedThemes:[],schedule:{}};
      if(!data.attempts.some(a=>a.id===state.id)){
        const completedAt=new Date(Math.min(Date.now(),state.end)).toISOString();
        data.attempts.unshift({id:state.id,title:state.scope==='full'?'TIC Toledo · T1–40':'TIC Toledo · T21–40',total:40,correct:r.correct,answered:40-r.blank,
          percentage:r.correct*2.5,notaExamen:r.grade,completedAt});
        data.attempts=data.attempts.slice(0,100);
        localStorage.setItem(key,JSON.stringify(data));
        window.dispatchEvent(new Event('opoweb-progress'));
      }
      if(resume()?.id===state.id)localStorage.removeItem(draft);
      history();
    }catch{add(summary,'p','No se ha podido guardar la nota. Conserva el resultado antes de salir.');}
    dialog.scrollTop=0;summary.focus({preventScroll:true});
  }
  function tick(){
    if(finished||!state)return;
    const left=Math.ceil((state.end-Date.now())/1000);
    if(left<=0){finish();return;}
    get('time').textContent=Math.floor(left/60)+':'+String(left%60).padStart(2,'0');
    pending.disabled=!state.answers.some(v=>v==null);
    const count=get('count');
    const progress='Contestadas: '+state.answers.slice(0,40).filter(v=>v!=null).length+'/40 · Reservas: '+state.answers.slice(40).filter(v=>v!=null).length+'/5';
    if(count.textContent!==progress)count.textContent=progress;
  }
  function render(){
    finished=false;
    summary.hidden=true;summary.replaceChildren();
    get('finish').hidden=false;
    pending.hidden=false;
    form.replaceChildren();
    state.items.forEach((q,i)=>{
      const card=add(form,'fieldset','');
      add(card,'legend',(i<40?(i+1):'Reserva '+(i-39))+'. '+q.enunciado);
      q.opciones.forEach((opt,j)=>{
        const row=add(card,'label','');
        const input=document.createElement('input');
        input.type='radio';input.name='tic-'+i;input.value=j;input.checked=state.answers[i]===j;
        row.append(input,document.createTextNode(' '+String.fromCharCode(65+j)+'. '+opt));
        input.onchange=()=>{
          if(!state||finished)return;
          if(!ensureOwner())return;
          if(Date.now()>=state.end){input.checked=false;const old=state.answers[i];if(old!=null)card.querySelectorAll('input')[old].checked=true;tick();return;}
          state.answers[i]=j;persist();tick();
        };
      });
      const blank=add(card,'button','Dejar en blanco');
      blank.setAttribute('aria-label','Dejar en blanco '+(i<40?'pregunta '+(i+1):'reserva '+(i-39)));
      blank.type='button';blank.className='btn secondary';
      blank.onclick=()=>{
        if(!state||finished||!ensureOwner())return;
        if(Date.now()>=state.end){tick();return;}
        card.querySelectorAll('input').forEach(el=>el.checked=false);
        state.answers[i]=null;persist();tick();
      };
    });
    dialog.setAttribute('aria-label',state.scope==='full'?'Simulacro integral de TIC Toledo, temas 1 a 40':'Simulacro parcial de TIC Toledo, temas 21 a 40');
    dialog.showModal();sizeHeader();dialog.scrollTop=0;
    interval=setInterval(tick,500);tick();
  }
  start.onclick=async()=>{
    start.disabled=true;
    get('info').textContent='Preparando preguntas…';get('warning').textContent='';
    try{
      state=resume();
      if(!state){
        const full=scope.value==='full';
        scope.disabled=true;
        const banks=await Promise.all(Array.from({length:full?40:20},async(_,i)=>{
          const number=String((full?1:21)+i).padStart(2,'0');
          const response=await fetch('content/toledo-especialista-tic-c1/tema-'+number+'/preguntas.json?v=tic40.1');
          if(!response.ok)throw Error();
          return response.json();
        }));
        // Otra pestaña puede haber empezado mientras se cargaban los bancos.
        state=resume()||{scope:full?'full':'partial',id:'tic-'+crypto.randomUUID(),items:generate(banks),answers:Array(45).fill(null),end:Date.now()+duration};
      }
      state.owner=tabId;lostDraft=false;volatileDraft=false;
      if(!persist()){
        volatileDraft=!resume();
        if(!volatileDraft){
          get('info').textContent='No se pudo retomar de forma segura el borrador guardado. Conserva la pestaña anterior.';
          state=null;return;
        }
      }
      if(!ownsDraft()){
        state=null;get('info').textContent='El simulacro está abierto en otra pestaña. Vuelve a continuarlo aquí si lo necesitas.';return;
      }
      render();get('info').textContent='';
    }catch{get('info').textContent='No se pudo abrir la prueba. Comprueba la conexión y vuelve a intentarlo.';}
    finally{start.disabled=false;if(!dialog.open)label();}
  };
  get('finish').onclick=()=>{if(confirm('¿Entregar y corregir? Ya no podrás cambiar las respuestas.'))finish();};
  get('exit').onclick=()=>dialog.close();
  dialog.onclose=()=>{
    clearInterval(interval);state=null;form.replaceChildren();label();start.focus();
    get('info').textContent=lostDraft?'El simulacro se retomó o corrigió en otra pestaña. Esta vista se cerró para proteger las respuestas.':
      resume()?'El reloj sigue en marcha. Continúa en este navegador.':'';
    lostDraft=false;
  };
  window.addEventListener('storage',event=>{
    if(event.key===draft||event.key===null){
      if(dialog.open&&!finished&&state)ensureOwner();
      else if(!dialog.open&&!start.disabled)label();
    }
    if(event.key===key||event.key===null)history();
  });
  document.addEventListener('visibilitychange',()=>{if(!document.hidden&&dialog.open){if(finished||ensureOwner())tick();}});
  window.addEventListener('opoweb-pulled',history);
  label();history();start.disabled=false;
}
