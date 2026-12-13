// Filter only static official links; no questions, storage or network requests.
export function bindExamArchiveFilters(root){
 if(!root)return;
 const q=selector=>root.querySelector(selector);
 const controls=q('#exam-archive-filters');
 const selects=['org','year','role'].map(k=>q('#exam-archive-'+k));
 const keys=['examOrg','examYear','examRole'];
 const reset=q('#exam-archive-clear'),status=q('#exam-archive-count'),details=q('#exam-archive-source-links');
 const rows=[...root.querySelectorAll('[data-exam-org][data-exam-year][data-exam-role]')];
 if(!controls||!reset||!status||!details||selects.some(x=>!x)||!rows.length)return;
 const apply=()=>{
  const values=selects.map(x=>x.value);
  for(const row of rows)row.hidden=!keys.every((key,index)=>!values[index]||values[index]===row.dataset[key]);
  const shown=rows.filter(x=>!x.hidden);
  if(values.some(Boolean)&&shown.some(x=>details.contains(x)))details.open=true;
  status.textContent=shown.length===1?'1 recurso':shown.length?shown.length+' recursos':'Ningún recurso coincide con los filtros.';
 };
 for(const x of selects)x.addEventListener('change',apply);
 reset.addEventListener('click',()=>{for(const x of selects)x.value='';apply();});
 controls.hidden=false;
 apply();
}
if(typeof document!=='undefined')bindExamArchiveFilters(document.getElementById('official-exam-archive'));
