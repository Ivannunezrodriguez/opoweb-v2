export const consent='opoweb-mail-optin-v1';
export const allowed=/^opoweb-(?:(?:la-puebla|diputacion|diputacion-auxiliar-c2|uc3m|toledo-tic-c1|olias-c2)-practice-progress-v[12]|study-progress:[a-z0-9-]+|(?:test-history|error-bank)-v1:[a-z0-9-]+:tema-[0-9]+)$/;
export const same=(a,b)=>JSON.stringify(a,sort)===JSON.stringify(b,sort);
function sort(_,v){
  return v && typeof v==='object' && !Array.isArray(v)
    ? Object.fromEntries(Object.keys(v).sort().map(k=>[k,v[k]])) : v;
}
const integer=n=>Number.isSafeInteger(n)&&n>=0;
const date=s=>typeof s==='string' && /^\d{4}-\d\d-\d\dT/.test(s) && Number.isFinite(Date.parse(s)) && !/[<>]/.test(s);
const map=o=>o && typeof o==='object' && !Array.isArray(o);
const numeric=o=>map(o)&&Object.keys(o).every(k=>/^\d{1,5}$/.test(k));
function attempt(a){
  return a && integer(a.total)&&a.total>0&&integer(a.correct)&&a.correct<=a.total &&
    Number.isFinite(a.percentage)&&a.percentage>=0&&a.percentage<=100;
}
export function valid(k,v){
  if(v===null)return true;
  if(!allowed.test(k))return false;
  if(/"(__proto__|constructor|prototype)"\s*:/.test(JSON.stringify(v)))return false;
  if(k.startsWith('opoweb-test-history-'))return Array.isArray(v)&&v.length<=50&&
    v.every(a=>attempt(a)&&date(a.date)&&Array.isArray(a.wrongQuestions)&&a.wrongQuestions.every(integer));
  if(k.startsWith('opoweb-error-bank-'))return map(v)&&Object.entries(v).every(([n,e])=>
    n==='__seeded'?typeof e==='boolean':/^\d+$/.test(n)&&e&&integer(e.streak)&&integer(e.failures));
  if(k.startsWith('opoweb-study-progress:'))return numeric(v)&&Object.values(v).every(s=>
    ['studying','reviewed','mastered','not-started'].includes(s));
  return map(v)&&Array.isArray(v.attempts)&&v.attempts.length<=100&&v.attempts.every(a=>
    attempt(a)&&date(a.completedAt)&&typeof a.title==='string'&&a.title.length<=300&&
    Object.entries(a).every(([field,value])=>!field.startsWith('nota')||value==null||Number.isFinite(value)))&&
    numeric(v.themeStats??{})&&Object.values(v.themeStats??{}).every(s=>s&&integer(s.answered)&&integer(s.correct)&&s.correct<=s.answered)&&
    map(v.errors??{})&&Object.values(v.errors??{}).every(e=>e&&integer(e.count)&&integer(e.theme))&&
    map(v.schedule??{})&&Object.values(v.schedule??{}).every(s=>s&&date(s.dueAt)&&date(s.lastAt)&&integer(s.streak))&&
    Array.isArray(v.openedThemes??[])&&(v.openedThemes??[]).every(integer);
}
const stamp=a=>a.completedAt||a.date;
const keyOf=a=>[stamp(a),a.id,a.total,a.correct].join('|');
function history(a,b,limit){
  const unique=new Map([...a,...b].map(x=>[keyOf(x),x]));
  return [...unique.values()].sort((x,y)=>Date.parse(stamp(y))-Date.parse(stamp(x))).slice(0,limit);
}
function combine(base={},local={},remote={},resolve=(l,r)=>r){
  const out={};
  for(const k of new Set([...Object.keys(local),...Object.keys(remote)])){
    const l=local[k],r=remote[k],b=base[k];
    const value=same(b,l)?r:same(b,r)?l:resolve(l,r,b);
    if(value!==undefined)out[k]=value;
  }
  return out;
}
export function merge(k,base,local,remote){
  if(same(local,remote)||same(local,base))return remote;
  if(same(remote,base))return local;
  if(!local||!remote)return local||remote;
  if(Array.isArray(local))return history(local,remote,50);
  if(k.startsWith('opoweb-study-progress:'))return combine(base||{},local,remote);
  if(k.startsWith('opoweb-error-bank-'))return combine(base||{},local,remote,(a,b)=>
    (a?.lastFailure||'')>(b?.lastFailure||'')?a:b);
  const old=new Set((base?.attempts||[]).map(keyOf));
  const recent=new Set(remote.attempts.map(keyOf));
  const fresh=local.attempts.filter(x=>!old.has(keyOf(x)));
  const overlap=fresh.some(x=>recent.has(keyOf(x)));
  const total=(a,b,c)=>overlap?Math.max(a,b):Math.max(a,b,a+b-(c||0));
  return {
    attempts:history(local.attempts,remote.attempts,100),
    themeStats:combine(base?.themeStats,local.themeStats,remote.themeStats,(a,b,c)=>{
      if(!a||!b)return a||b;
      const correct=total(a.correct,b.correct,c?.correct);
      const wrong=total(a.answered-a.correct,b.answered-b.correct,c?c.answered-c.correct:0);
      return {answered:correct+wrong,correct};
    }),
    errors:combine(base?.errors,local.errors,remote.errors,(a,b)=>
      (a?.lastWrongAt||'')>(b?.lastWrongAt||'')?a:b),
    schedule:combine(base?.schedule,local.schedule,remote.schedule,(a,b)=>
      (a?.lastAt||'')>(b?.lastAt||'')?a:b),
    openedThemes:[...new Set([...(local.openedThemes||[]),...(remote.openedThemes||[])])].sort((a,b)=>a-b)
  };
}
