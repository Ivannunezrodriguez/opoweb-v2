import {allowed, consent, valid, same, merge} from './study-merge.mjs?v=2';
const base = 'https://kwvyqkruhoguygddbuwb.supabase.co';
const apikey = 'sb_publishable_TV0o0FOC5CwM9A2Zp1j1bg_hITy_cB5';
const panel = document.querySelector('#cloud-study');
const form = panel.querySelector('form');
const status = panel.querySelector('output');
const list = panel.querySelector('ul');

// Keep this list aligned with CALLS in practice.js. The round-trip test covers every key.
const practiceCalls = new Map([
  ['opoweb-la-puebla-practice-progress-v2', 'la-puebla-auxiliar-administrativo-2026'],
  ['opoweb-la-puebla-practice-progress-v1', 'la-puebla-auxiliar-administrativo-2026'],
  ['opoweb-diputacion-practice-progress-v1', 'diputacion-toledo-administrativo-c1-2026'],
  ['opoweb-diputacion-auxiliar-c2-practice-progress-v1', 'diputacion-toledo-auxiliar-c2-2026'],
  ['opoweb-uc3m-practice-progress-v1', 'uc3m-auxiliar-administrativa-c2-2026'],
  ['opoweb-olias-c2-practice-progress-v1', 'olias-del-rey-auxiliar-edificios-c2-2026']
]);

function buildDownload(row) {
  const callId = practiceCalls.get(row.study_key);
  const data = row.progress.data;
  const suffix = row.study_key.replace(/[^a-zA-Z0-9_-]/g, '-') + '-' + row.device_id.slice(0,8) + '.json';
  if (!callId || !Array.isArray(data?.attempts)) {
    return {label:'Descargar archivo JSON (sin importación)',name:'archivo-' + suffix,payload:row};
  }
  const progress = row.study_key === 'opoweb-la-puebla-practice-progress-v1'
    ? {errors:{},themeStats:{},openedThemes:[],schedule:{},...data} : data;
  return {label:'Descargar copia de práctica',name:'progreso-' + suffix,
    payload:{schemaVersion:1,callId,exportedAt:row.saved_at,progress}};
}

const callNames = new Map([
  ['diputacion-toledo-administrativo-c1-2026','Diputación de Toledo · Administrativo C1'],
  ['diputacion-toledo-auxiliar-c2-2026','Diputación de Toledo · Auxiliar C2'],
  ['la-puebla-auxiliar-administrativo-2026','La Puebla de Montalbán · Auxiliar'],
  ['olias-del-rey-auxiliar-edificios-c2-2026','Olías del Rey · Auxiliar de edificios'],
  ['uc3m-auxiliar-administrativa-c2-2026','UC3M · Auxiliar C2']
]);
function describeCopy(row){
  const k=row.study_key, data=row.progress?.data;
  if(!data || k===consent)return null;
  if(k==='opoweb-toledo-tic-c1-practice-progress-v1'){
    const attempts=data.attempts;
    if(!Array.isArray(attempts)||!attempts.length)return null;
    const full=attempts.filter(a=>a?.title==='TIC Toledo · T1–40').length;
    const partial=attempts.filter(a=>a?.title==='TIC Toledo · T21–40').length;
    const other=attempts.length-full-partial;
    const parts=[];
    if(full)parts.push(full+(full===1?' integral':' integrales'));
    if(partial)parts.push(partial+(partial===1?' parcial':' parciales'));
    if(other)parts.push(other+' sin clasificar');
    const total=attempts.length+(attempts.length===1?' intento':' intentos');
    return {name:'Ayuntamiento de Toledo · TIC C1',title:'Simulacros TIC · '+total+' ('+parts.join(' / ')+')'};
  }
  const [,id,theme]=k.split(':');
  const call=practiceCalls.get(k)||id;
  const name=callNames.get(call)||call?.replaceAll('-',' ')||'Otros archivos';
  const topic=theme?.split('-')[1];
  const count=(n,one,many)=>n+' '+(n===1?one:many);
  let title='Archivo de estudio';
  if(k.startsWith('opoweb-error-bank-')){
    const n=Object.keys(data).filter(x=>/^\d+$/.test(x)&&data[x]).length;
    if(!n)return null;
    title='Tema '+topic+' · '+count(n,'pregunta para repasar','preguntas para repasar');
  }else if(k.startsWith('opoweb-test-history-')&&Array.isArray(data)){
    if(!data.length)return null;
    title='Tema '+topic+' · Historial · '+count(data.length,'intento','intentos');
  }else if(k.startsWith('opoweb-study-progress:')){
    const n=Object.keys(data).length;
    if(!n)return null;
    title='Estudio · '+count(n,'tema registrado','temas registrados');
  }else if(practiceCalls.has(k)&&Array.isArray(data.attempts)){
    const legacy=k==='opoweb-la-puebla-practice-progress-v1';
    title=(legacy?'Práctica anterior':'Práctica')+' · '+count(data.attempts.length,'intento','intentos');
  }
  const manual=row.device_id==='00000000-0000-4000-8000-000000000001'?'':' · Copia manual';
  return {name,title:title+manual};
}
function show(rows) {
  list.replaceChildren();
  const groups=new Map();
  let total=0;
  for (const row of rows) {
    const info=describeCopy(row);
    if(!info)continue;
    total++;
    if(!groups.has(info.name))groups.set(info.name,[]);
    groups.get(info.name).push({row,title:info.title});
  }
  for(const [name,entries] of groups){
    const group=document.createElement('li');
    const heading=document.createElement('strong');
    heading.textContent=name;
    const items=document.createElement('ul');
    group.append(heading,items);
    list.append(group);
    for(const {row,title} of entries){
      const item = document.createElement('li');
      item.textContent=title+' · '+new Date(row.saved_at).toLocaleString('es-ES',{dateStyle:'short',timeStyle:'short'})+' ';
      const download = document.createElement('button');
      download.type = 'button';
      download.className = 'btn secondary';
      const file = buildDownload(row);
      download.textContent = file.label;
      download.onclick = () => {
        const link = document.createElement('a');
        link.href = URL.createObjectURL(new Blob([JSON.stringify(file.payload)], {type:'application/json'}));
        link.download = file.name;
        link.click();
        setTimeout(() => URL.revokeObjectURL(link.href), 5000);
      };
      item.append(download);
      items.append(item);
    }
  }
  return total;
}
const sessionKey='opoweb-sync-session-v1', ownerKey='opoweb-sync-owner';
const prefix='opoweb-sync-base:', resetPrefix='opoweb-sync-reset:';
const account=panel.querySelector('[data-account]');
const mail=panel.querySelector('[data-mail]');
const message=panel.querySelector('[data-message]');
let auth, init, uid, running, again, timer, epoch=0, retry=3000;
function report(text,detail=''){
  status.textContent=text;
  message.textContent=detail;
}
function signedIn(user){
  uid=user?.id;
  account.querySelector('[data-user-email]').textContent=user?.email || '';
  account.hidden=!uid;
  form.hidden=!!uid;
  if(!uid){list.replaceChildren();mail.checked=false;}
}
async function client(){
  if(!init)init=import('./study-auth.mjs?v=1').then(({AuthClient})=>{
    auth=new AuthClient({url:base+'/auth/v1',headers:{apikey,Authorization:'Bearer '+apikey},
      storageKey:sessionKey,persistSession:true,autoRefreshToken:true,detectSessionInUrl:false});
    auth.onAuthStateChange(event=>{
      if(event==='SIGNED_OUT'){
        epoch++;signedIn(null);report('Solo en este navegador','La sesión está cerrada. Los datos locales siguen en el navegador.');
      }
    });
    return auth;
  }).catch(e=>{init=null;throw e;});
  return init;
}
async function api(path,token,body){
  const res=await fetch(base+'/rest/v1/'+path,{method:body?'POST':'GET',cache:'no-store',
    headers:{apikey,Authorization:'Bearer '+token,'Content-Type':'application/json'},
    body:body?JSON.stringify(body):undefined,signal:AbortSignal.timeout(20000)});
  if(!res.ok)throw Object.assign(new Error('Supabase'),{code:res.status});
  return res.json();
}
const rpc=(token,known,changes)=>api('rpc/opoweb_sync',token,{known,changes});
function local(k){
  const raw=localStorage.getItem(k);
  return raw===null?null:JSON.parse(raw);
}
function request(delay=250){
  if(!uid)return;
  clearTimeout(timer);
  if(running){again=true;return;}
  timer=setTimeout(run,delay);
}
function failed(e){
  if(e.code===401||e.code===403){
    report('Acceso pendiente','Vuelve a iniciar sesión con la cuenta de estudio autorizada.');
    return;
  }
  if(e.name==='QuotaExceededError'||e.invalid||e.code===400){
    report('Revisar datos locales','Hay datos incompatibles o falta espacio. Conserva una copia local antes de hacer cambios.');
    return;
  }
  report('Pendiente de sincronizar','Se reintentará al recuperar la conexión. No borres los datos del navegador.');
  clearTimeout(timer);
  timer=setTimeout(run,retry);
  retry=Math.min(retry*2,120000);
}
async function run(){
  if(!uid||running)return;
  running=true;
  const gen=epoch;
  try{
    report('Sincronizando…');
    const {data:{session}}=await auth.getSession();
    if(gen!==epoch)return;
    if(!session||session.user.id!==uid||localStorage.getItem(ownerKey)!==uid)throw {code:401};
    const keys=new Set();
    for(const k of Object.keys(localStorage)){
      if(allowed.test(k))keys.add(k);
      if(k.startsWith(prefix)&&allowed.test(k.slice(prefix.length)))keys.add(k.slice(prefix.length));
    }
    const known={},changes={},states={};
    for(const k of keys){
      const last=local(prefix+k),value=local(k),reset=localStorage.getItem(resetPrefix+k);
      if(!valid(k,value))throw {invalid:true};
      if(last&&(value!==null||reset||last.data===null))known[k]=last.rev;
      if((value!==null&&!same(value,last?.data))||reset)changes[k]=value;
      states[k]={last,value,reset};
    }
    const result=await rpc(session.access_token,known,changes);
    if(gen!==epoch||!uid)return;
    let updated=false;
    mail.checked=result[consent]?.data?.enabled===true;
    for(const [k,row] of Object.entries(result)){
      if(k===consent)continue;
      if(!allowed.test(k)||!valid(k,row.data)||typeof row.rev!=='string')throw {invalid:true};
      const current=local(k),start=states[k]||{value:null};
      if(!same(current,start.value)||localStorage.getItem(resetPrefix+k)!==(start.reset||null)){
        if(same(start.value,row.data))localStorage.setItem(prefix+k,JSON.stringify(row));
        again=true;
        continue;
      }
      const merged=start.reset?current:current===null?row.data:merge(k,start.last?.data??null,current,row.data);
      if(!valid(k,merged))throw {invalid:true};
      if(!same(current,merged)){
        if(merged===null)localStorage.removeItem(k);
        else localStorage.setItem(k,JSON.stringify(merged));
        updated=true;
      }
      localStorage.setItem(prefix+k,JSON.stringify(row));
      if(!same(merged,row.data))again=true;
      else localStorage.removeItem(resetPrefix+k);
    }
    if(updated)window.dispatchEvent(new Event('opoweb-pulled'));
    retry=3000;
    report(again?'Actualizando…':'Sincronizado · '+new Date().toLocaleTimeString('es-ES',{hour:'2-digit',minute:'2-digit'}),
      updated?'Progreso recuperado. Las pruebas abiertas continúan sin interrupción.':'Tus próximos resultados se guardarán automáticamente.');
  }catch(e){if(gen===epoch)failed(e);}
  finally{running=false;if(again){again=false;request();}}
}
async function connect(session,gen){
  if(!session||gen!==epoch)return;
  const id=session.user.id,owner=localStorage.getItem(ownerKey);
  if(owner&&owner!==id)throw {code:403};
  // Check membership before sending any local results.
  await rpc(session.access_token,{},{});
  if(gen!==epoch)return;
  localStorage.setItem(ownerKey,id);
  signedIn(session.user);
  request(0);
}
form.addEventListener('submit',async e=>{
  e.preventDefault();
  const gen=++epoch;
  const email=form.elements.email.value.trim(),password=form.elements.password.value;
  form.elements.password.value='';
  form.querySelector('fieldset').disabled=true;
  report('Conectando…');
  try{
    const c=await client();
    const {data,error}=await c.signInWithPassword({email,password});
    if(error)throw {code:error.status,reason:error.code};
    await connect(data.session,gen);
    form.reset();
  }catch(e){
    if(gen===epoch){
      if(auth)await auth.signOut({scope:'local'}).catch(()=>{});
      if(e.reason==='invalid_credentials')report('Datos de acceso incorrectos','Revisa el correo y la contraseña de tu cuenta de estudio.');
      else if(e.code===429)report('Demasiados intentos','Espera unos minutos antes de volver a entrar.');
      else if(e.code===403)report('Acceso restringido','Usa la cuenta de estudio autorizada para este perfil.');
      else report('No se pudo conectar','Comprueba la conexión e inténtalo de nuevo. El progreso local se conserva.');
    }
  }finally{form.querySelector('fieldset').disabled=false;}
});
panel.querySelector('[data-out]').onclick=async()=>{
  ++epoch;clearTimeout(timer);signedIn(null);
  try{await auth.signOut({scope:'local'});}finally{
    localStorage.removeItem(sessionKey);
    report('Solo en este navegador','Sesión cerrada. El historial local permanece en este perfil.');
  }
};
panel.querySelector('[data-now]').onclick=()=>request(0);
panel.querySelector('[data-list]').onclick=async()=>{
  const gen=epoch;
  try{
    const {data:{session}}=await auth.getSession();
    const rows=await api('study_backups?select=study_key,device_id,saved_at,progress&order=saved_at.desc&limit=100',session.access_token);
    if(gen!==epoch)return;
    const n=show(rows);
    message.textContent=n?'Copias por convocatoria. Se muestran hasta 100 registros recientes.':'Todavía no hay resultados para mostrar.';
  }catch{message.textContent='No se pudieron consultar las copias.';}
};
mail.onchange=async()=>{
  const gen=epoch,enabled=mail.checked;
  mail.disabled=true;
  try{
    const {data:{session}}=await auth.getSession();
    const previous=(await rpc(session.access_token,{},{}))[consent];
    if(gen!==epoch)return;
    const result=await rpc(session.access_token,previous?{[consent]:previous.rev}:{},{[consent]:{enabled}});
    if(gen!==epoch)return;
    if(result[consent]?.data?.enabled!==enabled)throw Error();
    mail.checked=enabled;
    message.textContent=enabled?'Personalización activada.':'Personalización desactivada.';
  }catch{if(gen===epoch){mail.checked=!enabled;message.textContent='Cambio sin confirmar. Comprueba la conexión e inténtalo de nuevo.';}}
  finally{mail.disabled=false;}
};
window.addEventListener('opoweb-progress',()=>request());
window.addEventListener('storage',e=>{
  if(e.key===sessionKey&&!e.newValue){epoch++;signedIn(null);report('Solo en este navegador');}
  else if(allowed.test(e.key))request();
});
async function resume(){
  if(uid){request(0);return;}
  const gen=epoch;
  try{
    if(!localStorage.getItem(sessionKey))return;
    const c=await client(),{data:{session}}=await c.getSession();
    if(session&&session.user.id===localStorage.getItem(ownerKey)&&gen===epoch){
      signedIn(session.user);request(0);
    }else if(session)await connect(session,gen);
    else report('Inicia sesión para sincronizar');
  }catch{report('Sin conexión','Los resultados siguen en este navegador.');}
}
window.addEventListener('online',resume);
window.addEventListener('pageshow',e=>{if(e.persisted)resume();});
document.addEventListener('visibilitychange',()=>{if(!document.hidden)resume();});
window.addEventListener('pagehide',()=>{form.reset();list.replaceChildren();});
panel.addEventListener('toggle',()=>{if(!panel.open){form.reset();list.replaceChildren();}});
form.querySelector('fieldset').disabled=false;
if(location.hash==='#cloud-study')panel.open=true;
resume();
