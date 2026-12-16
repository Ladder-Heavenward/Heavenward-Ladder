/* compete */
try{ if(localStorage.getItem('ladder:compete')==='1') document.documentElement.setAttribute('data-compete','1'); }catch(e){}
/* toolbox gear */ (function(){ try{ const th=localStorage.getItem('ladder:theme'); if(th==='light'||th==='dark') document.documentElement.setAttribute('data-theme',th); }catch(e){} })();
/* a link's page stem; on the desk links read view.html#p=<stem> */
function hstem(h){ h=h||''; const m=h.match(/^view\.html#(?:.*&)?p=([^&]+)/); if(m) return decodeURIComponent(m[1]); return h.replace(/#.*$/,'').replace(/\.html?$/,''); }
/* rung.js: the shared machinery of the new ladder's pages.
   Load order at the end of <body>: katex (in <head>), then rung.js, then the page's own script, then tray.js.
   Provides window.Rung = { tex, col, stepper, plane, ready }.
   Markup it understands:
     [data-tex]          display TeX         [data-tex-inline]   inline TeX
     <pre class="lines" data-k="ember|teal|plain" data-label="…">  one move per line:  TeX @@ note
     <div class="brkkey"></div>   filled with the colour legend for bars
     .qid (questions) and li>.n (ladder rows) toggle ✓ on click; marks save per page title.
   The desk (☰): the page's questions beside you, and a grapher. Injected automatically. */
/* the page's name: its file name, or the name the desk viewer gives it (window.LADDER_PAGE) */
window.ladderPage=function(){ return window.LADDER_PAGE||((location.pathname.split('/').pop()||'index.html').replace(/\.html?$/,''))||'index'; };
/* The ladder record: one versioned object on this device holding everything the ladder remembers,
   kept under the single key 'ladder:record'. Nothing leaves the device unless sync is on.
   Sections: progress.pages (step reports), marks (ticks per page), certs, games, desk, cards, prefs,
   stats, reports, sync (tick times), and the not-yet-filled tutor, index, counts and welfare records.
   Pages read and write it through LS, which keeps the old storage names: each old name is a path here.
   LadderRecord.get() returns the object, .export() saves it as a file, .import(obj) replaces it. */
(function(){
const RK='ladder:record', V=1;
const blank=()=>({schema:'ladder-record',v:V,created:Date.now(),updated:Date.now(),
  progress:{pages:{}},steps:{},marks:{},certs:{},games:{},desk:{},cards:{},prefs:{},stats:{},reports:[],sync:{},
  tutor:{ticks:{},notes:[]},notes:{},index:{},counts:{},welfare:{},meta:{},other:{}});
let raw=null, rec=null, mem=null, stale=true;
const store=(()=>{ try{ const t='__ladder_t'; localStorage.setItem(t,'1'); localStorage.removeItem(t); return localStorage; }catch(e){ return null; } })();
function load(){
  if(!store){ if(!mem) mem=blank(); return mem; }
  if(dirty&&rec) return rec; /* savelater: the record in memory is ahead of the device's copy */
  if(rec&&raw!==null&&!stale) return rec; /* 2026-11-13: a full record is about half a megabyte; read it again only when another tab changed it */
  stale=false;
  let r=null; try{ r=store.getItem(RK); }catch(e){}
  if(r!==null&&r===raw&&rec) return rec;
  let o=null; try{ o=r?JSON.parse(r):null; }catch(e){ o=null; }
  if(!o||o.schema!=='ladder-record'){ o=blank(); migrate(o); raw=null; rec=o; save(); return rec; }
  const b=blank(); for(const k in b) if(!(k in o)) o[k]=b[k];
  raw=r; rec=o; return rec;
}
/* savelater: the record in memory changes at once; the copy on the device is written 0.12 s later, once for all the writes that came together, and at once when the page is hidden or left */
let dirty=false, saveT=0;
function flush(){ if(saveT){ clearTimeout(saveT); saveT=0; } if(!dirty||!store||!rec) return; dirty=false; rec.updated=Date.now(); const s=JSON.stringify(rec);
  try{ store.setItem(RK,s); raw=s; }catch(e){} }
function save(){ kc=null; window.__lsVer=(window.__lsVer||0)+1; if(!store) return; dirty=true; if(!saveT) saveT=setTimeout(flush,120); }
try{ addEventListener('pagehide',flush); addEventListener('beforeunload',flush); document.addEventListener('visibilitychange',()=>{ if(document.visibilityState==='hidden') flush(); }); }catch(e){}
/* each old storage name is a place in the record */
function where(k){ let m;
  if(/:t$/.test(k)) return ['sync',k];
  if(k==='pages:done') return ['progress','pages'];
  if((m=k.match(/^steps:([\s\S]+)$/))) return ['steps',m[1]];
  if((m=k.match(/^marks:([\s\S]+)$/))) return ['marks',m[1]];
  if((m=k.match(/^cert:([\s\S]+)$/))) return ['certs',m[1]];
  if((m=k.match(/^mg:([\s\S]+)$/))) return ['games',m[1]];
  if((m=k.match(/^desk:([\s\S]+)$/))) return ['desk',m[1]];
  if((m=k.match(/^cards:([\s\S]+)$/))) return ['cards',m[1]];
  if((m=k.match(/^note:([\s\S]+)$/))) return ['notes',m[1]];
  if(k==='ladder:stats') return ['stats',null];
  if(k==='ladder:reports') return ['reports',null];
  if(k==='ladder:reset') return ['meta','reset'];
  if((m=k.match(/^ladder:([\s\S]+)$/))) return ['prefs',m[1]];
  if(k==='mathkeys-line') return ['prefs','mathkeys-line'];
  return ['other',k];
}
function name(sec,sub){ return ({sync:sub,marks:'marks:'+sub,certs:'cert:'+sub,games:'mg:'+sub,desk:'desk:'+sub,cards:'cards:'+sub,notes:'note:'+sub,
  steps:'steps:'+sub,prefs:sub==='mathkeys-line'?sub:'ladder:'+sub,meta:'ladder:'+sub,other:sub})[sec]; }
const parse=v=>{ try{ return JSON.parse(v); }catch(e){ return String(v); } };
const show=v=>typeof v==='string'?v:JSON.stringify(v);
function migrate(o){ if(!store) return; const old=[];
  for(let i=0;i<store.length;i++){ const k=store.key(i); if(k&&k!==RK&&!/^__/.test(k)) old.push(k); }
  old.forEach(k=>{ const [s,u]=where(k), v=parse(store.getItem(k)); if(u===null) o[s]=v; else o[s][u]=v; });
  o.meta.migrated=old.length; rec=o; raw=null;
  try{ store.setItem(RK,JSON.stringify(o)); old.forEach(k=>store.removeItem(k)); }catch(e){} }
let kc=null;
function keys(){ const r=load(); if(kc&&kc.r===r&&kc.raw===raw) return kc.out; const out=[];
  if(r.progress.pages&&Object.keys(r.progress.pages).length) out.push('pages:done');
  if(r.stats&&Object.keys(r.stats).length) out.push('ladder:stats');
  if(r.reports&&r.reports.length) out.push('ladder:reports');
  ['sync','steps','marks','certs','games','desk','cards','notes','prefs','other'].forEach(s=>Object.keys(r[s]||{}).forEach(u=>out.push(name(s,u))));
  if(r.meta.reset!==undefined) out.push('ladder:reset');
  kc={r,raw,out}; return out; }
window.LS={
  getItem(k){ const r=load(), [s,u]=where(k); const v=u===null?r[s]:(r[s]||{})[u];
    if(u===null&&((s==='stats'&&!Object.keys(v||{}).length)||(s==='reports'&&!(v||[]).length))) return null;
    return v===undefined?null:show(v); },
  setItem(k,v){ const r=load(), [s,u]=where(k), p=parse(v); if(u===null) r[s]=p; else r[s][u]=p; kc=null; save(); },
  removeItem(k){ const r=load(), [s,u]=where(k); if(u===null) r[s]=blank()[s]; else delete r[s][u]; kc=null; save(); },
  key(i){ return keys()[i]||null; },
  get length(){ return keys().length; }
};
window.LadderRecord={
  get(){ return load(); },
  export(){ const o=load(); try{ const a=JSON.parse(localStorage.getItem('__ladder_account')||'null'); if(a&&a.name) o.meta.account={name:a.name}; }catch(e){}
    const s=JSON.stringify(o,null,1), a=document.createElement('a');
    a.href=URL.createObjectURL(new Blob([s],{type:'application/json'}));
    a.download='ladder-record-'+new Date().toISOString().slice(0,10)+'.json'; document.body.appendChild(a); a.click();
    setTimeout(()=>{ URL.revokeObjectURL(a.href); a.remove(); },500); },
  import(o){ if(!o||o.schema!=='ladder-record') throw new Error('not a ladder record');
    const b=blank(); for(const k in b) if(!(k in o)) o[k]=b[k]; rec=o; save();
    const n=o.meta&&o.meta.account&&o.meta.account.name; if(n&&typeof n==='string') try{ const K='__ladder_account', a=JSON.parse(localStorage.getItem(K)||'null')||{}; a.name=n.slice(0,60); if(!a.id){ let h=''; for(let i=0;i<12;i++) h+='0123456789abcdef'[Math.floor(Math.random()*16)]; a.id=h; } if(!a.t) a.t=Date.now(); localStorage.setItem(K,JSON.stringify(a)); }catch(e){} },
  /* 0.3.4: erase all progress; keeps only the terms agreement and the reset marker */
  erase(){ const o=load(), b=blank(); b.meta=o.meta||{}; if(o.prefs&&o.prefs.agreed!==undefined) b.prefs.agreed=o.prefs.agreed; rec=b; save(); }
};
addEventListener('storage',e=>{ if(e.key===RK||e.key===null){ raw=null; stale=true; } });
})();

/* Progress reset: when RESET changes, this browser forgets its question ticks and page reports once
   (the database copies are cleared at the same publish), so the learner can rerun every question. */
(function(){ const RESET='2026-10-28-keyed'; try{
  if(LS.getItem('ladder:reset')===RESET) return;
  const drop=[]; for(let i=0;i<LS.length;i++){ const k=LS.key(i);
    if(/^marks:/.test(k)||k==='pages:done'||k==='ladder:stats') drop.push(k); }
  drop.forEach(k=>LS.removeItem(k)); LS.setItem('ladder:reset',RESET);
}catch(e){} })();

/* Phase J step 4 (Andrew 2026-11-11): the 52 infinity series steps moved up by 26, ∞1-∞52 -> ∞27-∞78, and their files from
   skyNN to inf(NN+26), so an old page id is never reused (the new ∞1-∞26 are inf01-inf26). Page-keyed records (pages:done,
   cert:, steps:, note:, the climb's furthest and last footing) move whenever an old sky id turns up, which is safe because
   sky ids are retired. Records keyed by the ∞ label (ticks q:∞N..., crosswalk cards seen and record, pool repeats, standing
   questions) move once, under the flag ladder:mvInf26, before any new ∞1-∞26 exists. */
(function(){ const SH=26, F='ladder:mvInf26';
  const ids=s=>String(s).replace(/\bsky(\d+)(?=\.\d)/g,(x,n)=>'inf'+(+n+SH)).replace(/\bsky(\d\d)\b/g,(x,n)=>'inf'+(+n+SH));
  const tg=s=>String(s).replace(/∞(\d+)/g,(x,n)=>(+n>=1&&+n<=52)?'∞'+(+n+SH):x);
  const J=(k,d)=>{ try{ const v=LS.getItem(k); return v==null?d:JSON.parse(v); }catch(e){ return d; } };
  try{
    const pd=J('pages:done',null); if(pd&&typeof pd==='object'){ let ch=false;
      Object.keys(pd).forEach(k=>{ const m=/^(open:)?sky(\d\d)$/.exec(k); if(!m) return; const nk=(m[1]||'')+'inf'+(+m[2]+SH);
        if(!pd[nk]||((pd[k]&&pd[k].t)||0)>((pd[nk]&&pd[nk].t)||0)) pd[nk]=pd[k]; delete pd[k]; ch=true; });
      if(ch) LS.setItem('pages:done',JSON.stringify(pd)); }
    const ks=[]; for(let i=0;i<LS.length;i++){ const k=LS.key(i); if(k) ks.push(k); }
    ks.forEach(k=>{ const m=/^(cert|steps|note):sky(\d\d)$/.exec(k); if(!m) return; const nk=m[1]+':inf'+(+m[2]+SH);
      if(LS.getItem(nk)==null) LS.setItem(nk,LS.getItem(k)); LS.removeItem(k); });
    ['ladder:furthest','ladder:lastFooting'].forEach(k=>{ const v=LS.getItem(k); if(v&&/\bsky\d/.test(v)) LS.setItem(k,ids(v)); });
    if(LS.getItem(F)==null){
      ks.forEach(k=>{ if(!/^(marks:|cards:|rand:|sq:)/.test(k)) return; const v=LS.getItem(k); if(v==null) return;
        const nk=tg(ids(k)), nv=/^marks:/.test(k)||/^cards:|^rand:/.test(k)||/^sq:/.test(k)?tg(ids(v)):v;
        if(nk!==k){ if(LS.getItem(nk)==null) LS.setItem(nk,nv); LS.removeItem(k); } else if(nv!==v) LS.setItem(k,nv); });
      const sy=J('ladder:sky',null); if(sy&&sy.n&&!sy.first){ sy.first=27; LS.setItem('ladder:sky',JSON.stringify(sy)); } /* the count n began at ∞27 */
      LS.setItem(F,String(Date.now())); }
  }catch(e){} })();

/* Phase J step 5 (2026-11-11): ∞1-∞26 now stand in front of ∞27-∞78 in sky.js. A supplied count n kept before this release
   counted from ∞27 (first: 27, or no first at all under 0.3.154-0.3.159), so it moves up by 26 once, under ladder:mvInf1:
   what a learner already had stays, and ∞1-∞26 arrive with it, under the button. */
/* 2026-11-11: the arrow newsflashes 48·comp2 and 48·crypt (0.3.174-0.3.177) left rung 48 for the infinity series as ∞·comp and
   ∞·crypt (infcomp, infcrypt). Their page records follow once, under ladder:mvArrow1; the old page ids are retired. */
(function(){ const F='ladder:mvArrow1'; try{ if(LS.getItem(F)!=null) return; const M={r48comp2:'infcomp',r48crypt:'infcrypt'};
  ['pages:done'].forEach(k=>{ const v=JSON.parse(LS.getItem(k)||'null'); if(!v||typeof v!=='object') return; let ch=false;
    Object.keys(M).forEach(o=>{ ['','open:'].forEach(pre=>{ if(v[pre+o]!=null){ if(v[pre+M[o]]==null) v[pre+M[o]]=v[pre+o]; delete v[pre+o]; ch=true; } }); }); if(ch) LS.setItem(k,JSON.stringify(v)); });
  Object.keys(M).forEach(o=>{ ['cert:','steps:','note:'].forEach(pre=>{ const v=LS.getItem(pre+o); if(v!=null){ if(LS.getItem(pre+M[o])==null) LS.setItem(pre+M[o],v); LS.removeItem(pre+o); } }); });
  LS.setItem(F,String(Date.now())); }catch(e){} })();
(function(){ const F='ladder:mvInf1'; try{ if(LS.getItem(F)!=null) return;
  const sy=JSON.parse(LS.getItem('ladder:sky')||'null'); if(sy&&sy.n>0&&sy.first!==1){ sy.n+=26; sy.first=1; LS.setItem('ladder:sky',JSON.stringify(sy)); }
  LS.setItem(F,String(Date.now())); }catch(e){} })();
/* 2026-11-11 (Andrew 20:05Z): the infinity series is numbered by a fixed shuffle of letters, digits and date kanji
   (work/infshuffle/order.json), so ∞1-∞86 became ∞ + a symbol. Records keyed by the ∞ label (ticks, crosswalk cards seen,
   pool repeats, standing questions) follow once, under ladder:mvInfSym, in one pass, before any record under a new label exists.
   Page ids (infNN) did not change. */
(function(){ const F='ladder:mvInfSym', S=["Ψ", "ל‎", "1", "Υ", "Φ", "r", "Τ", "x", "Η", "v", "Ε", "א‎", "ג‎", "ψ", "τ", "水", "Ξ", "p", "a", "J", "γ", "八", "M", "ר‎", "ד‎", "2", "8", "土", "6", "η", "F", "四", "Δ", "n", "ח‎", "九", "B", "h", "W", "G", "ט‎", "θ", "ο", "Π", "λ", "י‎", "j", "Ω", "H", "一", "ב‎", "ω", "ק‎", "木", "ζ", "4", "ו‎", "פ‎", "Ο", "千", "l", "7", "δ", "A", "ι", "Κ", "六", "f", "C", "日", "σ", "υ", "α", "s", "金", "χ", "Μ", "b", "三", "q", "I", "w", "9", "D", "十", "P"]; try{ if(LS.getItem(F)!=null) return;
  const tg=s=>String(s).replace(/∞(\d+)/g,(x,n)=>(+n>=1&&+n<=S.length)?'∞'+S[+n-1]:x);
  const ks=[]; for(let i=0;i<LS.length;i++){ const k=LS.key(i); if(k) ks.push(k); }
  const mv=[]; ks.forEach(k=>{ if(!/^(marks:|cards:|rand:|sq:)/.test(k)) return; const v=LS.getItem(k); if(v==null) return; mv.push([k,tg(k),tg(v)]); });
  mv.forEach(x=>{ if(x[1]!==x[0]) LS.removeItem(x[0]); }); mv.forEach(x=>{ LS.setItem(x[1],x[2]); });
  LS.setItem(F,String(Date.now())); }catch(e){} })();
/* 0.4.41 newfeet tick move (to-do thread 2026-11-14 00:10Z): 0.4.40 put 120 new footings before each step's Moves to Watch Out For,
   so 65 old footings moved up (27a3 -> 27a4, 44·cb27.6.k -> 44·cb27.13.k, ...). Ticks, pool repeats and standing questions kept under
   an old number follow it once, under ladder:mvFeet1, all in one pass (old to new at the same time, so a chain like .6 -> .7 -> .8 holds). */
(function(){ const F='ladder:mvFeet1'; try{ if(LS.getItem(F)!=null) return; const M={"2b21":"2b22","2b22":"2b23","2h18":"2h19","2h19":"2h20","3b7":"3b9","3b8":"3b10","9d5":"9d6","9d6":"9d7","14b4":"14b5","14b5":"14b6","14g5":"14g7","14g6":"14g8","15f5":"15f6","16e5":"16e8","18i6":"18i7","22e5":"22e7","22f5":"22f6","22g4":"22g6","23b4":"23b5","23c5":"23c6","23g4":"23g5","24c4":"24c8","25b4":"25b5","26n5":"26n7","27a3":"27a4","27b4":"27b7","27c3":"27c4","27d4":"27d7","27e5":"27e7","27f4":"27f9","27g5":"27g7","27h3":"27h8","27l4":"27l7","27m4":"27m8","27n4":"27n7","27·cb24.6":"27·cb24.7","27·cb24.7":"27·cb24.8","19e6":"19e7","28e4":"28e6","28j3":"28j5","28n4":"28n5","29·cb28.7":"29·cb28.16","29·cb28.8":"29·cb28.17","30a5":"30a6","30c5":"30c7","31a5":"31a7","31d5":"31d9","31e5":"31e10","31l4":"31l5","31o5":"31o6","32b5":"32b6","32c5":"32c6","34a6":"34a9","34m4":"34m5","34d6":"34d7","35a5":"35a6","35i4":"35i5","38a5":"38a8","41e5":"41e6","43b5":"43b6","44c5":"44c7","44g5":"44g6","44j5":"44j7","44·cb27.5":"44·cb27.12","44·cb27.6":"44·cb27.13"};
  const K=Object.keys(M).sort((a,b)=>b.length-a.length).map(k=>k.replace(/[.]/g,'\\.'));
  const RE=new RegExp('(?<![A-Za-z0-9_·.])('+K.join('|')+')(?![A-Za-z0-9_·])','g'), tg=v=>String(v).replace(RE,(x,k)=>M[k]);
  const ks=[]; for(let i=0;i<LS.length;i++){ const k=LS.key(i); if(k) ks.push(k); }
  const mv=[]; ks.forEach(k=>{ if(!/^(marks:|rand:|sq:)/.test(k)&&k!=='ladder:lastFooting'&&k!=='ladder:furthest') return; const v=LS.getItem(k); if(v==null) return; const nk=/^sq:/.test(k)?tg(k):k, nv=tg(v); if(nk!==k||nv!==v) mv.push([k,nk,nv]); });
  mv.forEach(x=>{ if(x[1]!==x[0]) LS.removeItem(x[0]); }); mv.forEach(x=>{ LS.setItem(x[1],x[2]); });
  LS.setItem(F,String(Date.now())); }catch(e){} })();
/* engineering relabel (Andrew 2026-12-10 21:10Z "Relabel them"): the 58 engineering annexes took their type names (16·eng2 -> 16·mech,
   r16eng2 -> r16mech, footing 16eng21 -> 16mech1). Page records, ticks, cards, pool repeats and standing questions under an old name
   follow once, under ladder:mvEngType1, old to new in one pass (so r07eng2 -> r07elec holds while a new r07eng2 exists). */
(function(){ const F='ladder:mvEngType1'; try{ if(LS.getItem(F)!=null) return; const M={"r05eng":"r05mech","5·eng":"5·mech","5eng1":"5mech1","5eng2":"5mech2","5eng3":"5mech3","5eng4":"5mech4","5eng5":"5mech5","5eng6":"5mech6","5eng7":"5mech7","r07eng2":"r07elec","7·eng2":"7·elec","7eng21":"7elec1","7eng22":"7elec2","7eng23":"7elec3","7eng24":"7elec4","7eng25":"7elec5","7eng26":"7elec6","r07eng3":"r07elec2","7·eng3":"7·elec2","7eng31":"7elec21","7eng32":"7elec22","7eng33":"7elec23","7eng34":"7elec24","7eng35":"7elec25","7eng36":"7elec26","7eng37":"7elec27","r08eng2":"r08elec","8·eng2":"8·elec","8eng21":"8elec1","8eng22":"8elec2","8eng23":"8elec3","8eng24":"8elec4","8eng25":"8elec5","8eng26":"8elec6","8eng27":"8elec7","r08eng":"r08meas","8·eng":"8·meas","8eng1":"8meas1","8eng2":"8meas2","8eng3":"8meas3","8eng4":"8meas4","8eng5":"8meas5","8eng6":"8meas6","r09eng":"r09strc","9·eng":"9·strc","9eng1":"9strc1","9eng2":"9strc2","9eng3":"9strc3","9eng4":"9strc4","9eng5":"9strc5","9eng6":"9strc6","r12eng2":"r12mech","12·eng2":"12·mech","12eng21":"12mech1","12eng22":"12mech2","12eng23":"12mech3","12eng24":"12mech4","12eng25":"12mech5","12eng26":"12mech6","r12eng":"r12strc","12·eng":"12·strc","12eng1":"12strc1","12eng2":"12strc2","12eng3":"12strc3","12eng4":"12strc4","12eng5":"12strc5","12eng6":"12strc6","12eng7":"12strc7","12eng8":"12strc8","12eng9":"12strc9","12eng10":"12strc10","12eng11":"12strc11","12eng12":"12strc12","r13eng":"r13mech","13·eng":"13·mech","13eng1":"13mech1","13eng2":"13mech2","13eng3":"13mech3","13eng4":"13mech4","13eng5":"13mech5","13eng6":"13mech6","13eng7":"13mech7","13eng8":"13mech8","13eng9":"13mech9","r13eng2":"r13mech2","13·eng2":"13·mech2","13eng21":"13mech21","13eng22":"13mech22","13eng23":"13mech23","13eng24":"13mech24","13eng25":"13mech25","13eng26":"13mech26","13eng27":"13mech27","r14eng":"r14mech","14·eng":"14·mech","14eng1":"14mech1","14eng2":"14mech2","14eng3":"14mech3","14eng4":"14mech4","14eng5":"14mech5","14eng6":"14mech6","r15eng":"r15cvl","15·eng":"15·cvl","15eng1":"15cvl1","15eng2":"15cvl2","15eng3":"15cvl3","15eng4":"15cvl4","15eng5":"15cvl5","15eng6":"15cvl6","15eng7":"15cvl7","15eng8":"15cvl8","r15eng3":"r15elec","15·eng3":"15·elec","15eng31":"15elec1","15eng32":"15elec2","15eng33":"15elec3","15eng34":"15elec4","15eng35":"15elec5","15eng36":"15elec6","r15eng2":"r15mech","15·eng2":"15·mech","15eng21":"15mech1","15eng22":"15mech2","15eng23":"15mech3","15eng24":"15mech4","15eng25":"15mech5","15eng26":"15mech6","r16eng2":"r16mech","16·eng2":"16·mech","16eng21":"16mech1","16eng22":"16mech2","16eng23":"16mech3","16eng24":"16mech4","16eng25":"16mech5","16eng26":"16mech6","16eng27":"16mech7","r16eng":"r16strc","16·eng":"16·strc","16eng1":"16strc1","16eng2":"16strc2","16eng3":"16strc3","16eng4":"16strc4","16eng5":"16strc5","16eng6":"16strc6","r17eng":"r17mech","17·eng":"17·mech","17eng1":"17mech1","17eng2":"17mech2","17eng3":"17mech3","17eng4":"17mech4","17eng5":"17mech5","17eng6":"17mech6","17eng7":"17mech7","r17eng2":"r17mech2","17·eng2":"17·mech2","17eng21":"17mech21","17eng22":"17mech22","17eng23":"17mech23","17eng24":"17mech24","17eng25":"17mech25","17eng26":"17mech26","17eng27":"17mech27","17eng28":"17mech28","r18eng":"r18strc","18·eng":"18·strc","18eng1":"18strc1","18eng2":"18strc2","18eng3":"18strc3","18eng4":"18strc4","18eng5":"18strc5","18eng6":"18strc6","18eng7":"18strc7","r19eng":"r19mech","19·eng":"19·mech","19eng1":"19mech1","19eng2":"19mech2","19eng3":"19mech3","19eng4":"19mech4","19eng5":"19mech5","19eng6":"19mech6","19eng7":"19mech7","r19eng2":"r19mech2","19·eng2":"19·mech2","19eng21":"19mech21","19eng22":"19mech22","19eng23":"19mech23","19eng24":"19mech24","19eng25":"19mech25","19eng26":"19mech26","r20eng2":"r20cvl","20·eng2":"20·cvl","20eng21":"20cvl1","20eng22":"20cvl2","20eng23":"20cvl3","20eng24":"20cvl4","20eng25":"20cvl5","20eng26":"20cvl6","r21eng":"r21mech","21·eng":"21·mech","21eng1":"21mech1","21eng2":"21mech2","21eng3":"21mech3","21eng4":"21mech4","21eng5":"21mech5","21eng6":"21mech6","21eng7":"21mech7","r21eng2":"r21mech2","21·eng2":"21·mech2","21eng21":"21mech21","21eng22":"21mech22","21eng23":"21mech23","21eng24":"21mech24","21eng25":"21mech25","21eng26":"21mech26","21eng27":"21mech27","r23eng2":"r23cvl","23·eng2":"23·cvl","23eng21":"23cvl1","23eng22":"23cvl2","23eng23":"23cvl3","23eng24":"23cvl4","23eng25":"23cvl5","23eng26":"23cvl6","r23eng":"r23mech","23·eng":"23·mech","23eng1":"23mech1","23eng2":"23mech2","23eng3":"23mech3","23eng4":"23mech4","23eng5":"23mech5","23eng6":"23mech6","r24eng":"r24elec","24·eng":"24·elec","24eng1":"24elec1","24eng2":"24elec2","24eng3":"24elec3","24eng4":"24elec4","24eng5":"24elec5","24eng6":"24elec6","24eng7":"24elec7","r24eng3":"r24elec2","24·eng3":"24·elec2","24eng31":"24elec21","24eng32":"24elec22","24eng33":"24elec23","24eng34":"24elec24","24eng35":"24elec25","24eng36":"24elec26","24eng37":"24elec27","r24eng2":"r24strc","24·eng2":"24·strc","24eng21":"24strc1","24eng22":"24strc2","24eng23":"24strc3","24eng24":"24strc4","24eng25":"24strc5","24eng26":"24strc6","24eng27":"24strc7","24eng28":"24strc8","r25eng2":"r25mech","25·eng2":"25·mech","25eng21":"25mech1","25eng22":"25mech2","25eng23":"25mech3","25eng24":"25mech4","25eng25":"25mech5","25eng26":"25mech6","r25eng":"r25strc","25·eng":"25·strc","25eng1":"25strc1","25eng2":"25strc2","25eng3":"25strc3","25eng4":"25strc4","25eng5":"25strc5","25eng6":"25strc6","25eng7":"25strc7","25eng8":"25strc8","25eng9":"25strc9","r26eng":"r26elec","26·eng":"26·elec","26eng1":"26elec1","26eng2":"26elec2","26eng3":"26elec3","26eng4":"26elec4","26eng5":"26elec5","26eng6":"26elec6","26eng7":"26elec7","26eng8":"26elec8","26eng9":"26elec9","r26eng2":"r26strc","26·eng2":"26·strc","26eng21":"26strc1","26eng22":"26strc2","26eng23":"26strc3","26eng24":"26strc4","26eng25":"26strc5","26eng26":"26strc6","r28eng2":"r28elec","28·eng2":"28·elec","28eng21":"28elec1","28eng22":"28elec2","28eng23":"28elec3","28eng24":"28elec4","28eng25":"28elec5","28eng26":"28elec6","r28eng3":"r28elec2","28·eng3":"28·elec2","28eng31":"28elec21","28eng32":"28elec22","28eng33":"28elec23","28eng34":"28elec24","28eng35":"28elec25","28eng36":"28elec26","28eng37":"28elec27","r28eng4":"r28elec3","28·eng4":"28·elec3","28eng41":"28elec31","28eng42":"28elec32","28eng43":"28elec33","28eng44":"28elec34","28eng45":"28elec35","28eng46":"28elec36","28eng47":"28elec37","r28eng":"r28mech","28·eng":"28·mech","28eng1":"28mech1","28eng2":"28mech2","28eng3":"28mech3","28eng4":"28mech4","28eng5":"28mech5","28eng6":"28mech6","28eng7":"28mech7","r29eng":"r29mech","29·eng":"29·mech","29eng1":"29mech1","29eng2":"29mech2","29eng3":"29mech3","29eng4":"29mech4","29eng5":"29mech5","29eng6":"29mech6","29eng7":"29mech7","r29eng2":"r29mech2","29·eng2":"29·mech2","29eng21":"29mech21","29eng22":"29mech22","29eng23":"29mech23","29eng24":"29mech24","29eng25":"29mech25","29eng26":"29mech26","r31eng":"r31strc","31·eng":"31·strc","31eng1":"31strc1","31eng2":"31strc2","31eng3":"31strc3","31eng4":"31strc4","31eng5":"31strc5","r32eng":"r32elec","32·eng":"32·elec","32eng1":"32elec1","32eng2":"32elec2","32eng3":"32elec3","32eng4":"32elec4","32eng5":"32elec5","r32eng2":"r32elec2","32·eng2":"32·elec2","32eng21":"32elec21","32eng22":"32elec22","32eng23":"32elec23","32eng24":"32elec24","32eng25":"32elec25","32eng26":"32elec26","32eng27":"32elec27","32eng28":"32elec28","r33eng2":"r33mech","33·eng2":"33·mech","33eng21":"33mech1","33eng22":"33mech2","33eng23":"33mech3","33eng24":"33mech4","33eng25":"33mech5","33eng26":"33mech6","33eng27":"33mech7","r33eng3":"r33mech2","33·eng3":"33·mech2","33eng31":"33mech21","33eng32":"33mech22","33eng33":"33mech23","33eng34":"33mech24","33eng35":"33mech25","33eng36":"33mech26","33eng37":"33mech27","33eng38":"33mech28","r33eng4":"r33mech3","33·eng4":"33·mech3","33eng41":"33mech31","33eng42":"33mech32","33eng43":"33mech33","33eng44":"33mech34","33eng45":"33mech35","33eng46":"33mech36","33eng47":"33mech37","r33eng":"r33strc","33·eng":"33·strc","33eng1":"33strc1","33eng2":"33strc2","33eng3":"33strc3","33eng4":"33strc4","33eng5":"33strc5","33eng6":"33strc6","33eng7":"33strc7","33eng8":"33strc8","33eng9":"33strc9","r34eng2":"r34elec","34·eng2":"34·elec","34eng21":"34elec1","34eng22":"34elec2","34eng23":"34elec3","34eng24":"34elec4","34eng25":"34elec5","34eng26":"34elec6","r34eng":"r34mech","34·eng":"34·mech","34eng1":"34mech1","34eng2":"34mech2","34eng3":"34mech3","34eng4":"34mech4","34eng5":"34mech5","34eng6":"34mech6","34eng7":"34mech7","r36eng":"r36elec","36·eng":"36·elec","36eng1":"36elec1","36eng2":"36elec2","36eng3":"36elec3","36eng4":"36elec4","36eng5":"36elec5","36eng6":"36elec6","36eng7":"36elec7","r37eng":"r37elec","37·eng":"37·elec","37eng1":"37elec1","37eng2":"37elec2","37eng3":"37elec3","37eng4":"37elec4","37eng5":"37elec5","37eng6":"37elec6","r38eng":"r38mech","38·eng":"38·mech","38eng1":"38mech1","38eng2":"38mech2","38eng3":"38mech3","38eng4":"38mech4","38eng5":"38mech5","38eng6":"38mech6","r39eng":"r39comp2","39·eng":"39·comp2","39eng1":"39comp21","39eng2":"39comp22","39eng3":"39comp23","39eng4":"39comp24","39eng5":"39comp25","39eng6":"39comp26","r39eng2":"r39elec","39·eng2":"39·elec","39eng21":"39elec1","39eng22":"39elec2","39eng23":"39elec3","39eng24":"39elec4","39eng25":"39elec5","39eng26":"39elec6","39eng27":"39elec7","r40eng":"r40comp3","40·eng":"40·comp3","40eng1":"40comp31","40eng2":"40comp32","40eng3":"40comp33","40eng4":"40comp34","40eng5":"40comp35","r40eng2":"r40comp4","40·eng2":"40·comp4","40eng21":"40comp41","40eng22":"40comp42","40eng23":"40comp43","40eng24":"40comp44","40eng25":"40comp45","40eng26":"40comp46","r46eng":"r46comp2","46·eng":"46·comp2","46eng1":"46comp21","46eng2":"46comp22","46eng3":"46comp23","46eng4":"46comp24","46eng5":"46comp25","r48eng":"r48elec","48·eng":"48·elec","r49eng":"r49comp2","49·eng":"49·comp2","49eng1":"49comp21","49eng2":"49comp22","49eng3":"49comp23","49eng4":"49comp24"};
  const K=Object.keys(M).sort((a,b)=>b.length-a.length).map(k=>k.replace(/[.]/g,'\\.'));
  const RE=new RegExp('(?<![A-Za-z0-9_])('+K.join('|')+')(?![A-Za-z0-9_])','g'), tg=v=>String(v).replace(RE,(x,k)=>M[k]);
  const pd=JSON.parse(LS.getItem('pages:done')||'null'); if(pd&&typeof pd==='object'){ const o={}; Object.keys(pd).forEach(k=>{ o[tg(k)]=pd[k]; }); LS.setItem('pages:done',JSON.stringify(o)); }
  const ks=[]; for(let i=0;i<LS.length;i++){ const k=LS.key(i); if(k) ks.push(k); }
  const mv=[]; ks.forEach(k=>{ if(!/^(marks:|cards:|rand:|sq:|cert:|steps:|note:)/.test(k)&&k!=='ladder:lastFooting'&&k!=='ladder:furthest') return; const v=LS.getItem(k); if(v==null) return; const nk=tg(k), nv=tg(v); if(nk!==k||nv!==v) mv.push([k,nk,nv]); });
  mv.forEach(x=>{ if(x[1]!==x[0]) LS.removeItem(x[0]); }); mv.forEach(x=>{ LS.setItem(x[1],x[2]); });
  LS.setItem(F,String(Date.now())); }catch(e){} })();
/* 0.67.10 missing-footings tick move (Andrew passed 2026-11-14 15:49Z): new 9stat5, 9stat6 and 30q5 came in before Moves, so
   9stat5 -> 9stat7 and 30q5 -> 30q6 (questions 9·stat.5.1 -> 9·stat.7.1, standing 9·stat.6.k -> 9·stat.8.k), once, under ladder:mvFeet2. */
(function(){ const F='ladder:mvFeet2'; try{ if(LS.getItem(F)!=null) return; const M={"9stat5":"9stat7","30q5":"30q6","9·stat.5.1":"9·stat.7.1","9·stat.6.1":"9·stat.8.1","9·stat.6.2":"9·stat.8.2","9·stat.6.3":"9·stat.8.3","9·stat.6.4":"9·stat.8.4"};
  const K=Object.keys(M).sort((a,b)=>b.length-a.length).map(k=>k.replace(/[.]/g,'\\.'));
  const RE=new RegExp('(?<![A-Za-z0-9_·.])('+K.join('|')+')(?![A-Za-z0-9_·])','g'), tg=v=>String(v).replace(RE,(x,k)=>M[k]);
  const ks=[]; for(let i=0;i<LS.length;i++){ const k=LS.key(i); if(k) ks.push(k); }
  const mv=[]; ks.forEach(k=>{ if(!/^(marks:|rand:|sq:)/.test(k)&&k!=='ladder:lastFooting'&&k!=='ladder:furthest') return; const v=LS.getItem(k); if(v==null) return; const nk=/^sq:/.test(k)?tg(k):k, nv=tg(v); if(nk!==k||nv!==v) mv.push([k,nk,nv]); });
  mv.forEach(x=>{ if(x[1]!==x[0]) LS.removeItem(x[0]); }); mv.forEach(x=>{ LS.setItem(x[1],x[2]); });
  LS.setItem(F,String(Date.now())); }catch(e){} })();
/* 0.67.38 knot footing tick move (Andrew passed 2026-11-15 17:06Z): new 34p4 A Table of Prime Knots came in before Moves, so
   34p4 -> 34p5 (question 34p4.1 -> 34p5.1, standing 34p.5.k -> 34p.6.k), once, under ladder:mvFeet3. */
(function(){ const F='ladder:mvFeet3'; try{ if(LS.getItem(F)!=null) return; const M={"34p4":"34p5","34p4.1":"34p5.1","34p.5.1":"34p.6.1","34p.5.2":"34p.6.2","34p.5.3":"34p.6.3","34p.5.4":"34p.6.4","34p.5.5":"34p.6.5"};
  const K=Object.keys(M).sort((a,b)=>b.length-a.length).map(k=>k.replace(/[.]/g,'\\.'));
  const RE=new RegExp('(?<![A-Za-z0-9_·.])('+K.join('|')+')(?![A-Za-z0-9_·])','g'), tg=v=>String(v).replace(RE,(x,k)=>M[k]);
  const ks=[]; for(let i=0;i<LS.length;i++){ const k=LS.key(i); if(k) ks.push(k); }
  const mv=[]; ks.forEach(k=>{ if(!/^(marks:|rand:|sq:)/.test(k)&&k!=='ladder:lastFooting'&&k!=='ladder:furthest') return; const v=LS.getItem(k); if(v==null) return; const nk=/^sq:/.test(k)?tg(k):k, nv=tg(v); if(nk!==k||nv!==v) mv.push([k,nk,nv]); });
  mv.forEach(x=>{ if(x[1]!==x[0]) LS.removeItem(x[0]); }); mv.forEach(x=>{ LS.setItem(x[1],x[2]); });
  LS.setItem(F,String(Date.now())); }catch(e){} })();
/* 0.67.39 mRNA footing tick move (Andrew passed 2026-11-16 12:05Z): new 24bio6 A Message That Runs Out came in before Moves, so
   24bio6 -> 24bio7 (question 24·bio.6.1 -> 24·bio.7.1, standing 24·bio.7.k -> 24·bio.8.k), once, under ladder:mvFeet4. */
(function(){ const F='ladder:mvFeet4'; try{ if(LS.getItem(F)!=null) return; const M={"24bio6":"24bio7","24·bio.6.1":"24·bio.7.1","24·bio.7.1":"24·bio.8.1","24·bio.7.2":"24·bio.8.2","24·bio.7.3":"24·bio.8.3","24·bio.7.4":"24·bio.8.4","24·bio.7.5":"24·bio.8.5"};
  const K=Object.keys(M).sort((a,b)=>b.length-a.length).map(k=>k.replace(/[.]/g,'\\.'));
  const RE=new RegExp('(?<![A-Za-z0-9_·.])('+K.join('|')+')(?![A-Za-z0-9_·])','g'), tg=v=>String(v).replace(RE,(x,k)=>M[k]);
  const ks=[]; for(let i=0;i<LS.length;i++){ const k=LS.key(i); if(k) ks.push(k); }
  const mv=[]; ks.forEach(k=>{ if(!/^(marks:|rand:|sq:)/.test(k)&&k!=='ladder:lastFooting'&&k!=='ladder:furthest') return; const v=LS.getItem(k); if(v==null) return; const nk=/^sq:/.test(k)?tg(k):k, nv=tg(v); if(nk!==k||nv!==v) mv.push([k,nk,nv]); });
  mv.forEach(x=>{ if(x[1]!==x[0]) LS.removeItem(x[0]); }); mv.forEach(x=>{ LS.setItem(x[1],x[2]); });
  LS.setItem(F,String(Date.now())); }catch(e){} })();
/* 0.67.50 rung 0 split + 32bio7 tick move (Andrew passed 2026-11-18 16:21Z), once, under ladder:mvFeet5. Same rules as split0b/renum0.py and renum32bio.py:
   r00c -> r00d, 0c1-4 -> 0d1-4, 0c.N -> 0d.N; 0b3 -> 0b4, 0b4 -> 0b5, 0b5..0b11 -> 0c1..0c7 (r00b#0b5.. -> r00c#0c1..); standing 0b.4.2/3/4 -> 0c.4.1/0c.4.2/0b.4.2;
   32bio7 -> 32bio8, 32·bio.7.k -> 32·bio.8.k, 32·bio.8.k -> 32·bio.9.k. A climber who had passed the old 0b page has passed the new 0c page too. */
(function(){ const F='ladder:mvFeet5'; try{ if(LS.getItem(F)!=null) return;
  const LB='(?<![\\w#.\\-/&;~$])', c4=k=>'0c'+(+k-4);
  const RULES=[
    [/r00b\.html#0b(3|4)(?!\w)/g, (m,a)=>'r00b.html#0b'+(+a+1)], [/r00b#0b(3|4)(?!\w)/g, (m,a)=>'r00b#0b'+(+a+1)],
    [/r00b\.html#0b(5|6|7|8|9|10|11)(?!\w)/g, (m,a)=>'r00c.html#'+c4(a)], [/r00b#0b(5|6|7|8|9|10|11)(?!\w)/g, (m,a)=>'r00c#'+c4(a)],
    [/r00c\.html#0c([1-4])(?!\w)/g, (m,a)=>'r00d.html#0d'+a], [/r00c#0c([1-4])(?!\w)/g, (m,a)=>'r00d#0d'+a],
    [new RegExp(LB+'r00c(?!\\w)','g'), ()=>'r00d'],
    [new RegExp(LB+'0c(?=[1-4](?!\\w|\\.\\d{2})|\\.(?!\\d{2})|(?!\\w))','g'), ()=>'0d'],
    [new RegExp(LB+'0b\\.4\\.([234])(?!\\d)','g'), (m,a)=>({'2':'0c.4.1','3':'0c.4.2','4':'0b.4.2'})[a]],
    [new RegExp(LB+'0b(3|4|5|6|7|8|9|10|11)(?!\\w|\\.\\d{2})','g'), (m,a)=>(a==='3'||a==='4')?'0b'+(+a+1):c4(a)],
    [/32·bio\.8\.(?=\w)/g, ()=>'32·bio.9.'], [/32·bio\.7\.(?=\d)/g, ()=>'32·bio.8.'], [/(?<![\w#])32bio7(?!\w)/g, ()=>'32bio8'] ];
  const tg=v=>{ const prot=[]; let t=String(v); RULES.forEach(([re,f])=>{ t=t.replace(re,(...a)=>{ prot.push(f(...a)); return ''+(prot.length-1)+''; }); });
    while(t.indexOf('')>=0) t=t.replace(/(\d+)/g,(m,k)=>prot[+k]); return t; };
  const ks=[]; for(let i=0;i<LS.length;i++){ const k=LS.key(i); if(k) ks.push(k); }
  const mv=[]; ks.forEach(k=>{ if(!/^(marks:|rand:|sq:|steps:|cert:|note:|mg:)/.test(k)&&!/^(pages:done|cards:seen|ladder:lastFooting|ladder:furthest)$/.test(k)) return; const v=LS.getItem(k); if(v==null) return;
    const nk=/^(sq:|steps:|cert:|note:|mg:|marks:)/.test(k)?tg(k):k, nv=tg(v); if(nk!==k||nv!==v) mv.push([k,nk,nv]); });
  mv.forEach(x=>{ if(x[1]!==x[0]) LS.removeItem(x[0]); }); mv.forEach(x=>{ LS.setItem(x[1],x[2]); });
  /* marks are kept under the page title: the old 0b title splits into the new 0b and 0c pages */
  try{ const OK='marks:0b · The Same as Itself', o=JSON.parse(LS.getItem(OK)||'null'); if(o){ const b={}, c={};
    Object.keys(o).forEach(k=>{ (/(^|[^\w.])0c\d/.test(k)?c:b)[k]=o[k]; });
    const put=(key,obj)=>{ if(!Object.keys(obj).length) return; let cur={}; try{ cur=JSON.parse(LS.getItem(key)||'{}')||{}; }catch(e){} LS.setItem(key,JSON.stringify(Object.assign(obj,cur))); };
    put('marks:0b · What It Means to Be the Same',b); put('marks:0c · Chains and Swaps',c); LS.removeItem(OK); } }catch(e){}
  try{ const P=JSON.parse(LS.getItem('pages:done')||'null'); if(P&&P.r00b&&P.r00b.v&&!(P.r00c&&P.r00c.v)){ P.r00c=Object.assign({},P.r00b); LS.setItem('pages:done',JSON.stringify(P)); } }catch(e){}
  LS.setItem(F,String(Date.now())); }catch(e){} })();
/* new 2b "Why Gather?" letter move (Andrew 2026-11-27): rung 2's old steps 2b..2k are now 2c..2l (r02b -> r02c ... r02k -> r02l;
   2b7 -> 2c7, 2b.4.1 -> 2c.4.1), once, under ladder:mvFeet7, all letters at the same time so no chain forms. Same rules as
   reletter2b/scan.py + apply.py. It touches no 2·bio id, so its place before the petal move does not matter. Notes keep their
   own words: only a note's key moves. A climber who had passed the old 2b page has passed the new 2b page too. */
(function(){ const F='ladder:mvFeet7'; try{ if(LS.getItem(F)!=null) return;
  const LB='(?<![\\w#.\\-/&;~$·])', up=l=>String.fromCharCode(l.charCodeAt(0)+1);
  const RULES=[
    [/r02([b-k])(\.html)?#2\1(\d{1,2})(?!\w)/g, (m,l,h,n)=>'r02'+up(l)+(h||'')+'#2'+up(l)+n],
    [new RegExp(LB+'r02([b-k])(?![a-z0-9·])','g'), (m,l)=>'r02'+up(l)],
    [new RegExp(LB+'2([b-k])(?=\\d{1,2}(?!\\w|\\.\\d{2})|\\.\\d|\\.[a-z]{2}| · |(?![\\w·]))','g'), (m,l)=>'2'+up(l)] ];
  const tg=v=>{ const prot=[]; let t=String(v); RULES.forEach(([re,f])=>{ t=t.replace(re,(...a)=>{ prot.push(f(...a)); return '\u0001'+(prot.length-1)+'\u0002'; }); });
    return t.replace(/\u0001(\d+)\u0002/g,(m,k)=>prot[+k]); };
  const ks=[]; for(let i=0;i<LS.length;i++){ const k=LS.key(i); if(k) ks.push(k); }
  const mv=[]; ks.forEach(k=>{ if(!/^(marks:|rand:|sq:|steps:|cert:|note:|mg:)/.test(k)&&!/^(pages:done|cards:seen|ladder:lastFooting|ladder:furthest)$/.test(k)) return; const v=LS.getItem(k); if(v==null) return;
    const nk=/^(sq:|steps:|cert:|note:|mg:|marks:)/.test(k)?tg(k):k, nv=/^note:/.test(k)?v:tg(v); if(nk!==k||nv!==v) mv.push([k,nk,nv]); });
  mv.forEach(x=>{ if(x[1]!==x[0]) LS.removeItem(x[0]); }); mv.forEach(x=>{ LS.setItem(x[1],x[2]); });
  try{ const P=JSON.parse(LS.getItem('pages:done')||'null'); if(P&&P.r02c&&P.r02c.v&&!(P.r02b&&P.r02b.v)){ P.r02b=Object.assign({},P.r02c); LS.setItem('pages:done',JSON.stringify(P)); } }catch(e){}
  LS.setItem(F,String(Date.now())); }catch(e){} })();
/* learner-read fix (2026-12-01): 4bio7 A Chain of U's came after Moves, so it swaps places with 4bio6 Moves to Watch Out For
   (question 4·bio.6.1 <-> 4·bio.7.1), once, under ladder:mvFeet8. */
(function(){ const F='ladder:mvFeet8'; try{ if(LS.getItem(F)!=null) return; const M={"4bio6":"4bio7","4bio7":"4bio6","4·bio.6.1":"4·bio.7.1","4·bio.7.1":"4·bio.6.1"};
  const K=Object.keys(M).sort((a,b)=>b.length-a.length).map(k=>k.replace(/[.]/g,'\\.'));
  const RE=new RegExp('(?<![A-Za-z0-9_·.])('+K.join('|')+')(?![A-Za-z0-9_·])','g'), tg=v=>String(v).replace(RE,(x,k)=>M[k]);
  const ks=[]; for(let i=0;i<LS.length;i++){ const k=LS.key(i); if(k) ks.push(k); }
  const mv=[]; ks.forEach(k=>{ if(!/^(marks:|rand:|sq:)/.test(k)&&k!=='ladder:lastFooting'&&k!=='ladder:furthest') return; const v=LS.getItem(k); if(v==null) return; const nk=/^sq:/.test(k)?tg(k):k, nv=tg(v); if(nk!==k||nv!==v) mv.push([k,nk,nv]); });
  mv.forEach(x=>{ if(x[1]!==x[0]) LS.removeItem(x[0]); }); mv.forEach(x=>{ LS.setItem(x[1],x[2]); });
  LS.setItem(F,String(Date.now())); }catch(e){} })();
/* petal footing tick move (Andrew passed 2026-11-23 17:36Z): new 2bio5 Is a Petal a Leaf? came in before Moves, so
   2bio5 -> 2bio6 (question 2·bio.5.1 -> 2·bio.6.1, standing 2·bio.6.k -> 2·bio.7.k), once, under ladder:mvFeet6. Same rules as petal2bio/renum02bio.py. */
(function(){ const F='ladder:mvFeet6'; try{ if(LS.getItem(F)!=null) return; const M={"2bio5":"2bio6","2·bio.5.1":"2·bio.6.1","2·bio.6.1":"2·bio.7.1","2·bio.6.2":"2·bio.7.2","2·bio.6.3":"2·bio.7.3","2·bio.6.4":"2·bio.7.4","2·bio.6.5":"2·bio.7.5"};
  const K=Object.keys(M).sort((a,b)=>b.length-a.length).map(k=>k.replace(/[.]/g,'\\.'));
  const RE=new RegExp('(?<![A-Za-z0-9_·.])('+K.join('|')+')(?![A-Za-z0-9_·])','g'), tg=v=>String(v).replace(RE,(x,k)=>M[k]);
  const ks=[]; for(let i=0;i<LS.length;i++){ const k=LS.key(i); if(k) ks.push(k); }
  const mv=[]; ks.forEach(k=>{ if(!/^(marks:|rand:|sq:|steps:|cert:|note:|mg:)/.test(k)&&!/^(pages:done|cards:seen|ladder:lastFooting|ladder:furthest)$/.test(k)) return; const v=LS.getItem(k); if(v==null) return;
    const nk=/^(sq:|steps:|cert:|note:|mg:|marks:)/.test(k)?tg(k):k, nv=tg(v); if(nk!==k||nv!==v) mv.push([k,nk,nv]); });
  mv.forEach(x=>{ if(x[1]!==x[0]) LS.removeItem(x[0]); }); mv.forEach(x=>{ LS.setItem(x[1],x[2]); });
  LS.setItem(F,String(Date.now())); }catch(e){} })();
/* school footings tick move (drafted 2026-12-08): new 4stat5 Kinds and Amounts and new 28phys6 Two Metal Balls and a Wire came in
   before Moves, and 5chem12 One Element, Two Masses at the end, so the footings and question ids after them move up by one,
   once, under ladder:mvFeet9. Same rules as mvFeet6. */
(function(){ const F='ladder:mvFeet9'; try{ if(LS.getItem(F)!=null) return; const M={"4stat5":"4stat6","28phys6":"28phys7","28phys7":"28phys8","28phys8":"28phys9","4·stat.5.1":"4·stat.6.1","4·stat.6.1":"4·stat.7.1","4·stat.6.2":"4·stat.7.2","4·stat.6.3":"4·stat.7.3","4·stat.6.4":"4·stat.7.4","4·stat.6.5":"4·stat.7.5","5·chem.12.1":"5·chem.13.1","5·chem.12.2":"5·chem.13.2","5·chem.12.3":"5·chem.13.3","5·chem.12.4":"5·chem.13.4","28·phys.6.1":"28·phys.7.1","28·phys.7.1":"28·phys.8.1","28·phys.8.1":"28·phys.9.1","28·phys.9.1":"28·phys.10.1","28·phys.9.2":"28·phys.10.2","28·phys.9.3":"28·phys.10.3","28·phys.9.4":"28·phys.10.4","28·phys.9.5":"28·phys.10.5"};
  const K=Object.keys(M).sort((a,b)=>b.length-a.length).map(k=>k.replace(/[.]/g,'\\.'));
  const RE=new RegExp('(?<![A-Za-z0-9_·.])('+K.join('|')+')(?![A-Za-z0-9_·])','g'), tg=v=>String(v).replace(RE,(x,k)=>M[k]);
  const ks=[]; for(let i=0;i<LS.length;i++){ const k=LS.key(i); if(k) ks.push(k); }
  const mv=[]; ks.forEach(k=>{ if(!/^(marks:|rand:|sq:|steps:|cert:|note:|mg:)/.test(k)&&!/^(pages:done|cards:seen|ladder:lastFooting|ladder:furthest)$/.test(k)) return; const v=LS.getItem(k); if(v==null) return;
    const nk=/^(sq:|steps:|cert:|note:|mg:|marks:)/.test(k)?tg(k):k, nv=tg(v); if(nk!==k||nv!==v) mv.push([k,nk,nv]); });
  mv.forEach(x=>{ if(x[1]!==x[0]) LS.removeItem(x[0]); }); mv.forEach(x=>{ LS.setItem(x[1],x[2]); });
  LS.setItem(F,String(Date.now())); }catch(e){} })();

/* ---- roll (embeds) ---- */
/* roll: the roll-out for slide decks, and one frame for decks and pictures (embeds thread, Andrew 2026-11-20 05:13Z, passed 05:45Z).
   - A deck sits in one frame that fits the screen. Tap the bottom half to go on, the top half to go back
     (keys: down / space / page down on, up / page up back). Left and right keep their job: screens; on a deck's screen
     the screen arrows walk the deck first, so nothing is skipped.
   - One tap is one move. Worked lines (pre.lines, "TeX @@ reason") roll out a line a tap: the line joins the board,
     its new part lit, and its reason shows in the words below at the same moment. A hand-made slide whose maths has
     several rows (gathered / aligned) is shown a row a tap, its note cut at sentences and semicolons to go with the
     rows. The wording never changes: a note is only shown in parts.
   - The board keeps the working so far (earlier lines dimmed), so a bigger deck carries more on each slide.
   - Each row is typeset once, the first time it is shown. Nothing is cloned.
   - A picture (section.pic) gets the same frame: its parts as tabs on a narrow screen, the caption behind
     "how to read it", the drawing shrunk so the frame fits the screen.
   window.LadderRoll = { fromPre, fromSteps, mount, lines, deck, framePic, pics, fitAll, rowsOf, pieces } */
function brkTex(t){
  try{
    if(!t) return t;
    const BS=String.fromCharCode(92), TS=BS+';', AB=BS+'allowbreak ', NL=BS+'newline ';
    const REL=/^(?:=|<|>|\\(?:le|ge|lt|gt|leq|geq|ne|neq|approx|equiv|sim|simeq|cong|propto|to|mapsto|Rightarrow|Leftrightarrow|iff|implies|in|notin|subset|subseteq|leftrightarrow|rightarrow)(?![A-Za-z]))/;
    const close=(s,i)=>{ let d=0; for(let j=i;j<s.length;j++){ const c=s[j]; if(c===BS){ j++; continue; } if(c==='{') d++; else if(c==='}'){ d--; if(d===0) return j; } } return -1; };
    const words=c=>{ if(!/\S\s+\S/.test(c)) return null; const m=c.match(/\s*(?:\\.|\$[^$]*\$|\{[^{}]*\}|[^\s${}\\])+\s*/g); return (m&&m.length>1&&m.join('')===c)?m:null; };
    const cut=(s,inNew)=>{ const out=[]; let cur='', lr=0, pd=0, prev='start', punct=false;
      const push=()=>{ if(cur!=='') out.push(cur); cur=''; };
      for(let i=0;i<s.length;){
        const r=s.slice(i), top=lr===0;
        if(r.startsWith(BS+'text{')&&lr===0){ const j=close(s,i+5); if(j<0) return null; const w=words(s.slice(i+6,j));
          push(); if(w) w.forEach(x=>out.push(BS+'text{'+x+'}')); else out.push(s.slice(i,j+1)); i=j+1; prev='ord'; punct=false; continue; }
        const hc=(top&&!inNew)?/^\\htmlClass\{([a-z]+)\}\{/.exec(r):null;
        if(hc){ const o=i+hc[0].length-1, j=close(s,o); if(j<0) return null; const body=s.slice(o+1,j); const ps=cut(body,true);
          push(); if(ps&&ps.length>1) ps.forEach(x=>out.push(BS+'htmlClass{'+hc[1]+'}{'+x+'}')); else out.push(s.slice(i,j+1)); i=j+1; prev='ord'; punct=false; continue; }
        const c=s[i];
        if(c==='{'){ const j=close(s,i); if(j<0) return null; cur+=s.slice(i,j+1); i=j+1; prev='ord'; punct=false; continue; }
        if(c===BS){ const m=/^\\(?:[A-Za-z]+|.)/.exec(r); const tk=m?m[0]:c;
          if(tk===BS+'begin'&&top){ /* a matrix or other block is one unbreakable piece; the line may still break around it */
            let d=0, j=i, e=-1; const re=/\\(begin|end)\{[a-zA-Z*]+\}/g; re.lastIndex=i; let mm; while((mm=re.exec(s))){ if(mm[1]==='begin') d++; else if(--d===0){ e=mm.index+mm[0].length; break; } }
            if(e<0) return null; cur+=s.slice(i,e); i=e; prev='ord'; punct=false; continue; }
          if(tk===BS+'begin'||tk===BS+BS) return null;
          if(tk===BS+'allowbreak'){ push(); i+=tk.length; continue; }
          if(tk===BS+'left') lr++; else if(tk===BS+'right') lr--; else if(tk===BS+'{') pd++; else if(tk===BS+'}') pd=Math.max(0,pd-1);
          if(top&&(((tk===BS+'quad'||tk===BS+'qquad')&&pd===0)||(tk===BS+' '&&punct))){ cur+=tk; i+=tk.length; if(!/^\s*\\q?quad\s*\\blacksquare/.test(r)&&!(out.length===0&&/^(?:\s|\\q?quad|\\ )*$/.test(cur))){ push(); } punct=false; continue; }
          if(inNew&&top&&REL.test(r)){ cur+=tk+TS; push(); i+=tk.length; prev='rel'; punct=false; continue; }
          if(inNew&&top&&tk===BS+'pm'&&prev==='ord'){ push(); cur='{}'+tk; i+=tk.length; prev='bin'; continue; }
          cur+=tk; i+=tk.length; if(!/^\\[,;:! ]$/.test(tk)){ prev=/^\\(?:left|big|Big|bigg|Bigg|cdot|times)/.test(tk)?'open':'ord'; punct=false; } continue; }
        if(inNew&&top&&(c==='='||c==='<'||c==='>')){ cur+=c+TS; push(); i++; prev='rel'; punct=false; continue; }
        if(inNew&&top&&(c==='+'||c==='-'||c==='−')&&prev==='ord'){ push(); cur='{}'+c; i++; prev='bin'; punct=false; continue; }
        if(c==='('||c==='[') pd++; else if(c===')'||c===']') pd=Math.max(0,pd-1);
        cur+=c; i++; if(/\s/.test(c)){ if(top&&punct&&c===' '&&prev==='open'&&/,$/.test(cur.trim())){ push(); punct=false; } } else { punct=(c===','||c===';'||c===':'); if(c==='('||c==='['||c===','||c==='^'||c==='_') prev='open'; else prev='ord'; }
      }
      push(); return out.filter(x=>x.trim()!==''); };
    const END=/^\s*(?:\\q?quad)?\s*\\blacksquare\s*$/;
    const line=u=>{ const ps=cut(u,false); if(!ps||ps.length<2) return u; return ps.map((x,k)=>k===0?x:(END.test(x)?'':AB)+x).join(''); };
    const al=/^((?:\s|\\q?quad)*)\\begin\{aligned\}([\s\S]*)\\end\{aligned\}((?:\s|\\q?quad|\\blacksquare)*)$/.exec(t);
    if(al){ const rows=al[2].split(BS+BS).map(x=>x.trim()).filter(x=>x!=='');
      if(rows.length>1&&rows.every(x=>x[0]==='&'&&x.indexOf('&',1)<0&&!/\\begin\{/.test(x))) return rows.map((x,k)=>line((k===0?al[1]:'')+x.slice(1)+(k===rows.length-1?al[3]:''))).join(NL);
      return t; }
    const ga=/^((?:\s|\\q?quad)*)\\begin\{gathered\}([\s\S]*)\\end\{gathered\}((?:\s|\\q?quad|\\blacksquare)*)$/.exec(t);
    if(ga){ const rows=ga[2].split(BS+BS).map(x=>x.trim()).filter(x=>x!=='');
      if(rows.length>1&&rows.every(x=>x.indexOf('&')<0&&!/\\begin\{/.test(x))) return rows.map((x,k)=>line((k===0?ga[1]:'')+x+(k===rows.length-1?ga[3]:''))).join(NL);
      return t; }
    if(t.indexOf(BS+'newline')>=0&&t.indexOf(BS+'begin{')<0) return t.split(BS+'newline').map(line).join(NL);
    return line(t);
  }catch(e){ return t; }
}
/* fitRow: a row that still cannot fit after breaking (a matrix, a long fraction) is set smaller, down to 62%, instead of scrolling sideways */
/* fitting needs a width. A row or display in a part of the page not shown yet has none, a page can change its layout after the
   first fit, and widths measured before the maths fonts arrive are wrong. So every fitted piece is watched: it is fitted again
   when its width changes (0 to shown counts) and when fonts finish loading. */
const fitLive=new Map(); let fitTimer=0;
const fitWatch=(typeof ResizeObserver==='function')?new ResizeObserver(es=>es.forEach(e=>{ const el=e.target, w=Math.round(e.contentRect.width); if(!el.isConnected){ fitWatch.unobserve(el); fitLive.delete(el); return; } if(w>0&&Math.abs(w-(el._fitW||0))>1){ el._fitW=w; const f=fitLive.get(el); if(f){ try{ f(); }catch(x){} } } })):null;
function fitKeep(el,f){ const had=fitLive.has(el); fitLive.set(el,f); if(!had&&fitWatch) fitWatch.observe(el); }
try{ if(document.fonts&&document.fonts.addEventListener) document.fonts.addEventListener('loadingdone',()=>{ clearTimeout(fitTimer); fitTimer=setTimeout(()=>{ const todo=[]; fitLive.forEach((f,el)=>{ if(!el.isConnected){ fitLive.delete(el); if(fitWatch) fitWatch.unobserve(el); return; } const k=el.querySelector('.katex-display')||el; if(k.clientWidth>0&&k.scrollWidth>k.clientWidth+1) todo.push(f); }); todo.forEach(f=>{ try{ f(); }catch(e){} }); },80); }); }catch(e){}
/* fitRow: a row that still cannot fit after breaking (a matrix, a long fraction) is set smaller, down to 62%, instead of scrolling sideways */
function fitRow0(el){ let pc=100; el.style.fontSize=''; for(let i=0;i<4;i++){ const w=el.clientWidth, x=el.scrollWidth; if(w===0||x<=w+1||pc<=62) break; pc=Math.max(62,Math.floor(pc*(w-1)/x)); el.style.fontSize=pc+'%'; } }
function fitRow(el){ try{ fitKeep(el,()=>fitRow0(el)); fitRow0(el); }catch(e){} }
/* fitDisp: a display line too wide for its box is set again as lines that break (brkTex), centred, and only then made smaller */
function fitDisp(el,t){ try{ if(!window.katex||!el.querySelector('.katex-display')) return; el._fitT=t; el.classList.remove('texfit'); el.style.fontSize='';
    const KD={throwOnError:false,strict:false,trust:true};
    const go=()=>{ if(!el.isConnected||el._fitT!==t) return;
      if(el.classList.contains('texfit')){ if(el.clientWidth===0) return; el.classList.remove('texfit'); el.style.fontSize=''; katex.render(t,el,Object.assign({displayMode:true},KD)); }
      const d=el.querySelector('.katex-display'); if(!d||d.clientWidth===0||d.scrollWidth<=d.clientWidth+1) return;
      katex.render('\\displaystyle '+brkTex(String(t).replace(/^\s*\\displaystyle\s*/,'')).split('\\newline').join('\\newline\\displaystyle'),el,Object.assign({displayMode:false},KD));
      el.classList.add('texfit'); fitRow0(el); };
    fitKeep(el,go); go();
  }catch(e){} }
(function(){
'use strict';
const KO={throwOnError:false,strict:false,trust:true};
/* a step page opened as ?embed=pic shows only its picture, in the frame: this is how Techs Read and the Tech Deck show a technique's picture.
   In that mode the page keeps no record (nothing is written to storage) and its keys do not walk the ladder. */
const EMBED=/[?&]embed=pic\b/.test(location.search);
if(EMBED){ window.LADDER_EMBED='pic'; document.documentElement.classList.add('embed-pic');
  try{ Storage.prototype.setItem=function(){}; Storage.prototype.removeItem=function(){}; Storage.prototype.clear=function(){}; }catch(e){}
  addEventListener('keydown',e=>{ if(!/INPUT|SELECT|TEXTAREA|BUTTON/.test((e.target&&e.target.tagName)||'')) e.stopImmediatePropagation(); },true); }
function typeset(el,t){ if(window.katex){ try{ katex.render('\\displaystyle '+brkTex(t),el,Object.assign({},KO,{displayMode:false})); return; }catch(e){} } el.textContent=t; }
const WRONG=/\b(illegal|fake|tempting)\b|not allowed/i;

/* rows of a gathered / aligned / array block, cut at its top-level \\ */
function rowsOf(t){ t=String(t||'').trim();
  const m=t.match(/^\\begin\{(gathered|aligned)\}([\s\S]*)\\end\{\1\}$/); if(!m) return t?[t]:[];
  const env=m[1], body=m[2], out=[]; let br=0, env2=0, cur='';
  for(let i=0;i<body.length;i++){ const c=body[i];
    if(body.startsWith('\\begin{',i)) env2++; else if(body.startsWith('\\end{',i)) env2--;
    if(c==='\\'&&body[i+1]==='\\'&&!br&&!env2){ out.push(cur); cur=''; i++; continue; }
    if(c==='\\'&&i+1<body.length){ cur+=c+body[i+1]; i++; continue; }
    if(c==='{') br++; else if(c==='}') br--; cur+=c; }
  out.push(cur);
  const tr=s=>{ s=s.trim(); const m=s.match(/\\+$/); return m&&m[0].length%2?s+' ':s; }; /* a row that ends in a control space keeps it */
  const rows=out.map(tr).filter(Boolean).map(s=>env==='gathered'?s:tr(amp(s))).filter(Boolean);
  /* a row that cannot stand alone (\left with its \right on another row) keeps the block whole */
  const ok=s=>(s.match(/\\left\b/g)||[]).length===(s.match(/\\right\b/g)||[]).length&&bal(s);
  return rows.length&&rows.every(ok)&&(rows.length>1||env==='aligned')?rows:[t]; }
/* an aligned row on its own: the alignment marks go, and a second column (maths && its words) goes on the line below */
function amp(s){ let o='', k=0; for(let i=0;i<s.length;i++){ const c=s[i]; if(c==='\\'){ o+=c+(s[i+1]||''); i++; continue; } if(c==='&'){ k++; if(k>1&&k%2===0) o+='\\newline '; continue; } o+=c; } return o; }
function bal(s){ let d=0; for(let i=0;i<s.length;i++){ const c=s[i]; if(c==='\\'){ i++; continue; } if(c==='{') d++; else if(c==='}'){ d--; if(d<0) return false; } } return d===0; }

/* a note cut into pieces that join back to exactly the note */
function pieces(n,want){ n=String(n||''); if(want<2||!n.trim()) return [n];
  if(/<[a-z!\/]/i.test(n)) return [n]; /* a note that carries markup is shown whole */
  const cut=(s,re)=>{ const out=[]; let from=0, m; re.lastIndex=0; while((m=re.exec(s))){ const e=m.index+m[0].length; out.push(s.slice(from,e)); from=e; } out.push(s.slice(from)); return out.filter(x=>x.length); };
  let p=cut(n,/[.!?][”’")\]]?\s+(?=[A-Z0-9“‘"(¬∀∃ℝℕℤℚ])/g);
  p=p.flatMap(s=>cut(s,/;\s+/g)); /* sentences, then semicolons: the finest cut, grouped to the rows below */
  return p; }
function groups(arr,k){ const out=[]; for(let r=0;r<k;r++) out.push(arr.slice(Math.floor(r*arr.length/k),Math.floor((r+1)*arr.length/k))); return out; }

/* worked lines -> a roll */
function fromPre(pre){ const label=pre.dataset.label||'';
  const k=(pre.dataset.wrong!==undefined||/not allowed|illegal/i.test(label))?'wrong':(pre.dataset.k||'teal');
  const items=pre.textContent.split('\n').map(s=>s.trim()).filter(Boolean).map((line,i)=>{ const [t,n]=line.split('@@').map(s=>(s||'').trim()); return {rows:t?[t]:[],text:n||'',no:String(i+1),si:i}; });
  return {k,label,items}; }

/* hand-made slides ({k,kl,t,n}) -> a roll; a slide with several rows rolls out a row a tap */
function fromSteps(steps,opts){ opts=opts||{}; const items=[]; let first=null;
  steps.forEach((s,si)=>{ const k=(s.k&&(s.wrong||WRONG.test(s.kl||'')))?'wrong':(s.k||'teal'); if(!first) first=k;
    const rows=rowsOf(s.t), ps=pieces(s.n,rows.length), b=Math.max(1,Math.min(rows.length||1,ps.length));
    const rg=rows.length?groups(rows,b):[[]], pg=groups(ps,b);
    for(let j=0;j<b;j++) items.push({grp:j===0?(s.kl||''):null,k,si,rows:rg[j]||[],text:(pg[j]||[]).join(''),prior:pg.slice(0,j).map(g=>g.join('')).join('')}); });
  return {k:first||'teal',label:opts.title||'',items}; }

/* the frame */
/* set something smaller until it fits: the largest size from 72% up that fits, found by halving (a table re-wraps as it shrinks, so the height does not follow the size in a straight line);
   if 72% is not enough the thing keeps its full size, readable, and its box scrolls */
const ZMIN=0.72;
function zoomFit(set,fits,has){ set(''); if(!has||fits()) return 1; set(String(ZMIN)); if(!fits()){ set(''); return 0; } let lo=ZMIN, hi=1; for(let t=0;t<5;t++){ const m=(lo+hi)/2; set(m.toFixed(3)); if(fits()) lo=m; else hi=m; } set(lo.toFixed(3)); return lo; }
let active=null; const frames=new Set();
function words(el,t){ if(/<[a-z!\/]/i.test(t)) el.innerHTML=t; else el.innerHTML=t.replace(/&(?!(?:[a-z]+|#\d+|#x[0-9a-f]+);)/gi,'&amp;').replace(/</g,'&lt;'); }
/* a row too wide for the board (a long sentence set as maths cannot break) is set smaller until it fits, down to 60%; past that the row scrolls */
function squeeze(r){ if(!r.clientWidth) return; if(r.dataset.sqw===String(r.clientWidth)) return; r.style.fontSize=''; const k=r.clientWidth/r.scrollWidth; if(k<0.995){ r.style.fontSize=Math.max(0.6,k*0.97).toFixed(3)+'em'; } r.dataset.sqw=String(r.clientWidth); }
function mount(host,roll,opts){ opts=opts||{};
  try{ if(window.LadderNameItems) LadderNameItems(roll,host); }catch(e){} /* the letter-name pass may add to the items' words before anything is drawn */
  const el=document.createElement('div'); el.className='rl k-'+(roll.k||'teal'); el.tabIndex=0; el.setAttribute('role','group'); el.setAttribute('aria-roledescription','slides'); if(roll.label) el.setAttribute('aria-label',roll.label);
  el.innerHTML='<div class="rl-bar"><i></i></div><div class="rl-head"><span class="rl-lab"></span><span class="rl-pos"></span></div><div class="rl-board" aria-live="polite"></div><div class="rl-say" aria-live="polite"></div>'
    +'<div class="rl-tap up" aria-hidden="true">▲ tap above to go back</div><div class="rl-tap dn" aria-hidden="true">▼ tap below to go on</div>';
  const lab=el.querySelector('.rl-lab'), pos=el.querySelector('.rl-pos'), bar=el.querySelector('.rl-bar i'), board=el.querySelector('.rl-board'), say=el.querySelector('.rl-say');
  const up=el.querySelector('.rl-tap.up'), dn=el.querySelector('.rl-tap.dn');
  if(roll.label) lab.textContent=roll.label; else lab.innerHTML='&nbsp;';
  const N=roll.items.length, rowEls=[], grpEls=[];
  roll.items.forEach((it,j)=>{ if(it.grp){ const g=document.createElement('div'); g.className='rl-grp hid'; g.textContent=it.grp; board.appendChild(g); grpEls.push([j,g]); }
    rowEls[j]=it.rows.map(t=>{ const r=document.createElement('div'); r.className='rl-row hid'; r.dataset.t=t; board.appendChild(r); return r; }); });
  if(roll.stage){ board.classList.add('rl-stage'); board.appendChild(roll.stage); }
  let i=-1;
  function show(n,dir){ if(!N) return; n=Math.max(0,Math.min(N-1,n)); const moved=n!==i, was=i<0?-1:roll.items[i].si; i=n; const it=roll.items[i];
    el.className='rl'+(roll.stage?' rl-fig':'')+' k-'+(it.k||roll.k||'teal')+(i===0?' at-start':'')+(i===N-1?' at-end':'');
    rowEls.forEach((rs,j)=>rs.forEach(r=>{ const on=j<=i; r.classList.toggle('hid',!on); if(on&&!r.dataset.done){ typeset(r,r.dataset.t); r.dataset.done='1'; }
      r.classList.toggle('now',j===i); r.classList.toggle('past',j<i); r.classList.remove('fresh'); }));
    grpEls.forEach(([j,g])=>g.classList.toggle('hid',j>i));
    if(roll.stage) light(roll.stage,it.hl);
    rowEls.forEach((rs,j)=>{ if(j<=i) rs.forEach(squeeze); });
    if(moved&&dir>0) rowEls[i].forEach(r=>{ void r.offsetWidth; r.classList.add('fresh'); });
    say.innerHTML=''; if(it.no){ const no=document.createElement('span'); no.className='rl-no'; no.textContent=it.no+' of '+N; say.appendChild(no); }
    if(it.prior){ const o=document.createElement('span'); o.className='old'; words(o,it.prior); say.appendChild(o); }
    const c=document.createElement('span'); c.className='cur'+(moved?' fresh':''); words(c,it.text); say.appendChild(c);
    if(window.Rung&&Rung.renderAll) try{ Rung.renderAll(say); }catch(e){}
    say.classList.toggle('empty',!it.text&&!it.prior);
    pos.textContent=(i+1)+' / '+N; bar.style.width=((i+1)/N*100)+'%';
    const last=rowEls[i][rowEls[i].length-1]||(grpEls.find(x=>x[0]===i)||[])[1];
    if(last){ const want=last.offsetTop+last.offsetHeight-board.clientHeight+10; if(want>board.scrollTop) board.scrollTop=want; const top=(rowEls[i][0]||last).offsetTop-8; if(top<board.scrollTop) board.scrollTop=top; }
    if(roll.stage) stageFit(); /* after the words are in: the words pane takes its room from the stage */
    fold();
    if(opts.onshow&&it.si!==was) try{ opts.onshow(it.si); }catch(e){} }
  /* the board never scrolls inside (Andrew 2026-11-20 08:26Z): when the working so far is taller than the board, the earliest lines fold away under a mark,
     the lines of the current tap always stay; if those alone are too tall they are set smaller, down to 70% */
  function stageFit(){
      /* a drawing taller than its stage is set smaller until it fits, down to 72%; one that would have to go smaller keeps its size and the stage brings the lit part into view */
      { const bd0=roll.stage.parentElement; if(bd0){ bd0.style.overflowY=''; const fits0=()=>bd0.scrollHeight<=bd0.clientHeight+1; const zr=zoomFit(k=>{ roll.stage.style.zoom=k; },fits0,bd0.clientHeight);
          /* too tall even at the smallest size (Andrew 2026-11-20 19:10Z): when the lit part is small enough the drawing keeps its full size and the stage shows the lit part, with no scroll for the reader;
             when the whole drawing is lit, or the lit part is taller than the stage, the drawing is shown whole, as small as that takes (never below 40%) */
          if(zr===0&&bd0.clientHeight){ const L=[...roll.stage.querySelectorAll('.rl-lit')]; let t=1e9,bb=-1e9; L.forEach(x=>{ const r=x.getBoundingClientRect(); if(r.width||r.height){ t=Math.min(t,r.top); bb=Math.max(bb,r.bottom); } });
            let lo=0.4, hi=ZMIN; roll.stage.style.zoom=String(lo); for(let q=0;q<5;q++){ const m=(lo+hi)/2; roll.stage.style.zoom=m.toFixed(3); if(fits0()) lo=m; else hi=m; }
            if(lo>=0.6||!L.length||bb-t>bd0.clientHeight-44) roll.stage.style.zoom=lo.toFixed(3); /* nearly fits, or all of it is lit: whole */
            else { roll.stage.style.zoom=''; bd0.style.overflowY='hidden'; } } } }
      const bd=roll.stage.closest('.rl-board'); if(bd&&bd.scrollHeight>bd.clientHeight+4){ const L=[...roll.stage.querySelectorAll('.rl-lit')]; if(!L.length) bd.scrollTop=0; else { const B=bd.getBoundingClientRect(); let t=1e9,b=-1e9; L.forEach(x=>{ const r=x.getBoundingClientRect(); if(r.width||r.height){ t=Math.min(t,r.top); b=Math.max(b,r.bottom); } });
        if(t<1e9&&(t<B.top+30||b>B.bottom-4)) bd.scrollTop+=Math.round(t-B.top-34); } } }
  const more=document.createElement('div'); more.className='rl-more'; more.textContent='⋯'; more.hidden=true; more.setAttribute('aria-hidden','true'); if(!roll.stage) board.insertBefore(more,board.firstChild);
  function fold(){ if(roll.stage||i<0) return; const kids=[...board.children].filter(x=>x!==more); kids.forEach(x=>x.classList.remove('rl-gone')); more.hidden=true; board.style.fontSize='';
    if(!board.clientHeight||board.scrollHeight<=board.clientHeight+1) return;
    const keep=new Set(rowEls[i]); let g=null; grpEls.forEach(([j,x])=>{ if(j<=i) g=x; }); if(g&&roll.items[i].grp) keep.add(g); if(!keep.size&&g) keep.add(g);
    more.hidden=false;
    for(const x of kids){ if(keep.has(x)) break; if(x.classList.contains('hid')) continue; x.classList.add('rl-gone'); if(board.scrollHeight<=board.clientHeight+1) break; }
    if(!kids.some(x=>x.classList.contains('rl-gone'))) more.hidden=true;
    if(board.scrollHeight>board.clientHeight+1){ const k=Math.max(0.7,(board.clientHeight-16)/board.scrollHeight); board.style.fontSize=(1.12*k).toFixed(3)+'rem'; rowEls[i].forEach(r=>{ delete r.dataset.sqw; squeeze(r); }); }
    board.scrollTop=0; if(board.scrollHeight>board.clientHeight+1){ const last=rowEls[i][rowEls[i].length-1]; if(last){ const top=(rowEls[i][0]||last).offsetTop-8; board.scrollTop=top; } } }
  function next(){ flash(dn); if(i<N-1) show(i+1,1); else if(opts.onEnd) opts.onEnd(); }
  function back(){ flash(up); if(i>0) show(i-1,-1); else if(opts.onStart) opts.onStart(); }
  function flash(x){ x.classList.remove('flash'); void x.offsetWidth; x.classList.add('flash'); }
  let sx=0, sy=0, st=0;
  el.addEventListener('pointerdown',e=>{ sx=e.clientX; sy=e.clientY; st=Date.now(); active=api; });
  el.addEventListener('pointerup',e=>{ if(e.button>0) return; if(Math.hypot(e.clientX-sx,e.clientY-sy)>12||Date.now()-st>700) return;
    if(e.target.closest('a,button,input,select,textarea,summary')) return; const sel=window.getSelection&&getSelection(); if(sel&&String(sel).length) return;
    const r=el.getBoundingClientRect(); if(e.clientY<r.top+r.height/2) back(); else next(); });
  el.addEventListener('focus',()=>{ active=api; });
  const api={el,show,next,back,get i(){ return i; },get n(){ return N; },get slide(){ return i<0?0:roll.items[i].si; },toSlide(s){ const j=roll.items.findIndex(x=>x.si===s); if(j>=0) show(j,0); }};
  el.__roll=api; frames.add(el); host.appendChild(el); show(0,0); if(!active) active=api; return api; }
document.addEventListener('keydown',e=>{ if(e.defaultPrevented||e.altKey||e.ctrlKey||e.metaKey) return; if(!active||/INPUT|TEXTAREA|SELECT/.test(e.target.tagName)||e.target.isContentEditable||!active.el.isConnected||!active.el.getClientRects().length) return;
  if(document.querySelector('#desk.open,#stick,#agreebox:not([hidden])')||document.body.classList.contains('stickopen')||document.body.classList.contains('cardsopen')||document.body.classList.contains('toolpage')) return;
  if(e.key==='ArrowDown'||e.key==='PageDown'||(e.key===' '&&e.target===active.el)){ e.preventDefault(); active.next(); }
  else if(e.key==='ArrowUp'||e.key==='PageUp'){ e.preventDefault(); active.back(); } });

/* on a footing's screen the frame runs from where it stands down to the footing arrows */
function floorY(){ let b=window.innerHeight; const lb=document.getElementById('lbar'); if(lb&&lb.getClientRects().length) b=Math.min(b,lb.getBoundingClientRect().top);
  return b-92; /* the footing arrows and the screen arrows stand in the 80px above the bar; they tuck away and come back, so the frame never counts on their room */ }
const RO=typeof ResizeObserver==='function'?new ResizeObserver(()=>fitAll()):null;
function fitOne(el){ if(!el.isConnected){ frames.delete(el); return; } if(!el.getClientRects().length) return;
  if(EMBED){ const h=window.innerHeight+'px'; if(el.style.height!==h) el.style.height=h; if(el.__fit) el.__fit(); return; }
  if(el.closest('#desk,#stick,.dk-pane')||!document.body.classList.contains('sw')){ el.style.height=''; if(el.__fit) el.__fit(); return; }
  const top=el.getBoundingClientRect().top+window.scrollY; let h=Math.round(Math.max(300,Math.min(820,floorY()-top)));
  { /* whatever stands under the frame on the same screen (a letter-name line, a caption) keeps its room above the screen arrows */
    const host=el.closest('.sw-on'); if(host){ let last=null; for(let n=host.nextElementSibling;n;n=n.nextElementSibling){ if(n.classList.contains('sw-on')&&n.getClientRects().length) last=n; }
      if(last){ const cs=getComputedStyle(last); const under=Math.ceil(last.getBoundingClientRect().bottom+(parseFloat(cs.marginBottom)||0)-host.getBoundingClientRect().bottom); if(under>0&&under<=240) h=Math.max(300,h-under); if(RO&&!last.__rlro){ last.__rlro=1; RO.observe(last); } } } } /* 240: a dividend box under a worked line keeps its room too; it is watched because its words settle after the fonts load */
  if(el.parentElement&&el.parentElement.matches('figure.ghcell')){ const st=el.querySelector('.rl-figs'); if(st&&st.offsetHeight) h=Math.max(h,Math.min(820,st.offsetHeight+186)); } /* grid figures stand several to a screen: each frame is tall enough for its whole drawing and three lines of words */
  el.style.minHeight=h<340?h+'px':''; /* the style sheet holds a frame to 340px; a frame that makes room for a box under it may go to 300 */
  if(el.style.height!==h+'px') el.style.height=h+'px'; if(el.__fit) el.__fit();
  const r=el.__roll; if(r&&r.i>=0) r.show(r.i,0); }
let fitT=0; function fitAll(){ cancelAnimationFrame(fitT); fitT=requestAnimationFrame(()=>frames.forEach(fitOne)); }
addEventListener('resize',fitAll); addEventListener('orientationchange',fitAll);

/* on the site: worked lines and hand-made decks */
const swipe=d=>{ const S=window.LadderSwipe; if(S&&S.on&&S.on()){ if(d>0) S.adv(null); else S.ret(null); } };
const ENDS={onEnd:()=>swipe(1),onStart:()=>swipe(-1)};
function lines(pre){ const roll=fromPre(pre); if(!roll.items.length) return null; const host=document.createElement('div'); host.className='rl-host lines'; if(pre.dataset.label) host.dataset.label=pre.dataset.label;
  ['data-pid','data-collapsed','id'].forEach(a=>{ if(pre.hasAttribute(a)) host.setAttribute(a,pre.getAttribute(a)); });
  if(host.hasAttribute('data-collapsed')) host.dataset.addr='lines';
  pre.replaceWith(host); mount(host,roll,ENDS); return host; }
function deck(container,steps,opts){ opts=opts||{}; const eb=container.querySelector(':scope>.eyebrow');
  let title=(opts.title||(eb&&eb.textContent)||'').replace(/\s*·\s*←\s*→\s*keys work\s*$/i,'').replace(/^\s*the (slides|steps)\s*·\s*/i,'').replace(/\s*·\s*advance or return.*$/i,'').trim();
  if(/^the (slides|steps)$/i.test(title)) title='';
  if(eb) eb.remove(); container.classList.add('rl-deck');
  const r=mount(container,fromSteps(steps,{title}),Object.assign({onshow:opts.onshow?si=>opts.onshow(si,steps[si]):null},ENDS));
  return {container,show:k=>r.toSlide(Math.max(0,Math.min(steps.length-1,k))),get i(){ return r.slide; },roll:r}; }

/* the same frame round a picture (section.pic) */
function framePic(sec,opts){ opts=opts||{}; if(sec.dataset.rl) return sec.__pic; sec.dataset.rl='1';
  const eb=sec.querySelector(':scope>.eyebrow'), ebt=eb?eb.textContent.trim():'The picture';
  const wrap=sec.querySelector(':scope>.panels'), panels=[...(wrap||sec).querySelectorAll(':scope>.panel')];
  const parts=ebt.split(/\s+·\s+/); const title=parts.slice(1).join(' · ')||parts[0]||'The picture';
  const named=parts.slice(1).map(p=>{ const m=p.match(/^(left|right|top|bottom|above|below|first|second|then)\s*:\s*(.+)$/i); return m?m[2].split(',')[0].trim():null; }).filter(Boolean);
  const el=document.createElement('div'); el.className='rl rl-pic k-'+(opts.k||'ember');
  el.innerHTML='<div class="rl-head"><span class="rl-lab"></span><button type="button" class="rl-info" aria-expanded="false">how to read it</button></div><div class="rl-tabs" role="tablist"></div><div class="rl-body"></div><div class="rl-pager" hidden><button type="button" class="pv" aria-label="previous part">◀</button><span class="rl-dots"></span><button type="button" class="nx" aria-label="next part">▶</button></div><div class="rl-cap" hidden></div>';
  el.querySelector('.rl-lab').textContent=title;
  const tabs=el.querySelector('.rl-tabs'), body=el.querySelector('.rl-body'), cap=el.querySelector('.rl-cap'), info=el.querySelector('.rl-info');
  /* captions: the picture's own, and each part's */
  const own=[...sec.querySelectorAll(':scope>.cap')], per=panels.map(p=>[...p.querySelectorAll(':scope>.cap')]);
  own.concat(per.flat()).forEach(c=>c.remove());
  [...sec.childNodes].forEach(n=>{ if(n!==eb) body.appendChild(n); });
  let on=0; const multi=panels.length>1;
  if(multi) panels.forEach((p,j)=>{ const b=document.createElement('button'); b.type='button'; b.setAttribute('role','tab'); const lb=p.querySelector(':scope>.lbl'); let t=named.length===panels.length?named[j]:(lb&&lb.textContent.trim())||''; if(!t||t.length>34) t=named.length===panels.length?named[j].slice(0,32)+'…':String(j+1);
      b.textContent=t; b.onclick=()=>pick(j); tabs.appendChild(b); });
  else tabs.remove();
  const tabbed=()=>multi&&el.clientWidth<700;
  function pick(j){ on=j; lay(); }
  const lab=el.querySelector('.rl-lab'), full=parts.slice(1);
  function lay(){ const tb=tabbed(); el.classList.toggle('rl-tabbed',tb); lab.textContent=tb&&named.length===panels.length&&full.length===panels.length?full[on]:title; /* on a tab the heading is that part's own words */ if(multi){ tabs.hidden=!tb; panels.forEach((p,k)=>p.classList.toggle('rl-off',tb&&k!==on)); [...tabs.children].forEach((b,k)=>{ b.classList.toggle('on',k===on); b.setAttribute('aria-selected',String(k===on)); }); }
    cap.innerHTML=''; const cs=own.concat(multi&&tb?per[on]||[]:per.flat()); cs.forEach(c=>{ const p=document.createElement('p'); p.innerHTML=c.innerHTML; cap.appendChild(p); });
    if(!cs.length){ info.hidden=true; cap.hidden=true; info.setAttribute('aria-expanded','false'); } else info.hidden=false; fit(); }
  info.onclick=()=>{ const o=cap.hidden; cap.hidden=!o; info.setAttribute('aria-expanded',String(o)); };
  el.addEventListener('pointerdown',e=>{ if(!cap.hidden&&!e.target.closest('.rl-cap,.rl-info')){ cap.hidden=true; info.setAttribute('aria-expanded','false'); } });
  /* shrink the drawings so the body fits the frame; never below 42% of it: past that the body scrolls inside the frame */
  const drawn=()=>[...body.querySelectorAll('canvas,svg')].filter(c=>!c.closest('.katex,button,.rl-off,[hidden]')&&c.getClientRects().length&&c.getBoundingClientRect().height>90);
  /* a drawing is only made smaller if it keeps its shape when narrowed: one that holds its own height (drawn at a fixed size by its page) is put back and left alone */
  /* what the drawings cannot give back, the whole body gives: its parts are set smaller together until the body fits, down to 72%, and not at all if that is not enough (Andrew 2026-11-20 08:26Z: no scroll inside the frame where it can be helped) */
  function unzoom(){ [...body.children].forEach(c=>{ if(c.style.zoom) c.style.zoom=''; }); }
  /* a machine too tall even at the smallest size is dealt out in parts (Andrew 2026-11-20 19:10Z "I do want that"): its pieces, in their own order, fill one part of the frame
     after another, and a small bar under the body steps between the parts. A piece out of sight keeps its width (the same .rl-off the tabs use), so a drawing is not redrawn wrong. */
  const pager=el.querySelector('.rl-pager'), dots=pager.querySelector('.rl-dots'), pv=pager.querySelector('.pv'), nx=pager.querySelector('.nx'); let pages=null, pg=0, pk=1;
  function unpage(){ if(pages){ pages.forEach(P=>P.forEach(x=>x.classList.remove('rl-off'))); pages=null; } pager.hidden=true; el.classList.remove('rl-paged'); }
  function showPg(k){ if(!pages) return; pg=Math.max(0,Math.min(pages.length-1,k)); pages.forEach((P,j)=>P.forEach(x=>x.classList.toggle('rl-off',j!==pg))); dots.textContent=(pg+1)+' / '+pages.length; pv.disabled=pg===0; nx.disabled=pg===pages.length-1; body.scrollTop=0;
    /* each part at the largest size it fits by itself */ for(const k of [1,0.93,0.86,0.79,ZMIN]){ [...body.children].forEach(c=>{ c.style.zoom=k===1?'':String(k); }); if(k<=pk||body.scrollHeight<=body.clientHeight+1) break; }
    trim(); requestAnimationFrame(()=>requestAnimationFrame(trim)); }
  /* a drawing that comes up taller than it was measured (it redraws when it is shown) is narrowed until its part fits, never below half */
  function trim(){ if(!pages) return; const over=body.scrollHeight-body.clientHeight; if(over<=1) return; const live=drawn(); if(!live.length) return; const tall=live.reduce((a,c)=>a+c.getBoundingClientRect().height,0); if(!tall) return; const k=Math.max(0.5,(tall-over-2)/tall);
    live.forEach(c=>{ const w=c.getBoundingClientRect().width; c.style.maxWidth=Math.floor(w*k)+'px'; c.dataset.rlmw='1'; if(!c.style.marginInline) c.style.marginInline='auto'; }); }
  pv.onclick=()=>showPg(pg-1); nx.onclick=()=>showPg(pg+1);
  function paginate(){ body.querySelectorAll('[data-rlmw]').forEach(c=>{ c.style.maxWidth=''; delete c.dataset.rlmw; });
    const vis=x=>[...x.children].filter(c=>!c.matches('script,style,template')&&!c.classList.contains('rl-off')&&c.getClientRects().length);
    let items=vis(multi&&tabbed()?panels[on]:(panels.length===1?panels[0]:body));
    while(items.length===1&&!items[0].matches('canvas,svg,table,.tablewrap,.eqbox,.katex-display')&&vis(items[0]).length>1) items=vis(items[0]);
    if(items.length<2) return false;
    pager.hidden=false; el.classList.add('rl-paged'); const fits=()=>body.scrollHeight<=body.clientHeight+1;
    const deal=k=>{ [...body.children].forEach(c=>{ c.style.zoom=k===1?'':String(k); }); const Q=[[]]; items.forEach(x=>x.classList.add('rl-off'));
      for(const x of items){ x.classList.remove('rl-off'); if(Q[Q.length-1].length&&!fits()){ Q[Q.length-1].forEach(y=>y.classList.add('rl-off')); Q.push([]); } Q[Q.length-1].push(x); } return Q; };
    /* as few parts as the smallest size allows, then the largest size that still gives that few */
    const whole=Q=>Q.every((pp,j)=>{ Q.forEach((qq,i)=>qq.forEach(x=>x.classList.toggle('rl-off',i!==j))); return fits(); }); /* no part runs over by itself (one piece taller than the body) */
    /* a piece taller than the body even at the smallest size is opened into its own pieces, where it has any */
    const atom='canvas,svg,table,.tablewrap,.eqbox,.katex-display,button,input,select,label,p';
    for(let pass=0;pass<2;pass++){ [...body.children].forEach(c=>{ c.style.zoom=String(ZMIN); }); let opened=false; const next=[];
      for(const x of items){ items.forEach(y=>y.classList.toggle('rl-off',y!==x)); next.forEach(y=>y.classList.add('rl-off'));
        if(!fits()&&!x.matches(atom)&&vis(x).length>1){ const kids=vis(x); x.classList.remove('rl-off'); next.push(...kids); opened=true; } else next.push(x); }
      items.forEach(y=>y.classList.remove('rl-off')); next.forEach(y=>y.classList.remove('rl-off')); items=next; if(!opened) break; }
    const least=deal(ZMIN).length; let P=null; for(const k of [1,0.93,0.86,0.79,ZMIN]){ P=deal(k); pk=k; if(P.length<=least&&(k===ZMIN||whole(P))) break; }
    /* a small heading goes with what it heads */
    for(let j=0;j<P.length-1;j++){ while(P[j].length>1&&P[j][P[j].length-1].matches('.lbl,.lh,h3,h4,h5,h6,.eyebrow')) P[j+1].unshift(P[j].pop()); }
    pages=P; if(P.length<2){ unpage(); return false; } showPg(Math.min(pg,P.length-1)); return true; }
  function zf(){ unzoom(); if(!el.style.height) return; unpage(); const zr=zoomFit(k=>{ [...body.children].forEach(c=>{ if(k===''||(!c.classList.contains('rl-off')&&c.getClientRects().length)) c.style.zoom=k; }); },()=>body.scrollHeight<=body.clientHeight+1,body.clientHeight);
    if(zr===0) paginate();
    /* a machine that redraws itself after the change of size is looked at once more when it has settled */
    if(!zft){ zft=setTimeout(()=>{ zft=0; if(el.isConnected&&body.clientHeight&&body.scrollHeight>body.clientHeight+1){ zft=-1; zf(); zft=0; } },420); } }
  let zft=0;
  /* a machine that grows while it runs (a result box filling, a list getting longer) is fitted again when it has outgrown the body; at most six times in three seconds, so two sizes can never chase each other */
  let grT=0, grN=0, grAt=0; const grow=typeof ResizeObserver==='function'?new ResizeObserver(()=>{ clearTimeout(grT); grT=setTimeout(()=>{ if(!el.isConnected||!el.style.height||!body.clientHeight||body.scrollHeight<=body.clientHeight+1) return;
      if(pages){ trim(); if(body.scrollHeight<=body.clientHeight+1) return; }
      const now=Date.now(); if(now-grAt>3000){ grAt=now; grN=0; } if(grN++<6) zf(); },180); }):null;
  if(grow){ [...body.children].forEach(c=>grow.observe(c)); panels.forEach(p=>[...p.children].forEach(c=>grow.observe(c))); }
  function fit(){ unzoom(); unpage(); const cvs=drawn(); cvs.forEach(c=>{ if(c.dataset.rlmw){ c.style.maxWidth=''; delete c.dataset.rlmw; } }); if(!el.style.height) return; if(!cvs.length){ zf(); return; }
    let tries=0; const step=()=>{ const over=body.scrollHeight-body.clientHeight; if(over<=1) return; if(tries++>4){ zf(); return; } const live=drawn().filter(c=>!c.dataset.rlno); if(!live.length){ zf(); return; }
        const tall=live.reduce((a,c)=>a+c.getBoundingClientRect().height,0), floor=body.clientHeight*0.42; if(tall<=floor){ zf(); return; } const k=Math.max(floor/tall,(tall-over-2)/tall); if(k>=0.995){ zf(); return; }
        const was=live.map(c=>{ const r=c.getBoundingClientRect(); return [r.width,r.height]; });
        live.forEach((c,j)=>{ c.style.maxWidth=Math.floor(was[j][0]*k)+'px'; c.dataset.rlmw='1'; if(!c.style.marginInline) c.style.marginInline='auto'; });
        requestAnimationFrame(()=>requestAnimationFrame(()=>{ let undone=false; live.forEach((c,j)=>{ const r=c.getBoundingClientRect(); if(!r.width||!r.height||!was[j][1]) return;
            if(Math.abs(r.width/r.height-was[j][0]/was[j][1])>0.04*was[j][0]/was[j][1]){ c.style.maxWidth=''; delete c.dataset.rlmw; c.dataset.rlno='1'; undone=true; } });
          if(undone) tries=Math.max(0,tries-1); step(); })); };
    requestAnimationFrame(step); }
  if(eb) eb.remove(); sec.appendChild(el); frames.add(el); let lw=0; el.__fit=()=>{ if(multi&&tabbed()!==el.classList.contains('rl-tabbed')){ lay(); return; } const w=el.clientWidth+'x'+el.style.height; if(w!==lw){ lw=w; fit(); } };
  lay(); const api={el,pick,fit}; sec.__pic=api; return api; }
function pics(root){ let n=0; figs(root); (root||document).querySelectorAll('section.pic:not([data-rl])').forEach(s=>{ if(s.closest('#desk,#stick,.fvghost')) return; try{ framePic(s); n++; }catch(e){} }); if(EMBED) embed(); fitAll(); return n; }

/* a plain drawing (a graph figure, a grid, a diagram: nothing to tap or drag) gets the frame too. One that carries a story
   (data-story, a list of [words, what to light]) becomes slides: each slide lights its part of the drawing and dims the rest.
   What to light is a list of marks, any of which lights a part: a colour name (ember, teal, gold, plum, ink, muted, grid, moss, sand),
   a tag (line, polyline, polygon, path, rect, circle, text), ~words (a label holding those words), #n or #a-b (the nth part of the
   drawing, from 0), r2 / c3 / head (a table's row, column, heading); marks joined by + must all hold. No marks: the whole drawing. */
const partsOf=st=>{ const out=[]; st.querySelectorAll('svg').forEach(v=>{ if(v.closest('.katex')) return; const gh=v.classList.contains('ghsvg'); /* a grid figure keeps its drawing in one clipped group: its parts are the group's children */ [...v.children].forEach(c=>{ if(/^(defs|title|desc|style)$/i.test(c.tagName)) return; if(gh&&c.tagName.toLowerCase()==='g') [...c.children].forEach(d=>out.push(d)); else out.push(c); }); });
  st.querySelectorAll('table').forEach(t=>{ [...t.rows].forEach((tr,r)=>[...tr.cells].forEach((c,ci)=>{ c.dataset.rlr=String(r); c.dataset.rlc=String(ci+1); out.push(c); })); }); return out; };
function hit(el,idx,m){ return m.split('+').every(t=>{ t=t.trim(); if(!t) return true;
  if(t[0]==='~'){ return /^(text|td|th)$/i.test(el.tagName)&&el.textContent.indexOf(t.slice(1))>=0; }
  if(t[0]==='#'){ const q=t.slice(1).split('-').map(Number); return idx>=q[0]&&idx<=(q.length>1?q[1]:q[0]); }
  if(t==='head') return el.tagName==='TH'; if(/^r\d+$/.test(t)) return el.tagName==='TD'&&el.dataset.rlr===t.slice(1); if(/^c\d+$/.test(t)) return /^T[DH]$/.test(el.tagName)&&el.dataset.rlc===t.slice(1);
  if(/^(line|polyline|polygon|path|rect|circle|ellipse|text|g|image)$/.test(t)) return el.tagName.toLowerCase()===t;
  return (el.getAttribute('style')||'').indexOf('var(--'+t+')')>=0; }); }
function light(stage,hl){ const ps=stage.__parts||(stage.__parts=partsOf(stage)); const bySvg=new Map(); const all=!hl||!hl.length;
  ps.forEach(el=>{ const root=el.ownerSVGElement||el.closest('table'); const k=bySvg.get(root)||0; bySvg.set(root,k+1); const on=all||hl.some(m=>hit(el,k,m)); el.classList.toggle('rl-dim',!on); el.classList.toggle('rl-lit',on&&!all); }); }
function figFrame(box){ if(box.dataset.rl) return; box.dataset.rl='1'; let story=null; try{ story=JSON.parse(box.getAttribute('data-story')||'null'); }catch(e){}
  if(story&&story.length){ const stage=document.createElement('div'); stage.className='rl-figs'; [...box.childNodes].forEach(n=>stage.appendChild(n));
    box.classList.add('rl-host'); const r=mount(box,{k:'teal',label:box.dataset.label||'The figure',stage,items:story.map((x,si)=>({rows:[],text:x[0]||'',hl:x[1]||[],si}))},ENDS); return; }
  const el=document.createElement('div'); el.className='rl rl-pic rl-plain k-teal'; el.innerHTML='<div class="rl-head"><span class="rl-lab"></span></div><div class="rl-body"></div>'; el.querySelector('.rl-lab').textContent=box.dataset.label||'The figure';
  const body=el.querySelector('.rl-body'); [...box.childNodes].forEach(n=>body.appendChild(n)); box.appendChild(el); }
const FIGSEL='.gfigs,figure.ghcell,section.step div.circ,section.class div.circ';
function figs(root){ (root||document).querySelectorAll(FIGSEL).forEach(b=>{ if(b.dataset.rl||b.closest('#desk,#stick,.fvghost,.rl,.pic,.dk-pfpane')) return; try{ figFrame(b); }catch(e){} }); }

/* the picture button on a technique's card (Techs Read, Tech Deck): the pages that have a picture are listed by patch.py */
const PICS=new Set('inf51 r00c r01b r01c r01d r01e r01f r02c r02bio r02comp r02e r02f r02g r02h r02i r02j r02k r02stat r03a r03c r03comp r03d r03f r04b r04c r04comp r04crypt r04d r04e r04f r04g r04h r04i r04j r04k r04l r04stat r05b r05bio r05c r05cb2 r05chem r05d r05e r05eng r05f r05g r05h r05i r05j r05nav r05stat r06b r06c r06chem r06d r06e r06logi r06phys r06stat r07b r07c r07cb4 r07cb6 r07crypt r07d r07e r07econ r07f r07logi r07phys r07then r08a r08b r08c r08cb5 r08cb6 r08comp r08d r08e r08econ r08eng r08f r08g r08h r08i r08phys r08stat r09a r09b r09bio r09c r09cb4 r09chem r09crypt r09d r09e r09f r09g r09h r09phys r09stat r10a r10b r10bio r10c r10crypt r10d r10e r10econ r10f r10g r10logi r10phys r11a r11b r11c r11chem r11crypt r11d r11e r11econ r11f r12a r12b r12c r12comp r12d r12e r12econ r12eng r12phys r13a r13b r13c r13chem r13comp r13d r13e r13econ r13eng r13f r13g r13h r13i r13j r13k r13l r13m r13nav r13phys r13stat r14a r14b r14bio r14c r14chem r14d r14e r14econ r14f r14g r14h r14i r14logi r14phys r14stat r15a r15b r15c r15chem r15d r15e r15econ r15eng r15f r15g r15h r15i r15phys r15stat r16a r16b r16bio r16c r16cb12 r16d r16e r16econ r16eng r16f r16g r16h r16i r16k r16logi r16nav r16phys r16then r17a r17b r17bio r17c r17chem r17comp r17crypt r17d r17e r17f r17g r17h r17i r17j r17k r17phys r17stat r17then r18a r18b r18c r18cb13 r18cb16 r18chem r18d r18e r18econ r18eng r18f r18g r18h r18i r18j r18logi r18nav r18phys r19a r19b r19c r19chem r19d r19e r19eng r19f r20a r20b r20c r20cb19 r20cb8 r20cb9 r20chem r20d r20e r20f r20g r20h r20i r20j r20nav r20phys r21a r21b r21bio r21c r21cb18 r21cb20 r21d r21e r21eng r21f r21g r21h r21i r21j r21m r21p r21q r21r r22a r22chem r22comp r22crypt r22d r22econ r22logi r22nav r22now r22phys r22stat r23a r23d r23eng r23f r23nav r23phys r24b r24bio r24e r24eng r24k r24l r24m r24n r24now r24phys r24then r25cb7 r25chem r25econ r25eng r25now r26cb24 r26phys r26then r27cb24 r27chem r27crypt r27econ r27nav r27now r27phys r27then r28bio r28econ r28logi r28now r28phys r28then r29cb28 r29cb3 r29nav r29now r29phys r29then r29time r30bio r30comp r30econ r30logi r30nav r30now r30phys r30then r32c r32eng r32nav r32phys r34bio r34cb18 r34now r34phys'.split(' ')); /* 350 pages with a picture, listed by patch.py */
const escA=s=>String(s==null?'':s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
function picBtn(m){ if(!m||!m.file||!PICS.has(m.file)||EMBED) return ''; return '<button type="button" class="dk-pf dk-pic" data-pic="'+escA(m.file)+'" data-pid="'+escA(m.pid||'')+'" data-name="'+escA(m.name||'')+'" aria-expanded="false">picture</button>'; }
document.addEventListener('click',e=>{ const b=e.target.closest&&e.target.closest('.dk-pic'); if(!b) return; const card=b.closest('.dmv'); if(!card) return;
  let pane=card.querySelector(':scope>.dk-picpane'); if(!pane){ pane=document.createElement('div'); pane.className='dk-picpane'; pane.hidden=true; card.appendChild(pane); }
  const open=pane.hidden; pane.hidden=!open; b.setAttribute('aria-expanded',String(open)); b.classList.toggle('on',open); if(!open||pane.firstChild) return;
  const f=document.createElement('iframe'); f.title='the picture'+(b.dataset.name?': '+b.dataset.name:''); f.src=b.dataset.pic+'.html?embed=pic'+(b.dataset.pid?'&pid='+encodeURIComponent(b.dataset.pid):''); pane.appendChild(f); });
function embed(){ const pid=(location.search.match(/[?&]pid=([^&#]+)/)||[])[1]; let sec=null;
  if(pid){ try{ const p=document.querySelector('[data-pid="'+decodeURIComponent(pid).replace(/["\\]/g,'')+'"]'), st=p&&p.closest('section.step'); sec=st&&st.querySelector('section.pic'); }catch(e){} }
  sec=sec||document.querySelector('section.pic'); if(!sec) return; if(!sec.dataset.rl) try{ framePic(sec); }catch(e){}
  document.body.appendChild(sec); sec.classList.add('embed-on'); fitAll(); }

window.LadderRoll={fromPre,fromSteps,mount,lines,deck,framePic,pics,figs,light,fitAll,rowsOf,pieces,picBtn,hasPic:f=>PICS.has(f)};
})();
/* ---- end roll ---- */
(function(){
'use strict';
const KO={throwOnError:false,strict:false,trust:true};
/* brkTex: give a proof row places to break, so a long row wraps instead of scrolling sideways.
   KaTeX breaks an inline row only at top-level relations, operators and \allowbreak. So, at the top level and outside brackets:
   a \text{several words} becomes one \text per word; a break may fall after ", " "; " ": " and after \quad;
   an \htmlClass{c}{...} is cut the same way and after its relations and before its + and −, each piece keeping the class;
   an aligned block whose lines each start with one & becomes plain lines (\newline), each wrapping on its own. */
function tex(el,t,disp){ if(t==null) t=el.getAttribute('data-tex')||el.getAttribute('data-tex-inline')||el.textContent;
  if(window.katex){ try{ katex.render(t,el,Object.assign({},KO,{displayMode:!!disp})); if(disp) fitDisp(el,t); return; }catch(e){} } el.textContent=t; }
const ROLL=()=>!!window.LadderRoll&&!window.LADDER_DESK; /* embeds: the app rolls decks out; the desk keeps the page view */
const CS=()=>getComputedStyle(document.documentElement);
function col(n){ return CS().getPropertyValue(n.startsWith('--')?n:'--'+n).trim(); }

/* worked lines */
function buildLines(root){
  root.querySelectorAll('pre.lines').forEach(pre=>{
    if(ROLL()&&pre.dataset.k!=='check'&&pre.closest('section.step,section.class')&&!pre.closest('#desk,#stick,.dk-pfpane,.fvghost,.pic,.panel,.extra,[data-noroll]')&&pre.textContent.split('\n').filter(s=>s.trim()).length>1){ try{ if(LadderRoll.lines(pre)) return; }catch(e){} }
    const label=pre.dataset.label||'';
    /* a wrong proof (moves to watch out for, a move that fails) is always red, never the colour of a valid move */
    const k=(pre.dataset.wrong!==undefined||/not allowed|illegal/i.test(label))?'wrong':(pre.dataset.k||'teal');
    const brk=document.createElement('div'); brk.className='brk brk-'+k; if(label) brk.dataset.label=label;
    const rows=document.createElement('div'); rows.className='rows'; brk.appendChild(rows);
    pre.textContent.split('\n').map(s=>s.trim()).filter(Boolean).forEach(line=>{
      const [t,n]=line.split('@@').map(s=>(s||'').trim());
      const row=document.createElement('div'); row.className='row'+(/htmlClass\{new\}/.test(t)?' new':'');
      const m=document.createElement('div'); m.className='m'; m.setAttribute('data-tex',t);
      const nn=document.createElement('div'); nn.className='n'; nn.innerHTML=n||'';
      row.append(m,nn); rows.appendChild(row);
    });
    pre.replaceWith(brk);
  });
}
function renderAll(root){
  root=root||document;
  buildLines(root);
  root.querySelectorAll('[data-tex]').forEach(el=>{ if(el.closest('#desk')&&!el.closest('#dq')) return;
    /* a proof line renders inline in display style, so a long line breaks at its relations and operators instead of scrolling sideways */
    if(el.matches('.rows .row .m')){ tex(el,'\\displaystyle '+brkTex(el.getAttribute('data-tex')),false); fitRow(el); return; }
    tex(el,el.getAttribute('data-tex'),true); });
  root.querySelectorAll('[data-tex-inline]').forEach(el=>{ const t=el.getAttribute('data-tex-inline'); tex(el,el.matches('.givens>span')?brkTex(t):t,false); });
  root.querySelectorAll('.brkkey:empty').forEach(el=>el.innerHTML='<span class="ke">ember bar: this page’s trick</span><span class="kt">teal bar: a trick you have passed</span><span class="kp">dotted: a trick further up the ladder</span><span class="kw">red bar: a wrong proof, not allowed</span><span>orange in a line: the move being made · teal in a line: what is carried</span>');
}

/* slides: any number per page. container = <section class="slides"> (empty or with an eyebrow) */
let activeStepper=null;
function stepper(container,steps,opts){
  if(typeof container==='string') container=document.querySelector(container);
  opts=opts||{};
  if(ROLL()&&container&&!container.closest('#desk,#stick')&&steps&&steps.length){ try{ const R=LadderRoll.deck(container,steps,opts); (window.__steppers=window.__steppers||[]).push(R); return R; }catch(e){} } /* listed with the steppers so a #slide-N link still lands */
  if(!container.querySelector('.eyebrow')){ const e=document.createElement('div'); e.className='eyebrow'; e.textContent=opts.title||'The steps · advance or return, one at a time'; container.appendChild(e); }
  const sl=document.createElement('div'); sl.className='slide';
  const ctl=document.createElement('div'); ctl.className='ctl';
  ctl.innerHTML='<button class="b">← back</button><button class="f">next →</button><span class="m pos"></span><div class="dots"></div>';
  container.append(ctl,sl);
  const back=ctl.querySelector('.b'), next=ctl.querySelector('.f'), pos=ctl.querySelector('.pos'), dots=ctl.querySelector('.dots');
  let i=0;
  steps.forEach((s,k)=>{ const d=document.createElement('i'); d.tabIndex=0; d.setAttribute('role','button'); d.setAttribute('aria-label','step '+(k+1)); d.onclick=()=>show(k); d.onkeydown=e=>{ if(e.key==='Enter'||e.key===' ') show(k); }; dots.appendChild(d); });
  function show(k){ i=Math.max(0,Math.min(steps.length-1,k)); const s=steps[i];
    const sk=(s.k&&(s.wrong||/\b(illegal|fake|tempting)\b|not allowed/i.test(s.kl||'')))?'wrong':s.k;
    sl.className='slide'+(sk?' brk-'+sk:''); sl.innerHTML='';
    if(s.k){ const l=document.createElement('div'); l.className='brkl'; l.textContent=s.kl||''; sl.appendChild(l); }
    if(s.t){ const m=document.createElement('div'); m.className='math'; sl.appendChild(m); tex(m,s.t,true); }
    if(s.n){ const p=document.createElement('p'); p.className='note'; p.innerHTML=s.n; sl.appendChild(p); renderAll(p); }
    [...dots.children].forEach((d,j)=>d.classList.toggle('on',j===i)); back.disabled=i===0; next.disabled=i===steps.length-1; pos.textContent='';
    if(opts.onshow) opts.onshow(i,s); }
  const api={show,get i(){return i;},container};
  back.onclick=()=>{activeStepper=api; show(i-1);}; next.onclick=()=>{activeStepper=api; show(i+1);};
  container.addEventListener('pointerdown',()=>activeStepper=api);
  if(!activeStepper) activeStepper=api;
  (window.__steppers=window.__steppers||[]).push(api);
  show(0); return api;
}
document.addEventListener('keydown',e=>{ if(/INPUT|TEXTAREA|SELECT/.test(e.target.tagName)||!activeStepper) return; if(e.key==='ArrowRight') activeStepper.show(activeStepper.i+1); if(e.key==='ArrowLeft') activeStepper.show(activeStepper.i-1); });

/* a coordinate plane on a canvas, sharp on any screen, redrawn on theme change and resize.
   const P=Rung.plane(canvas,{x:[-5,5],y:[-5,5],grid:1,draw:(P)=>{ P.axes(); P.fn(x=>x*x,'--ember'); }}); P.redraw(); */
function plane(cv,o){
  o=Object.assign({x:[-5,5],y:[-5,5],grid:1,labels:true,aspect:1},o||{});
  const P={o}; let W=0,H=0,dpr=1; const c=cv.getContext('2d'); P.ctx=c;
  function size(){ dpr=window.devicePixelRatio||1; W=cv.clientWidth||cv.width; H=Math.round(W*(o.aspect||1)); cv.width=Math.round(W*dpr); cv.height=Math.round(H*dpr); cv.style.height=H+'px'; c.setTransform(dpr,0,0,dpr,0,0); P.W=W; P.H=H; }
  const pad=()=>o.labels?22:6;
  P.X=x=>pad()+(W-pad()-6)*(x-o.x[0])/(o.x[1]-o.x[0]);
  P.Y=y=>(H-pad())-(H-pad()-6)*(y-o.y[0])/(o.y[1]-o.y[0]);
  P.IX=px=>o.x[0]+(px-pad())*(o.x[1]-o.x[0])/(W-pad()-6);
  P.IY=py=>o.y[0]+((H-pad())-py)*(o.y[1]-o.y[0])/(H-pad()-6);
  P.col=n=>col(n);
  P.clear=()=>{ c.clearRect(0,0,W,H); c.fillStyle=col('--card'); c.fillRect(0,0,W,H); };
  P.axes=()=>{ const g=o.grid; c.lineWidth=1; c.strokeStyle=col('--grid'); c.beginPath();
    if(g){ for(let x=Math.ceil(o.x[0]/g)*g;x<=o.x[1]+1e-9;x+=g){ c.moveTo(P.X(x),P.Y(o.y[0])); c.lineTo(P.X(x),P.Y(o.y[1])); }
      for(let y=Math.ceil(o.y[0]/g)*g;y<=o.y[1]+1e-9;y+=g){ c.moveTo(P.X(o.x[0]),P.Y(y)); c.lineTo(P.X(o.x[1]),P.Y(y)); } }
    c.stroke(); c.strokeStyle=col('--muted'); c.lineWidth=1.3; c.beginPath();
    if(o.y[0]<=0&&o.y[1]>=0){ c.moveTo(P.X(o.x[0]),P.Y(0)); c.lineTo(P.X(o.x[1]),P.Y(0)); }
    if(o.x[0]<=0&&o.x[1]>=0){ c.moveTo(P.X(0),P.Y(o.y[0])); c.lineTo(P.X(0),P.Y(o.y[1])); } c.stroke();
    if(o.labels&&g){ c.fillStyle=col('--muted'); c.font='11px Nunito, system-ui, sans-serif'; c.textAlign='center'; const ly=Math.min(H-6,Math.max(12,P.Y(0)+14));
      const step=g*Math.max(1,Math.round((o.x[1]-o.x[0])/g/10));
      for(let x=Math.ceil(o.x[0]/step)*step;x<=o.x[1]+1e-9;x+=step){ if(Math.abs(x)<1e-9) continue; c.fillText(+x.toFixed(6),P.X(x),ly); }
      c.textAlign='right'; const lx=Math.max(20,Math.min(W-4,P.X(0)-5)); const stepy=g*Math.max(1,Math.round((o.y[1]-o.y[0])/g/10));
      for(let y=Math.ceil(o.y[0]/stepy)*stepy;y<=o.y[1]+1e-9;y+=stepy){ if(Math.abs(y)<1e-9) continue; c.fillText(+y.toFixed(6),lx,P.Y(y)+4); } } };
  P.fn=(f,color,w,dash)=>{ c.strokeStyle=col(color||'--ember'); c.lineWidth=w||2.4; c.setLineDash(dash||[]); c.beginPath(); let pen=false,py=null;
    for(let px=P.X(o.x[0]);px<=P.X(o.x[1]);px+=1){ let y; try{ y=f(P.IX(px)); }catch(e){ y=NaN; } const sy=P.Y(y);
      if(!isFinite(y)||Math.abs(sy)>H*20){ pen=false; continue; } if(pen&&py!==null&&Math.abs(sy-py)>H*1.5) pen=false;
      if(!pen){ c.moveTo(px,sy); pen=true; } else c.lineTo(px,sy); py=sy; }
    c.stroke(); c.setLineDash([]); };
  P.line=(x1,y1,x2,y2,color,w,dash)=>{ c.strokeStyle=col(color||'--ink'); c.lineWidth=w||1.6; c.setLineDash(dash||[]); c.beginPath(); c.moveTo(P.X(x1),P.Y(y1)); c.lineTo(P.X(x2),P.Y(y2)); c.stroke(); c.setLineDash([]); };
  P.poly=(pts,color,fill,w,close)=>{ c.beginPath(); pts.forEach(([x,y],i)=>i?c.lineTo(P.X(x),P.Y(y)):c.moveTo(P.X(x),P.Y(y))); if(close!==false) c.closePath(); if(fill){ c.fillStyle=fill.startsWith('--')?col(fill):fill; c.fill(); } if(color){ c.strokeStyle=col(color); c.lineWidth=w||1.8; c.stroke(); } };
  P.dot=(x,y,color,r)=>{ c.fillStyle=col(color||'--ember'); c.beginPath(); c.arc(P.X(x),P.Y(y),r||4.5,0,7); c.fill(); };
  P.circle=(x,y,rad,color,w,fill)=>{ c.beginPath(); c.ellipse(P.X(x),P.Y(y),Math.abs(P.X(x+rad)-P.X(x)),Math.abs(P.Y(y+rad)-P.Y(y)),0,0,7); if(fill){ c.fillStyle=fill.startsWith('--')?col(fill):fill; c.fill(); } if(color){ c.strokeStyle=col(color); c.lineWidth=w||1.8; c.stroke(); } };
  P.text=(s,x,y,color,align,size)=>{ c.fillStyle=col(color||'--ink'); c.font=(size||13)+'px Nunito, system-ui, sans-serif'; c.textAlign=align||'left'; c.fillText(s,P.X(x),P.Y(y)); };
  P.redraw=()=>{ if(!W) size(); P.clear(); if(o.draw) o.draw(P); };
  P.point=e=>{ const r=cv.getBoundingClientRect(); return {x:P.IX(e.clientX-r.left),y:P.IY(e.clientY-r.top),px:e.clientX-r.left,py:e.clientY-r.top}; };
  new ResizeObserver(()=>{ size(); P.redraw(); }).observe(cv);
  if(window.matchMedia) matchMedia('(prefers-color-scheme: dark)').addEventListener('change',()=>P.redraw());
  size(); return P;
}



/* question groups tick themselves; a page with every question ticked reports itself done to the ladder */
const PAGE=ladderPage();
function progress(){
  const boxes=[...document.querySelectorAll('.sayback')], box=document.querySelector('.themecert')||boxes[0];
  /* special challenges tick like questions; they are never needed for the step, only for the angel wings (Andrew, 2026-11-04) */
  const chs=[...document.querySelectorAll('.chq .chid')].filter(el=>!el.closest('#desk'));
  const CH={n:chs.length,d:chs.filter(el=>el.classList.contains('done')).length};
  if(box){
    const vars=boxes.flatMap(b=>[...b.querySelectorAll('.qid')]).filter(el=>/^(?:[^.\s]+\.\d+\.\d+|\d+[a-z]+\d+\.\d+)$/.test(el.textContent.trim()));
    boxes.flatMap(b=>[...b.querySelectorAll('.qid.auto')]).forEach(g=>{
      const id=g.textContent.trim(); const mine=vars.filter(v=>v.textContent.trim().startsWith(id+'.'));
      const full=mine.length>0&&mine.every(v=>v.classList.contains('done'));
      g.classList.toggle('done',full); const li=g.closest('li'); if(li) li.classList.toggle('complete',full);
    });
    /* optional questions (li.opt) are not needed to complete the page; they are needed for the rung's star */
    const req=vars.filter(v=>!v.closest('li.opt')), opt=vars.filter(v=>v.closest('li.opt'));
    const all=req.length>0&&req.every(v=>v.classList.contains('done'));
    const any=vars.some(v=>v.classList.contains('done'));
    const optAll=opt.every(v=>v.classList.contains('done'));
    const hasOpt=opt.length>0;
    certify(box,all);
    if(window.MarksSync&&MarksSync.reportPage) MarksSync.reportPage(PAGE,all,any,optAll,hasOpt,CH);
    else { try{ const m=JSON.parse(LS.getItem('pages:done')||'{}'); m[PAGE]={v:all,a:any,o:optAll,h:hasOpt,cn:CH.n,cd:CH.d,t:Date.now()}; LS.setItem('pages:done',JSON.stringify(m)); }catch(e){} }
  } else if(/^r\d\d[a-z]+$/.test(PAGE)&&!/concl$/.test(PAGE)&&document.querySelector('header.top .tags .tag')&&!document.querySelector('.qid')){
    /* a step with no questions (1a, from 2026-10-29) ticks itself once it has been read */
    if(window.MarksSync&&MarksSync.reportPage) MarksSync.reportPage(PAGE,true,true,true,false);
    else { try{ const m=JSON.parse(LS.getItem('pages:done')||'{}'); m[PAGE]={v:true,a:true,o:true,h:false,t:Date.now()}; LS.setItem('pages:done',JSON.stringify(m)); }catch(e){} }
  }
  placeHere();
  if(window.__barStats) window.__barStats();
  if(window.LadderSky&&LadderSky.histLinks) LadderSky.histLinks();
}
/* certification (Andrew, 2026-10-29): one kind, replacing quiz, test and exam. A gold button shows once the
   required questions (x.1 to x.3) are ticked; sat under a proctor it becomes a green check, sat on your own a gold star.
   The sitting itself (fresh questions from the randomizer) is not built yet; the record is cert:<page> = 'proctor' | 'self'. */
function certRead(key){ try{ return JSON.parse(LS.getItem('cert:'+(key||PAGE))||'null'); }catch(e){ return null; } }
const CERTTXT={rung:'This is the rung’s last step, so its measuring stick is the rung’s: one short sitting of fresh questions on the whole rung, drawn from its steps.',step:'The measuring stick is one short sitting of fresh questions on this step, drawn from its own pool.',floor:'The floor’s measuring stick is two fresh questions a rung, drawn from its rungs.'};
function certFill(w,key,open,what,sk){
  const rec=certRead(key);
  if(!open&&!rec){ w.innerHTML=''; w.hidden=true; return; }
  w.hidden=false;
  if(rec&&rec.by==='proctor'){ w.innerHTML='<span class="certdone proctor" title="measured under a proctor">✓ measured</span>'; return; }
  if(rec&&rec.by==='self'){ w.innerHTML='<span class="certdone self" title="measured on your own'+(rec.score?', '+rec.score:'')+'">★ measured</span>'; return; }
  w.innerHTML='<button type="button" class="certbtn">'+(what==='rung'?'the rung’s measuring stick':what==='floor'?'the floor’s measuring stick':'the measuring stick')+'</button><div class="certpanel" hidden><p>'+CERTTXT[what||'step']+' Pass with four in five right and it becomes a gold star.</p><p><button type="button" class="certgo">sit it now</button></p></div>';
  const b=w.querySelector('.certbtn'), p=w.querySelector('.certpanel'); b.onclick=e=>{ e.preventDefault(); e.stopPropagation(); p.hidden=!p.hidden; };
  w.querySelector('.certgo').onclick=e=>{ e.preventDefault(); e.stopPropagation(); if(window.LadderStick&&sk) LadderStick.sit(sk[0],sk[1],{done:()=>certFill(w,key,open,what,sk)}); };
}
window.LadderCert={read:certRead,fill:(el,key,open)=>{ if(!el) return; el.classList.add('certwrap'); const fm=String(key).match(/^floor(\d+)concl$/); certFill(el,key,open,'floor',fm?['floor',+fm[1]]:null); }};
/* the last in a series folds into the larger one (Andrew, 2026-10-29 18:32): a rung's last core step carries the rung's
   certification; the last step of a floor's last rung carries none, since the floor's certification covers it */
function certRole(){ const M=window.LADMAP; if(!M) return null;
  for(const [fl,rungs] of M) for(let i=0;i<rungs.length;i++){ const [r,core,annex]=rungs[i];
    if(core.length&&core[core.length-1][0]===PAGE) return i===rungs.length-1?'floor:'+fl:'rung';
    if(core.some(x=>x[0]===PAGE)||annex.some(x=>x[0]===PAGE)) return ''; }
  return null; }
function certify(box,all){
  let w=box.querySelector(':scope>.certwrap');
  if(!w){ w=document.createElement('div'); w.className='certwrap'; box.appendChild(w); }
  /* stalerec (2026-11-22): which stick a step carries comes from ladmap.js, as on the ladder's rows; the page's ladder-cert meta
     was written before steps were added (rung 0 split: 0c kept the rung's stick while the ladder gave it to 0d) and is only a fallback */
  let m=certRole();
  if(m==null){ m=(document.querySelector('meta[name="ladder-cert"]')||{}).content||'';
    if(!window.LADMAP&&!certify.asked){ certify.asked=true; const sc=document.createElement('script'); sc.src='ladmap.js'; sc.onload=()=>{ if(certRole()!=null) certify(box,all); }; document.head.appendChild(sc); } }
  if(/^floor:/.test(m)){ const n=m.split(':')[1]; w.hidden=!all;
    w.innerHTML=all?'<p class="certnote">This is the floor’s last step, so its measuring stick is the floor’s: <a href="floor'+n+'concl.html#cert">beside the floor conclusion</a>.</p>':''; return; }
  const rm=PAGE.match(/^r0*(\d+)/);
  certFill(w,PAGE,all,m==='rung'?'rung':'step',m==='rung'&&rm?['rung',+rm[1]]:['step',PAGE]);
}
/* on the ladder: beside each floor conclusion row, its certification (once the floor conclusion has opened) */
function floorCerts(){
  const rows=[...document.querySelectorAll('.rungs li.k-concl')].filter(li=>{ const a=li.querySelector('.t a'); return a&&/^floor\d+concl$/.test(hstem(a.getAttribute('href'))); });
  if(!rows.length) return;
  let pages={}; try{ pages=JSON.parse(LS.getItem('pages:done')||'{}')||{}; }catch(e){}
  rows.forEach(li=>{ const stem=hstem(li.querySelector('.t a').getAttribute('href'));
    let w=li.querySelector('.certrow'); if(!w){ w=document.createElement('a'); w.className='certrow'; w.href=stem+'.html#cert'; li.querySelector('.t').appendChild(w); }
    const rec=certRead(stem), open=!!(pages[stem]&&pages[stem].v);
    if(rec&&rec.by==='proctor'){ w.textContent='✓ measured'; w.className='certrow proctor'; }
    else if(rec&&rec.by==='self'){ w.textContent='★ measured'; w.className='certrow self'; }
    else if(open){ w.textContent='measuring stick'; w.className='certrow'; }
    else { w.textContent='measuring stick'; w.className='certrow wait'; w.title='opens once every step of the floor is ticked'; } });
}
/* on the ladder: a step row can be ticked only once its page reports every question ticked; integer rungs are self-report */
async function gateLadder(localOnly){
  const rows=[...document.querySelectorAll('li.autorow')];
  if(!rows.length) return;
  let pages={}; try{ pages=JSON.parse(LS.getItem('pages:done')||'{}')||{}; }catch(e){}
  if(!localOnly){ try{ if(window.MarksSync&&MarksSync.pages) pages=await MarksSync.pages(); }catch(e){} }
  rows.forEach(li=>{
    const a=li.querySelector('.t a'); if(!a) return;
    const stem=hstem(a.getAttribute('href'));
    li.classList.toggle('passed',!!(pages[stem]&&pages[stem].v));
    li.classList.toggle('started',!!(pages[stem]&&pages[stem].a));
    li.classList.toggle('starred',!!(pages[stem]&&pages[stem].v&&pages[stem].o!==false));
    li.classList.toggle('starcleared',!!(pages[stem]&&pages[stem].h&&pages[stem].o));
  });
  staleRecs(pages);
  /* integer rungs are opened by the button at the foot of the rung's own page ("open:<stem>");
     a rung ticked on the ladder under the old way still counts until its page says otherwise */
  const L=window.__ladderMarks;
  document.querySelectorAll('li.k-theory.built').forEach(li=>{
    const a=li.querySelector('.t a'); if(!a) return;
    const stem=hstem(a.getAttribute('href'));
    const r=pages['open:'+stem]; const lab=(li.querySelector(':scope>.n')||{}).textContent||'';
    li.classList.toggle('passed', r ? !!r.v : !!(L&&L.st['L:'+lab.trim()]));
  });
  placeHere();
}
/* stalerec (rung 0 award bug, 2026-11-22): a step's page report (pages:done) is written while its page is open, so it can
   predate footings added to the page since (the rung 0 split's new 0b3, newfeet, mvFeet2-5). The ladder then counted the step done
   (crown, fold, rung star) while its footing star showed questions still open. On the ladder, a step reported done whose understand
   questions are not all ticked under its present title is read from its page and reported afresh, as the page itself would report it.
   Only when this browser holds some of the step's ticks, so a device that has not synced a page's ticks never undoes another's report. */
const staleSeen=new Set();
function staleRecs(pages,tries){
  const U=window.LADDER_UND, W=window.LadderUnwrap;
  if(!U||!W||!W.report||!W.load){ tries=(tries||0)+1; if(tries<40) setTimeout(()=>staleRecs(pages,tries),250); return; }
  const todo=[];
  document.querySelectorAll('li.autorow').forEach(li=>{ const a=li.querySelector('.t a'); if(!a) return; const stem=hstem(a.getAttribute('href'));
    const p=pages[stem], u=U[stem]; if(!p||!p.v||!u||!u[1]||!u[1].length||staleSeen.has(stem)) return;
    let st=null; try{ st=JSON.parse(LS.getItem(titledKey('marks:',u[0]))||'null'); }catch(e){}
    if(!st||!Object.keys(st).some(k=>k.startsWith('q:')&&st[k])) return;
    if(u[1].every(([f,q])=>st['q:'+q])) return;
    staleSeen.add(stem); todo.push(stem); });
  if(!todo.length) return;
  Promise.all(todo.map(s=>W.load(s).then(info=>W.report(s,info)).catch(()=>{}))).then(()=>gateLadder(true));
}
function theoryHint(li){
  let h=li.querySelector('.lockhint'); if(h) return;
  h=document.createElement('span'); h.className='lockhint'; h.textContent=li.classList.contains('passed')?'open: you opened it at the foot of its page':'open the rung with the button at the foot of its page';
  (li.querySelector(':scope>.t')||li).appendChild(h); setTimeout(()=>h.remove(),2600);
}
function lockedHint(li){
  let h=li.querySelector('.lockhint'); if(h) return;
  h=document.createElement('span'); h.className='lockhint'; h.textContent=li.classList.contains('passed')?'ticked itself: every question on this page is ticked':'ticks itself when every question on this page is ticked';
  (li.querySelector(':scope>.t')||li).appendChild(h); setTimeout(()=>h.remove(),2600);
}


/* On the ladder, an integer rung's steps stay packed under it until the rung is ticked; ticking it unpacks them
   (a short staggered unfolding, skipped for reduced motion). Unticking packs them again. */
let openSeen=new Set(), openSeeded=true;
try{ const raw=LS.getItem('ladder:openSeen'); if(raw===null) openSeeded=false; else openSeen=new Set(JSON.parse(raw)||[]); }catch(e){}
function saveOpenSeen(){ try{ LS.setItem('ladder:openSeen',JSON.stringify([...openSeen])); }catch(e){} }
function packLadder(){
  /* the "open it at the foot" cue shows only on the lowest rung not yet opened (Andrew, 2026-10-31) */
  let lowest=Infinity;
  document.querySelectorAll('section.rung li.k-theory.built:not(.passed)').forEach(th=>{ const v=parseFloat(((th.querySelector(':scope>.n')||{}).textContent||'').trim()); if(!isNaN(v)&&v<lowest) lowest=v; });
  document.querySelectorAll('section.rung').forEach(sec=>{
    const th=sec.querySelector('li.k-theory.built'); if(!th) return;
    const subs=[...sec.querySelectorAll('ol.ladder>li')].filter(li=>li!==th);
    if(!subs.length) return;
    let cue=th.querySelector('.unpackcue');
    if(!cue){ cue=document.createElement('span'); cue.className='unpackcue'; (th.querySelector(':scope>.t')||th).appendChild(cue); }
    /* 0.3.15 (Andrew 21:57): the desk opens on the whole ladder, every rung unpacked */
    if(window.LADDER_DESK){ sec.classList.remove('packed'); cue.textContent=''; return; }
    const open=th.classList.contains('passed');
    const lab=((th.querySelector(':scope>.n')||{}).textContent||'').trim();
    if(open&&!openSeen.has(lab)){ openSeen.add(lab); saveOpenSeen(); if(openSeeded){ sec.classList.add('packed'); unpack(sec,true); } }
    if(!open){ sec.classList.add('packed'); cue.textContent=''; /* 0.3.34: no open button any more; a rung unpacks once its page is passed */ }
    else if(sec.classList.contains('packed')&&!sec.dataset.unpacking){ sec.classList.remove('packed'); cue.textContent=''; }
    else cue.textContent='';
    const built=subs.filter(li=>li.classList.contains('built'));
    /* STEM annexes are gifts: the crown needs the rest; finishing the annexes too puts a royal crown on the star */
    const ANNEX=['phys','chem','bio','comp','stat','now','econ','logi','eng','crypt','nav'].map(k=>'k-'+k);
    const isAnnex=li=>ANNEX.some(k=>li.classList.contains(k));
    const done=li=>li.classList.contains('passed')&&(!li.classList.contains('autorow')||li.classList.contains('starred'));
    built.forEach(li=>li.classList.toggle('annexrow',isAnnex(li)));
    const core=built.filter(li=>!isAnnex(li)), annex=built.filter(isAnnex);
    const complete=open&&core.length>0&&core.every(done);
    const royal=complete&&annex.length>0&&annex.every(done);
    sec.classList.toggle('complete',complete);
    sec.classList.toggle('royal',royal);
    if(complete) crown(sec,th,core,royal,annex);
    else { sec.classList.remove('folded','rfin','rfin-blue','rfin-gold','rfin-wings'); const c=th.querySelector(':scope>.rfin-line'); if(c) c.remove(); }
  });
}
/* a finished rung folds into a teal star and its emblem (the rung's claim in the marks it taught);
   the first time the ladder sees it finished, the folding plays; a small arrow opens it again */
function rfinTiers(){ let U=null; try{ U=window.__starUnits&&window.__starUnits(); }catch(e){} if(!U){ rfinTiers.k=(rfinTiers.k||0)+1; if(rfinTiers.k<40) setTimeout(rfinTiers,250); return; } rfinTiers.k=0;
  document.querySelectorAll('section.rung.rfin').forEach(sec=>{ const n=((sec.querySelector('li.k-theory>.n')||{}).textContent||'').trim(), r='rung '+n;
    const tier=U.wings.includes(r)?'wings':U.gold.includes(r)?'gold':'blue';
    sec.classList.remove('rfin-blue','rfin-gold','rfin-wings'); sec.classList.add('rfin-'+tier);
    const c=sec.querySelector('.rfin-line'); if(c) c.setAttribute('title',tier==='wings'?'finished: gold star with wings':tier==='gold'?'finished: gold star':'finished: blue star'); }); }
function crown(sec,th,built,royal,annex){ /* rfinish (Andrew 2026-11-13): the math line and the star earned: blue, gold, or gold with wings */
  const label=th.querySelector(':scope>.n').textContent.trim();
  if(!sec.classList.contains('rfin')) sec.classList.add('rfin','rfin-blue');
  clearTimeout(crown.tq); crown.tq=setTimeout(rfinTiers,0); /* the star counts are defined later in this file: colour the stars once they are */
  let c=th.querySelector(':scope>.rfin-line');
  if(!c){
    c=document.createElement('span'); c.className='rfin-line';
    c.innerHTML='<span class="rfin-badge"><span class="rfin-w">'+WINGS+'</span><span class="rfin-s">★</span></span><span class="rfin-m"></span><button type="button" class="rfin-o crownarrow"></button>';
    const m=c.querySelector('.rfin-m'), tex=th.getAttribute('data-emblem')||'';
    if(tex&&window.katex){ try{ katex.render(tex,m,{throwOnError:false,trust:true}); }catch(e){ m.textContent=tex; } } else m.textContent=tex;
    const arrow=c.querySelector('.rfin-o');
    arrow.addEventListener('click',e=>{ e.preventDefault(); e.stopPropagation(); sec.classList.toggle('folded'); arrow.textContent=sec.classList.contains('folded')?'▸':'▾'; arrow.setAttribute('aria-expanded',String(!sec.classList.contains('folded'))); });
    const nn=th.querySelector(':scope>.n'); th.insertBefore(c,nn?nn.nextSibling:th.firstChild);
    sec.classList.add('folded'); arrow.textContent='▸'; arrow.setAttribute('aria-expanded','false'); arrow.setAttribute('aria-label','open or fold the rung');
    const fit=()=>{ let f=1; m.style.fontSize=''; m.style.whiteSpace=''; while(m.scrollWidth>m.clientWidth+1&&f>.7){ f-=.04; m.style.fontSize=f+'rem'; } if(m.scrollWidth>m.clientWidth+1) m.style.whiteSpace='normal'; };
    requestAnimationFrame(fit); setTimeout(fit,700); if(document.fonts&&document.fonts.ready) document.fonts.ready.then(fit);
  }
  const L=window.__ladderMarks; const key='C:'+label;
  if(L&&!L.st[key]){
    L.st[key]=true; L.save(key);
    const calm=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;
    if(!calm){
      sec.classList.remove('folded'); sec.classList.add('crowning');
      built.forEach((li,i)=>{ li.style.animationDelay=((built.length-1-i)*90)+'ms'; li.classList.add('foldaway'); });
      setTimeout(()=>{ sec.classList.add('folded'); sec.classList.remove('crowning'); built.forEach(li=>{ li.classList.remove('foldaway'); li.style.animationDelay=''; }); c.classList.add('arrive'); setTimeout(()=>c.classList.remove('arrive'),1500); },built.length*90+520);
    }
  }
  const wrap=c.querySelector('.rfin-badge'); let rc=wrap&&wrap.querySelector('.royalcrown');
  if(royal&&wrap&&!rc){
    rc=document.createElement('span'); rc.className='royalcrown'; rc.textContent='\u{1F451}'; rc.setAttribute('aria-label','royal crown: every annex finished too'); rc.title='every annex finished too';
    wrap.appendChild(rc);
    const rkey='R:'+label;
    if(L&&!L.st[rkey]){ L.st[rkey]=true; L.save(rkey); const calm=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches; if(!calm){ rc.classList.add('drop'); setTimeout(()=>rc.classList.remove('drop'),2600); } }
  } else if(!royal&&rc) rc.remove();
  /* annex crown jewels (Andrew 2026-11-15 05:19Z): passed annexes earn the crown; an annex with its gold star, wings and crosswalk x too sets a purple jewel in it */
  let jw=wrap&&wrap.querySelector('.rc-jw'); const jn=royal?jewels(annex||[]):0;
  if(jn&&wrap){ if(!jw){ jw=document.createElement('span'); jw.className='rc-jw'; wrap.appendChild(jw); }
    if(+jw.dataset.n!==jn){ jw.dataset.n=jn; const sz=Math.min(.13,.8/jn).toFixed(3); jw.innerHTML=('<i style="width:'+sz+'rem;height:'+sz+'rem"></i>').repeat(jn);
      const all=jn===(annex||[]).length; jw.title=jn+' of '+(annex||[]).length+' annexes with every mark'+(all?': all of them':''); jw.setAttribute('aria-label',jw.title); if(rc) rc.title='every annex passed; '+jw.title; } }
  else if(jw) jw.remove();
}
function jewels(annex){ let P={}, X={}; try{ P=JSON.parse(LS.getItem('pages:done')||'{}')||{}; X=JSON.parse(LS.getItem('cards:x')||'{}')||{}; }catch(e){}
  const CMx=window.LADDER_CARDMAP||{};
  return annex.filter(li=>{ const a=li.querySelector('.t a'); const s=a?hstem(a.getAttribute('href')):''; if(!s) return false; const p=P[s]||{};
    const gold=!!certRead(s), wings=!(+p.cn)||(+p.cd||0)>=(+p.cn), x=!(CMx[s]&&CMx[s][2]>0)||!!X[s];
    return !!p.v&&gold&&wings&&x; }).length; }
function unpack(sec,animate){
  if(!sec) return;
  const th=sec.querySelector('li.k-theory'); const subs=[...sec.querySelectorAll('ol.ladder>li')].filter(li=>li!==th);
  const calm=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;
  sec.classList.remove('packed'); const cue=th&&th.querySelector('.unpackcue'); if(cue) cue.textContent='';
  if(!animate||calm) return;
  sec.dataset.unpacking='1';
  subs.forEach((li,i)=>{ li.classList.remove('unfold'); void li.offsetWidth; li.style.animationDelay=(i*110)+'ms'; li.classList.add('unfold'); });
  if(th){ th.classList.remove('popped'); void th.offsetWidth; th.classList.add('popped'); }
  setTimeout(()=>{ delete sec.dataset.unpacking; subs.forEach(li=>{ li.classList.remove('unfold'); li.style.animationDelay=''; }); },subs.length*110+900);
}

/* "you are here": on the ladder, the first built row not yet ticked; on a page, the first question not yet ticked.
   It moves as marks change (here, or synced in from another device). The same marks will drive the unlocks. */
function placeHere(){
  packLadder(); ladderStats();
  document.querySelectorAll('.here').forEach(h=>h.remove());
  document.querySelectorAll('.pagedone').forEach(h=>h.remove());
  const tag=(text,cls)=>{ const h=document.createElement('span'); h.className='here'+(cls?' '+cls:''); h.textContent=text; return h; };
  const rows=[...document.querySelectorAll('li.built')].filter(li=>li.querySelector(':scope>.n')&&!li.closest('.firstrun')) /* 0.3.23: the first-run rows below floor 1 are never ticked */;
  if(rows.length){
    const done=li=>li.classList.contains('passed');
    const first=rows.findIndex(li=>!done(li));
    if(first<0) return;
    rows.forEach((li,i)=>{
      if(done(li)) return;
      const jumped=i>first&&(done(rows[i-1])||li.classList.contains('started'));
      if(i===first) (li.querySelector(':scope>.t')||li).appendChild(tag('you are here'));
      else if(jumped) (li.querySelector(':scope>.t')||li).appendChild(tag('you are also here','also'));
    });
    return;
  }
  const qs=[...document.querySelectorAll('.qid')].filter(el=>!el.closest('#desk')&&/^(?:[^.\s]+\.\d+\.\d+|\d+[a-z]+\d+\.\d+)$/.test(el.textContent.trim()));
  if(!qs.length) return;
  const dn=el=>el.classList.contains('done');
  const first=qs.findIndex(el=>!dn(el));
  if(first<0) return; /* todo16 (Andrew 2026-11-16 11:32Z): no "every question on this page is ticked" badge anywhere */
  /* qslide (Andrew 2026-11-14 17:40Z): no "you are here" tag beside a page's question any more */
}

/* marks: click a question number or a ladder row number to toggle ✓; mirrored to the artifact's record by sync.js */
/* 0.3.28: titles went to title case, so a record kept under the old title (same words, other case) carries over once */
/* 0.3.153: renamed page titles carry their record over once (new title: old title) */
const TITLE_WAS={"Finding Your Vectors":"Finding Your Arrows","Vectors Add and Stretch, and Have Dimension":"Arrows Add and Stretch, and Have Dimension","The Vectors a Map Only Stretches":"The Arrows a Map Only Stretches","Measuring Sticks for Vectors":"Measuring Sticks for Arrows","Functions Are Vectors With Lengths and Angles":"Functions Are Arrows With Lengths and Angles","7a · Results Revisited":"7a · Deduction Revisited"};
let tkC=null;
function titledKey(prefix,title){ const k=prefix+title; try{ if(LS.getItem(k)!=null) return k; const lk=k.toLowerCase();
    if(!tkC||tkC.v!==window.__lsVer){ const m={}; for(let i=0;i<LS.length;i++){ const o=LS.key(i); if(o){ const l=o.toLowerCase(); (m[l]=m[l]||[]).push(o); } } tkC={v:window.__lsVer,m}; }
    let o=(tkC.m[lk]||[]).find(x=>x!==k); if(!o&&TITLE_WAS[title]){ o=(tkC.m[(prefix+TITLE_WAS[title]).toLowerCase()]||[])[0]; } if(o){ const v=LS.getItem(o); if(v!=null){ LS.setItem(k,v); } } }catch(e){} return k; }
window.__titledKey=titledKey;
function holdMenu(el,open){ let t=null, x0=0, y0=0; const clear=()=>{ if(t){ clearTimeout(t); t=null; } };
  el.addEventListener('pointerdown',e=>{ if(e.button>0) return; x0=e.clientX; y0=e.clientY; el.__held=false; clear(); t=setTimeout(()=>{ t=null; el.__held=true; try{ navigator.vibrate&&navigator.vibrate(12); }catch(x){} open(); },480); });
  el.addEventListener('pointermove',e=>{ if(t&&Math.hypot(e.clientX-x0,e.clientY-y0)>10) clear(); });
  ['pointerup','pointercancel','pointerleave'].forEach(k=>el.addEventListener(k,clear));
  el.addEventListener('contextmenu',e=>{ e.preventDefault(); e.stopPropagation(); if(el.__held) return; el.__held=true; open(); setTimeout(()=>{ el.__held=false; },400); }); }
function marks(){
  const KEY=titledKey('marks:',document.title||location.pathname);
  let st={}; try{ st=JSON.parse(LS.getItem(KEY)||'{}'); }catch(e){ st={}; }
  /* rung 1's steps moved one letter on (2026-10-25: the boxes page became 1a): carry old marks across */
  const RL=(PAGE.match(/^r01([a-h])$/)||[])[1]; const OLD=RL?'1'+RL:null, NEW=RL?'1'+String.fromCharCode(RL.charCodeAt(0)+1):null;
  /* 0.3.65: footings 38phys9-15 were added, so 38·phys's standing questions moved from 9.k to 16.k: carry old ticks across */
  /* 2026-12-01: the gap builds (0.76.4 on) added footings to 172 annex pages, so their standing questions moved on (6·phys.9.k to 10.k and so on): carry old ticks across */
  const MV=({r38phys:[['c:38·phys.9.','c:38·phys.16.']],r43cb19:[['c:43·cb19.6.','c:43·cb19.8.']],r00crypt:[['c:0·crypt.5.','c:0·crypt.6.']],r01crypt:[['c:1·crypt.10.','c:1·crypt.11.']],r01phys:[['c:1·phys.8.','c:1·phys.9.']],r02bio:[['c:2·bio.7.','c:2·bio.8.']],r02crypt:[['c:2·crypt.12.','c:2·crypt.13.']],r03comp:[['c:3·comp.7.','c:3·comp.8.']],r03crypt:[['c:3·crypt.10.','c:3·crypt.11.']],r04bio:[['c:4·bio.7.','c:4·bio.8.']],r04comp:[['c:4·comp.11.','c:4·comp.10.']],r05bio:[['c:5·bio.9.','c:5·bio.10.']],r05chem:[['c:5·chem.10.','c:5·chem.12.']],r05crypt:[['c:5·crypt.12.','c:5·crypt.13.']],r05econ2:[['c:5·econ2.7.','c:5·econ2.8.']],r05eng:[['c:5·eng.7.','c:5·eng.8.']],r05nav:[['c:5·nav.8.','c:5·nav.9.']],r05stat:[['c:5·stat.6.','c:5·stat.7.']],r06bio:[['c:6·bio.7.','c:6·bio.8.']],r06chem:[['c:6·chem.7.','c:6·chem.11.']],r06phys:[['c:6·phys.9.','c:6·phys.10.']],r07logi:[['c:7·logi.7.','c:7·logi.8.']],r07phys:[['c:7·phys.9.','c:7·phys.10.']],r08comp:[['c:8·comp.10.','c:8·comp.11.'],['c:8·comp.9.','c:8·comp.11.']],r08eng:[['c:8·eng.6.','c:8·eng.7.']],r08phys:[['c:8·phys.8.','c:8·phys.10.']],r08stat:[['c:8·stat.6.','c:8·stat.7.']],r09bio:[['c:9·bio.8.','c:9·bio.10.']],r09chem:[['c:9·chem.10.','c:9·chem.11.']],r09comp:[['c:9·comp.7.','c:9·comp.8.']],r09phys:[['c:9·phys.10.','c:9·phys.11.']],r09stat:[['c:9·stat.8.','c:9·stat.9.']],r10bio:[['c:10·bio.12.','c:10·bio.13.']],r10econ:[['c:10·econ.9.','c:10·econ.10.']],r10logi:[['c:10·logi.7.','c:10·logi.8.']],r10phys:[['c:10·phys.10.','c:10·phys.11.']],r11chem:[['c:11·chem.11.','c:11·chem.12.']],r12comp:[['c:12·comp.10.','c:12·comp.11.']],r12econ:[['c:12·econ.10.','c:12·econ.11.']],r12eng:[['c:12·eng.11.','c:12·eng.13.']],r12phys:[['c:12·phys.12.','c:12·phys.13.']],r13chem:[['c:13·chem.10.','c:13·chem.11.']],r13econ2:[['c:13·econ2.7.','c:13·econ2.8.']],r13eng:[['c:13·eng.9.','c:13·eng.10.']],r13eng2:[['c:13·eng2.7.','c:13·eng2.8.']],r13phys:[['c:13·phys.9.','c:13·phys.10.']],r13stat:[['c:13·stat.8.','c:13·stat.10.']],r14bio:[['c:14·bio.6.','c:14·bio.7.']],r14chem:[['c:14·chem.7.','c:14·chem.9.']],r14econ:[['c:14·econ.6.','c:14·econ.7.']],r14logi:[['c:14·logi.8.','c:14·logi.9.']],r14phys:[['c:14·phys.9.','c:14·phys.10.']],r15chem:[['c:15·chem.7.','c:15·chem.8.']],r15econ:[['c:15·econ.6.','c:15·econ.8.']],r15eng:[['c:15·eng.7.','c:15·eng.9.']],r15phys:[['c:15·phys.6.','c:15·phys.7.']],r15stat:[['c:15·stat.7.','c:15·stat.8.']],r16bio:[['c:16·bio.6.','c:16·bio.7.']],r16econ2:[['c:16·econ2.7.','c:16·econ2.8.']],r16eng:[['c:16·eng.6.','c:16·eng.7.']],r16eng2:[['c:16·eng2.7.','c:16·eng2.8.']],r16logi:[['c:16·logi.6.','c:16·logi.7.']],r16nav:[['c:16·nav.6.','c:16·nav.7.']],r16phys:[['c:16·phys.8.','c:16·phys.9.']],r17bio:[['c:17·bio.4.','c:17·bio.5.']],r17chem:[['c:17·chem.9.','c:17·chem.12.']],r17comp:[['c:17·comp.7.','c:17·comp.8.']],r17eng:[['c:17·eng.7.','c:17·eng.8.']],r17eng2:[['c:17·eng2.7.','c:17·eng2.9.']],r17logi:[['c:17·logi.7.','c:17·logi.8.']],r17phys:[['c:17·phys.9.','c:17·phys.10.']],r17phys2:[['c:17·phys2.7.','c:17·phys2.8.']],r18chem:[['c:18·chem.7.','c:18·chem.8.']],r18econ:[['c:18·econ.7.','c:18·econ.8.']],r18eng:[['c:18·eng.7.','c:18·eng.8.']],r18phys:[['c:18·phys.7.','c:18·phys.8.']],r18phys2:[['c:18·phys2.7.','c:18·phys2.8.']],r19chem:[['c:19·chem.6.','c:19·chem.7.']],r19comp:[['c:19·comp.6.','c:19·comp.7.']],r19eng:[['c:19·eng.7.','c:19·eng.8.']],r20chem:[['c:20·chem.6.','c:20·chem.8.']],r20nav:[['c:20·nav.6.','c:20·nav.7.']],r20phys:[['c:20·phys.6.','c:20·phys.7.']],r21comp:[['c:21·comp.7.','c:21·comp.8.']],r21eng:[['c:21·eng.6.','c:21·eng.8.']],r21eng2:[['c:21·eng2.7.','c:21·eng2.8.']],r21nav:[['c:21·nav.6.','c:21·nav.7.']],r21phys:[['c:21·phys.7.','c:21·phys.8.']],r22chem:[['c:22·chem.6.','c:22·chem.7.']],r22logi:[['c:22·logi.6.','c:22·logi.7.']],r22phys:[['c:22·phys.6.','c:22·phys.7.']],r22stat:[['c:22·stat.6.','c:22·stat.7.']],r23eng:[['c:23·eng.6.','c:23·eng.7.']],r23nav:[['c:23·nav.6.','c:23·nav.7.']],r23phys:[['c:23·phys.6.','c:23·phys.7.']],r24eng:[['c:24·eng.6.','c:24·eng.8.']],r24eng2:[['c:24·eng2.7.','c:24·eng2.9.']],r24phys:[['c:24·phys.7.','c:24·phys.8.']],r25cb7:[['c:25·cb7.6.','c:25·cb7.7.']],r25econ:[['c:25·econ.6.','c:25·econ.7.']],r25eng:[['c:25·eng.7.','c:25·eng.10.']],r25phys:[['c:25·phys.7.','c:25·phys.8.']],r26eng:[['c:26·eng.7.','c:26·eng.10.']],r26phys:[['c:26·phys.8.','c:26·phys.9.']],r27chem:[['c:27·chem.8.','c:27·chem.10.']],r27comp:[['c:27·comp.8.','c:27·comp.9.']],r27econ:[['c:27·econ.6.','c:27·econ.7.']],r27logi:[['c:27·logi.7.','c:27·logi.8.']],r27phys:[['c:27·phys.9.','c:27·phys.10.']],r28chem:[['c:28·chem.6.','c:28·chem.7.']],r28eng:[['c:28·eng.7.','c:28·eng.8.']],r28nav:[['c:28·nav.7.','c:28·nav.8.']],r28phys:[['c:28·phys.7.','c:28·phys.9.']],r28phys2:[['c:28·phys2.7.','c:28·phys2.8.']],r29phys:[['c:29·phys.9.','c:29·phys.10.']],r30bio:[['c:30·bio.8.','c:30·bio.9.']],r30comp:[['c:30·comp.7.','c:30·comp.8.']],r30econ:[['c:30·econ.8.','c:30·econ.9.']],r30eng:[['c:30·eng.7.','c:30·eng.9.']],r30nav:[['c:30·nav.7.','c:30·nav.8.']],r30phys:[['c:30·phys.9.','c:30·phys.10.']],r30stat2:[['c:30·stat2.7.','c:30·stat2.8.']],r31chem:[['c:31·chem.7.','c:31·chem.8.']],r31comp:[['c:31·comp.7.','c:31·comp.8.']],r31econ:[['c:31·econ.6.','c:31·econ.7.']],r31eng:[['c:31·eng.5.','c:31·eng.6.']],r31logi:[['c:31·logi.5.','c:31·logi.6.']],r31nav:[['c:31·nav.7.','c:31·nav.8.']],r31phys:[['c:31·phys.6.','c:31·phys.7.']],r31stat:[['c:31·stat.6.','c:31·stat.7.']],r32bio:[['c:32·bio.9.','c:32·bio.10.']],r32chem:[['c:32·chem.6.','c:32·chem.7.']],r32comp:[['c:32·comp.6.','c:32·comp.7.']],r32eng:[['c:32·eng.5.','c:32·eng.6.']],r32eng2:[['c:32·eng2.7.','c:32·eng2.9.']],r32nav:[['c:32·nav.6.','c:32·nav.7.']],r32phys:[['c:32·phys.7.','c:32·phys.8.']],r32stat:[['c:32·stat.7.','c:32·stat.8.']],r33eng:[['c:33·eng.9.','c:33·eng.10.']],r33eng2:[['c:33·eng2.7.','c:33·eng2.8.']],r33phys:[['c:33·phys.7.','c:33·phys.8.']],r34phys:[['c:34·phys.8.','c:34·phys.9.']],r35chem:[['c:35·chem.6.','c:35·chem.7.']],r35phys:[['c:35·phys.8.','c:35·phys.9.']],r36comp:[['c:36·comp.9.','c:36·comp.10.']],r36phys:[['c:36·phys.8.','c:36·phys.10.']],r37bio:[['c:37·bio.6.','c:37·bio.7.']],r37chem:[['c:37·chem.7.','c:37·chem.8.']],r37eng:[['c:37·eng.6.','c:37·eng.7.']],r37phys:[['c:37·phys.6.','c:37·phys.8.']],r38chem:[['c:38·chem.8.','c:38·chem.10.']],r39bio:[['c:39·bio.7.','c:39·bio.8.']],r39chem:[['c:39·chem.7.','c:39·chem.8.']],r39eng:[['c:39·eng.6.','c:39·eng.7.']],r39phys:[['c:39·phys.7.','c:39·phys.9.']],r40bio:[['c:40·bio.7.','c:40·bio.8.']],r40eng:[['c:40·eng.5.','c:40·eng.6.']],r41phys:[['c:41·phys.8.','c:41·phys.9.']],r42chem:[['c:42·chem.7.','c:42·chem.8.']],r42chem2:[['c:42·chem2.7.','c:42·chem2.9.']],r42eng:[['c:42·eng.8.','c:42·eng.9.']],r42logi2:[['c:42·logi2.7.','c:42·logi2.8.']],r42phys:[['c:42·phys.7.','c:42·phys.8.']],r43comp:[['c:43·comp.7.','c:43·comp.8.']],r43crypt:[['c:43·crypt.7.','c:43·crypt.8.']],r43phys:[['c:43·phys.11.','c:43·phys.12.']],r44chem:[['c:44·chem.7.','c:44·chem.8.']],r44comp:[['c:44·comp.7.','c:44·comp.8.']],r46econ:[['c:46·econ.5.','c:46·econ.6.']],r46eng:[['c:46·eng.5.','c:46·eng.6.']],r47phys:[['c:47·phys.9.','c:47·phys.10.']],r48eng:[['c:48·eng.8.','c:48·eng.9.']],r48phys:[['c:48·phys.6.','c:48·phys.7.']]})[PAGE]||[], moved=new Set();
  const relabel=()=>{ let ch=false; if(OLD) Object.keys(st).forEach(k=>{ if(k.startsWith('q:'+OLD+'.')){ const nk='q:'+NEW+k.slice(2+OLD.length); if(!(nk in st)){ st[nk]=st[k]; moved.add(nk); ch=true; } } });
    MV.forEach(([f,t])=>Object.keys(st).forEach(k=>{ if(k.startsWith(f)){ const nk=t+k.slice(f.length); if(!(nk in st)){ st[nk]=st[k]; moved.add(nk); ch=true; } } }));
    if(mvx()) ch=true; if(mv2()) ch=true; return ch; };
  /* 0.3.80 Phase B: on the 84 converted annex pages the page carries LADDER_MVX {old q: id: new id}. Every old q: tick moves to its
     new id or, when its question was retired, is set false (its id may now name a new understand question). The changed ids get a
     fresh time so sync keeps them over the older remote copy. The first run sets the flag mv:B; later runs (after sync) only touch q: ticks older than the flag, i.e. stale copies from another device. */
  function mvx(){ const X=window.LADDER_MVX; if(!X) return false; const t0=Date.now(), ids=[];
    let T={}; try{ T=JSON.parse(LS.getItem(KEY+':t')||'{}')||{}; }catch(e){}
    const done=!!st['mv:B'], ft=+T['mv:B']||0;
    Object.keys(st).forEach(k=>{ if(!k.startsWith('q:')||!st[k]) return; if(done&&(+T[k]||0)>=ft) return; const nk=X[k];
      if(nk&&!st[nk]){ st[nk]=true; ids.push(nk); moved.add(nk); }
      st[k]=false; ids.push(k); moved.add(k); });
    if(!done){ st['mv:B']=true; ids.push('mv:B'); moved.add('mv:B'); }
    if(ids.length){ ids.forEach(i=>T[i]=t0); try{ LS.setItem(KEY+':t',JSON.stringify(T)); }catch(e){} }
    return ids.length>0; }
  /* 0.3.83: LADDER_MV2 {f: flag, m: {old q: id: new q: id}} moves only the mapped ticks and keeps every other tick. Old ids are taken
     from the highest down, so a chain (3f19 -> 3f20, 3f20 -> 3f21) does not cascade. Same flag and time rule as mvx. */
  function mv2(){ const X=window.LADDER_MV2; if(!X||!X.m) return false; const t0=Date.now(), ids=[];
    let T={}; try{ T=JSON.parse(LS.getItem(KEY+':t')||'{}')||{}; }catch(e){}
    const done=!!st[X.f], ft=+T[X.f]||0;
    Object.keys(X.m).sort((a,b)=>b.localeCompare(a,undefined,{numeric:true})).forEach(k=>{ if(!st[k]) return; if(done&&(+T[k]||0)>=ft) return;
      const nk=X.m[k]; st[nk]=true; st[k]=false; ids.push(nk,k); moved.add(nk); moved.add(k); });
    if(!done){ st[X.f]=true; ids.push(X.f); moved.add(X.f); }
    if(ids.length){ ids.forEach(i=>T[i]=t0); try{ LS.setItem(KEY+':t',JSON.stringify(T)); }catch(e){} }
    return ids.length>0; }
  if(OLD&&!Object.keys(st).length){ try{ const old=JSON.parse(LS.getItem('marks:'+(document.title||'').replace(new RegExp('^'+NEW+'\\b'),OLD))||'{}'); Object.assign(st,old); }catch(e){} }
  if(relabel()){ try{ LS.setItem(KEY,JSON.stringify(st)); }catch(e){} }
  const save=id=>{ try{ LS.setItem(KEY,JSON.stringify(st)); }catch(e){} if(window.MarksSync) MarksSync.push(KEY,st,id); };
  if(document.querySelector('li.built')) window.__ladderMarks={st,save};
  const items=[];
  const VAR=/^(?:[^.\s]+\.\d+\.\d+|\d+[a-z]+\d+\.\d+)$/;
  document.querySelectorAll('.qid').forEach(el=>{ if(el.closest('#desk')) return; if(!VAR.test(el.textContent.trim())){ el.classList.add('auto'); el.title='ticks itself when every question in this group is ticked; tap for prompt or report'; return; } items.push({el,id:'q:'+el.textContent.trim(),on:()=>el.classList.contains('done'),set:v=>el.classList.toggle('done',v)}); });
  document.querySelectorAll('.chq .chid').forEach(el=>{ if(el.closest('#desk')) return; el.title='tap when you have cleared this standing question'; items.push({el,id:'c:'+el.textContent.trim(),on:()=>el.classList.contains('done'),set:v=>el.classList.toggle('done',v)}); });
  document.querySelectorAll('li>.n').forEach(el=>{ const li=el.parentElement;
    if(li.classList.contains('built')&&!li.classList.contains('k-theory')&&!li.classList.contains('k-gate')){ li.classList.add('autorow'); el.title='ticks itself when every question on this page is ticked'; el.addEventListener('click',e=>{ e.preventDefault(); e.stopPropagation(); lockedHint(li); }); return; }
    items.push({el,id:'L:'+el.textContent.trim(),on:()=>li.classList.contains('passed'),set:v=>li.classList.toggle('passed',v)}); });
  items.forEach(it=>{ if(it.id in st) it.set(!!st[it.id]);
    const tick=()=>{ const li=it.el.parentElement;
      if(li&&li.classList&&li.classList.contains('k-theory')){ theoryHint(li); return; }
      const v=!it.on(); it.set(v); st[it.id]=v; save(it.id); progress();
      if(it.id.startsWith('L:')&&li.classList.contains('k-theory')&&v) unpack(li.closest('section.rung'),true); };
    it.el.__tick=tick;
    it.el.addEventListener('click',e=>{ e.preventDefault(); e.stopPropagation(); if(it.el.__held){ it.el.__held=false; return; } tick(); });
    /* 0.3.29 (Andrew 11:36): tap ticks; hold (or right-click) brings up the menu */
    if(it.id.startsWith('q:')) holdMenu(it.el,()=>{ if(window.__qMenu) window.__qMenu(it.el,()=>tick(),it.on()); }); });
  document.querySelectorAll('.qid.auto').forEach(el=>el.addEventListener('click',e=>{ e.preventDefault(); e.stopPropagation(); if(window.__qMenu) window.__qMenu(el,null,false); }));
  progress(); gateLadder(true);
  const go=()=>{ if(window.MarksSync){ const r=MarksSync.init(KEY,st,items); const after=()=>{ if(relabel()){ try{ LS.setItem(KEY,JSON.stringify(st)); }catch(e){} items.forEach(it=>{ if(it.id in st){ it.set(!!st[it.id]); if(moved.has(it.id)) MarksSync.push(KEY,st,it.id); } }); ['mv:B',(window.LADDER_MV2||{}).f].concat(Object.keys(window.LADDER_MVX||{}),Object.keys((window.LADDER_MV2||{}).m||{})).forEach(id=>{ if(moved.has(id)) MarksSync.push(KEY,st,id); }); } progress(); gateLadder(); }; if(r&&r.then) r.then(after,after); else after(); } };
  if(window.MarksSync) go(); else { const s=document.createElement('script'); s.src='sync.js'; s.onload=go; document.head.appendChild(s); }
  /* pull again whenever the page comes back into view, so a ✓ made on another device shows up without a reload */
  document.addEventListener('visibilitychange',()=>{ if(!document.hidden) go(); });
  window.addEventListener('pageshow',e=>{ if(e.persisted) go(); });
  if(items.length&&document.querySelector('.qid')){ const p=document.createElement('p'); p.className='marknote'; p.textContent='Tap a question’s label to tick it ✓; hold it to prompt from it or report it. Marks save in this browser and sync to the ladder’s record; I say in chat when one is earned.'; document.body.appendChild(p); }
}

/* desk */
function deskHTML(){
  const b=document.createElement('button'); b.id='deskbtn'; b.setAttribute('aria-label','open the desk: questions and a grapher'); b.textContent='☰ desk';
  const d=document.createElement('div'); d.id='desk'; d.setAttribute('role','dialog'); d.setAttribute('aria-label','desk');
  const qs=!!document.querySelector('.sayback');
  const hb=!!document.querySelector('section.basement'); /* 0.3.30 (Andrew 11:39): the basement is a Toolbox page */
  d.innerHTML='<div class="dtop"><button type="button" class="dback">← back</button><b class="dttl"></b><span class="dacct">'+(window.LadderAccount?LadderAccount.name:'')+'</span></div><div class="dname"><span class="dname-n" title="your name on this device">'+(window.LadderAccount?LadderAccount.name:'')+'</span><a class="dname-s" href="standing.html">Standing</a></div><div class="dtabs"><button data-p="keys">Quick Keys</button>'+(qs?'<button data-p="qs">Questions</button>':'')+'<button data-p="graph">Graph View</button><button data-p="moves">Techs Read</button><button data-p="rand">Laundry</button>'+(document.querySelector('.qid')?'<button type="button" class="dcross">Crosswalk</button>':'')+'<button type="button" class="dstick">Measuring Stick</button><button type="button" class="dstand">Answering Questions</button>'+(hb?'<button data-p="base">Cellar</button>':'')+'<button data-p="rec" class="dgear" aria-label="settings and record" title="settings and record">⚙</button>'+(document.querySelector('.wrap>section.class.step')&&false?'<button type="button" class="dfv">Page View</button>':'')+'<button type="button" class="dheights">Index</button><a class="dshare" href="install.html">Share the Ladder</a><button class="x" aria-label="close">✕</button></div>'
    +'<div class="dpane" id="dp-keys"><div id="dkeyshost"></div></div>'
    +(qs?'<div class="dpane" id="dp-qs"><p class="dnote">The page’s questions, here so you can read them beside the class.</p><div class="dq" id="dq"></div></div>':'')
    +'<div class="dpane" id="dp-graph"><p class="dtrio" role="group" aria-label="tech screens"><button type="button" data-go="moves">Techs Read</button><button type="button" data-go="graph">Graph View</button><button type="button" data-go="deck">Tech Deck</button></p><div id="dgfig"></div><div id="dmg"></div><p class="dnote" style="margin-top:10px">Type it as on paper. A line can be a curve (x^2, tan x), a relation (x^2 + y^2 = 4), a region (y &lt; x), points, a path (cos t, sin t), polar (r = 1 + cos θ), a slope field, a statement (P ∧ Q ⇒ R) or a network (A-B, B-C); “what can a line be?” lists them all. Graphs opens the catalogue.</p></div>'
    +'<div class="dpane" id="dp-moves">'+/* techhead */'<p class="dtrio" role="group" aria-label="tech screens"><button type="button" data-go="moves">Techs Read</button><button type="button" data-go="graph">Graph View</button><button type="button" data-go="deck">Tech Deck</button></p><p class="dnote" id="dmnote">The techs this step builds: what each is called, what it does in words, and the line in symbols.</p><div id="dmoves"></div></div>'
    +'<div class="dpane" id="dp-deck"><p class="dtrio" role="group" aria-label="tech screens"><button type="button" data-go="moves">Techs Read</button><button type="button" data-go="graph">Graph View</button><button type="button" data-go="deck">Tech Deck</button></p><p class="dnote">Each card is one tech you have earned. A tech lands here when you finish its step’s questions.</p><div class="dk-tools"><input type="search" id="dkq" placeholder="find a tech by name or word" aria-label="find a tech"><span class="dk-count" id="dkcount"></span></div><div id="dklist"></div><p class="dnote" id="dkahead"></p></div>'
    +'<div class="dpane" id="dp-rand">'+/* hangdry */'<p class="jogtxt" role="status" aria-label="the laundry is loading">'+'Hang Drying'.split('').map((c,i)=>c===' '?'<s>&nbsp;</s>':'<s aria-hidden="true" style="animation-delay:'+(i*70)+'ms">'+c+'</s>').join('')+'</p></div>'
    +(hb?'<div class="dpane" id="dp-base"><div id="dbase"></div></div>':'')+'<div class="dpane" id="dp-rec"><p class="dtheme"><span class="dnote">Display:</span> <button type="button" data-th="light">Light</button> <button type="button" data-th="dark">Dark</button></p><p class="dcomp"><label><input type="checkbox" class="reccomp"> Opt into competition</label><span class="dnote dcomp-n">Gives you a climber name and opens the Standing.</span></p><p class="dcomp dai"><label><input type="checkbox" class="recai"> An AI assistant is connected</label><span class="dnote dcomp-n">Adds “prompt from” to paragraph and question menus, which copies the words to paste to your assistant.</span></p><p><button type="button" class="dlink recpress">Under pressure</button></p><h4 class="drech">Record</h4><p class="recname"><span class="dnote">Your climber name:</span> <b class="dname-n">'+(window.LadderAccount?LadderAccount.name:'')+'</b> </p><p class="recrolls"><button type="button" class="dlink recroll">New Name</button> <button type="button" class="dlink recroll-a">New Animal</button> <button type="button" class="dlink recroll-p">New Place</button></p><p class="dnote">Everything the ladder remembers about your climb is one record, kept on this device. Save it as a file to keep a copy or to carry it to another device, and open that file there.</p><p><button type="button" class="dlink recx">save my record as a file</button></p><p><button type="button" class="dlink recopen">open my record as a file</button><input type="file" accept=".json,application/json" class="reci" hidden></p><p><button type="button" class="dlink recdel">delete my progress</button></p><p class="dnote" id="recnote"></p></div>';
  { const w=document.createElement('div'); w.className='dtool'; w.appendChild(d.querySelector('.dtop')); d.querySelectorAll(':scope>.dpane:not(#dp-keys)').forEach(x=>w.appendChild(x)); d.appendChild(w); } /* sidepanels: the tool's half of the toolbox */
  document.body.append(b,d);
}

/* An integer rung is opened at the foot of its own page: an orange button that turns teal. */
function openRungButton(){
  /* 0.3.34 (Andrew 11:47): no "open the rung" button. A rung opens (open:rNN) once you pass its page: you move on from it,
     or your furthest footing is past it. */
  const pages=()=>{ try{ return JSON.parse(LS.getItem('pages:done')||'{}')||{}; }catch(e){ return {}; } };
  const mark=stem=>{ const id='open:'+stem, p=pages(); if(p[id]&&p[id].v) return;
    if(window.MarksSync&&MarksSync.reportPage) MarksSync.reportPage(id,true,true,true,false);
    else { try{ p[id]={v:true,a:true,o:true,h:false,t:Date.now()}; LS.setItem('pages:done',JSON.stringify(p)); }catch(e){} } };
  let fur=null; try{ fur=JSON.parse(LS.getItem('ladder:furthest')||'null'); }catch(e){}
  const fm=fur&&fur.page&&String(fur.page).match(/^r(\d\d)(.*)$/);
  if(fm){ const top=+fm[1], beyond=fm[2]!==''; for(let r=0;r<top+(beyond?1:0);r++) mark('r'+String(r).padStart(2,'0')); }
  const m=PAGE.match(/^r(\d+)$/); if(!m) return;
  const stem=PAGE;
  document.addEventListener('click',e=>{ const a=e.target.closest&&e.target.closest('nav.nextrung a, .fvup:not(.fvsky)'); if(!a) return;
    mark(stem); },true); /* a rung page is one footing, so its next always moves on */
  if(stem==='r00'){ try{ LS.setItem('ladder:introFolded','1'); }catch(e){} }
}
/* On the ladder, the introduction folds away once rung 0 has been clicked for the first time. */
function introFold(){
  const intro=document.getElementById('intro'); if(!intro) return;
  const btn=document.createElement('button'); btn.type='button'; btn.className='introtoggle';
  intro.parentNode.insertBefore(btn,intro);
  let folded=false; try{ folded=LS.getItem('ladder:introFolded')==='1'; }catch(e){}
  const set=v=>{ intro.classList.toggle('folded',v); btn.hidden=!folded; btn.textContent=v?'▸ about the ladder':'▾ fold the introduction'; btn.setAttribute('aria-expanded',String(!v)); };
  set(folded);
  btn.addEventListener('click',()=>set(!intro.classList.contains('folded')));
  document.querySelectorAll('a[href="r00.html"]').forEach(a=>a.addEventListener('click',()=>{ try{ LS.setItem('ladder:introFolded','1'); }catch(e){} }));
}

/* Beside the ladder: an orange ladder with the furthest rung measured or a floor passed,
   and a teal star with the number of rungs crowned. */
function ladderStats(){
  const rungs=document.querySelector('.rungs'); if(!rungs) return;
  let box=document.querySelector('.ladderstats');
  if(!box){
    box=document.createElement('div'); box.className='ladderstats'; box.setAttribute('role','status');
    box.innerHTML='<span class="ls ls-far" title="the furthest rung measured or a floor passed"><svg viewBox="0 0 20 28" width="18" height="25" aria-hidden="true"><path d="M5 1v26M15 1v26M5 6h10M5 12h10M5 18h10M5 24h10" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/></svg><b class="ls-n">–</b><span class="ls-l">furthest rung passed</span></span><span class="ls ls-star" title="rungs crowned with the star"><span class="ls-s" aria-hidden="true">★</span><b class="ls-n">0</b><span class="ls-l">rungs starred</span></span>';
    rungs.parentNode.insertBefore(box,rungs);
  }
  let pages={}; try{ pages=JSON.parse(LS.getItem('pages:done')||'{}')||{}; }catch(e){}
  let far=-1;
  document.querySelectorAll('li.k-gate,li.k-quiz,li.k-test').forEach(li=>{
    const lab=((li.querySelector(':scope>.n')||{}).textContent||'').trim(); const n=parseInt(lab,10); if(isNaN(n)) return;
    const a=li.querySelector('.t a'); const kind=(lab.split('·')[1]||'').trim()||'gate';
    const stem=a?hstem(a.getAttribute('href')):('r'+String(n).padStart(2,'0')+kind);
    if((pages[stem]&&pages[stem].v)||li.classList.contains('passed')) far=Math.max(far,n);
  });
  for(let i=0;i<LS.length;i++){ const k=LS.key(i)||''; const m=k.match(/^cert:r(\d\d)/); if(m) far=Math.max(far,+m[1]); }
  floorCerts();
  box.querySelector('.ls-far .ls-n').textContent=far<0?'–':String(far);
  box.querySelector('.ls-star .ls-n').textContent=String(document.querySelectorAll('section.rung.complete').length);
  try{ LS.setItem('ladder:stats',JSON.stringify({far,stars:document.querySelectorAll('section.rung.complete').length})); }catch(e){}
  if(window.__barStats) window.__barStats();
}

/* The bar's three counts (Andrew, 2026-11-04 18:38):
   blue stars = steps with every footing question cleared + rungs with every step starred + floors with every rung starred;
   gold stars = steps measured + rungs measured + floors measured;
   angel wings = rungs and floors with their blue star, their gold star and every standing question cleared.
   The shape of the ladder comes from ladmap.js (made from ladder.tsv). A rung's certification is its last core step's;
   the last rung of a floor is measured by the floor's measuring stick. */
function starCounts(){
  const M=window.LADMAP; if(!M) return null;
  let pages={}; try{ pages=JSON.parse(LS.getItem('pages:done')||'{}')||{}; }catch(e){}
  let below=true; const certAt=k=>{ const c=certRead(k); return !!c&&(c.via!=='measure'||below); }, P=s=>pages[s]||{};
  const blueStep=s=>!!P(s).v, starStep=s=>!!(P(s).v&&P(s).o!==false), cleared=([s,n])=>!n||(+P(s).cd||0)>=n;
  let blue=0,gold=0,wings=0;
  M.forEach(([fl,rungs])=>{ let fB=rungs.length>0,fC=true; const cert=certAt, fG=cert('floor'+fl+'concl');
    rungs.forEach(([r,core,annex],i)=>{
      core.concat(annex).forEach(([s])=>{ if(blueStep(s)) blue++; if(cert(s)) gold++; });
      const rB=core.every(([s])=>starStep(s)), rG=i===rungs.length-1?fG:cert(core[core.length-1][0]), rC=core.every(cleared);
      if(rB) blue++; if(rG) gold++; if(rB&&rG&&rC) wings++;
      fB=fB&&rB; fC=fC&&rC; });
    if(fB) blue++; if(fG) gold++; if(fB&&fG&&fC) wings++; below=below&&fB; });
  Object.keys(pages).forEach(s=>{ if(/^inf/.test(s)&&pages[s]&&pages[s].v) blue++; }); /* skystar */
  return {blue,gold,wings};
}
/* starpop */ /* 2026-11-13 (Andrew 08:29Z): which step, rung or floor holds each mark, by its number, so the pop-up can name it */
function starLabel(s){ let m=String(s).match(/^r0*(\d+)([a-z])$/); if(m) return m[1]+m[2]; m=String(s).match(/^r0*(\d+)([a-z]{2,}\d*|cb\d+)$/); return m?m[1]+'·'+m[2]:String(s); }
function starUnits(){
  const M=window.LADMAP; if(!M) return null;
  let pages={}; try{ pages=JSON.parse(LS.getItem('pages:done')||'{}')||{}; }catch(e){}
  let below=true; const cert=k=>{ const c=certRead(k); return !!c&&(c.via!=='measure'||below); }, P=s=>pages[s]||{};
  const blueStep=s=>!!P(s).v, starStep=s=>!!(P(s).v&&P(s).o!==false), cleared=([s,n])=>!n||(+P(s).cd||0)>=n;
  const blue=[],gold=[],wings=[];
  M.forEach(([fl,rungs])=>{ let fB=rungs.length>0,fC=true; const fG=cert('floor'+fl+'concl');
    rungs.forEach(([r,core,annex],i)=>{
      core.concat(annex).forEach(([s])=>{ if(blueStep(s)) blue.push(starLabel(s)); if(cert(s)) gold.push(starLabel(s)); });
      const rB=core.every(([s])=>starStep(s)), rG=i===rungs.length-1?fG:cert(core[core.length-1][0]), rC=core.every(cleared);
      if(rB) blue.push('rung '+r); if(rG) gold.push('rung '+r); if(rB&&rG&&rC) wings.push('rung '+r);
      fB=fB&&rB; fC=fC&&rC; });
    if(fB) blue.push('floor '+fl); if(fG) gold.push('floor '+fl); if(fB&&fG&&fC) wings.push('floor '+fl); below=below&&fB; });
  Object.keys(pages).forEach(s=>{ if(/^inf/.test(s)&&pages[s]&&pages[s].v) blue.push(((window.LADDER_CARDMAP||{})[s]||[])[0]||s); }); /* skystar */
  return {blue,gold,wings};
}
window.__starUnits=starUnits;
const ICON_L='<svg class="lb-L" viewBox="104 92 308 328" aria-hidden="true"><path d="M222,132 L384,358" stroke="#5fd13a" stroke-width="16" stroke-linecap="round"/><path fill="currentColor" d="M112,100 L262,100 L262,108 C238,108 225,112 223,136 L222,360 L360,360 C384,359 397,342 398,294 L405,294 L400,412 L112,412 L112,404 C134,404 149,399 150,378 L150,136 C149,112 136,108 112,108 Z"/><path d="M222,318 L264,318 L264,360" fill="none" stroke="#e8703a" stroke-width="16"/></svg>';
const ICON_X='<svg class="lb-X" viewBox="20 20 280 300" aria-hidden="true"><path d="M262,64 C220,118 130,226 66,292" fill="none" stroke="#5fd13a" stroke-width="18" stroke-linecap="round"/><path fill="currentColor" d="M38,92 C52,52 98,44 124,86 L216,262 C228,284 246,290 270,276 L276,286 C246,318 196,316 176,280 L88,112 C76,90 58,88 46,100 Z"/></svg>'; /* 0.3.23 (Andrew 10:54): Toolbox in the ladder's lettering, its x a large teal chi */
window.ICON_L_HTML='<span class="lb-l">'+ICON_L+'<span class="lb-w">adder</span></span>';
const WINGS='<svg viewBox="0 0 28 14" width="22" height="11" aria-hidden="true"><path fill="currentColor" d="M13.4 9.2C11 3.6 6.4.9.8.8c1 3 2.4 5 4.4 6.2-1 .5-1.7 1.1-2.2 1.9 1.9.9 3.8 1 5.2.7-.6 1-.8 2-.5 3.2 1.4.4 3.4-.2 5.7-3.6z"/><path fill="currentColor" transform="matrix(-1 0 0 1 28 0)" d="M13.4 9.2C11 3.6 6.4.9.8.8c1 3 2.4 5 4.4 6.2-1 .5-1.7 1.1-2.2 1.9 1.9.9 3.8 1 5.2.7-.6 1-.8 2-.5 3.2 1.4.4 3.4-.2 5.7-3.6z"/></svg>';

/* The ladder bar: sticky along the foot of every page. The ladder (home, with how far you have climbed),
   the keys, and the tray (the page's questions, a grapher, the quick moves, the randomizer). */
function ladderBar(){
  if(document.getElementById('lbar')) return;
  const home=!!document.querySelector('.rungs');
  const bar=document.createElement('nav'); bar.id='lbar'; bar.setAttribute('aria-label','the ladder bar');
  bar.innerHTML=(home?'<button type="button" class="lb lb-ladder"':'<a class="lb lb-ladder" href="index.html"')+' title="the ladder"><span class="lb-l" aria-label="Ladder">'+ICON_L+'<span class="lb-w">adder</span></span>'+(home?'</button>':'</a>')
    +'<span class="lb-counts" role="status"><span class="lc lc-blue" title="blue stars: steps with every footing question cleared, rungs with every step starred, floors with every rung starred"><span aria-hidden="true">★</span><b>0</b><span class="vh"> blue stars</span></span><span class="lc lc-gold" title="gold stars: steps, rungs and floors measured"><span aria-hidden="true">★</span><b>0</b><span class="vh"> gold stars</span></span><span class="lc lc-wing" title="angel wings: rungs and floors with their blue star, their gold star and every standing question cleared">'+WINGS+'<b>0</b><span class="vh"> angel wings</span></span></span>'
    +'<span class="lb-gap"></span>'+'<button type="button" class="lb lb-tray" title="the toolbox"><span class="lb-t" aria-label="Toolbox"><span class="lb-w">Toolbo</span>'+ICON_X+'</span></button>';
  document.body.appendChild(bar); document.body.classList.add('hasbar');
  const stats=()=>{ const v=starCounts(); if(!v) return;
    bar.querySelector('.lc-blue b').textContent=v.blue; bar.querySelector('.lc-gold b').textContent=v.gold; bar.querySelector('.lc-wing b').textContent=v.wings; };
  window.__barStats=stats;
  if(window.LADMAP) stats(); else { const sc=document.createElement('script'); sc.src='ladmap.js'; sc.onload=stats; document.head.appendChild(sc); }
  addEventListener('storage',e=>{ if(!e.key||e.key==='ladder:record') setTimeout(stats,0); });
  /* the Ladder button takes you to the footing you were last reading (0.2.1); the ladder itself is "dizzying heights" in the toolbox */
  const lb=bar.querySelector('.lb-ladder');
  lb.addEventListener('click',e=>{ if(window.LadderFV&&LadderFV.resume()){ e.preventDefault(); return; } if(home) climbTo(true); });
  const kb=null; /* 0.3.28 (Andrew 11:30): Quick Keys live only in the Toolbox */
  bar.querySelector('.lb-tray').onclick=()=>{ const b=document.getElementById('deskbtn'); if(b) b.click(); };
  const sync=()=>{ const t=document.getElementById('mk-tray'), d=document.getElementById('desk');
    if(kb){ kb.hidden=!!d||!t; kb.classList.toggle('on',!!(t&&t.classList.contains('open'))); }
    bar.querySelector('.lb-tray').classList.toggle('on',!!(d&&d.classList.contains('open'))); };
  new MutationObserver(sync).observe(document.body,{subtree:true,attributes:true,attributeFilter:['class']}); sync();
}
/* On the ladder, rung 0 is at the foot and the page opens where you are standing. */
function climbTo(smooth){
  if(window.LADDER_DESK) return deskScroll();
  let glide=null; try{ glide=sessionStorage.getItem('fv:glide'); sessionStorage.removeItem('fv:glide'); }catch(e){} if(climbTo.gliding&&!smooth) return; /* heights glide */
  try{ if(sessionStorage.getItem('sky:new')||window.__skyFresh) return; }catch(e){}
  /* 0.3.5 (Andrew 22:09): the index opens on your furthest footing; its step's footing list opens to show it */
  let h=null; const f=window.LadderFV&&LadderFV.furthest&&LadderFV.furthest();
  if(f&&f.page){ const pg=f.page.replace(/\.html$/,''); const fa=f.id&&f.id!=='top'&&f.id!=='end'?document.querySelector('.ladder a[href="'+pg+'.html#'+f.id+'"]'):null;
    if(fa){ const d=fa.closest('details'); if(d) d.open=true; h=fa.closest('li')||fa; }
    else { const ra=document.querySelector('.ladder a[href="'+pg+'.html"]'); if(ra) h=ra.closest('li')||ra; }
    if(h){ document.querySelectorAll('.fvhere,.fvrow').forEach(x=>x.classList.remove('fvhere','fvrow')); h.classList.add('fvhere'); const row=h.parentElement&&h.parentElement.closest('.ladder>li'); (row||h).classList.add('fvrow'); } } /* 0.3.36: the row carries the orange dot */
  if(!h) h=document.querySelector('.rungs .here')||document.querySelector('.rungs section.rung');
  while(h&&!h.offsetParent&&h.parentElement&&h.parentElement!==document.body) h=h.parentElement; /* 0.3.23: a hidden footing climbs to the row that shows it */
  if(glide&&!smooth&&h&&!(window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches)){
    /* the glide stops on the footing you opened the index from (the last one read); the orange dot stays on the furthest */
    let g=null; const l=window.LadderFV&&LadderFV.last&&LadderFV.last();
    if(l&&l.page){ const pg=String(l.page).replace(/\.html$/,''); const fa=l.id&&l.id!=='top'&&l.id!=='end'?document.querySelector('.ladder a[href="'+pg+'.html#'+l.id+'"]'):null;
      if(fa){ const d=fa.closest('details'); if(d) d.open=true; g=fa.closest('li')||fa; } else { const ra=document.querySelector('.ladder a[href="'+pg+'.html"]'); if(ra) g=ra.closest('li')||ra; }
      while(g&&!g.offsetParent&&g.parentElement&&g.parentElement!==document.body) g=g.parentElement;
      if(g&&!(g.closest&&g.closest('.rungs'))) g=null; }
    /* 09:39Z: three dots hold the screen until the page has finished loading and the glide is laid out, so the first frames are not shared with the page's own start-up work */
    climbTo.gliding=true; heightsHold(); const tgt=g||h;
    heightsReady(()=>{ let go=null; try{ go=heightsGlide(tgt); }catch(e){ heightsUndo(); tgt.scrollIntoView({block:'center'}); return; }
      requestAnimationFrame(()=>requestAnimationFrame(()=>{ const run=()=>{ try{ go(); }catch(e){ heightsUndo(); } heightsHold(false); }; if(window.requestIdleCallback) requestIdleCallback(run,{timeout:300}); else setTimeout(run,40); })); });
    return; }
  if(glide) heightsHold(false);
  if(h) h.scrollIntoView({block:'center',behavior:smooth?'smooth':'auto'});
}
/* heights glide */ /* 2026-11-13 (Andrew 08:51Z): the index loads in line by line while the view glides up the ladder to the footing
   you came from; the lines above it keep loading off screen. It starts at most a screen and a half below that footing (or at the foot). */
function heightsHold(on){ let d=document.getElementById('hg-hold');
  if(on===false){ if(d){ d.classList.add('hg-out'); setTimeout(()=>d.remove(),260); } return; }
  if(d||!document.body) return; d=document.createElement('div'); d.id='hg-hold'; d.setAttribute('aria-hidden','true'); d.innerHTML='<b class="hg-name" aria-hidden="true">'+'Dizzying Heights'.split('').map((c,i)=>c===' '?'<s>&nbsp;</s>':'<s style="animation-delay:'+(i*70)+'ms">'+c+'</s>').join('')+'</b>'; d.__t=Date.now(); document.body.appendChild(d);
  setTimeout(()=>{ if(d.isConnected&&!climbTo.gliding) heightsHold(false); },6000); }
window.__hgHold=heightsHold;
/* ready when the page has loaded and its fonts are in (at most 3 s), and the dots have shown for at least .45 s */
function heightsReady(cb){ let done=false; const d=document.getElementById('hg-hold'), t0=d&&d.__t||Date.now();
  const fire=()=>{ if(done) return; done=true; setTimeout(cb,Math.max(0,450-(Date.now()-t0))); };
  const fonts=()=>{ try{ if(document.fonts&&document.fonts.ready){ document.fonts.ready.then(fire,fire); return; } }catch(e){} fire(); };
  if(document.readyState==='complete') fonts(); else addEventListener('load',fonts,{once:true});
  setTimeout(fire,3000); }
function heightsUndo(){ climbTo.gliding=false; heightsHold(false); document.documentElement.classList.remove('hg-on','hg-wait'); document.querySelectorAll('.hg-in').forEach(e=>{ e.classList.remove('hg-in'); e.style.animationDelay=''; }); }
/* 09:25Z rebuild: nothing is steered frame by frame. The page is put where it will rest; the whole ladder is then slid there by one
   transform animation the browser runs off the main thread, and each line is given its own start time up front. Only the lines within
   reach (the glide's path and two and a half screens above the footing) take part, so a tall ladder costs no more than a short one. */
function heightsGlide(h){
  const wrap=document.querySelector('.wrap'); if(!wrap||!wrap.animate) throw 0;
  document.documentElement.classList.add('hg-on','hg-wait'); /* first, so a newly opened rung's own unfolding is settled before anything is measured */
  const vh=window.innerHeight, se=document.scrollingElement||document.documentElement, max=Math.max(0,se.scrollHeight-vh);
  let r=h.getBoundingClientRect(); const s1=Math.min(max,Math.max(0,r.top+window.scrollY+r.height/2-vh/2)); window.scrollTo(0,s1);
  const D=Math.min(max-window.scrollY,1.5*vh), T=D<2?0:1400+1600*D/vh, T1=Math.max(T,1000), sm=p=>p*p*p*(10-15*p+6*p*p); /* least-jerk ease: starts and stops at rest */
  const off=t=>T?D*(1-sm(Math.min(1,t/T))):0, front=t=>off(t)+vh*(1-.62*sm(Math.min(1,t/1000))); /* in screen px at rest: how far the ladder is displaced, and where the loading front stands */
  const els=[...document.querySelectorAll('.rungs .ladder>li')].filter(e=>e.offsetParent).map(e=>({e,b:e.getBoundingClientRect().bottom}))
    .filter(x=>x.b<D+vh+40&&x.b>-2.5*vh).sort((a,b)=>b.b-a.b);
  const rungs=document.querySelector('.rungs'); if(rungs&&!rungs.__hg){ rungs.__hg=1; rungs.addEventListener('animationend',e=>{ if(e.animationName==='hgIn'){ e.target.classList.remove('hg-in'); e.target.style.animationDelay=''; } }); }
  let t=0, tl=0; els.forEach(x=>{ while(t<T1&&front(t)>x.b-18) t+=16; let at=t; if(t>=T1){ tl=Math.max(tl+70,T1); at=tl; } else tl=t; x.e.style.animationDelay=Math.round(at)+'ms'; x.e.classList.add('hg-in'); });
  const end=()=>{ climbTo.gliding=false; document.documentElement.classList.remove('hg-on'); EV.forEach(k=>removeEventListener(k,quit)); };
  let an=null; const EV=['wheel','touchstart','keydown','mousedown'];
  const quit=()=>{ if(!an) return; let y=0; try{ y=new DOMMatrixReadOnly(getComputedStyle(wrap).transform).m42; }catch(e){} const a=an; an=null; a.cancel(); if(y) window.scrollBy(0,-y); end(); }; /* a touch takes over where the glide is */
  if(T){ const N=48, kf=[]; for(let k=0;k<=N;k++) kf.push({transform:'translate3d(0,'+(-off(T*k/N)).toFixed(2)+'px,0)'});
    an=wrap.animate(kf,{duration:T,easing:'linear',fill:'backwards'}); an.pause(); an.onfinish=()=>{ an=null; end(); }; an.oncancel=()=>{ if(an){ an=null; end(); } }; }
  /* everything above is laid out and held still (html.hg-wait pauses the lines); the caller starts it once the frame is quiet */
  return ()=>{ document.documentElement.classList.remove('hg-wait'); if(an){ an.play(); EV.forEach(k=>addEventListener(k,quit,{passive:true})); } else setTimeout(end,T1); };
}
try{ if(sessionStorage.getItem('fv:glide')&&document.querySelector('.rungs')&&!window.LADDER_DESK) heightsHold(); }catch(e){}
/* the desk: never jumps; it keeps where you were on the index between visits */
function deskScroll(){ if(deskScroll.done) return; deskScroll.done=1;
  let y=null; try{ y=JSON.parse(localStorage.getItem('desk:iscroll')||'null'); }catch(e){}
  if(typeof y==='number') [60,400,1200].forEach(t=>setTimeout(()=>window.scrollTo(0,y),t));
  let tk=0; window.addEventListener('scroll',()=>{ clearTimeout(tk); tk=setTimeout(()=>{ try{ localStorage.setItem('desk:iscroll',JSON.stringify(window.scrollY)); }catch(e){} },300); },{passive:true}); }

function ready(f){ if(document.readyState==='loading') document.addEventListener('DOMContentLoaded',f); else f(); }
window.Rung={tex,col,stepper,plane,ready,renderAll,_desk:deskHTML};
ready(()=>{ renderAll(document); if(ROLL()) setTimeout(()=>{ try{ LadderRoll.pics(document); }catch(e){} },0);
  [...document.querySelectorAll('.wrap h2,.wrap h3')].forEach((h,i)=>{ if(!h.id) h.id='sec-'+(i+1); });
  // marks run after the page script has had its turn
  setTimeout(marks,0);
  // deep links: #slide-N (first slides), #pic, #sec-N
  function jump(){ const m=(location.hash||'').match(/^#(slide-(\d+)|pic|sec-\d+)$/); if(!m) return;
    setTimeout(()=>{ let el; const S=(window.__steppers||[])[0];
      if(m[2]&&S){ S.show(+m[2]-1); el=S.container; } else if(m[1]==='pic') el=document.querySelector('section.pic'); else el=document.getElementById(m[1]);
      if(el) el.scrollIntoView({block:'start'}); },250); }
  window.addEventListener('hashchange',jump); jump();
  openRungButton(); introFold();
  /* a fresh page starts at its top. Inside the claude.ai frame the host can keep the old scroll offset
     when the frame moves to a new page, which landed readers halfway down; scrollIntoView also moves
     the frame's ancestors, so the top of the new page comes into view. Deep links (#…) keep their jump. */
  if(!location.hash){ try{ if('scrollRestoration' in history) history.scrollRestoration='manual'; }catch(e){}
    const top=()=>{ try{ window.scrollTo(0,0); const h=document.querySelector('header.top')||document.body; h.scrollIntoView({block:'start'}); }catch(e){} };
    if(document.querySelector('.rungs')){ if(window.LADDER_DESK) deskScroll(); else { window.__climbTo=climbTo; if(document.documentElement.classList.contains('lk-ready')) climbTo(false); } } /* 0.3.23: the lock reveals the list, then climbs once */
    else { top(); setTimeout(top,60); } }
  ladderBar();
});
})();

/* ---- MathGraph (shared grapher) ---- */
/* MathGraph (graph view, 0.67.22 on): one line draws whichever kind of graph it names.
   y = f(x) or f(x) alone; x = g(y); relations such as x^2 + y^2 = 4; regions such as y < x^2 or
   -1 < x < 2; pieces such as x^2 if x < 1; 3 - x if x >= 1; points (1, 2), (3, 4); a path
   (cos t, sin t); polar r = 1 + cos θ; slope fields y' = x - y; arrows (0,0) -> (2,1); terms
   a_n = 1/n; data 3, 5, 2; statements P ∧ Q ⇒ R (a truth table); links A-B, B-C or A->B, B->C
   (a network); sets A ∩ B' (set circles). Removable breaks, jumps and endless breaks are found and marked.
   Any number of lines, a colour for each, drag to pan, pinch, scroll or slide to zoom. */
(function(){
'use strict';
const SUP={'⁰':'0','¹':'1','²':'2','³':'3','⁴':'4','⁵':'5','⁶':'6','⁷':'7','⁸':'8','⁹':'9','⁻':'-','⁺':'+','ⁿ':'n','ˣ':'x','½':'(1/2)'};
function normalize(s){
  s=s.replace(/[×·∙⋅]/g,'*').replace(/÷/g,'/').replace(/[−–]/g,'-').replace(/π/g,'pi').replace(/[θϑ]/g,'theta').replace(/∛/g,'cbrt').replace(/√/g,'sqrt').replace(/eˣ/g,'e^x');
  s=s.replace(/[⁰¹²³⁴⁵⁶⁷⁸⁹⁻⁺ⁿˣ]+/g,m=>'^('+[...m].map(c=>SUP[c]).join('')+')');
  s=s.replace(/½/g,'(1/2)').replace(/⅓/g,'(1/3)').replace(/¼/g,'(1/4)').replace(/¾/g,'(3/4)').replace(/⅔/g,'(2/3)').replace(/∞/g,'Infinity');
  return s;
}
function erf(x){ const t=1/(1+0.3275911*Math.abs(x)); const y=1-(((((1.061405429*t-1.453152027)*t)+1.421413741)*t-0.284496736)*t+0.254829592)*t*Math.exp(-x*x); return x>=0?y:-y; }
function gamma(z){ if(z<0.5) return Math.PI/(Math.sin(Math.PI*z)*gamma(1-z)); z-=1; const g=7,c=[0.99999999999980993,676.5203681218851,-1259.1392167224028,771.32342877765313,-176.61502916214059,12.507343278686905,-0.13857109526572012,9.9843695780195716e-6,1.5056327351493116e-7]; let x=c[0]; for(let i=1;i<g+2;i++) x+=c[i]/(z+i); const t=z+g+0.5; return Math.sqrt(2*Math.PI)*Math.pow(t,z+0.5)*Math.exp(-t)*x; }
const fact=v=>gamma(v+1);
const FN={sin:Math.sin,cos:Math.cos,tan:Math.tan,asin:Math.asin,acos:Math.acos,atan:Math.atan,arcsin:Math.asin,arccos:Math.acos,arctan:Math.atan,
  sec:x=>1/Math.cos(x),csc:x=>1/Math.sin(x),cot:x=>1/Math.tan(x),sinh:Math.sinh,cosh:Math.cosh,tanh:Math.tanh,
  sqrt:Math.sqrt,cbrt:Math.cbrt,ln:Math.log,log:Math.log10,exp:Math.exp,abs:Math.abs,floor:Math.floor,ceil:Math.ceil,round:Math.round,sign:Math.sign,
  erf:erf,gamma:gamma,frac:x=>x-Math.floor(x),bell:x=>Math.exp(-x*x/2)/Math.sqrt(2*Math.PI)};
/* where each function can break: its "watch" points (zeros of these give a hole, wall, jump or end) */
const WATCH={tan:a=>Math.cos(a),sec:a=>Math.cos(a),csc:a=>Math.sin(a),cot:a=>Math.sin(a),ln:a=>a,log:a=>a,sqrt:a=>a,
  asin:a=>(a-1)*(a+1),acos:a=>(a-1)*(a+1),arcsin:a=>(a-1)*(a+1),arccos:a=>(a-1)*(a+1),floor:a=>Math.sin(Math.PI*a),ceil:a=>Math.sin(Math.PI*a),
  round:a=>Math.cos(Math.PI*a),sign:a=>a,frac:a=>Math.sin(Math.PI*a),gamma:a=>a<=0.5?Math.sin(Math.PI*a):1};
const PARAMS=['a','b','c','k'];
const NAMES=[...Object.keys(FN),'pi','e','x','y','n','t','theta','Infinity'].concat(PARAMS).sort((p,q)=>q.length-p.length);
function tokenize(s){
  const t=[]; let i=0;
  while(i<s.length){ const ch=s[i];
    if(/\s/.test(ch)){i++;continue;}
    if(/[0-9.]/.test(ch)){ let j=i; while(j<s.length&&/[0-9.]/.test(s[j])) j++; if(s[j]==='e'&&/[0-9]/.test(s[j+1]||'')&&false) j++; t.push({k:'num',v:parseFloat(s.slice(i,j))}); i=j; continue; }
    if(/[a-zA-Z]/.test(ch)){ let j=i; while(j<s.length&&/[a-zA-Z]/.test(s[j])) j++; let w=s.slice(i,j); i=j;
      while(w.length){ let m=null; for(const name of NAMES){ if(w.startsWith(name)){ m=name; break; } }
        if(!m) throw new Error('unknown name “'+w+'”'); t.push({k:FN[m]?'fn':'id',v:m}); w=w.slice(m.length); }
      continue; }
    if('+-*/^()!|,'.includes(ch)){ t.push({k:'op',v:ch}); i++; continue; }
    throw new Error('unexpected “'+ch+'”');
  }
  return t;
}
/* parse an expression; returns {f, params, vars, watch}. x, t, n and θ are all the free variable; y is y. */
function parseExpr(src){
  const toks=tokenize(normalize(src)); let p=0; const used=new Set(), vars=new Set(), watch=[];
  const peek=()=>toks[p], next=()=>toks[p++];
  const isOp=(v)=>peek()&&peek().k==='op'&&peek().v===v;
  const startsPrimary=()=>{ const q=peek(); return q && (q.k==='num'||q.k==='id'||q.k==='fn'||(q.k==='op'&&(q.v==='('||q.v==='|'))); };
  function expr(){ let a=term(); while(isOp('+')||isOp('-')){ const o=next().v, b=term(), A=a; a= o==='+'? (e=>A(e)+b(e)) : (e=>A(e)-b(e)); } return a; }
  function term(){ let a=unary(); for(;;){ if(isOp('*')||isOp('/')){ const o=next().v, b=unary(), A=a; if(o==='/') watch.push(b); a= o==='*'?(e=>A(e)*b(e)):(e=>{ const d=b(e); return d===0?NaN:A(e)/d; }); }
      else if(startsPrimary() && !(peek().k==='op'&&peek().v==='|'&&absDepth>0)){ const b=unary(), A=a; a=e=>A(e)*b(e); } else break; } return a; }
  function unary(){ if(isOp('-')){ next(); const a=unary(); return e=>-a(e); } if(isOp('+')){ next(); return unary(); } return power(); }
  function power(){ const b=postfix(); if(isOp('^')){ next(); const ex=unary(); watch.push(b); return e=>{ const B=b(e); return B!==B?NaN:Math.pow(B,ex(e)); }; } return b; }
  function postfix(){ let a=primary(); while(isOp('!')){ next(); const A=a; watch.push(e=>{ const v=A(e)+1; return v<=0.5?Math.sin(Math.PI*v):1; }); a=e=>fact(A(e)); } return a; }
  let absDepth=0;
  function primary(){ const q=next(); if(!q) throw new Error('the expression ends too soon');
    if(q.k==='num'){ const v=q.v; return ()=>v; }
    if(q.k==='op'&&q.v==='('){ const a=expr(); if(!isOp(')')) throw new Error('a “(” is never closed'); next(); return a; }
    if(q.k==='op'&&q.v==='|'){ absDepth++; const a=expr(); absDepth--; if(!isOp('|')) throw new Error('a “|” is never closed'); next(); return e=>Math.abs(a(e)); }
    if(q.k==='fn'){ const f=FN[q.v]; let arg;
      if(isOp('(')){ next(); arg=expr(); if(!isOp(')')) throw new Error('a “(” is never closed'); next(); }
      else arg=power();
      if(WATCH[q.v]){ const w=WATCH[q.v], A=arg; watch.push(e=>w(A(e))); }
      let fn=e=>f(arg(e));
      if(isOp('^')){ next(); const ex=unary(), F=fn; fn=e=>Math.pow(F(e),ex(e)); }
      return fn; }
    if(q.k==='id'){ const n=q.v;
      if(n==='x'||n==='n'||n==='t'||n==='theta'){ vars.add(n); return e=>e.x; }
      if(n==='y'){ vars.add('y'); return e=>e.y; }
      if(n==='pi') return ()=>Math.PI;
      if(n==='e') return ()=>Math.E;
      if(n==='Infinity') return ()=>Infinity;
      used.add(n); return e=>e[n]; }
    throw new Error('unexpected “'+q.v+'”');
  }
  const f=expr(); if(p<toks.length) throw new Error('unexpected “'+(toks[p].v)+'”');
  return {f,params:[...used],vars,watch};
}
/* the old entry point: a function of x, with any "y =" in front dropped */
function parse(src){ const r=parseExpr(String(src).replace(/^\s*(?:y|f\s*\(\s*x\s*\))\s*=\s*/,'')); return {f:r.f,params:r.params}; }

/* ---------- splitting a line ---------- */
function topSplit(s,seps){ const out=[]; let d=0,last=0;
  for(let i=0;i<s.length;i++){ const ch=s[i]; if(ch==='('||ch==='['||ch==='{') d++; else if(ch===')'||ch===']'||ch==='}') d--; else if(d===0&&seps.includes(ch)){ out.push(s.slice(last,i)); last=i+1; } }
  out.push(s.slice(last)); return out; }
const CMP=/(<=|>=|≤|≥|<|>|=)/;
function cmpSplit(s){ const parts=[], ops=[]; let d=0,last=0;
  for(let i=0;i<s.length;i++){ const ch=s[i]; if(ch==='('||ch==='[') d++; else if(ch===')'||ch===']') d--;
    else if(d===0&&'<>=≤≥'.includes(ch)){ let op=ch; if((ch==='<'||ch==='>')&&s[i+1]==='='){ op=ch+'='; } parts.push(s.slice(last,i)); ops.push(op); i+=op.length-1; last=i+1; } }
  parts.push(s.slice(last)); return {parts,ops}; }
const opTest={'<':(a,b)=>a<b,'>':(a,b)=>a>b,'<=':(a,b)=>a<=b+1e-12,'>=':(a,b)=>a>=b-1e-12,'≤':(a,b)=>a<=b+1e-12,'≥':(a,b)=>a>=b-1e-12,'=':(a,b)=>Math.abs(a-b)<1e-9};
/* a condition such as -1 < x <= 2 (several joined by "and") -> {test, diffs:[{f,strict}], params, vars} */
function parseCond(s){ const ands=s.split(/\band\b|∧|&/); const tests=[], diffs=[], params=new Set(), vars=new Set();
  ands.forEach(a=>{ const {parts,ops}=cmpSplit(a); if(!ops.length) throw new Error('“'+a.trim()+'” has no <, > or ='); const fs=parts.map(q=>{ const r=parseExpr(q); r.params.forEach(x=>params.add(x)); r.vars.forEach(x=>vars.add(x)); return r.f; });
    ops.forEach((o,i)=>{ const A=fs[i],B=fs[i+1],T=opTest[o]; tests.push(e=>T(A(e),B(e))); diffs.push({f:e=>A(e)-B(e),strict:o==='<'||o==='>'}); }); });
  return {test:e=>tests.every(t=>t(e)),diffs,params:[...params],vars}; }
function rangeOf(s,v){ // "0 < t < 6", "t from 0 to 4pi", "t in [0, 2pi]"
  let m=s.match(/(?:from)\s*(.+?)\s*to\s*(.+)$/); if(m) return [parseExpr(m[1]).f({}),parseExpr(m[2]).f({})];
  m=s.match(/\[\s*(.+?)\s*,\s*(.+?)\s*\]/); if(m) return [parseExpr(m[1]).f({}),parseExpr(m[2]).f({})];
  const {parts,ops}=cmpSplit(s); if(ops.length===2) return [parseExpr(parts[0]).f({}),parseExpr(parts[2]).f({})];
  return null; }

/* ---------- logic: P ∧ Q ⇒ R ---------- */
function parseLogic(src){
  let s=src.replace(/\b(and)\b/gi,'∧').replace(/\b(or)\b/gi,'∨').replace(/\b(not)\b/gi,'¬').replace(/\b(xor)\b/gi,'⊕').replace(/\b(iff)\b/gi,'⇔').replace(/\b(implies|then)\b/gi,'⇒').replace(/\bif\b/gi,'')
    .replace(/<->|<=>|↔|≡/g,'⇔').replace(/->|=>|→|⊃/g,'⇒').replace(/&&?|\^|·/g,'∧').replace(/\|\|?|\bv\b|\+/g,'∨').replace(/[~!¬]/g,'¬').replace(/⊤/g,'1').replace(/⊥/g,'0');
  const toks=[]; for(const ch of s){ if(/\s/.test(ch)) continue; if(/[A-Z01]/.test(ch)||'¬∧∨⊕⇒⇔()\''.includes(ch)) toks.push(ch); else throw new Error('unexpected “'+ch+'” in a statement'); }
  let p=0; const peek=()=>toks[p], vars=new Set();
  const node=(op,a,b)=>({op,a,b});
  function iff(){ let a=imp(); while(peek()==='⇔'){ p++; a=node('⇔',a,imp()); } return a; }
  function imp(){ const a=xor(); if(peek()==='⇒'){ p++; return node('⇒',a,imp()); } return a; }
  function xor(){ let a=or(); while(peek()==='⊕'){ p++; a=node('⊕',a,or()); } return a; }
  function or(){ let a=and(); while(peek()==='∨'){ p++; a=node('∨',a,and()); } return a; }
  function and(){ let a=not(); while(peek()==='∧'||(peek()&&/[A-Z(¬01]/.test(peek()))){ if(peek()==='∧') p++; a=node('∧',a,not()); } return a; }
  function not(){ if(peek()==='¬'){ p++; return node('¬',not()); } let a=atom(); while(peek()==='\''){ p++; a=node('¬',a); } return a; }
  function atom(){ const q=toks[p++]; if(!q) throw new Error('the statement ends too soon');
    if(q==='('){ const a=iff(); if(toks[p++]!==')') throw new Error('a “(” is never closed'); return a; }
    if(q==='0'||q==='1') return {op:'c',v:q==='1'}; if(/[A-Z]/.test(q)){ vars.add(q); return {op:'v',v:q}; } throw new Error('unexpected “'+q+'”'); }
  const t=iff(); if(p<toks.length) throw new Error('unexpected “'+toks[p]+'”');
  const show=n=>n.op==='v'?n.v:n.op==='c'?(n.v?'⊤':'⊥'):n.op==='¬'?'¬'+(n.a.op==='v'||n.a.op==='c'||n.a.op==='¬'?show(n.a):'('+show(n.a)+')'):(wrap(n.a,n.op)+' '+n.op+' '+wrap(n.b,n.op));
  const RANK={'⇔':0,'⇒':1,'⊕':2,'∨':3,'∧':4};
  const wrap=(c,op)=>(c.op in RANK&&RANK[c.op]<=RANK[op])?'('+show(c)+')':show(c);
  const ev=(n,m)=>n.op==='v'?m[n.v]:n.op==='c'?n.v:n.op==='¬'?!ev(n.a,m):n.op==='∧'?ev(n.a,m)&&ev(n.b,m):n.op==='∨'?ev(n.a,m)||ev(n.b,m):n.op==='⊕'?ev(n.a,m)!==ev(n.b,m):n.op==='⇒'?(!ev(n.a,m)||ev(n.b,m)):ev(n.a,m)===ev(n.b,m);
  const cols=[], seen=new Set(); (function walk(n){ if(n.op==='v'||n.op==='c') return; if(n.a) walk(n.a); if(n.b) walk(n.b); const k=show(n); if(!seen.has(k)){ seen.add(k); cols.push(n); } })(t);
  return {vars:[...vars].sort(),tree:t,cols,show,ev}; }

/* ---------- networks: A-B, B-C:3, A->C, A->A ---------- */
const NODE="[A-Za-z][A-Za-z0-9']*|\\d+";
const EDGE=new RegExp('^\\s*('+NODE+')((?:\\s*(?:<->|↔|->|→|—|–|-)\\s*(?:'+NODE+'))+)\\s*(?:[:=]\\s*(-?[\\d.]+))?\\s*$');
function parseNet(src){ const s=src.replace(/^\s*(?:graph|net|network)\s*:?/i,''); const N=[], E=[]; const add=n=>{ if(!N.includes(n)) N.push(n); };
  topSplit(s,',;').forEach(it=>{ if(!it.trim()) return; if(/^\s*([A-Za-z][A-Za-z0-9']*|\d+)\s*$/.test(it)){ add(it.trim()); return; }
    const m=it.match(EDGE); if(!m) throw new Error('“'+it.trim()+'” is not a link like A-B or A->B');
    const parts=it.replace(/[:=]\s*-?[\d.]+\s*$/,'').split(/\s*(<->|↔|->|→|—|–|-)\s*/).map(x=>x.trim()).filter(x=>x!=='');
    for(let i=0;i+2<parts.length;i+=2){ const a=parts[i], op=parts[i+1], b=parts[i+2]; add(a); add(b); E.push({a,b,dir:op==='->'||op==='→'?1:op==='<->'||op==='↔'?2:0,w:m[3]!==undefined?m[3]:null}); } });
  return {N,E}; }
function looksNet(s){ if(/^\s*(?:graph|net|network)\s*:?/i.test(s)) return true; const it=topSplit(s,',;').filter(x=>x.trim()); if(it.length<2) return false;
  let edges=0; for(const x of it){ if(/^\s*[A-Z][A-Za-z0-9']*\s*$/.test(x)) continue; const m=x.match(EDGE); if(!m) return false; if(!/^[A-Z0-9]/.test(m[1].trim())) return false; edges++; } return edges>0; }

/* ---------- sets: A ∩ B', A ∪ (B \ C) ---------- */
function parseSets(src){ let s=src.replace(/^\s*sets?\s*:?/i,'').replace(/\bcap\b|\band\b|∧|&/g,'∩').replace(/\bcup\b|\bor\b|∨|\|/g,'∪').replace(/[\\−]|\bminus\b|(?<=[A-Z')\s])-(?=[\sA-Z(])/g,'∖').replace(/ᶜ|\^c/g,"'").replace(/Δ|△|⊕/g,'Δ');
  const toks=[]; for(const ch of s){ if(/\s/.test(ch)) continue; if(/[A-CU∅]/.test(ch)||'∩∪∖Δ()\''.includes(ch)) toks.push(ch); else throw new Error('unexpected “'+ch+'” in sets: use A, B, C, U, ∩, ∪, \\, Δ and \''); }
  let p=0; const peek=()=>toks[p], used=new Set();
  function un(){ let a=it(); while(peek()==='∪'||peek()==='∖'||peek()==='Δ'){ const o=toks[p++], b=it(), A=a; a=o==='∪'?(m=>A(m)||b(m)):o==='∖'?(m=>A(m)&&!b(m)):(m=>A(m)!==b(m)); } return a; }
  function it(){ let a=co(); while(peek()==='∩'){ p++; const b=co(), A=a; a=m=>A(m)&&b(m); } return a; }
  function co(){ let a=at(); while(peek()==='\''){ p++; const A=a; a=m=>!A(m); } return a; }
  function at(){ const q=toks[p++]; if(!q) throw new Error('the set ends too soon'); if(q==='('){ const a=un(); if(toks[p++]!==')') throw new Error('a “(” is never closed'); return a; }
    if(q==='U') return ()=>true; if(q==='∅') return ()=>false; used.add(q); return m=>!!m[q]; }
  const f=un(); if(p<toks.length) throw new Error('unexpected “'+toks[p]+'”'); return {f,used}; }

/* ---------- one line -> a drawable item ---------- */
function stripY(s){ return s.replace(/^\s*(?:y|f\s*\(\s*x\s*\))\s*=\s*/,''); }
function compileLine(raw){
  const src=String(raw||'').trim(); if(!src) return null;
  const s=normalize(src);
  const P=new Set(), add=r=>{ (r.params||[]).forEach(x=>P.add(x)); return r; };
  const out=(o)=>Object.assign(o,{src,params:[...P]});
  // data 3, 5, 2
  let m=s.match(/^\s*data\s*:?\s*(.*)$/i);
  if(m){ const v=m[1].split(/[\s,;]+/).filter(Boolean).map(Number); if(!v.length||v.some(x=>!isFinite(x))) throw new Error('data takes numbers, like data 3, 5, 2'); return out({kind:'data',v}); }
  // sets
  if(/^\s*sets?\b/i.test(s)||(/[∩∪∖Δ']/.test(s)&&/^[\sA-CU∅∩∪∖Δ()'\\]+$/.test(s))){ const r=parseSets(s); return out({kind:'sets',f:r.f,used:r.used}); }
  // networks
  if(looksNet(src)){ const r=parseNet(src); return out({kind:'net',N:r.N,E:r.E}); }
  // statements
  if(/^\s*(?:table|statement)\s*:?/i.test(src)||(/[∧∨¬⇒⇔↔⊕]|\b(?:and|or|not|iff|implies|xor)\b|->|→/.test(src)&&/^[\sA-Z01()∧∨¬⇒⇔↔⊕⊤⊥~!&|^'<>=\-→·+]+$|^[\sA-Z01()'∧∨¬⇒⇔↔⊕~!&|^<>=\-→·+]*(?:\b(?:and|or|not|iff|implies|xor|if|then)\b[\sA-Z01()'∧∨¬⇒⇔↔⊕~!&|^<>=\-→·+]*)+$/i.test(src)&&/[A-Z]/.test(src)&&!/[a-z]/.test(src.replace(/\b(?:and|or|not|iff|implies|xor|if|then|table|statement)\b/gi,'')))){
    const r=parseLogic(src.replace(/^\s*(?:table|statement)\s*:?/i,'')); if(r.vars.length>5) throw new Error('at most five letters in a statement'); return out({kind:'logic',L:r}); }
  // slope field y' = f(x, y)
  m=s.match(/^\s*(?:y'|y′|dy\s*\/\s*dx)\s*=\s*(.+)$/); if(m){ const r=add(parseExpr(m[1])); return out({kind:'field',f:r.f}); }
  // polar r = f(θ)
  m=s.match(/^\s*r\s*=\s*(.+)$/);
  if(m){ const [body,rng]=topSplit(m[1],';').concat(['']); const b2=body.split(/\bfor\b/); const r=add(parseExpr(b2[0])); let R=rng||b2[1]?rangeOf(rng||b2[1]):null;
    if(!R){ const g=t=>r.f(Object.assign({x:t},DEFP)); let k=1; for(;k<=6;k++){ if([0.3,1.1,2.3].every(t=>{ const a=g(t),b=g(t+2*Math.PI*k); return Math.abs(a-b)<1e-6*(1+Math.abs(a)); })) break; } R=[0,2*Math.PI*(k>6?1:k)]; }
    return out({kind:'polar',f:r.f,R}); }
  // terms a_n = …
  m=s.match(/^\s*([a-z])\s*(?:_\s*n|\(\s*n\s*\)|ₙ)\s*=\s*(.+)$/); if(m){ const r=add(parseExpr(m[2])); return out({kind:'seq',f:r.f}); }
  // arrows (0,0) -> (2,1); vec(2,1); <2,1>
  if(/->|→/.test(s)&&/\(/.test(s)){ const segs=topSplit(s,',;').join('|'); const A=[]; s.split(/\s*;\s*|\)\s*,\s*(?=\()/).forEach(()=>{});
    const re=/\(([^()]*(?:\([^()]*\)[^()]*)*)\)\s*(?:->|→)\s*\(([^()]*(?:\([^()]*\)[^()]*)*)\)/g; let q;
    while((q=re.exec(s))){ const p1=topSplit(q[1],',').map(t=>add(parseExpr(t)).f), p2=topSplit(q[2],',').map(t=>add(parseExpr(t)).f); if(p1.length!==2||p2.length!==2) throw new Error('an arrow joins two points, like (0,0) -> (2,1)'); A.push([p1,p2]); }
    if(!A.length) throw new Error('an arrow joins two points, like (0,0) -> (2,1)'); void segs; return out({kind:'arrows',A}); }
  m=s.match(/^\s*(?:vec\s*\(|<)(.+?)(?:\)|>)\s*$/); if(m&&!/[<>=]/.test(m[1])){ const p2=topSplit(m[1],',').map(t=>add(parseExpr(t)).f); if(p2.length===2) return out({kind:'arrows',A:[[[()=>0,()=>0],p2]]}); }
  // tuples: points or a path in t
  if(/^\s*\(/.test(s)){ const [body,...rest]=s.split(/;|\bfor\b/); const groups=[]; let d=0,start=-1;
    for(let i=0;i<body.length;i++){ const ch=body[i]; if(ch==='('){ if(d===0) start=i; d++; } else if(ch===')'){ d--; if(d===0) groups.push(body.slice(start+1,i)); } }
    const tuples=groups.map(g=>topSplit(g,',')); if(tuples.length&&tuples.every(t=>t.length===2)){
      const parsed=tuples.map(t=>t.map(x=>add(parseExpr(x)))); const usesT=parsed.some(t=>t.some(r=>r.vars.has('t')||r.vars.has('theta')||r.vars.has('x')));
      if(usesT){ if(parsed.length!==1) throw new Error('one path at a time: (cos t, sin t)'); const R=rest.length?rangeOf(rest.join(' ')):(/(sin|cos|tan)/.test(body)?[0,2*Math.PI]:[-5,5]); return out({kind:'param',fx:parsed[0][0].f,fy:parsed[0][1].f,R:R||[0,2*Math.PI]}); }
      return out({kind:'points',P:parsed.map(t=>[t[0].f,t[1].f])}); } }
  // pieces: x^2 if x < 1; 3 - x if x >= 1   (or  expr, cond)
  const body=stripY(s); const pcs=topSplit(body,';').filter(x=>x.trim());
  const pieceOf=t=>{ let mm=t.match(/^(.*?)\s*\bif\b\s*(.+)$/); if(!mm){ const cs=topSplit(t,','); if(cs.length===2&&CMP.test(cs[1])&&!CMP.test(cs[0])) mm=[0,cs[0],cs[1]]; }
    return mm?{e:mm[1],c:mm[2]}:null; };
  const asPieces=pcs.map(pieceOf);
  if(asPieces.length&&asPieces.every(x=>x)&&(pcs.length>1||asPieces[0])){
    const list=asPieces.map(q=>{ const r=add(parseExpr(q.e)); const c=parseCond(q.c); c.params.forEach(x=>P.add(x)); return {f:r.f,c,watch:r.watch}; });
    const f=e=>{ for(const q of list) if(q.c.test(e)) return q.f(e); return NaN; };
    const watch=[].concat(...list.map(q=>q.watch.concat(q.c.diffs.map(d=>d.f))));
    return out({kind:'fn',f,watch}); }
  // comparisons
  const {parts,ops}=cmpSplit(s);
  if(ops.some(o=>o!=='=')||topSplit(s,',').length>1&&/[<>≤≥]/.test(s)){ const c=parseCond(s.replace(/,/g,' and ')); c.params.forEach(x=>P.add(x)); return out({kind:'region',c}); }
  if(ops.length===1){ const L=parts[0].trim(), Rt=parts[1];
    if(/^(?:y|f\s*\(\s*x\s*\))$/.test(L)){ const r=add(parseExpr(Rt)); if(!r.vars.has('y')) return out({kind:'fn',f:r.f,watch:r.watch}); }
    if(L==='x'){ const r=add(parseExpr(Rt)); if(!r.vars.has('x')) return out({kind:'xfn',f:e=>r.f({...e,x:e.y}),g:r.f,watch:r.watch,yvar:true}); }
    const a=add(parseExpr(L)), b=add(parseExpr(Rt)); return out({kind:'rel',F:e=>a.f(e)-b.f(e)}); }
  if(ops.length>1) throw new Error('use < or ≤ to chain, like -1 < x < 2');
  const r=add(parseExpr(s)); if(r.vars.has('y')) throw new Error('add = or < to say what to do with y');
  return out({kind:'fn',f:r.f,watch:r.watch});
}
const DEFP={a:1,b:1,c:0,k:1};
const SIDE={logic:1,net:1,sets:1};

/* ---------- breaks: holes, walls, jumps and ends ---------- */
function snap(x){ const r=Math.round(x*1e6)/1e6; if(Math.abs(x-r)<1e-9) return r; const q=Math.round(x/(Math.PI/12)); if(Math.abs(x-q*Math.PI/12)<1e-9) return q*Math.PI/12; return x; }
function rootsOf(c,x0,x1,N){ const out=[]; const xs=[], vs=[];
  for(let i=0;i<=N;i++){ const x=x0+(x1-x0)*i/N; let v; try{ v=c(x); }catch(e){ v=NaN; } xs.push(x); vs.push(v); }
  const push=x=>{ x=snap(x); if(!out.length||Math.abs(out[out.length-1]-x)>(x1-x0)*1e-9) out.push(x); };
  for(let i=0;i<=N;i++){ const v=vs[i]; if(!isFinite(v)) continue;
    if(v===0){ push(xs[i]); continue; }
    if(i<N&&isFinite(vs[i+1])&&v*vs[i+1]<0){ let a=xs[i],b=xs[i+1],fa=v; for(let k=0;k<60;k++){ const mid=(a+b)/2, fm=c(mid); if(!isFinite(fm)) break; if(fm===0){ a=b=mid; break; } if(fa*fm<0) b=mid; else { a=mid; fa=fm; } }
      const r=(a+b)/2, fr=Math.abs(c(r)); if(fr<1e-6*(1+Math.abs(v)+Math.abs(vs[i+1]))) push(r); }
    else if(i>0&&i<N&&isFinite(vs[i-1])&&isFinite(vs[i+1])&&Math.abs(v)<=Math.abs(vs[i-1])&&Math.abs(v)<=Math.abs(vs[i+1])&&v*vs[i-1]>0&&v*vs[i+1]>0){ // even zero
      let a=xs[i-1],b=xs[i+1]; const g=0.381966; for(let k=0;k<80;k++){ const p1=a+g*(b-a),p2=b-g*(b-a); if(Math.abs(c(p1))<Math.abs(c(p2))) b=p2; else a=p1; }
      const r=(a+b)/2; if(Math.abs(c(r))<1e-9) push(r); } }
  return out; }
function findBreaks(item,env,x0,x1,s,N){
  const f=x=>{ try{ return item.f(env(x)); }catch(e){ return NaN; } };
  let cand=[]; (item.watch||[]).forEach(w=>{ cand=cand.concat(rootsOf(x=>w(env(x)),x0,x1,N)); if(cand.length>600) cand.length=600; });
  cand.sort((a,b)=>a-b); const xs=cand.filter((x,i)=>i===0||x-cand[i-1]>1e-9*(x1-x0));
  const h1=0.5/s, hs=[h1,h1*1e-3,h1*1e-6], tol=1.2/s; const out=[];
  const side=(x,d)=>{ const v=hs.map(h=>f(x+d*h)); if(!isFinite(v[2])){ return isFinite(v[0])&&Math.abs(v[0])>1e3/s?{t:'wall'}:{t:'none'}; }
    if(!isFinite(v[0])||!isFinite(v[1])) return {t:'conv',v:v[2]};
    const d1=Math.abs(v[1]-v[0]), d2=Math.abs(v[2]-v[1]); if(d2<=Math.max(d1*0.35,1e-12*(1+Math.abs(v[2])))){ const r=d1>0?d2/d1:0; return {t:'conv',v:r>0&&r<1?v[2]+(v[2]-v[1])*r/(1-r):v[2]}; } return {t:'wall',sign:Math.sign(v[2])}; };
  for(const x of xs){ const L=side(x,-1), R=side(x,1), v=f(x), fin=isFinite(v);
    if(L.t==='wall'||R.t==='wall'){ out.push({x,t:'wall',L,R}); continue; }
    if(L.t==='conv'&&R.t==='conv'){ if(Math.abs(L.v-R.v)<tol){ const m=(L.v+R.v)/2; if(fin&&Math.abs(v-m)<tol) continue; out.push({x,t:'hole',m,v:fin?v:null}); }
      else out.push({x,t:'jump',L:L.v,R:R.v,v:fin?v:null}); continue; }
    if(L.t==='conv'||R.t==='conv'){ const e=L.t==='conv'?L.v:R.v; out.push({x,t:'end',m:e,closed:fin&&Math.abs(v-e)<tol,side:L.t==='conv'?-1:1}); } }
  return out; }

/* ---------- colours ---------- */
const DEFCOL=['--ember','--teal','--gold','#7b5cc4','#3c8d4a','#c4487e','#2f6fb3','#9a6a2f','#4a9a9a','#b04a3a'];
let _cx=null; function hexOf(cssColor){ if(!_cx) _cx=document.createElement('canvas').getContext('2d'); _cx.fillStyle='#000'; _cx.fillStyle=cssColor; const v=_cx.fillStyle; if(v[0]==='#') return v; const m=v.match(/[\d.]+/g)||[0,0,0]; return '#'+m.slice(0,3).map(n=>(+n|0).toString(16).padStart(2,'0')).join(''); }
function rgba(hex,a){ const h=hexOf(hex).slice(1); return 'rgba('+parseInt(h.slice(0,2),16)+','+parseInt(h.slice(2,4),16)+','+parseInt(h.slice(4,6),16)+','+a+')'; }
const cssv=n=>getComputedStyle(document.documentElement).getPropertyValue(n).trim();
function colourOf(i,chosen){ if(chosen) return chosen; const d=DEFCOL[i%DEFCOL.length]; return d[0]==='-'?(cssv(d)||'#888'):d; }

/* ---------- painting the plane ---------- */
function paint(c,W,H,view,items,o){
  o=o||{}; const col=n=>cssv(n)||'#888';
  const X=x=>W/2+(x-view.cx)*view.s, Y=y=>H/2-(y-view.cy)*view.s, IX=px=>view.cx+(px-W/2)/view.s, IY=py=>view.cy-(py-H/2)/view.s;
  const CL=v=>Math.max(-8*H,Math.min(9*H,v));
  c.fillStyle=col('--card'); c.fillRect(0,0,W,H);
  const raw=(o.thumb?45:70)/view.s, pw=Math.pow(10,Math.floor(Math.log10(raw))), mm=raw/pw, step=(mm<=1?1:mm<=2?2:mm<=5?5:10)*pw;
  c.lineWidth=1; c.strokeStyle=col('--grid'); c.beginPath();
  for(let gx=Math.ceil(IX(0)/step)*step; gx<=IX(W); gx+=step){ c.moveTo(X(gx),0); c.lineTo(X(gx),H); }
  for(let gy=Math.ceil(IY(H)/step)*step; gy<=IY(0); gy+=step){ c.moveTo(0,Y(gy)); c.lineTo(W,Y(gy)); }
  c.stroke();
  c.strokeStyle=col('--muted'); c.lineWidth=1.3; c.beginPath(); c.moveTo(0,Y(0)); c.lineTo(W,Y(0)); c.moveTo(X(0),0); c.lineTo(X(0),H); c.stroke();
  if(!o.thumb){ c.font='11px Nunito, system-ui, sans-serif'; c.fillStyle=col('--muted');
    const fmt=v=>{ const r=Math.round(v/step)*step; return Math.abs(r)<step*1e-6?'0':(+r.toPrecision(6)).toString(); };
    c.textAlign='center'; const ly=Math.min(H-4,Math.max(12,Y(0)+13));
    for(let gx=Math.ceil(IX(0)/step)*step; gx<=IX(W); gx+=step){ if(Math.abs(gx)<step/2) continue; c.fillText(fmt(gx),X(gx),ly); }
    c.textAlign='left'; const lx=Math.min(W-40,Math.max(4,X(0)+5));
    for(let gy=Math.ceil(IY(H)/step)*step; gy<=IY(0); gy+=step){ if(Math.abs(gy)<step/2) continue; c.fillText(fmt(gy),lx,Y(gy)-3); } }
  const card=col('--card'); const lw=o.thumb?2:2.6, dotR=o.thumb?3.2:4.5;
  const dot=(x,y,clr,open)=>{ c.beginPath(); c.arc(X(x),Y(y),dotR,0,7); if(open){ c.fillStyle=card; c.fill(); c.lineWidth=2; c.strokeStyle=clr; c.stroke(); } else { c.fillStyle=clr; c.fill(); } };
  const arrowHead=(x1,y1,x2,y2,clr)=>{ const a=Math.atan2(y2-y1,x2-x1), L=o.thumb?7:10; c.fillStyle=clr; c.beginPath(); c.moveTo(x2,y2); c.lineTo(x2-L*Math.cos(a-0.4),y2-L*Math.sin(a-0.4)); c.lineTo(x2-L*Math.cos(a+0.4),y2-L*Math.sin(a+0.4)); c.closePath(); c.fill(); };
  const grid=(cell,F)=>{ const nx=Math.ceil(W/cell)+1, ny=Math.ceil(H/cell)+1, v=new Float64Array(nx*ny); for(let j=0;j<ny;j++) for(let i=0;i<nx;i++){ let z; try{ z=F(IX(i*cell),IY(j*cell)); }catch(e){ z=NaN; } v[j*nx+i]=z; } return {nx,ny,v,cell}; };
  const contour=(F,clr,dash,width)=>{ const cell=o.thumb?4:3, g=grid(cell,F); c.strokeStyle=clr; c.lineWidth=width||lw; c.setLineDash(dash?[6,4]:[]); c.beginPath();
    const {nx,ny,v}=g; const ok=(px,py,a,b)=>{ let z; try{ z=F(IX(px),IY(py)); }catch(e){ return false; } return isFinite(z)&&Math.abs(z)<=0.25*Math.max(Math.abs(a),Math.abs(b))+1e-9; };
    for(let j=0;j<ny-1;j++) for(let i=0;i<nx-1;i++){ const a=v[j*nx+i],b=v[j*nx+i+1],d=v[(j+1)*nx+i],e=v[(j+1)*nx+i+1]; if(!(isFinite(a)&&isFinite(b)&&isFinite(d)&&isFinite(e))) continue;
      const P=[]; const x0=i*cell,y0=j*cell;
      const edge=(p,q,ax,ay,bx,by)=>{ if((p<0)!==(q<0)){ const t=p/(p-q); const px=ax+(bx-ax)*t, py=ay+(by-ay)*t; if(ok(px,py,p,q)) P.push([px,py]); } };
      edge(a,b,x0,y0,x0+cell,y0); edge(b,e,x0+cell,y0,x0+cell,y0+cell); edge(d,e,x0,y0+cell,x0+cell,y0+cell); edge(a,d,x0,y0,x0,y0+cell);
      if(P.length>=2){ c.moveTo(P[0][0],P[0][1]); c.lineTo(P[1][0],P[1][1]); } if(P.length===4){ c.moveTo(P[2][0],P[2][1]); c.lineTo(P[3][0],P[3][1]); } }
    c.stroke(); c.setLineDash([]); };
  const res={traces:[]};
  items.forEach(it=>{ if(!it||SIDE[it.kind]) return; const clr=it.color, env=it.env;
    c.setLineDash([]); c.lineWidth=lw; c.strokeStyle=clr; c.fillStyle=clr;
    if(it.kind==='fn'||it.kind==='xfn'){ const sideways=it.kind==='xfn';
      const f=sideways?(y=>{ try{ return it.g(env(y)); }catch(e){ return NaN; } }):(x=>{ try{ return it.f(env(x)); }catch(e){ return NaN; } });
      const A0=sideways?IY(H):IX(0), A1=sideways?IY(0):IX(W), span=sideways?H:W;
      const P=(a,b)=>sideways?[X(b),Y(a)]:[X(a),Y(b)];
      const br=findBreaks({f:sideways?(e=>it.g(e)):it.f,watch:it.watch},env,A0,A1,view.s,Math.min(1200,Math.ceil(span*1.5)));
      const cuts=br.filter(b=>b.t!=='hole').map(b=>b.x); const tiny=1e-7/view.s;
      const draw=(fx,dash,width)=>{ c.strokeStyle=clr; c.lineWidth=width; c.setLineDash(dash?[5,4]:[]); c.beginPath(); let pen=false, prev=null; let ci=0;
        const stepA=(A1-A0)/(span*2);
        const put=(a,b)=>{ const [px,py]=P(a,b); if(!isFinite(b)){ pen=false; prev=null; return; } const cpx=CL(px),cpy=CL(py);
          if(pen&&prev&&Math.abs((sideways?cpx-prev[0]:cpy-prev[1]))>span*0.75){ // a big leap that no watch caught: look closer
            const mid=fx((a+prev[2])/2); const mv=sideways?X(mid):Y(mid); const lo=Math.min(sideways?prev[0]:prev[1],sideways?cpx:cpy), hi=Math.max(sideways?prev[0]:prev[1],sideways?cpx:cpy);
            if(!(isFinite(mid)&&mv>=lo-2&&mv<=hi+2)) pen=false; }
          if(!pen){ c.moveTo(cpx,cpy); pen=true; } else c.lineTo(cpx,cpy); prev=[cpx,cpy,a]; };
        for(let a=A0; a<=A1+stepA; a+=stepA){
          while(ci<cuts.length&&cuts[ci]<=a){ const xc=cuts[ci]; const l=fx(xc-tiny); if(pen&&isFinite(l)) put(xc-tiny,l); pen=false; prev=null; const r=fx(xc+tiny); if(isFinite(r)) put(xc+tiny,r); ci++; }
          put(a,fx(a)); }
        c.stroke(); c.setLineDash([]); };
      draw(f,false,lw);
      if(o.slope&&!sideways){ const h=1e-5*Math.max(1,1/view.s); draw(x=>(f(x+h)-f(x-h))/(2*h),true,1.6); }
      if(br.length<=150) br.forEach(b=>{ const at=(a,bv,open)=>{ const [px,py]=P(a,bv); c.beginPath(); c.arc(px,py,dotR,0,7); if(open){ c.fillStyle=card; c.fill(); c.lineWidth=2; c.strokeStyle=clr; c.stroke(); } else { c.fillStyle=clr; c.fill(); } };
        if(b.t==='wall'){ c.strokeStyle=clr; c.globalAlpha=.6; c.lineWidth=1.3; c.setLineDash([6,5]); c.beginPath(); const [px,py]=P(b.x,0); if(sideways){ c.moveTo(0,py); c.lineTo(W,py); } else { c.moveTo(px,0); c.lineTo(px,H); } c.stroke(); c.setLineDash([]); c.globalAlpha=1; }
        else if(b.t==='hole'){ at(b.x,b.m,true); if(b.v!==null) at(b.x,b.v,false); }
        else if(b.t==='jump'){ const lc=b.v!==null&&Math.abs(b.v-b.L)<1.2/view.s, rc=b.v!==null&&Math.abs(b.v-b.R)<1.2/view.s; at(b.x,b.L,!lc); at(b.x,b.R,!rc); if(b.v!==null&&!lc&&!rc) at(b.x,b.v,false); }
        else if(b.t==='end'){ at(b.x,b.m,!b.closed); } });
      if(!sideways) res.traces.push({it,f,br}); }
    else if(it.kind==='rel'){ contour((x,y)=>it.F(env(x,y)),clr,false); }
    else if(it.kind==='region'){ const cell=o.thumb?3:2, F=(x,y)=>it.c.test(env(x,y))?1:0; c.fillStyle=rgba(clr,.22);
      for(let py=0;py<H;py+=cell) for(let px=0;px<W;px+=cell){ let t=false; try{ t=it.c.test(env(IX(px+cell/2),IY(py+cell/2))); }catch(e){} if(t) c.fillRect(px,py,cell,cell); }
      void F; it.c.diffs.forEach(d=>contour((x,y)=>d.f(env(x,y)),clr,d.strict,o.thumb?1.6:2)); }
    else if(it.kind==='param'||it.kind==='polar'){ const [t0,t1]=it.R, N=o.thumb?600:2400; c.beginPath(); let pen=false, prev=null;
      for(let i=0;i<=N;i++){ const t=t0+(t1-t0)*i/N; let x,y; try{ if(it.kind==='param'){ x=it.fx(env(t)); y=it.fy(env(t)); } else { const r=it.f(env(t)); x=r*Math.cos(t); y=r*Math.sin(t); } }catch(e){ x=NaN; }
        if(!isFinite(x)||!isFinite(y)){ pen=false; continue; } const px=CL(X(x)),py=CL(Y(y)); if(pen&&prev&&Math.hypot(px-prev[0],py-prev[1])>Math.max(W,H)*0.6) pen=false;
        if(!pen){ c.moveTo(px,py); pen=true; } else c.lineTo(px,py); prev=[px,py]; }
      c.stroke(); }
    else if(it.kind==='points'){ it.P.forEach(p=>{ const x=p[0](env(0)), y=p[1](env(0)); if(isFinite(x)&&isFinite(y)){ dot(x,y,clr,false); if(!o.thumb){ c.fillStyle=col('--ink'); c.font='11px Nunito, system-ui, sans-serif'; c.textAlign='left'; c.fillText('('+(+x.toFixed(3))+', '+(+y.toFixed(3))+')',X(x)+7,Y(y)-7); } } }); }
    else if(it.kind==='arrows'){ it.A.forEach(([p,q])=>{ const x1=X(p[0](env(0))),y1=Y(p[1](env(0))),x2=X(q[0](env(0))),y2=Y(q[1](env(0))); if(![x1,y1,x2,y2].every(isFinite)) return; c.strokeStyle=clr; c.lineWidth=lw; c.beginPath(); c.moveTo(x1,y1); c.lineTo(x2,y2); c.stroke(); arrowHead(x1,y1,x2,y2,clr); }); }
    else if(it.kind==='field'){ const sp=o.thumb?18:26, L=sp*0.32; c.lineWidth=o.thumb?1.2:1.6; c.strokeStyle=clr;
      c.beginPath(); for(let py=sp/2;py<H;py+=sp) for(let px=sp/2;px<W;px+=sp){ let m; try{ m=it.f(env(IX(px),IY(py))); }catch(e){ m=NaN; } if(!isFinite(m)) continue; const a=Math.atan(m); c.moveTo(px-L*Math.cos(a),py+L*Math.sin(a)); c.lineTo(px+L*Math.cos(a),py-L*Math.sin(a)); } c.stroke(); }
    else if(it.kind==='seq'){ let n0=0; try{ if(!isFinite(it.f(env(0)))) n0=1; }catch(e){ n0=1; } const lo=Math.max(n0,Math.ceil(IX(0))), hi=Math.floor(IX(W)); const every=Math.max(1,Math.ceil((hi-lo)/400));
      for(let n=lo;n<=hi;n+=every){ let v; try{ v=it.f(env(n)); }catch(e){ v=NaN; } if(isFinite(v)) dot(n,v,clr,false); } }
    else if(it.kind==='data'){ c.fillStyle=rgba(clr,.55); c.strokeStyle=clr; c.lineWidth=1.4; it.v.forEach((v,i)=>{ const x0=X(i+0.6),x1=X(i+1.4),y0=Y(0),y1=Y(v); c.fillRect(Math.min(x0,x1),Math.min(y0,y1),Math.abs(x1-x0),Math.abs(y1-y0)); c.strokeRect(Math.min(x0,x1),Math.min(y0,y1),Math.abs(x1-x0),Math.abs(y1-y0)); }); }
  });
  res.X=X; res.Y=Y; res.IX=IX; res.IY=IY; return res;
}

/* ---------- the pictures beside the plane: tables, networks, set circles ---------- */
const esc=t=>String(t).replace(/[&<>"]/g,m=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[m]));
function sideEl(it,small){
  const box=document.createElement('div'); box.className='mg-sidecard'; box.style.borderLeftColor=it.color;
  if(it.kind==='logic'){ const L=it.L, n=L.vars.length, cols=L.cols.length>6?[L.tree]:L.cols; let h='<table class="tt mg-tt"><tr>'+L.vars.map(v=>'<th>'+v+'</th>').join('')+cols.map((cn,i)=>'<th'+(i===cols.length-1?' class="mg-main"':'')+'>'+esc(L.show(cn))+'</th>').join('')+'</tr>';
    const rows=Math.pow(2,n); let trues=0;
    for(let r=0;r<rows;r++){ const m={}; L.vars.forEach((v,i)=>m[v]=!((r>>(n-1-i))&1)); h+='<tr>'+L.vars.map(v=>'<td class="'+(m[v]?'T':'F')+'">'+(m[v]?'T':'F')+'</td>').join('')+cols.map((cn,i)=>{ const v=L.ev(cn,m); if(i===cols.length-1&&v) trues++; return '<td class="'+(v?'T':'F')+(i===cols.length-1?' mg-main':'')+'">'+(v?'T':'F')+'</td>'; }).join('')+'</tr>'; }
    h+='</table>'; const say=trues===rows?'true on every row: it always holds':trues===0?'false on every row: it never holds':'true on '+trues+' of '+rows+' rows';
    box.innerHTML=(small?'':'<p class="mg-sidehead">'+esc(it.src)+'</p>')+'<div class="mg-ttwrap">'+h+'</div>'+(small?'':'<p class="mg-sidenote">'+say+'</p>');
    box.querySelectorAll('.mg-main').forEach(e=>e.style.boxShadow='inset 0 -2px 0 '+it.color); }
  else if(it.kind==='net'){ const {N,E}=it, w=small?200:300, h=small?150:220, cx=w/2, cy=h/2, R=Math.min(w,h)/2-(small?20:28);
    const pos={}; N.forEach((n,i)=>{ const a=-Math.PI/2+2*Math.PI*i/N.length; pos[n]=[cx+R*Math.cos(a),cy+R*Math.sin(a)]; });
    const ink=cssv('--ink')||'#333', card=cssv('--card')||'#fff'; const id='mga'+Math.random().toString(36).slice(2,8);
    let s='<svg viewBox="0 0 '+w+' '+h+'" width="'+w+'" height="'+h+'" role="img" aria-label="'+esc(it.src)+'"><defs><marker id="'+id+'" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="9" markerHeight="9" markerUnits="userSpaceOnUse" orient="auto-start-reverse"><path d="M0,0L10,5L0,10z" fill="'+it.color+'"/></marker></defs>';
    const pairCount={}; const r0=small?9:13;
    E.forEach(e=>{ const key=[e.a,e.b].sort().join('|'); const k=pairCount[key]=(pairCount[key]||0)+1; const [x1,y1]=pos[e.a],[x2,y2]=pos[e.b];
      const mk=(e.dir?' marker-end="url(#'+id+')"':'')+(e.dir===2?' marker-start="url(#'+id+')"':'');
      if(e.a===e.b){ const ox=x1-cx, oy=y1-cy, L=Math.hypot(ox,oy)||1, ux=ox/L, uy=oy/L; const lx=x1+ux*(r0+9), ly=y1+uy*(r0+9);
        s+='<circle cx="'+lx+'" cy="'+ly+'" r="9" fill="none" stroke="'+it.color+'" stroke-width="2"/>'; if(e.w!==null) s+='<text x="'+(lx+ux*16)+'" y="'+(ly+uy*16+4)+'" text-anchor="middle" font-size="11" fill="'+ink+'">'+esc(e.w)+'</text>'; return; }
      const dx=x2-x1, dy=y2-y1, L=Math.hypot(dx,dy), ux=dx/L, uy=dy/L; const sx=x1+ux*r0, sy=y1+uy*r0, ex=x2-ux*r0, ey=y2-uy*r0;
      const bend=(k-1)===0?0:((k%2?1:-1)*Math.ceil((k-1)/2)*22); const flip=e.a<e.b?1:-1; const mx=(sx+ex)/2-uy*bend*flip, my=(sy+ey)/2+ux*bend*flip;
      s+='<path d="M'+sx+','+sy+' Q'+mx+','+my+' '+ex+','+ey+'" fill="none" stroke="'+it.color+'" stroke-width="2"'+mk+'/>';
      if(e.w!==null){ const lx=(sx+2*mx+ex)/4, ly=(sy+2*my+ey)/4; s+='<rect x="'+(lx-11)+'" y="'+(ly-8)+'" width="22" height="15" rx="3" fill="'+card+'"/><text x="'+lx+'" y="'+(ly+4)+'" text-anchor="middle" font-size="11" fill="'+ink+'">'+esc(e.w)+'</text>'; } });
    N.forEach(n=>{ const [x,y]=pos[n]; s+='<circle cx="'+x+'" cy="'+y+'" r="'+r0+'" fill="'+card+'" stroke="'+ink+'" stroke-width="1.5"/><text x="'+x+'" y="'+(y+4)+'" text-anchor="middle" font-size="'+(small?10:12)+'" fill="'+ink+'">'+esc(n)+'</text>'; });
    s+='</svg>'; const deg={}; N.forEach(n=>deg[n]=0); E.forEach(e=>{ deg[e.a]++; deg[e.b]++; });
    const dirs=E.some(e=>e.dir); box.innerHTML=(small?'':'<p class="mg-sidehead">'+esc(it.src)+'</p>')+s+(small?'':'<p class="mg-sidenote">'+N.length+' dots, '+E.length+' link'+(E.length===1?'':'s')+(dirs?'':'; meetings at each dot: '+N.map(n=>n+' '+deg[n]).join(', '))+'</p>'); }
  else if(it.kind==='sets'){ const three=it.used.has('C'), w=small?200:280, h=small?140:190; const cv=document.createElement('canvas'); const dpr=window.devicePixelRatio||1; cv.width=w*dpr; cv.height=h*dpr; cv.style.width=w+'px'; cv.style.height=h+'px';
    const c=cv.getContext('2d'); c.setTransform(dpr,0,0,dpr,0,0); const r=three?h*0.27:h*0.32;
    const C=three?{A:[w/2-r*0.55,h/2-r*0.32],B:[w/2+r*0.55,h/2-r*0.32],C:[w/2,h/2+r*0.5]}:{A:[w/2-r*0.55,h/2],B:[w/2+r*0.55,h/2]};
    c.fillStyle=cssv('--card')||'#fff'; c.fillRect(0,0,w,h); c.fillStyle=rgba(it.color,.5);
    for(let y=0;y<h;y+=2) for(let x=0;x<w;x+=2){ const m={}; for(const k in C) m[k]=Math.hypot(x+1-C[k][0],y+1-C[k][1])<r; if(it.f(m)) c.fillRect(x,y,2,2); }
    c.strokeStyle=cssv('--ink')||'#333'; c.lineWidth=1.5; c.strokeRect(1,1,w-2,h-2); c.fillStyle=c.strokeStyle; c.font=(small?11:13)+'px Nunito, system-ui, sans-serif'; c.textAlign='center';
    for(const k in C){ c.beginPath(); c.arc(C[k][0],C[k][1],r,0,7); c.stroke(); const off=k==='A'?[-r*0.75,-r*0.75]:k==='B'?[r*0.75,-r*0.75]:[r*0.95,r*0.7]; c.fillText(k,C[k][0]+off[0],C[k][1]+off[1]); }
    c.textAlign='left'; c.fillText('U',6,small?14:16);
    box.innerHTML=small?'':'<p class="mg-sidehead">'+esc(it.src)+'</p>'; box.appendChild(cv); }
  return box; }

/* ---------- the grapher ---------- */
const ZMIN=0.05, ZMAX=1e6, ZL=s=>Math.round(1000*Math.log(s/ZMIN)/Math.log(ZMAX/ZMIN)), ZS=v=>ZMIN*Math.pow(ZMAX/ZMIN,v/1000);
function MathGraph(host,opts){
  opts=Object.assign({height:320,seed:['x^2'],key:'graph'},opts||{});
  host.classList.add('mgraph');
  host.innerHTML=`<div class="mg-rows"></div><p class="mg-addrow"><button type="button" class="mg-add">＋ add line</button><button type="button" class="mg-gr" aria-expanded="false">Graphs</button><button type="button" class="mg-help" aria-expanded="false">what can a line be?</button></p>
   <div class="mg-helpbox" hidden></div><div class="mg-params"></div>
   <div class="mg-wrap"><canvas class="mg-c"></canvas></div>
   <div class="mg-bar"><span class="mg-read">touch or hover the graph to trace</span>
   <span class="mg-btns"><label class="mg-ck"><input type="checkbox" class="mg-slope"> slope curve</label><button class="mg-home">reset view</button></span></div>
   <div class="mg-zoom"><button class="mg-out" aria-label="zoom out">－</button><input type="range" class="mg-zr" min="0" max="1000" step="1" aria-label="zoom"><button class="mg-in" aria-label="zoom in">＋</button><span class="mg-zs"></span></div>
   <div class="mg-side"></div>
   <div class="mg-cat" hidden></div>`;
  const rows=host.querySelector('.mg-rows'), pbox=host.querySelector('.mg-params'), cv=host.querySelector('.mg-c'), read=host.querySelector('.mg-read'), side=host.querySelector('.mg-side'), wrap=host.querySelector('.mg-wrap'), zr=host.querySelector('.mg-zr'), zs=host.querySelector('.mg-zs');
  let st={}; try{ st=JSON.parse(LS.getItem('mg:'+opts.key)||'{}'); }catch(e){}
  const save=()=>{ try{ LS.setItem('mg:'+opts.key,JSON.stringify(st)); }catch(e){} };
  st.src=(st.src||opts.seed.slice()).slice(); while(st.src.length>1&&!String(st.src[st.src.length-1]||'').trim()) st.src.pop(); if(!st.src.length) st.src=[''];
  st.col=st.col||[]; st.p=st.p||{a:1,b:1,c:0,k:1}; st.view=st.view||{cx:0,cy:0,s:40}; st.view.s=Math.min(ZMAX,Math.max(ZMIN,st.view.s));
  let items=[];
  const PH=['x^2','2sin(x)','x^2 + y^2 = 4','y < x','(cos t, sin t)','r = 1 + cos θ','A-B, B-C, C-A','P ∧ Q ⇒ R'];
  function buildRows(){ rows.innerHTML='';
    st.src.forEach((v,i)=>{ const r=document.createElement('div'); r.className='mg-row';
      const clr=colourOf(i,st.col[i]);
      r.innerHTML=`<label class="mg-sw" title="colour of this line"><input type="color" value="${hexOf(clr)}" aria-label="colour of line ${i+1}"></label><input class="mg-src" spellcheck="false" autocapitalize="off" autocomplete="off" placeholder="${PH[i%PH.length]}" aria-label="line ${i+1}"><button type="button" class="mg-x" aria-label="remove line ${i+1}" title="remove this line">×</button><span class="mg-kind"></span><span class="mg-err"></span>`;
      rows.appendChild(r); const inp=r.querySelector('.mg-src'); inp.value=v||'';
      r.querySelector('.mg-sw').style.background=clr;
      inp.addEventListener('input',()=>{ st.src[i]=inp.value; save(); compile(); draw(); });
      const ci=r.querySelector('input[type=color]'); ci.addEventListener('input',()=>{ st.col[i]=ci.value; r.querySelector('.mg-sw').style.background=ci.value; save(); compile(); draw(); });
      r.querySelector('.mg-x').onclick=()=>{ if(st.src.length===1){ st.src=['']; st.col=[]; } else { st.src.splice(i,1); st.col.splice(i,1); } save(); buildRows(); compile(); draw(); };
    }); }
  const KINDNAME={fn:'curve',xfn:'curve on its side',rel:'relation',region:'region',param:'path in t',polar:'polar curve',points:'points',arrows:'arrows',field:'slope field',seq:'terms',data:'bars',logic:'truth table',net:'network',sets:'set circles'};
  function compile(){ const need=new Set(); items=[];
    [...rows.children].forEach((r,i)=>{ const err=r.querySelector('.mg-err'), kd=r.querySelector('.mg-kind'); err.textContent=''; kd.textContent='';
      const v=st.src[i]; if(!v||!v.trim()){ items.push(null); return; }
      try{ const it=compileLine(v); it.color=colourOf(i,st.col[i]); it.env=(x,y)=>Object.assign({x,y},st.p); it.params.forEach(p=>need.add(p)); items.push(it); kd.textContent=KINDNAME[it.kind]||''; }
      catch(e){ err.textContent=e.message; items.push(null); } });
    pbox.innerHTML='';
    [...need].sort().forEach(p=>{ const l=document.createElement('label'); l.className='mg-p';
      l.innerHTML=`<span>${p}</span><input type="range" min="-5" max="5" step="0.1" value="${st.p[p]??1}"><output>${(+(st.p[p]??1)).toFixed(1)}</output>`;
      const r=l.querySelector('input'), o=l.querySelector('output'); r.oninput=()=>{ st.p[p]=+r.value; o.textContent=(+r.value).toFixed(1); save(); draw(); }; pbox.appendChild(l); });
    drawSide(); }
  function drawSide(){ side.innerHTML=''; items.forEach(it=>{ if(it&&SIDE[it.kind]) side.appendChild(sideEl(it,false)); });
    const plane=items.some(it=>it&&!SIDE[it.kind]), any=items.some(it=>it); wrap.hidden=!plane&&any; host.querySelector('.mg-bar').hidden=wrap.hidden; host.querySelector('.mg-zoom').hidden=wrap.hidden; }
  let W=0,H=0,dpr=1, trace=null, last=null;
  function size(){ dpr=window.devicePixelRatio||1; W=cv.clientWidth; H=opts.height; cv.style.height=H+'px'; cv.width=W*dpr; cv.height=H*dpr; }
  function zoomShow(){ zr.value=ZL(st.view.s); const raw=70/st.view.s, pw=Math.pow(10,Math.floor(Math.log10(raw))), m=raw/pw, step=(m<=1?1:m<=2?2:m<=5?5:10)*pw; zs.textContent='one square = '+(+step.toPrecision(3)); }
  function draw(){
    if(!W) size(); if(!W||wrap.hidden) { zoomShow(); return; } const c=cv.getContext('2d'); c.setTransform(dpr,0,0,dpr,0,0);
    const slope=host.querySelector('.mg-slope').checked;
    last=paint(c,W,H,st.view,items,{slope}); zoomShow();
    if(trace!==null){ const x=last.IX(trace); c.strokeStyle=cssv('--muted')||'#888'; c.lineWidth=1; c.setLineDash([3,3]); c.beginPath(); c.moveTo(trace,0); c.lineTo(trace,H); c.stroke(); c.setLineDash([]);
      const parts=['x = '+(+x.toPrecision(6))];
      last.traces.forEach(({it,f})=>{ const y=f(x); if(!isFinite(y)){ parts.push('—'); return; }
        c.fillStyle=it.color; c.beginPath(); c.arc(trace,last.Y(y),5,0,7); c.fill();
        const h=1e-5*Math.max(1,1/st.view.s), d=(f(x+h)-f(x-h))/(2*h);
        c.strokeStyle=it.color; c.globalAlpha=.55; c.lineWidth=1.4; c.beginPath(); const dx=60/st.view.s; c.moveTo(last.X(x-dx),last.Y(y-d*dx)); c.lineTo(last.X(x+dx),last.Y(y+d*dx)); c.stroke(); c.globalAlpha=1;
        parts.push(it.src+': y = '+(+y.toPrecision(6))+', slope '+(isFinite(d)?(+d.toPrecision(5)):'—')); });
      read.textContent=parts.join(';  '); }
  }
  let drag=null, pinch=null;
  const pos=e=>{ const r=cv.getBoundingClientRect(); return {x:e.clientX-r.left,y:e.clientY-r.top}; };
  cv.addEventListener('pointerdown',e=>{ cv.setPointerCapture(e.pointerId); drag={p:pos(e),cx:st.view.cx,cy:st.view.cy,moved:false,id:e.pointerId}; });
  cv.addEventListener('pointermove',e=>{ const p=pos(e); trace=p.x;
    if(drag&&drag.id===e.pointerId&&!pinch){ const dx=p.x-drag.p.x, dy=p.y-drag.p.y; if(Math.abs(dx)+Math.abs(dy)>4) drag.moved=true;
      if(drag.moved){ st.view.cx=drag.cx-dx/st.view.s; st.view.cy=drag.cy+dy/st.view.s; } }
    draw(); });
  cv.addEventListener('pointerup',()=>{ drag=null; save(); });
  cv.addEventListener('pointerleave',e=>{ if(e.pointerType==='mouse'){ trace=null; draw(); } });
  cv.addEventListener('wheel',e=>{ e.preventDefault(); const p=pos(e); zoomAt(last.IX(p.x),last.IY(p.y),p,Math.exp(-e.deltaY*0.0015)); },{passive:false});
  function zoomAt(x0,y0,p,f){ st.view.s=Math.min(ZMAX,Math.max(ZMIN,st.view.s*f)); st.view.cx=x0-(p.x-W/2)/st.view.s; st.view.cy=y0+(p.y-H/2)/st.view.s; save(); draw(); }
  cv.addEventListener('touchstart',e=>{ if(e.touches.length===2){ const [a,b]=e.touches; pinch={d:Math.hypot(a.clientX-b.clientX,a.clientY-b.clientY),s:st.view.s}; } },{passive:true});
  cv.addEventListener('touchmove',e=>{ if(pinch&&e.touches.length===2){ e.preventDefault(); const [a,b]=e.touches, d=Math.hypot(a.clientX-b.clientX,a.clientY-b.clientY); const r=cv.getBoundingClientRect(); const p={x:(a.clientX+b.clientX)/2-r.left,y:(a.clientY+b.clientY)/2-r.top}; const x0=last.IX(p.x),y0=last.IY(p.y); st.view.s=pinch.s; zoomAt(x0,y0,p,d/pinch.d); } },{passive:false});
  cv.addEventListener('touchend',()=>{ pinch=null; });
  host.querySelector('.mg-in').onclick=()=>zoomAt(st.view.cx,st.view.cy,{x:W/2,y:H/2},2);
  host.querySelector('.mg-out').onclick=()=>zoomAt(st.view.cx,st.view.cy,{x:W/2,y:H/2},1/2);
  zr.oninput=()=>{ const ns=ZS(+zr.value); zoomAt(st.view.cx,st.view.cy,{x:W/2,y:H/2},ns/st.view.s); };
  host.querySelector('.mg-home').onclick=()=>{ st.view={cx:0,cy:0,s:40}; save(); draw(); };
  host.querySelector('.mg-slope').onchange=draw;
  host.querySelector('.mg-add').onclick=()=>{ st.src.push(''); save(); buildRows(); compile(); draw(); const ins=rows.querySelectorAll('.mg-src'); ins[ins.length-1].focus(); };
  const helpBtn=host.querySelector('.mg-help'), helpBox=host.querySelector('.mg-helpbox');
  helpBtn.onclick=()=>{ const open=helpBox.hidden; helpBox.hidden=!open; helpBtn.setAttribute('aria-expanded',open); if(open&&!helpBox.innerHTML) helpBox.innerHTML=HELP; };
  const grBtn=host.querySelector('.mg-gr'), cat=host.querySelector('.mg-cat');
  grBtn.onclick=()=>{ const open=cat.hidden; cat.hidden=!open; grBtn.setAttribute('aria-expanded',open); grBtn.classList.toggle('on',open); if(open) openCatalogue(cat,api); };
  new ResizeObserver(()=>{ size(); draw(); }).observe(cv);
  buildRows(); compile(); size(); draw();
  const api={ set(i,src){ while(st.src.length<=i) st.src.push(''); st.src[i]=src; save(); buildRows(); compile(); draw(); },
    add(src,view){ const e=st.src.findIndex(v=>!String(v||'').trim()); if(e>=0) st.src[e]=src; else st.src.push(src); if(view) st.view=Object.assign({},view); save(); buildRows(); compile(); draw(); wrap.scrollIntoView({block:'nearest',behavior:'smooth'}); },
    redraw(){ size(); compile(); draw(); } };
  return api;
}
const HELP='<ul>'
 +'<li><b>a curve</b>: <code>x^2</code>, <code>y = 2sin(x)</code>, <code>tan x</code>, <code>(x^2-1)/(x-1)</code></li>'
 +'<li><b>a curve on its side</b>: <code>x = y^2</code>, or an upright line <code>x = 3</code></li>'
 +'<li><b>pieces</b>: <code>x^2 if x &lt; 1; 3 - x if x &gt;= 1</code>, or one piece kept to a stretch: <code>√x, x ≤ 4</code></li>'
 +'<li><b>a relation</b>: <code>x^2 + y^2 = 4</code>, <code>x^2/9 - y^2/4 = 1</code></li>'
 +'<li><b>a region</b>: <code>y &lt; x^2</code>, <code>-1 &lt; x ≤ 2</code>, <code>x^2 + y^2 &lt; 4 and y &gt; 0</code> (a dashed edge is left out, a full edge is kept)</li>'
 +'<li><b>points</b>: <code>(1, 2), (3, 4)</code>; <b>arrows</b>: <code>(0,0) -&gt; (2,1)</code>, <code>vec(2, 1)</code></li>'
 +'<li><b>a path in t</b>: <code>(cos t, sin t)</code>, <code>(t, t^2) for -2 &lt; t &lt; 2</code></li>'
 +'<li><b>polar</b>: <code>r = 1 + cos θ</code>, <code>r = θ for 0 &lt; θ &lt; 6pi</code></li>'
 +'<li><b>a slope field</b>: <code>y\' = x - y</code>; <b>terms</b>: <code>a_n = 1/n</code>; <b>bars</b>: <code>data 3, 5, 2, 8</code></li>'
 +'<li><b>a truth table</b>: <code>P ∧ Q ⇒ R</code>, <code>not (P and Q)</code>, <code>P -&gt; Q</code></li>'
 +'<li><b>a network</b>: <code>A-B, B-C:3, C-A</code>; one way: <code>A-&gt;B, B-&gt;C, C-&gt;A, B-&gt;B</code></li>'
 +'<li><b>set circles</b>: <code>A ∩ B\'</code>, <code>(A ∪ B) \\ C</code></li>'
 +'<li>a, b, c and k get sliders. Breaks are marked by the names of 11f: an open dot for a removable break, a full and an open dot for a jump, a dashed upright for an endless break. A full dot keeps an end, an open dot leaves it out.</li></ul>';

/* ---------- the Graphs catalogue (graph-catalogue.js, loaded when first opened) ---------- */
function scriptBase(){ const s=[...document.scripts].map(x=>x.getAttribute('src')||'').find(x=>/(^|\/)rung\.js(\?|$)/.test(x)); return s?s.replace(/rung\.js.*$/,''):''; }
function loadCatalogue(){ if(window.LADDER_GRAPHS) return Promise.resolve(window.LADDER_GRAPHS); if(loadCatalogue.p) return loadCatalogue.p;
  loadCatalogue.p=new Promise((ok,no)=>{ const s=document.createElement('script'); s.src=scriptBase()+'graph-catalogue.js'; s.onload=()=>ok(window.LADDER_GRAPHS||[]); s.onerror=()=>{ loadCatalogue.p=null; no(new Error('the catalogue could not be loaded')); }; document.head.appendChild(s); });
  return loadCatalogue.p; }
function thumb(entry,w,h){ const lines=[].concat(entry.line); const its=lines.map((l,i)=>{ try{ const it=compileLine(l); it.color=colourOf(i); it.env=(x,y)=>Object.assign({x,y},DEFP,entry.p||{}); return it; }catch(e){ return null; } }).filter(Boolean);
  const box=document.createElement('div'); box.className='mg-thumb';
  if(its.length&&its.every(it=>SIDE[it.kind])){ its.forEach(it=>box.appendChild(sideEl(it,true))); return box; }
  const cv=document.createElement('canvas'), dpr=window.devicePixelRatio||1; cv.width=w*dpr; cv.height=h*dpr; cv.style.width=w+'px'; cv.style.height=h+'px';
  const c=cv.getContext('2d'); c.setTransform(dpr,0,0,dpr,0,0); const v=entry.view||{cx:0,cy:0,s:20}; paint(c,w,h,{cx:v.cx,cy:v.cy,s:v.s*w/300},its,{thumb:true}); box.appendChild(cv); return box; }
function openCatalogue(host,api){ if(host.dataset.built) return; host.innerHTML='<p class="dnote">Loading the graphs…</p>';
  loadCatalogue().then(C=>{ host.dataset.built='1'; host.innerHTML='<p class="mg-cathead">Graphs on the Ladder, by kind. Open one by its name to see it; <b>draw it</b> puts it on the graph above.</p>';
    C.forEach(sec=>{ const d=document.createElement('details'); d.className='mg-sec'; d.innerHTML='<summary>'+esc(sec.cat)+' <span class="mg-n">'+sec.items.length+'</span></summary>'+(sec.note?'<p class="mg-secnote">'+esc(sec.note)+'</p>':'');
      sec.items.forEach(en=>{ const g=document.createElement('details'); g.className='mg-entry'; g.innerHTML='<summary><span class="mg-ename">'+esc(en.name)+'</span>'+(en.at?' <span class="mg-at">'+esc(en.at)+'</span>':'')+'</summary>';
        g.addEventListener('toggle',()=>{ if(!g.open||g.dataset.built) return; g.dataset.built='1';
          const body=document.createElement('div'); body.className='mg-ebody'; body.appendChild(thumb(en,220,140));
          const right=document.createElement('div'); right.className='mg-eside';
          right.innerHTML='<p class="mg-eline">'+[].concat(en.line).map(l=>'<code>'+esc(l)+'</code>').join('<br>')+'</p><p class="mg-ebtns"><button type="button" class="mg-draw">draw it</button><button type="button" class="mg-det" aria-expanded="false">details</button></p>';
          body.appendChild(right); g.appendChild(body);
          const det=document.createElement('div'); det.className='mg-details'; det.hidden=true;
          det.innerHTML='<p><b>What it shows.</b> '+esc(en.what)+'</p><p><b>The statements that draw it.</b> '+esc(en.from)+'</p><p><b>What changes its shape.</b> '+esc(en.shape)+'</p>'; g.appendChild(det);
          right.querySelector('.mg-draw').onclick=()=>{ [].concat(en.line).forEach((l,i)=>api.add(l,i===0?en.view:null)); };
          const db=right.querySelector('.mg-det'); db.onclick=()=>{ det.hidden=!det.hidden; db.setAttribute('aria-expanded',!det.hidden); db.classList.toggle('on',!det.hidden); }; });
        d.appendChild(g); });
      host.appendChild(d); }); }).catch(e=>{ host.innerHTML='<p class="dnote">'+esc(e.message)+'.</p>'; }); }

window.MathGraph=MathGraph; window.MathGraph.parse=parse; window.MathGraph.compileLine=compileLine; window.MathGraph.findBreaks=findBreaks; window.MathGraph.paint=paint; window.MathGraph.thumb=thumb;
})();

/* ---- desk controller ---- */
window.__deskInit=function(){
  const btn=document.getElementById('deskbtn'), desk=document.getElementById('desk');
  const K=(window.__titledKey?__titledKey('desk:',document.title||''):'desk:'+(document.title||''));
  let st={}; try{ st=JSON.parse(LS.getItem(K)||'{}'); }catch(e){}
  const save=()=>{ try{ LS.setItem(K,JSON.stringify(st)); }catch(e){} };
  let bookDone=false;
  function renderBook(){ if(bookDone) return; const tpl=document.getElementById('dbooktpl'); if(!tpl) return; const b=document.getElementById('dbook'); b.appendChild(tpl.content.cloneNode(true));
    if(window.katex) b.querySelectorAll('.bm').forEach(el=>{ try{ katex.render(el.dataset.t,el,{throwOnError:false,strict:false,trust:true,displayMode:el.classList.contains('bd')}); }catch(e){} });
    bookDone=true; const p=document.getElementById('dp-book'); if(st.bookTop) setTimeout(()=>p.scrollTop=st.bookTop,30);
    p.addEventListener('scroll',()=>{ st.bookTop=p.scrollTop; clearTimeout(save.t); save.t=setTimeout(save,300); }); }
  const origQ=t=>[...document.querySelectorAll('.qid,.id')].find(o=>!o.closest('#desk')&&o.textContent.trim()===t);
  function syncQs(){ document.querySelectorAll('#dq .qid,#dq .id').forEach(el=>{ const o=origQ(el.textContent.trim()); if(o) el.classList.toggle('done',o.classList.contains('done')); }); }
  function fillQs(){ const q=document.getElementById('dq'); if(q.dataset.done){ syncQs(); return; } const stq=[...document.querySelectorAll('section.step:not([hidden]) .sayback ol')]; const src=stq.length?null:document.querySelector('.sayback ol, #qs ol, section.sayback'); if(stq.length){ stq.forEach(o=>{ const c=o.cloneNode(true); c.querySelectorAll('[id]').forEach(e=>e.removeAttribute('id')); q.appendChild(c); }); } if(src){ const c=src.cloneNode(true); c.querySelectorAll('[id]').forEach(e=>e.removeAttribute('id')); q.appendChild(c);
    q.querySelectorAll('.qid,.id').forEach(el=>{ el.style.cursor='pointer'; el.addEventListener('click',e=>{ e.preventDefault(); e.stopPropagation(); const o=origQ(el.textContent.trim()); if(o&&o.__tick){ o.__tick(); el.classList.toggle('done',o.classList.contains('done')); } }); }); }
    q.dataset.done=1; syncQs(); }
  const TOOLS={qs:'Questions',graph:'Graph View',moves:'Techs Read',deck:'Tech Deck',rand:'Laundry',base:'Cellar',rec:'Settings'}; /* techtrio */
  /* the page's basement, copied in once; ← back returns to the footing you were on */
  function fillBase(){ const h=document.getElementById('dbase'); if(!h||h.dataset.done) return; const b=document.querySelector('.wrap section.basement, section.basement'); if(!b) return;
    const c=b.cloneNode(true); c.classList.remove('shut'); c.removeAttribute('id'); c.querySelectorAll('[id]').forEach(e=>e.id='db-'+e.id); c.querySelectorAll('.blip').forEach(e=>e.remove()); c.hidden=false; c.style.display='';
    h.appendChild(c); h.dataset.done=1; }
  const hereOf=()=>{ const h=window.LadderFV&&LadderFV.here?LadderFV.here():null; const tag=(document.querySelector('header .tag, .stag')||{}).textContent||'';
    if(h&&h.id&&h.id!=='top'&&h.id!=='end') return {id:h.id,els:h.els,say:'footing '+h.id}; return {id:h&&h.id||'page',els:h&&h.els||null,say:(tag.trim()||'the page')}; };
  function dock(v){ const t=document.getElementById('mk-tray'), host=document.getElementById('dkeyshost'); if(!t||!host) return;
    if(v){ if(t.parentNode!==host) host.appendChild(t); t.classList.add('mk-docked'); if(window.MathKeys&&MathKeys.open) MathKeys.open(true); }
    else if(t.parentNode===host){ if(window.MathKeys&&MathKeys.open) MathKeys.open(false); t.classList.remove('mk-docked'); document.body.appendChild(t); } }
  function toolPage(p){ const on=!!TOOLS[p]; desk.classList.toggle('toolpage',on); document.body.classList.toggle('toolpage',on);
    if(on){ const h=hereOf(); desk.querySelector('.dttl').textContent=TOOLS[p]; desk.dataset.tool=p; desk.querySelector('.dback').textContent='← back to '+h.say;
      if(!(history.state&&history.state.tool)) try{ history.pushState({tool:p},''); }catch(e){} else try{ history.replaceState({tool:p},''); }catch(e){}
      desk.querySelector('.dpane.on')&&(desk.querySelector('.dpane.on').scrollTop=0); } }
  function show(p){ desk.querySelectorAll('.dtabs [data-p]').forEach(b=>b.classList.toggle('on',b.dataset.p===p)); desk.querySelectorAll('.dpane').forEach(d=>d.classList.toggle('on',d.id==='dp-'+p)); dock(p==='keys'||!!(window.LadderSide&&LadderSide.on&&LadderSide.on())); /* sidepanels: the keys stay in the toolbox column */ toolPage(p); if(p==='book') renderBook(); if(p==='qs') fillQs(); if(p==='base') fillBase(); if(p==='moves') fillMoves(); if(p==='deck') fillDeck(); trio(p); if(p==='graph') initGraph(); if(p==='rand') loadRand(); else if(window.MathKeys) MathKeys.limit(null); st.tab=p; save(); }
  window.addEventListener('popstate',()=>{ if(desk.classList.contains('toolpage')) open(false); });
/* spindry (Andrew 2026-11-14 00:20Z): a tumble dryer's drum over the Laundry while it loads; at least 1.6 s, then until questions are drawn */
window.LadderDrum=(function(){ const SAY=['Laundry Day']; /* Andrew 00:24Z: 'just that one is fine' */
  const calm=()=>!!(window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches);
  function ring(el,t){ const L=[...t]; const step=Math.min(26,300/L.length);
    el.innerHTML=L.map((c,i)=>'<s style="--a:'+(((L.length-1)/2-i)*step)+'deg">'+(c===' '?'&nbsp;':c.replace(/&/g,'&amp;').replace(/</g,'&lt;'))+'</s>').join(''); }
  function show(host,ready){ if(!host) return; let d=host.querySelector(':scope>.drumload'); if(d) d.remove();
    d=document.createElement('div'); d.className='drumload'+(calm()?' calm':''); d.setAttribute('role','status');
    d.innerHTML='<div class="drum" aria-hidden="true"><div class="drum-glass"><div class="drum-ring"></div><i class="drum-fin f1"></i><i class="drum-fin f2"></i><i class="drum-fin f3"></i></div></div>';
    host.appendChild(d); const r=d.querySelector('.drum-ring'); let k=0;
    const next=()=>{ const t=SAY[k++%SAY.length]; ring(r,t); d.setAttribute('aria-label','the laundry is loading: '+t.toLowerCase()); };
    next(); const iv=setInterval(next,2400), t0=Date.now();
    const done=()=>{ clearInterval(iv); clearInterval(w); d.classList.add('out'); setTimeout(()=>d.remove(),420); };
    const w=setInterval(()=>{ let ok=false; try{ ok=!!ready(); }catch(e){} if((ok&&Date.now()-t0>=1600)||Date.now()-t0>120000) done(); },100); }
  return {show}; })();
  function loadRand(){ try{ LadderDrum.show(desk,()=>window.LadderRandomizer&&(b=>b&&!/Gathering the pools/.test(b.textContent)&&!b.querySelector('.rzwait'))(desk.querySelector('#dp-rand .rzbox'))); }catch(e){}
    if(window.LadderRandomizer){ const bx=desk.querySelector('#dp-rand .rzbox'); if(bx) LadderRandomizer.render(bx); return; } const s=document.createElement('script'); s.src='randomizer.js'; document.head.appendChild(s); }
  function open(v){ if(!v&&window.MathKeys) MathKeys.limit(null); desk.classList.toggle('open',v); document.body.classList.toggle('deskopen',v); btn.textContent=v?'✕ desk':'☰ desk'; st.open=v; save(); if(v) show('keys'); else { dock(false); const was=desk.classList.contains('toolpage'); toolPage(null); if(was&&history.state&&history.state.tool) try{ history.back(); }catch(e){} } }
  /* techtrio: the three tech screens share one row of buttons; the Tech Deck is a screen of the toolbox */
  function trio(p){ const gb=desk.querySelector('.dtabs [data-p="graph"]'); desk.querySelectorAll('.dtrio [data-go]').forEach(b=>{ const on=b.dataset.go===p; b.classList.toggle('on',on); b.setAttribute('aria-pressed',on?'true':'false'); if(b.dataset.go==='graph') b.hidden=!!(gb&&gb.classList.contains('lk-hide')); }); }
  desk.addEventListener('click',e=>{ const b=e.target.closest&&e.target.closest('.dtrio [data-go]'); if(b&&!b.classList.contains('on')) show(b.dataset.go); });
  let deckDone=false;
  function fillDeck(){ if(deckDone) return; deckDone=true; const list=document.getElementById('dklist'), qi=document.getElementById('dkq'); let q=''; /* deckgroups: by use, with a proof pane under each tech */
    const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
    let pages={}; try{ pages=JSON.parse(LS.getItem('pages:done')||'{}')||{}; }catch(e){}
    const need=(src,ok)=>new Promise(res=>{ if(ok()) return res(); const s=document.createElement('script'); s.src=src; s.onload=()=>res(); s.onerror=()=>res(); document.head.appendChild(s); });
    const keyOf=f=>{ const G=window.LADDER_DECKGROUPS; if(G.step[f]) return G.step[f]; const m=String(f).match(/^r(\d\d)([a-z]*)\d*$/); if(!m) return G.other; return (m[2]&&G.annex[m[2]])||G.rung[String(+m[1])]||G.other; };
    const PROOF={technique:1,rewrite:1};
    const card=(m,i)=>'<div class="dmv"><b>'+esc(m.name)+(m.accepted?' <span class="acc">('+esc(m.accepted)+')</span>':'')+'</b> <span class="kd">'+esc(m.kind)+'</span>'+(m.tex?'<div class="mt" data-t="'+esc(m.tex)+'"></div>':'')+'<div class="mw">'+esc(m.words)+'</div>'
      +'<div class="dk-foot"><a class="mwhere" href="'+esc(m.file)+'.html'+(m.pid?'#'+esc(m.pid):'')+'">built at '+esc(m.tag)+' →</a>'+(PROOF[m.kind]&&m.pid?'<button type="button" class="dk-pf" data-i="'+i+'" aria-expanded="false">proof</button>':'')+(window.LadderRoll&&LadderRoll.picBtn?LadderRoll.picBtn(m):'')+'</div>'
      +(PROOF[m.kind]&&m.pid?'<div class="dk-pfpane" hidden></div>':'')+'</div>';
    const tex=sc=>{ if(window.katex) sc.querySelectorAll('.mt:not(.done)').forEach(el=>{ el.classList.add('done'); try{ katex.render(el.dataset.t,el,{throwOnError:false,strict:false,trust:true}); }catch(e){ el.textContent=el.dataset.t; } }); };
    const draw=()=>{ const M=window.LADDER_MOVES, G=window.LADDER_DECKGROUPS; if(!M||!G){ list.textContent=''; return; } const U=window.LadderUnlock;
      const have=[]; M.moves.forEach((m,i)=>{ if(!!(pages[m.file]&&pages[m.file].v)||!!(U&&U.passedStep&&U.passedStep(m.file))) have.push(i); }); /* allunlock */
      const shown=have.filter(i=>{ const m=M.moves[i]; return !q||(m.name+' '+m.words+' '+(m.accepted||'')).toLowerCase().includes(q); });
      if(!have.length) list.innerHTML='<p class="dnote">Nothing here yet. Finish the questions on a step and the techs it builds land here.</p>';
      else if(!shown.length) list.innerHTML='<p class="dnote">No earned tech matches.</p>';
      else { const by={}; shown.forEach(i=>{ const k=keyOf(M.moves[i].file); (by[k]=by[k]||[]).push(i); }); let h='';
        G.groups.forEach(g=>{ const n=g.subs.reduce((a,s)=>a+(by[s[0]]||[]).length,0); if(!n) return;
          h+='<details class="dfold dk-grp"'+(q?' open':'')+'><summary><span>'+esc(g.name)+'</span><b>'+n+'</b></summary><div class="dk-in"><p class="dk-use">'+esc(g.use)+'</p>';
          g.subs.forEach(s=>{ const it=by[s[0]]; if(!it) return; h+='<details class="dfold dk-sub"'+(q?' open':'')+'><summary><span>'+esc(s[1])+'</span><b>'+it.length+'</b></summary><div class="dk-cards">'+it.map(i=>card(M.moves[i],i)).join('')+'</div></details>'; });
          h+='</div></details>'; });
        list.innerHTML=h; list.querySelectorAll('details.dk-sub').forEach(d=>{ if(d.open) tex(d); d.addEventListener('toggle',()=>{ if(d.open) tex(d); }); }); }
      document.getElementById('dkcount').textContent=shown.length+' of '+have.length+' earned';
      const left=M.moves.length-have.length; document.getElementById('dkahead').textContent=left>0?left+' more techs wait further up the ladder, and past them the ones nobody has found yet.':''; };
    /* the proof: the tech's own paragraph on its step page and what follows it there, up to the slides or the questions */
    const docs={};
    const pageDoc=f=>docs[f]||(docs[f]=fetch(f+'.html').then(r=>{ if(!r.ok) throw new Error(r.status); return r.text(); }).then(t=>new DOMParser().parseFromString(t,'text/html')));
    const proofOf=m=>pageDoc(m.file).then(doc=>{ const p=doc.querySelector('[data-pid="'+m.pid+'"]'); if(!p) return null;
      const others=new Set(window.LADDER_MOVES.moves.filter(x=>x.file===m.file&&x.pid&&x.pid!==m.pid).map(x=>x.pid));
      const box=document.createElement('div'); box.appendChild(p.cloneNode(true)); let body=false;
      for(let e=p.nextElementSibling;e;e=e.nextElementSibling){
        if(e.matches('section.slides,section.sayback,section.extra,section.challenge,aside,nav,h2,h3,.chq')) break;
        if(e.matches('script,style,canvas,figure,svg,section.pic,.brkkey,.pic,.panel,.panels')) continue;
        const pid=e.getAttribute('data-pid'); if(pid&&others.has(pid)&&body) break;
        if(e.matches('pre.lines')&&(e.hasAttribute('data-wrong')||/not allowed|illegal/i.test(e.getAttribute('data-label')||''))) continue;
        box.appendChild(e.cloneNode(true)); if(!(pid&&others.has(pid))) body=true; }
      box.querySelectorAll('[id]').forEach(x=>x.removeAttribute('id')); box.querySelectorAll('script,canvas').forEach(x=>x.remove());
      try{ window.Rung.renderAll(box); }catch(e){} return box; });
    list.addEventListener('click',e=>{ const b=e.target.closest&&e.target.closest('.dk-pf'); if(!b) return; const pane=b.closest('.dmv').querySelector('.dk-pfpane'); if(!pane) return;
      const open=pane.hidden; pane.hidden=!open; b.setAttribute('aria-expanded',open?'true':'false'); b.classList.toggle('on',open); if(!open||pane.dataset.done) return;
      pane.dataset.done='1'; pane.innerHTML='<p class="dnote">Opening the proof…</p>'; const m=window.LADDER_MOVES.moves[+b.dataset.i];
      proofOf(m).then(box=>{ pane.innerHTML=''; if(box) pane.appendChild(box); else pane.innerHTML='<p class="dnote">The proof is on its step’s page.</p>'; })
        .catch(()=>{ delete pane.dataset.done; pane.innerHTML='<p class="dnote">The proof could not load. Try again when you are online.</p>'; }); });
    qi.addEventListener('input',()=>{ q=qi.value.trim().toLowerCase(); draw(); });
    Promise.all([need('deck-groups.js',()=>!!window.LADDER_DECKGROUPS),need('moves-data.js',()=>!!window.LADDER_MOVES)]).then(()=>{ if(window.LADDER_MOVES&&window.LADDER_DECKGROUPS) draw(); else list.textContent='The techs could not load.'; }); }
  let movesDone=false;
  function fillMoves(){ if(movesDone) return; movesDone=true; const box=document.getElementById('dmoves'), note=document.getElementById('dmnote');
    const page=ladderPage();
    const draw=()=>{ const M=window.LADDER_MOVES; if(!M){ box.textContent=''; return; } const ids=M.apply[page];
      if(page==='index'){ note.textContent='Every tech you have earned, in ladder order, with its line in symbols.'; return; }
      /* the axioms earned so far always show, after the page's own techs: every axiom the main ladder has laid down at or before this page (0.0.449) */
      const ord=M.order||[], at=ord.indexOf(page), MAIN=/^r\d\d[a-z]?$/;
      const own=new Set(ids||[]);
      const ax=at<0?[]:M.moves.map((m,i)=>[m,i]).filter(([m,i])=>m.kind==='axiom'&&/axiom|principle|line$/.test(m.name)&&MAIN.test(m.file)&&ord.indexOf(m.file)<=at&&!own.has(i));
      if((!ids||!ids.length)&&!ax.length){ note.textContent='This page builds and uses no named tech. The whole catalogue of what you have earned is a tap away.'; return; }
      if(!ids||!ids.length) note.textContent='This step builds and uses no named tech of its own. Below are the axioms you have earned so far, which every step stands on.';
      /* techsread: the tech's text is escaped, so a "<" in its words (Σ_{t<T}) no longer opens a stray tag that nests the next cards */
      const esc=s=>String(s==null?'':s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
      /* techsread: a card built on this page is marked "mine", not "here": placeHere() removes every .here on the page whenever a mark changes, and took the Built here cards with it */
      const card=m=>'<div class="dmv'+(m.file===page?' mine':'')+'"><b>'+esc(m.name)+(m.accepted?' <span class="acc">('+esc(m.accepted)+')</span>':'')+'</b> <span class="kd">'+esc(m.kind)+(m.file===page?' · built here':' · '+esc(m.tag))+'</span>'+(m.tex?'<div class="mt" data-t="'+esc(m.tex)+'"></div>':'')+'<div class="mw">'+esc(m.words)+'</div>'+(m.pid?'<a class="mwhere" href="'+(m.file===page?'':m.file+'.html')+'#'+m.pid+'">'+(m.file===page?'where it is built, on this page':'where it is built')+' →</a>':'')+(window.LadderRoll&&LadderRoll.picBtn?LadderRoll.picBtn(m):'')+'</div>';
      const mine=(ids||[]).map(i=>M.moves[i]), built=mine.filter(m=>m.file===page), used=mine.filter(m=>m.file!==page);
      const fold=(cls,name,list,open)=>list.length?'<details class="dfold '+cls+'"'+(open?' open':'')+'><summary><span>'+name+'</span><b>'+list.length+'</b></summary>'+list.map(card).join('')+'</details>':'';
      if(!built.length&&(used.length||ax.length)) note.textContent='This step builds no named tech of its own. What it uses is folded below; tap a pill to open it.';
      box.innerHTML=fold('df-built','Built here',built,true)+fold('df-used','Used here',used,false)+fold('df-ax','The axioms earned so far',ax.map(([m])=>m),false);
      if(false) box.innerHTML=ids.map(i=>M.moves[i]).map(m=>'<div class="dmv'+(m.file===page?' here':'')+'"><b>'+m.name+(m.accepted?' <span class="acc">('+m.accepted+')</span>':'')+'</b> <span class="kd">'+m.kind+(m.file===page?' · built here':' · '+m.tag)+'</span>'+(m.tex?'<div class="mt" data-t="'+m.tex.replace(/"/g,'&quot;')+'"></div>':'')+'<div class="mw">'+m.words+'</div></div>').join('');
      if(window.katex) box.querySelectorAll('.mt').forEach(el=>{ try{ katex.render(el.dataset.t,el,{throwOnError:false,strict:false,trust:true,displayMode:false}); }catch(e){ el.textContent=el.dataset.t; } }); };
    if(window.LADDER_MOVES) draw(); else { const s=document.createElement('script'); s.src='moves-data.js'; s.onload=draw; s.onerror=()=>{ box.textContent='The moves could not load.'; }; document.head.appendChild(s); } }
  btn.onclick=()=>open(!desk.classList.contains('open'));
  /* a tech cited in a lesson (a.techref, data-tech = the move's name) opens the tray on that tech's card instead of leaving the page;
     the card's own link goes on to the paragraph that built it. If the page's Reference has no such card, follow the link (0.1.18) */
  document.addEventListener('click',e=>{ const a=e.target.closest&&e.target.closest('a.techref'); if(!a||!a.dataset.tech) return;
    e.preventDefault(); open(true); show('moves'); const want=a.dataset.tech.trim().toLowerCase(); let tries=0;
    const go=()=>{ const c=[...document.querySelectorAll('#dmoves .dmv')].find(d=>{ const b=d.querySelector('b'); return b&&b.textContent.trim().toLowerCase().startsWith(want); });
      if(c){ const dd=c.closest('details'); if(dd) dd.open=true; document.querySelectorAll('#dmoves .dmv.hit').forEach(x=>x.classList.remove('hit')); c.classList.add('hit'); c.scrollIntoView({block:'center'}); setTimeout(()=>c.classList.remove('hit'),4000); }
      else if(window.LADDER_MOVES||tries>12){ location.href=a.href; } else { tries++; setTimeout(go,250); } };
    setTimeout(go,50); });
  document.addEventListener('click',e=>{ const a=e.target.closest&&e.target.closest('#dmoves a.mwhere'); if(a&&a.getAttribute('href').startsWith('#')) open(false); });
  desk.querySelector('.x').onclick=()=>open(false);
  /* sidepanels: on a desktop closing a tool leaves the toolbox open */
  window.LadderSide=window.LadderSide||{}; LadderSide.toolOff=()=>{ if(!desk.classList.contains('toolpage')) return; show('keys'); if(history.state&&history.state.tool) try{ history.back(); }catch(e){} };
  const side0=()=>{ if(window.LadderSide&&LadderSide.on&&LadderSide.on()) LadderSide.toolOff(); else open(false); };
  desk.querySelector('.dback').onclick=side0;
  desk.querySelectorAll('.dtabs [data-p]').forEach(b=>b.onclick=()=>show(b.dataset.p));
  /* toolbox gear */ (function(){ const R=document.documentElement, eff=()=>R.getAttribute('data-theme')||(window.matchMedia&&matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light');
    const mark=()=>desk.querySelectorAll('.dtheme [data-th]').forEach(b=>{ const on=b.dataset.th===eff(); b.classList.toggle('on',on); b.setAttribute('aria-pressed',on?'true':'false'); });
    desk.querySelectorAll('.dtheme [data-th]').forEach(b=>b.onclick=()=>{ R.setAttribute('data-theme',b.dataset.th); try{ localStorage.setItem('ladder:theme',b.dataset.th); }catch(e){} mark(); }); mark();
    const mv=document.getElementById('dp-moves'), gb=desk.querySelector('.dtabs [data-p="graph"]');
    if(false&&mv&&gb){ const p=document.createElement('p'); p.className='dinner'; p.innerHTML='<button type="button" class="dgraphin">Graph View</button>'; p.firstChild.onclick=()=>gb.click(); mv.prepend(p); }
    const sync=()=>{ const i=desk.querySelector('.dgraphin'); if(i&&gb) i.parentNode.hidden=gb.classList.contains('lk-hide');
      const m=desk.querySelector('.dtabs [data-p="moves"]'), gp=document.getElementById('dp-graph'); if(m&&gp&&gp.classList.contains('on')) m.classList.add('on');
      const an=desk.querySelector('.dannex'), ba=desk.querySelector('.dtabs [data-p="base"]'); if(ba) ba.classList.toggle('tb-in',!!(an&&!an.classList.contains('lk-hide'))); };
    document.addEventListener('click',()=>setTimeout(sync,0)); [300,1200,3000,7000].forEach(ms=>setTimeout(sync,ms)); })();
  const dfv=desk.querySelector('.dfv'); if(dfv) dfv.onclick=()=>{ open(false); if(window.LadderFV&&LadderFV.toggle) LadderFV.toggle(); };
  const dx=desk.querySelector('.dcross'); if(dx) dx.onclick=()=>{ side0(); if(window.LadderCards) LadderCards.open(); else if(typeof toast==='function') toast('the crosswalk is loading'); };
  const dsk=desk.querySelector('.dstick'); if(dsk) dsk.onclick=()=>{ side0(); if(window.LadderMeasure) LadderMeasure.list(); };
  const dsq=desk.querySelector('.dstand'); if(dsq) dsq.onclick=()=>{ side0(); if(window.LadderStanding) LadderStanding.list(); else if(typeof toast==='function') toast('the standing questions are loading'); };
  const dh=desk.querySelector('.dheights'); if(dh) dh.onclick=()=>{ open(false); if(window.LadderFV) LadderFV.heights(); else location.href='index.html'; };
  const rx=desk.querySelector('.recx'), ri=desk.querySelector('.reci'), rn=desk.querySelector('#recnote');
  if(rx) rx.onclick=()=>LadderRecord.export();
  const rop=desk.querySelector('.recopen'); if(rop&&ri) rop.onclick=()=>{ ri.value=''; ri.click(); };
  const ra=desk.querySelector('.recai'); if(ra){ try{ ra.checked=localStorage.getItem('ladder:assistant')==='1'; }catch(_){} ra.onchange=()=>{ try{ if(ra.checked) localStorage.setItem('ladder:assistant','1'); else localStorage.removeItem('ladder:assistant'); }catch(_){} toast(ra.checked?'paragraph addresses now offer prompt from':'prompt from is hidden in paragraph addresses'); }; }
  [['.recroll',''],['.recroll-a','animal'],['.recroll-p','place']].forEach(x=>{ const b=desk.querySelector(x[0]); if(b) b.onclick=()=>{ if(window.LadderAccount&&LadderAccount.reroll){ const n=LadderAccount.reroll(x[1]); if(rn) rn.textContent='Your name is now '+n+'.'; } }; });
  const rc=desk.querySelector('.reccomp'); if(rc){ try{ rc.checked=localStorage.getItem('ladder:compete')==='1'; }catch(_){}
    rc.onchange=()=>{ try{ if(rc.checked){ localStorage.setItem('ladder:compete','1'); document.documentElement.setAttribute('data-compete','1'); } else { localStorage.removeItem('ladder:compete'); document.documentElement.removeAttribute('data-compete'); } }catch(_){}
      if(rn) rn.textContent=rc.checked?'You are in. Your climber name is '+(window.LadderAccount?LadderAccount.name:'')+'. The Standing is at the top of the toolbox.':'You are out of the competition. Your name is kept if you come back.'; }; }
  const rd=desk.querySelector('.recdel'); if(rd) rd.onclick=()=>{ if(!confirm('Delete your progress? You will lose all your progress: every footing, star, measure, standing question and note on this device. Save your record as a file first if you may want it back.')) return;
    LadderRecord.erase(); try{ sessionStorage.clear(); }catch(x){} rn.textContent='Progress deleted. Reloading…'; setTimeout(()=>location.href='index.html',400); };
  if(ri) ri.onchange=()=>{ const f=ri.files[0]; if(!f) return; f.text().then(t=>{ const o=JSON.parse(t);
    if(!confirm('Replace the record on this device with the one in this file?')) return;
    LadderRecord.import(o); rn.textContent='Record opened. Reloading…'; setTimeout(()=>location.reload(),400); }).catch(()=>{ rn.textContent='That file is not a ladder record.'; }); };
  let G=null, GK=''; function initGraph(){ if(!window.MathGraph) return; const h=hereOf(), k='fg:'+(window.LADDER_PAGE||location.pathname.split('/').pop().replace(/\.html$/,''))+':'+h.id;
    const fig=document.getElementById('dgfig'); fig.innerHTML='';
    const big=x=>x.tagName!=='svg'||x.getBoundingClientRect().width>60||+x.getAttribute('width')>60||!!x.getAttribute('viewBox');
    const pics=h.els?[].concat(...h.els.map(el=>[...el.querySelectorAll('svg,img,figure,canvas')])).filter(x=>!x.parentElement.closest('figure')).filter(x=>!x.closest('.katex,button,.qid,nav')&&big(x)):[];
    if(pics.length){ const n=document.createElement('p'); n.className='dnote'; n.textContent='The figure'+(pics.length>1?'s':'')+' on '+h.say+':'; fig.appendChild(n); pics.slice(0,4).forEach(x=>{ let c; if(x.tagName==='CANVAS'){ try{ if(!x.width||!x.height) return; c=new Image(); c.src=x.toDataURL(); c.alt='the picture on '+h.say; }catch(e){ return; } } else c=x.cloneNode(true); c.removeAttribute('id'); c.classList.add('dgpic'); fig.appendChild(c); }); }
    if(G&&GK===k){ G.redraw(); return; }
    const seed=footCurves(h.els); document.getElementById('dmg').innerHTML='';
    G=MathGraph(document.getElementById('dmg'),{key:k,height:280,seed:seed.length?seed:['x^2']}); GK=k;
    const n=document.createElement('p'); n.className='dnote'; n.textContent=seed.length?'Seeded with the curve'+(seed.length>1?'s':'')+' '+h.say+' names. Change them, or add your own; this footing keeps what you build.':'Build as many lines as you like here, of any kind; this footing keeps what you build.'; document.getElementById('dmg').prepend(n); }
  /* curves a footing names (y = …, f(x) = …) in its TeX or its words, turned into the grapher's typing and kept only if the grapher can draw them */
  function footCurves(els){ if(!els||!window.MathGraph) return []; const src=[];
    els.forEach(el=>{ [el,...el.querySelectorAll('[data-tex],[data-tex-inline],[data-t]')].forEach(n=>{ const v=n.getAttribute&&(n.getAttribute('data-tex')||n.getAttribute('data-tex-inline')||n.getAttribute('data-t')); if(v) src.push(v); });
      el.querySelectorAll('annotation').forEach(a=>src.push(a.textContent));
      const c=el.cloneNode(true); c.querySelectorAll('.katex,script,style,.qid,nav,button').forEach(n=>n.remove()); src.push(c.textContent); });
    const SUPS={'²':'^2','³':'^3','⁴':'^4','½':'(1/2)'}, FN=/^(sin|cos|tan|ln|log|exp|sqrt|abs|pi)$/;
    const plain=s=>{ let o=s.replace(/\\(left|right|displaystyle|,|;|!|quad|qquad)/g,' ').replace(/\\cdot|\\times/g,'*').replace(/\\operatorname\{(\w+)\}/g,'$1');
      for(let i=0;i<6;i++) o=o.replace(/\\[dt]?frac\{([^{}]*)\}\{([^{}]*)\}/g,'(($1)/($2))').replace(/\\sqrt\{([^{}]*)\}/g,'√($1)').replace(/\^\{([^{}]*)\}/g,'^($1)');
      o=o.replace(/\\(sin|cos|tan|ln|log|exp|pi)\b/g,'$1').replace(/[{}]/g,'').replace(/[²³⁴½]/g,m=>SUPS[m]).replace(/−/g,'-').replace(/\s+/g,' ').trim();
      const w=o.split(' '); let k=w.length; for(let i=0;i<w.length;i++){ const m=w[i].replace(/[^A-Za-z]/g,''); if(m.length>=2&&!FN.test(m)){ k=i; break; } if(/[.?!]$/.test(w[i])&&!/\d\.$/.test(w[i])){ w[i]=w[i].replace(/[.?!]+$/,''); k=i+1; break; } }
      o=w.slice(0,k).join(' ').replace(/[\s(.?!]+$/,'');
      let d=0; for(const ch of o){ if(ch==='(') d++; else if(ch===')') d--; } while(d<0&&/\)$/.test(o)){ o=o.slice(0,-1); d++; }
      return d===0?o:''; };
    const out=[], RX=/(?:^|[^A-Za-z\\])(?:y|[a-z]\s*\(\s*x\s*\))\s*=\s*([^=\n,;:@]+?)(?=\\quad|\\qquad|\\text|\\\\|,|;|:|@|\n|=|$)/g;
    src.join('\n').replace(RX,(m,r)=>{
      const e=plain(r); if(!e||!/x/.test(e)||/[\\_∘→]/.test(e)||e.length>40||out.includes(e)||out.length>=3) return m;
      try{ const q=MathGraph.parse(e); if(q&&q.f&&(q.params||[]).every(p=>'abck'.includes(p))){ const v=q.f({x:0.7,a:1,b:1,c:0,k:1}); if(typeof v==='number'&&isFinite(v)) out.push(e); } }catch(x){} return m; });
    return out; }
  if(st.open) open(true);
};
/* inject the desk now (before tray.js looks for it) */
if(!document.getElementById('desk')){ Rung._desk(); window.__deskInit(); }

/* ---- the page's wrapper: tag-first titles, prev / return / next buttons top and bottom,
   paragraph addresses with their four buttons, and the non-skid key on the ladder ---- */
(function(){
'use strict';
const ready=f=>{ if(document.readyState==='loading') document.addEventListener('DOMContentLoaded',f); else f(); };
const KIND={theory:'Theory',proof:'Proof',support:'Support',technique:'Technique','call back':'Call back',physics:'Physics',applied:'Applied',chemistry:'Chemistry',biology:'Biology',computing:'Computing',newsflash:'Newsflash',statistics:'Statistics',floor:'Floor',exam:'Exam',test:'Test',quiz:'Quiz',conclusion:'Conclusion'};
function tagInfo(){
  const t=document.querySelector('header.top .tags .tag');
  /* 2026-11-10 (Andrew 11:01): floor and rung pages carry no tag line, so their paragraphs had no addresses and no edit menu; the file name labels them (floor1 -> F1, r00 -> 0) */
  if(!t){ const pg=window.LADDER_PAGE||(location.pathname.split('/').pop()||'').replace(/\.html?$/,''); const m=/^(floor(\d+)|r(\d\d))$/.exec(pg); if(!m) return null; return {label:m[2]?'F'+m[2]:String(Number(m[3])),kind:''}; }
  const txt=t.textContent.trim(), i=txt.indexOf(' · ');
  const label=(i<0?txt:txt.slice(0,i)).replace(/^Rung\s+/,'').replace(/^Floor\s+/,'F');
  let kind=(i<0?'':txt.slice(i+3)).trim().replace(/ to .*$/,'');
  return {label,kind:KIND[kind]||(kind?kind[0].toUpperCase()+kind.slice(1):'')};
}
function titles(info){
  const h=document.querySelector('header.top h1'); if(!h||!info.kind||h.querySelector('.h1tag')) return;
  const s=document.createElement('span'); s.className='h1tag'; s.textContent=info.kind; h.prepend(s);
}
function pn(){
  const bottom=document.querySelector('nav.nextrung'); if(!bottom) return;
  const as=[...bottom.querySelectorAll('a')];
  const prev=as.find(a=>/←/.test(a.textContent)&&!/index\.html$/.test(a.getAttribute('href')||''));
  const next=as.find(a=>/→/.test(a.textContent));
  const clean=t=>t.replace(/[←→]/g,'').replace(/^\s*next:\s*/,'').trim();
  const cards=!!document.querySelector('.qid');
  const mk=foot=>{ const n=document.createElement('div'); n.className='pn';
    const b=(a,cls,k)=>a?'<a class="pnb '+cls+'" href="'+a.getAttribute('href')+'"><span class="pk">'+k+'</span><span class="pl">'+clean(a.textContent)+'</span></a>':'<span class="pnb '+cls+' none"></span>';
    const home='<a class="pnb home" href="index.html"><span class="pk">return to</span><span class="pl">the ladder</span></a>';
    /* the step's crosswalk cards: at the foot only, between previous and next, below the questions and above the basement */
    const mid=home; /* 0.2.1: the cards are the crosswalk, opened from the toolbox */
    n.innerHTML=b(prev,'prev','← previous')+mid+b(next,'next','next →');
    const c=n.querySelector('.cards'); if(c) c.addEventListener('click',()=>{ if(window.LadderCards) LadderCards.open(); else toast('crosswalk cards are loading'); });
    return n; };
  bottom.innerHTML=''; bottom.appendChild(mk(true)); bottom.classList.add('pnwrap');
  const top=document.querySelector('header.top p.home');
  if(top){ const n=mk(); n.classList.add('pntop'); top.replaceWith(n); }
}
let menu=null, cur=null;
function toast(msg){ let t=document.getElementById('patoast'); if(!t){ t=document.createElement('div'); t.id='patoast'; t.setAttribute('role','status'); document.body.appendChild(t); }
  t.textContent=msg; t.classList.add('on'); clearTimeout(toast.h); toast.h=setTimeout(()=>t.classList.remove('on'),Math.max(2200,msg.length*70)); }
const copy=s=>{ try{ navigator.clipboard.writeText(s).then(()=>{},()=>{}); }catch(e){} };
function addresses(info){
  const ps=[...document.querySelectorAll('header.top > p[data-pid], section.class p[data-pid]')].filter(p=>!(p.hasAttribute('data-collapsed')||!p.textContent.replace(/\s+/g,''))); if(!ps.length) return;
  const per={};
  ps.forEach((p,i)=>{ const top=!!p.closest('header.top'), st=p.closest('section.step'), k=top?info.label+'.top':(st?st.dataset.step:info.label); per[k]=(per[k]||0)+1; const ad=top?k+'.'+per[k]:k+'.0.'+per[k]; p.dataset.addr=ad; p.id=p.id||'p-'+p.dataset.pid;
    const b=document.createElement('button'); b.type='button'; b.className='pa'; b.textContent=ad; b.setAttribute('aria-label','paragraph '+ad+': report or leave a note');
    b.addEventListener('click',e=>{ e.stopPropagation(); openMenu(p,b); }); p.appendChild(document.createTextNode(' ')); p.appendChild(b); });
  menu=document.createElement('div'); menu.className='pamenu'; menu.hidden=true;
  menu.innerHTML='<button type="button" data-a="prompt">prompt from</button><button type="button" data-a="report">report</button><button type="button" data-a="note">leave a note</button><button type="button" data-a="final" hidden>final pass</button><button type="button" data-a="fold" hidden>collapse</button>';
  document.body.appendChild(menu);
  menu.addEventListener('click',e=>{ const a=e.target.dataset.a; if(!a||!cur) return; const ad=cur.dataset.addr;
    const text=[...cur.childNodes].filter(n=>!(n.classList&&n.classList.contains('pa'))).map(n=>n.textContent).join('').trim();
    if(a==='prompt'){ copy('About paragraph '+ad+' of the ladder, which reads: “'+text+'”\n\n'); toast('paragraph '+ad+' and its words are copied: paste them to your assistant and ask'); }
    if(a==='edit'){ menu.hidden=true; startEdit(cur); return; }
    if(a==='fold'){ menu.hidden=true; edFold(cur); return; } /* Phase G */
    if(a==='final'){ menu.hidden=true; markFinal(cur); return; }
    if(a==='note'){ menu.hidden=true; noteEdit(cur); return; }
    if(a==='report'){ menu.hidden=true; report({kind:'paragraph',where:ad,pid:cur.dataset.pid,text}); return; }
    menu.hidden=true; });
  document.addEventListener('click',e=>{ if(menu&&!menu.hidden&&!menu.contains(e.target)) menu.hidden=true; });
  ps.forEach(noteShow);
}

/* Learner notes (Andrew, 2026-10-31): a private note on any paragraph. It lives in the learner's record on
   this device (notes, one object per page, keyed by paragraph pid), travels with the saved copy, and is never sent. */
const NPG=ladderPage();
function noteAll(){ try{ return JSON.parse(LS.getItem('note:'+NPG)||'{}')||{}; }catch(e){ return {}; } }
function notePut(pid,text){ const o=noteAll(); if(text) o[pid]={text,at:Date.now()}; else delete o[pid];
  if(Object.keys(o).length) LS.setItem('note:'+NPG,JSON.stringify(o)); else LS.removeItem('note:'+NPG); }
function noteBox(p){ const n=p.nextElementSibling; return n&&n.classList.contains('lnote')?n:null; }
function noteShow(p){ let box=noteBox(p); const n=noteAll()[p.dataset.pid];
  if(!n){ if(box) box.remove(); return; }
  if(!box){ box=document.createElement('div'); box.className='lnote'; p.after(box); }
  box.innerHTML='<span class="lk">my note</span><div class="lt"></div><button type="button" class="le">change</button>';
  box.querySelector('.lt').textContent=n.text; box.querySelector('.le').onclick=()=>noteEdit(p); }
function noteEdit(p){ const old=noteBox(p); if(old) old.remove(); const n=noteAll()[p.dataset.pid];
  const box=document.createElement('div'); box.className='lnote editing';
  box.innerHTML='<span class="lk">my note · only on this device</span><textarea rows="3" placeholder="what you want to remember about this paragraph"></textarea><div class="lb"><button type="button" data-n="save">save</button>'+(n?'<button type="button" data-n="del">delete</button>':'')+'<button type="button" data-n="cancel">cancel</button></div>';
  p.after(box); const ta=box.querySelector('textarea'); ta.value=n?n.text:''; ta.focus();
  box.querySelector('.lb').addEventListener('click',e=>{ const k=e.target.dataset.n; if(!k) return;
    if(k==='save'){ notePut(p.dataset.pid,ta.value.trim()); toast(ta.value.trim()?'note saved on this device':'note removed'); }
    if(k==='del'){ notePut(p.dataset.pid,''); toast('note removed'); }
    box.remove(); noteShow(p); }); }

/* Reports (Andrew, 2026-10-31): a report opens an email to the author, titled "LADDER REPORT (subject)",
   with where it was sent from (page, paragraph or question) above the learner's words. A copy stays on this device. */
/* ===== The account name (Andrew 2026-11-11 13:22Z): "a once randomized name consisting of an animal native to pnw or the north
   pacific/salish sea, a location from my approved location pool (towns, geologic features, hydrologic features) and 2 digit number
   with a randomized 12 digit hex hash hiding in the code". Drawn once on this device and kept outside the progress record, so
   Delete Progress does not change who the learner is. The name is shown; the hash is not: it rides in reports and in the record. */
(function(){
  const ANIMALS=('Orca Otter Salmon Heron Osprey Marmot Elk Cougar Raven Puffin Murre Sculpin Lingcod Halibut Geoduck Limpet Chiton Urchin Anemone Nudibranch '
    +'Octopus Porpoise Seal Humpback Minke Beaver Marten Fisher Pika Wolverine Lynx Bobcat Coyote Wolf Bear Deer Newt Salamander Treefrog Kingfisher '
    +'Dipper Eagle Murrelet Auklet Oystercatcher Loon Grebe Scoter Goldeneye Bufflehead Harlequin Steelhead Sturgeon Lamprey Smelt Herring Rockfish Greenling '
    +'Dogfish Skate Ratfish Crab Shrimp Barnacle Mussel Oyster Clam Cockle Sandpiper Dunlin Turnstone Jay Chickadee Wren Nuthatch Flicker Owl Grouse '
    +'Ptarmigan Swift Swallow Thrush Junco Towhee Hummingbird Bat Vole Shrew Mole Squirrel Chipmunk Porcupine Raccoon Mink Weasel Ermine Muskrat Seastar '
    +'Gull Cormorant Guillemot Albatross Shearwater Fulmar Kittiwake').split(' ');
  const PLACES=[ /* towns */ 'Salinas','Monterey','Astoria','Tillamook','Wenatchee','Modesto','Merced','Truckee','Auburn','Placerville','Bend','Yakima','Ellensburg','Tofino','Anacortes',
    'Bellingham','Olympia','Tacoma','Eugene','Ashland','Eureka','Arcata','Mendocino','Sonora','Mariposa','Newport','Coos Bay','Port Townsend','Sequim','Nanaimo','Victoria','Squamish',
    'Hood River','The Dalles','Leavenworth','Winthrop','Sisters','Redding','Chico','Petaluma','Santa Cruz',
    /* geologic features */ 'Rainier','Mount Hood','Shasta','Mount Baker','Mount Adams','Saint Helens','Lassen','Olympus','Half Dome','El Capitan','Cape Flattery','Cape Disappointment',
    'Point Reyes','Big Sur','Glacier Peak','Three Sisters','Smith Rock','Beacon Rock','Haystack Rock','Tamalpais','Garibaldi','Mount Lyell','Desolation Peak',
    /* hydrologic features */ 'Columbia','Willamette','Skagit','Klamath','Rogue','Umpqua','Fraser','Tuolumne','Stanislaus','Sacramento','Deschutes','Puget Sound','Hood Canal','Juan de Fuca',
    'Deception Pass','Chelan','Tahoe','Crater Lake','Willapa Bay','Grays Harbor','Tomales Bay','Humboldt Bay','Desolation Sound','Haro Strait','Rosario Strait','Elwha','Hoh','Quinault',
    'Nisqually','Snoqualmie','Skykomish','Nooksack','Yuba','Multnomah Falls','Yosemite Falls','Spirit Lake'];
  const KEY='__ladder_account';
  const rnd=n=>{ try{ const a=new Uint32Array(1); crypto.getRandomValues(a); return a[0]%n; }catch(e){ return Math.floor(Math.random()*n); } };
  const hex12=()=>{ let s=''; for(let i=0;i<12;i++) s+='0123456789abcdef'[rnd(16)]; return s; };
  let a=null, st=null; try{ st=window.localStorage; a=JSON.parse(st.getItem(KEY)||'null'); }catch(e){}
  const draw=()=>ANIMALS[rnd(ANIMALS.length)]+' '+PLACES[rnd(PLACES.length)]+' '+(10+rnd(90));
  if(!a||!a.id||!a.name){ a={name:draw(), id:hex12(), t:Date.now()}; try{ st.setItem(KEY,JSON.stringify(a)); }catch(e){} }
  window.LadderAccount={name:a.name, id:a.id, since:a.t,
    /* Andrew 2026-11-11 18:33Z: a new name on request; the id and the start date stay */
    reroll(part){ const t=String(a.name).split(' '), cur=[t[0],t.slice(1,-1).join(' '),t[t.length-1]];
      const mk=()=>part==='animal'?ANIMALS[rnd(ANIMALS.length)]+' '+cur[1]+' '+cur[2]:part==='place'?cur[0]+' '+PLACES[rnd(PLACES.length)]+' '+cur[2]:draw();
      let n=mk(), k=0; while(n===a.name&&k++<5) n=mk(); a.name=n; try{ st.setItem(KEY,JSON.stringify(a)); }catch(e){} this.name=n;
      try{ document.querySelectorAll('.dname-n,.dacct').forEach(e=>{ e.textContent=n; }); }catch(e){} return n; } };
  try{ document.querySelectorAll('.dname-n,.dacct').forEach(e=>{ e.textContent=a.name; }); }catch(e){} /* the toolbox may be built before the name is drawn */
  try{ document.documentElement.setAttribute('data-acct',a.id); }catch(e){}
})();
const REPORT_TO='ajkowalski89@gmail.com';
let repBox=null, repMeta=null;
function report(meta){ repMeta=meta||{kind:'page'};
  if(!repBox){ repBox=document.createElement('div'); repBox.className='repbox'; repBox.hidden=true; repBox.setAttribute('role','dialog'); repBox.setAttribute('aria-label','send a report');
    repBox.innerHTML='<div class="repcard"><h3>Report to the author</h3><p class="repwhere"></p><label>Subject<input type="text" class="repsub" maxlength="120" placeholder="a short title"></label><label>What did you notice?<textarea class="repbody" rows="6" placeholder="a mistake, a confusing line, a question that seems wrong, an idea"></textarea></label><div class="repbtns"><button type="button" class="repsend">open the email</button><button type="button" class="repcancel">cancel</button></div><p class="repnote">This opens your email app with the report filled in. Nothing is sent until you press send there. With no connection, most email apps keep it in the outbox and send it later.</p></div>';
    document.body.appendChild(repBox);
    repBox.querySelector('.repcancel').onclick=()=>{ repBox.hidden=true; };
    repBox.addEventListener('click',e=>{ if(e.target===repBox) repBox.hidden=true; });
    repBox.querySelector('.repsend').onclick=()=>{ const m=repMeta, sub=repBox.querySelector('.repsub').value.trim()||'no subject', body=repBox.querySelector('.repbody').value.trim();
      const page=ladderPage()+'.html';
      const tag=(document.querySelector('header.top .tags .tag')||{}).textContent||'';
      const meta=['page: '+page+(tag?' ('+tag.trim()+')':''),'where: '+(m.kind==='page'?'the page as a whole':m.kind+' '+m.where)+(m.pid?' · pid '+m.pid:''),(m.text?'it reads: '+m.text.slice(0,300)+(m.text.length>300?'…':''):''),(window.LadderAccount?'account: '+LadderAccount.name+' · '+LadderAccount.id:''),'sent: '+new Date().toISOString(),'screen: '+window.innerWidth+'×'+window.innerHeight].filter(Boolean).join('\n');
      const mail='mailto:'+REPORT_TO+'?subject='+encodeURIComponent('LADDER REPORT ('+sub+')')+'&body='+encodeURIComponent(meta+'\n\n---\n'+body+'\n');
      try{ const r=JSON.parse(LS.getItem('ladder:reports')||'[]'); r.push({page,where:m.where||'',pid:m.pid||'',sub,body,t:Date.now()}); LS.setItem('ladder:reports',JSON.stringify(r)); }catch(err){}
      repBox.hidden=true; repBox.querySelector('.repsub').value=''; repBox.querySelector('.repbody').value='';
      location.href=mail; toast('your email app should open with the report'); }; }
  repBox.querySelector('.repwhere').textContent='From '+(repMeta.kind==='page'?'this page':repMeta.kind==='laundry'?'this laundry question (its seed.link travels with the report)':repMeta.kind+' '+repMeta.where)+'.';
  repBox.hidden=false; setTimeout(()=>repBox.querySelector('.repsub').focus(),30); }
window.__report=report;
/* A question's label is its address (Andrew, 2026-10-31): tapping it opens tick, prompt, copy and report,
   the same way a paragraph's number does. The bar keeps no report button except on the about page. */
let qmenu=null;
function qMenu(q,tick,on){
  if(!qmenu){ qmenu=document.createElement('div'); qmenu.className='pamenu qmenu'; qmenu.hidden=true; document.body.appendChild(qmenu);
    document.addEventListener('click',e=>{ if(!qmenu.hidden&&!qmenu.contains(e.target)) qmenu.hidden=true; }); }
  const ad=q.textContent.replace(/\s*✓\s*$/,'').trim(), li=q.closest('li');
  const text=li?li.textContent.replace(ad,'').trim():'';
  qmenu.innerHTML=(tick?'<button type="button" data-a="tick">'+(on?'take off the ✓':'tick ✓')+'</button>':'')+'<button type="button" data-a="prompt">prompt from</button><button type="button" data-a="report">report</button>'
    +(window.LADDER_DESK&&ED.owner&&li&&li.closest('.stql,.chq,.sayback')?'<button type="button" data-a="qedit">edit</button>':'');
  qmenu.onclick=e=>{ const a=e.target.dataset.a; if(!a) return; qmenu.hidden=true;
    if(a==='tick') tick();
    if(a==='qedit') txStartQ(li);
    if(a==='prompt'){ copy('About question '+ad+' of the ladder, which asks: “'+text+'”\n\n'); toast('question '+ad+' and its words are copied: paste them to your assistant and ask'); }
    if(a==='report') report({kind:'question',where:ad,text}); };
  const r=q.getBoundingClientRect(); qmenu.hidden=false; const w=qmenu.offsetWidth||220;
  qmenu.style.left=Math.max(8,Math.min(window.innerWidth-w-8,r.left))+'px'; qmenu.style.top=(r.bottom+window.scrollY+6)+'px'; }
window.__qMenu=qMenu;
function reportQuestions(){}

/* Paragraph edits: the artifact's owner can rewrite a prose paragraph in place. The edit is kept in
   the site's database, edits/<pid> {pid, page, html, at}, shown to every reader at once, and folded
   into the page's source at the next publish. Paragraphs with typeset maths are left alone. */
const ED={db:null,owner:false,page:ladderPage()};
function edWait(){ return Promise.resolve(false); return new Promise(res=>{ let n=0; (function t(){ if(window.claude&&typeof window.claude.use==='function') return res(true); if(++n>120) return res(false); setTimeout(t,250); /* 2026-11-09: wait up to 30 s for the host */ })(); }); }
/* 0.3.42 (Andrew 18:28): a paragraph with inline maths is editable too. Each inline formula is one locked piece in the editor
   (it can be moved past or deleted, not changed), and is saved back as its TeX source. Display maths and code stay out. */
function editable(p){ if(p.querySelector('[data-tex],code')) return false; return [...p.querySelectorAll('.katex')].every(k=>k.closest('[data-tex-inline]')); }
function edTex(p){ p.querySelectorAll('[data-tex-inline]').forEach(el=>{ if(el.querySelector('.katex')) return; const t=el.getAttribute('data-tex-inline'); try{ if(window.katex){ katex.render(t,el,{throwOnError:false,strict:false,trust:true,displayMode:false}); return; } }catch(_){} el.textContent=t; }); }
const ED_OK={B:1,STRONG:1,I:1,EM:1,A:1,SUP:1,SUB:1,BR:1};
function edClean(node){ const out=document.createElement('div');
  (function walk(src,dst){ src.childNodes.forEach(n=>{
    if(n.nodeType===3){ dst.appendChild(document.createTextNode(n.textContent)); return; }
    if(n.nodeType!==1||(n.classList&&n.classList.contains('pa'))||/^(SCRIPT|STYLE|TEMPLATE)$/.test(n.tagName)) return;
    if(n.hasAttribute&&n.hasAttribute('data-tex-inline')){ const t=n.getAttribute('data-tex-inline'), e=document.createElement('span'); e.setAttribute('data-tex-inline',t); e.textContent=t; dst.appendChild(e); return; }
    if(ED_OK[n.tagName]){ const e=document.createElement(n.tagName.toLowerCase()); if(n.tagName==='A'){ const h=n.getAttribute('href')||''; if(/^(https?:|[\w.-]+\.html)/.test(h)) e.setAttribute('href',h); } dst.appendChild(e); walk(n,e); }
    else walk(n,dst); }); })(node,out);
  return out.innerHTML.replace(/\s+/g,' ').trim(); }
function edApply(p,html){ const b=p.querySelector('button.pa'); const tmp=document.createElement('div'); tmp.innerHTML=html;
  p.innerHTML=edClean(tmp); edTex(p); if(b){ p.appendChild(document.createTextNode(' ')); p.appendChild(b); } p.classList.add('pedited'); if(!p.textContent.replace(/\s+/g,'')) p.setAttribute('data-collapsed','1'); /* Phase G: emptied = collapsed, never deleted */ }
/* 2026-11-09 (Andrew 16:47 "it always says the updates failed"): the write lands but set() often does not answer within the
   10 s, so every save said "not saved yet". Now a slow set() is followed by reading the document back: if the stored time stamp is
   the one just written, the save is confirmed. Only when neither answers is it "not saved yet". */
async function edPut(path,rec){ const ref=ED.db.doc(path); let done=false; let fail=null; const w=ref.set(rec); w.then(()=>{ done=true; },e=>{ fail=e||new Error('refused'); });
  /* 2026-11-09 (Andrew 16:49): the box stays open only until the edit is seen in the queue. From 1.2 s on, the document is read
     back every 1.5 s while set() is still silent; the first answer that matches the time stamp just written closes the box. */
  const seen=async()=>{ try{ const s=await Promise.race([ref.get(),new Promise((_,rj)=>setTimeout(()=>rj(0),4000))]); const v=s&&(typeof s.data==='function'?s.data():s)||null; return !!(v&&v.at===rec.at); }catch(e){ return false; } };
  const t0=Date.now(); await new Promise(r=>setTimeout(r,1200));
  while(Date.now()-t0<20000){ if(done) return null; if(fail&&!(await seen())) return {code:'refused',msg:String(fail.message||fail.code||fail)}; if(await seen()) return null; await new Promise(r=>setTimeout(r,1500)); if(done) return null; }
  return {code:'no answer in 20 seconds',msg:'no answer in 20 seconds'}; }
/* ---- the outbox (2026-11-09 17:03). ladder:pending-edits holds every edit not yet confirmed in the database, by pid (text edits
   by their tx id, sent by txInit). edSync drains it in the background: one edPut per record, newest copy of each pid, the badge
   counting what still waits. It never blocks the editor. */
/* 2026-11-10 (Andrew 11:55): the waiting edits as Markdown, one section per edit, for the sweep */
function edMdText(html){ const d=document.createElement('div'); d.innerHTML=html||''; d.querySelectorAll('button.pa').forEach(x=>x.remove()); d.querySelectorAll('br').forEach(x=>x.replaceWith('\n')); d.querySelectorAll('b,strong').forEach(x=>{ x.replaceWith('**'+x.textContent+'**'); }); d.querySelectorAll('i,em').forEach(x=>{ x.replaceWith('*'+x.textContent+'*'); }); d.querySelectorAll('[data-tex-inline]').forEach(x=>{ x.replaceWith('$'+x.getAttribute('data-tex-inline')+'$'); }); return d.textContent.replace(/\n{3,}/g,'\n\n').trim(); }
function edMarkdown(){ const m=edOutAll(); const ks=Object.keys(m).sort((a,b)=>String(m[a].at||'').localeCompare(String(m[b].at||''))); const out=['# Ladder desk edits · '+ks.length+' waiting · '+new Date().toISOString()];
  for(const k of ks){ const r=m[k]||{}; if(r.kind==='text'){ out.push('','## '+(r.page||'?')+' · text · '+k+' · '+(r.at||''),'old: '+(r.old_text||''),'new: '+(r.new_text||'')); continue; }
    const p=document.querySelector('[data-pid="'+k+'"]'); const ad=p&&p.dataset.addr?' · '+p.dataset.addr:''; out.push('','## '+(r.page||'?')+' · '+k+ad+' · '+(r.at||'')+(('collapsed' in r)?(r.collapsed?' · collapsed':' · uncollapsed'):''), typeof r.html==='string'?(edMdText(r.html)||'(emptied)'):''); }
  return out.join('\n'); }
function edShowMd(md){ let ok=false; try{ navigator.clipboard.writeText(md).then(()=>toast('edits copied as text · paste them to Claude'),()=>{}); ok=true; }catch(_){}
  let box=document.getElementById('edmd'); if(!box){ box=document.createElement('div'); box.id='edmd'; box.style.cssText='position:fixed;left:10px;right:10px;bottom:calc(var(--lbh,48px) + 52px);z-index:9600;background:#fff;border:1px solid rgba(0,0,0,.2);border-radius:8px;box-shadow:0 2px 12px rgba(0,0,0,.2);padding:8px;font:.78rem/1.3 system-ui,sans-serif;max-height:50vh;display:grid;gap:6px'; box.innerHTML='<div><b>Waiting edits as text</b> · select all and copy, paste to Claude <button type="button" style="float:right">close</button><button type="button" class="edclr" style="float:right;margin-right:6px">clear all (folded)</button></div><textarea readonly style="width:100%;height:32vh;font:.72rem/1.3 ui-monospace,monospace"></textarea>'; box.querySelector('button').onclick=()=>box.remove(); box.querySelector('.edclr').onclick=e=>{ const b=e.currentTarget; if(!b.dataset.armed){ b.dataset.armed='1'; b.textContent='tap again to clear'; setTimeout(()=>{ b.dataset.armed=''; b.textContent='clear all (folded)'; },4000); return; } try{ localStorage.setItem('ladder:pending-edits','{}'); }catch(_){} edBadge(); box.remove(); toast('outbox cleared'); }; /* 2026-11-10 15:10: confirm() is blocked in the artifact frame; two taps instead */ document.body.appendChild(box); }
  const ta=box.querySelector('textarea'); ta.value=md; ta.focus(); ta.select(); if(!ok) toast('select the text and copy it'); }
function edOutAll(){ try{ return JSON.parse(localStorage.getItem('ladder:pending-edits')||'{}'); }catch(_){ return {}; } }
function edOutPut(rec){ try{ const m=edOutAll(); m[rec.pid]=rec; localStorage.setItem('ladder:pending-edits',JSON.stringify(m)); }catch(_){} edBadge(); }
function edBadge(){ if(!window.LADDER_DESK) return; const m=edOutAll(); const n=Object.keys(m).length;
  let b=document.getElementById('edout'); if(!n){ if(b){ b.textContent='no edits since the last sweep'; b.classList.add('ok'); setTimeout(()=>{ const x=document.getElementById('edout'); if(x&&x.classList.contains('ok')) x.remove(); },2500); } return; }
  if(!b){ b=document.createElement('button'); b.type='button'; b.id='edout'; b.title='edits made on this device since the last sweep · tap to copy them as text for Claude'; b.style.cssText='position:fixed;left:10px;bottom:calc(var(--lbh,48px) + 60px);z-index:9600;font:600 .72rem/1 system-ui,sans-serif;padding:6px 9px;border-radius:999px;border:1px solid rgba(0,0,0,.15);background:#fff6d6;color:#5a4a1a;box-shadow:0 1px 4px rgba(0,0,0,.15);cursor:pointer'; b.onclick=()=>{ const md=edMarkdown(); edShowMd(md); edSync(true); }; document.body.appendChild(b); }
  b.classList.remove('ok'); b.style.background=ED.db?'#fff6d6':'#f3e6e6'; const DM=window.LADDER_MAP||{}; b.textContent=(DM.desk?'desk '+DM.desk+(DM.commit?' · '+String(DM.commit).slice(0,7):'')+' · ':(DM.commit?String(DM.commit).slice(0,7)+' · ':''))+n+' edit'+(n===1?'':'s')+' since the last sweep · tap for the text'; }
let edSyncBusy=false, edSyncTimer=0;
async function edSync(now){ if(!window.LADDER_DESK) return; edBadge(); clearTimeout(edSyncTimer); if(edSyncBusy) return; edSyncBusy=true;
  try{ if(!ED.db){ try{ if(window.claude&&typeof window.claude.use==='function') ED.db=await Promise.race([edGetDb(),new Promise((_,rj)=>setTimeout(()=>rj(0),15000))]); }catch(_){ ED.db=null; } if(ED.db){ ED.owner=true; document.body.classList.add('ed-owner'); } }
    if(ED.db){ const m=edOutAll(); for(const pid in m){ const r=m[pid]; if(!r||r.kind==='text') continue; const err=await edPut('edits/'+pid,r); if(err){ const msg=err.msg||err.code||'not sent'; if(ED.lastErr!==msg){ ED.lastErr=msg; toast('edit not sent · '+msg); } break; } ED.lastErr=''; const cur=edOutAll(); if(cur[pid]&&cur[pid].at===r.at){ delete cur[pid]; localStorage.setItem('ladder:pending-edits',JSON.stringify(cur)); try{ const dm=JSON.parse(localStorage.getItem('ladder:edit-drafts')||'{}'); delete dm[pid]; localStorage.setItem('ladder:edit-drafts',JSON.stringify(dm)); }catch(_){} } edBadge(); } } }
  finally{ edSyncBusy=false; edBadge(); const left=Object.keys(edOutAll()).filter(k=>{ const r=edOutAll()[k]; return !r||r.kind!=='text'; }).length; if(left) edSyncTimer=setTimeout(()=>edSync(),15000); } }
/* 2026-11-10 (Andrew 12:08): an edit that already stands in the published page was swept; drop it from the device */
function edNorm(html){ const d=document.createElement('div'); d.innerHTML=html||''; d.querySelectorAll('button.pa,.pebar').forEach(x=>x.remove()); return d.textContent.replace(/\s+/g,' ').trim(); }
const ED_SWEPT='2026-11-10T15:00:00Z'; /* the last sweep: Andrew's 0a paste, folded in 0.3.103; desk-map.js "swept" overrides when later */
function edSwept(){ const DM=window.LADDER_MAP||{}; return [ED_SWEPT,String(DM.swept||'')].sort().pop(); }
function edSweepClear(){ const m=edOutAll(); let gone=0; const sw=edSwept(); for(const k in m){ const r=m[k]; if(r&&r.at&&String(r.at)<=sw){ delete m[k]; gone++; } }
  for(const k in m){ const r=m[k]; if(!r||r.page!==ED.page) continue;
    if(r.kind==='text'){ const want=String(r.new_text||'').replace(/\s+/g,' ').trim(); if(want&&document.body.textContent.replace(/\s+/g,' ').indexOf(want)>=0){ delete m[k]; gone++; } continue; }
    const p=document.querySelector('p[data-pid="'+k+'"],li[data-pid="'+k+'"]'); if(!p) continue; const same=(typeof r.html!=='string')||edNorm(r.html)===edNorm(p.innerHTML); const col=('collapsed' in r)?(!!r.collapsed===p.hasAttribute('data-collapsed')):true; const emptied=(typeof r.html==='string'&&!edNorm(r.html)&&(p.hasAttribute('data-collapsed')||!edNorm(p.innerHTML)));
    if((same&&col)||emptied){ delete m[k]; gone++; } }
  if(gone){ try{ localStorage.setItem('ladder:pending-edits',JSON.stringify(m)); }catch(_){} } return gone; }
/* 2026-11-10 (Andrew 14:53): the other pages' entries are compared with the published site too, in the background */
async function edSweepAll(){ const m=edOutAll(); const pages=[...new Set(Object.values(m).map(r=>r&&r.page).filter(p=>p&&p!==ED.page))]; if(!pages.length) return; const SITE='https://ladder-heavenward.github.io/Heavenward-Ladder/'; let gone=0;
  for(const pg of pages){ let doc=null; try{ const r=await fetch(SITE+pg+'.html',{cache:'no-store',mode:'cors'}); if(!r.ok) continue; doc=new DOMParser().parseFromString(await r.text(),'text/html'); }catch(_){ continue; }
    const cur=edOutAll(); const bodyText=(doc.body&&doc.body.textContent||'').replace(/\s+/g,' ');
    for(const k in cur){ const r=cur[k]; if(!r||r.page!==pg) continue;
      if(r.kind==='text'){ const want=String(r.new_text||'').replace(/\s+/g,' ').trim(); if(want&&bodyText.indexOf(want)>=0){ delete cur[k]; gone++; } continue; }
      const p=doc.querySelector('p[data-pid="'+k+'"],li[data-pid="'+k+'"]'); const emptiedGone=(typeof r.html==='string'&&!edNorm(r.html)&&(!p||p.hasAttribute('data-collapsed')));
      if(!p){ if(emptiedGone){ delete cur[k]; gone++; } continue; }
      const same=(typeof r.html!=='string')||edNorm(r.html)===edNorm(p.innerHTML); const col=('collapsed' in r)?(!!r.collapsed===p.hasAttribute('data-collapsed')):true;
      if((same&&col)||emptiedGone){ delete cur[k]; gone++; } }
    try{ localStorage.setItem('ladder:pending-edits',JSON.stringify(cur)); }catch(_){} }
  if(gone){ edBadge(); toast(gone+' edit'+(gone===1?'':'s')+' already in the published ladder, cleared'); } }
function edLocal(){ /* the outbox laid over the page */ edSweepClear(); setTimeout(()=>{ edSweepAll().catch(()=>{}); },1500); const m=edOutAll(); let n=0; for(const pid in m){ const r=m[pid]; if(!r||r.kind==='text'||r.page!==ED.page) continue; const p=document.querySelector('p[data-pid="'+pid+'"],li[data-pid="'+pid+'"]'); if(p&&typeof r.html==='string'){ edApply(p,r.html); n++; } if(p&&'collapsed' in r){ if(r.collapsed) p.setAttribute('data-collapsed','1'); else p.removeAttribute('data-collapsed'); } } edBadge(); return n; }
if(window.LADDER_DESK){ ['online','focus'].forEach(ev=>addEventListener(ev,()=>{ if(Object.keys(edOutAll()).length) edSync(); })); document.addEventListener('visibilitychange',()=>{ if(!document.hidden&&Object.keys(edOutAll()).length) edSync(); }); }
/* Phase G (Andrew 2026-11-09 16:29): collapse a paragraph instead of emptying it. The paragraph keeps its address and its screen
   (a stub in the app's swipe row); the flag is saved with the paragraph's current words as an edit, and the fold at release writes
   data-collapsed on the paragraph. An edit whose words are empty is read as collapsed too, never as a deletion. */
async function edFold(p){ if(!edOn()) return; const pid=p.dataset.pid; const was=p.hasAttribute('data-collapsed');
  if(was) p.removeAttribute('data-collapsed'); else p.setAttribute('data-collapsed','1');
  const c=p.cloneNode(true); c.querySelectorAll('button.pa').forEach(b=>b.remove()); const html=edClean(c);
  const rec={pid,page:ED.page,html,collapsed:!was,at:new Date().toISOString()};
  edOutPut(rec); toast(was?'uncollapsed: it is a full screen again':'collapsed: the screen stays, folded, and the chain keeps its numbers'); edSync(); }
function edClearPending(pid){ try{ const k='ladder:pending-edits', m=JSON.parse(localStorage.getItem(k)||'{}'); delete m[pid]; localStorage.setItem(k,JSON.stringify(m)); }catch(_){} }
async function edFolded(){ const f={}; try{ const s=await ED.db.collection('folded').get(); s.docs.forEach(d=>{ const v=d.data()||{}; f[v.pid||d.id]=v.at||''; }); }catch(_){ return null; } return f; }
/* The owner check runs once at load; if the host was slow to answer then, check again when a menu opens. */
/* 2026-11-10 (Andrew 11:37 'half the time it doesn't load in'): the desk's view page asks for the database handle before it rewrites the
   document (window.LADDER_DBP); take that first, and only then ask the host again from this document. */
function edTop(){ try{ return window.top===window; }catch(_){ return false; } }
/* 2026-11-10 (Andrew 11:45): read the db grant without prompting, ask once per load while it is still to be asked, and remember the state for the badge */
async function edPerm(){ try{ if(!window.claude||typeof window.claude.use!=='function') return ''; const pm=await Promise.race([window.claude.use('permissions'),new Promise(r=>setTimeout(()=>r(null),8000))]); if(!pm||!pm.state) return ''; let st=await pm.state('db'); if(st==='prompt'&&!ED.asked){ ED.asked=true; const r=await pm.request(['db']); st=(r&&r.db)||st; } ED.perm=st||''; return ED.perm; }catch(_){ return ''; } }
async function edGetDb(){ if(edTop()){ ED.why='top'; return null; } await edPerm(); let d=null; try{ if(window.LADDER_DBP) d=await Promise.race([window.LADDER_DBP,new Promise(r=>setTimeout(()=>r(null),12000))]); }catch(_){ d=null; } if(!d){ try{ d=await Promise.race([window.claude.use('db'),new Promise(r=>setTimeout(()=>r(null),10000))]); }catch(_){ d=null; } } return d||null; }
async function edRecheck(){ try{ if(!window.claude||typeof window.claude.use!=='function'){ ED.why='claude'; return false; } if(!ED.db) ED.db=await edGetDb(); if(!ED.db){ if(ED.why!=='top') ED.why=(ED.perm==='denied')?'db':'db'; return false; } /* 0.3.53 (Andrew 14:26 'locked out again'): the desk is private to its owner and the database only takes the owner's edits, so reaching the database is the whole gate; no separate who-is-viewing check */ ED.owner=true; ED.why=''; if(ED.owner) document.body.classList.add('ed-owner'); }catch(e){ ED.why='err'; } return ED.owner; }
/* 0.3.41 (Andrew 18:24 "the edit button is not on the menu"): on the desk, when editing is off, the menu says why and offers the Permissions panel */
const ED_WHY={top:'Editing is off: this address is the desk’s page on its own, outside claude.ai. Open the desk from its claude.ai link (the pinned artifact), not from a bookmark or a new tab of this address.',claude:'Editing is off: this view is not inside claude.ai. Open the desk link in claude.ai, signed in.',db:'Editing is off: the desk cannot reach its database. Allow database access under Permissions, then reload.',user:'Editing is off: the desk cannot tell who is viewing. Open the desk link in claude.ai, signed in.',owner:'Editing is off: claude.ai does not see you as the owner of this desk. Check that you are signed in to the account that owns it.',err:'Editing is off: the desk could not check its database. Reload the page and try again.'};
async function edWhyShow(m){ let w=m.querySelector('.edwhy'); if(!window.LADDER_DESK||edOn()){ if(w) w.hidden=true; return; }
  if(!w){ w=document.createElement('div'); w.className='edwhy'; w.style.cssText='font-size:.78rem;line-height:1.35;max-width:16rem;padding:6px 8px;color:var(--muted,#666);border-top:1px solid rgba(0,0,0,.1);white-space:normal'; m.appendChild(w); }
  w.hidden=false; w.textContent=ED_WHY[ED.why]||ED_WHY.err;
  try{ const pm=window.claude&&await window.claude.use('permissions'); if(pm&&pm.manage){ const b=document.createElement('button'); b.type='button'; b.textContent='Open Permissions'; b.style.cssText='display:block;margin-top:4px'; b.onclick=e=>{ e.stopPropagation(); pm.manage().catch(()=>toast('Open the Permissions menu at the top of the desk')); }; w.appendChild(b); } }catch(_){} }
async function edInit(){
  if(!document.querySelector('header.top > p[data-pid], section.class p[data-pid]')) return;
  if(window.LADDER_DESK){ document.body.classList.add('ed-owner'); const nl=edLocal(); const nw=Object.keys(edOutAll()).length; if(nw) toast(nw+' edit'+(nw===1?'':'s')+' since the last sweep · tap the badge for the text'); setTimeout(()=>edSync(),300); }
  if(!(await edWait())){ edBadge(); return; }
  let db=null,user=null; try{ db=await edGetDb(); }catch(e){} if(!db) return; ED.db=db;
  ED.owner=true; /* 0.3.53: the database is the gate (see edRecheck) */
  if(ED.owner) document.body.classList.add('ed-owner');
  const FOLD=await edFolded(), stale=r=>!!FOLD&&!!FOLD[r.pid]&&String(FOLD[r.pid])>=String(r.at||'');
  /* 2026-11-09 (Andrew 16:42 "the edits don't populate"): every edit logged for this page is laid over the page as loaded (from the
     site, or the bundle), editable in place or not; what was shown is said in a toast so the desk never goes quiet about it. */
  let shownEd=0, skippedEd=0, edErr=null;
  try{ const snap=await db.collection('edits').where('page','==',ED.page).get();
    snap.docs.forEach(d=>{ const v=d.data()||{}; if(v.kind==='text') return; if(stale({pid:v.pid||d.id,at:v.at})){ skippedEd++; return; } const ob=edOutAll()[v.pid||d.id]; if(ob&&ob.kind!=='text'&&String(ob.at||'')>String(v.at||'')) { shownEd++; return; } const p=document.querySelector('p[data-pid="'+(v.pid||d.id)+'"],li[data-pid="'+(v.pid||d.id)+'"]'); if(p&&typeof v.html==='string'){ edApply(p,v.html); shownEd++; } if(p&&'collapsed' in v){ if(v.collapsed) p.setAttribute('data-collapsed','1'); else p.removeAttribute('data-collapsed'); } }); }catch(e){ edErr=e; }
  if(window.LADDER_DESK){ const from=window.LADDER_SOURCE==='site'?'page from the ladder’s site':window.LADDER_SOURCE==='bundle'?'page from the desk’s own copy':'page';
    toast(from+(edErr?' · the database did not answer':' · '+(shownEd?shownEd+' edit'+(shownEd===1?'':'s')+' from the database shown':'no unfolded edits for this page')+(skippedEd?' · '+skippedEd+' already folded':''))); }
  if(FOLD) try{ const m=edOutAll(); let drop=0; for(const pid in m){ const r=m[pid]; if(r&&r.kind!=='text'&&stale(r)){ delete m[pid]; drop++; try{ const dm=JSON.parse(localStorage.getItem('ladder:edit-drafts')||'{}'); delete dm[pid]; localStorage.setItem('ladder:edit-drafts',JSON.stringify(dm)); }catch(_){} } } if(drop) localStorage.setItem('ladder:pending-edits',JSON.stringify(m)); }catch(_){}
  edSync(); /* the outbox goes out in the background; the badge says what still waits */
  try{ const m=JSON.parse(localStorage.getItem('ladder:edit-drafts')||'{}'); let n=0;
    for(const pid in m){ const d=m[pid]; if(d.page!==ED.page) continue; if(FOLD[pid]&&Number(new Date(FOLD[pid]))>=Number(d.at||0)) continue; const p=document.querySelector('p[data-pid="'+pid+'"],li[data-pid="'+pid+'"]'); if(!p||!editable(p)) continue;
      startEdit(p); p.innerHTML=d.html; n++; }
    if(n) toast('your unsaved edit'+(n>1?'s are':' is')+' back, still open: press save when ready'); }catch(_){}
}
const edOn=()=>ED.owner||!!window.LADDER_DESK; /* outbox 2026-11-09: on the desk editing is always on; the database is reached in the background */
function startEdit(p){ if(!edOn()||!editable(p)||p.isContentEditable) return;
  const b=p.querySelector('button.pa'); if(b) b.remove(); const before=p.innerHTML;
  p.querySelectorAll('[data-tex-inline]').forEach(el=>el.contentEditable='false');
  p.contentEditable='true'; p.classList.add('pediting'); p.focus();
  const bar=document.createElement('div'); bar.className='pebar';
  bar.innerHTML='<button type="button" data-e="save">save</button><button type="button" data-e="cancel">cancel</button><span class="pehint">prose only · bold with '+(/Mac|iPhone|iPad/.test(navigator.platform||navigator.userAgent)?'⌘B':'Ctrl+B')+'</span>';
  p.after(bar);
  const DK='ladder:edit-drafts', dset=v=>{ try{ const m=JSON.parse(localStorage.getItem(DK)||'{}'); if(v==null) delete m[p.dataset.pid]; else m[p.dataset.pid]={page:ED.page,html:v,at:Date.now()}; localStorage.setItem(DK,JSON.stringify(m)); }catch(_){} };
  let dt=0; p.addEventListener('input',()=>{ clearTimeout(dt); dt=setTimeout(()=>dset(p.innerHTML),400); });
  const done0=()=>{ p.querySelectorAll('[data-tex-inline]').forEach(el=>el.removeAttribute('contenteditable')); p.contentEditable='false'; p.classList.remove('pediting'); bar.remove(); if(b){ p.appendChild(document.createTextNode(' ')); p.appendChild(b); } };
  const done=()=>{ clearTimeout(dt); dset(null); done0(); };
  bar.addEventListener('click',async e=>{ const k=e.target.dataset.e; if(!k) return;
    if(k==='cancel'){ p.innerHTML=before; done(); return; }
    const html=edClean(p); const rec={pid:p.dataset.pid,page:ED.page,html,at:new Date().toISOString()};
    p.innerHTML=html; edTex(p); p.classList.add('pedited'); done(); edOutPut(rec); toast('saved · it counts on the badge until the next sweep'); edSync(); });
}
/* 0.3.10 final pass (Andrew 23:57): a paragraph he has re-edited down to plain, concise sentences, the promise that "the ladder
   trusts your English completely" kept, reads in a slightly different ink. Every paragraph he saves through the editor is final
   pass; one already right can be marked as it stands. The mark is an edit of the paragraph's own words, so it rides the edit
   pipeline: shown live as .pedited, and the fold writes class="fp" into the page. */
async function markFinal(p){ if(!edOn()||!editable(p)) return;
  const rec={pid:p.dataset.pid,page:ED.page,html:edClean(p),at:new Date().toISOString(),final:true};
  p.classList.add('pedited'); edOutPut(rec); toast('marked final pass · sending to the database'); edSync(); }
/* 0.3.15 the desk's text editor (Andrew 21:57, 02:40 "i need the desk immediately"): on the desk the owner can edit the words of any
   title or paragraph without typeset maths, graphs or slides, anywhere they show: page and index titles, footing names, step blurbs,
   and the words that come from the data files (seeds, links, answers, questions, crosswalk cards). "✎ edit text" turns it on; a tap
   opens the words in place. A save goes to edits/tx-<id> {kind:'text', page, old/new text and html}; the desk shows it at once,
   and the next publish folds it into whichever source file holds those words (work/foldtext.py). Nothing is ever deleted here. */
const TX={on:false,list:[],busy:null};
const txNorm=s=>String(s||'').replace(/\s+/g,' ').trim();
const TX_TAGS='a,button,summary,h1,h2,h3,h4,h5,h6,p,li,dd,dt,td,th,figcaption,blockquote,label';
const TX_NO='.katex,[data-tex],[data-tex-inline],svg,canvas,img,code,pre,input,textarea,select,video,iframe';
const TX_OFF='.txbar,.pebar,.pamenu,.qmenu,#txbtn,#patoast,.slide,.slides,.deck,figure,.graph,.gt,.grapher,#splash,.agree,.modal';
const TX_BLOCK='p,li,ol,ul,div,section,table,details,h1,h2,h3,h4,h5,h6,blockquote,dl,figure,form';
function txOwnText(e){ for(const n of e.childNodes) if(n.nodeType===3&&n.textContent.trim()) return true; return false; }
function txOk(e){ if(!e||e.closest(TX_OFF)) return false; if(e.querySelector(TX_NO)||e.closest('svg')) return false;
  if(e.matches('a,button,summary')) return !!txNorm(e.textContent);
  if(e.querySelector(TX_BLOCK)) return false; return !!txNorm(e.textContent); }
function txCand(t){ for(let e=t&&t.nodeType===1?t:t&&t.parentElement; e&&e!==document.body; e=e.parentElement){
    if(e.closest(TX_OFF)) return null;
    /* 0.3.52: a paragraph or list item with an address and inline maths opens in the paragraph editor */
    if(e.matches('p[data-pid],li[data-pid]')&&!e.closest('.ladder')&&editable(e)) return e;
    if(e.matches(TX_TAGS)||(txOwnText(e)&&getComputedStyle(e).display!=='inline')) return txOk(e)?e:null; }
  return null; }
function txKind(e){ return e.matches('h1,h2,h3,h4')||!!e.closest('.ladder .t, .stidx, .pn, nav, header.top h1, .fvhead')?'title':'text'; }
function txId(s){ let h=2166136261; for(let i=0;i<s.length;i++){ h^=s.charCodeAt(i); h=Math.imul(h,16777619); } return (h>>>0).toString(36); }
/* map normalized text positions to (text node, offset), so an edit lands inside the element without flattening its markup */
function txMap(el){ const map=[]; let out='', sp=true; const w=document.createTreeWalker(el,NodeFilter.SHOW_TEXT);
  for(let n=w.nextNode(); n; n=w.nextNode()){ if(n.parentElement&&n.parentElement.closest('button.pa,.txbar,.here,.stno,.fn,.h1tag')) continue; const t=n.textContent;
    for(let i=0;i<t.length;i++){ const ws=/\s/.test(t[i]); if(ws){ if(sp) continue; out+=' '; sp=true; } else { out+=t[i]; sp=false; } map.push([n,i]); } }
  while(out.endsWith(' ')){ out=out.slice(0,-1); map.pop(); } return {text:out,map}; }
function txDiff(a,b){ let p=0; while(p<a.length&&p<b.length&&a[p]===b[p]) p++; let s=0; while(s<a.length-p&&s<b.length-p&&a[a.length-1-s]===b[b.length-1-s]) s++;
  return {p, oldMid:a.slice(p,a.length-s), newMid:b.slice(p,b.length-s)}; }
function txApplyTo(el,r){ const done=(el.dataset.txdone||'').split(' '); if(done.includes(r.id)) return false; const {text,map}=txMap(el); let off=0;
  if(text!==r.old_text){ if(r.role!=='title') return false; off=text.indexOf(r.old_text); if(off<0||text.length-r.old_text.length>24) return false;
    const post=text[off+r.old_text.length]; if(post&&/\w/.test(post)&&/\w/.test(r.old_text.slice(-1))) return false; }
  const d=txDiff(r.old_text,r.new_text); d.p+=off;
  try{ const rg=document.createRange(); const a=map[d.p], z=map[d.p+d.oldMid.length-1];
    if(a) rg.setStart(a[0],a[1]); else { const l=map[map.length-1]; rg.setStart(l[0],l[1]+1); }
    if(z) rg.setEnd(z[0],z[1]+1); else rg.collapse(true);
    rg.deleteContents(); if(d.newMid) rg.insertNode(document.createTextNode(d.newMid)); el.normalize(); el.classList.add('txedited'); el.dataset.txdone=(el.dataset.txdone?el.dataset.txdone+' ':'')+r.id; return true; }catch(e){ return false; } }
function txOverlay(){ if(!TX.list.length) return; const pend=TX.list.filter(r=>!r.folded);
  for(const r of pend){ const key=r.old_text.slice(0,24);
    let els=[...document.querySelectorAll(r.role==='title'?TX_TAGS:(r.tag||TX_TAGS))].filter(el=>!el.isContentEditable&&txNorm(el.textContent).indexOf(key)>=0&&txOk(el));
    els=els.filter(e=>!els.some(o=>o!==e&&e.contains(o))); /* the innermost holder of the words, not its row too */
    els.forEach(el=>txApplyTo(el,r)); } }
function txPend(rec,keep){ try{ const k='ladder:pending-edits', m=JSON.parse(localStorage.getItem(k)||'{}'); if(keep) m[rec.id]=rec; else delete m[rec.id]; localStorage.setItem(k,JSON.stringify(m)); }catch(_){} }
async function txSave(rec){ txPend(rec,true); if(!ED.db) return {code:'no database'}; let err=null; try{ err=await edPut('edits/'+rec.id,rec); }catch(e){ err={code:'refused'}; } return err; } /* 2026-11-10: the record stays in the outbox for the sweep */
/* 2026-11-10 (Andrew 15:29): the device's title and list edits are laid over the page at load, as paragraph edits are */
function txLocal(){ let n=0; try{ const m=JSON.parse(localStorage.getItem('ladder:pending-edits')||'{}'); for(const id in m){ const r=m[id]; if(!r||r.kind!=='text'||r.page!==ED.page||!r.old_text||!r.new_html) continue;
    const els=[...document.querySelectorAll(r.tag||TX_TAGS)].filter(e=>!e.closest(TX_OFF)); let el=els.find(e=>txMap(e).text===r.old_text); if(!el){ if(els.some(e=>txMap(e).text===r.new_text)) continue; el=null; } if(!el) continue;
    const tmp=document.createElement('div'); tmp.innerHTML=r.new_html; const keep=[...el.querySelectorAll('.stno,.fn,.qid,.ph,.here,.kind,.h1tag')]; /* the locked address or label stays as it was; edClean had kept only its words */
    keep.forEach(k=>{ const kt=(k.textContent||'').trim(); if(!kt) return; const w=document.createTreeWalker(tmp,NodeFilter.SHOW_TEXT); const tn=w.nextNode(); if(tn&&tn.textContent.trimStart().startsWith(kt)) tn.textContent=tn.textContent.trimStart().slice(kt.length); });
    el.innerHTML=''; keep.forEach(k=>el.appendChild(k)); el.append(...tmp.childNodes); el.classList.add('txedited'); el.dataset.txdone=id; n++; } }catch(_){} return n; }
function txStart(el){ if(TX.busy) return; const pa=el.matches('p[data-pid],li[data-pid]')&&!el.closest('.ladder');
  if(pa&&editable(el)){ startEdit(el); return; }
  const before=txMap(el).text, beforeHtml=el.innerHTML, tag=el.tagName.toLowerCase(); TX.busy=el;
  const href=el.getAttribute('href'); if(href!=null){ el.dataset.txhref=href; el.removeAttribute('href'); }
  /* 0.3.49: a title's address (0a1, 2b3) and a question's labels stay locked, and are left out of the saved words */
  el.querySelectorAll('.stno,.fn,.qid,.ph,.here,.kind,.h1tag').forEach(x=>x.contentEditable='false');
  el.contentEditable='true'; el.classList.add('txediting'); el.tabIndex=-1; el.focus(); try{ const sel=getSelection(), rg=document.createRange(); rg.selectNodeContents(el); rg.collapse(false); sel.removeAllRanges(); sel.addRange(rg); }catch(_){}
  const bar=document.createElement('div'); bar.className='txbar';
  bar.innerHTML='<button type="button" data-e="save">save</button><button type="button" data-e="cancel">cancel</button><span class="pehint">words only · '+(txKind(el)==='title'?'a title: the next publish changes it everywhere it shows':'the next publish puts it into its source')+'</span>';
  (el.matches('a,button,summary,li,td,th,dt,dd')?document.body:el.parentNode).appendChild(bar);
  if(bar.parentNode===document.body){ const r=el.getBoundingClientRect(); bar.style.cssText='position:absolute;z-index:9999;left:'+Math.max(8,r.left+window.scrollX)+'px;top:'+(r.bottom+window.scrollY+6)+'px'; }
  else el.after(bar);
  const done=()=>{ el.removeAttribute('tabindex'); el.removeAttribute('contenteditable'); el.classList.remove('txediting'); bar.remove(); if(el.dataset.txhref!=null){ el.setAttribute('href',el.dataset.txhref); delete el.dataset.txhref; } TX.busy=null; };
  const key=e=>{ if(e.key==='Escape'){ e.preventDefault(); bar.querySelector('[data-e=cancel]').click(); } if(e.key==='Enter'&&(tag!=='p'||e.metaKey||e.ctrlKey)){ e.preventDefault(); bar.querySelector('[data-e=save]').click(); } };
  el.addEventListener('keydown',key);
  bar.addEventListener('click',async e=>{ const k=e.target.dataset&&e.target.dataset.e; if(!k) return; e.preventDefault(); e.stopPropagation();
    if(k==='cancel'){ el.innerHTML=beforeHtml; el.removeEventListener('keydown',key); done(); return; }
    const after=txMap(el).text; el.removeEventListener('keydown',key);
    if(after===before){ done(); return; } if(!after){ toast('a title or paragraph cannot be left empty; cancel instead'); return; }
    const tmpA=document.createElement('div'); tmpA.innerHTML=beforeHtml;
    const rec={kind:'text',id:'tx-'+txId(ED.page+'|'+before),page:ED.page,tag,role:txKind(el),old_text:before,new_text:after,old_html:edClean(tmpA),new_html:edClean(el),at:new Date().toISOString()};
    const prev=TX.list.find(r=>r.new_text===before&&!r.folded); if(prev){ rec.id=prev.id; rec.old_text=prev.old_text; rec.old_html=prev.old_html; rec.page=prev.page; }
    /* 2026-11-10 (Andrew 15:29): the outbox is the record; the editor never waits on the database */
    txPend(rec,true); TX.list=TX.list.filter(r=>r.id!==rec.id).concat([rec]); el.classList.add('txedited'); el.dataset.txdone=(el.dataset.txdone?el.dataset.txdone+' ':'')+rec.id; done();
    try{ edBadge(); }catch(_){} toast('kept for the sweep · it goes into its page at the next release'); try{ if(ED.db) txSave(rec).catch(()=>{}); }catch(_){} });
}
/* 0.3.48 (Andrew 2026-11-06 11:44 "give my desk a way to edit questions"): a question's menu on the desk has "edit"; it opens
   the question's words in place, with its address and kind label locked, and saves through the text editor (edits/tx-<id>). */
function txStartQ(li){ if(!li||TX.busy) return; li.querySelectorAll(':scope>span,:scope>.here').forEach(x=>{ if(x.matches('.qid,.ph,.here,.chid,.tagq,[class^="tag"]')) x.contentEditable='false'; });
  txStart(li); }
function txToggle(v){ TX.on=v; document.body.classList.toggle('tx-on',v); const b=document.getElementById('txbtn'); if(b){ b.textContent=v?'✓ Done Editing':'✎ Edit Text'; b.setAttribute('aria-pressed',v); }
  try{ sessionStorage.setItem('tx:on',v?'1':''); }catch(_){} }
async function txInit(){ if(!window.LADDER_DESK) return;
  ED.owner=true; document.body.classList.add('ed-owner'); /* 2026-11-10 (Andrew 12:08): the sweep goes by paste; no database needed */
  /* 2026-11-10 (Andrew 14:53): the button first; the database check may never answer on his device */
  { const b=document.createElement('button'); b.type='button'; b.id='txbtn'; b.className='txbtn'; b.style.cssText='position:fixed;left:10px;bottom:calc(var(--lbh,48px) + 98px);z-index:9600'; document.body.appendChild(b); /* 2026-11-10 15:01: above the badge, over every bar */
    b.addEventListener('click',e=>{ e.stopPropagation(); if(TX.busy) return; txToggle(!TX.on); });
    let st=''; try{ st=sessionStorage.getItem('tx:on')||''; }catch(_){} txToggle(!!st); }
  try{ txLocal(); }catch(_){}
  try{ await Promise.race([edRecheck(),new Promise(r=>setTimeout(r,12000))]); }catch(_){}
  const FOLD=(ED.db&&await edFolded())||{};
  try{ if(!ED.db) throw 0; const s=await ED.db.collection('edits').where('kind','==','text').get(); TX.list=s.docs.map(d=>d.data()||{}).filter(r=>r.old_text&&r.new_text).map(r=>Object.assign(r,{folded:!!FOLD[r.id]&&String(FOLD[r.id])>=String(r.at||'')})); }catch(e){}
  try{ const m=JSON.parse(localStorage.getItem('ladder:pending-edits')||'{}'); for(const id in m){ const r=m[id]; if(!r||r.kind!=='text') continue; TX.list=TX.list.filter(x=>x.id!==id).concat([r]); } }catch(_){} /* 2026-11-10: listed, not re-sent; the sweep takes them */
  try{ const m=JSON.parse(localStorage.getItem('ladder:pending-edits')||'{}'); for(const id in m){ const r=m[id]; if(r&&r.kind==='text'&&!TX.list.some(x=>x.id===id)) TX.list.push(r); } }catch(_){}
  window.addEventListener('click',e=>{ if(!TX.on||TX.busy&&TX.busy.contains(e.target)) return; if(e.target.closest&&e.target.closest('#txbtn,.txbar,.pebar,#desk,.dtop,.lnav,#ladderbtn')) return;
    const el=txCand(e.target); e.preventDefault(); e.stopPropagation(); e.stopImmediatePropagation(); if(TX.busy) return; if(el) txStart(el); else toast('that one has maths, a graph or a slide in it, so it stays as it is'); },true);
  document.addEventListener('mouseover',e=>{ if(!TX.on||TX.busy) return; document.querySelectorAll('.txcand').forEach(x=>x.classList.remove('txcand')); const el=txCand(e.target); if(el) el.classList.add('txcand'); });
  txOverlay(); let t=0; new MutationObserver(()=>{ if(TX.busy) return; clearTimeout(t); t=setTimeout(txOverlay,250); }).observe(document.body,{childList:true,subtree:true});
}
window.LadderText={on:()=>txToggle(true),off:()=>txToggle(false),list:()=>TX.list};
/* 2026-11-12 (Andrew 20:57Z): 'prompt from' shows only when the learner has said an AI assistant is connected (Record page) */
function aiOn(){ try{ return localStorage.getItem('ladder:assistant')==='1'; }catch(_){ return false; } }
function openMenu(p,b){ cur=p; const r=b.getBoundingClientRect(); const pb=menu.querySelector('[data-a=prompt]'); if(pb) pb.hidden=!aiOn(); const fb=menu.querySelector('[data-a=final]'); if(fb){ const done=p.classList.contains('fp')||p.classList.contains('pedited'); fb.hidden=!(edOn()&&editable(p)&&!done); } const fo=menu.querySelector('[data-a=fold]'); if(fo){ fo.hidden=!edOn(); fo.textContent=p.hasAttribute('data-collapsed')?'uncollapse':'collapse'; } const eb=menu.querySelector('[data-a=edit]'); if(eb){ eb.hidden=!(edOn()&&editable(p)); if(!edOn()&&editable(p)) edRecheck().then(ok=>{ if(ok&&cur===p) eb.hidden=false; edWhyShow(menu); }); else edWhyShow(menu); } menu.hidden=false;
  const w=menu.offsetWidth||220; menu.style.left=Math.max(8,Math.min(window.innerWidth-w-8,r.left+r.width/2-w/2))+'px';
  menu.style.top=(r.bottom+window.scrollY+6)+'px'; }
/* the non-skid key: the annex tags show or hide their annexes; the geometry-transform mark waits for the geometry floor */
const ANNEX=['stat','phys','chem','bio','comp','econ','logi','eng','crypt','nav','now'];
function nonskid(){
  const key=document.querySelector('.ladderkey'), rungs=document.querySelector('.rungs'); if(!key||!rungs) return;
  /* by default every annex but statistics is hidden: the learner finds the rest by being curious (Andrew, 2026-10-31) */
  let hide=ANNEX.filter(k=>k!=='stat'); try{ const v=LS.getItem('ladder:hide'); if(v) hide=JSON.parse(v); }catch(e){} if(window.LADDER_DESK) hide=[];
  const apply=()=>{ ANNEX.concat(['gt']).forEach(k=>rungs.classList.toggle('hide-'+k,hide.includes(k)));
    key.querySelectorAll('[data-k]').forEach(b=>{ const off=hide.includes(b.dataset.k); b.classList.toggle('off',off); b.setAttribute('aria-pressed',String(!off)); });
    try{ LS.setItem('ladder:hide',JSON.stringify(hide)); }catch(e){} };
  key.querySelectorAll('.legend .tag').forEach(t=>{ const k=ANNEX.find(a=>t.classList.contains(a)); if(!k) return;
    const b=document.createElement('button'); b.type='button'; b.className=t.className+' tagbtn'; b.dataset.k=k; b.textContent=t.textContent; b.title='show or hide these annexes';
    b.onclick=()=>{ hide=hide.includes(k)?hide.filter(x=>x!==k):hide.concat([k]); apply(); }; t.replaceWith(b); });
  const gt=key.querySelector('.gtkey');
  if(gt){ let far=-1; try{ far=(JSON.parse(LS.getItem('ladder:stats')||'{}').far); }catch(e){}
    if(!(far>=16)) gt.hidden=true;
    else { const b=gt.querySelector('button'); if(b){ b.dataset.k='gt'; b.onclick=()=>{ hide=hide.includes('gt')?hide.filter(x=>x!=='gt'):hide.concat(['gt']); apply(); }; } } }
  apply();
}
/* names (Andrew 2026-11-20 06:44Z): each Greek or curly letter is named where it first appears on the page, never in a bundle line under the title.
   In prose the name follows the letter: "φ (small phi)". In a TeX box, picture or table, one line right under that box names the letters it brings in.
   A letter whose name the same paragraph already says is left alone.
   Rolled decks and worked lines draw one item at a time, so the roll hands us its items before it draws (LadderNameItems, called first in mount). */
const NL=(()=>{
  const N={α:'alpha',β:'beta',γ:'gamma',δ:'delta',ε:'epsilon',ζ:'zeta',η:'eta',θ:'theta',ι:'iota',κ:'kappa',λ:'lambda',μ:'mu',ν:'nu',ξ:'xi',π:'pi',ρ:'rho',σ:'sigma',ς:'sigma',τ:'tau',υ:'upsilon',φ:'phi',χ:'chi',ψ:'psi',ω:'omega'};
  const T={alpha:'α',beta:'β',gamma:'γ',delta:'δ',epsilon:'ε',varepsilon:'ε',zeta:'ζ',eta:'η',theta:'θ',vartheta:'θ',iota:'ι',kappa:'κ',lambda:'λ',mu:'μ',nu:'ν',xi:'ξ',pi:'π',rho:'ρ',varrho:'ρ',sigma:'σ',varsigma:'ς',tau:'τ',upsilon:'υ',phi:'φ',varphi:'φ',chi:'χ',psi:'ψ',omega:'ω',Gamma:'Γ',Delta:'Δ',Theta:'Θ',Lambda:'Λ',Xi:'Ξ',Pi:'Π',Sigma:'Σ',Upsilon:'Υ',Phi:'Φ',Psi:'Ψ',Omega:'Ω'};
  const C=[...'𝒜ℬ𝒞𝒟ℰℱ𝒢ℋℐ𝒥𝒦ℒℳ𝒩𝒪𝒫𝒬ℛ𝒮𝒯𝒰𝒱𝒲𝒳𝒴𝒵'];
  const norm=ch=>ch==='ϕ'?'φ':ch==='ϵ'?'ε':ch==='ϑ'?'θ':ch;
  const isG=ch=>!!N[ch.toLowerCase()], isC=ch=>C.includes(ch);
  const nameOf=ch=>isC(ch)?'curly '+String.fromCharCode(65+C.indexOf(ch)):(ch===ch.toLowerCase()?'small ':'capital ')+N[ch.toLowerCase()];
  /* the letters a run of text shows, with where each ends; the mark after ∞ is a step's label, not a letter; in an html string, tags and entities are skipped */
  const scan=(str,html)=>{ const out=[]; let i=0, prev='', tag=false, ent=false; for(const ch0 of str){ if(html){ if(ch0==='<') tag=true; else if(ch0==='&') ent=true; }
      if(!tag&&!ent){ const ch=norm(ch0); if(prev!=='∞'&&(isG(ch)||isC(ch))) out.push({ch,i:i+ch0.length}); }
      if(html){ if(ch0==='>') tag=false; else if(ch0===';'||ch0===' ') ent=false; } prev=ch0; i+=ch0.length; } return out; };
  const texLetters=src=>{ const out=[]; String(src||'').replace(/\\mathcal\s*\{?\s*([A-Z])|\\([A-Za-z]+)|([^\\])/g,(m,c,w,x)=>{ let ch=c?C[c.charCodeAt(0)-65]:w?T[w]:x?norm(x):''; if(ch&&(isG(ch)||isC(ch))&&!out.includes(ch)) out.push(ch); return m; }); return out; };
  const saysName=(s,ch)=>{ const w=N[ch.toLowerCase()]; return w?new RegExp('\\b'+w+'\\b','i').test(s):new RegExp('\\bcurly '+String.fromCharCode(65+C.indexOf(ch))+'\\b').test(s); };
  /* where each name goes in a run of text: a letter standing as a word gets its name right after it, "δ (small delta)";
     a letter written onto its brackets keeps them, "φ(x) (φ is small phi)"; a letter inside a formula gets it where the clause ends, so the formula stays whole */
  const plan=(str,hits,glued)=>{ const ins=[], group=new Map(), tails=new Set();
    const end=i=>{ let j=i; while(j<str.length&&/[₀-₉ᵢⱼₖₙ′″'*]/.test(str[j])) j++; if(str[j]!=='(') return [j,false]; let d=0; for(let q=j;q<str.length;q++){ if(str[q]==='(') d++; else if(str[q]===')'&&!--d) return [q+1,true]; } return [i,false]; };
    hits.forEach(h=>{ const st=h.i-h.ch.length, pv=st>0?str[st-1]:' ', nx=h.i<str.length?str[h.i]:glued?'x':' ';
      const [at,app]=/[\s“‘>]/.test(pv)?end(h.i):[h.i,false]; if(app){ ins.push({at,txt:' ('+h.ch+' is '+nameOf(h.ch)+')'}); return; }
      if(/[\s“‘>]/.test(pv)&&/[\s,.;:?!”’<]/.test(nx)){ ins.push({at:h.i,txt:' ('+nameOf(h.ch)+')'}); return; }
      const m=/[.;:?!](\s|$|<)/.exec(str.slice(h.i)), at2=m?h.i+m.index:str.replace(/\s+$/,'').length; if(!m) tails.add(at2); (group.get(at2)||group.set(at2,[]).get(at2)).push(h.ch); });
    group.forEach((chs,at)=>ins.push({at,txt:' ('+chs.map(ch=>ch+' is '+nameOf(ch)).join(', ')+')',tail:tails.has(at)}));
    return ins.sort((a,b)=>b.at-a.at); };
  const SKIP='script,style,template,h1,h2,h3,h4,.tags,.pn,nav,.eyebrow,.sthead,.stnext,.qid,button,.lbar,#lbar,.fvhead,.home,.gname,.brkkey,.phkey,.lockhint';
  const R='header.top,section.class,section.pic,section.slides,section.sayback,section.qs,section.questions,section.star';
  const roots=()=>document.querySelector('.wrap')?[...document.querySelectorAll('.wrap > header.top, .wrap > section, .wrap > div')]:[...document.querySelectorAll(R)].filter(r=>!r.parentElement||!r.parentElement.closest(R));
  const rolls=[]; let ran=false; const seen=new Set();
  const rollLetters=roll=>{ const out=[]; (roll.items||[]).forEach(it=>{ texLetters((it.rows||[]).join(' ')).concat(scan(it.text||'',true).map(h=>h.ch)).forEach(ch=>{ if(!out.includes(ch)) out.push(ch); }); }); return out; };
  /* the letters the page shows before a point, without changing anything: text, TeX, and the rolls that stand earlier */
  const before=stop=>{ const got=new Set(); let done=false;
    const w=n=>{ if(done) return; if(n===stop){ done=true; return; } if(n.nodeType===3){ scan(n.data).forEach(h=>got.add(h.ch)); return; } if(n.nodeType!==1||n.matches(SKIP)) return;
      if(n.__nlRoll){ rollLetters(n.__nlRoll).forEach(ch=>got.add(ch)); return; }
      if(n.hasAttribute('data-tex')||n.hasAttribute('data-tex-inline')){ texLetters((n.getAttribute('data-tex')||'')+' '+(n.getAttribute('data-tex-inline')||'')).forEach(ch=>got.add(ch)); return; }
      [...n.childNodes].forEach(w); };
    roots().forEach(w); return got; };
  /* a roll's own items, named in place before it draws; a later piece of the same slide repeats the earlier pieces in its prior, so that is patched too */
  const nameRoll=(roll,had)=>{ const items=roll.items||[];
    items.forEach((it,j)=>{ const fromRows=texLetters((it.rows||[]).join(' ')).filter(ch=>!had.has(ch)); fromRows.forEach(ch=>had.add(ch));
      const old=it.text||'', plain=old.replace(/<[^>]*>/g,' ');
      const hits=scan(old,true).filter(h=>{ if(had.has(h.ch)) return false; had.add(h.ch); return !saysName(plain,h.ch); });
      let s=old; plan(s,hits).forEach(x=>{ s=s.slice(0,x.at)+x.txt+s.slice(x.at); });
      const rowNames=fromRows.filter(ch=>!saysName(plain,ch)); if(rowNames.length) s=(s?s.replace(/\s+$/,'').replace(/([^.!?:;])$/,'$1.')+' ':'')+rowNames.map(ch=>ch+' is '+nameOf(ch)).join('; ')+'.';
      if(s!==old){ it.text=s; for(let q=j+1;q<items.length;q++){ const o=items[q]; if(o.si===it.si&&o.prior&&o.prior.includes(old)) o.prior=o.prior.replace(old,s); } } }); };
  const items=(roll,host)=>{ if(!roll||!host||host.__nlRoll) return; host.__nlRoll=roll; rolls.push(host);
    const had=before(host);
    nameRoll(roll,had); if(ran) rollLetters(roll).forEach(ch=>seen.add(ch)); };
  const run=()=>{ if(ran||document.querySelector('.gname')) return; ran=true;
    const notes=new Map();
    const words=box=>{ let s=''; const w=n=>{ if(n.nodeType===3){ s+=n.data; return; } if(n.nodeType!==1||n.matches('.katex,[data-tex],[data-tex-inline],.gname,annotation,script,style')) return; n.childNodes.forEach(w); }; w(box); return s; };
    const said=(el,ch)=>{ const box=el&&el.closest&&el.closest('p,li,td,th,dd,dt,figcaption,.cap,.row'); return !!box&&saysName(words(box),ch); };
    const note=(anchor,chs)=>{ if(!chs.length) return; let n=notes.get(anchor); if(!n){ n=document.createElement(anchor.matches('li')?'span':'p'); n.className='gname'; n.dataset.letters=''; anchor.after(n); notes.set(anchor,n); }
      n.dataset.letters+=chs.join(''); n.textContent=[...n.dataset.letters].map(ch=>ch+' is '+nameOf(ch)).join('; ')+'.'; };
    const blockOf=el=>{ let a=el.closest('pre,table,figure,svg,.pic,.eqline,.eqline-words,.lines,.texline,.katex-display')||el; if(a.matches('svg')&&a.closest('figure,.pic')) a=a.closest('figure,.pic'); return a; };
    const tex=el=>{ const fresh=texLetters((el.getAttribute('data-tex')||'')+' '+(el.getAttribute('data-tex-inline')||'')).filter(ch=>!seen.has(ch)); fresh.forEach(ch=>seen.add(ch)); const want=fresh.filter(ch=>!said(el,ch)); if(!want.length) return;
      const inline=el.hasAttribute('data-tex-inline')&&!el.closest('pre,table,figure,svg,.pic,.eqline,.eqline-words,.lines,.texline');
      if(inline){ const sp=document.createElement('span'); sp.className='gname gname-in'; sp.textContent=' ('+want.map(ch=>ch+' is '+nameOf(ch)).join(', ')+')'; el.after(sp); }
      else note(blockOf(el),want); };
    const text=t=>{ const hits=scan(t.data).filter(h=>{ if(seen.has(h.ch)) return false; seen.add(h.ch); return !said(t.parentElement,h.ch); }); if(!hits.length) return;
      if(t.parentElement.closest('svg,pre,.eqline,.eqline-words,.lines,.texline,table')){ note(blockOf(t.parentElement),hits.map(h=>h.ch)); return; }
      plan(t.data,hits,gluedAfter(t)).forEach(x=>{ const rest=t.splitText(x.at);
        /* the clause runs on past this run of text (into a sub, a sup or a tag): the name waits for the clause's end, so the formula stays whole */
        if(x.tail&&runsOn(rest)){ const mk=document.createComment('nl'); mk.__nlTxt=x.txt; rest.before(mk); tailMarks.push(mk); return; }
        const sp=document.createElement('span'); sp.className='gname gname-in'; sp.textContent=x.txt; rest.before(sp); }); };
    const tailMarks=[];
    /* does the formula carry on straight past this point, with no space, into the next tag (e then its sub n)? */
    const runsOn=rest=>!rest.data.length&&gluedAfter(rest);
    const gluedAfter=node=>{ let n=node; while(n&&!n.nextSibling){ n=n.parentNode; if(!n||n.nodeType!==1||n.matches('p,li,td,th,dd,dt,figcaption,div,section,.cap,.row')) return false; }
      const nx=n.nextSibling; if(!nx) return false; if(nx.nodeType===3) return !!nx.data&&!/^[\s,.;:?!)”’]/.test(nx.data); return nx.nodeType===1&&!nx.matches('br,.gname'); };
    const placeTails=()=>tailMarks.forEach(mk=>{ const sp=document.createElement('span'); sp.className='gname gname-in'; sp.textContent=mk.__nlTxt;
      const box=mk.parentNode&&(mk.parentNode.closest?mk.parentNode:mk.parentNode.parentElement).closest('p,li,td,th,dd,dt,figcaption,.cap,.row,div,section')||mk.parentNode;
      const tw=document.createTreeWalker(box,NodeFilter.SHOW_TEXT); tw.currentNode=mk; let n, last=null;
      while((n=tw.nextNode())){ if(n.parentElement&&n.parentElement.closest('.gname,.katex,annotation,script,style')) continue; last=n;
        const m=/[.;:?!](\s|$)/.exec(n.data); if(m){ n.splitText(m.index).before(sp); mk.remove(); return; } }
      if(last&&last.data.trim()){ const k=last.data.replace(/\s+$/,'').length; (k<last.data.length?last.splitText(k):(last.after(document.createTextNode('')),last.nextSibling)).before(sp); }
      else mk.replaceWith(sp);
      mk.remove(); });
    const walk=node=>{ if(node.nodeType===3){ if(node.data.trim()) text(node); return; } if(node.nodeType!==1||node.matches(SKIP)) return;
      if(node.__nlRoll){ rollLetters(node.__nlRoll).forEach(ch=>seen.add(ch)); return; } /* named in its items already */
      if(node.hasAttribute('data-tex')||node.hasAttribute('data-tex-inline')){ tex(node); return; }
      if(node.matches('.katex')){ const an=node.querySelector('annotation'); if(an){ if(node.closest('.katex-display')) node.closest('.katex-display').setAttribute('data-tex',an.textContent); else node.setAttribute('data-tex-inline',an.textContent); tex(node.closest('.katex-display')||node); } return; }
      [...node.childNodes].forEach(walk); };
    roots().forEach(walk); placeTails(); };
  return {run,items};
})();
window.LadderNameItems=NL.items;
function nameLetters(){ NL.run(); }
/* a table too wide for the screen, other than a truth table, stacks: each row becomes a card, each cell under its column's name */
function stackTables(){
  document.querySelectorAll('table').forEach(t=>{
    if(t.classList.contains('stack')||t.closest('.pic,.slides,#lbar,.lbar')) return;
    const box=t.closest('.tablewrap')||t.parentElement; let wide;
    if(t.getClientRects().length) wide=t.scrollWidth>box.clientWidth+2;
    else { /* a table in a footing not showing yet: measured as a copy at the page's text width */
      const wr=document.querySelector('.wrap')||document.body, cs=getComputedStyle(wr), w=(wr.clientWidth||window.innerWidth)-parseFloat(cs.paddingLeft||0)-parseFloat(cs.paddingRight||0), probe=document.createElement('div');
      probe.style.cssText='position:absolute;left:-9999px;top:0;visibility:hidden;width:'+Math.max(200,w)+'px';
      const c=box.cloneNode(true); c.classList.remove('sw-split'); probe.appendChild(c); document.body.appendChild(probe);
      const ct=c.matches('table')?c:c.querySelector('table'); wide=!!ct&&ct.scrollWidth>c.clientWidth+2; probe.remove(); }
    if(!wide) return;
    const cells=[...t.querySelectorAll('td')].map(td=>td.textContent.trim());
    if(!cells.length||cells.filter(c=>/^(T|F|0|1|)$/.test(c)).length>cells.length/2) return;
    const hr=[...t.querySelectorAll('tr')].find(r=>r.querySelector('th')&&!r.querySelector('td')); if(!hr) return;
    const trs=[...t.querySelectorAll('tr')];
    /* a table of one to three rows across many columns turns on its side: each column becomes a row, so it can be cut across slides */
    if(trs.length<=4&&hr.children.length>=4&&!t.querySelector('[rowspan],[colspan]')){
      const grid=trs.map(r=>[...r.children]), n=Math.max(...grid.map(r=>r.length)), body=t.tBodies[0]||t;
      const rows=[]; for(let i=0;i<n;i++){ const r=document.createElement('tr'); grid.forEach(cs=>{ if(cs[i]) r.appendChild(cs[i]); }); rows.push(r); }
      if(t.tHead) t.tHead.remove(); [...t.tBodies].forEach(b=>{ if(b!==body) b.remove(); }); body.innerHTML=''; rows.forEach(r=>body.appendChild(r));
      t.classList.add('sideways'); return; }
    const heads=[...hr.children].map(th=>th.textContent.trim());
    t.querySelectorAll('tr').forEach(r=>{ if(r===hr) return; [...r.children].forEach((c,i)=>{ if(heads[i]) c.setAttribute('data-h',heads[i]); }); });
    hr.classList.add('stackhead'); t.classList.add('stack');
  });
}
/* an inline formula too long for its line gets a line of its own, instead of breaking mid-formula */
function liftLong(){
  document.querySelectorAll('.katex').forEach(k=>{
    if(k.closest('.katex-display,.rows,.texline,.katex .katex,#lbar,.lbar')) return;
    const host=k.closest('[data-tex-inline],.m,.mt,.bm')||k;
    const tops=new Set([...k.getClientRects()].filter(r=>r.width>0).map(r=>Math.round(r.top/6)));
    if(tops.size>1&&k.textContent.length>12) host.classList.add('texline');
  });
}
/* One gesture per footing (design committee, 2026-10-30; Andrew 2026-10-30: the page is the step, its sections are footings). A theme page (0a, 1c, ...) holds its steps in order as
   <section class="class step" data-step="0a4">. Each step hides the ones after it until its "next footing" button is
   pressed; the furthest step opened is kept in the record (steps:<page>). Anything marked .themeend (the challenges,
   the certification) waits for the last step. The header pill says how many steps the theme has. */
function steps(){
  const ss=[...document.querySelectorAll('section.step')]; if(!ss.length) return;
  const page=ladderPage(), K='steps:'+page;
  let open=1; try{ open=Math.max(1,parseInt(LS.getItem(K)||'1',10)||1); }catch(e){}
  const h=decodeURIComponent(location.hash.slice(1)); if(h){ const t=document.getElementById(h);
    const hi=ss.findIndex(s=>s.dataset.step===h||(t&&s.contains(t))); if(hi>=0) open=Math.max(open,hi+1); }
  if(window.LADDER_DESK) open=ss.length; /* 0.3.20: the desk shows every footing at once, no next-footing buttons */
  open=Math.min(open,ss.length);
  const ends=[...document.querySelectorAll('.themeend')], btns=[];
  ss.forEach((s,i)=>{ if(!s.id) s.id=s.dataset.step;
    if(i===ss.length-1||window.LADDER_DESK) return;
    const w=document.createElement('div'); w.className='stnext';
    w.innerHTML='<button type="button" class="stnextb"><span class="pk">next footing</span><span class="pl">'+ss[i+1].dataset.step+'</span></button>';
    w.querySelector('button').addEventListener('click',()=>{ set(i+2); setTimeout(()=>ss[i+1].scrollIntoView({behavior:'smooth',block:'start'}),30); });
    s.appendChild(w); btns.push(w); });
  let pill=null; const tags=document.querySelector('header.top .tags');
  if(tags){ pill=document.createElement('span'); pill.className='stpill'; tags.appendChild(pill); }
  function set(n){ if(n<=open) return; open=n; try{ LS.setItem(K,String(n)); }catch(e){} paint(); }
  function paint(){
    ss.forEach((s,i)=>{ s.hidden=i>=open; }); btns.forEach((b,i)=>{ b.hidden=i!==open-1; });
    ends.forEach(e=>{ e.hidden=open<ss.length; });
    if(pill) pill.textContent=ss.length+' footings'+(open<ss.length?' · '+open+' open':'');
    bleed(); if(window.__fit) setTimeout(window.__fit,60); }
  /* the next-footing rung spans the whole screen, whatever column the step sits in */
  function bleed(){ const W=document.documentElement.clientWidth;
    btns.forEach(b=>{ if(b.hidden) return; b.style.marginLeft='0px'; b.style.width=W+'px';
      b.style.marginLeft=(-b.getBoundingClientRect().left)+'px'; }); }
  addEventListener('resize',bleed);
  paint();
}
/* every paragraph with a pid is a link target (rNN.html#pid), so a cite-back can point at the paragraph that built a thing (0.1.18) */
function pids(){ document.querySelectorAll('[data-pid]').forEach(p=>{ const id=p.dataset.pid; if(id&&!p.id&&!document.getElementById(id)) p.id=id; });
  /* a link may also name the address the page shows (1b1.0.3): turn it into the paragraph's pid before the steps open */
  const h=decodeURIComponent(location.hash.slice(1)); if(!h||document.getElementById(h)) return; const info=tagInfo(); if(!info) return;
  const per={}; const ps=[...document.querySelectorAll('header.top > p[data-pid], section.class p[data-pid]')].filter(p=>!(p.hasAttribute('data-collapsed')||!p.textContent.replace(/\s+/g,'')));
  for(const p of ps){ const top=!!p.closest('header.top'), st=p.closest('section.step'), k=top?info.label+'.top':(st?st.dataset.step:info.label); per[k]=(per[k]||0)+1; const ad=top?k+'.'+per[k]:k+'.0.'+per[k]; if(ad===h){ history.replaceState(null,'','#'+p.dataset.pid); break; } } }
function toPid(){ const h=location.hash.slice(1); const t=h&&document.getElementById(h); if(t&&t.dataset&&t.dataset.pid) setTimeout(()=>t.scrollIntoView({block:'center'}),60); }
ready(()=>{ document.documentElement.classList.add(window.LADDER_DESK?'isdesk':'isapp'); if(window.LADDER_DESK) document.documentElement.classList.add('lk-paint'); /* 2026-11-10 (Andrew 15:10): in the app the page stays hidden until the footing view's first paint (footingView), so it never shows the whole step first */ pids(); steps(); const info=tagInfo(); if(info){ titles(info); addresses(info); edInit(); } txInit(); if(window.LADDER_DESK&&!foldPref()) setTimeout(()=>document.querySelectorAll('.rungs details.stidx').forEach(d=>d.open=true),0); setTimeout(foldAllButton,0); toPid(); reportQuestions(); pn(); nonskid(); nameLetters();
  const fit=()=>{ stackTables(); liftLong(); }; window.__fit=fit;
  setTimeout(fit,400); if(document.fonts&&document.fonts.ready) document.fonts.ready.then(()=>setTimeout(fit,100)); });
})();
/* the basement: it waits below the bottom buttons; push on past the foot of the page and the ladder turns over */
(function(){
'use strict';
const ready=f=>{ if(document.readyState==='loading') document.addEventListener('DOMContentLoaded',f); else f(); };
function basement(){
  const b=document.querySelector('section.basement'); if(!b) return;
  const t=document.querySelector('header.top .tags .tag'), txt=t?t.textContent.trim():'', i=txt.indexOf(' · ');
  let lab=(i<0?txt:txt.slice(0,i)).replace(/^Rung\s+/,'');
  if(!lab){ const pm=(window.ladderPage?ladderPage():'').match(/^(?:r(\d+)|floor(\d+))$/); if(pm) lab=pm[1]?String(+pm[1]):'F'+pm[2]; }
  const head=document.createElement('div'); head.className='bhead'; head.innerHTML='<span class="bn">−'+lab+'</span> cellar';
  const eb=b.querySelector('.eyebrow'); if(eb) eb.replaceWith(head); else b.prepend(head);
  b.id=b.id||'basement';
  if(!window.LADDER_DESK){ b.hidden=true; b.classList.add('shut'); return; } /* 2026-11-10 (Andrew 15:51): in the app the cellar is reached only through the toolbox; the pull past the foot fought the footing view */
  const lip=document.createElement('button'); lip.type='button'; lip.className='blip';
  lip.innerHTML='<span class="bar"></span><span class="bl">keep going down: the cellar</span>';
  b.before(lip);
  let pull=0, open=false; const NEED=160;
  const atFoot=()=>window.innerHeight+window.scrollY>=document.documentElement.scrollHeight-4;
  const setPull=v=>{ pull=Math.max(0,Math.min(NEED,v)); lip.style.setProperty('--pull',(pull/NEED).toFixed(3)); };
  const show=()=>{ open=true; b.classList.remove('shut'); lip.classList.add('gone'); setPull(0); };
  const openIt=()=>{ if(open) return; show();
    requestAnimationFrame(()=>head.scrollIntoView({behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth',block:'start'})); };
  const tgt=location.hash&&document.getElementById(location.hash.slice(1));
  if(tgt&&b.contains(tgt)) show(); else b.classList.add('shut');
  lip.onclick=openIt;
  addEventListener('wheel',e=>{ if(open) return; if(e.deltaY>0&&atFoot()){ setPull(pull+e.deltaY*0.5); if(pull>=NEED) openIt(); } else if(e.deltaY<0) setPull(0); },{passive:true});
  let ty=null;
  addEventListener('touchstart',e=>{ ty=(!open&&atFoot())?e.touches[0].clientY:null; },{passive:true});
  addEventListener('touchmove',e=>{ if(open||ty==null) return; setPull(ty-e.touches[0].clientY); if(pull>=NEED) openIt(); },{passive:true});
  addEventListener('touchend',()=>{ ty=null; if(!open) setPull(0); },{passive:true});
  const flip=()=>{ const inb=open&&b.getBoundingClientRect().top<innerHeight*0.45;
    if(document.body.classList.contains('inbase')===inb) return;
    document.body.classList.toggle('inbase',inb);
    const w=document.querySelector('#lbar .lb-ladder .lb-w'), L=document.querySelector('#lbar .lb-ladder .lb-L'); if(w) w.textContent=inb?'Cellar':'adder'; if(L) L.style.display=inb?'none':'';
    const l=document.querySelector('#lbar .lb-ladder .lb-l'); if(l) l.setAttribute('aria-label',inb?'Cellar':'Ladder'); };
  addEventListener('scroll',flip,{passive:true}); flip();
}
ready(()=>setTimeout(basement,0));
})();


/* ---- crosswalk cards: multiple choice, "know by sight". A rung's steps share one deck; a step's cards join it
   the first time the step is opened. Annexes share a deck by annex type (every chem page, every phys page...).
   Data: cards/rNN.js for a rung, cards/a-<type>.js for an annex type; each pushes into window.LADDER_CARDS[tag] = [
   {q:'prompt', a:'right answer', w:['tempting wrong', ...], why:'one line shown after'} ]. $...$ in any field is TeX. */
(function(){
'use strict';
const ANNEX=['bio','chem','comp','crypt','econ','eng','logi','nav','phys','stat','now'];
const CS='cards:seen', CR='cards:record';
const get=(k,d)=>{ try{ return JSON.parse(LS.getItem(k)||'')||d; }catch(e){ return d; } };
const put=(k,v)=>{ try{ LS.setItem(k,JSON.stringify(v)); }catch(e){} };
function info(){
  const t=document.querySelector('header.top .tags .tag'); if(!t||!document.querySelector('.qid')) return null;
  const txt=t.textContent.trim(), i=txt.indexOf(' · '); const tag=(i<0?txt:txt.slice(0,i)).trim();
  const cls=[...t.classList].find(c=>c!=='tag')||'';
  const rung=parseInt(tag,10); if(isNaN(rung)) return /^∞([^·.\s]\u200e?|·[a-z]+)$/.test(tag)?{tag,rung:null,annex:null,deck:'sky'}:null;
  const annex=ANNEX.includes(cls)?cls:null;
  return {tag,rung,annex,deck:annex?'a-'+annex:'r'+String(rung).padStart(2,'0')};
}
const me=info(); if(!me) return;
const seen=get(CS,{}); if(!seen[me.tag]||seen[me.tag].deck!==me.deck){ seen[me.tag]={deck:me.deck,t:Date.now()}; put(CS,seen); }
window.LADDER_CARDS=window.LADDER_CARDS||{};
let loaded=null;
function load(){ if(loaded) return loaded;
  loaded=new Promise(res=>{ const s=document.createElement('script'); s.src='cards/'+me.deck+'.js'; s.onload=()=>res(true); s.onerror=()=>res(false); document.head.appendChild(s); });
  return loaded; }
const esc=t=>String(t).replace(/&/g,'&amp;').replace(/</g,'&lt;');
function rich(el,t){ el.innerHTML=''; String(t).split(/(\$[^$]+\$)/).forEach(p=>{ if(/^\$[^$]+\$$/.test(p)){ const sp=document.createElement('span'); const x=p.slice(1,-1);
    if(window.katex){ try{ katex.render(x,sp,{throwOnError:false,strict:false}); }catch(e){ sp.textContent=x; } } else sp.textContent=x; el.appendChild(sp); }
  else el.appendChild(document.createTextNode(p)); }); }
function note(m){ let t=document.getElementById('patoast'); if(!t){ t=document.createElement('div'); t.id='patoast'; t.setAttribute('role','status'); document.body.appendChild(t); } t.textContent=m; t.classList.add('on'); clearTimeout(note.h); note.h=setTimeout(()=>t.classList.remove('on'),2200); }
const shuffle=a=>{ for(let i=a.length-1;i>0;i--){ const j=Math.floor(Math.random()*(i+1)); [a[i],a[j]]=[a[j],a[i]]; } return a; };
function deck(){ const s=get(CS,{}); const tags=Object.keys(s).filter(k=>s[k].deck===me.deck);
  const out=[]; tags.forEach(tg=>(window.LADDER_CARDS[tg]||[]).forEach((c,i)=>out.push(Object.assign({tag:tg,id:tg+'#'+i},c)))); return {tags,cards:out}; }
let box=null;
function close(){ if(box){ box.remove(); box=null; document.body.classList.remove('cardsopen'); } }
function open(host){ host=host&&host.nodeType===1?host:null; /* ansq */
  load().then(ok=>{
    const d=deck();
    if(!ok||!d.cards.length){ if(host) host.innerHTML='<p class="sk-n">This deck’s cards are still being made.</p>'; else note('this deck’s cards are still being made'); return; }
    close(); box=document.createElement('div'); box.id='cards'; box.setAttribute('role','dialog'); box.setAttribute('aria-label','crosswalk');
    if(host){ box.className='cd-in'; host.innerHTML=''; host.appendChild(box); } else { document.body.appendChild(box); document.body.classList.add('cardsopen'); }
    const rec=get(CR,{}); let queue=shuffle(d.cards.slice()), n=0, right=0;
    const label=me.annex?('every '+me.annex+' page you have opened'):me.rung==null?('the Endless floor, steps opened: '+d.tags.sort((x,y)=>x.slice(1)-y.slice(1)).join(', ')):('rung '+me.rung+', steps opened: '+d.tags.sort().join(', '));
    const show=()=>{
      if(!queue.length){ box.innerHTML='<div class="cd-card"><div class="cd-top"><span>crosswalk</span><button class="cd-x" aria-label="close">×</button></div><p class="cd-q">'+right+' of '+n+' at first sight. Every card missed came back until it was known.</p><div class="cd-foot"><button class="cd-next cd-again">shuffle again</button></div></div>';
        box.querySelector('.cd-x').onclick=close; box.querySelector('.cd-again').onclick=()=>{ close(); open(host); }; return; }
      const c=queue.shift(); const opts=shuffle([c.a].concat(shuffle((c.w||[]).slice()).slice(0,3)));
      box.innerHTML='<div class="cd-card"><div class="cd-top"><span>'+esc(c.tag)+' · '+esc(label)+'</span><button class="cd-x" aria-label="close">×</button></div><div class="cd-q"></div><div class="cd-opts"></div><div class="cd-why" hidden></div><div class="cd-foot"><span class="cd-n">'+queue.length+' left</span><button class="cd-next" hidden>next →</button></div></div>';
      box.querySelector('.cd-x').onclick=close; rich(box.querySelector('.cd-q'),c.q);
      const ob=box.querySelector('.cd-opts'); let done=false;
      opts.forEach(o=>{ const b=document.createElement('button'); b.className='cd-o'; rich(b,o); ob.appendChild(b);
        b.onclick=()=>{ if(done) return; done=true; const ok=o===c.a;
          ob.querySelectorAll('.cd-o').forEach((x,i)=>{ if(opts[i]===c.a) x.classList.add('right'); });
          if(!ok){ b.classList.add('wrong'); queue.splice(Math.min(queue.length,2+Math.floor(Math.random()*3)),0,c); }
          if(!c._seen){ n++; if(ok) right++; c._seen=true; }
          const r=rec[c.id]||{r:0,w:0}; ok?r.r++:r.w++; rec[c.id]=r; put(CR,rec);
          const w=box.querySelector('.cd-why'); if(c.why){ rich(w,c.why); w.hidden=false; }
          const nx=box.querySelector('.cd-next'); nx.hidden=false; nx.focus(); nx.onclick=show; }; });
    };
    show();
  });
}
document.addEventListener('keydown',e=>{ if(box&&e.key==='Escape') close(); });
window.LadderCards={open,close,info:me};
})();

/* ladder rows: the whole row opens its page; the footings toggle, buttons and links inside keep their own jobs (0.0.448) */
(function(){
  const rows=[...document.querySelectorAll('ol.ladder>li')].filter(li=>li.querySelector(':scope>.t>a[href]'));
  if(!rows.length) return;
  rows.forEach(li=>li.classList.add('rowlink'));
  document.addEventListener('click',e=>{
    const li=e.target.closest&&e.target.closest('ol.ladder>li.rowlink'); if(!li) return;
    if(e.target.closest('details.stidx,button,input,label,a,.crownarrow')) return;
    if(window.getSelection&&String(window.getSelection()).length) return;
    e.preventDefault(); e.stopPropagation();
    const a=li.querySelector(':scope>.t>a[href]');
    if(e.metaKey||e.ctrlKey) window.open(a.href,'_blank'); else location.href=a.href;
  },true);
})();

/* Tap to agree (Andrew, 2026-10-31): the first time the ladder opens on a device, the learner (or, under 18,
   a parent or guardian) agrees to the license and terms. The agreement is kept on this device with its date.
   The license, about and install pages stay open to read first; the author's desk never asks. */
(function(){
  const TERMS='2026-10-31';
  const pg=ladderPage();
  if(window.LADDER_PAGE||/^(license|about|install|404)$/.test(pg)) return;
  let ok=null; try{ ok=JSON.parse(LS.getItem('ladder:agreed')||'null'); }catch(e){}
  if(ok&&ok.terms===TERMS) return;
  const show=()=>{ if(document.getElementById('agreebox')) return;
    const box=document.createElement('div'); box.id='agreebox'; box.setAttribute('role','dialog'); box.setAttribute('aria-modal','true'); box.setAttribute('aria-label','license and terms');
    box.innerHTML='<div class="agcard"><h3>Before you climb</h3><p>The Ladder is free for learners, classrooms and homes, for non-commercial use. It makes no promise about any test or placement. Your progress stays on this device and is never sent anywhere.</p><p>Please read the <a href="license.html">license and terms</a>. If you are under 18, ask a parent or guardian to read them and agree for you.</p><button type="button" class="agyes">I agree</button><p class="agsmall">Tapping “I agree” means you, or your parent or guardian, accept the license and terms.</p></div>';
    document.body.appendChild(box); document.body.classList.add('agreeing');
    box.querySelector('.agyes').onclick=()=>{ try{ LS.setItem('ladder:agreed',JSON.stringify({terms:TERMS,at:new Date().toISOString()})); }catch(e){}
      box.remove(); document.body.classList.remove('agreeing'); }; };
  if(document.body) show(); else document.addEventListener('DOMContentLoaded',show);
})();

/* ---- the footing view (0.2.1, Andrew 2026-11-04 19:13): one footing at a time is the default way to read a step.
   "next" is an up arrow at the top of the screen and "previous" a down arrow at the bottom; a one-finger drag past the
   edge of a footing does the same. The old footing leaves along a cam's curve and the new one comes in on the same curve.
   The page view (every footing at once) and the ladder itself ("dizzying heights") are in the toolbox.
   The Ladder button and the app's start take you back to the footing you were last reading. */
(function(){
'use strict';
const ready=f=>{ if(document.readyState==='loading') document.addEventListener('DOMContentLoaded',f); else f(); };
const LK='ladder:lastFooting';
const page=()=>window.ladderPage?ladderPage():'index';
const ss={ get(k){ try{ return sessionStorage.getItem(k); }catch(e){ return null; } }, set(k,v){ try{ sessionStorage.setItem(k,v); }catch(e){} }, del(k){ try{ sessionStorage.removeItem(k); }catch(e){} } };
const last=()=>{ try{ return JSON.parse(LS.getItem(LK)||'null'); }catch(e){ return null; } };
const href=(p,id)=>p+'.html'+(id?'#'+id:'');
/* where the Ladder button and the app's start go */
/* 0.3.2 (Andrew 21:27): the Ladder button and the app's start go to your furthest footing on the climb, not the last one opened.
   A footing's place on the climb: its rung, then its page within the rung (theory page, steps in LADMAP's order, statistics and
   newsflash, conclusion; floor pages around their rungs), then the footing. Subject annexes, the blue sky and the index have no place. */
const FK='ladder:furthest';
const furthest=()=>{ try{ return JSON.parse(LS.getItem(FK)||'null'); }catch(e){ return null; } };
const OPTX=/(phys|chem|bio|comp|eng|econ|logi|crypt|nav|stat|math|logic|mech|elec|strc|cvl|meas|auto|marine|aero|rail|space|inde|chme)\d*$/; /* annextab (Andrew 2026-12-10): statistics and math annexes are off the climb too */
function placeOf(stem){ const M=window.LADMAP; if(stem==='start') return -2000; if(stem==='intro') return -1000; /* the first run's pages, below floor 1 */ let m=String(stem||'').match(/^floor(\d+)(concl)?$/);
  if(m){ if(!M) return null; const F=M.find(x=>x[0]===+m[1]); if(!F||!F[1].length) return null; return m[2]?F[1][F[1].length-1][0]*1000+960:F[1][0][0]*1000; }
  m=String(stem||'').match(/^r(\d+)(.*)$/); if(!m) return null; const r=+m[1], suf=m[2];
  if(suf==='') return r*1000+10; if(suf==='concl') return r*1000+950; if(OPTX.test(suf)) return null;
  if(!M) return null; for(const [,rungs] of M) for(const [rr,core,annex] of rungs) if(rr===r){ const all=core.concat(annex).map(x=>x[0]); const i=all.indexOf(stem); return i<0?null:r*1000+20+i; }
  return null; }
/* 2026-11-10 (Andrew 15:29, a locked floor's page opened and unlocked everything below): a page two or more rungs past the record
   is not climbed by being opened; only a certificate (measured in) reaches that far */
function certReach(){ let r=-1; try{ for(let i=0;i<LS.length;i++){ const k=LS.key(i)||''; const m=k.match(/^cert:(.+)$/); if(!m) continue; const pl=placeOf(m[1]); if(pl!=null) r=Math.max(r,Math.floor(pl/1000)); } }catch(e){} return r; }
function climbable(P,f){ const pl=placeOf(P); if(pl==null) return false; const r=Math.floor(pl/1000); const fr=f&&f.ord!=null?Math.floor(f.ord/1e6):-1; return r<=fr+1||r<=certReach()+1; }
function climbed(P,id,n){ const pl=placeOf(P); if(pl==null) return; const ord=pl*1000+n, f=furthest(); if(f&&f.ord>=ord) return; if(f&&!climbable(P,f)) return;
  try{ LS.setItem(FK,JSON.stringify({page:P,id,ord,t:Date.now()})); }catch(e){} }
/* a record that got past the climb that way (before this fix) goes back to the end of the contiguous climb the record knows:
   the stems it holds (steps:, open:, passed pages) in climb order, rung by rung, with no jump of two rungs that no certificate covers */
function climbChain(){ let P={}; try{ P=JSON.parse(LS.getItem('pages:done')||'{}')||{}; }catch(e){} const stems=new Set();
  try{ for(let i=0;i<LS.length;i++){ const k=LS.key(i)||''; if(/^steps:/.test(k)) stems.add(k.slice(6)); } }catch(e){}
  Object.keys(P).forEach(k=>{ if(!/^open:/.test(k)&&P[k]&&P[k].v) stems.add(k); }); /* open:rNN rows follow the furthest record, so they do not count */
  const list=[...stems].map(s=>[placeOf(s),s]).filter(x=>x[0]!=null).sort((a,b)=>a[0]-b[0]); const cr=certReach(); let cur=-1, best=null, cut=[];
  list.forEach(([pl,s])=>{ const r=Math.floor(pl/1000); if(best!==null&&r>cur+1&&r>cr+1){ cut.push(s); return; } cur=Math.max(cur,r); best=s; }); return {best,cut}; }
function repairFurthest(){ try{ const f=furthest(); if(!f||!f.page||!window.LADMAP) return false; const ch=climbChain(); const bad=ch.cut.indexOf(f.page)>=0||(ch.best&&!climbable(f.page,{ord:(placeOf(ch.best)||0)*1000})); if(!bad) return false;
    if(ch.best){ LS.setItem(FK,JSON.stringify({page:ch.best,id:'top',ord:(placeOf(ch.best)||0)*1000,t:Date.now()})); } else LS.removeItem(FK);
    ch.cut.forEach(s=>{ try{ LS.removeItem('steps:'+s); }catch(e){} });
    try{ const br=ch.best?Math.floor((placeOf(ch.best)||0)/1000):-1; const P=JSON.parse(LS.getItem('pages:done')||'{}')||{}; let ch2=false; Object.keys(P).forEach(k=>{ const m=k.match(/^open:r(\d+)$/); if(m&&+m[1]>br+1){ delete P[k]; ch2=true; } }); if(ch2) LS.setItem('pages:done',JSON.stringify(P)); }catch(e){}
    LS.removeItem('ladder:notices'); LS.removeItem('ladder:unlocksnap'); return true; }catch(e){ return false; } }
/* no record yet (before 0.3.2): the furthest page the record knows, opened at its top */
function guess(){ let P={}; try{ P=JSON.parse(LS.getItem('pages:done')||'{}')||{}; }catch(e){}
  const stems=new Set(Object.keys(P).filter(k=>!/^open:/.test(k)));
  for(let i=0;i<LS.length;i++){ const k=LS.key(i)||''; if(/^steps:/.test(k)) stems.add(k.slice(6)); }
  Object.keys(P).forEach(k=>{ const m=k.match(/^open:(r\d+)$/); if(m&&P[k].v) stems.add(m[1]); });
  let best=null, bo=-1; stems.forEach(s=>{ const o=placeOf(s); if(o!=null&&o>bo){ bo=o; best=s; } }); return best?{page:best,id:null}:null; }
window.LadderFV={
  last,furthest,placeOf,climbed,climbChain,repairFurthest,certReach,
  resumeHref(){ const l=furthest()||guess(); return l&&l.page?href(l.page,l.id&&l.id!=='top'?l.id:null):null; },
  resume(){ const l=furthest()||guess(), h=this.resumeHref(); if(!h) return false;
    if(l.page===page()&&this.goId){ this.goId(l.id); return true; }
    ss.set('fv:want','fv');
    if(window.LADDER_PAGE&&window.__deskGo){ window.__deskGo(h); return true; }
    location.href=h; return true; },
  heights(){ ss.set('fv:heights','1'); ss.set('fv:glide','1'); try{ sessionStorage.setItem('desk:page','index'); sessionStorage.removeItem('desk:scroll'); }catch(e){} location.href='index.html'; } /* 0.3.20: the desk's index would otherwise reopen the last page */
};
/* the ladder itself: the app opens on the last footing, unless you came here by "dizzying heights" */
function onIndex(){
  if(!document.querySelector('.rungs')) return;
  const came=ss.get('fv:heights'); ss.del('fv:heights');
  const first=!ss.get('fv:session'); ss.set('fv:session','1');
  if(first&&!came&&!location.hash&&!window.LADDER_DESK){ let fs=null; try{ fs=LS.getItem('ladder:started'); }catch(e){}
    const h=LadderFV.resumeHref(); if(h){ ss.set('fv:want','fv'); location.replace(h); return; }
    if(fs!=='done'){ ss.set('fv:want','fv'); location.replace('start.html'); return; } }
  /* a row's link opens the page view; a footing in a row's footing list opens that footing */
  document.addEventListener('click',e=>{ const a=e.target.closest('a'); if(!a) return;
    if(a.closest('.flist')) ss.set('fv:want','fv'); else if(a.closest('.ladder')) ss.set('fv:want',window.LADDER_DESK?'page':'fv'); },true);
}
const REDUCE=()=>window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;
function footingView(){ try{ footingView0(); } finally { document.documentElement.classList.add('lk-paint'); } } /* 2026-11-10 (Andrew 15:10): the page shows only once the footing view has painted (or declined) */
function footingView0(){
  if(window.LADDER_DESK) return; /* 0.3.19 (Andrew 2026-11-05 10:14): the desk has only page view; the app has footing view */
  const wrap=document.querySelector('.wrap'); if(!wrap||document.querySelector('.rungs')) return;
  let steps=[...wrap.querySelectorAll(':scope>section.class.step')];
  /* 0.3.9 (Andrew 23:43): a page built as one class section with no footings (a rung's theory page, a rung's or a floor's
     conclusion) is one footing, so the climb runs through it on next and previous */
  if(!steps.length){ const one=wrap.querySelectorAll(':scope>section.class'); if(one.length===1){ one[0].classList.add('step'); if(!one[0].dataset.step) one[0].dataset.step=page(); steps=[one[0]]; } }
  if(!steps.length) return;
  const kids=[...wrap.children], i0=kids.indexOf(steps[0]), iN=kids.indexOf(steps[steps.length-1]);
  const units=[kids.slice(0,i0)];
  /* 0.3.8 (Andrew 23:28): a page of one footing (start, how to read the ladder, the floor pages) opens with its title and its
     footing together, not on a title alone */
  const ONE=steps.length===1;
  /* todo16 (Andrew 2026-11-16 11:32Z, "the title page for how to read the ladder is blank, put the next page into it"): a page whose
     head holds only its title and tags opens with its first footing on the same screen */
  const BARE=!ONE&&units[0].every(el=>el.matches('script,style,template')||(el.matches('header.top')?![...el.children].some(c=>!c.matches('p.home,.pn,.tags,h1,script,style')&&c.textContent.trim()):!el.textContent.trim()));
  const OFF=(ONE||BARE)?0:1; /* the unit that holds steps[i] is i+OFF */
  if(ONE||BARE){ units[0].push(steps[0]); steps.slice(1).forEach(s=>units.push([s])); } else steps.forEach(s=>units.push([s]));
  /* 0.3.2 (Andrew 21:27): what follows the last footing (the standing questions, the measuring stick, the links) is not a footing:
     it is reached from the toolbox, or by a link to it; "next" on the last footing goes to the first footing of the next page */
  const tail=kids.slice(iN+1); if(tail.length) units.push(tail);
  /* footings between the first and the last that are not steps ride with the footing before them */
  kids.slice(i0,iN+1).forEach(k=>{ if(!steps.includes(k)){ const prev=steps.filter(s=>kids.indexOf(s)<kids.indexOf(k)).pop(); units[steps.indexOf(prev)+OFF].push(k); } });
  units.forEach((u,n)=>u.forEach(el=>el.setAttribute('data-fvu',n)));
  const N=units.length, P=page(), LASTU=tail.length?N-2:N-1;
  /* the pages before and after on the climb: nav.nextrung as built, or the .pn rows pn() made of it (annex links relinked) */
  const pageLink=dir=>{ /* floor 8 into the infinity series (Andrew 2026-11-14 17:40Z): once a step is supplied, the floor 8 summary
      climbs on to the first infinity step, and that step's previous is the floor 8 summary */
    if(window.LadderSky&&LadderSky.firstPage){ const fp=LadderSky.firstPage(); if(fp){ if(dir>0&&P==='floor8') return fp+'.html'; if(dir<0&&P===fp) return 'floor8.html'; } }
    /* annextab: an annex moves only between annexes; where its row of open annexes ends there is no page that way (the tail's button opens the catalogue) */
    const anx=OPTX.test(P)&&/^r\d\d/.test(P)&&document.querySelector('.pn');
    const a=document.querySelector(dir>0?'.pn .pnb.next[href], nav.nextrung a.pnb.next[href]':'.pn .pnb.prev[href], nav.nextrung a.pnb.prev[href]')
      ||(anx?null:[...document.querySelectorAll('nav.nextrung a')].find(x=>dir>0?/→/.test(x.textContent):(/←/.test(x.textContent)&&!/index\.html$/.test(x.getAttribute('href')||''))));
    const h=a&&a.getAttribute('href'); if(h&&(dir>0||!/^index\.html/.test(h))) return h;
    /* a floor page's links go back to the ladder only: its previous on the climb is the floor below's conclusion */
    const fm=dir<0&&P.match(/^floor(\d+)$/); return fm&&+fm[1]>1?'floor'+(+fm[1]-1)+'concl.html':null; };
  /* 0.3.7: forward, press the page's own next link, so a link a page has rewritten (the first run's floor 1 -> the dizzying
     heights) keeps its own handler; back, open the previous page at its last footing */
  const leave=(h,dir)=>{ ss.set('fv:want','fv'); if(dir>0){ const a=document.querySelector('.pn .pnb.next[href], nav.nextrung a.pnb.next[href]')||[...document.querySelectorAll('nav.nextrung a')].find(x=>/→/.test(x.textContent)); if(a&&a.getAttribute('href')===h){ a.click(); return; } }
    location.href=h.replace(/#.*$/,'')+(dir<0?'#last':''); };
  /* the blue sky waits until the top of the ladder is finished (Andrew 21:27) */
  const skyOpen=()=>window.LadderSky&&LadderSky.open&&LadderSky.open();
  const unitOf=el=>{ const u=el&&el.closest&&el.closest('[data-fvu]'); return u?+u.getAttribute('data-fvu'):-1; };
  const idOf=n=>n===0?'top':(n===N-1&&tail.length?'end':steps[n-OFF].dataset.step);
  let cur=0, on=false, busy=false;
  const up=document.createElement('button'); up.type='button'; up.className='fvnav fvup'; up.innerHTML='<span aria-hidden="true">▲</span> one up';
  const dn=document.createElement('button'); dn.type='button'; dn.className='fvnav fvdn'; dn.innerHTML='<span aria-hidden="true">▼</span> one down';
  const pos=document.createElement('span'); pos.className='fvpos'; up.appendChild(pos);
  const sky=document.createElement('button'); sky.type='button'; sky.className='fvnav fvup fvsky'; sky.innerHTML='<span aria-hidden="true">☁</span> blue sky'; sky.hidden=true;
  sky.onclick=()=>{ if(window.LadderSky) LadderSky.supply(); };
  document.body.append(up,dn); if(!window.LADDER_DESK) document.body.append(sky); /* 0.3.57: no blue sky on the desk */
  /* todo16 (Andrew 2026-11-16 11:32Z): passing into a new footing shows "one up" at the top and "one down" at the bottom; after
     2 seconds both tuck themselves off screen. A tap on the page (not on a control) brings them back for another 2 seconds. */
  let tuckAt=null, tuckKey=null;
  function tuck(force){ const k=cur+':'+P; if(!force&&k===tuckKey) return; tuckKey=k; up.classList.remove('tucked'); dn.classList.remove('tucked');
    clearTimeout(tuckAt); tuckAt=setTimeout(()=>{ up.classList.add('tucked'); dn.classList.add('tucked'); },2000); }
  window.LadderFV.untuck=()=>tuck(true);
  document.addEventListener('click',e=>{ if(!on) return; const t=e.target; if(t.closest&&t.closest('a,button,input,textarea,select,label,summary,.pic,.mg,#desk,#lbar,#stick,.chq,.unlocknote,.slides,.rl,[contenteditable="true"]')) return; tuck(true); if(window.LadderSwipe&&LadderSwipe.untuck) LadderSwipe.untuck(); });
  const label=()=>{ const atEnd=cur>=LASTU, nextPage=atEnd?pageLink(1):null, prevPage=cur<=0?pageLink(-1):null;
    /* the blue sky button (Andrew 2026-11-14 17:40Z): on the floor 7 conclusion, the floor 8 summary and the last supplied infinity
       step, beside "next" where there is one; gone once every step has been supplied */
    const spot=P==='floor7concl'||P==='floor8'||!!(window.LadderSky&&LadderSky.lastPage&&LadderSky.lastPage()===P);
    up.hidden=!on||(atEnd&&!nextPage); dn.hidden=!on||(cur<=0&&!prevPage);
    /* 2026-11-23 (Andrew 16:06Z): a page off the climb (share the ladder, about, license) has no next page either, but the blue sky is not
       for it: the end-of-the-climb fallback counts only for a page with a place on the climb or an infinity step */
    const onClimb=placeOf(P)!=null||/^inf\d/.test(P);
    sky.hidden=!on||!atEnd||!(spot||(!nextPage&&onClimb))||!skyOpen()||!!(window.LadderSky&&LadderSky.caughtUp&&LadderSky.caughtUp());
    const pair=!sky.hidden&&!up.hidden; up.classList.toggle('fvpair',pair); sky.classList.toggle('fvpair',pair);
    up.setAttribute('aria-label','next: '+(atEnd?(nextPage||''):idOf(cur+1))); dn.setAttribute('aria-label','previous: '+(cur>0?idOf(cur-1):(prevPage||'')));
    pos.textContent=''; tuck(); }; /* todo16: the badge says only "one up"; the tag line already counts the footings */
  /* 0.3.13 (Andrew 00:51): the page view's reveal ("next footing") hides the footings past the furthest opened; in the footing
     view, reaching a footing opens it, and the page view's record (steps:<page>) keeps up */
  const reveal=()=>{ units[cur].forEach(el=>{ if(el.hidden&&el.matches('section.step')) el.hidden=false; });
    const i=steps.indexOf(units[cur].find(el=>steps.includes(el))); if(i>=0) try{ const K='steps:'+P, o=parseInt(LS.getItem(K)||'1',10)||1; if(i+1>o) LS.setItem(K,String(i+1)); }catch(e){} };
  const paint=()=>{ reveal(); units.forEach((u,n)=>u.forEach(el=>el.classList.toggle('fv-on',n===cur))); document.body.classList.toggle('fv-notend',cur<N-1); label(); if(window.LadderFV&&LadderFV.onPaint) try{ LadderFV.onPaint(units[cur],cur,{on,N,LASTU,ONE}); }catch(e){} /* Phase G */ };
  const remember=()=>{ try{ LS.setItem(LK,JSON.stringify({page:P,id:idOf(cur),t:Date.now()})); }catch(e){} if(cur<=LASTU) climbed(P,idOf(cur),cur); };
  const top=()=>{ window.scrollTo(0,0); };
  function setMode(v){ on=v; document.body.classList.toggle('fv',on); if(on) paint(); else units.forEach(u=>u.forEach(el=>el.classList.remove('fv-on'))); label();
    const b=document.querySelector('#desk .dfv'); if(b) b.textContent=on?'Page view':'Footing view';
    try{ const pr=JSON.parse(LS.getItem('ladder:view')||'{}')||{}; pr[P]=on?'fv':'page'; LS.setItem('ladder:view',JSON.stringify(pr)); }catch(e){} }
  /* the cam (0.3.2, Andrew 21:27): the footing travels straight up or down; only its speed follows the cam. An elliptical cam
     (semi-axes 1 and 0.55) turning at an even rate lifts its follower by r(φ) = ab/√(b²cos²φ + a²sin²φ) as φ runs from π/2 to 0:
     the lift starts and ends at rest, and the ellipse sets how it gathers and loses speed in between. */
  const CA=1, CB=0.55, lift=t=>{ const ph=Math.PI/2*(1-t), r=CA*CB/Math.sqrt(CB*CB*Math.cos(ph)**2+CA*CA*Math.sin(ph)**2); return (r-CB)/(CA-CB); };
  const cam=(dir,H,W,outgoing,ax)=>{ const f=[]; for(let i=0;i<=32;i++){ const t=i/32, e=lift(t);
      const y=outgoing?dir*e*H:-dir*(1-e)*H;
      f.push({transform:'translate'+(ax||'Y')+'('+y.toFixed(1)+'px)',opacity:outgoing?1-0.35*e*e:0.35+0.65*e}); } /* 2026-11-10 (Andrew 15:59): ax 'X' for a sideways crossing */
    return f; };
  function go(n,opts){ opts=opts||{}; n=Math.max(0,Math.min(N-1,n)); if(n===cur&&!opts.force){ return; } if(busy) return;
    const from=cur, dir=n>from?1:-1; cur=n; window.LadderFV.dir=dir; window.LadderFV.wantEl=opts.el||null; /* Phase G: the swipe row starts at its far end when the climb goes back */
    if(!on||REDUCE()||opts.instant||from===n){ paint(); top(); remember(); if(opts.el) opts.el.scrollIntoView({block:'start'}); return; }
    busy=true;
    const H=innerHeight, W=Math.min(innerWidth,wrap.clientWidth||innerWidth);
    /* lift the old footing out of the flow, in place, so the new one can take its spot */
    const r=wrap.getBoundingClientRect(); const ghost=document.createElement('div'); ghost.className='wrap fvghost';
    ghost.style.cssText='margin:0;max-width:none;position:fixed;left:'+r.left+'px;width:'+r.width+'px;top:'+r.top+'px;z-index:40;pointer-events:none;background:'+getComputedStyle(document.body).backgroundColor+';box-shadow:0 10px 40px rgba(0,0,0,.18);border-radius:14px;padding-bottom:40px';
    const old=units[from], marks=old.map(el=>{ const c=document.createComment('fv'); el.replaceWith(c); return c; });
    old.forEach(el=>{ el.classList.add('fv-on'); ghost.appendChild(el); }); document.body.appendChild(ghost);
    reveal(); units[n].forEach(el=>el.classList.add('fv-on')); label(); top();
    /* 2026-11-10 (Andrew 15:48): the incoming footing's screens exist before it lifts in, so one screen arrives, not the whole footing */
    if(window.LadderFV&&LadderFV.onPaint) try{ const keepEl=LadderFV.wantEl, keepLast=LadderFV.wantLast; LadderFV.onPaint(units[n],n,{on,N,LASTU,ONE}); LadderFV.wantEl=keepEl; LadderFV.wantLast=keepLast; }catch(e){}
    const inc=units[n];
    const hz=!!opts.h, D=hz?-dir:dir, L=hz?W:H, ax=hz?'X':'Y', dur=hz?320:560; /* a horizontal swipe crosses sideways, the way the row slides */
    const a1=ghost.animate(cam(D,L,W,true,ax),{duration:dur,easing:'linear',fill:'forwards'});
    const a2=inc.map(el=>el.animate(cam(D,L,W,false,ax),{duration:dur,easing:'linear'}));
    a1.onfinish=()=>{ old.forEach((el,i)=>{ el.classList.remove('fv-on'); marks[i].replaceWith(el); }); ghost.remove(); paint(); busy=false; remember(); if(opts.el) opts.el.scrollIntoView({block:'start'}); };
  }
  const fwd=o=>{ if(cur>=LASTU){ const h=pageLink(1); if(h) leave(h,1); return; } go(cur+1,o&&o.h?{h:true}:undefined); };
  const back=o=>{ if(cur<=0){ const h=pageLink(-1); if(h) leave(h,-1); return; } go(Math.min(cur-1,LASTU),o&&o.h?{h:true}:undefined); };
  up.onclick=fwd; dn.onclick=back; window.LadderFV.fwd=fwd; window.LadderFV.back=back; /* Phase G: the row's ends climb */
  /* 0.3.40 (Andrew 12:08): on a keyboard, ↑ climbs to the next footing and ↓ goes back, as the ▲ and ▼ buttons do */
  document.addEventListener('keydown',e=>{ if(!on||busy||e.defaultPrevented||e.altKey||e.ctrlKey||e.metaKey||e.shiftKey) return;
    if(e.key!=='ArrowUp'&&e.key!=='ArrowDown') return;
    const t=e.target; if(t&&(t.isContentEditable||/INPUT|TEXTAREA|SELECT/.test(t.tagName))) return;
    if(document.querySelector('#desk.open,#stick,#agreebox:not([hidden])')||document.body.classList.contains('stickopen')||document.body.classList.contains('toolpage')) return;
    const b=e.key==='ArrowUp'?up:dn; if(b.hidden) return; e.preventDefault(); b.click(); });
  /* one finger: past the top edge of a footing, pulling down climbs to the next; past its bottom edge, pushing up goes back */
  let sy=null, sx=0, mode=0;
  const shut=t=>!!(t.closest&&t.closest('.rl,.slides,.pic,canvas,input,textarea,select,button,a,.mg,#desk,#lbar,.chq,.sayback .qid,.swbar,.unlocknote'));
  addEventListener('touchstart',e=>{ if(!on||busy||e.touches.length!==1||shut(e.target)) { sy=null; return; }
    sy=e.touches[0].clientY; sx=e.touches[0].clientX;
    const atTop=wrap.getBoundingClientRect().top>=-2, atFoot=innerHeight+scrollY>=document.documentElement.scrollHeight-4;
    mode=(atTop&&(cur<LASTU||pageLink(1))&&cur<=LASTU?1:0)|(atFoot&&(cur>0||pageLink(-1))&&cur<=LASTU?2:0); },{passive:true});
  /* not passive: a pull that climbs must not also be the browser's pull-to-refresh (Andrew 21:27: "it just reloads the page") */
  addEventListener('touchmove',e=>{ if(sy==null||!mode) return; const dy=e.touches[0].clientY-sy, dx=e.touches[0].clientX-sx;
    if(Math.abs(dx)>Math.abs(dy)) return; const pull=(mode&1&&dy>0)?dy:(mode&2&&dy<0)?dy:0;
    if(pull&&e.cancelable) e.preventDefault();
    units[cur].forEach(el=>el.style.transform=pull?'translateY('+(pull*0.35).toFixed(1)+'px)':''); },{passive:false});
  addEventListener('touchend',e=>{ if(sy==null) return; const t=e.changedTouches[0], dy=t.clientY-sy, dx=t.clientX-sx; sy=null;
    units[cur].forEach(el=>el.style.transform='');
    if(!mode||Math.abs(dx)>Math.abs(dy)) return;
    if(mode&1&&dy>90) fwd(); else if(mode&2&&dy<-90) back(); },{passive:true});
  /* a link to a paragraph or a footing on this page opens the footing that holds it */
  const toHash=()=>{ const h=decodeURIComponent((location.hash||'').slice(1)); if(!h) return false;
    let el=null; try{ el=document.getElementById(h)||document.querySelector('[data-step="'+CSS.escape(h)+'"]')||document.querySelector('[data-pid="'+CSS.escape(h)+'"]'); }catch(e){}
    if(h==='top') { go(0,{instant:true,force:true}); return true; } if(h==='end'){ go(N-1,{instant:true,force:true}); return true; }
    if(h==='last'){ go(LASTU,{instant:true,force:true}); return true; }
    const u=unitOf(el); if(u<0) return false; go(u,{instant:true,force:true,el:u>0?el:null}); return true; };
  addEventListener('hashchange',()=>{ if(on) toHash(); });
  document.addEventListener('click',e=>{ const a=e.target.closest('a[href^="#"]'); if(!a||!on) return; const id=a.getAttribute('href').slice(1); if(!id) return;
    let el=null; try{ el=document.getElementById(id)||document.querySelector('[data-pid="'+CSS.escape(id)+'"]'); }catch(x){} const u=unitOf(el); if(u>=0&&u!==cur){ e.preventDefault(); go(u,{el}); } });
  /* the mode: a link from the ladder's rows opens the page view; everything else opens the footing view */
  const want=ss.get('fv:want'); ss.del('fv:want');
  let pref=null; try{ pref=(JSON.parse(LS.getItem('ladder:view')||'{}')||{})[P]; }catch(e){}
  setMode(ss.get('fv:off')==='1'?false:want?want==='fv':(pref&&window.LADDER_DESK?pref==='fv':true)); /* fv:off = page view for checks */
  if(on){ if(!toHash()) go(0,{instant:true,force:true}); }
  /* what needs ladmap.js runs when it arrives: the climb record of this footing and its repair */
  window.LadderFV.mapReady=()=>{ try{ if(repairFurthest()) toast('the climb record was set back to your furthest footing'); }catch(e){} try{ if(on) remember(); }catch(e){} label(); };
  window.LadderFV.relabel=label; /* the blue sky's list and the map arrive after the first paint */
  if(window.LadderSky&&/^(floor7concl|floor8|inf\d+)$/.test(P)) LadderSky.load().then(()=>{ if(LadderSky.links) LadderSky.links(); label(); });
  if(window.LADMAP) window.LadderFV.mapReady();
  window.LadderFV.toggle=()=>{ const el=units[cur]&&units[cur][0]; setMode(!on); if(!on&&el&&cur>0) el.scrollIntoView({block:'start'}); else if(on) go(cur,{instant:true,force:true}); };
  window.LadderFV.go=n=>go(n);
  window.LadderFV.here=()=>({id:idOf(cur),els:on?units[cur]:[...document.querySelectorAll('.wrap>section.class.step')].filter(s=>{ const r=s.getBoundingClientRect(); return r.top<innerHeight*.5&&r.bottom>0; }).slice(0,1)});
  window.LadderFV.goId=id=>{ if(!on) setMode(true); const i=steps.findIndex(s=>s.dataset.step===id), n=id==='top'?0:id==='end'?N-1:(i<0?-1:OFF+i); go(n<0?0:n,{force:true}); };
}
const ladmap=()=>window.LADMAP?Promise.resolve():new Promise(res=>{ const s=document.createElement('script'); s.src='ladmap.js'; s.onload=s.onerror=()=>res(); document.head.appendChild(s); });
window.LadderFV.ladmap=ladmap;
ready(()=>{ /* 0.2.1: rung and floor pages carry no tags */ if(/^(r\d+|floor\d+)$/.test(page())) document.querySelectorAll(".top .tags").forEach(t=>t.remove()); footingView(); /* 2026-11-10 (Andrew 15:41): the footing view and its screens are built before the first frame, without the map */
  ladmap().then(()=>{ onIndex(); try{ if(window.LadderFV&&LadderFV.mapReady) LadderFV.mapReady(); }catch(e){} }); });
})();

/* ---- 0.2.1 the blue sky (Andrew 2026-11-04 19:13, 19:53): the Endless floor's steps come one at a time. The button sits at the very top
   of the index, each step it supplies goes directly under it, newest on top; in the footing view it takes the place of "next" on the
   last footing of a step, and a drag never presses it. The list is sky.js; what has been supplied is LS 'ladder:sky' {n}. */
(function(){
'use strict';
const KEY='ladder:sky';
const got=()=>{ try{ return (JSON.parse(LS.getItem(KEY)||'null')||{n:0}); }catch(e){ return {n:0}; } };
let list=null, ready=null; /* ready: the list once loaded */
/* Arrow newsflashes (Andrew 2026-11-11 16:39Z): each stands in sky.js just before the first step of its subject, with a label
   in place of a number (n "·phys"). They arrive over several releases, so each is counted in once, by page, under
   ladder:skyIns: a learner who already had the step after it gets the newsflash with it; otherwise it is the next supplied. */
function skyIns(L){ try{ let done=JSON.parse(LS.getItem('ladder:skyIns')||'[]'); if(!Array.isArray(done)) done=[]; const st=got(); let ch=false, add=false;
    L.forEach((x,p)=>{ if(typeof x.n==='number'||done.includes(x.page)) return; if(st.n>p){ st.n++; ch=true; } done.push(x.page); add=true; });
    if(ch) LS.setItem(KEY,JSON.stringify(st)); if(add) LS.setItem('ladder:skyIns',JSON.stringify(done)); }catch(e){} return L; }
function load(){ if(list) return list;
  list=(window.LADDER_SKY?Promise.resolve(window.LADDER_SKY):new Promise(res=>{ const s=document.createElement('script'); s.src='sky.js'; s.onload=()=>res(window.LADDER_SKY||[]); s.onerror=()=>res([]); document.head.appendChild(s); })).then(skyIns).then(L=>{ ready=L; return L; }); return list; }
function note(m){ let t=document.getElementById('patoast'); if(!t){ t=document.createElement('div'); t.id='patoast'; t.setAttribute('role','status'); document.body.appendChild(t); } t.textContent=m; t.classList.add('on'); clearTimeout(note.h); note.h=setTimeout(()=>t.classList.remove('on'),3200); }
function supply(){ load().then(L=>{ const st=got(); if(!L.length){ note('The blue sky could not load.'); return; }
    if(st.n>=L.length){ note('The blue sky is caught up: every step from the front is under the button. New ones come with new versions of the ladder.'); return; }
    const nx=L[st.n]; st.n++; st.at=(st.at||[]).concat([Date.now()]); try{ LS.setItem(KEY,JSON.stringify(st)); }catch(e){}
    try{ sessionStorage.setItem('sky:new',nx.page); }catch(e){} if(window.LadderFV&&LadderFV.heights) LadderFV.heights(); else location.href='index.html'; }); }
function index(){ const sec=document.getElementById('skysec'), top=document.getElementById('skytop'); if(!sec||!top) return;
  if(window.LADDER_DESK){ top.hidden=true; top.style.display='none'; } else { top.querySelector('.skybtn').onclick=supply; top.hidden=true; } sec.hidden=true; /* 0.3.57: no blue sky button on the desk */
  if(!window.LADMAP){ const s=document.createElement('script'); s.src='ladmap.js'; s.onload=()=>index(); document.head.appendChild(s); return; }
  if(!endless()&&!window.LADDER_DESK) return;
  load().then(L=>{ histRow(L); /* 0.3.57: the desk shows every Endless step; the app shows what the blue sky has supplied */ const n=window.LADDER_DESK?L.length:Math.min(got().n,L.length), ol=sec.querySelector('ol');
    const esc=t=>String(t).replace(/&/g,'&amp;').replace(/</g,'&lt;');
    let fresh=null; try{ fresh=sessionStorage.getItem('sky:new'); sessionStorage.removeItem('sky:new'); }catch(e){} window.__skyFresh=fresh;
    if(!n){ sec.hidden=true; return; }
    const PD=(()=>{ try{ return JSON.parse(LS.getItem('pages:done')||'{}')||{}; }catch(e){ return {}; } })(); /* skypass (Andrew 2026-11-13 23:28Z): a passed step's number turns blue */
    ol.innerHTML=L.slice(0,n).map(x=>/* 2026-11-08: the list is shown bottom-up (column-reverse), so ∞1 sits lowest and the newest on top */'<li class="k-sky built'+(PD[x.page]&&PD[x.page].v?' skypass':'')+'"><span class="n">∞'+(x.s||x.n)+'</span><span class="t"><a href="'+x.page+'.html">'+esc(x.title)+'</a><span class="kind">'+esc(x.kw)+'</span></span></li>').join('');
    sec.hidden=false; if(window.LadderSkyFeet) LadderSkyFeet.dress(ol); /* skystar */
    if(fresh){ const fa=ol.querySelector('a[href="'+fresh+'.html"]'); if(fa){ const li=fa.closest('li'); li.classList.add('fvhere'); setTimeout(()=>li.scrollIntoView({block:'center'}),80); setTimeout(()=>li.scrollIntoView({block:'center'}),700); } } }); }
/* 0.3.5 (Andrew 21:57): the Endless floor shows once rung 30 is finished: its core steps passed, its floor certified, or a footing above it climbed */
function endless(){ const M=window.LADMAP||[]; let P={}; try{ P=JSON.parse(LS.getItem('pages:done')||'{}')||{}; }catch(e){}
  let r30=null; M.forEach(F=>F[1].forEach(R=>{ if(R[0]===30) r30=R; }));
  if(r30&&r30[1].length&&r30[1].every(([s])=>P[s]&&P[s].v)) return true;
  try{ const f=JSON.parse(LS.getItem('ladder:furthest')||'null'); const m=f&&f.page&&f.page.match(/^r(\d\d)/); if(m&&+m[1]>30) return true; }catch(e){}
  for(const k of ['cert:floor5concl','cert:r30concl']){ try{ const c=JSON.parse(LS.getItem(k)||'null'); if(c) return true; }catch(e){} }
  return false; }
/* 0.3.2 (Andrew 21:27): the blue sky does not appear until the top floor is finished: every core step of the ladder's
   last floor passed, or that floor measured */
function open(){ const M=window.LADMAP; if(!M||!M.length) return false; const F=M[M.length-1];
  let P={}; try{ P=JSON.parse(LS.getItem('pages:done')||'{}')||{}; }catch(e){}
  let c=null; try{ c=JSON.parse(LS.getItem('cert:floor'+F[0]+'concl')||'null'); }catch(e){}
  if(c&&c.via!=='measure') return true;
  return F[1].length>0&&F[1].every(([,core])=>core.every(([s])=>P[s]&&P[s].v)); }
/* the History step (Andrew 2026-11-10 02:00-02:12): the fixed top of the ladder, one after the last infinity step; every new
   infinity step goes between the last one and it; hidden until the last infinity step is passed; no questions on its pages.
   Its row is #histsec in the index; its pages are hist0 (mathematics as a form) and hist1-hist6 (one per era). */
function histOpen(L){ if(!L||!L.length) return false; if(got().n<L.length) return false; let P={}; try{ P=JSON.parse(LS.getItem('pages:done')||'{}')||{}; }catch(e){}
  const last=L[L.length-1].page; return !!(P[last]&&P[last].v); }
function histRow(L){ const hs=document.getElementById('histsec'); if(!hs) return; hs.hidden=!(window.LADDER_DESK||histOpen(L)); }
function histLinks(){ const pg=ladderPage(); if(!/^(inf\d+|hist0)$/.test(pg)) return; load().then(L=>{ if(!L.length) return; const last=L[L.length-1];
  const lab=(a,t)=>{ const l=a.classList.contains('pnb')?a.querySelector('.pl'):null; if(l) l.textContent=t; else a.textContent=t; };
  if(pg===last.page){ if(!histOpen(L)) return;
    document.querySelectorAll('.pn a.pnb.next, header.top .home a, nav.nextrung a').forEach(a=>{ if(/^index\.html/.test(a.getAttribute('href')||'')&&(a.classList.contains('next')||/→/.test(a.textContent))){ a.setAttribute('href','hist0.html'); lab(a,a.classList.contains('pnb')?'the top · the history of mathematics':'next: the top · the history of mathematics →'); } }); }
  else if(pg==='hist0'){ const t=String(last.title||''), tt='∞'+(last.s||last.n)+' · '+t.toLowerCase();
    document.querySelectorAll('.pn a.pnb.prev, header.top .home a, nav.nextrung a').forEach(a=>{ if(/^inf\d+\.html/.test(a.getAttribute('href')||'')){ a.setAttribute('href',last.page+'.html'); lab(a,a.classList.contains('pnb')?tt:'← '+tt); } }); } }); }
/* floor 8 into the infinity series (Andrew 2026-11-14 17:40Z): once the list has loaded, the first and last supplied steps; the
   floor 8 summary's links gain "next" to the first step, and that step's previous goes back to the floor 8 summary */
const supplied=()=>ready?Math.min(got().n,ready.length):0;
const firstPage=()=>supplied()>0?ready[0].page:null;
const lastPage=()=>supplied()>0?ready[supplied()-1].page:null;
const caughtUp=()=>!!ready&&ready.length>0&&got().n>=ready.length;
function links(){ const pg=ladderPage(), fp=firstPage(); if(!fp||!ready) return; const x=ready[0], tt='∞'+(x.s||x.n)+' · '+String(x.title||'').toLowerCase();
  if(pg==='floor8'){ document.querySelectorAll('.pn').forEach(r=>{ const s=r.querySelector('.pnb.next'); if(!s||s.tagName==='A') return;
      const a=document.createElement('a'); a.className='pnb next'; a.href=fp+'.html'; a.innerHTML='<span class="pk">next →</span><span class="pl"></span>'; a.querySelector('.pl').textContent=tt; s.replaceWith(a); });
    const nv=document.querySelector('nav.nextrung'); if(nv&&!nv.querySelector('a[href="'+fp+'.html"]')){ const a=document.createElement('a'); a.href=fp+'.html'; a.textContent=tt+' →'; nv.appendChild(a); } }
  else if(pg===fp){ document.querySelectorAll('.pn a.pnb.prev, header.top .home a, nav.nextrung a').forEach(a=>{ if(a.getAttribute('href')!=='floor7concl.html') return;
      a.setAttribute('href','floor8.html'); const l=a.classList.contains('pnb')?a.querySelector('.pl'):null; if(l) l.textContent='F8 · endless floor'; else a.textContent='← F8 · endless floor'; }); } }
window.LadderSky={supply,load,open,endless,count:()=>got().n,histOpen,histLinks,firstPage,lastPage,caughtUp,links};
const go=()=>{ index(); histLinks(); };
if(document.readyState==='loading') document.addEventListener('DOMContentLoaded',go); else go();
})();

/* ---- 0.3.1 the measuring stick (Andrew 2026-11-04 20:25): the certification, renamed, with real sittings.
   A step's stick draws from its own pool: its crosswalk cards and its laundry question pools. A rung's stick draws from
   its steps' pools, a floor's from its rungs'. Pass with 80%. The record stays cert:<key> = {by, via, t, score}:
   a step's key is its page, a rung's is its last core step (as before), a floor's is floorNconcl.
   via 'stick' = sat at a section you reached; via 'measure' = measured into ahead from the index, which unlocks it,
   but its gold star waits until every floor below it is accomplished. */
(function(){
'use strict';
const get=(k,d)=>{ try{ const v=JSON.parse(LS.getItem(k)||'null'); return v==null?d:v; }catch(e){ return d; } };
const put=(k,v)=>{ try{ LS.setItem(k,JSON.stringify(v)); }catch(e){} };
const esc=t=>String(t).replace(/&/g,'&amp;').replace(/</g,'&lt;');
const shuffle=a=>{ for(let i=a.length-1;i>0;i--){ const j=Math.floor(Math.random()*(i+1)); [a[i],a[j]]=[a[j],a[i]]; } return a; };
const once={};
function script(src,test){ if(test&&test()) return Promise.resolve(true); if(once[src]) return once[src];
  return once[src]=new Promise(res=>{ const s=document.createElement('script'); s.src=src; s.onload=()=>res(true); s.onerror=()=>res(false); document.head.appendChild(s); }); }
const maps=()=>Promise.all([script('ladmap.js',()=>window.LADMAP),script('cardmap.js',()=>window.LADDER_CARDMAP)]);
const rand=()=>script('randomizer.js',()=>window.LadderRandomizer);
function rich(el,t){ el.innerHTML=''; String(t).split(/(\$[^$]+\$)/).forEach(p=>{ if(/^\$[^$]+\$$/.test(p)){ const sp=document.createElement('span'); const x=p.slice(1,-1);
    if(window.katex){ try{ katex.render(x,sp,{throwOnError:false,strict:false}); }catch(e){ sp.textContent=x; } } else sp.textContent=x; el.appendChild(sp); }
  else el.appendChild(document.createTextNode(p)); }); }
/* the shape of the ladder */
function where(stem){ const M=window.LADMAP||[]; for(const [fl,rungs] of M) for(let i=0;i<rungs.length;i++){ const [r,core,annex]=rungs[i];
    if(core.some(x=>x[0]===stem)||annex.some(x=>x[0]===stem)) return {fl,r,core:core.map(x=>x[0]),annex:annex.map(x=>x[0]),lastRung:i===rungs.length-1}; } return null; }
function rungOf(r){ const M=window.LADMAP||[]; for(const [fl,rungs] of M) for(let i=0;i<rungs.length;i++) if(rungs[i][0]===r) return {fl,r,core:rungs[i][1].map(x=>x[0]),annex:rungs[i][2].map(x=>x[0]),lastRung:i===rungs.length-1}; return null; }
function floorOf(fl){ const F=(window.LADMAP||[]).find(x=>x[0]===fl); return F?{fl,rungs:F[1].map(x=>x[0])}:null; }
/* pools */
const CM=s=>(window.LADDER_CARDMAP||{})[s]||[null,null,0];
/* 0.3.3 (Andrew 21:07): the stick populates itself from the techniques the step offers (tech/rNN.js, from the techs read),
   with the laundry's question pools for the step; the crosswalk cards fill in only where a step offers fewer than six. */
const techFile=stem=>{ const m=String(stem).match(/^r(\d\d)/); return m?'tech/r'+m[1]+'.js':null; };
async function techOf(stem){ const f=techFile(stem); if(!f) return []; await script(f,()=>window.LADDER_TECH&&window.LADDER_TECH[stem]); return (window.LADDER_TECH||{})[stem]||[]; }
function techQs(stem,own,rungAll){ const out=[]; const others=rungAll.filter(x=>x[0]!==own[0]);
  own.forEach((t,i)=>{ if(t[2]==='axiom') return; const dn=shuffle(rungAll.filter(x=>x[0]!==t[0]&&x[1]!==t[1])).slice(0,3); if(dn.length<3) return;
    out.push({id:'t:'+stem+'#'+i+'n', q:'Which technique says this?\n“'+t[1]+'”', a:t[0], w:dn.map(x=>x[0]), why:'It is '+t[0]+', built at '+stem.replace(/^r0?/,'')+'.', tag:stem});
    out.push({id:'t:'+stem+'#'+i+'w', q:'What does '+t[0]+' say?', a:t[1], w:dn.map(x=>x[1]), why:t[0]+': '+t[1], tag:stem}); });
  return out; }
async function stepTech(stem){ const own=(await techOf(stem)).map(x=>[x[0],x[1],x[2]]); if(!own.length) return [];
  const T=window.LADDER_TECH||{}, rp=String(stem).slice(0,3), all=[]; Object.keys(T).forEach(k=>{ if(k.slice(0,3)===rp) T[k].forEach(x=>all.push(x)); });
  return techQs(stem,own,all); }
async function cardsOf(stem){ const [tag,deck]=CM(stem); const out=[]; if(!deck) return out;
  await script('cards/'+deck+'.js',()=>window.LADDER_CARDS&&window.LADDER_CARDS[tag]);
  (window.LADDER_CARDS&&window.LADDER_CARDS[tag]||[]).forEach((c,i)=>out.push({id:tag+'#'+i,q:c.q,a:c.a,w:c.w||[],why:c.why||'',tag})); return out; }
async function qpOf(stem){ const [tag]=CM(stem); const out=[]; if(!tag) return out; await rand(); const R=window.LadderRandomizer;
  (R&&R.QP||[]).filter(P=>P.step===tag).forEach(P=>{ for(let k=0;k<4;k++){ let x=null; for(let t=0;t<20&&!x;t++) x=P.make(); if(x) out.push({id:x.index,q:x.lines.map(l=>l[0]).join('\n')+'\n'+x.ask,a:x.right,w:x.opts.filter(o=>o!==x.right),why:x.why,html:x.html,tag}); } }); return out; }
async function stepPool(stem){ let out=(await stepTech(stem)).concat(await qpOf(stem));
  if(out.length<6) out=out.concat(await cardsOf(stem)); return out; }
const pick=(arr,n)=>shuffle(arr.slice()).slice(0,n);
async function draw(scope,key){
  if(scope==='step') return pick(await stepPool(key),6);
  if(scope==='rung'){ const R=rungOf(key); if(!R) return []; let q=[]; for(const s of R.core) q=q.concat(pick(await stepPool(s),2)); return pick(q,Math.min(16,q.length)); }
  if(scope==='floor'){ const F=floorOf(key); if(!F) return []; let q=[]; for(const r of F.rungs){ const R=rungOf(r); let rq=[]; for(const s of R.core) rq=rq.concat(pick(await stepPool(s),1)); q=q.concat(pick(rq,2)); } return shuffle(q); }
  return []; }
/* keys and records */
function certKey(scope,key){ if(scope==='step') return key; if(scope==='rung'){ const R=rungOf(key); return R?R.core[R.core.length-1]:null; } if(scope==='floor') return 'floor'+key+'concl'; return null; }
const read=k=>get('cert:'+k,null);
function unlock(scope,key){ const set=stem=>{ if(window.MarksSync&&MarksSync.reportPage) MarksSync.reportPage('open:'+stem,true,true,true,false);
    else { const p=get('pages:done',{}); p['open:'+stem]={v:true,a:true,o:true,h:false,t:Date.now()}; put('pages:done',p); } };
  const rr=r=>set('r'+String(r).padStart(2,'0'));
  if(scope==='step'){ const w=where(key); if(w) rr(w.r); } else if(scope==='rung') rr(key); else if(scope==='floor'){ const F=floorOf(key); if(F) F.rungs.forEach(rr); } }
const label=(scope,key)=>scope==='step'?(CM(key)[0]||key):scope==='rung'?'rung '+key:'floor '+key;
/* stickdraw: the steps a section holds (core and annex), as the Laundry names them, and the norm its draws are measured against */
const stickTag=s=>CM(s)[0]||s;
function stickSection(scope,key){
  if(scope==='step'){ const w=where(key); return {steps:[stickTag(key)],norm:w?'r'+w.r:null}; }
  if(scope==='rung'){ const R=rungOf(key); return R?{steps:R.core.concat(R.annex).map(stickTag),norm:'r'+key}:null; }
  if(scope==='floor'){ const F=floorOf(key); if(!F) return null; const st=[]; F.rungs.forEach(r=>{ const R=rungOf(r); if(R) R.core.concat(R.annex).forEach(s=>st.push(stickTag(s))); }); return {steps:st,norm:'f'+key}; }
  return null; }
/* annexstick (Andrew 2026-11-15 05:12Z, 05:33Z): a step that cannot feed all four Laundry kinds (most annexes) is measured on the pools
   it does feed, two of each: its Laundry kinds (drawn as usual), its crosswalk cards, its technique questions and its standing questions' forks */
async function annexQs(tags,kinds){ const M=window.LADDER_CARDMAP||{}, stems=Object.keys(M).filter(s=>tags.includes(M[s][0]));
  const ok=x=>x&&x.a&&(x.w||[]).filter(w=>w&&w!==x.a).length>=2; let tq=[], cq=[], sq=[];
  for(const s of stems){ try{ tq=tq.concat(await stepTech(s)); }catch(e){} try{ cq=cq.concat(await cardsOf(s)); }catch(e){}
    try{ await script('sq/'+s+'.js',()=>window.LADDER_SQ&&Object.keys(window.LADDER_SQ).some(id=>id.split('.')[0]===M[s][0])); const S=window.LADDER_SQ||{};
      Object.keys(S).filter(id=>id.split('.')[0]===M[s][0]&&S[id].kind!=='debate').forEach(id=>Object.keys(S[id].n).forEach(k=>{ const N=S[id].n[k], r=(N.c||[]).find(c=>c.go||c.win);
        if(r&&N.c.length>1) sq.push({id:'s:'+id+'#'+k,q:N.t,a:r.t,w:N.c.filter(c=>c!==r).map(c=>c.t),why:r.why||''}); })); }catch(e){} }
  const seenT=new Set(); tq=tq.filter(ok).filter(x=>{ const k=x.id.replace(/[nw]$/,''); if(seenT.has(k)) return false; seenT.add(k); return true; });
  const two=(arr,mode)=>shuffle(arr.filter(ok)).slice(0,2).map(x=>{ const L=String(x.q).split('\n'), w=shuffle(x.w.filter(v=>v&&v!==x.a)).slice(0,3);
    return {mode, index:x.id, ask:L[0], lines:L.length>1?[[L.slice(1).join(' '),null]]:[], right:x.a, opts:shuffle([x.a].concat(w)), why:x.why||'', lead:mode==='tech'?'':mode==='sq'?'The path goes by: '+x.a+'. ':'It is '+x.a+'. '}; });
  const out=[]; kinds.forEach(m=>out.push(m,m)); return shuffle(out.concat(two(cq,'cards'),two(tq,'tech'),two(sq,'sq'))); }
/* the sitting */
let box=null;
function close(){ if(box){ box.remove(); box=null; document.body.classList.remove('stickopen'); } }
async function sit(scope,key,opts){ opts=opts||{}; close();
  box=document.createElement('div'); box.id='stick'; box.setAttribute('role','dialog'); box.setAttribute('aria-label','the measuring stick'); document.body.appendChild(box); document.body.classList.add('stickopen');
  const head=t=>'<div class="sk-top"><span>the measuring stick · '+esc(label(scope,key))+(opts.into?' · testing in to '+esc(label(opts.into[0],opts.into[1])):'')+'</span><button type="button" class="sk-x" aria-label="close">×</button></div>';
  const wire=()=>{ const x=box.querySelector('.sk-x'); if(x) x.onclick=close; };
  box.innerHTML='<div class="sk-card">'+head()+'<p class="sk-q">Drawing the first question…</p></div>'; wire();
  /* stickdraw (Andrew 2026-11-14 16:52Z): eight Laundry questions from the section's own steps, two of each kind, at full links and terms,
     each 2 sd of complexity above the norm; the first is dealt the moment it is drawn, the rest are drawn while the climber works */
  await maps(); await rand().catch(()=>null); const Rz=window.LadderRandomizer, me=box, sec=stickSection(scope,key);
  let plan=(Rz&&Rz.stickPlan&&sec)?Rz.stickPlan(sec.steps):[];
  /* annexstick (Andrew 05:33Z): a step that cannot feed all four kinds is measured on the pools it does feed, two of each */
  const fb=(scope==='step'&&sec&&new Set(plan).size<4)?await annexQs(sec.steps,[...new Set(plan)]):null; if(fb) plan=fb;
  if(!plan.length){ box.innerHTML='<div class="sk-card">'+head()+'<p class="sk-q">This section has no Laundry pools yet, so its measuring stick cannot be sat.</p></div>'; wire(); return; }
  try{ Rz.style&&Rz.style(); }catch(e){}
  const N=plan.length, got=plan.map(x=>typeof x==='string'?undefined:x), seenIdx=new Set(), KL={cards:'Crosswalk',tech:'Techniques',sq:'Standing Questions'}; (Rz.MODES||[]).forEach(M=>{ KL[M.id]=M.label; });
  let i=0, right=0, asked=0, waiting=false;
  plan.reduce((ch,m,k)=>typeof m!=='string'?ch:ch.then(()=>box===me?Rz.stickDraw(m,sec.steps,sec.norm,seenIdx):null).then(q=>{ got[k]=q||{none:1}; if(box===me&&waiting&&k===i){ waiting=false; show(); } }),Promise.resolve());
  const total=()=>N-got.filter(g=>g&&g.none).length, need=()=>Math.ceil(total()*0.8);
  const show=()=>{ if(box!==me) return; while(i<N&&got[i]&&got[i].none) i++; if(i>=N) return end();
    const c=got[i];
    if(!c){ waiting=true; box.innerHTML='<div class="sk-card">'+head()+'<p class="sk-n">question '+(i+1)+' of '+total()+'</p><p class="sk-q">'+(i?'Drawing the next question…':'Drawing the first question…')+'</p></div>'; wire(); return; }
    const L=c.lines||[], rp=c.plain?(el,x)=>{ el.textContent=String(x); }:rich;
    box.innerHTML='<div class="sk-card">'+head()+'<p class="sk-n">question '+(i+1)+' of '+total()+' · '+esc(KL[c.mode]||c.mode)+' · '+need()+' right to pass</p>'
      +(c.story?'<p class="rzstory"></p>':'')+(c.fig?'<div class="rzfig">'+c.fig+'</div>':'')
      +(L.length?'<div class="rzlines">'+L.map((l,k)=>'<div class="rzl rzs"><span class="rzn">'+(k+1)+'</span><span class="rzt"></span><span class="rzw"></span></div>').join('')+'</div>':'')
      +'<div class="sk-q rzask"></div><div class="sk-opts"></div><p class="sk-why" hidden></p><p><button type="button" class="sk-next" hidden>'+(i+1<N?'next':'finish')+'</button></p></div>'; wire();
    if(c.story) rp(box.querySelector('.rzstory'),c.story);
    box.querySelectorAll('.rzl').forEach((row,k)=>{ rp(row.querySelector('.rzt'),L[k][0]); row.querySelector('.rzw').textContent=L[k][1]===null?'?':(L[k][1]||''); });
    rp(box.querySelector('.rzask'),c.ask||'');
    const oe=box.querySelector('.sk-opts');
    shuffle((c.opts||[]).slice()).forEach(o=>{ const b=document.createElement('button'); b.type='button'; b.className='sk-o'; b.dataset.v=o; if(c.html&&c.html[o]){ b.innerHTML=c.html[o]; b.setAttribute('aria-label',o); b.classList.add('sk-g'); } else rp(b,o);
      b.onclick=()=>{ if(oe.dataset.done) return; oe.dataset.done='1'; asked++; const ok=o===c.right; if(ok) right++;
        oe.querySelectorAll('.sk-o').forEach(x=>{ x.disabled=true; if(x.dataset.v===c.right) x.classList.add('ok'); }); if(!ok) b.classList.add('no');
        const w=box.querySelector('.sk-why'); w.hidden=false; rp(w,(ok?'Right. ':(c.lead||'Not this one. '))+(c.why||'')); box.querySelector('.sk-next').hidden=false; };
      oe.appendChild(b); });
    box.querySelector('.sk-next').onclick=()=>{ i++; show(); }; };
  const end=()=>{ const n=total(), nd=need(), pass=n>0&&right>=nd, k=certKey(scope,key);
    if(pass&&k){ const old=read(k); const via=opts.via||'stick'; if(!old||(old.via==='measure'&&via==='stick')) put('cert:'+k,{by:'self',via,scope,t:Date.now(),score:right+'/'+n,into:opts.into?opts.into.join(' '):null}); if(via==='measure') unlock.apply(null,opts.into||[scope,key]);
      if(opts.into){ const [isc,ik]=opts.into, rs=isc==='rung'?[ik]:((floorOf(ik)||{}).rungs||[]); rs.forEach(r=>put('cert:in:r'+String(r).padStart(2,'0'),{by:'self',via:'testin',t:Date.now(),from:scope+' '+key})); } }
    box.innerHTML='<div class="sk-card">'+head()+'<p class="sk-q">'+right+' of '+n+' right. '+(pass?(opts.via==='measure'?'It measures up: '+esc(opts.into?label(opts.into[0],opts.into[1]):label(scope,key))+' is unlocked. Its gold star waits until every floor below it is done.':'It measures up: a gold star.'):'Not yet: '+nd+' were needed. Sit it again whenever you like; the questions are drawn fresh.')+'</p><p><button type="button" class="sk-again">'+(pass?'close':'sit it again')+'</button></p></div>'; wire();
    box.querySelector('.sk-again').onclick=()=>{ if(pass) close(); else sit(scope,key,opts); };
    if(window.__barStats) window.__barStats(); if(opts.done) opts.done(pass); };
  show(); }
window.LadderStick={sit,read,certKey,where,rungOf,floorOf,stepPool,draw,maps,stepTech,techOf,techQs};
})();

/* ---- 0.3.1 measure into (Andrew 20:25): a small ruler on the index rows you have not reached or finished,
   and the toolbox's "Measuring stick", which lists the sections you have finished. */
(function(){
'use strict';
const RULER='<svg viewBox="0 0 24 12" width="20" height="10" aria-hidden="true"><rect x="1" y="1" width="22" height="10" rx="1.5" fill="none" stroke="currentColor" stroke-width="1.6"/><path d="M5 1v4M9 1v6M13 1v4M17 1v6M21 1v4" stroke="currentColor" stroke-width="1.4"/></svg>';
const pages=()=>{ try{ return JSON.parse(LS.getItem('pages:done')||'{}')||{}; }catch(e){ return {}; } };
const cert=k=>{ try{ return JSON.parse(LS.getItem('cert:'+k)||'null'); }catch(e){ return null; } };
const S=()=>window.LadderStick;
const stemOf=li=>{ const a=li.querySelector(':scope>.t>a'); const m=a&&(a.getAttribute('href')||'').match(/^([^#.]+)\.html/); return m?m[1]:null; };
const GOLD='<svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true"><path d="M12 2.6l2.8 6.1 6.6.7-4.9 4.5 1.4 6.6L12 17.2l-5.9 3.3 1.4-6.6L2.6 9.4l6.6-.7z" fill="currentColor"/></svg>';
function icon(li,scope,key,title){ if(li.querySelector('.msr')) return;
  /* 0.3.25 (Andrew 11:08): once its test is passed, the ruler turns into a gold star (still tap to sit it again) */
  const got=S().certKey&&cert(S().certKey(scope,key)); if(got) title=title.replace(/^measure/,'measured ★ · sit again:');
  const b=document.createElement('button'); b.type='button'; b.className='msr'+(got?' msr-gold':''); b.title=title; b.setAttribute('aria-label',title); b.innerHTML=got?GOLD:RULER;
  b.onclick=e=>{ e.preventDefault(); e.stopPropagation(); if(!S()) return; S().sit(scope,key,{via:'measure',done:ok=>{ if(ok) setTimeout(()=>location.reload(),1600); }}); };
  (li.querySelector(':scope>.t')||li).appendChild(b); }
function indexIcons(){ if(!document.querySelector('.rungs')||!S()) return Promise.resolve();
  /* 0.3.23 (Andrew 11:04): the ruler sits beside a step, rung or floor already unlocked, and measures it.
     A locked row has no icon: tapping it tests in, with the last test before it. */
  return S().maps().then(()=>{ const vis=li=>!li.classList.contains('lk-hide')&&!li.classList.contains('lk-shut')&&!li.closest('section.lk-hide');
    document.querySelectorAll('.rungs .msr').forEach(b=>b.remove()); if(window.__footCount) __footCount();
    /* 0.3.39 (Andrew 12:06): floor and rung rows carry no ruler. A rung's last step carries the rung's test in place of its own;
       the last step of a floor's last rung carries the floor's test. Every other step carries its own. */
    document.querySelectorAll('section.rung li.built:not(.k-theory):not(.k-floor)').forEach(li=>{ const s=stemOf(li); if(!s||!vis(li)) return; const w=S().where(s); if(!w) return;
      if(w.core[w.core.length-1]===s){ if(w.lastRung) icon(li,'floor',w.fl,'measure floor '+w.fl); else icon(li,'rung',w.r,'measure rung '+w.r); return; }
      icon(li,'step',s,'measure this step'); });
  }); }
/* testing in: a locked rung or floor gives the last test before it */
function testIn(li){ const s=S(); if(!s) return; const M=window.LADMAP||[];
  if(li.classList.contains('k-floor')){ const m=(stemOf(li)||'').match(/^floor(\d+)$/); if(!m) return; const F=+m[1], k=M.findIndex(x=>x[0]===F); if(k<1) return;
    s.sit('floor',M[k-1][0],{via:'measure',into:['floor',F],done:ok=>{ if(ok) setTimeout(()=>location.reload(),1600); }}); return; }
  const n=+((li.querySelector(':scope>.n')||{}).textContent||'').trim(); if(isNaN(n)) return;
  const order=[]; M.forEach(([fl,rungs])=>rungs.forEach(r=>order.push(r[0]))); const k=order.indexOf(n); if(k<1) return;
  s.sit('rung',order[k-1],{via:'measure',into:['rung',n],done:ok=>{ if(ok) setTimeout(()=>location.reload(),1600); }}); } /* a locked rung: the previous rung's test; a locked floor: the previous floor's */
/* the toolbox list: every finished section, with its measure */
function finished(){ const M=window.LADMAP||[], P=pages(), FV=window.LadderFV, f=FV&&FV.furthest&&FV.furthest(), at=f&&f.ord!=null?Math.floor(f.ord/1000):-1e9,
    pl=s=>{ const x=FV&&FV.placeOf?FV.placeOf(s):null; return x==null?1e9:x; }, done=s=>!!(P[s]&&P[s].v), U=window.LadderUnlock, v=s=>done(s)||at>=pl(s)||!!(U&&U.reachedStep&&U.reachedStep(s)), past=s=>done(s)||at>pl(s)||!!(U&&U.passedStep&&U.passedStep(s)), out=[]; /* allunlock */
  M.forEach(([fl,rungs])=>{ const F={fl,rows:[]}; let all=rungs.length>0;
    rungs.forEach(([r,core,annex])=>{ const steps=core.concat(annex).map(x=>x[0]).filter(v); steps.forEach(s=>F.rows.push(['step',s]));
      const rd=core.every(x=>past(x[0])); if(rd) F.rows.push(['rung',r]); all=all&&rd; });
    if(all) F.rows.push(['floor',fl]); if(F.rows.length) out.push(F); });
  return out; }
function list(){ const s=S(); if(!s) return;
  s.maps().then(()=>{ const box=document.createElement('div'); box.id='stick'; box.setAttribute('role','dialog'); box.setAttribute('aria-label','the measuring stick'); document.body.appendChild(box); document.body.classList.add('stickopen');
    const F=finished(), lab=(sc,k)=>sc==='step'?((window.LADDER_CARDMAP||{})[k]||[k])[0]:sc+' '+k;
    const st=(sc,k)=>{ const c=cert(s.certKey(sc,k)); return c?(c.via==='measure'?'measured ahead':'★ measured '+(c.score||'')):'not yet measured'; };
    box.innerHTML='<div class="sk-card"><div class="sk-top"><span>the measuring stick</span><button type="button" class="sk-x" aria-label="close">×</button></div>'
      +(F.length?'<p class="sk-n">The sections you have reached. Each measure draws fresh questions from its own pool; 80% passes and gives the gold star.</p>'
        +F.map(f=>'<details class="sk-fl"'+(f===F[F.length-1]?' open':'')+'><summary>floor '+f.fl+' · '+f.rows.length+'</summary><ul class="sk-list">'
          +f.rows.map(([sc,k])=>'<li><button type="button" class="sk-sit" data-s="'+sc+'" data-k="'+k+'">'+lab(sc,k)+'</button> <span class="sk-st">'+st(sc,k)+'</span></li>').join('')+'</ul></details>').join('')
        :'<p class="sk-q">Nothing is reached yet. Each step’s measuring stick is here as soon as you reach it. To test into a section you have not reached, use the small ruler beside it on the ladder.</p>')+'</div>';
    box.querySelector('.sk-x').onclick=()=>{ box.remove(); document.body.classList.remove('stickopen'); };
    box.querySelectorAll('.sk-sit').forEach(b=>b.onclick=()=>{ const sc=b.dataset.s, k=sc==='step'?b.dataset.k:+b.dataset.k; box.remove(); s.sit(sc,k,{via:'stick'}); });
  }); }
/* toolscreens */ /* the same list, written into a given element (the Answering Questions screen) */
function fill(el,before){ const s=S(); if(!s||!el) return; s.maps().then(()=>{
    const F=finished(), lab=(sc,k)=>sc==='step'?((window.LADDER_CARDMAP||{})[k]||[k])[0]:sc+' '+k;
    const GU=window.__starUnits?window.__starUnits():null, GS=new Set(GU?GU.gold:[]), GSTAR='<svg viewBox="0 0 24 24" width="15" height="15" aria-hidden="true"><path fill="currentColor" d="M12 2l2.9 6.6 7.1.7-5.4 4.8 1.6 7L12 17.4 5.8 21.1l1.6-7L2 9.3l7.1-.7z"/></svg>'; /* ansq */
    const rOf=(sc,k)=>sc==='rung'?+k:sc==='step'?+((String(k).match(/^r0*(\d+)/)||[])[1]):null;
    const mrow=([sc,k])=>'<li><button type="button" class="sk-msit" data-s="'+sc+'" data-k="'+k+'">'+lab(sc,k)+'</button> <span class="sk-st">'+st(sc,k)+'</span></li>';
    const rungsOf=rows=>{ const g=[]; rows.forEach(x=>{ const r=rOf(x[0],x[1]), l=g[g.length-1]; if(l&&l.r===r&&r!=null) l.h+=mrow(x); else g.push({r,h:mrow(x)}); });
      return g.map(o=>o.r!=null&&GS.has('rung '+o.r)?'<li class="sk-wingli"><details class="sk-wing sk-star sk-star-gold"><summary aria-label="rung '+o.r+', gold star earned: its measures">'+GSTAR+' rung '+o.r+'</summary><ul class="sk-list">'+o.h+'</ul></details></li>':o.h).join(''); };
    const st=(sc,k)=>{ const c=cert(s.certKey(sc,k)); return c?(c.via==='measure'?'measured ahead':'★ measured '+(c.score||'')):'not yet measured'; };
    el.innerHTML=F.length?'<p class="sk-n">The sections you have reached. Each measure draws fresh questions from its own pool; 80% passes and gives the gold star.</p>'
        +F.map(f=>'<details class="sk-fl"'+(f===F[F.length-1]?' open':'')+'><summary>floor '+f.fl+' · '+f.rows.length+'</summary><ul class="sk-list">'
          +rungsOf(f.rows)+'</ul></details>').join('')
      :'<p class="sk-n">Nothing is reached yet. Each step’s measuring stick is here as soon as you reach it. To test into a section you have not reached, use the small ruler beside it on the ladder.</p>';
    el.querySelectorAll('.sk-msit').forEach(b=>b.onclick=()=>{ const sc=b.dataset.s, k=sc==='step'?b.dataset.k:+b.dataset.k; if(before) before(); s.sit(sc,k,{via:'stick'}); }); }); }
window.LadderMeasure={list,fill,finished,indexIcons,testIn}; /* 0.3.23: LadderLock draws the icons once the rows are settled */
})();

/* ---- 0.3.25 (Andrew 11:08) index rows: the title sits on the row's centre whatever comes with it. The ruler or gold star
   sit in the row's right column, as wide as the number's column on the left, with the closed footing list; the tag,
   "you are here" and cues go on a line below the title. An open footing list spans the row, centred (Andrew 11:14).
   The footing list's button is a blue star outline with x/n: n footings, x understand questions ticked (und.js). */
(function(){
'use strict';
const SIDE=n=>n.nodeType===1&&(n.matches('.msr,.certrow,svg,img')||n.tagName==='BUTTON'); /* these go to the row's right column */
function tidy(t){ if(!t||!t.querySelector(':scope>a')) return; const li=t.parentElement; let tr=li.querySelector(':scope>.tr'), tb=li.querySelector(':scope>.tb');
  /* 0.3.35 (Andrew 11:50): tags and "you are here" sit under the address (the number), left-aligned; ruler and closed footings on the right */
  if(!tr){ tr=document.createElement('span'); tr.className='tr'; li.insertBefore(tr,t.nextSibling); } if(!tb){ tb=document.createElement('span'); tb.className='tb'; li.insertBefore(tb,t); }
  [...t.childNodes].forEach(n=>{ if(n===tr||n===tb||(n.nodeType===1&&n.tagName==='A')) return; if(n.nodeType===3){ if(!n.textContent.trim()) return; tb.appendChild(n); return; } (SIDE(n)?tr:tb).appendChild(n); });
  tr.hidden=!tr.childNodes.length; tb.hidden=!tb.childNodes.length; }
const STAR='<svg class="fstar" viewBox="0 0 24 24" width="15" height="15" aria-hidden="true"><path d="M12 2.6l2.8 6.1 6.6.7-4.9 4.5 1.4 6.6L12 17.2l-5.9 3.3 1.4-6.6L2.6 9.4l6.6-.7z" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/></svg>';
const J=k=>{ try{ return JSON.parse(LS.getItem(k)||'null'); }catch(e){ return null; } };
function footCount(){ const U=window.LADDER_UND||{};
  /* 0.3.26 (Andrew 11:23): a footing whose understand question is ticked turns teal in the list; the star stays hidden
     until every footing is, then shows as a teal star. A step with no understand questions just says "n footings". */
  document.querySelectorAll('.rungs .ladder li>details.flist').forEach(d=>{ const sm=d.querySelector('summary'); if(!sm) return;
    const items=[...d.querySelectorAll(':scope ol>li')], n=items.length; const a=d.parentElement.querySelector(':scope>.t>a'); const m=a&&(a.getAttribute('href')||'').match(/^(?:view\.html#p=)?([^#.&]+)/);
    const u=m&&U[m[1]]; const st=u?(J(window.__titledKey?__titledKey('marks:',u[0]):'marks:'+u[0])||{}):{}; const done=new Set(); if(u) u[1].forEach(([f,q])=>{ if(st['q:'+q]) done.add(f); });
    items.forEach(li=>{ const h=((li.querySelector('a')||{}).getAttribute?li.querySelector('a').getAttribute('href'):'')||''; const f=decodeURIComponent((h.split('#')[1]||'').replace(/^.*[&;]h=/,'')); li.classList.toggle('fdone',!!f&&done.has(f)); });
    const x=Math.min(items.filter(li=>li.classList.contains('fdone')).length,n), full=!!u&&n>0&&x>=n;
    let lab=sm.querySelector(':scope>.fslab'); if(!lab){ [...sm.childNodes].forEach(c=>c.remove()); sm.insertAdjacentHTML('afterbegin',STAR+'<span class="fslab"></span>'); lab=sm.querySelector(':scope>.fslab'); }
    lab.innerHTML=(u?x+'/'+n:n)+' <span class="fsw">footings</span>'; sm.classList.toggle('fsnoq',!u); sm.classList.toggle('fsfull',full);
    sm.setAttribute('aria-label',(u?x+' of '+n+' footings understood':n+' footings')+'; show or hide the footings'); }); }
window.__footCount=footCount;
function start(){ const R=document.querySelector('.rungs'); if(!R) return;
  R.querySelectorAll('.ladder>li>.t').forEach(tidy);
  new MutationObserver(ms=>{ const ts=new Set(); ms.forEach(m=>{ if(m.target.classList&&m.target.classList.contains('t')&&m.addedNodes.length) ts.add(m.target);
      if(m.target.classList&&(m.target.classList.contains('tr')||m.target.classList.contains('tb'))){ m.target.hidden=!m.target.childNodes.length; } });
    ts.forEach(tidy); }).observe(R,{childList:true,subtree:true});
  const go=()=>footCount(); if(window.LADDER_UND) go(); else { const s=document.createElement('script'); s.src='und.js'; s.onload=go; document.head.appendChild(s); } }
if(document.readyState==='loading') document.addEventListener('DOMContentLoaded',start); else start();
})();

/* ---- 0.3.1 standing questions (Andrew 2026-11-04 20:25): each standing question walks a branching tree.
   Trees live in sq/<stem>.js as window.LADDER_SQ[chid] = {kind, start, n:{id:node}, areas?}.
   challenge kind: node {t, c:[{t, why, go:id} | {t, why, win:1} | {t, why, fail:1}]}. Each choice says why it is the
     right or wrong path; a right end finishes it; a wrong path locks it for 6 minutes, then 1 hour, 10 hours,
     4.16 days, ... (each lock ten times the last).
   debate kind: node {t, area:k, c:[{t, cost, faces, go:id}]} or a leaf {t, area:k, end:1}. Every choice is
     supported: it says what the choice costs in the discourse and what it faces. It finishes at a leaf, and every leaf
     lies in one of the debate's last two areas of inquiry.
   Record: sq:<chid> = {fails, until, done, t}. Finishing ticks the question (c:<chid>) on its page.
   The toolbox's "Standing questions" lists the standing questions of every step you have finished (sq/index.js). */
(function(){
'use strict';
const get=(k,d)=>{ try{ const v=JSON.parse(LS.getItem(k)||'null'); return v==null?d:v; }catch(e){ return d; } };
const put=(k,v)=>{ try{ LS.setItem(k,JSON.stringify(v)); }catch(e){} };
const esc=t=>String(t).replace(/&/g,'&amp;').replace(/</g,'&lt;');
const once={};
function script(src,test){ if(test&&test()) return Promise.resolve(true); if(once[src]) return once[src];
  return once[src]=new Promise(res=>{ const s=document.createElement('script'); s.src=src; s.onload=()=>res(true); s.onerror=()=>res(false); document.head.appendChild(s); }); }
function rich(el,t){ el.innerHTML=''; String(t).split('\n').forEach((ln,k)=>{ const d=document.createElement(k?'p':'span'); if(k) d.style.margin='.4em 0 0';
  ln.split(/(\$[^$]+\$)/).forEach(p=>{ if(/^\$[^$]+\$$/.test(p)){ const sp=document.createElement('span'); const x=p.slice(1,-1);
    if(window.katex){ try{ katex.render(x,sp,{throwOnError:false,strict:false}); }catch(e){ sp.textContent=x; } } else sp.textContent=x; d.appendChild(sp); }
    else d.appendChild(document.createTextNode(p)); }); el.appendChild(d); }); }
const stemOf=chid=>{ const tag=String(chid).split('.')[0]; const M=window.LADDER_CARDMAP||{}; for(const s in M) if(M[s][0]===tag) return s;
  const m=tag.match(/^(\d+)([a-z]+\d*)$/); if(m) return 'r'+m[1].padStart(2,'0')+m[2]; const n=tag.match(/^(\d+)·(.+)$/); return n?'r'+n[1].padStart(2,'0')+n[2]:null; };
const trees=stem=>script('sq/has.js',()=>window.LADDER_SQHAS).then(()=>(window.LADDER_SQHAS||[]).includes(stem)?script('sq/'+stem+'.js',null):null).then(()=>window.LADDER_SQ||{});
const LOCK0=6*60*1000;
const lockFor=f=>LOCK0*Math.pow(10,Math.max(0,f-1));
function left(ms){ const m=Math.ceil(ms/60000); if(m<60) return m+' minute'+(m===1?'':'s'); const h=ms/3600000; if(h<48) return (Math.round(h*10)/10)+' hours'; return (Math.round(h/24*100)/100)+' days'; }
/* the walk */
let box=null;
function close(){ if(box){ box.remove(); box=null; document.body.classList.remove('stickopen'); } }
function frame(chid,kind){ close(); box=document.createElement('div'); box.id='stick'; box.className='sqbox'; box.setAttribute('role','dialog'); box.setAttribute('aria-label','standing question '+chid);
  document.body.appendChild(box); document.body.classList.add('stickopen');
  box.innerHTML='<div class="sk-card"><div class="sk-top"><span>standing question '+esc(chid)+(kind?' · '+(kind==='debate'?'a debate':'a path to the answer'):'')+'</span><button type="button" class="sk-x" aria-label="close">×</button></div><div class="sq-body"></div></div>';
  box.querySelector('.sk-x').onclick=close; return box.querySelector('.sq-body'); }
function finish(chid){ const r=get('sq:'+chid,{}); r.done=true; r.t=Date.now(); put('sq:'+chid,r);
  const el=[...document.querySelectorAll('.chq .chid')].find(e=>e.textContent.trim()===chid);
  if(el&&!el.classList.contains('done')&&el.__tick) el.__tick();
  if(window.__barStats) window.__barStats(); }
/* 2026-11-12 (Andrew 21:26Z): every end of a tree offers the way back to the Answering Open Questions list */
function backBtn(to){ const p=document.createElement('p'); p.innerHTML='<button type="button" class="sq-back">Answering Questions</button>'; p.querySelector('.sq-back').onclick=()=>list(); to.appendChild(p); }
function walk(chid,opts){ opts=opts||{}; const stem=opts.stem||stemOf(chid);
  const body=frame(chid); body.innerHTML='<p class="sk-q">Gathering the path…</p>';
  trees(stem).then(T=>{ const tr=T[chid]; if(!tr){ body.innerHTML='<p class="sk-q">This standing question has no branching path yet. You can still work it on paper and tick it on its page.</p>'; return; }
    const top=box.querySelector('.sk-top span'); top.textContent='standing question '+chid+' · '+(tr.kind==='debate'?'a debate':'a path to the answer');
    const rec=get('sq:'+chid,{fails:0});
    if(tr.kind!=='debate'&&rec.until&&rec.until>Date.now()&&!rec.done){ body.innerHTML='<p class="sk-q">This one is resting. It opens again in '+left(rec.until-Date.now())+'. Each wrong path rests it ten times longer than the last; the time is for thinking it through away from the screen.</p>'; backBtn(body); return; }
    const trail=[]; let node=tr.start;
    const show=()=>{ const N=tr.n[node]; body.innerHTML='';
      if(tr.kind==='debate'&&tr.areas&&N.area!=null){ const a=document.createElement('p'); a.className='sk-n'; a.textContent='area of inquiry '+(N.area+1)+' of '+tr.areas.length+': '+tr.areas[N.area]; body.appendChild(a); }
      if(trail.length){ const tl=document.createElement('p'); tl.className='sq-trail'; tl.textContent=trail.map(x=>'› '+x).join(' '); body.appendChild(tl); }
      const q=document.createElement('div'); q.className='sk-q'; rich(q,N.t); body.appendChild(q);
      if(N.end){ const e=document.createElement('p'); e.className='sq-end'; e.textContent=opts.review?'This is the bottom of the debate along this line.':'You have reached the bottom of the debate along this line. The standing question is answered for you: '+(rec.done?'it was already ticked.':'it is ticked on its step.'); body.appendChild(e);
        if(!opts.review) finish(chid); const again=document.createElement('p'); again.innerHTML='<button type="button" class="sk-again">walk another line</button> <button type="button" class="sq-close">close</button> <button type="button" class="sq-back">Answering Open Questions</button>'; body.appendChild(again); again.querySelector('.sq-back').onclick=()=>list();
        again.querySelector('.sk-again').onclick=()=>{ trail.length=0; node=tr.start; show(); }; again.querySelector('.sq-close').onclick=close; return; }
      const oe=document.createElement('div'); oe.className='sk-opts'; body.appendChild(oe);
      const fb=document.createElement('div'); fb.className='sq-fb'; fb.hidden=true; body.appendChild(fb);
      const nx=document.createElement('p'); nx.hidden=true; nx.innerHTML='<button type="button" class="sk-next">go on</button>'; body.appendChild(nx);
      N.c.forEach(c=>{ const b=document.createElement('button'); b.type='button'; b.className='sk-o'; rich(b,c.t);
        b.onclick=()=>{ if(oe.dataset.done) return; oe.dataset.done='1'; oe.querySelectorAll('.sk-o').forEach(x=>x.disabled=true); b.classList.add('picked'); fb.hidden=false; fb.innerHTML='';
          if(tr.kind==='debate'){ b.classList.add('ok');
            const p1=document.createElement('p'); p1.innerHTML='<b>What it costs you.</b> '; const s1=document.createElement('span'); rich(s1,c.cost||''); p1.appendChild(s1);
            const p2=document.createElement('p'); p2.innerHTML='<b>What it faces.</b> '; const s2=document.createElement('span'); rich(s2,c.faces||''); p2.appendChild(s2); fb.append(p1,p2);
            nx.hidden=false; nx.querySelector('.sk-next').onclick=()=>{ trail.push(c.t.replace(/\$/g,'').slice(0,40)); node=c.go; show(); }; return; }
          const w=document.createElement('p'); rich(w,(c.fail?'Not this path. ':'Right. ')+(c.why||'')); fb.appendChild(w);
          if(c.fail){ b.classList.add('no'); if(!opts.review&&!rec.done){ rec.fails=(rec.fails||0)+1; rec.until=Date.now()+lockFor(rec.fails); put('sq:'+chid,rec);
              const l=document.createElement('p'); l.className='sq-end'; l.textContent='The question rests for '+left(lockFor(rec.fails))+'. Next time it opens at the start.'; fb.appendChild(l); backBtn(fb); }
            else { nx.hidden=false; nx.querySelector('.sk-next').textContent='back one'; nx.querySelector('.sk-next').onclick=()=>show(); } return; }
          b.classList.add('ok');
          if(c.win){ const l=document.createElement('p'); l.className='sq-end'; l.textContent=opts.review?'That is the answer.':'That is the answer. The standing question is ticked on its step.'; fb.appendChild(l); if(!opts.review) finish(chid); backBtn(fb); return; }
          nx.hidden=false; nx.querySelector('.sk-next').onclick=()=>{ trail.push(c.t.replace(/\$/g,'').slice(0,40)); node=c.go; show(); }; };
        oe.appendChild(b); }); };
    show(); }); }
/* on a step: a standing question with a tree opens its walk from its label */
function pageHooks(){ const ids=[...document.querySelectorAll('.chq .chid')].filter(e=>!e.closest('#desk')); if(!ids.length) return;
  const stem=(location.pathname.split('/').pop()||'').replace(/\.html$/,''); if(!stem) return;
  const go=()=>trees(stem).then(T=>{ ids.forEach(el=>{ const id=el.textContent.trim(), tr=T[id]; if(!tr) return; const q=el.closest('.chq'); if(!q||q.querySelector('.sqgo')) return;
      const b=document.createElement('button'); b.type='button'; b.className='sqgo'; b.textContent=tr.kind==='debate'?'walk the debate':'walk the path';
      b.onclick=e=>{ e.preventDefault(); e.stopPropagation(); walk(id,{stem}); }; q.appendChild(b);
      /* walked to its end from the toolbox: tick it here */
      if(get('sq:'+id,{}).done&&!el.classList.contains('done')&&el.__tick) el.__tick(); });
      /* 2026-11-12 (Andrew 2026-11-11 18:26Z): with a tree for every question, the block is one button into Answering Open Questions */
      if(!window.LADDER_DESK) new Set(ids.map(el=>el.closest('section.challenge'))).forEach(sec=>{ if(!sec||sec.querySelector('.sq-all')) return; const qs=[...sec.querySelectorAll('.chq')];
        if(!qs.length||!qs.every(q=>{ const c=q.querySelector('.chid'); return c&&T[c.textContent.trim()]; })) return;
        sec.classList.add('sq-reduced'); const p=document.createElement('p'); p.className='sq-allp'; p.innerHTML='<button type="button" class="sq-all">Standing Questions</button>';
        p.querySelector('.sq-all').onclick=e=>{ e.preventDefault(); e.stopPropagation(); list(stem); }; sec.appendChild(p); }); });
  (window.LadderStick?LadderStick.maps():Promise.resolve()).then(go); }
/* toolbox colours */ /* 2026-11-13 (Andrew 09:18Z): Crosswalk and Questions are reached from here, not from the toolbox's own row */
/* ansq */ /* 2026-11-13 (Andrew 12:01Z, 12:02Z): four toggles, each opening its own pane; blue and gold stars fold a rung as the wings do (12:12Z) */
const STARSVG='<svg viewBox="0 0 24 24" width="15" height="15" aria-hidden="true"><path fill="currentColor" d="M12 2l2.9 6.6 7.1.7-5.4 4.8 1.6 7L12 17.4 5.8 21.1l1.6-7L2 9.3l7.1-.7z"/></svg>';
const starred=label=>'<details class="sk-wing sk-star sk-star-blue"><summary aria-label="'+label+', blue star earned: its questions">'+STARSVG+' '+label+'</summary>';
function understand(el){ const P=get('pages:done',{}), M=window.LADMAP||[], U=window.__starUnits?window.__starUnits():null, B=new Set(U?U.blue:[]);
  const stem=(location.pathname.split('/').pop()||'').replace(/\.html$/,''), lab=s=>((window.LADDER_CARDMAP||{})[s]||[s.replace(/^r0*(\d+)/,'$1')])[0];
  const reach=s=>{ if(P[s]) return true; if(window.LadderUnlock&&LadderUnlock.reachedStep&&LadderUnlock.reachedStep(s)) return true; /* allunlock */ try{ const F=window.LadderFV, f=F&&F.furthest&&F.furthest(); if(!f||f.ord==null||!F.placeOf) return false; const pl=F.placeOf(s); return pl!=null&&Math.floor(f.ord/1000)>=pl; }catch(e){ return false; } };
  el.innerHTML='';
  /* this step's own questions, tickable here; folded into a star once the step holds its blue star */
  const src=[...document.querySelectorAll('section.step:not([hidden]) .sayback ol')].filter(o=>!o.closest('#desk,#stick')); const one=src.length?src:[document.querySelector('.wrap .sayback ol, .wrap #qs ol')].filter(Boolean);
  if(one.length){ const done=!!(P[stem]&&P[stem].v), w=document.createElement('div'); w.innerHTML=(done?starred('this step'):'<details class="sk-fl" open><summary>this step</summary>')+'<div class="aq-qs dq"></div></details>';
    const q=w.querySelector('.aq-qs'); one.forEach(o=>{ const c=o.cloneNode(true); c.querySelectorAll('[id]').forEach(e=>e.removeAttribute('id')); q.appendChild(c); });
    const orig=t=>[...document.querySelectorAll('.qid,.id')].find(o=>!o.closest('#desk,#stick')&&o.textContent.trim()===t);
    q.querySelectorAll('.qid,.id').forEach(e=>{ const o=orig(e.textContent.trim()); if(o) e.classList.toggle('done',o.classList.contains('done')); e.style.cursor='pointer';
      e.addEventListener('click',ev=>{ ev.preventDefault(); ev.stopPropagation(); const o=orig(e.textContent.trim()); if(o&&o.__tick){ o.__tick(); e.classList.toggle('done',o.classList.contains('done')); } }); });
    el.appendChild(w.firstChild); }
  /* the index: every step reached, by floor; a rung with its blue star folds into the star, as the wings do */
  const fls=[]; M.forEach(([fl,rungs])=>{ const rs=[]; rungs.forEach(([r,core,annex])=>{ const ss=core.concat(annex).map(x=>x[0]).filter(reach); if(ss.length) rs.push([r,ss]); }); if(rs.length) fls.push([fl,rs]); });
  const li=s=>'<li><a class="aq-step" href="'+s+'.html">'+esc(lab(s))+'</a> <span class="sk-st">'+(P[s]&&P[s].v?'<span class="aq-star">'+STARSVG+'</span> every question cleared':'questions open')+'</span></li>';
  const rung=([r,ss])=>B.has('rung '+r)?'<li class="sk-wingli">'+starred('rung '+r)+'<ul class="sk-list">'+ss.map(li).join('')+'</ul></details></li>':ss.map(li).join('');
  const h=document.createElement('div');
  h.innerHTML=fls.length?'<p class="sk-n">The understanding questions of every step you have reached. Clear every question on a step for its blue star.</p>'
      +fls.map(([fl,rs],i)=>'<details class="sk-fl"'+(i===fls.length-1&&!one.length?' open':'')+'><summary>floor '+fl+'</summary>'+'<ul class="sk-list">'+rs.map(rung).join('')+'</ul></details>').join('')
    :'<p class="sk-n">Nothing is reached yet. Each step’s understanding questions come here as soon as you reach it.</p>';
  while(h.firstChild) el.appendChild(h.firstChild); if(window.LadderSkyAQ) LadderSkyAQ.add(el); /* aqsky */ }
function tools(body,here){ const KEY='ladder:aq', LBL={un:'Understanding',cw:'Crosswalk',ms:'Measuring Stick',sq:'Standing Questions'}, K=['un','cw','ms','sq'];
  let on=[]; try{ on=JSON.parse(localStorage.getItem(KEY)||'[]')||[]; }catch(e){} if(!Array.isArray(on)) on=[]; let cur=here?'sq':(K.find(k=>on.includes(k))||null); /* toggle21: the panes switch, one open at a time */
  const pane={}; K.forEach(k=>{ const d=document.createElement('div'); d.className='aq-pane aq-p-'+k; d.hidden=true; pane[k]=d; });
  while(body.firstChild) pane.sq.appendChild(body.firstChild);
  const bar=document.createElement('p'); bar.className='sk-tools aq-bar'; bar.innerHTML=K.map(k=>'<button type="button" class="aq-b aq-b-'+k+'" data-k="'+k+'" aria-pressed="false">'+LBL[k]+'</button>').join('');
  body.appendChild(bar); K.forEach(k=>body.appendChild(pane[k])); if(window.LadderCrosswalk) K.forEach(k=>LadderCrosswalk.floors(pane[k],k)); /* aqreorg */
  const fill={ un:()=>{ understand(pane.un); if(window.LadderUnwrap) LadderUnwrap.bind(pane.un); }, /* aqunwrap */ cw:()=>{ if(window.LadderCrosswalk) LadderCrosswalk.fill(pane.cw); else if(window.LadderCards) LadderCards.open(pane.cw); }, ms:()=>{ if(window.LadderMeasure&&LadderMeasure.fill) LadderMeasure.fill(pane.ms,close); }, sq:()=>{} }, made={sq:true};
  const set=(k,v)=>{ pane[k].hidden=!v; const b=bar.querySelector('[data-k="'+k+'"]'); b.setAttribute('aria-pressed',String(v)); b.classList.toggle('on',v); if(v&&!made[k]){ made[k]=true; fill[k](); } };
  K.forEach(k=>set(k,k===cur));
  bar.querySelectorAll('.aq-b').forEach(b=>b.onclick=()=>{ const k=b.dataset.k; cur=(k===cur)?null:k; K.forEach(x=>set(x,x===cur)); try{ localStorage.setItem(KEY,JSON.stringify(cur?[cur]:[])); }catch(e){} }); }
/* the toolbox list */
function list(here){ here=typeof here==='string'?here:null; close(); const body=frame('','');
  box.querySelector('.sk-top span').textContent='answering questions'; box.querySelector('.sk-top').dataset.slug='earn stars'; body.innerHTML='<p class="sk-q">Gathering them…</p>';
  Promise.all([window.LadderStick?LadderStick.maps():null,script('sq/index.js',()=>window.LADDER_SQINDEX),/* sqlist */script('sq/titles.js',()=>window.LADDER_SQTITLES).catch(()=>{})]).then(()=>{
    const P=get('pages:done',{}), I=window.LADDER_SQINDEX||{}, M=window.LADMAP||[]; const out=[];
    M.forEach(([fl,rungs])=>rungs.forEach(([r,core,annex])=>core.concat(annex).forEach(([s])=>{ if(((P[s]&&P[s].v)||(window.LadderUnlock&&LadderUnlock.passedStep&&LadderUnlock.passedStep(s)))&&I[s]) out.push([fl,s,I[s],r]); }))); /* allunlock */
    const hq=here&&I[here]&&I[here].length?I[here]:null;
    if(!out.length&&!hq){ body.innerHTML='<p class="sk-q">None yet. A step’s standing questions come here once you have passed its footings; each one walks a branching path, a path to its answer or a debate to the bottom of one line of inquiry.</p>'; tools(body,here); return; }
    const TT=window.LADDER_SQTITLES||{}, U=window.__starUnits?window.__starUnits():null, WG=new Set(U?U.wings:[]);
    const WINGSVG='<svg viewBox="0 0 28 14" width="26" height="13" aria-hidden="true"><path fill="currentColor" d="M13.4 9.2C11 3.6 6.4.9.8.8c1 3 2.4 5 4.4 6.2-1 .5-1.7 1.1-2.2 1.9 1.9.9 3.8 1 5.2.7-.6 1-.8 2-.5 3.2 1.4.4 3.4-.2 5.7-3.6z"/><path fill="currentColor" transform="matrix(-1 0 0 1 28 0)" d="M13.4 9.2C11 3.6 6.4.9.8.8c1 3 2.4 5 4.4 6.2-1 .5-1.7 1.1-2.2 1.9 1.9.9 3.8 1 5.2.7-.6 1-.8 2-.5 3.2 1.4.4 3.4-.2 5.7-3.6z"/></svg>';
    const dn=id=>!!get('sq:'+id,{}).done, qa=x=>esc(x).replace(/"/g,'&quot;');
    const st=id=>{ const r=get('sq:'+id,{}); return r.done?'✓':(r.until&&r.until>Date.now()?'resting '+left(r.until-Date.now()):''); };
    /* a row: the question's number, its two-word title, and the question's opening words folded under the title (tap the title) */
    const row=stem=>([id,kind,txt,has])=>'<li'+(dn(id)?' class="sk-done"':'')+'>'+(has?'<button type="button" class="sk-sit" data-stem="'+stem+'" data-id="'+esc(id)+'">'+esc(id)+'</button>':'<a href="'+stem+'.html#'+esc(id)+'">'+esc(id)+'</a>')
      +(TT[id]?' <button type="button" class="sk-st sk-tt" aria-expanded="false" data-txt="'+qa(TT[id])+'" data-pre="" data-post="'+st(id)+'"></button><span class="sk-st sk-sum" hidden data-txt="'+qa(txt)+'" data-pre="'+(kind==='debate'?'debate · ':'')+'" data-post=""></span>'
        :' <span class="sk-st" data-txt="'+qa(txt)+'" data-pre="'+(kind==='debate'?'debate · ':'')+'" data-post="'+st(id)+'"></span>')+'</li>';
    const byF={}; out.forEach(x=>(byF[x[0]]=byF[x[0]]||[]).push(x)); const fls=Object.keys(byF);
    /* a rung with its wings folds its questions into a wing icon */
    const rungsOf=list=>{ const g=[]; list.forEach(x=>{ const l=g[g.length-1], h=x[2].map(row(x[1])).join(''); if(l&&l.r===x[3]) l.rows+=h; else g.push({r:x[3],rows:h}); });
      return g.map(o=>WG.has('rung '+o.r)?'<li class="sk-wingli"><details class="sk-wing"><summary aria-label="rung '+o.r+', wings earned: its questions"><span class="sk-wi">'+WINGSVG+'</span> rung '+o.r+'</summary><ul class="sk-list">'+o.rows+'</ul></details></li>':o.rows).join(''); };
    body.innerHTML='<p class="sk-n">The standing questions of the steps you have passed. Each walks a branching path. A wrong path on a question with one answer rests it: 6 minutes, then an hour, then 10 hours, each rest ten times the last.</p>'
      +fls.map(f=>'<details class="sk-fl"'+(f===fls[fls.length-1]?' open':'')+'><summary>floor '+f+'</summary><ul class="sk-list">'+rungsOf(byF[f])+'</ul></details>').join('');
    if(hq){ const d=document.createElement('details'); d.className='sk-fl sk-here'; d.open=true;
      d.innerHTML='<summary>this step</summary><ul class="sk-list">'+hq.map(row(here)).join('')+'</ul>';
      body.querySelectorAll('details.sk-fl').forEach(x=>{ x.open=false; }); body.querySelector('.sk-n').after(d); }
    body.querySelectorAll('.sk-st[data-txt]').forEach(e=>{ rich(e,(e.dataset.pre+e.dataset.txt+' '+e.dataset.post).trim()); });
    body.querySelectorAll('.sk-tt').forEach(b=>b.onclick=()=>{ const s=b.nextElementSibling; if(!s) return; s.hidden=!s.hidden; b.setAttribute('aria-expanded',String(!s.hidden)); });
    body.querySelectorAll('.sk-sit').forEach(b=>b.onclick=()=>walk(b.dataset.id,{stem:b.dataset.stem})); tools(body,here); }); }
window.LadderStanding={walk,list,lockFor,stemOf};
const boot=()=>setTimeout(pageHooks,300);
if(document.readyState==='loading') document.addEventListener('DOMContentLoaded',boot); else boot();
})();

/* ---- 0.3.2 how annexes are reached (Andrew 2026-11-04 21:15): the climb runs through the steps, the statistics annex,
   the newsflash and the research front (Andrew 21:31); previous and next skip the subject annexes. A subject annex is reached from the ladder itself
   ("dizzying heights") or from the toolbox's "Annexes": a catalogue by subject, each annex opening once its rung is
   opened, with the next one named ("next annex at 18", or "much higher up the ladder" past the furthest-forward limit).
   On an annex page, previous goes back to the climb and next goes to the subject's next open annex.
   The map is annexes.js, written by tools/annexmap.py from index.html and the pages' links. */
(function(){
'use strict';
const esc=t=>String(t).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/"/g,'&quot;');
const get=(k,d)=>{ try{ const v=JSON.parse(LS.getItem(k)||'null'); return v==null?d:v; }catch(e){ return d; } };
let loading=null;
const data=()=>window.LADDER_ANNEXES?Promise.resolve(window.LADDER_ANNEXES):(loading=loading||new Promise(res=>{ const s=document.createElement('script'); s.src='annexes.js'; s.onload=()=>res(window.LADDER_ANNEXES||null); s.onerror=()=>res(null); document.head.appendChild(s); }));
const page=()=>window.ladderPage?ladderPage():(location.pathname.split('/').pop()||'index').replace(/\.html$/,'');
/* progress: the highest rung opened (at the foot of its page, or measured into) */
/* annexunlock (Andrew 2026-11-14 16:59Z): an annex opens once its rung is passed, whether by climbing, by testing in, or by any
   other way past it. So the highest rung reached is the most any record shows: open:rNN, any page passed or measured (cert:)
   on rung NN, tested in (cert:in:rNN), a floor measured (cert:floorNconcl: all its rungs), footings read (steps:), and the
   furthest footing (inside rung NN = NN; on rung NN's own page = NN-1, as openRungButton marks it). */
/* annexreach (Andrew 2026-11-26 20:30Z: "unlocked only to rung 3 but i have all of floor 1's annexes unlocked"): an annex's own record
   (opened, footings read, passed or measured) and footings read anywhere no longer move the reach, as reachfix (2026-11-15) already ruled
   for the climb; the reach is the furthest footing, a rung opened, a climb page passed or measured, a test-in and a floor measured */
const ANXS=/^r\d\d(phys|chem|bio|comp|eng|econ|logi|crypt|nav|stat|math|logic|mech|elec|strc|cvl|meas|auto|marine|aero|rail|space|inde|chme)\d*$/;
function high(){ const P=get('pages:done',{}); let h=-1; const up=n=>{ if(n>h) h=n; }, rn=s=>{ const m=String(s||'').match(/^r(\d\d)/); return m&&!ANXS.test(String(s))?+m[1]:null; };
  for(const k in P){ if(!(P[k]&&P[k].v)) continue; const m=k.match(/^open:r(\d+)$/); if(m){ up(+m[1]); continue; } const n=rn(k); if(n!=null) up(n); }
  const fl={}; (window.LADMAP||[]).forEach(([f,rungs])=>{ fl[f]=Math.max(-1,...rungs.map(x=>+x[0])); });
  try{ for(let i=0;i<LS.length;i++){ const k=LS.key(i)||''; let m;
    if((m=k.match(/^cert:in:r(\d\d)/))){ if(get(k,null)) up(+m[1]); }
    else if((m=k.match(/^cert:floor(\d+)concl$/))){ if(get(k,null)&&fl[m[1]]!=null) up(fl[m[1]]); }
    else if((m=k.match(/^cert:(.+)$/))){ const n=rn(m[1]); if(n!=null&&get(k,null)) up(n); } } }catch(e){}
  try{ const f=JSON.parse(LS.getItem('ladder:furthest')||'null'), m=f&&f.page&&!ANXS.test(String(f.page))&&String(f.page).match(/^r(\d\d)(.*)$/); if(m) up(m[2]?+m[1]:+m[1]-1); }catch(e){}
  return h; }
/* how far ahead a page may number (Andrew 2026-10-29): r + floor(0.2·(12 + r/6)·6) */
const limit=r=>{ r=Math.max(0,r); return r+Math.floor(0.2*(12+r/6)*6); };
const isOpen=(a,h)=>a[3]<=h;
function nextAt(list,h){ const n=list.find(a=>!isOpen(a,h)); if(!n) return null; return n[3]<=limit(h)?'next annex at '+n[3]:'next annex much higher up the ladder'; }
function subjectOf(D,stem){ for(const k of D.order){ const i=(D.subj[k]||[]).findIndex(a=>a[0]===stem); if(i>=0) return {k,i,list:D.subj[k]}; } return null; }
/* the climb's links: pn() has turned nav.nextrung into .pn rows (top and foot); before that, the nav itself */
/* annextab (Andrew 2026-12-10 18:03Z): "change how the annexes are accessed to only come through the annex tab, doesn't 'swipe'
   back into the ladder proper, swipes between unlocked annexes". On an annex, previous and next (and the footing view's swipe past
   either end, which presses them) walk one row of every unlocked annex in the catalogue's order, subject after subject; at either
   end of that row the button opens the catalogue instead. Nothing on an annex leads back onto the climb. */
function ring(D,P){ const h=high(), out=[];
  D.order.forEach(k=>{ if(k==='now') return; (D.subj[k]||[]).forEach(a=>{ if(isOpen(a,h)||a[0]===P) out.push(Object.assign([...a],{k})); }); });
  return out; }
function relink(D){ const P=page(), sk=D.skip[P], S=subjectOf(D,P), opt=S&&S.k!=='now';
  if(!sk&&!opt) return;
  let prev=null, next=null, lock=null, plock=null;
  if(sk){ prev=sk[0]; next=sk[1]; }
  if(opt){ const R=ring(D,P), i=R.findIndex(a=>a[0]===P), lab=a=>[a[0],a[1]+' · '+a[2].charAt(0).toLowerCase()+a[2].slice(1)];
    const pa=i>0?R[i-1]:null, na=i>=0&&i<R.length-1?R[i+1]:null;
    prev=pa?lab(pa):null; if(!pa) plock='the first annex you have open';
    if(na) next=lab(na); else { const h=high(), rest=[]; D.order.forEach(k=>{ if(k!=='now') (D.subj[k]||[]).forEach(a=>{ if(!isOpen(a,h)) rest.push(a); }); });
      rest.sort((a,b)=>a[3]-b[3]); lock=rest.length?nextAt(rest,h):'the last annex built so far'; } }
  const txt=s=>s==null?null:Array.isArray(s)?s[1]:(D.text[s]||s), href=s=>(Array.isArray(s)?s[0]:s)+'.html';
  const prevT=txt(prev);
  const rows=[...document.querySelectorAll('.pn')];
  if(rows.length){ rows.forEach(n=>{
      const set=(cls,s,t,k)=>{ const old=n.querySelector('.pnb.'+cls); if(!old) return;
        if(s==null&&!t){ return; }
        let el;
        if(s!=null){ el=document.createElement('a'); el.href=href(s); el.innerHTML='<span class="pk">'+k+'</span><span class="pl">'+esc(t)+'</span>'; }
        else { el=document.createElement('button'); el.type='button'; el.innerHTML='<span class="pk">'+k+'</span><span class="pl">'+esc(t)+'</span>'; el.onclick=()=>catalogue(S&&S.k); }
        el.className='pnb '+cls+(s==null?' annexlock':''); old.replaceWith(el); };
      if(prev||sk) set('prev',prev,txt(prev),opt?'← previous annex':'← previous');
      else if(plock) set('prev',null,plock,'☰ annexes');
      if(next||lock) set('next',next,next?txt(next):lock,next?(opt?'next annex →':'next →'):'annexes ☰'); });
    return; }
  const nav=document.querySelector('nav.nextrung'); if(!nav) return;
  const as=[...nav.querySelectorAll('a')], pa=as.find(a=>/←/.test(a.textContent)&&!/index\.html$/.test(a.getAttribute('href')||'')), na=as.find(a=>/→/.test(a.textContent));
  const lockBtn=(el,t)=>{ const b=document.createElement('button'); b.type='button'; b.className='annexlock'; b.textContent=t; b.onclick=()=>catalogue(S&&S.k); el.replaceWith(b); };
  if(pa){ if(prev){ pa.href=href(prev); pa.textContent='← '+prevT; } else if(plock) lockBtn(pa,'☰ '+plock); }
  if(na){ if(next){ na.href=href(next); na.textContent=(opt?'next annex: ':'')+txt(next)+' →'; } else if(lock) lockBtn(na,lock); }
}
/* the toolbox catalogue */
function catalogue(want){ data().then(D=>{ if(!D) return;
  const old=document.getElementById('stick'); if(old) old.remove();
  const box=document.createElement('div'); box.id='stick'; box.setAttribute('role','dialog'); box.setAttribute('aria-label','the annexes'); document.body.appendChild(box); document.body.classList.add('stickopen');
  const h=high(), P=get('pages:done',{}), here=page();
  /* annexlayout (Andrew 2026-11-14 16:32Z): each subject is a button that opens a pane with its list of annexes;
     a subject's button takes a crown once every annex unlocked in it so far is finished */
  const done=a=>!!(P[a[0]]&&P[a[0]].v);
  const subjects=D.order.filter(k=>(D.subj[k]||[]).length);
  const btn=k=>{ const L=D.subj[k], open=L.filter(a=>isOpen(a,h)), nx=nextAt(L,h), crowned=open.length&&open.every(done);
    const cnt=open.length?open.length+' of '+L.length+' open':(nx?'first at '+L.find(a=>!isOpen(a,h))[3]:'') /* annexnum */;
    return '<button type="button" class="ax-b k-'+esc(k)+(crowned?' ax-crowned':'')+(open.length?'':' ax-shut')+'" data-k="'+esc(k)+'" aria-expanded="false">'
      +(crowned?'<span class="ax-crown" aria-label="crown: every unlocked annex finished" title="every unlocked annex finished">\u{1F451}</span>':'')
      +'<span class="ax-name">'+esc(D.names[k])+'</span><span class="ax-cnt">'+esc(cnt)+'</span></button>'; };
  const pane=k=>{ const L=D.subj[k], open=L.filter(a=>isOpen(a,h)), nx=nextAt(L,h);
    return '<div class="ax-pane k-'+esc(k)+'" data-k="'+esc(k)+'" hidden><p class="ax-ph">'+esc(D.names[k])+'</p><ul class="ax-list">'
      +open.map(a=>'<li class="'+(done(a)?'ax-done':'')+(a[0]===here?' ax-here':'')+'"><a href="'+a[0]+'.html"><span class="ax-ad">'+esc(a[1])+'</span><span class="ax-tt">'+esc(a[2])+'</span><span class="ax-tick">'+(done(a)?'✓':'')+'</span></a></li>').join('')
      +'</ul>'+(nx?'<p class="ax-next">'+esc(open.length?nx:nx.replace('next annex','first annex'))+'</p>':'')+'</div>'; };
  box.innerHTML='<div class="sk-card"><div class="sk-top" data-slug="By Subject"><span>the annexes</span><button type="button" class="sk-x" aria-label="close">×</button></div>'
    +'<p class="sk-n sk-n0" hidden></p>'
    +(()=>{ /* engsplit (Andrew 2026-12-10): subjects in groups, engineering and vehicles under their own headings */
        const G=(D.groups||[[null,subjects]]).map(g=>[g[0],g[1].filter(k=>subjects.includes(k))]), seen=new Set(G.flatMap(g=>g[1]));
        const rest=subjects.filter(k=>!seen.has(k)); if(rest.length) G[0][1].push(...rest);
        return G.filter(g=>g[1].length).map(g=>(g[0]?'<p class="ax-gh">'+esc(g[0])+'</p>':'')+'<div class="ax-grid">'+g[1].map(btn).join('')+'</div>').join(''); })()
    +subjects.map(pane).join('')+'</div>';
  { const show=k=>{ box.querySelectorAll('.ax-b').forEach(b=>{ const on=b.dataset.k===k; b.classList.toggle('on',on); b.setAttribute('aria-expanded',on?'true':'false'); });
      box.querySelectorAll('.ax-pane').forEach(p=>{ p.hidden=p.dataset.k!==k; }); };
    box.querySelectorAll('.ax-b').forEach(b=>b.onclick=()=>{ const k=b.classList.contains('on')?null:b.dataset.k; show(k);
      const p=k&&box.querySelector('.ax-pane[data-k="'+k+'"]'); if(p) p.scrollIntoView({behavior:'smooth',block:'start'}); });
    const first=want||(subjects.find(k=>D.subj[k].some(a=>a[0]===here))); if(first) show(first); }
  { const ba=document.querySelector('#desk .dtabs [data-p="base"]'); /* toolbox gear: the Cellar is reached from here */
    if(ba&&!ba.classList.contains('lk-hide')){ const p=document.createElement('p'); p.className='sk-tools'; p.innerHTML='<button type="button" class="sk-cellar">Cellar</button>';
      p.firstChild.onclick=()=>{ box.remove(); document.body.classList.remove('stickopen'); const d=document.getElementById('desk'), b=document.getElementById('deskbtn'); if(b&&!(d&&d.classList.contains('open'))) b.click(); ba.click(); };
      const n=box.querySelector('.sk-n'); if(n) n.parentNode.insertBefore(p,n); } }
  box.querySelector('.sk-x').onclick=()=>{ box.remove(); document.body.classList.remove('stickopen'); };
  box.addEventListener('click',e=>{ if(e.target===box){ box.remove(); document.body.classList.remove('stickopen'); } });
}); }
/* the toolbox button, beside "Dizzying heights" */
function button(){ const dh=document.querySelector('#desk .dheights'); if(!dh) return false; if(document.querySelector('#desk .dannex')) return true;
  const b=document.createElement('button'); b.type='button'; b.className='dannex'; b.textContent='Annexes';
  b.onclick=()=>{ if(window.LadderSide&&LadderSide.on&&LadderSide.on()){ if(LadderSide.toolOff) LadderSide.toolOff(); } else { const x=document.querySelector('#desk .x'); if(x) x.click(); } catalogue(); /* sidepanels */ };
  dh.parentNode.insertBefore(b,dh); return true; }
/* annexlayout: every annex unlocked so far is finished (at least one unlocked) */
function crowned(D){ const h=high(), P=get('pages:done',{}); let any=false;
  for(const k of D.order){ for(const a of (D.subj[k]||[])){ if(!isOpen(a,h)) continue; any=true; if(!(P[a[0]]&&P[a[0]].v)) return false; } } return any; }
window.LadderAnnexes={catalogue,data,high,relink,crowned};
const boot=()=>{ data().then(D=>{ if(D){ relink(D); /* annextab: the footing view's one up / one down read the relinked rows */ setTimeout(()=>{ try{ if(window.LadderFV&&LadderFV.relabel) LadderFV.relabel(); }catch(e){} },0); } }); let n=0; const t=setInterval(()=>{ if(button()||++n>40) clearInterval(t); },150); };
if(document.readyState==='loading') document.addEventListener('DOMContentLoaded',()=>setTimeout(boot,0)); else boot();
})();

/* 0.3.5 (Andrew 21:57, 22:11): the app's index shows the ladder only as far as you have climbed.
   - A row (step, rung, conclusion, annex) shows once you have reached it: your furthest footing is at or past it, its page is passed,
     or you measured into it, its rung or its floor.
   - The step you stand on lists its footings only up to your furthest one.
   - A rung above you shows only its own row, collapsed, with its measuring stick to test in; a floor above you shows only its floor row.
   - The Endless floor waits for rung 30 (LadderSky). The desk (window.LADDER_DESK) always shows everything.
   - Page view (the old compound page) opens only from a row's number; a row's title opens the footing view. */
(function(){
'use strict';
if(window.LADDER_DESK){ document.documentElement.classList.add('lk-ready'); return; }
const J=(k,d)=>{ try{ const v=JSON.parse(LS.getItem(k)||'null'); return v==null?d:v; }catch(e){ return d; } };
const stemOfLi=li=>{ const a=li.querySelector(':scope>.t>a'); const m=a&&(a.getAttribute('href')||'').match(/^([^#.]+)\.html/); return m?m[1]:null; };
function lock(){
  const wrap=document.querySelector('.rungs'); if(!wrap) return;
  const P=J('pages:done',{}), fur=J('ladder:furthest',null), cert=k=>!!J('cert:'+k,null);
  const secs=[...document.querySelectorAll('section.floor, section.rung:not(.sky)')];
  /* climb order: every row in the index, top floor last as built */
  const rows=[]; secs.forEach(s=>s.querySelectorAll(':scope>ol.ladder>li').forEach(li=>rows.push({li,sec:s,stem:stemOfLi(li)})));
  const idx={}; rows.forEach((r,i)=>{ if(r.stem&&!(r.stem in idx)) idx[r.stem]=i; });
  let reach=-1; let furStem=fur&&fur.page?String(fur.page).replace(/\.html$/,''):null;
  if(furStem&&furStem in idx) reach=Math.max(reach,idx[furStem]);
  for(const s in P){ if(P[s]&&P[s].v&&s in idx&&!/^r\d\d(phys|chem|bio|comp|eng|econ|logi|crypt|nav|stat|math|logic|mech|elec|strc|cvl|meas|auto|marine|aero|rail|space|inde|chme)\d*$/.test(s)) reach=Math.max(reach,idx[s]); } /* annexreach: a passed annex shows its own row only */
  let fu=fur; if(reach<0){ reach=rows.findIndex(r=>r.stem&&/^r\d\d[a-z]/.test(r.stem)); /* a new learner stands on the first step, on its first footing */
    const r0=rows[reach], a0=r0&&r0.li.querySelector(':scope>details.flist ol>li a'), h0=a0&&(a0.getAttribute('href')||'').split('#')[1]; if(r0&&h0) fu={page:r0.stem,id:h0}; }
  if(fu!==fur){ furStem=fu.page; }
  const F2=fu;
  /* tested in: floors and rungs measured into, by LADMAP */
  const M=window.LADMAP||[], openRung=new Set(), openFloor=new Set(), rungFloor={};
  M.forEach(([fl,rungs])=>{ if(cert('floor'+fl+'concl')) openFloor.add(fl);
    rungs.forEach(([r,core])=>{ rungFloor[r]=fl; if(core.length&&cert(core[core.length-1])) openRung.add(r); if(cert('in:r'+String(r).padStart(2,'0'))) openRung.add(r); /* 0.3.25: tested in */ }); });
  /* 0.3.23: a rung tested into (open:rNN) is open, and so is its floor */
  const flTouched=new Set(); M.forEach(([fl,rungs])=>{ if(rungs.some(([r])=>openRung.has(r))) flTouched.add(fl); });
  const rungNo=s=>{ const m=s&&s.match(/^r(\d\d)/); return m?+m[1]:null; };
  const floorNo=sec=>{ const f=sec.getAttribute('data-floor'); return f?+f:null; };
  /* the floor each section sits on: floor sections set it, rung sections inherit */
  let curFl=null; const secFl=new Map(); secs.forEach(s=>{ if(s.classList.contains('floor')) curFl=floorNo(s); secFl.set(s,curFl); });
  const reachedFl=new Set(); rows.forEach((r,i)=>{ if(i<=reach) reachedFl.add(secFl.get(r.sec)); });
  /* annexunlock (Andrew 2026-11-14 16:59Z): an annex row shows once its rung is passed by any route (the catalogue's reach),
     and the floor that reach stands on is open */
  const AH=window.LadderAnnexes&&LadderAnnexes.high?LadderAnnexes.high():-1;
  const ANX=/(^|\s)k-(phys|chem|bio|comp|stat|now|econ|logi|eng|crypt|nav|math|logic|mech|elec|strc|cvl|meas|auto|marine|aero|rail|space|inde|chme)(\s|$)/;
  const ANXT=/(^|\s)k-(phys|chem|bio|comp|stat|econ|logi|eng|crypt|nav|math|logic|mech|elec|strc|cvl|meas|auto|marine|aero|rail|space|inde|chme)(\s|$)/;
  const flOpen=fl=>reachedFl.has(fl)||openFloor.has(fl)||flTouched.has(fl)||(AH>=0&&M.some(([f,rs])=>f===fl&&rs.some(([r])=>r<=AH)));
  const rOpen=n=>openRung.has(n)||openFloor.has(rungFloor[n]);
  rows.forEach((r,i)=>{ const li=r.li, fl=secFl.get(r.sec), isFloor=r.sec.classList.contains('floor'), n=rungNo(r.stem);
    const isRungRow=li.classList.contains('k-theory')&&r.sec.querySelector(':scope>ol.ladder>li')===li;
    let show, collapsed=false;
    /* annextab (Andrew 2026-12-10 18:03Z): annexes come only through the Annexes tab, so the index no longer lists them (the research front stays) */
    if(ANXT.test(li.className)) show=false;
    else if(isFloor&&M.length&&!M.some(F=>F[0]===fl)){ show=!!(window.LadderSky&&LadderSky.endless&&LadderSky.endless()); }
    else if(isFloor){ show=true; collapsed=!flOpen(fl); }
    else if(!flOpen(fl)) show=false;
    else if(i<=reach||(n!=null&&rOpen(n))||(r.stem&&(cert(r.stem)||(P[r.stem]&&P[r.stem].v)))) show=true;
    else if(n!=null&&n<=AH&&ANX.test(li.className)) show=true;
    else if(isRungRow){ show=true; collapsed=true; }
    else show=false;
    li.classList.toggle('lk-hide',!show); li.classList.toggle('lk-shut',show&&collapsed);
    /* footings: the step you stand on lists only those you have reached */
    const fl2=li.querySelector(':scope>details.flist'); if(fl2){ const items=[...fl2.querySelectorAll('ol>li')];
      if(show&&r.stem===furStem&&F2&&F2.id&&F2.id!=='top'&&!(n!=null&&rOpen(n))&&!(P[r.stem]&&P[r.stem].v)){ const k=items.findIndex(x=>{ const a=x.querySelector('a'); return a&&(a.getAttribute('href')||'').endsWith('#'+F2.id); });
        items.forEach((x,j)=>x.classList.toggle('lk-hide',F2.id==='end'?false:(k>=0&&j>k)));
        }
      else items.forEach(x=>x.classList.remove('lk-hide')); }
  });
  /* a section with nothing showing goes; a locked row tells you how to open it */
  secs.forEach(s=>{ const any=s.querySelector(':scope>ol.ladder>li:not(.lk-hide)'); s.classList.toggle('lk-hide',!any); });
  document.body.classList.add('lk-on');
}
/* rows: the title opens the footing view; the number opens the page view (the compound page, all its footings open) */
document.addEventListener('click',e=>{ if(window.LADDER_DESK) return; const n=e.target.closest&&e.target.closest('.rungs .ladder li>.n'); if(!n) return;
  const li=n.parentElement; if(li.classList.contains('lk-shut')) return; const a=li.querySelector(':scope>.t>a'); if(!a) return;
  e.preventDefault(); try{ sessionStorage.setItem('fv:want','page'); }catch(x){} location.href=a.getAttribute('href').replace(/#.*$/,''); },true);
document.addEventListener('click',e=>{ if(window.LADDER_DESK) return; const li=e.target.closest&&e.target.closest('.rungs .ladder li.lk-shut'); if(!li) return;
  e.preventDefault(); e.stopPropagation(); if(window.LadderMeasure) LadderMeasure.testIn(li); },true); /* 0.3.23 (Andrew 11:04): tapping a locked rung or floor tests in */
window.LadderLock={lock};
/* 0.3.23 (Andrew 11:04, "the list populates and then compacts"): the list stays hidden until the map is in,
   the rows are locked and the rulers are drawn; then it shows once, already on your furthest footing. */
let shown=false; const reveal=()=>{ if(shown) return; shown=true; document.documentElement.classList.add('lk-ready'); if(window.__climbTo) window.__climbTo(false); };
const settle=()=>{ lock(); const p=window.LadderMeasure?LadderMeasure.indexIcons():null; Promise.resolve(p).catch(()=>{}).then(reveal); };
const go=()=>{ if(!document.querySelector('.rungs')) return; setTimeout(reveal,2500);
  if(window.LADMAP) settle(); else { const s=document.createElement('script'); s.src='ladmap.js'; s.onload=settle; s.onerror=settle; document.head.appendChild(s); } };
if(document.readyState==='loading') document.addEventListener('DOMContentLoaded',go); else go();
})();

/* 0.3.6 (Andrew 22:19): the toolbox opens its tools as you climb. Graph view at 9e (reading and drawing graphs), Techs read at 0b,
   the laundry at 1e, the measuring stick and the standing questions at 0a, Annexes with the first subject annex.
   Record, Quick keys and Share the ladder are always open (and the rest not named stay open). The desk shows everything. */
(function(){
'use strict';
const J=(k,d)=>{ try{ const v=JSON.parse(LS.getItem(k)||'null'); return v==null?d:v; }catch(e){ return d; } };
const SUBJ=/^r\d\d(phys|chem|bio|comp|eng|econ|logi|crypt|nav|stat|math|logic|mech|elec|strc|cvl|meas|auto|marine|aero|rail|space|inde|chme)\d*$/;
let ORD=null;
function order(){ if(ORD) return ORD; const M=window.LADMAP; if(!M) return null; ORD={}; let i=0;
  M.forEach(([fl,rungs])=>{ ORD['floor'+fl]=i++; rungs.forEach(([r,core,annex])=>{ const R='r'+String(r).padStart(2,'0'); ORD[R]=i++;
    core.forEach(([s])=>{ ORD[s]=i++; }); ORD[R+'concl']=i++; annex.forEach(([s])=>{ if(!(s in ORD)) ORD[s]=i++; }); }); ORD['floor'+fl+'concl']=i++; });
  return ORD; }
function pos(stem){ const O=order(); if(!O||!stem) return -1; stem=String(stem).replace(/\.html$/,''); if(stem in O) return O[stem];
  if(/^inf\d/.test(stem)) return 1e9; const m=stem.match(/^r(\d\d)/); if(m){ const R='r'+m[1]; if(R+'concl' in O) return O[R+'concl']; } return -1; }
let fpC=null;
function furthestPos(){ const hereK=(window.ladderPage&&ladderPage())||''; if(fpC&&fpC.v===window.__lsVer&&fpC.h===hereK) return fpC.b; const b=furthestPos0(); fpC={v:window.__lsVer,h:hereK,b}; return b; }
function furthestPos0(){ let best=-1; const f=J('ladder:furthest',null); if(f&&f.page) best=Math.max(best,pos(f.page));
  /* allunlock (Andrew 2026-11-14 17:08Z): testing in, a stick pass, a passed page, footings read and a rung opened each count.
     reachfix (Andrew 2026-11-15 14:10Z): only the furthest footing and a test-in move the reach along the ladder; a passed page, footings read,
     a stick pass, a rung opened or the page you are on reach that step alone (sameStep), so reading rung 8 no longer opens rungs 3-7 */
  try{ for(let i=0;i<LS.length;i++){ const k=LS.key(i); const m=k&&k.match(/^cert:in:(r\d\d)$/); if(m) best=Math.max(best,pos(m[1])); } }catch(e){} /* annexunlock: tested in to rung NN reaches rung NN */
  return best; }
function sameStep(stem){ const P=J('pages:done',{}); if((P[stem]&&P[stem].v)||certOf(stem)) return true; const m=String(stem).match(/^r(\d\d)/); if(m&&P['open:r'+m[1]]&&P['open:r'+m[1]].v&&stem==='r'+m[1]) return true;
  try{ if(LS.getItem('steps:'+stem)!=null) return true; }catch(e){} const here=(window.ladderPage&&ladderPage())||''; return !!here&&here.replace(/\.html$/,'')===stem; }
/* allunlock: a step is reached once the reach is at it, and passed once the reach is beyond it (or it is passed or measured itself) */
const certOf=s=>{ try{ return !!JSON.parse(LS.getItem('cert:'+s)||'null'); }catch(e){ return false; } };
function reachedStep(stem){ if(!stem) return false; if(sameStep(stem)) return true; const p=pos(stem); return p>=0&&furthestPos()>=p; }
function passedStep(stem){ if(!stem) return false; const P=J('pages:done',{}); if(P[stem]&&P[stem].v) return true; if(certOf(stem)) return true; const p=pos(stem); return p>=0&&furthestPos()>p; }
function firstAnnex(){ const O=order(); if(!O) return null; let b=null; for(const s in O) if(SUBJ.test(s)&&(b==null||O[s]<O[b])) b=s; return b; }
function reached(stem){ if(!stem) return true; const p=pos(stem); if(p<0) return true; return furthestPos()>=p; }
const GATES=[['[data-p="graph"]','r09e','reading and drawing graphs (9e)'],['[data-p="moves"]','r00b','0b'],['[data-p="rand"]','r01e','1e'],
  ['.dstick','r00a','0a'],['.dstand','r00a','0a'],['.dannex',()=>firstAnnex(),'the first annex']];
function apply(){ if(window.LADDER_DESK) return; if(!order()){ load(); return; }
  const d=document.getElementById('desk');
  /* annexunlock (Andrew 2026-11-14 16:59Z): the Annexes button also opens once any annex is open by the catalogue's own reach (tested in, measured, passed) */
  const annexOpen=()=>{ const D=window.LADDER_ANNEXES, A=window.LadderAnnexes; if(!D||!A||!A.high) return false; const h=A.high(); return D.order.some(k=>(D.subj[k]||[]).some(a=>a[3]<=h)); };
  GATES.forEach(([sel,stem,say])=>{ const s=typeof stem==='function'?stem():stem; const ok=reached(s)||(sel==='.dannex'&&annexOpen());
    if(d) d.querySelectorAll('.dtabs '+sel).forEach(b=>{ b.classList.toggle('lk-hide',!ok); b.title=ok?'':'opens at '+say; }); });
  /* the index tiles follow the same gates */
  document.querySelectorAll('.tiles a.tile[href="moves.html"]').forEach(a=>a.classList.toggle('lk-hide',!reached('r00b')));
  document.querySelectorAll('.tiles a.tile[href="laundry.html"]').forEach(a=>a.classList.toggle('lk-hide',!reached('r01e')));
  skid();
}
let loading=false; function load(){ if(window.LADMAP){ apply(); return; } if(loading) return; loading=true;
  const s=document.createElement('script'); s.src='ladmap.js'; s.onload=()=>apply(); document.head.appendChild(s); }
/* 0.3.6 (Andrew 22:16): the non-skid key opens tag by tag as you pass steps that carry them (basement and anexact included);
   the floor and theory tags are gone from it */
let pdC=null;
function passed(stem){ if(!pdC||pdC.v!==window.__lsVer) pdC={v:window.__lsVer,P:J('pages:done',{})}; const P=pdC.P; if(P[stem]&&P[stem].v) return true; const p=pos(stem); return p>=0&&p<furthestPos(); }
function skid(){ if(window.LADDER_DESK) return; const key=document.querySelector('.ladderkey'), rungs=document.querySelector('.rungs'); if(!key||!rungs||!order()) return;
  const stemOf=li=>{ const a=li.querySelector(':scope>.t>a'); const m=a&&(a.getAttribute('href')||'').match(/^([^#.]+)\.html/); return m?m[1]:null; };
  const rows=[...rungs.querySelectorAll('.ladder>li')].map(li=>({li,s:stemOf(li)})).filter(r=>r.s&&passed(r.s));
  const has=k=>rows.some(r=>r.li.classList.contains('k-'+k));
  key.querySelectorAll('.legend .tag, .legend .tagbtn').forEach(t=>{ if(t.closest('.gtkey')) return; const k=[...t.classList].find(c=>!/^(tag|tagbtn|off)$/.test(c)); if(!k) return;
    let ok=has(k); if(k==='cert'){ ok=false; try{ for(let i=0;i<LS.length;i++){ if(/^cert:/.test(LS.key(i)||'')){ ok=true; break; } } }catch(e){} ok=ok||passed('floor1concl'); }
    t.classList.toggle('lk-hide',!ok); });
  const bm=key.querySelector('.bmkey'); if(bm) bm.classList.toggle('lk-hide',!rows.some(r=>r.li.querySelector('.bm')));
  const pz=key.querySelector('.pzkey'), PZ=(window.LADDER_SKID||{}).pz;
  if(pz){ if(!PZ){ if(skid.ld){ pz.classList.add('lk-hide'); } else { skid.ld=1; const s=document.createElement('script'); s.src='skid.js'; s.onload=()=>skid(); document.head.appendChild(s); pz.classList.add('lk-hide'); } }
    else pz.classList.toggle('lk-hide',!PZ.some(passed)); }
  const gt=key.querySelector('.gtkey'); if(gt){ const ok=pos('r16a')>=0&&furthestPos()>=pos('r16a'); gt.classList.toggle('lk-hide',!ok); if(ok) gt.hidden=false; }
  key.querySelectorAll('.legend').forEach(l=>{ const vis=[...l.children].some(c=>!c.classList.contains('lk-hide')&&!c.hidden&&getComputedStyle(c).display!=='none'); if(l.querySelector('.tag,.tagbtn,.bmkey,.pzkey,.gtkey')) l.classList.toggle('lk-hide',!vis); });
}
window.LadderUnlock={reached,apply,pos,firstAnnex,skid,passed,reachedStep,passedStep,ready:()=>!!order(),load:()=>{ if(!order()) load(); }};
const go=()=>{ apply(); const d=document.getElementById('desk'); if(d) new MutationObserver(()=>{ clearTimeout(go.t); go.t=setTimeout(apply,30); }).observe(d.querySelector('.dtabs')||d,{childList:true}); };
if(document.readyState==='loading') document.addEventListener('DOMContentLoaded',go); else setTimeout(go,0);
})();

/* 0.3.6 (Andrew 22:16): the first time the ladder opens, it opens on a footing that is the ladder's instruction (start.html, the
   Ladder mark at its head), then "how to read the ladder" (intro.html), then the logic floor (floor1.html), and from there the
   dizzying heights index. LS 'ladder:started' = 'start' while that walk is on, 'done' after. */
(function(){
'use strict';
if(window.LADDER_DESK) return;
const pg=(window.ladderPage&&ladderPage())||'';
let st=null; try{ st=LS.getItem('ladder:started'); }catch(e){}
/* 0.3.14: the walk counts as on while nothing past floor 1 has been climbed, even if the 'start' mark was lost */
if(st!=='done'){ try{ const f=JSON.parse(LS.getItem('ladder:furthest')||'null'); const P=JSON.parse(LS.getItem('pages:done')||'{}')||{};
  const early=!f||!f.page||/^(start|intro|floor1)$/.test(String(f.page).replace(/\.html$/,'')); if(early&&!Object.keys(P).some(k=>P[k]&&P[k].v)) st='start'; }catch(e){} }
const go=()=>{
  if(pg==='start'){ try{ if(st!=='done') LS.setItem('ladder:started','start'); }catch(e){}
    const m=document.querySelector('.startmark'); if(m&&window.ICON_L_HTML) m.innerHTML=window.ICON_L_HTML;
    setTimeout(()=>{ if(window.LadderFV&&LadderFV.goId&&!location.hash) LadderFV.goId('start'); },120); }
  if(pg==='floor1'&&st==='start'){ document.querySelectorAll('.pn a.pnb.next, header.top .home a, nav.nextrung a').forEach(a=>{ if(/→/.test(a.textContent)&&/r00\.html/.test(a.getAttribute('href')||'')){
      a.setAttribute('href','index.html'); if(a.classList.contains('pnb')){ const l=a.querySelector('.pl,.pt,span:last-child'); if(l&&l!==a) l.textContent='the dizzying heights'; else a.textContent='next → the dizzying heights'; } else a.textContent='next: the dizzying heights →';
      a.addEventListener('click',e=>{ e.preventDefault(); try{ LS.setItem('ladder:started','done'); }catch(x){} if(window.LadderFV&&LadderFV.heights) LadderFV.heights(); else location.href='index.html'; }); } }); }
};
/* 0.3.14: the floor's next rows can be rebuilt after us (annex relinking), so the first-run turn is also caught at the click */
if(pg==='floor1'&&st==='start') document.addEventListener('click',e=>{ const a=e.target.closest&&e.target.closest('a[href]'); if(!a||!/^r00\.html(#|$)/.test(a.getAttribute('href')||'')||!/→/.test(a.textContent)) return;
  e.preventDefault(); e.stopPropagation(); try{ LS.setItem('ladder:started','done'); }catch(x){} if(window.LadderFV&&LadderFV.heights) LadderFV.heights(); else location.href='index.html'; },true);
const run=()=>{ go(); setTimeout(go,600); setTimeout(go,1600); };
if(document.readyState==='loading') document.addEventListener('DOMContentLoaded',()=>setTimeout(run,0)); else setTimeout(run,0);
})();

/* ---- final pass in colour (Andrew 2026-11-05 00:16): in a final-pass paragraph (p.fp: one he has re-edited, so the colouring
   follows his edits up the ladder) the ink stays the page's own, but objects (names, sets, collections) read a shade cooler and
   statements (functions, techniques, axioms) a shade warmer. Named moves come from kinds.js (tools/kindnames.py); the rest is
   a short word list. The toolbox's "Kinds in colour" turns it off and on (LS ladder:kinds = 'off'). */
(function(){
'use strict';
const OBJ=['name','names','letter','letters','set','sets','subset','subsets','collection','collections','member','members','object','objects','thing','things','number','numbers','pair','pairs','list','lists','element','elements','symbol','symbols','mark','marks','series','arrangement','arrangements','value','values','point','points','variable','variables'];
const ST=['statement','statements','claim','claims','axiom','axioms','technique','techniques','tech','techs','function','functions','rule','rules','operator','operators','principle','principles','law','laws','line','lines','proof','proofs','equation','equations','sentence','sentences','theorem','theorems','definition','definitions','predicate','predicates','move','moves','argument','arguments'];
const esc=s=>s.replace(/[.*+?^${}()|[\]\\]/g,'\\$&');
let RX=null, KIND=null;
function build(){ const N=window.LADDER_KINDNAMES||{s:[],o:[]}; KIND=new Map();
  N.s.forEach(n=>KIND.set(n.toLowerCase(),'s')); N.o.forEach(n=>{ if(!KIND.has(n.toLowerCase())) KIND.set(n.toLowerCase(),'o'); });
  OBJ.forEach(w=>{ if(!KIND.has(w)) KIND.set(w,'o'); }); ST.forEach(w=>{ if(!KIND.has(w)) KIND.set(w,'s'); });
  const all=[...KIND.keys()].sort((a,b)=>b.length-a.length).map(esc);
  RX=new RegExp('(^|[^\\p{L}\\p{N}-])('+all.join('|')+')(?![\\p{L}\\p{N}-])','giu'); }
function paint(p){ if(p.dataset.kinds) return; p.dataset.kinds='1';
  const walk=[]; const tw=document.createTreeWalker(p,NodeFilter.SHOW_TEXT,{acceptNode:n=>n.parentElement&&n.parentElement.closest('button,.pa,.katex,code,.kw-o,.kw-s')?NodeFilter.FILTER_REJECT:NodeFilter.FILTER_ACCEPT});
  while(tw.nextNode()) walk.push(tw.currentNode);
  walk.forEach(t=>{ const s=t.textContent; RX.lastIndex=0; if(!RX.test(s)) return; RX.lastIndex=0;
    const f=document.createDocumentFragment(); let last=0, m;
    while((m=RX.exec(s))){ const st=m.index+m[1].length, w=m[2]; if(st>last) f.appendChild(document.createTextNode(s.slice(last,st)));
      const sp=document.createElement('span'); sp.className=KIND.get(w.toLowerCase())==='s'?'kw-s':'kw-o'; sp.textContent=w; f.appendChild(sp); last=st+w.length; }
    if(last<s.length) f.appendChild(document.createTextNode(s.slice(last))); t.replaceWith(f); }); }
const off=()=>false; /* 0.3.33 (Andrew 11:45): kinds in colour always on, no toggle */
function apply(){ document.body.classList.toggle('kinds-off',off()); const ps=document.querySelectorAll('p.fp, p.pedited'); if(!ps.length||off()) return;
  const go=()=>{ if(!RX) build(); ps.forEach(paint); };
  if(window.LADDER_KINDNAMES) go(); else { const s=document.createElement('script'); s.src='kinds.js'; s.onload=s.onerror=go; document.head.appendChild(s); } }
function button(){ return true; }
function buttonOld(){ const dh=document.querySelector('#desk .dheights'); if(!dh) return false; let b=document.querySelector('#desk .dkinds'); if(b) return true;
  b=document.createElement('button'); b.type='button'; b.className='dkinds';
  const lab=()=>{ b.textContent='Kinds in Colour: '+(off()?'Off':'On'); }; lab();
  b.onclick=()=>{ try{ LS.setItem('ladder:kinds',off()?'on':'off'); }catch(e){} lab(); apply(); };
  dh.parentNode.insertBefore(b,dh.nextSibling); return true; }
window.LadderKinds={apply};
const boot=()=>{ setTimeout(apply,200); let n=0; const t=setInterval(()=>{ if(button()||++n>40) clearInterval(t); },150); };
if(document.readyState==='loading') document.addEventListener('DOMContentLoaded',boot); else boot();
})();

/* 0.3.47 (Andrew 22:27 "the wrap for step tags falls into the step address"): on the index, a row's tags keep to the room
   right of its number; when they need more than one line they wrap downward there, and when even one tag will not fit
   beside the number, the tags drop under it. */
(function(){
  if(!document.querySelector('.rungs')) return;
  function fit(){ document.querySelectorAll('.rungs .ladder>li>.tb:not([hidden])').forEach(tb=>{ const li=tb.parentElement, n=li.querySelector(':scope>.n'); if(!n||!li.offsetParent) return;
    tb.classList.remove('tbdown'); li.classList.remove('tbd'); tb.style.maxWidth='';
    const side=parseFloat(getComputedStyle(li).gridTemplateColumns)||0; if(!side) return;
    const room=Math.floor(side-n.getBoundingClientRect().width-4);
    const widest=Math.max(0,...[...tb.children].map(k=>k.getBoundingClientRect().width));
    const total=[...tb.children].reduce((w,k)=>w+k.getBoundingClientRect().width+4,-4);
    if(widest>room||total>room){ tb.classList.add('tbdown'); li.classList.add('tbd'); tb.style.maxWidth=Math.floor(side)+'px'; } else tb.style.maxWidth=room+'px'; }); }
  let q=0; const soon=()=>{ cancelAnimationFrame(q); q=requestAnimationFrame(fit); };
  addEventListener('resize',soon); document.addEventListener('toggle',soon,true); document.addEventListener('click',()=>setTimeout(soon,30),true);
  const go=()=>{ fit(); setTimeout(fit,400); setTimeout(fit,1500); setTimeout(fit,3000); };
  if(document.readyState==='complete') go(); else addEventListener('load',go);
  window.LadderFitTags=fit;
})();

/* ---- Phase G (Andrew 2026-11-09 16:26, 16:29): swipe screens. In the footing view on floor 1 (rungs 0-7, their annexes and the
   floor 1 pages) a footing is a row of screens: one paragraph, one slide deck or one graphic object (picture, line block, table,
   column) to a screen, the footing's question last. A displayed equation line, a block's key or a caption rides with the screen
   before it. Swipe left (or →, or the ▶ button) advances along the row; at the end of the row it climbs to the next footing, so
   one gesture walks the whole ladder. Swipe right (or ←, ◀) returns; before the first screen it goes back to the previous
   footing's last screen. Up and down keep their job: footings, steps, rungs and floors. The desk (page view) is untouched.
   A paragraph or a deck marked data-collapsed (the desk's "collapse", or a paragraph emptied on the desk) keeps its screen as a
   stub with its address, so the chain never renumbers; a tap opens it for this visit. */
(function(){
'use strict';
if(window.LADDER_DESK) return;
const PAGES=window.LADDER_SWIPE_PAGES||/^(r\d\d|floor\d|inf|intro$|dbt)/; /* todo16: how to read the ladder too */ /* the nook too (Andrew 2026-11-23 17:49Z) */ /* Phase G floor 8: all rungs and the Endless floor */
const ADVANCE_ON_SWIPE_LEFT=true; /* finger moves left = the row moves on, as pages turn; flip for the other reading */
const pg=()=>window.ladderPage?ladderPage():'';
const ATTACH=/(^|\s)(eqline|eqline-words|brkkey|eyebrow|lbl|cap|lp|lv|first|dividend|tablewrap-cap|gname)(\s|$)/;
const texbox=el=>!!(el&&el.matches&&(el.matches('pre,.eqline,.eqline-words,.lines,.texline,.katex-display')||el.querySelector('.katex-display,pre')));
/* Andrew 2026-11-20 06:44Z: a screen with nothing on it vanishes; a heading alone is nothing */
const SWHEAD='h1,h2,h3,h4,.tags,.eyebrow,.sthead,.fr,script,style,template';
const swFull=x=>!x.hidden&&!x.matches(SWHEAD)&&(!!x.textContent.replace(/\s+/g,'')||x.matches('img,svg,canvas,video,iframe,figure,.pic,.slides,[data-tex],[data-tex-inline],table,input,hr')||!!x.querySelector('img,svg,canvas,video,iframe,[data-tex],[data-tex-inline],table,input,button'));
const swDrop=list=>list.filter(sc=>sc.some(swFull));
let screens=[], k=0, on=false, bar=null, L=null, R=null, posEl=null, dots=null, step=null;
const folded=el=>el.hasAttribute('data-collapsed')||(el.matches('p[data-pid]')&&!el.textContent.replace(/\s+/g,'').replace(/^[\d\w.·]{1,16}$/,'').length); /* 2026-11-14: only an address alone is empty; a sentence with no comma (5.0.9) was being read as one */
function clear(){ document.querySelectorAll('.brk.sw-rows').forEach(b=>{ if(!b.closest('.fvghost')) b.classList.remove('sw-rows','sw-has'); }); document.querySelectorAll('[data-sw]').forEach(x=>{ if(x.closest('.fvghost')) return; /* the outgoing footing keeps its screen while it leaves */ x.removeAttribute('data-sw'); x.classList.remove('sw-on','sw-open','sw-stub'); }); screens=[]; }
/* slidex */ /* Andrew 2026-11-13 11:01Z: a deck's slides become screens of the footing: no second set of buttons, no deck heading */
function expand(root){ [...root.querySelectorAll(':scope>.slides:not([data-sx]):not([data-collapsed])')].forEach(deck=>{ try{
    const A=(window.__steppers||[]).find(a=>a.container===deck); if(!A) return; const n=deck.querySelectorAll('.dots i').length; if(!n) return;
    const live=deck.querySelector(':scope>.slide'); if(!live) return; const at=A.i; let ref=deck; const made=[];
    for(let j=0;j<n;j++){ A.show(j); const w=document.createElement('section'); w.className='slides sx'; w.setAttribute('data-sx',deck.id||'');
      const c=live.cloneNode(true); c.querySelectorAll('.new').forEach(x=>x.classList.remove('new')); c.querySelectorAll('[id]').forEach(x=>x.removeAttribute('id')); w.appendChild(c); made.push(w); }
    A.show(at); made.forEach(w=>{ ref.parentNode.insertBefore(w,ref.nextSibling); ref=w; }); deck.setAttribute('data-sx','src'); deck.hidden=true;
  }catch(_){} }); }
/* ---- smaller chunks (Andrew 2026-11-14 17:40Z: "clear up the summaries and conclusions so they're broken into smaller more readable
   chunks"). On a rung's or a floor's summary and conclusion the whole page is one footing, and its header (title and summary) used to
   stand above every screen. Now the header's paragraphs are screens too, the title riding with the first; a conclusion's body gives
   one screen to each block; a heading rides with the screen after it. A long paragraph is shown a few sentences at a time, and a long
   list a few items at a time. The wording, the paragraph and its address never change: the paragraph is only shown in parts. */
const CHUNKPAGE=/^(r\d\d|floor\d)(concl)?$/;
const CW=60, CMAX=75; /* words: a paragraph over CMAX is shown in parts of about CW */
const words=t=>(String(t).match(/\S+/g)||[]).length;
const SENT=/[.!?][”’")\]]?\s+(?=[A-Z0-9“‘"(¬∀∃])/g;
function sentences(p){ /* the paragraph's child nodes cut into sentences; a cut falls only in plain text at the paragraph's own level */
  const out=[[]]; [...p.childNodes].forEach(n=>{
    if(n.nodeType!==3){ out[out.length-1].push(n); return; }
    let t=n; SENT.lastIndex=0; let m, from=0; const s=n.nodeValue; const cuts=[];
    while((m=SENT.exec(s))) cuts.push(m.index+m[0].length);
    let off=0; cuts.forEach(c=>{ const r=t.splitText(c-off); out[out.length-1].push(t); out.push([]); t=r; off=c; });
    out[out.length-1].push(t); });
  return out.filter(a=>a.some(n=>n.nodeType!==3||n.nodeValue.trim())); }
function groups(units,size,max){ /* consecutive units into about-equal parts, none much over size */
  const w=units.map(size), all=w.reduce((a,b)=>a+b,0); if(all<=max||units.length<2) return null;
  const n=Math.min(units.length,Math.ceil(all/CW)), per=all/n, out=[[]]; let acc=0;
  units.forEach((u,i)=>{ if(out[out.length-1].length&&out.length<n&&acc+w[i]/2>per*out.length) out.push([]); out[out.length-1].push(u); acc+=w[i]; });
  return out.length>1?out:null; }
function chunkP(p){ if(p.dataset.swc) return p.dataset.swc==='1'?[...p.querySelectorAll(':scope>.swc')]:null;
  p.dataset.swc='0'; if(words(p.textContent)<=CMAX||p.querySelector('.katex-display,pre,.eqline')) return null;
  const g=groups(sentences(p),s=>words(s.map(n=>n.textContent).join('')),CMAX); if(!g) return null;
  const spans=g.map(ss=>{ const sp=document.createElement('span'); sp.className='swc'; const nodes=ss.flat(); nodes[0].parentNode.insertBefore(sp,nodes[0]); nodes.forEach(n=>sp.appendChild(n)); return sp; });
  /* the space that closed a sentence stays inside its part; the address and the paragraph's buttons ride with the last part */
  p.dataset.swc='1'; p.classList.add('sw-split'); return spans; }
const LISTS=new WeakMap();
function chunkList(ul){ if(ul.dataset.swc) return ul.dataset.swc==='1'?LISTS.get(ul)||null:null; ul.dataset.swc='0';
  const lis=[...ul.children].filter(x=>x.matches('li')); if(lis.length<4) return null;
  const g=groups(lis,li=>words(li.textContent)+8,CMAX); if(!g) return null;
  /* a part is the items themselves, marked by their first: data-sw goes on each item of a part */
  ul.dataset.swc='1'; ul.classList.add('sw-split'); LISTS.set(ul,g); return g; }
/* fit (Andrew 2026-11-20 08:26Z: no slide needs a scroll). Each screen is measured once it is built; one taller than the room between the
   title and the screen arrows is cut: a paragraph (or a part of one) into fewer sentences a screen, a table into fewer rows (its head row
   stays on every part), a list into fewer items. What cannot be cut (a picture, a TeX box) is left as it is. */
const FITROOM=()=>Math.max(260,window.innerHeight-340);
const tall=el=>{ const r=el.getBoundingClientRect(); const cs=getComputedStyle(el); return r.height+(parseFloat(cs.marginTop)||0)+(parseFloat(cs.marginBottom)||0); };
function cutBy(units,hs,room){ const out=[[]]; let acc=0; units.forEach((u,i)=>{ if(out[out.length-1].length&&acc+hs[i]>room){ out.push([]); acc=0; } out[out.length-1].push(u); acc+=hs[i]; }); return out.length>1?out:null; }
function splitText(el,n){ /* el's sentences into n parts, each wrapped in span.swc; el is a paragraph or a part of one */
  const ss=sentences(el); if(ss.length<2) return null; n=Math.min(n,ss.length); const w=ss.map(s=>words(s.map(x=>x.textContent).join(''))||1), all=w.reduce((a,b)=>a+b,0), per=all/n, g=[[]]; let acc=0;
  ss.forEach((s,i)=>{ if(g[g.length-1].length&&g.length<n&&acc+w[i]/2>per*g.length) g.push([]); g[g.length-1].push(s); acc+=w[i]; }); if(g.length<2) return null;
  const spans=g.map(gs=>{ const sp=document.createElement('span'); sp.className='swc'; const nodes=gs.flat(); nodes[0].parentNode.insertBefore(sp,nodes[0]); nodes.forEach(x=>sp.appendChild(x)); return sp; });
  el.classList.add('sw-split'); return spans; }
/* a proof row or a TeX line wider than the screen is set smaller until it fits (not below 70%), so it never scrolls sideways or down inside its box */
function fitWide(root){ root.querySelectorAll('.rows .row .m, .eqbox').forEach(m=>{ if(m.closest('.rl,.rl-off,[hidden]')||!m.getClientRects().length) return; if(m.dataset.fw===String(m.clientWidth)&&m.scrollWidth<=m.clientWidth+1) return; /* measured again once the fonts have loaded */
  m.style.fontSize=''; const k=m.clientWidth/Math.max(1,m.scrollWidth); if(k<0.995) { const base=parseFloat(getComputedStyle(m).fontSize)/Math.max(1,parseFloat(getComputedStyle(m.parentElement).fontSize)); m.style.fontSize=(base*Math.max(0.7,k*0.97)).toFixed(3)+'em'; 
    /* still too wide at the smallest size: a line that is mostly words may wrap between its words */
    if(m.scrollWidth>m.clientWidth+2&&m.querySelector('.katex .mord.text')){ m.classList.add('fwrap'); m.style.fontSize=''; m.querySelectorAll('.katex .mord.text').forEach(t=>{ const w=document.createTreeWalker(t,NodeFilter.SHOW_TEXT); let n; while((n=w.nextNode())) if(n.nodeValue.includes('\u00a0')) n.nodeValue=n.nodeValue.replace(/\u00a0/g,' '); }); } } m.dataset.fw=String(m.clientWidth); }); }
function fitScreens(list){ const room=FITROOM(), had=document.body.classList.contains('sw'); document.body.classList.remove('sw'); const out=[];
  try{ try{ stackTables(); }catch(_){} /* a table too wide for the screen stacks into cards now that it can be measured */
    list.forEach(sc=>sc.forEach(el=>{ try{ fitWide(el.parentElement||el); }catch(_){} }));
    list.forEach(sc=>{ let parts=[sc]; const room=FITROOM()-(sc.some(x=>x.closest&&x.closest('header.top'))?90:0); /* a screen that carries the page's title has less room */
    for(let pass=0;pass<3;pass++){ const next=[]; let cut=false;
      parts.forEach(s=>{ const hs=s.map(tall), h=hs.reduce((a,b)=>a+b,0); if(h<=room){ next.push(s); return; }
        let bi=0; hs.forEach((x,i)=>{ if(x>hs[bi]) bi=i; }); const e=s[bi], rest=h-hs[bi], left=s.slice(0,bi), right=s.slice(bi+1); let pieces=null;
        if(e.matches('p,span.swc')&&!e.querySelector('pre,.eqline,table,img,svg')){ const sp=splitText(e,Math.ceil(hs[bi]/Math.max(120,room-rest))); if(sp) pieces=sp.map(x=>[x]); }
        else if(e.matches('table')){ const trs=[...e.querySelectorAll('tr')], head=trs.filter(r=>r.querySelector('th')&&!r.querySelector('td')).slice(0,1), body=trs.filter(r=>!head.includes(r));
          const hh=head.reduce((a,r)=>a+tall(r),0), g=cutBy(body,body.map(tall),Math.max(120,room-rest-hh)); if(g){ e.classList.add('sw-split'); pieces=g; } }
        else if(e.matches('ul,ol')){ const lis=[...e.children].filter(x=>x.matches('li')), g=cutBy(lis,lis.map(tall),Math.max(120,room-rest)); if(g){ e.classList.add('sw-split'); pieces=g; } }
        else if(e.matches('div')&&e.querySelector(':scope>table')){ const t=e.querySelector(':scope>table'), trs=[...t.querySelectorAll('tr')], head=trs.filter(r=>r.querySelector('th')&&!r.querySelector('td')).slice(0,1), body=trs.filter(r=>!head.includes(r));
          const hh=head.reduce((a,r)=>a+tall(r),0), g=cutBy(body,body.map(tall),Math.max(120,room-rest-hh)); if(g){ e.classList.add('sw-split'); t.classList.add('sw-split'); pieces=g; } }
        /* any other box of several parts (a claim, a box of lines): its parts, a few to a screen; the box is drawn round the part showing */
        else if(!e.matches('table,figure,svg,img,canvas,.pic,.slides,.rl,.rl-host,pre,.katex-display,[data-tex]')){ const kids=[...e.children].filter(x=>!x.matches('script,style,template')&&x.getClientRects().length);
          if(kids.length>1){ const g=cutBy(kids,kids.map(tall),Math.max(120,room-rest)); if(g){ e.classList.add('sw-split'); pieces=g; } } }
        /* a drawing taller than the room is drawn smaller, keeping its shape */
        if(!pieces&&e.matches('svg,img,figure')&&!e.closest('.rl')){ const g=e.matches('figure')?e.querySelector(':scope>svg,:scope>img'):e; if(g&&!g.dataset.fitH){ g.dataset.fitH='1'; g.style.maxHeight=Math.max(200,room-rest)+'px'; g.style.width='auto'; g.style.maxWidth='100%'; next.push(s); cut=true; return; } }
        /* what cannot be cut is given a screen of its own, apart from what stood with it */
        if(!pieces&&s.length>1){ const g=cutBy(s,hs,room); if(g){ g.forEach(x=>next.push(x)); cut=true; return; } }
        if(!pieces){ next.push(s); return; } cut=true;
        pieces.forEach((pc,i)=>next.push((i===0?left:[]).concat(pc,i===pieces.length-1?right:[]))); });
      parts=next; if(!cut) break; }
    out.push(...parts); }); }
  finally{ if(had) document.body.classList.add('sw'); }
  return out; }
function buildChunks(els){
  const hdr=els.find(e=>e.matches&&e.matches('header.top')); const items=[], lead=[];
  const add=el=>{ if(el.hidden||el.matches('script,style,template,nav,.pn,.home,.stnext')) return;
    if(el.matches('p[data-pid]')&&folded(el)){ return; }
    if(el.matches('h1,.tags,h2,h3,h4,.eyebrow,.fr,.sthead')){ lead.push(el); return; } /* a heading rides with the screen after it */
    if(el.matches('.cl-body')){ if(getComputedStyle(el).display==='none') return; [...el.children].forEach(add); return; }
    if(el.matches('aside')&&!el.hasAttribute('data-collapsed')&&el.children.length>1){ el.classList.add('sw-split'); [...el.children].forEach(add); return; } /* Andrew 2026-11-20 08:26Z: an "Anexact, yet rigorous" box is a series of slides */
    if(el.matches('.cl-lock')&&getComputedStyle(el).display==='none') return;
    if(el.matches('.brk.brk-check')){ const rows=[...el.querySelectorAll(':scope>.rows>.row')]; if(rows.length>1){ el.classList.add('sw-rows'); rows.forEach(r=>{ items.push(lead.splice(0).concat([r])); }); return; } }
    if(ATTACH.test(el.className||'')&&items.length&&!(texbox(el)&&items[items.length-1].some(texbox))&&!lead.length){ items[items.length-1].push(el); return; }
    const parts=el.matches('p')?chunkP(el):el.matches('ul')?chunkList(el):null;
    if(parts){ parts.forEach((x,i)=>items.push((i?[]:lead.splice(0)).concat(Array.isArray(x)?x:[x]))); return; }
    items.push(lead.splice(0).concat([el])); };
  if(hdr){ hdr.classList.add('sw-hdr'); [...hdr.children].forEach(add); }
  if(step){ expand(step); [...step.children].forEach(add); }
  if(lead.length){ if(items.length) items[items.length-1].push(...lead); else items.push(lead.splice(0)); }
  els.forEach(e=>{ if(e!==step&&e!==hdr&&e.matches&&e.matches('section,figure,.slides,.pic')&&!e.matches('nav,.pn')) items.push([e]); });
  screens=swDrop(fitScreens(items));
  screens.forEach((s,i)=>s.forEach(x=>{ x.setAttribute('data-sw',i); if(folded(x)){ x.classList.add('sw-stub'); if(!x.dataset.addr) x.dataset.addr=x.matches('.slides')?'slides':x.matches('.pic')?'picture':x.matches('pre')?'lines':x.matches('.sayback')?'question':'·'; } })); }
function build(els){ clear(); step=els.find(e=>e.matches&&e.matches('section.step')); if(!step){ if(els.some(e=>e.matches&&e.matches('header.top'))) buildChunks(els); return; } /* Andrew 2026-11-20: a page's opening (title and summary, no step) is screens too, so it never scrolls */ if(CHUNKPAGE.test(pg())&&els.length&&els[0]&&els.some(e=>e.matches&&e.matches('header.top'))){ buildChunks(els); return; } expand(step);
  let pend=[]; const pairs=[]; /* the nook (Andrew 2026-11-23 17:49Z): a layer's name rides with the screen after it */
  const put=ch=>{ if(ch.matches('.dbtstep>.layer')){ pend.push(ch); return; } const n0=screens.length; put0(ch); if(pend.length&&screens.length>n0){ pairs.push([pend,screens[n0][0]]); pend=[]; } };
  const put0=ch=>{ if(ch.matches('h2,.sthead,.stnext,script,style,template')||ch.hidden) return; if(ch.matches('p[data-pid]')&&folded(ch)) return;
    /* Andrew 2026-11-20 08:26Z: an "Anexact, yet rigorous" box is a series of slides. Its heading rides with its first part, each part is a screen,
       and the box is drawn round whichever part is showing (.sw-split hides the box on the other screens) */
    if(ch.matches('aside')&&!ch.hasAttribute('data-collapsed')&&ch.children.length>1){ let hold=[];
      [...ch.children].forEach(x=>{ if(x.matches('.eyebrow,h3,h4')){ hold.push(x); return; } const n=screens.length; put(x);
        if(hold.length){ if(screens.length>n) screens[n].unshift(...hold); else if(screens.length) screens[screens.length-1].push(...hold); else screens.push(hold.slice()); hold=[]; } });
      if(hold.length){ if(screens.length) screens[screens.length-1].push(...hold); else screens.push(hold); }
      ch.classList.add('sw-split'); return; }
    if(ch.matches('.brk.brk-check')){ const rows=[...ch.querySelectorAll(':scope>.rows>.row')]; if(rows.length>1){ ch.classList.add('sw-rows'); rows.forEach(r=>screens.push([r])); return; } } /* 2026-11-10 (Andrew 15:51): one move to a screen */ /* 2026-11-10 (Andrew 12:08): an emptied or collapsed paragraph is no screen; the chain closes up */
    if(ATTACH.test(ch.className||'')&&screens.length&&!(texbox(ch)&&screens[screens.length-1].some(texbox))){ screens[screens.length-1].push(ch); return; } /* 2026-11-10 (Andrew 15:44): one TeX box to a screen */
    /* Andrew 2026-11-20 08:26Z: a long paragraph is shown a few sentences at a time, as on the summaries; its wording and address never change */
    if(ch.matches('p')){ const parts=chunkP(ch); if(parts){ parts.forEach(x=>screens.push([x])); return; } }
    screens.push([ch]); };
  [...step.children].forEach(put);
  els.forEach(e=>{ if(e!==step&&e.matches&&e.matches('section,figure,.slides,.pic')&&!e.matches('header.top,nav,.pn')) screens.push([e]); });
  /* todo16: a page's title, opened with its first footing, rides with the first screen only */
  const hdr=els.find(e=>e.matches&&e.matches('header.top')); if(hdr&&screens.length){ hdr.classList.add('sw-hdr'); [...hdr.children].filter(x=>!x.matches('p.home,.pn,script,style')).forEach(x=>screens[0].push(x)); }
  screens=swDrop(fitScreens(screens));
  pairs.forEach(([ls,el])=>{ const sc=screens.find(x=>x.includes(el)); if(sc) sc.unshift(...ls); }); /* joined after the fit: the frame under a layer's name sizes itself to the screen */
  screens.forEach((s,i)=>s.forEach(x=>{ x.setAttribute('data-sw',i); if(folded(x)){ x.classList.add('sw-stub'); if(!x.dataset.addr) x.dataset.addr=x.matches('.slides')?'slides':x.matches('.pic')?'picture':x.matches('pre')?'lines':x.matches('.sayback')?'question':'·'; } })); }
function ui(){ if(bar) return; bar=document.createElement('div'); bar.className='swbar'; bar.hidden=true;
  L=document.createElement('button'); L.type='button'; L.className='swnav swl'; L.innerHTML='<span aria-hidden="true">◀</span> previous'; L.setAttribute('aria-label','previous screen');
  R=document.createElement('button'); R.type='button'; R.className='swnav swr'; R.innerHTML='next <span aria-hidden="true">▶</span>'; R.setAttribute('aria-label','next screen');
  dots=document.createElement('div'); dots.className='swdots'; posEl=document.createElement('span'); posEl.className='swpos';
  bar.append(L,dots,R); document.body.appendChild(bar); /* todo16: previous and next sit at the left and right edges */ L.onclick=()=>ret(null); R.onclick=()=>adv(null); }
const deckOf=el=>el&&el.closest&&el.closest('.slides');
const api=deck=>deck&&(window.__steppers||[]).find(a=>a.container===deck)||null;
const deckN=deck=>deck?deck.querySelectorAll('.dots i').length:0;
const rollOf=()=>{ for(const x of (screens[k]||[])){ if(!x.querySelector||(x.classList.contains('sw-stub')&&!x.classList.contains('sw-open'))) continue; const r=x.querySelector(':scope>.rl'); if(r&&r.__roll) return r.__roll; } return null; };
/* 2026-11-10 (Andrew 15:10, "an animation that lets you feel like there's motion"): the old screen leaves as a ghost, the new one slides in */
const SWREDUCE=()=>window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;
function swGhost(els){ try{ const g=document.createElement('div'); g.className='swghost'; g.style.cssText='position:fixed;inset:0;z-index:30;pointer-events:none;overflow:hidden';
    let any=false; els.forEach(el=>{ const r=el.getBoundingClientRect(); if(r.height<=0||r.bottom<0||r.top>innerHeight) return; const c=el.cloneNode(true); c.querySelectorAll('[id]').forEach(x=>x.removeAttribute('id')); c.removeAttribute('id'); c.classList.remove('sw-in-f','sw-in-b');
      c.style.cssText='position:absolute;left:'+r.left+'px;top:'+r.top+'px;width:'+r.width+'px;margin:0;box-sizing:border-box;animation:none'; g.appendChild(c); any=true; });
    if(!any) return null; document.body.appendChild(g); return g; }catch(_){ return null; } }
function swGhostOut(g,dir){ const done=()=>{ try{ g.remove(); }catch(_){} }; try{ const a=g.animate([{transform:'none',opacity:1},{transform:'translateX('+(-dir*innerWidth)+'px)'}],{duration:190,easing:'cubic-bezier(.2,.7,.2,1)',fill:'forwards'}); a.onfinish=done; a.oncancel=done; }catch(_){ done(); } setTimeout(done,600); }
function show(i,opts){ opts=opts||{}; if(!screens.length) return; const prev=k; k=Math.max(0,Math.min(screens.length-1,i));
  const anim=!!opts.anim&&prev!==k&&!SWREDUCE()&&!!screens[prev]&&document.body.classList.contains('sw'); const dir=k>prev?1:-1; const ghost=anim&&document.documentElement.scrollHeight<=innerHeight*1.5?swGhost(screens[prev]):null; /* 2026-11-10 15:29: no ghost of a long screen */
  screens.forEach((s,j)=>s.forEach(x=>{ x.classList.toggle('sw-on',j===k); if(j!==k) x.classList.remove('sw-open'); x.classList.remove('sw-in-f','sw-in-b'); }));
  document.querySelectorAll('.brk.sw-rows').forEach(b=>b.classList.toggle('sw-has',!!b.querySelector(':scope>.rows>.row.sw-on')));
  if(anim){ screens[k].forEach(x=>{ void x.offsetWidth; x.classList.add(dir>0?'sw-in-f':'sw-in-b'); x.addEventListener('animationend',()=>x.classList.remove('sw-in-f','sw-in-b'),{once:true}); }); if(ghost) swGhostOut(ghost,dir); }
  if(!opts.keep) window.scrollTo(0,0);
  try{ screens[k].forEach(x=>fitWide(x.parentElement||x)); }catch(_){}
  if(window.LadderRoll) LadderRoll.fitAll();
  const n=screens.length; posEl.textContent=n>1?(k+1)+' / '+n:''; L.disabled=false; R.disabled=false;
  dots.innerHTML=''; if(n>1&&n<=14) screens.forEach((s,j)=>{ const d=document.createElement('i'); d.className=(j===k?'on':'')+(s[0].classList.contains('sw-stub')?' stub':''); d.onclick=()=>show(j,{anim:true}); dots.appendChild(d); }); else if(n>14) dots.appendChild(posEl);
  bar.hidden=!on||n<2; untuck(); if(window.LadderNotices) LadderNotices.tick(); }
/* todo16 (Andrew 2026-11-16 11:32Z): the arrows show as a screen slides on, then tuck themselves off screen after 2 seconds */
let swTuck=null; function untuck(){ if(!L) return; L.classList.remove('tucked'); R.classList.remove('tucked'); clearTimeout(swTuck); swTuck=setTimeout(()=>{ L.classList.add('tucked'); R.classList.add('tucked'); },2000); }
function adv(a){ const cur=screens[k]&&screens[k][0]; const deck=cur&&cur.matches('.slides')&&!cur.classList.contains('sw-stub')?cur:null; const A=a||api(deck);
  if(A&&A.i<deckN(A.container)-1){ A.show(A.i+1); return; }
  const RL=rollOf(); if(RL&&RL.i<RL.n-1){ RL.show(RL.i+1,1); return; }
  if(k<screens.length-1) show(k+1,{anim:true}); else if(window.LadderFV&&LadderFV.fwd) LadderFV.fwd({h:true}); }
function ret(a){ const cur=screens[k]&&screens[k][0]; const deck=cur&&cur.matches('.slides')&&!cur.classList.contains('sw-stub')?cur:null; const A=a||api(deck);
  if(A&&A.i>0){ A.show(A.i-1); return; }
  const RL=rollOf(); if(RL&&RL.i>0){ RL.show(RL.i-1,-1); return; }
  if(k>0) show(k-1,{anim:true}); else if(window.LadderFV&&LadderFV.back){ LadderFV.wantLast=true; LadderFV.back({h:true}); } }
/* the footing view tells us each time it paints a footing */
window.LadderFV=window.LadderFV||{};
let lastPaint=null, wasLocked=document.body&&document.body.classList.contains('cl-locked');
/* a conclusion opened with "open it anyway" (or by its last tick) rebuilds its screens, so the body gets its own */
try{ new MutationObserver(()=>{ const l=document.body.classList.contains('cl-locked'); if(l===wasLocked) return; wasLocked=l; if(lastPaint&&CHUNKPAGE.test(pg())){ if(!l){ const f=document.querySelector('.cl-body>*'); if(f) LadderFV.wantEl=f; } LadderFV.onPaint.apply(null,lastPaint); } }).observe(document.body,{attributes:true,attributeFilter:['class']}); }catch(_){}
LadderFV.onPaint=function(els,cur,info){ lastPaint=[els,cur,info]; ui(); if(!PAGES.test(pg())||!info||!info.on){ on=false; document.body.classList.remove('sw'); clear(); bar.hidden=true; return; }
  build(els); on=screens.length>0; document.body.classList.toggle('sw',on); if(!on){ bar.hidden=true; return; }
  let want=0; const el=LadderFV.wantEl; LadderFV.wantEl=null;
  if(el){ const i=screens.findIndex(s=>s.some(x=>x===el||x.contains(el))); if(i>=0) want=i; }
  else if(LadderFV.wantLast) want=screens.length-1; /* 2026-11-10 (Andrew 15:53): the climb down lands on the first screen; only a swipe back from a row's start lands on the last */
  LadderFV.wantLast=false;
  show(want,{keep:!!el}); };
/* gestures */
let tx=null, ty=null;
const shut=t=>!!(t.closest&&t.closest('canvas,input,textarea,select,.mg,#desk,#lbar,.chq,#stick,.pic,.grapher,.gt,[contenteditable="true"]'));
addEventListener('touchstart',e=>{ if(!on||e.touches.length!==1||shut(e.target)){ tx=null; return; } tx=e.touches[0].clientX; ty=e.touches[0].clientY; },{passive:true});
addEventListener('touchend',e=>{ if(tx==null||!on) return; const t=e.changedTouches[0], dx=t.clientX-tx, dy=t.clientY-ty; tx=null;
  if(Math.abs(dx)<60||Math.abs(dx)<1.4*Math.abs(dy)) return;
  const a=api(deckOf(e.target)); const fwd=ADVANCE_ON_SWIPE_LEFT?dx<0:dx>0; if(fwd) adv(a); else ret(a); },{passive:true});
document.addEventListener('keydown',e=>{ if(!on||e.defaultPrevented||e.altKey||e.ctrlKey||e.metaKey||e.shiftKey) return; if(e.key!=='ArrowRight'&&e.key!=='ArrowLeft') return;
  const t=e.target; if(t&&(t.isContentEditable||/INPUT|TEXTAREA|SELECT/.test(t.tagName))) return;
  if(document.querySelector('#desk.open,#stick,#agreebox:not([hidden])')||document.body.classList.contains('stickopen')||document.body.classList.contains('cardsopen')||document.body.classList.contains('toolpage')) return;
  e.preventDefault(); e.stopPropagation(); if(e.key==='ArrowRight') adv(null); else ret(null); },true);
/* a collapsed screen opens for this visit when tapped */
document.addEventListener('click',e=>{ if(!on) return; const s=e.target.closest&&e.target.closest('.sw-stub.sw-on'); if(!s||s.classList.contains('sw-open')||e.target.closest('a,button,input')) return; s.classList.add('sw-open'); });
window.LadderSwipe={show,adv,ret,untuck,screens:()=>screens,at:()=>k,on:()=>on};
})();

/* ---- Phase G: unlock notices (Andrew 2026-11-09 16:26). One line when something new opens: a tool in the toolbox, an annex in the
   catalogue, a question pool in the laundry, a star. At most one per screen; the rest wait in a queue kept in the marks and show on
   later screens. The first time this version runs, what is already open is taken as read and announced to nobody. */
(function(){
'use strict';
if(window.LADDER_DESK) return;
const J=(k,d)=>{ try{ const v=JSON.parse(LS.getItem(k)||'null'); return v==null?d:v; }catch(e){ return d; } };
const put=(k,v)=>{ try{ LS.setItem(k,JSON.stringify(v)); }catch(e){} };
const QK='ladder:notices', SEEN='ladder:noticed', SNAP='ladder:unlocksnap';
let shown=false, box=null, base=false;
function queue(key,msg,mark,num){ const seen=J(SEEN,{}); if(seen[key]) return; seen[key]=Date.now(); put(SEEN,seen); if(base) return; const q=J(QK,[]); const n={k:key,m:msg,t:Date.now()}; if(mark){ n.a=mark; n.s=num; let i=0; while(i<q.length&&q[i].a) i++; q.splice(i,0,n); /* marks play first, in the order earned */ } else q.push(n); put(QK,q); }
const STAR_P='M12 2.4l2.95 6.35 6.95.82-5.13 4.75 1.36 6.86L12 17.75 5.87 21.18l1.36-6.86L2.1 9.57l6.95-.82z';
/* starpop 2 */ const WAVE_P='M-24 0q3-1.7 6 0t6 0 6 0 6 0 6 0 6 0 6 0 6 0V30H-24z';
const MARKS={blue:'<svg viewBox="0 0 24 24" aria-hidden="true"><defs><clipPath id="spclip"><path d="'+STAR_P+'"/></clipPath></defs><g clip-path="url(#spclip)"><g class="sp-rise"><path class="sp-wave sp-wave2" d="'+WAVE_P+'"/><path class="sp-wave" d="'+WAVE_P+'"/></g></g><path class="sp-line" d="'+STAR_P+'"/>'+/* starpop 3 */'<g class="sp-drops"><circle cx="12.00" cy="3.30" r="1.05" style="--x1:-1.7px;--y1:-4.7px;--x2:-2.3px;--y2:-2.4px;--d:0.04s"/><circle cx="12.00" cy="3.30" r="1.3" style="--x1:0.0px;--y1:-6.8px;--x2:0.0px;--y2:-5.2px;--d:0s"/><circle cx="12.00" cy="3.30" r="0.95" style="--x1:1.7px;--y1:-5.2px;--x2:2.4px;--y2:-3.0px;--d:0.07s"/><circle cx="12.00" cy="3.30" r="0.75" style="--x1:0.9px;--y1:-8.0px;--x2:1.2px;--y2:-6.9px;--d:0.1s"/><circle cx="21.04" cy="9.83" r="1.05" style="--x1:3.5px;--y1:-3.4px;--x2:4.8px;--y2:-0.5px;--d:0.04s"/><circle cx="21.04" cy="9.83" r="1.3" style="--x1:5.9px;--y1:-2.4px;--x2:8.2px;--y2:0.9px;--d:0s"/><circle cx="21.04" cy="9.83" r="0.95" style="--x1:4.9px;--y1:-0.3px;--x2:6.8px;--y2:3.8px;--d:0.07s"/><circle cx="21.04" cy="9.83" r="0.75" style="--x1:7.4px;--y1:-1.9px;--x2:10.2px;--y2:1.6px;--d:0.1s"/><circle cx="17.61" cy="20.45" r="1.05" style="--x1:3.8px;--y1:1.8px;--x2:5.2px;--y2:6.7px;--d:0.04s"/><circle cx="17.61" cy="20.45" r="1.3" style="--x1:3.6px;--y1:4.4px;--x2:5.0px;--y2:10.4px;--d:0s"/><circle cx="17.61" cy="20.45" r="0.95" style="--x1:1.3px;--y1:4.1px;--x2:1.8px;--y2:10.0px;--d:0.07s"/><circle cx="17.61" cy="20.45" r="0.75" style="--x1:3.6px;--y1:6.0px;--x2:5.0px;--y2:12.5px;--d:0.1s"/><circle cx="6.39" cy="20.45" r="1.05" style="--x1:-1.1px;--y1:3.7px;--x2:-1.5px;--y2:9.4px;--d:0.04s"/><circle cx="6.39" cy="20.45" r="1.3" style="--x1:-3.6px;--y1:4.4px;--x2:-5.0px;--y2:10.4px;--d:0s"/><circle cx="6.39" cy="20.45" r="0.95" style="--x1:-4.1px;--y1:2.1px;--x2:-5.6px;--y2:7.2px;--d:0.07s"/><circle cx="6.39" cy="20.45" r="0.75" style="--x1:-5.1px;--y1:4.9px;--x2:-7.0px;--y2:11.1px;--d:0.1s"/><circle cx="2.96" cy="9.83" r="1.05" style="--x1:-4.4px;--y1:-0.2px;--x2:-6.2px;--y2:3.9px;--d:0.04s"/><circle cx="2.96" cy="9.83" r="1.3" style="--x1:-5.9px;--y1:-2.4px;--x2:-8.2px;--y2:0.9px;--d:0s"/><circle cx="2.96" cy="9.83" r="0.95" style="--x1:-3.9px;--y1:-3.6px;--x2:-5.4px;--y2:-0.8px;--d:0.07s"/><circle cx="2.96" cy="9.83" r="0.75" style="--x1:-6.8px;--y1:-3.6px;--x2:-9.5px;--y2:-0.8px;--d:0.1s"/></g></svg>',
  gold:'<svg viewBox="0 0 24 24" aria-hidden="true"><path class="sp-fill" d="'+STAR_P+'"/></svg>',
  wings:'<span class="sp-corona" aria-hidden="true"></span><svg viewBox="0 0 28 14" aria-hidden="true"><path d="M13.4 9.2C11 3.6 6.4.9.8.8c1 3 2.4 5 4.4 6.2-1 .5-1.7 1.1-2.2 1.9 1.9.9 3.8 1 5.2.7-.6 1-.8 2-.5 3.2 1.4.4 3.4-.2 5.7-3.6z"/><path transform="matrix(-1 0 0 1 28 0)" d="M13.4 9.2C11 3.6 6.4.9.8.8c1 3 2.4 5 4.4 6.2-1 .5-1.7 1.1-2.2 1.9 1.9.9 3.8 1 5.2.7-.6 1-.8 2-.5 3.2 1.4.4 3.4-.2 5.7-3.6z"/></svg>'};
const MARKNAME={blue:'blue star',gold:'gold star',wings:'angel wings'};
function renderMark(n){ if(box) box.remove(); box=document.createElement('div'); box.className='unlocknote un-ach un-'+n.a; box.setAttribute('role','status');
  box.setAttribute('aria-label',MARKNAME[n.a]+': '+n.s);
  box.innerHTML='<span class="sp-ic">'+MARKS[n.a]+'</span><span class="sp-n"></span>'; box.querySelector('.sp-n').textContent=n.s;
  const mine=box, shut=()=>{ if(box!==mine) return; mine.classList.remove('on'); setTimeout(()=>{ mine.remove(); if(box===mine){ box=null; shown=false; next(); } },300); };
  box.onclick=shut; document.body.appendChild(box); requestAnimationFrame(()=>box.classList.add('on'));
  clearTimeout(render.h); render.h=setTimeout(shut,n.a==='wings'?4200:3200); }
function render(n){ if(n.a&&MARKS[n.a]) return renderMark(n); if(box) box.remove(); box=document.createElement('div'); box.className='unlocknote'; box.setAttribute('role','status');
  box.innerHTML='<span class="un-k">new</span><span class="un-m"></span><button type="button" class="un-x" aria-label="close">×</button>';
  box.querySelector('.un-m').textContent=n.m; box.querySelector('.un-x').onclick=()=>{ box.classList.remove('on'); setTimeout(()=>box&&box.remove(),250); };
  document.body.appendChild(box); requestAnimationFrame(()=>box.classList.add('on'));
  clearTimeout(render.h); render.h=setTimeout(()=>{ if(box){ box.classList.remove('on'); setTimeout(()=>box&&box.remove(),300); } },8000); }
/* newunlocks */ /* 2026-11-14 (Andrew 18:25Z): every waiting unlock in one pop-up, "New unlocks", the Ladder L where an award has its mark */
function renderAll(ns){ if(box) box.remove(); box=document.createElement('div'); box.className='unlocknote un-all'; box.setAttribute('role','status');
  const L=((window.ICON_L_HTML||'').match(/<svg[\s\S]*?<\/svg>/)||[''])[0], MAX=6, more=ns.length-MAX;
  box.innerHTML='<span class="un-ic">'+L+'</span><span class="un-body"><span class="un-h">New unlocks</span><ul class="un-list"></ul></span><button type="button" class="un-x" aria-label="close">×</button>';
  const ul=box.querySelector('.un-list'); ns.slice(0,MAX).forEach(x=>{ const li=document.createElement('li'); li.textContent=x.m; ul.appendChild(li); });
  if(more>0){ const li=document.createElement('li'); li.className='un-more'; li.textContent='and '+more+' more'; ul.appendChild(li); }
  box.setAttribute('aria-label','New unlocks: '+ns.map(x=>x.m).join(' '));
  const mine=box, shut=()=>{ if(box!==mine) return; mine.classList.remove('on'); setTimeout(()=>{ mine.remove(); if(box===mine) box=null; },300); };
  box.onclick=shut; document.body.appendChild(box); requestAnimationFrame(()=>box.classList.add('on'));
  clearTimeout(render.h); render.h=setTimeout(shut,Math.min(16000,7000+2000*Math.min(ns.length,MAX))); }
function next(){ if(shown) return; if(document.querySelector('#stick,#agreebox:not([hidden]),#splash:not([hidden])')||document.body.classList.contains('cardsopen')) return;
  const q=J(QK,[]); if(!q.length) return;
  if(!q[0].a){ const ns=q.filter(x=>!x.a); put(QK,q.filter(x=>x.a)); shown=true; renderAll(ns); return; } /* newunlocks */
  const n=q.shift(); put(QK,q); shown=true; render(n); }
/* what is open now */
const once={}; function script(src,test){ if(test&&test()) return Promise.resolve(true); if(once[src]) return once[src];
  return once[src]=new Promise(res=>{ const s=document.createElement('script'); s.src=src; s.onload=()=>res(true); s.onerror=()=>res(false); document.head.appendChild(s); }); }
function high(){ if(window.LadderAnnexes&&LadderAnnexes.high) return LadderAnnexes.high(); /* annexunlock: one reach for every annex lock */
  const P=J('pages:done',{}); let h=-1; for(const k in P){ const m=k.match(/^open:r(\d+)$/); if(m&&P[k]&&P[k].v) h=Math.max(h,+m[1]); } return h; }
async function scan(){ const U=window.LadderUnlock; if(!U) return;
  await Promise.all([script('ladmap.js',()=>window.LADMAP),script('cardmap.js',()=>window.LADDER_CARDMAP),script('annexes.js',()=>window.LADDER_ANNEXES)]);
  base=!J(SNAP,null);
  const TOOLS=[['r00a','the measuring stick and the standing questions'],['r00b','the techniques, read in one place'],['r01e','the laundry and its question pools'],['r09e','the graph view, for reading and drawing graphs'],[U.firstAnnex(),'the annexes catalogue']];
  TOOLS.forEach(([s,name])=>{ if(s&&U.reached(s)) queue('tool:'+s,'The toolbox has a new tool: '+name+'.'); });
  const D=window.LADDER_ANNEXES; if(D){ const h=high(); D.order.forEach(k=>(D.subj[k]||[]).forEach(a=>{ if(a[3]<=h) queue('annex:'+a[0],'A new annex is open in the toolbox: '+a[1]+' ('+D.names[k]+').'); })); }
  const CM=window.LADDER_CARDMAP||{}; Object.keys(CM).forEach(s=>{ const t=CM[s]&&CM[s][0]; if(t&&/^r\d\d[a-z]$/.test(s)&&U.reached(s)&&U.passed&&U.passed(s)) queue('pool:'+s,'The laundry has new questions: '+t+'’s pool.'); });
  const b=document.querySelector('.lb-counts'); if(b){ const v={blue:+(b.querySelector('.lc-blue b')||{}).textContent||0,gold:+(b.querySelector('.lc-gold b')||{}).textContent||0,wings:+(b.querySelector('.lc-wing b')||{}).textContent||0}, old=J(SNAP,null)||{};
    const UN='ladder:starunits', now=window.__starUnits?window.__starUnits():null, was=J(UN,null); /* the first look only records what is held, so nobody gets a flood of old marks */
    if(now){ if(!base&&was) ['blue','gold','wings'].forEach(k=>{ const had=new Set(was[k]||[]); now[k].forEach(s=>{ if(!had.has(s)) queue('mark:'+k+':'+s,'',k,s); }); }); put(UN,now); }
    put(SNAP,Object.assign({t:Date.now()},v)); } else if(base) put(SNAP,{t:Date.now()});
  base=false; next(); }
window.LadderNotices={tick(){ shown=false; scan(); },queue,next};
const go=()=>setTimeout(()=>scan(),1400);
if(document.readyState==='loading') document.addEventListener('DOMContentLoaded',go); else go();
})();

/* 2026-11-11 (Andrew 14:09Z): a button in the index that collapses all the footings, on the desk and in the app.
   It closes every footing list; when none is open it opens them all. The desk remembers a collapse (ladder:idxfold),
   so the lists stay shut on the next load until they are opened again with the button. */
function foldPref(){ try{ return localStorage.getItem('ladder:idxfold')==='1'; }catch(e){ return false; } }
function foldAllButton(){ const box=document.querySelector('.rungs'); if(!box||box.querySelector(':scope>.foldall')) return;
  const all=()=>[...box.querySelectorAll('details.stidx')]; if(!all().length) return;
  const p=document.createElement('p'); p.className='foldall'; const bt=document.createElement('button'); bt.type='button'; p.appendChild(bt); box.insertBefore(p,box.firstChild);
  const label=()=>{ bt.textContent=all().some(d=>d.open)?'collapse all footings':'open all footings'; };
  bt.addEventListener('click',()=>{ const shut=all().some(d=>d.open); all().forEach(d=>{ d.open=!shut; });
    try{ if(shut) localStorage.setItem('ladder:idxfold','1'); else localStorage.removeItem('ladder:idxfold'); }catch(e){} label(); if(window.__fit) window.__fit(); });
  box.addEventListener('toggle',label,true); label(); }
/* idle block */
/* idle animation (Andrew 2026-11-11 20:40Z, 20:44Z): when a slide sits untouched for a while, something quiet happens
   behind its text. Two kinds: 'cat' (an outline of a grey cat that curls up to sleep) and 'rain' (a gentle rain of math
   symbols; the pool grows with the rung of the page). Any touch, key, scroll or pointer move ends it at once.
   Off for anyone whose device asks for reduced motion. Nothing here reads or writes the learner's record. */
(function(){
  if(window.LadderIdle) return;
  /* kind 'turns' (the default): the cat and the rain take turns, the cat first (Andrew 21:11Z: "Cat is good"; the rain a little
     diagonal with a faster fall). The turn is kept for the browser session only. Never over an open panel or dialog. */
  var CFG=Object.assign({kind:'turns', wait:25000, only:function(){return document.body.classList.contains('fv')&&![].some.call(document.querySelectorAll('#agreebox,#cards,#stick,.repbox,#desk.toolpage,.pamenu'),function(e){return e.getClientRects().length>0;});}}, window.LADDER_IDLE||{});
  function turn(){ if(CFG.kind!=='turns') return CFG.kind; var k='cat'; /* idlepup */ try{ k={cat:'rain',rain:'pup'}[sessionStorage.getItem('ladder:idle')]||'cat'; sessionStorage.setItem('ladder:idle',k); }catch(e){} return k; }
  var calm=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;
  /* the pool: [first rung, symbols]. A page of rung n rains every row with first rung <= n. */
  var POOL=[[0,'= ( ) a b'],[1,'¬ ∧ ∨ ⇒ ⇔ ⊥ ⊤'],[2,'∀ ∃ ∈ ∉ ≠'],[3,'∅ ⊆ ∪ ∩ □ ◇'],[4,'+ · 0 1 Σ'],[5,'− < ≤ ½ ⅓'],[7,'∎ ≈'],
    [8,'ℝ √ | sup inf'],[9,'∘ ↦ f⁻¹'],[10,'ε δ lim → ∞'],[13,'Δ f′ dy/dx'],[15,'∫ dx'],[17,'∠ △ ∥ ⊥'],[19,'π ° r²'],
    [22,'sin cos e ln'],[26,'∂ ∇ ×'],[31,'ℂ i ≅ ⊕'],[38,'⊗ ℵ ⊢ ⊨'],[44,'λ ⟶ ⟹']];
  function rung(){ if(CFG.rung!=null) return +CFG.rung; var m=/(?:^|\/)(?:r(\d\d)|floor(\d)|(inf|sky))/.exec(location.pathname); if(!m) return 0;
    if(m[3]) return 99; if(m[2]) return [0,7,11,16,21,30,37,50][+m[2]]||0; return +m[1]; }
  function pool(){ var n=rung(), out=[]; POOL.forEach(function(r){ if(r[0]<=n) out=out.concat(r[1].split(' ')); }); return out; }
  var css='#idle-layer{position:fixed;inset:0;z-index:-1;pointer-events:none;overflow:hidden;opacity:0;transition:opacity .9s ease}'
   +'#idle-layer.on{opacity:1}#idle-layer.off{transition:opacity .25s ease;opacity:0}'
   +'#idle-layer svg.cat{position:absolute;right:4vw;bottom:calc(92px + env(safe-area-inset-bottom,0px));width:min(62vw,300px);height:auto;overflow:visible}'
   +'#idle-layer .cat path{fill:none;stroke:#8d929b;stroke-width:1.6;stroke-linecap:round;stroke-linejoin:round;opacity:.42}'
   +'#idle-layer .cat .dr{stroke-dasharray:var(--l);stroke-dashoffset:var(--l);animation:idle-draw var(--t,2.4s) ease-in-out var(--d,0s) forwards}'
   +'#idle-layer .cat .eyes-open{animation:idle-out .6s ease 7.2s forwards}#idle-layer .cat .eyes-shut{opacity:0;animation:idle-in .8s ease 7.4s forwards}'
   +'#idle-layer .cat .body{transform-origin:105px 104px;animation:idle-breathe 4.6s ease-in-out 8s infinite}'
   +'#idle-layer .cat .z{opacity:0;animation:idle-z 4.6s ease-in 9s infinite}#idle-layer .cat .z2{animation-delay:10.5s}#idle-layer .cat .z3{animation-delay:12s}'
   +'#idle-layer .drop{position:absolute;top:-2em;color:#8d929b;font-family:Georgia,"Times New Roman",serif;opacity:0;animation:idle-fall var(--t) linear var(--d) infinite;will-change:transform}'
   +'#idle-layer svg.pup{right:auto;left:5vw;width:min(50vw,250px);bottom:calc(92px + min(34vw,170px) + env(safe-area-inset-bottom,0px))}'
   +'#idle-layer .idle-more{opacity:0;animation:idle-more 1.2s ease forwards}@keyframes idle-more{to{opacity:1}}'
   +'#idle-layer .pup path.spot{fill:#5d626b;stroke:none;opacity:0;animation:idle-in .9s ease 6.8s forwards}'
   +'#idle-layer .pup .eyes-open{animation:idle-out .6s ease 8.6s forwards}#idle-layer .pup .eyes-shut{animation:idle-in .8s ease 8.8s forwards}'
   +'#idle-layer .pup .body{transform-origin:128px 110px;animation:idle-breathe 4.6s ease-in-out 9.4s infinite}'
   +'#idle-layer .pup .tail{transform-origin:178px 86px;animation:idle-wag 7s ease-in-out 11s infinite}'
   +'#idle-layer .pup .foot{transform-origin:150px 110px;animation:idle-kick 9s ease-in-out 14s infinite}'
   +'#idle-layer .pup .z{animation-delay:10.4s}#idle-layer .pup .z2{animation-delay:11.9s}#idle-layer .pup .z3{animation-delay:13.4s}'
   +'@keyframes idle-wag{0%,84%,100%{transform:rotate(0)}88%{transform:rotate(9deg)}92%{transform:rotate(-5deg)}96%{transform:rotate(6deg)}}'
   +'@keyframes idle-kick{0%,90%,100%{transform:rotate(0)}93%{transform:rotate(-3deg)}96%{transform:rotate(1.5deg)}}'
   +'@keyframes idle-draw{to{stroke-dashoffset:0}}@keyframes idle-out{to{opacity:0}}@keyframes idle-in{to{opacity:.42}}'
   +'@keyframes idle-breathe{0%,100%{transform:scale(1,1)}50%{transform:scale(1.012,1.035)}}'
   +'@keyframes idle-z{0%{opacity:0;transform:translate(0,0)}25%{opacity:.4}100%{opacity:0;transform:translate(10px,-22px)}}'
   +'@keyframes idle-fall{0%{opacity:0;transform:translate(0,0)}6%{opacity:var(--o)}54%{opacity:var(--o)}62%{opacity:0;transform:translate(16vw,108vh)}100%{opacity:0;transform:translate(16vw,108vh)}}';
  var CAT='<svg class="cat" viewBox="0 0 210 130" aria-hidden="true">'
   /* the body curls round first, then the head settles, the ears, the tail wraps the paws; then the eyes close */
   +'<g class="body"><path class="dr" style="--l:420;--t:3s" d="M52 104 C30 96 28 62 54 44 C82 25 134 24 162 44 C186 61 188 92 170 104 C150 116 82 116 52 104"/>'
   +'<path class="dr" style="--l:120;--t:1.4s;--d:2.4s" d="M150 52 C136 58 124 72 122 90"/>'
   +'<path class="dr" style="--l:150;--t:1.6s;--d:3.2s" d="M38 96 C34 80 44 66 60 64 C78 62 90 74 90 90 C90 104 78 112 62 112 C50 112 40 106 38 96"/>'
   +'<path class="dr" style="--l:40;--t:.6s;--d:4.4s" d="M44 74 L41 57 L55 66"/><path class="dr" style="--l:40;--t:.6s;--d:4.7s" d="M72 64 L82 52 L86 70"/></g>'
   +'<path class="dr" style="--l:260;--t:2.2s;--d:5s" d="M172 100 C184 118 150 126 112 124 C88 123 70 120 64 113"/>'
   +'<path class="dr eyes-open" style="--l:14;--t:.3s;--d:5.2s" d="M51 88 a2.4 2.4 0 1 0 .1 0 M71 88 a2.4 2.4 0 1 0 .1 0"/>'
   +'<path class="eyes-shut" d="M47 90 q4.5 3.5 9 0 M67 90 q4.5 3.5 9 0 M60 97 l2 2 l2 -2"/>'
   +'<path class="z" d="M96 46 h7 l-7 8 h7"/><path class="z z2" d="M108 32 h6 l-6 7 h6"/><path class="z z3" d="M118 20 h5 l-5 6 h5"/></svg>';
  var PUP='<svg class="cat pup" viewBox="0 0 230 130" aria-hidden="true">'
   /* the back and belly first, then the two hind legs stretched out behind (the sploot), the tail, the head on the floor, the ears, a front paw; the spots come in, the eyes close */
   +'<g class="body"><path class="dr" style="--l:330;--t:2.6s" d="M74 84 C92 70 132 68 158 74 C174 78 184 88 184 98 C184 104 180 108 172 109 L70 110"/>'
   +'<path class="spot" d="M100 76 C108 71 122 72 126 79 C128 86 118 90 108 88 C100 87 96 81 100 76 Z"/><path class="spot" d="M146 80 C154 78 164 82 164 89 C163 95 152 96 146 92 C141 88 141 82 146 80 Z"/><path class="spot" d="M124 98 C129 95 137 97 137 102 C136 106 127 107 123 104 C121 102 121 99 124 98 Z"/></g>'
   +'<path class="dr" style="--l:150;--t:1.5s;--d:2.2s" d="M180 94 C194 92 212 97 220 104 C225 109 219 113 210 112 C198 111 184 110 172 109"/>'
   +'<g class="foot"><path class="dr" style="--l:120;--t:1.2s;--d:2.9s" d="M150 109 C166 112 190 114 204 118 C211 121 206 125 198 124 C182 122 160 118 142 111"/></g>'
   +'<path class="dr" style="--l:30;--t:.5s;--d:3.6s" d="M213 105 l4 3 M209 107 l4 3"/>'
   +'<g class="tail"><path class="dr" style="--l:50;--t:.7s;--d:3.8s" d="M178 86 C184 76 190 68 197 63"/></g>'
   +'<path class="dr" style="--l:240;--t:2s;--d:4.2s" d="M50 68 C67 64 82 74 84 90 C85 102 76 110 62 111 C50 113 38 113 28 113 C18 113 12 110 13 105 C14 99 20 96 30 91 C33 80 40 71 50 68"/>'
   +'<path class="spot" d="M12 103 C15 99 21 100 21 104 C20 108 15 109 13 107 Z"/><path class="dr" style="--l:20;--t:.4s;--d:5.9s" d="M21 109 C25 111 30 111 34 109"/>'
   +'<path class="dr" style="--l:70;--t:.7s;--d:5.9s" d="M47 69 C40 63 31 66 29 76 C35 79 43 77 49 72"/>'
   +'<path class="dr" style="--l:60;--t:.7s;--d:6.2s" d="M68 68 C78 70 86 78 88 90 C80 88 72 82 66 72"/><path class="spot" d="M68 68 C78 70 86 78 88 90 C80 88 72 82 66 72 Z"/>'
   +'<path class="spot" d="M56 84 C62 80 71 83 71 90 C70 96 61 98 56 94 C53 91 53 86 56 84 Z"/>'
   +'<path class="dr eyes-open" style="--l:14;--t:.3s;--d:6.6s" d="M45 89 a2.2 2.2 0 1 0 .1 0 M63 88 a2.2 2.2 0 1 0 .1 0"/>'
   +'<path class="eyes-shut" d="M41 90 q4.5 3.5 9 0 M59 89 q4.5 3.5 9 0"/>'
   +'<path class="dr" style="--l:110;--t:1.1s;--d:6.4s" d="M52 113 C38 115 22 116 16 119 C12 123 20 126 30 124 C46 122 62 117 72 110"/>'
   +'<path class="z" d="M92 52 h7 l-7 8 h7"/><path class="z z2" d="M104 38 h6 l-6 7 h6"/><path class="z z3" d="M114 26 h5 l-5 6 h5"/></svg>';
  /* the animations add up (Andrew 13:00Z): while the slide stays untouched, the next kind joins every CFG.step ms,
     so by a minute and a half there are two sleeping animals and a gentle rain. Any touch clears them all. */
  var ORDER=['cat','rain','pup'], more=null;
  function piece(K){ if(K!=='rain') return K==='pup'?PUP:CAT; var P=pool(), w=window.innerWidth, n=Math.max(10,Math.min(26,Math.round(w/22))), h='';
    for(var i=0;i<n;i++){ var t=14+Math.random()*14, sz=14+Math.random()*16;
      h+='<span class="drop" style="left:'+(-12+Math.random()*106).toFixed(1)+'%;font-size:'+sz.toFixed(0)+'px;--t:'+t.toFixed(1)+'s;--d:'+(Math.random()*t).toFixed(1)+'s;--o:'+(0.26+Math.random()*0.22).toFixed(2)+'">'+P[Math.floor(Math.random()*P.length)]+'</span>'; }
    return h; }
  function stack(K,n){ clearTimeout(more); if(n>=3||CFG.kind!=='turns') return;
    more=setTimeout(function(){ if(!layer) return; var N=ORDER[(ORDER.indexOf(K)+1)%3], d=document.createElement('div'); d.className='idle-more'; d.innerHTML=piece(N); layer.appendChild(d); stack(N,n+1); }, CFG.step||32500); }
  var layer=null, timer=null;
  function build(){ if(!document.getElementById('idle-style')){ var s=document.createElement('style'); s.id='idle-style'; s.textContent=css; document.head.appendChild(s); }
    layer=document.createElement('div'); layer.id='idle-layer'; layer.setAttribute('aria-hidden','true');
    var K=turn(); if(K==='rain'){ var P=pool(), w=window.innerWidth, n=Math.max(10,Math.min(26,Math.round(w/22))), h='';
      for(var i=0;i<n;i++){ var t=14+Math.random()*14, sz=14+Math.random()*16;
        h+='<span class="drop" style="left:'+(-12+Math.random()*106).toFixed(1)+'%;font-size:'+sz.toFixed(0)+'px;--t:'+t.toFixed(1)+'s;--d:'+(Math.random()*t).toFixed(1)+'s;--o:'+(0.26+Math.random()*0.22).toFixed(2)+'">'+P[Math.floor(Math.random()*P.length)]+'</span>'; }
      layer.innerHTML=h; }
    else layer.innerHTML=(K==='pup'?PUP:CAT);
    stack(K,1);
    document.body.appendChild(layer); requestAnimationFrame(function(){ requestAnimationFrame(function(){ if(layer) layer.classList.add('on'); }); }); }
  function stop(){ clearTimeout(more); if(layer){ var l=layer; layer=null; l.classList.add('off'); setTimeout(function(){ l.remove(); },300); } if(!CFG.manual) arm(); }
  function arm(){ clearTimeout(timer); if(calm) return; timer=setTimeout(function(){ if(!layer&&!document.hidden&&CFG.only()) build(); else if(!layer) arm(); },CFG.wait); }
  if(!CFG.manual){ ['pointerdown','pointermove','touchstart','keydown','wheel','scroll'].forEach(function(e){ window.addEventListener(e,stop,{passive:true,capture:true}); });
  document.addEventListener('visibilitychange',stop); }
  window.LadderIdle={start:function(kind){ if(kind) CFG.kind=kind; if(layer){ layer.remove(); layer=null; } clearTimeout(timer); build(); },stop:stop,cfg:CFG,pool:pool};
  if(!CFG.manual) arm();
})();
/* end idle block */

/* ---- the rung Steps Towards Symbolizing Induction into Action (Andrew 2026-11-11 23:15Z): one rung above the History step,
   built from his dbt-arrows.md as five series of steps (dbtg, dbtm, dbtie, dbter, dbtdt). Hidden until the climber finishes
   the History step: the History pages carry no questions, so finishing is reaching the end of hist6 (its last footing or its
   closing links, seen or pressed), kept as ladder:histdone. Index row #dbtsec. */
(function(){
'use strict';
const KEY='ladder:histdone', PAGES=['dbtg','dbtm','dbtie','dbter','dbtdt'];
const done=()=>{ try{ return !!LS.getItem(KEY); }catch(e){ return false; } };
const mark=()=>{ if(done()) return; try{ LS.setItem(KEY,String(Date.now())); }catch(e){} row(); };
function open(){ return !!(window.LADDER_DESK||done()); }
function row(){ const r=document.getElementById('dbtsec'); if(r) r.hidden=!open(); }
function page(){ try{ return ladderPage(); }catch(e){ const m=location.pathname.match(/([^\/]+)\.html$/); return m?m[1]:'index'; } }
function hist6(){
  const lab=(a,t)=>{ const l=a.classList.contains('pnb')?a.querySelector('.pl'):null; if(l) l.textContent=t; else a.textContent=t; };
  const fix=()=>document.querySelectorAll('.pn a.pnb.next, header.top .home a, nav.nextrung a').forEach(a=>{
    if(a.dataset.dbt) return; const h=a.getAttribute('href')||'';
    if(/^index\.html/.test(h)&&(a.classList.contains('next')||/→/.test(a.textContent))){ a.dataset.dbt='1'; a.setAttribute('href','dbtg.html');
      lab(a,a.classList.contains('pnb')?'steps towards symbolizing induction into action':'next: steps towards symbolizing induction into action →'); a.addEventListener('click',mark,true); } });
  fix(); setTimeout(fix,400); setTimeout(fix,1500);
  const st=[...document.querySelectorAll('section.step')], last=st[st.length-1], nav=document.querySelector('nav.nextrung');
  const seen=el=>{ if(!el||!el.offsetHeight) return false; const r=el.getBoundingClientRect(); return r.bottom>0&&r.top<innerHeight&&r.right>0&&r.left<innerWidth; };
  const check=()=>{ if(seen(last)||seen(nav)) mark(); };
  ['scroll','click','keyup','touchend','pagehide'].forEach(e=>addEventListener(e,check,{passive:true,capture:true}));
  const iv=setInterval(()=>{ check(); if(done()) clearInterval(iv); },700); }
/* a block keeps its columns when it fits at 12.5px or more; otherwise its pieces wrap whole, at 14px */
function fit(pre){ if(!pre.clientWidth) return; pre.classList.remove('dwrap'); let f=15; pre.style.fontSize=f+'px';
  while(pre.scrollWidth>pre.clientWidth+1&&f>12.5){ f-=.5; pre.style.fontSize=f+'px'; }
  if(pre.scrollWidth>pre.clientWidth+1){ pre.classList.add('dwrap'); pre.style.fontSize='14px'; } }
function fitAll(){ const ps=[...document.querySelectorAll('pre.dbtx')]; if(!ps.length) return;
  ps.forEach(fit);
  if('ResizeObserver' in window){ let w=new WeakMap(); const ro=new ResizeObserver(es=>es.forEach(e=>{ const p=e.target, cw=p.clientWidth; if(cw&&w.get(p)!==cw){ w.set(p,cw); fit(p); } })); ps.forEach(p=>ro.observe(p)); }
  else addEventListener('resize',()=>ps.forEach(fit)); }
/* skypass (Andrew 2026-11-13 23:28Z): a crown at the top of the ladder once these steps are passed: the end of dbtdt reached */
const TOPK='ladder:dbtdone';
const topDone=()=>{ try{ if(LS.getItem(TOPK)) return true; const P=JSON.parse(LS.getItem('pages:done')||'{}')||{}; return PAGES.every(p=>P[p]&&P[p].v); }catch(e){ return false; } };
function topCrown(){ const r=document.getElementById('dbtsec'); if(!r||r.hidden) return; const li=r.querySelector('li.k-dbt'); if(!li) return;
  let c=li.querySelector(':scope>.topcrown'); if(topDone()&&!c){ c=document.createElement('span'); c.className='topcrown'; c.textContent='\u{1F451}'; c.setAttribute('aria-label','crown: the top of the ladder reached'); c.title='the top of the ladder reached'; li.insertBefore(c,li.firstChild); }
  else if(!topDone()&&c) c.remove(); }
function topWatch(){ const st=[...document.querySelectorAll('section.step')], last=st[st.length-1], nav=document.querySelector('nav.nextrung');
  const seen=el=>{ if(!el||!el.offsetHeight) return false; const b=el.getBoundingClientRect(); return b.bottom>0&&b.top<innerHeight&&b.right>0&&b.left<innerWidth; };
  const set=()=>{ try{ if(!LS.getItem(TOPK)) LS.setItem(TOPK,String(Date.now())); }catch(e){} };
  const check=()=>{ if(seen(last)||seen(nav)) set(); };
  ['scroll','click','keyup','touchend','pagehide'].forEach(e=>addEventListener(e,check,{passive:true,capture:true}));
  const iv=setInterval(()=>{ check(); try{ if(LS.getItem(TOPK)) clearInterval(iv); }catch(e){ clearInterval(iv); } },700); }
function go(){ const pg=page(); row(); topCrown(); if(pg==='hist6') hist6(); if(pg==='dbtdt') topWatch(); if(PAGES.includes(pg)) fitAll(); }
window.LadderDbt={open,done,mark};
if(document.readyState==='loading') document.addEventListener('DOMContentLoaded',go); else go();
})();
/* nunito */
/* nunito figures */
try{ if(document.fonts&&document.fonts.load){ window.addEventListener('load',function(){ if(!document.querySelector('canvas')) return; document.fonts.load('600 12px Nunito').then(function(){ try{ window.dispatchEvent(new Event('resize')); }catch(e){} }); }); } }catch(e){}
/* toolscreens */
(function(){ 'use strict'; if(window.LADDER_DESK) return;
  const closeStick=()=>{ const s=document.getElementById('stick'); if(s){ s.remove(); document.body.classList.remove('stickopen'); } };
  document.addEventListener('click',e=>{ if(e.target.closest&&e.target.closest('#lbar')&&document.getElementById('stick')&&!(window.LadderSide&&LadderSide.on&&LadderSide.on())) closeStick(); /* sidepanels: the tool column stays */ },true);
  const boot=()=>{ if(!document.querySelector('.rungs')) return;
    const f=document.createElement('button'); f.type='button'; f.id='annexfab'; f.textContent='Annexes'; f.hidden=true;
    f.onclick=()=>{ if(window.LadderAnnexes) LadderAnnexes.catalogue(); }; document.body.appendChild(f);
    const sync=()=>{ const a=document.querySelector('#desk .dannex'); f.hidden=!(a&&!a.classList.contains('lk-hide'));
      /* annexlayout (Andrew 2026-11-14 16:32Z): the index's Annexes button takes a crown once every unlocked annex is finished */
      if(!f.hidden&&window.LadderAnnexes&&LadderAnnexes.crowned) LadderAnnexes.data().then(D=>{ if(!D) return; const on=LadderAnnexes.crowned(D); f.classList.toggle('ax-crowned',on);
        let c=f.querySelector('.ax-crown'); if(on&&!c){ c=document.createElement('span'); c.className='ax-crown'; c.textContent='\u{1F451}'; c.setAttribute('aria-label','crown: every unlocked annex finished'); f.appendChild(c); } else if(!on&&c) c.remove(); }); };
    sync(); let n=0; const t=setInterval(()=>{ sync(); if(++n>60) clearInterval(t); },250); document.addEventListener('click',()=>setTimeout(sync,60)); };
  if(document.readyState==='loading') document.addEventListener('DOMContentLoaded',()=>setTimeout(boot,0)); else boot();
})();
/* cellarnav */
(function(){ 'use strict'; if(window.LADDER_DESK) return;
  const NONE=new Set(["r09d","r09f"]);
  const esc=t=>String(t).replace(/&/g,'&amp;').replace(/</g,'&lt;');
  const pages=()=>{ try{ return JSON.parse(LS.getItem('pages:done')||'{}')||{}; }catch(e){ return {}; } };
  const here=()=>(location.pathname.split('/').pop()||'').replace(/\.html$/,'');
  const lab=s=>((window.LADDER_CARDMAP||{})[s]||[s.replace(/^r0*(\d+)/,'$1')])[0];
  const maps=()=>(window.LadderStick&&LadderStick.maps?LadderStick.maps():Promise.resolve()).catch(()=>{});
  /* unlocked: every step of a rung you have opened, any step you have passed, and the step you have climbed to */
  function unlocked(){ const P=pages(); let h=-1; for(const k in P){ const m=k.match(/^open:r(\d+)$/); if(m&&P[k]&&P[k].v) h=Math.max(h,+m[1]); }
    let far=''; try{ far=(JSON.parse(LS.getItem('ladder:furthest')||'null')||{}).page||''; }catch(e){}
    const out=[]; (window.LADMAP||[]).forEach(([fl,rungs])=>rungs.forEach(([r,core,annex])=>core.concat(annex).forEach(([s])=>{ if(!NONE.has(s)&&(r<=h||(P[s]&&P[s].v)||s===here()||s===far||(window.LadderUnlock&&LadderUnlock.reachedStep&&LadderUnlock.reachedStep(s)))) out.push(s); }))); return out; } /* allunlock */
  const cache=new Map();
  function load(s){ if(cache.has(s)) return Promise.resolve(cache.get(s));
    const take=(sec,title)=>{ const c=sec.cloneNode(true); c.classList.remove('shut'); c.hidden=false; c.removeAttribute('style'); c.querySelectorAll('[id]').forEach(e=>e.removeAttribute('id')); c.querySelectorAll('.blip,script,button.pa').forEach(e=>e.remove());
      const v={html:c.innerHTML,title:title||''}; cache.set(s,v); return v; };
    return fetch(s+'.html').then(r=>{ if(!r.ok) throw 0; return r.text(); }).then(t=>{ const d=new DOMParser().parseFromString(t,'text/html'), sec=d.querySelector('section.basement'); if(!sec) throw 0;
      const h=d.querySelector('header.top h1, h1'); return take(sec,h?h.textContent.trim():''); }); }
  function typeset(el){ if(!window.katex) return; el.querySelectorAll('[data-tex],[data-tex-inline]').forEach(n=>{ if(n.querySelector('.katex')) return; const inl=n.hasAttribute('data-tex-inline'), t=n.getAttribute(inl?'data-tex-inline':'data-tex');
      try{ katex.render(t,n,{throwOnError:false,strict:false,trust:true,displayMode:!inl}); }catch(e){ n.textContent=t; } }); }
  /* cellar2 (Andrew 2026-11-29 01:41Z): headings become toggle buttons, worked lines become slides, crises get their interactive (cellar2.js) */
  function cellar2(el){ const go=()=>{ if(window.LadderCellar2) LadderCellar2.dress(el); }; if(window.LadderCellar2) return go();
    if(!cellar2.p) cellar2.p=new Promise(res=>{ const s=document.createElement('script'); s.src='cellar2.js'; s.onload=s.onerror=()=>res(); document.head.appendChild(s); }); cellar2.p.then(go); }
  let box=null, list=[], at=0;
  function close(){ if(box){ box.remove(); box=null; document.body.classList.remove('stickopen'); } }
  function show(dir){ const s=list[at], body=box.querySelector('.cl-body'), nav=box.querySelector('.cl-nav');
    nav.querySelector('.cl-prev').disabled=at<=0; nav.querySelector('.cl-next').disabled=at>=list.length-1;
    nav.querySelector('.cl-at').innerHTML='<b>'+esc(lab(s))+'</b> <span>'+(at+1)+' of '+list.length+'</span>';
    load(s).then(v=>{ if(!box||list[at]!==s) return; body.className='cl-body'; void body.offsetWidth; body.innerHTML=(v.title?'<p class="cl-title"><a href="'+s+'.html">'+esc(v.title)+'</a></p>':'')+v.html; typeset(body); cellar2(body); if(dir) body.classList.add(dir>0?'cl-from-r':'cl-from-l'); box.scrollTop=0; })
      .catch(()=>{ if(!box||list[at]!==s) return; body.innerHTML='<p class="sk-n">This cellar could not be opened just now.</p>'; }); }
  function go(d){ const n=at+d; if(!box||n<0||n>=list.length) return; at=n; show(d); }
  function open(stem){ maps().then(()=>{ document.querySelectorAll('#stick').forEach(e=>e.remove()); close();
    list=unlocked(); const want=stem||here(); at=list.indexOf(want); if(at<0) at=list.length-1;
    box=document.createElement('div'); box.id='stick'; box.className='cellar'; box.setAttribute('role','dialog'); box.setAttribute('aria-label','the cellar');
    box.innerHTML='<div class="sk-card"><div class="sk-top" data-slug="there if you want it"><span>the cellar</span><button type="button" class="sk-x" aria-label="back to the ladder">×</button></div>'
      +(list.length?'<div class="cl-nav"><button type="button" class="cl-prev" aria-label="the cellar before">‹</button><span class="cl-at"></span><button type="button" class="cl-next" aria-label="the cellar after">›</button></div><div class="cl-body"></div>'
        :'<p class="sk-n">No cellar is unlocked yet. Each step’s cellar comes here once its rung is open.</p>')+'</div>';
    document.body.appendChild(box); document.body.classList.add('stickopen'); box.querySelector('.sk-x').onclick=close;
    if(!list.length) return;
    box.querySelector('.cl-prev').onclick=()=>go(-1); box.querySelector('.cl-next').onclick=()=>go(1);
    let x0=null,y0=0; box.addEventListener('touchstart',e=>{ const t=e.touches[0]; x0=t.clientX; y0=t.clientY; },{passive:true});
    box.addEventListener('touchend',e=>{ if(x0==null) return; const t=e.changedTouches[0], dx=t.clientX-x0, dy=t.clientY-y0; x0=null; if(Math.abs(dx)>55&&Math.abs(dx)>2*Math.abs(dy)) go(dx<0?1:-1); },{passive:true});
    show(0); }); }
  document.addEventListener('keydown',e=>{ if(!box||!document.body.contains(box)) return; if(e.key==='ArrowLeft'){ e.preventDefault(); go(-1); } else if(e.key==='ArrowRight'){ e.preventDefault(); go(1); } else if(e.key==='Escape') close(); },true);
  window.LadderCellar={open,close,unlocked};
  /* the toolbox's Cellar button opens the same screen */
  document.addEventListener('click',e=>{ const b=e.target.closest&&e.target.closest('#desk .dtabs [data-p="base"]'); if(!b) return; e.preventDefault(); e.stopPropagation();
    const d=document.getElementById('desk'), k=document.getElementById('deskbtn'); if(d&&d.classList.contains('open')&&k) k.click(); open(here()); },true);
  /* on the index: a Cellar button right above the Annexes button */
  const boot=()=>{ if(!document.querySelector('.rungs')) return;
    const f=document.createElement('button'); f.type='button'; f.id='cellarfab'; f.textContent='Cellar'; f.hidden=true; f.onclick=()=>open(null); document.body.appendChild(f);
    const sync=()=>{ const a=document.getElementById('annexfab'); f.classList.toggle('low',!a||a.hidden); f.hidden=!(window.LADMAP&&unlocked().length); };
    maps().then(()=>{ sync(); let n=0; const t=setInterval(()=>{ sync(); if(++n>60) clearInterval(t); },250); document.addEventListener('click',()=>setTimeout(sync,60)); }); };
  if(document.readyState==='loading') document.addEventListener('DOMContentLoaded',()=>setTimeout(boot,0)); else boot();
})();
/* sharerow */
(function(){ 'use strict';
  const wrap=()=>{ const t=document.querySelector('#desk .dtabs'); if(!t||t.querySelector('.dend')) return; const s=t.querySelector('.dshare'), g=t.querySelector('.dgear'), x=t.querySelector('.x'); if(!s||!g||!x) return;
    const w=document.createElement('span'); w.className='dend'; t.appendChild(w); w.append(s,g,x); };
  const boot=()=>{ wrap(); [0,300,1500].forEach(ms=>setTimeout(wrap,ms)); };
  if(document.readyState==='loading') document.addEventListener('DOMContentLoaded',boot); else boot();
})();
/* aqreorg */ /* 2026-11-14 (Andrew 16:20Z): the Crosswalk pane is laid out by unlock point like the other three; finishing a step's cards earns
   the crosswalk x (the toolbox's chi), and rungs and floors fold into it as the stars and wings do; on every pane a floor is a button,
   and a cleared floor's button takes its icon (blue star, gold star, wings, x); a step row on the index shows its x once earned. */
(function(){ 'use strict';
const XK='cards:x';
const CHI='<svg class="aq-chi" viewBox="20 20 280 300" width="15" height="16" aria-hidden="true"><path d="M262,64 C220,118 130,226 66,292" fill="none" stroke="#5fd13a" stroke-width="22" stroke-linecap="round"/><path fill="currentColor" d="M38,92 C52,52 98,44 124,86 L216,262 C228,284 246,290 270,276 L276,286 C246,318 196,316 176,280 L88,112 C76,90 58,88 46,100 Z"/></svg>';
const STAR='<svg viewBox="0 0 24 24" width="15" height="15" aria-hidden="true"><path fill="currentColor" d="M12 2l2.9 6.6 7.1.7-5.4 4.8 1.6 7L12 17.4 5.8 21.1l1.6-7L2 9.3l7.1-.7z"/></svg>';
const WING='<svg viewBox="0 0 28 14" width="24" height="12" aria-hidden="true"><path fill="currentColor" d="M13.4 9.2C11 3.6 6.4.9.8.8c1 3 2.4 5 4.4 6.2-1 .5-1.7 1.1-2.2 1.9 1.9.9 3.8 1 5.2.7-.6 1-.8 2-.5 3.2 1.4.4 3.4-.2 5.7-3.6z"/><path fill="currentColor" transform="matrix(-1 0 0 1 28 0)" d="M13.4 9.2C11 3.6 6.4.9.8.8c1 3 2.4 5 4.4 6.2-1 .5-1.7 1.1-2.2 1.9 1.9.9 3.8 1 5.2.7-.6 1-.8 2-.5 3.2 1.4.4 3.4-.2 5.7-3.6z"/></svg>';
const get=(k,d)=>{ try{ return JSON.parse(LS.getItem(k)||'')||d; }catch(e){ return d; } };
const put=(k,v)=>{ try{ LS.setItem(k,JSON.stringify(v)); }catch(e){} };
const esc=t=>String(t).replace(/&/g,'&amp;').replace(/</g,'&lt;');
const CM=()=>window.LADDER_CARDMAP||{};
const has=s=>{ const c=CM()[s]; return !!(c&&c[2]>0); };
const lab=s=>(CM()[s]||[s.replace(/^r0*(\d+)/,'$1')])[0];
const here=()=>(location.pathname.split('/').pop()||'').replace(/\.html$/,'');
const xs=()=>get(XK,{});
/* which steps, rungs and floors hold the x: a rung when every core step with cards holds it, a floor when every rung does */
function units(){ const X=xs(), M=window.LADMAP||[], out=new Set();
  M.forEach(([fl,rungs])=>{ let fx=rungs.length>0;
    rungs.forEach(([r,core,annex])=>{ core.concat(annex).forEach(([s])=>{ if(X[s]) out.add(s); });
      const w=core.filter(([s])=>has(s)), rx=w.length>0&&w.every(([s])=>X[s]); if(rx) out.add('rung '+r); fx=fx&&rx; });
    if(fx) out.add('floor '+fl); });
  return out; }
function rich(el,t){ el.innerHTML=''; String(t).split(/(\$[^$]+\$)/).forEach(p=>{ if(/^\$[^$]+\$$/.test(p)){ const sp=document.createElement('span'), x=p.slice(1,-1);
    if(window.katex){ try{ katex.render(x,sp,{throwOnError:false,strict:false}); }catch(e){ sp.textContent=x; } } else sp.textContent=x; el.appendChild(sp); }
  else el.appendChild(document.createTextNode(p)); }); }
const shuffle=a=>{ for(let i=a.length-1;i>0;i--){ const j=Math.floor(Math.random()*(i+1)); [a[i],a[j]]=[a[j],a[i]]; } return a; };
const decks={};
function load(deck){ if(decks[deck]) return decks[deck]; window.LADDER_CARDS=window.LADDER_CARDS||{};
  return decks[deck]=new Promise(res=>{ const s=document.createElement('script'); s.src='cards/'+deck+'.js'; s.onload=()=>res(true); s.onerror=()=>{ delete decks[deck]; res(false); }; document.head.appendChild(s); }); }
/* one step's cards, dealt into host; every card missed comes back until it is known; the last one known earns the x */
function deal(host,s,done){ const c=CM()[s]; if(!c){ host.innerHTML='<p class="sk-n">This step has no crosswalk cards.</p>'; return; }
  host.innerHTML='<p class="sk-n">Dealing…</p>';
  load(c[1]).then(ok=>{ const all=(window.LADDER_CARDS||{})[c[0]]||[];
    if(!ok||!all.length){ host.innerHTML='<p class="sk-n">This step’s cards are still being made.</p>'; return; }
    document.querySelectorAll('#cards').forEach(e=>e.remove());
    const box=document.createElement('div'); box.id='cards'; box.className='cd-in'; host.innerHTML=''; host.appendChild(box);
    const rec=get('cards:record',{}); let queue=shuffle(all.map((x,i)=>Object.assign({id:c[0]+'#'+i},x))), n=0, right=0;
    const show=()=>{ if(!box.isConnected) return;
      if(!queue.length){ const X=xs(), first=!X[s]; X[s]={t:Date.now(),n,right}; put(XK,X);
        box.innerHTML='<div class="cd-card"><p class="cd-q aq-cwdone">'+CHI+' <span>'+(first?'Crosswalk x earned. ':'')+right+' of '+n+' at first sight; every card missed came back until it was known.</span></p></div>';
        setTimeout(()=>done&&done(),first?1400:900); return; }
      const k=queue.shift(), opts=shuffle([k.a].concat(shuffle((k.w||[]).slice()).slice(0,3)));
      box.innerHTML='<div class="cd-card"><div class="cd-q"></div><div class="cd-opts"></div><div class="cd-why" hidden></div><div class="cd-foot"><span class="cd-n">'+queue.length+' left</span><button class="cd-next" hidden>next →</button></div></div>';
      rich(box.querySelector('.cd-q'),k.q); const ob=box.querySelector('.cd-opts'); let ans=false;
      opts.forEach(o=>{ const b=document.createElement('button'); b.type='button'; b.className='cd-o'; rich(b,o); ob.appendChild(b);
        b.onclick=()=>{ if(ans) return; ans=true; const good=o===k.a;
          ob.querySelectorAll('.cd-o').forEach((x,i)=>{ if(opts[i]===k.a) x.classList.add('right'); });
          if(!good){ b.classList.add('wrong'); queue.splice(Math.min(queue.length,2+Math.floor(Math.random()*3)),0,k); }
          if(!k._seen){ n++; if(good) right++; k._seen=true; }
          const r=rec[k.id]||{r:0,w:0}; good?r.r++:r.w++; rec[k.id]=r; put('cards:record',rec);
          const w=box.querySelector('.cd-why'); if(k.why){ rich(w,k.why); w.hidden=false; }
          const nx=box.querySelector('.cd-next'); nx.hidden=false; nx.onclick=show; }; }); };
    show(); }); }
/* the pane: every step reached that has cards, by floor and rung, as the Understanding pane lists them */
function fill(el){ const P=get('pages:done',{}), M=window.LADMAP||[], U=units(), X=xs(), me=here();
  const reach=s=>{ if(P[s]||s===me) return true; if(window.LadderUnlock&&LadderUnlock.reachedStep&&LadderUnlock.reachedStep(s)) return true; /* allunlock */ try{ const F=window.LadderFV, f=F&&F.furthest&&F.furthest(); if(!f||f.ord==null||!F.placeOf) return false; const pl=F.placeOf(s); return pl!=null&&Math.floor(f.ord/1000)>=pl; }catch(e){ return false; } };
  const row=s=>'<li class="aq-cwr'+(X[s]?' sk-done':'')+'"><button type="button" class="sk-msit aq-cws" data-stem="'+s+'">'+esc(lab(s))+'</button> <span class="sk-st">'
    +(X[s]?'<span class="aq-x">'+CHI+'</span> finished':CM()[s][2]+' cards')+'</span><div class="aq-deal" hidden></div></li>';
  const pill=(label,inner)=>'<details class="sk-wing sk-star sk-star-teal"><summary aria-label="'+label+', crosswalk x earned: its cards">'+CHI+' '+label+'</summary>'+inner+'</details>';
  const fls=[]; M.forEach(([fl,rungs])=>{ const rs=[]; rungs.forEach(([r,core,annex])=>{ const ss=core.concat(annex).map(x=>x[0]).filter(s=>has(s)&&reach(s)); if(ss.length) rs.push([r,ss]); }); if(rs.length) fls.push([fl,rs]); });
  const rung=([r,ss])=>U.has('rung '+r)?'<li class="sk-wingli">'+pill('rung '+r,'<ul class="sk-list">'+ss.map(row).join('')+'</ul>')+'</li>':ss.map(row).join('');
  const mine=has(me)&&reach(me);
  el.innerHTML=(mine?(X[me]?pill('this step','<ul class="sk-list">'+row(me)+'</ul>'):'<details class="sk-fl" open><summary>this step</summary><ul class="sk-list">'+row(me)+'</ul></details>'):'')
    +(fls.length?'<p class="sk-n">The crosswalk cards of every step you have reached. Every card missed comes back until it is known; know all of a step’s cards for its crosswalk x.</p>'
      +fls.map(([fl,rs],i)=>'<details class="sk-fl"'+(i===fls.length-1&&!mine?' open':'')+'><summary>floor '+fl+'</summary><ul class="sk-list">'+rs.map(rung).join('')+'</ul></details>').join('')
    :'<p class="sk-n">Nothing is reached yet. Each step’s crosswalk cards come here as soon as you reach it.</p>');
  el.querySelectorAll('.aq-cws').forEach(b=>b.onclick=()=>{ const d=b.parentElement.querySelector('.aq-deal'), open=!d.hidden;
    el.querySelectorAll('.aq-deal').forEach(x=>{ x.hidden=true; x.innerHTML=''; }); el.querySelectorAll('.aq-cws.on').forEach(x=>x.classList.remove('on'));
    if(open) return; d.hidden=false; b.classList.add('on'); deal(d,b.dataset.stem,()=>{ const sc=el.closest('#stick'), y=sc?sc.scrollTop:0; fill(el); if(sc) sc.scrollTop=y; }); }); }
/* every pane: a floor is a button; a cleared floor's button takes its icon */
const ICON={un:STAR,ms:STAR,sq:WING,cw:CHI}, NAME={un:'blue star',ms:'gold star',sq:'wings',cw:'crosswalk x'};
function won(k){ if(k==='cw') return units(); const U=window.__starUnits?window.__starUnits():null; return new Set(U?(k==='un'?U.blue:k==='ms'?U.gold:U.wings):[]); }
const OPEN={};
function floorify(pane,k){ const ds=[...pane.querySelectorAll(':scope>details.sk-fl')]; if(!ds.length) return; const W=won(k);
  ds.forEach(d=>{ const sm=d.querySelector(':scope>summary'), txt=sm?sm.textContent.trim():'', m=txt.match(/^floor\s+(\S+)/), got=!!m&&W.has('floor '+m[1]);
    const w=document.createElement('div'); w.className='aq-fl'+(d.classList.contains('sk-here')?' aq-here':'');
    const b=document.createElement('button'); b.type='button'; b.className='aq-flb'+(got?' aq-won':''); const key=k+'|'+txt; if(key in OPEN) d.open=OPEN[key]; b.setAttribute('aria-expanded',String(d.open));
    if(got) b.setAttribute('aria-label',txt+', '+NAME[k]+' earned');
    b.innerHTML=(got?'<span class="aq-fli">'+ICON[k]+'</span>':'')+'<span class="aq-fll">'+esc(txt)+'</span><span class="aq-flv" aria-hidden="true">▾</span>';
    const body=document.createElement('div'); body.className='aq-flbody'; body.hidden=!d.open;
    [...d.childNodes].forEach(n=>{ if(n!==sm) body.appendChild(n); });
    b.onclick=()=>{ body.hidden=!body.hidden; OPEN[key]=!body.hidden; b.setAttribute('aria-expanded',String(!body.hidden)); };
    w.appendChild(b); w.appendChild(body); d.replaceWith(w); }); }
function floors(pane,k){ floorify(pane,k); new MutationObserver(()=>floorify(pane,k)).observe(pane,{childList:true}); }
/* the index: a step row shows its x beside the ruler or gold star once earned */
function indexX(){ const X=xs(); document.querySelectorAll('.rungs .cwx').forEach(e=>e.remove());
  document.querySelectorAll('section.rung li.built').forEach(li=>{ const a=li.querySelector(':scope>.t>a'), m=a&&(a.getAttribute('href')||'').match(/^([^#.]+)\.html/); if(!m||!X[m[1]]) return;
    let tr=li.querySelector(':scope>.tr'); if(!tr) return; const s=document.createElement('span'); s.className='cwx'; s.title='crosswalk finished'; s.setAttribute('aria-label','crosswalk x earned'); s.innerHTML=CHI;
    tr.insertBefore(s,tr.firstChild); tr.hidden=false; }); }
/* a finished rung's badge: the x beside the star once the rung holds it (Andrew 16:34Z asked how it looks at each stage) */
function badgeX(){ const U=units(); document.querySelectorAll('section.rung.rfin').forEach(sec=>{ const n=((sec.querySelector('li.k-theory>.n')||{}).textContent||'').trim(), line=sec.querySelector('.rfin-line'); if(!line) return;
    let x=line.querySelector(':scope>.rfin-x'); const got=U.has('rung '+n);
    if(got&&!x){ x=document.createElement('span'); x.className='rfin-x'; x.title='crosswalk finished'; x.setAttribute('aria-label','crosswalk x earned'); x.innerHTML=CHI; const b=line.querySelector('.rfin-badge'); line.insertBefore(x,b?b.nextSibling:line.firstChild); }
    else if(!got&&x) x.remove(); }); }
if(window.LadderMeasure&&LadderMeasure.indexIcons){ const o=LadderMeasure.indexIcons; LadderMeasure.indexIcons=function(){ return Promise.resolve(o.apply(this,arguments)).then(v=>{ try{ indexX(); badgeX(); }catch(e){} return v; }); }; }
window.LadderCrosswalk={fill,deal,units,floors,indexX,badgeX};
})();
/* aqunwrap */ /* 2026-11-14 (Andrew 17:21Z): the Understanding pane on Answering Questions unwraps each step's understanding questions
   into the pane. Tap a step's name and its questions open under it, read from the step's own page. Ticking a question in either place
   ticks it in both: in the pane it is saved under the step's own marks (marks:<its title>, with a fresh time so sync keeps it), and the
   step's blue star is reported as the step page reports it; on the step page a tick shows at once in the pane while it is open. */
(function(){
'use strict';
const VAR=/^(?:[^.\s]+\.\d+\.\d+|\d+[a-z]+\d+\.\d+)$/;
const STAR='<svg viewBox="0 0 24 24" width="15" height="15" aria-hidden="true"><path fill="currentColor" d="M12 2l2.9 6.6 7.1.7-5.4 4.8 1.6 7L12 17.4 5.8 21.1l1.6-7L2 9.3l7.1-.7z"/></svg>';
const J=(k,d)=>{ try{ const v=LS.getItem(k); return v==null?d:JSON.parse(v); }catch(e){ return d; } };
const put=(k,v)=>{ try{ LS.setItem(k,JSON.stringify(v)); }catch(e){} };
const here=()=>window.ladderPage?ladderPage():(location.pathname.split('/').pop()||'').replace(/\.html$/,'');
const live=()=>[...document.querySelectorAll('.qid')].filter(o=>!o.closest('#desk,#stick'));
const origin=id=>live().find(o=>o.textContent.trim()===id);
/* a step's page, read once: its title (the key its marks live under) and its question lists */
const got={};
function load(stem){ return got[stem]||(got[stem]=fetch(stem+'.html').then(r=>r.ok?r.text():Promise.reject(new Error(r.status))).then(t=>{
    const d=new DOMParser().parseFromString(t,'text/html'), ols=[...d.querySelectorAll('.sayback ol')].filter(o=>!o.closest('#desk,#stick'));
    const title=(d.title||'').trim()||new URL(stem+'.html',location.href).pathname;
    return {title,ols,chs:[...d.querySelectorAll('.chq .chid')].filter(e=>!e.closest('#desk')).map(e=>e.textContent.trim())}; })
  .catch(e=>{ delete got[stem]; throw e; })); }
const keyOf=info=>window.__titledKey?__titledKey('marks:',info.title):'marks:'+info.title;
/* which ids are ticked: on this page, as its own question labels show; on another step, from its saved marks */
function doneSet(stem,info){ const S=new Set();
  if(stem===here()&&live().length){ live().forEach(o=>{ if(o.classList.contains('done')) S.add(o.textContent.trim()); }); return S; }
  const st=J(keyOf(info),{})||{}; Object.keys(st).forEach(k=>{ if(st[k]&&k.startsWith('q:')) S.add(k.slice(2)); }); return S; }
/* another step's report, worked out as that page's progress() works it out */
function report(stem,info){ const st=J(keyOf(info),{})||{}, req=[], opt=[];
  info.ols.forEach(o=>o.querySelectorAll('.qid').forEach(q=>{ const id=q.textContent.trim(); if(!VAR.test(id)) return; (q.closest('li.opt')?opt:req).push(!!st['q:'+id]); }));
  if(!req.length&&!opt.length) return;
  const all=req.length>0&&req.every(Boolean), any=req.concat(opt).some(Boolean), optAll=opt.every(Boolean), CH={n:info.chs.length,d:info.chs.filter(c=>st['c:'+c]).length};
  if(window.MarksSync&&MarksSync.reportPage) MarksSync.reportPage(stem,all,any,optAll,opt.length>0,CH);
  else { const m=J('pages:done',{})||{}; m[stem]={v:all,a:any,o:optAll,h:opt.length>0,cn:CH.n,cd:CH.d,t:Date.now()}; put('pages:done',m); }
  if(window.__barStats) window.__barStats(); }
function tick(stem,info,id){
  if(stem===here()){ const o=origin(id); if(o&&o.__tick){ o.__tick(); return; } }
  const KEY=keyOf(info), st=J(KEY,{})||{}, k='q:'+id; st[k]=!st[k]; put(KEY,st);
  const T=J(KEY+':t',{})||{}; T[k]=Date.now(); put(KEY+':t',T); /* the step page's sync keeps the newer time */
  report(stem,info); paint(stem); }
/* every open copy of a step's questions, kept alike */
const boxes={};
function paint(stem){ const B=(boxes[stem]||[]).filter(b=>b.el.isConnected); boxes[stem]=B; if(!B.length) return;
  const D=doneSet(stem,B[0].info);
  B.forEach(b=>{ b.el.querySelectorAll('.qid').forEach(q=>{ const id=q.textContent.trim();
      if(VAR.test(id)) q.classList.toggle('done',D.has(id));
      else { const mine=[...b.el.querySelectorAll('.qid')].map(x=>x.textContent.trim()).filter(x=>x.startsWith(id+'.')&&VAR.test(x)); q.classList.toggle('done',mine.length>0&&mine.every(x=>D.has(x))); } });
    if(b.st){ const v=!!((J('pages:done',{})||{})[stem]||{}).v; b.st.innerHTML=v?'<span class="aq-star">'+STAR+'</span> every question cleared':'questions open'; } }); }
function render(el){ el.querySelectorAll('[data-tex-inline]').forEach(e=>{ if(window.Rung&&Rung.tex) Rung.tex(e,e.getAttribute('data-tex-inline'),false); });
  el.querySelectorAll('[data-tex]').forEach(e=>{ if(window.Rung&&Rung.tex) Rung.tex(e,e.getAttribute('data-tex'),true); }); }
function open(stem,q,st){ q.innerHTML='<p class="sk-n">Unwrapping…</p>';
  load(stem).then(info=>{ q.innerHTML='';
    if(!info.ols.length){ q.innerHTML='<p class="sk-n">This step has no understanding questions; it ticks itself once it is read.</p>'; return; }
    const ol=document.createElement('ol'); ol.className='stql'; q.appendChild(ol); /* one list for the whole step; each question keeps its own label */
    info.ols.forEach(o=>[...o.children].forEach(li=>{ const c=document.importNode(li,true); c.querySelectorAll('[id]').forEach(e=>e.removeAttribute('id')); ol.appendChild(c); }));
    render(q);
    q.querySelectorAll('.qid').forEach(e=>{ const id=e.textContent.trim();
      if(!VAR.test(id)){ e.classList.add('auto'); e.title='ticks itself when every question in this group is ticked'; return; }
      e.style.cursor='pointer'; e.setAttribute('role','button'); e.tabIndex=0;
      const go=ev=>{ ev.preventDefault(); ev.stopPropagation(); tick(stem,info,id); };
      e.addEventListener('click',go); e.addEventListener('keydown',ev=>{ if(ev.key==='Enter'||ev.key===' ') go(ev); }); });
    (boxes[stem]=boxes[stem]||[]).push({el:q,info,st}); paint(stem); })
  .catch(()=>{ q.innerHTML='<p class="sk-n">This step’s questions could not be read just now. <a href="'+stem+'.html">Open the step</a>.</p>'; }); }
/* the pane, as understand() drew it: each step's name now unwraps its questions; the step's own link stays beside it */
function bind(pane){
  pane.querySelectorAll('a.aq-step').forEach(a=>{ const stem=(a.getAttribute('href')||'').replace(/\.html.*$/,''), li=a.closest('li'); if(!stem||!li) return;
    const b=document.createElement('button'); b.type='button'; b.className='aq-unw'; b.setAttribute('aria-expanded','false'); b.dataset.stem=stem;
    b.innerHTML='<span class="aq-unwv" aria-hidden="true">▸</span>'+a.innerHTML;
    const go=document.createElement('a'); go.className='aq-go'; go.href=a.getAttribute('href'); go.textContent='step page'; go.setAttribute('aria-label','open step '+a.textContent.trim());
    const st=li.querySelector('.sk-st'); a.replaceWith(b); if(st) st.after(document.createTextNode(' '),go); else b.after(document.createTextNode(' '),go);
    const q=document.createElement('div'); q.className='aq-qs dq aq-unwq'; q.hidden=true; li.appendChild(q);
    b.onclick=()=>{ const v=q.hidden; q.hidden=!v; b.setAttribute('aria-expanded',String(v)); b.querySelector('.aq-unwv').textContent=v?'▾':'▸'; if(v&&!q.dataset.made){ q.dataset.made='1'; open(stem,q,st); } }; });
  /* this step: understand() cloned the page's questions; a tick made on the page now shows here too */
  const me=here(), mine=pane.querySelector('.aq-qs:not(.aq-unwq)');
  if(mine&&live().length){ (boxes[me]=boxes[me]||[]).push({el:mine,info:{title:document.title,ols:[],chs:[]},st:null});
    if(!window.__aqUnwObs){ window.__aqUnwObs=new MutationObserver(()=>{ Object.keys(boxes).forEach(s=>{ if(s===here()) paint(s); }); });
      live().forEach(o=>window.__aqUnwObs.observe(o,{attributes:true,attributeFilter:['class']})); } } }
/* a tick made on the step page reaches every open copy of the step at once (the observer above); on a return to the pane after
   another page, the pane is drawn again from the saved marks */
window.LadderUnwrap={bind,load,tick,paint,report}; /* stalerec: report too */
})();
/* qslide */ /* 2026-11-14 (Andrew 17:40Z): on the question's screen the address and its kind sit on a line of their own above the centred question */
(function(){ const mark=()=>{ document.querySelectorAll('.sayback ol>li>.ph').forEach(ph=>{ if(ph.closest('#desk,#stick')) return; const n=ph.nextSibling; if(n&&n.nodeType===1&&n.classList.contains('qbr')) return; const b=document.createElement('i'); b.className='qbr'; b.setAttribute('aria-hidden','true'); ph.after(b); }); };
  if(document.readyState==='loading') document.addEventListener('DOMContentLoaded',mark); else mark(); })();
/* aqsky */ /* 2026-11-14 (Andrew 17:40Z, item 4): the infinity series steps the blue sky has supplied come into the Understanding pane
   as an "Endless floor" group, one row per step, with the same unwrap and two-way ticks as every other step (aqunwrap). */
(function(){
'use strict';
const STAR='<svg viewBox="0 0 24 24" width="15" height="15" aria-hidden="true"><path fill="currentColor" d="M12 2l2.9 6.6 7.1.7-5.4 4.8 1.6 7L12 17.4 5.8 21.1l1.6-7L2 9.3l7.1-.7z"/></svg>';
const esc=t=>String(t).replace(/&/g,'&amp;').replace(/</g,'&lt;');
const J=(k,d)=>{ try{ const v=LS.getItem(k); return v==null?d:JSON.parse(v); }catch(e){ return d; } };
function add(el){ const S=window.LadderSky; if(!S||!S.load) return;
  S.load().then(L=>{ if(!el.isConnected||el.querySelector('.aq-skyl')) return;
    const n=window.LADDER_DESK?L.length:Math.min(S.count?S.count():0,L.length); if(!n) return;
    const P=J('pages:done',{})||{}, C=window.LADDER_CARDMAP||{};
    const rows=L.slice(0,n).reverse(); /* newest on top, as under the blue sky button */
    const lab=x=>(C[x.page]||[])[0]||('∞'+(x.s||String(x.n).replace(/^·/,'')));
    const li=x=>'<li><a class="aq-step" href="'+x.page+'.html">'+esc(lab(x))+' · '+esc(x.title)+'</a> <span class="sk-st">'+(P[x.page]&&P[x.page].v?'<span class="aq-star">'+STAR+'</span> every question cleared':'questions open')+'</span></li>';
    const d=document.createElement('details'); d.className='sk-fl aq-sky';
    d.innerHTML='<summary>Endless floor · infinity series</summary><ul class="sk-list aq-skyl">'+rows.map(li).join('')+'</ul>';
    const none=el.querySelector(':scope>p.sk-n'); if(none&&/Nothing is reached yet/.test(none.textContent)) none.textContent='The understanding questions of every step you have reached. Clear every question on a step for its blue star.';
    el.appendChild(d); if(window.LadderUnwrap) LadderUnwrap.bind(d); }).catch(()=>{}); }
window.LadderSkyAQ={add};
})();
/* skystar */ /* 2026-11-14 (Andrew 17:47Z): an infinity series row on the index gets the footing list and blue star of every other step:
   x/n footings understood, the star filled once every understanding question is ticked (the step's pages:done v). */
(function(){
'use strict';
let feet=null;
function load(){ return feet||(feet=window.LADDER_SKYFEET?Promise.resolve(window.LADDER_SKYFEET):new Promise(res=>{ const s=document.createElement('script'); s.src='skyfeet.js'; s.onload=()=>res(window.LADDER_SKYFEET||{}); s.onerror=()=>res({}); document.head.appendChild(s); })); }
const esc=t=>String(t).replace(/&/g,'&amp;').replace(/</g,'&lt;');
function dress(ol){ load().then(F=>{ ol.querySelectorAll(':scope>li.k-sky').forEach(li=>{ if(li.querySelector(':scope>details.flist')) return;
    const a=li.querySelector(':scope>.t>a'), stem=a&&(a.getAttribute('href')||'').replace(/\.html.*$/,''), ft=stem&&F[stem]; if(!ft||!ft.length) return;
    const d=document.createElement('details'); d.className='stidx flist';
    d.innerHTML='<summary></summary><ol>'+ft.map(([id,t])=>'<li><a href="'+stem+'.html#'+esc(id)+'"><span class="fn">'+esc(id)+'</span> '+esc(t)+'</a></li>').join('')+'</ol>';
    li.appendChild(d); });
  if(window.__footCount){ if(window.LADDER_UND) __footCount(); else setTimeout(()=>{ if(window.__footCount) __footCount(); },1500); } }); }
window.LadderSkyFeet={dress,load};
})();
/* sidepanels */ /* 2026-11-15 (Andrew 04:33Z): on a desktop the footing view, the toolbox and the open tool sit side by side; none takes the screen.
   Toolbox screens (Laundry, Techs Read, Graph View, Tech Deck, Cellar, Settings) open in a column right of the toolbox; the screens
   built on #stick (Answering Questions, the Measuring Stick, Standing Questions, Annexes, the cellar) and the crosswalk take that column too. */
(function(){ 'use strict';
const MQ=window.matchMedia?matchMedia('(min-width:1200px)'):null;
const on=()=>!!(MQ&&MQ.matches);
window.LadderSide=Object.assign(window.LadderSide||{},{on});
function stickGone(){ const s=document.getElementById('stick'); if(s){ s.remove(); document.body.classList.remove('stickopen'); } }
function cardsGone(){ const c=document.querySelector('body>#cards:not(.cd-in)'); if(!c) return; if(window.LadderCards&&LadderCards.close) LadderCards.close(); if(c.isConnected) c.remove(); document.body.classList.remove('cardsopen'); }
function start(){ const desk=document.getElementById('desk'); if(!desk){ if(document.readyState!=='complete') setTimeout(start,200); return; }
  /* one tool at a time: a toolbox screen closes a #stick screen or the crosswalk, and the other way round; the toolbox stays */
  new MutationObserver(()=>{ if(on()&&desk.classList.contains('toolpage')){ stickGone(); cardsGone(); } }).observe(desk,{attributes:true,attributeFilter:['class']});
  new MutationObserver(ms=>{ if(!on()) return; ms.forEach(m=>m.addedNodes.forEach(n=>{ if(n.nodeType!==1) return;
    if(n.id==='stick'){ if(desk.classList.contains('toolpage')&&LadderSide.toolOff) LadderSide.toolOff(); cardsGone(); }
    else if(n.id==='cards'&&!n.classList.contains('cd-in')){ if(desk.classList.contains('toolpage')&&LadderSide.toolOff) LadderSide.toolOff(); stickGone(); } })); }).observe(document.body,{childList:true}); }
if(document.readyState==='loading') document.addEventListener('DOMContentLoaded',start); else start();
})();

/* stepunlocks */ /* 2026-11-15 (Andrew 04:33Z): each footing's understanding-question slide is titled "Answering Questions", slug "here or in the
   toolbox", with a button opening a pane of what the step unlocks: its understanding questions, crosswalk, measuring stick and standing
   questions, and a way into the Laundry when the step opens new pools (laundry-new.js, made by mklnew.js). */
(function(){ 'use strict';
const CHI='<svg class="aq-chi" viewBox="20 20 280 300" width="15" height="16" aria-hidden="true"><path d="M262,64 C220,118 130,226 66,292" fill="none" stroke="#5fd13a" stroke-width="22" stroke-linecap="round"/><path fill="currentColor" d="M38,92 C52,52 98,44 124,86 L216,262 C228,284 246,290 270,276 L276,286 C246,318 196,316 176,280 L88,112 C76,90 58,88 46,100 Z"/></svg>', STAR='<svg viewBox="0 0 24 24" width="15" height="15" aria-hidden="true"><path fill="currentColor" d="M12 2l2.9 6.6 7.1.7-5.4 4.8 1.6 7L12 17.4 5.8 21.1l1.6-7L2 9.3l7.1-.7z"/></svg>', WING='<svg viewBox="0 0 28 14" width="24" height="12" aria-hidden="true"><path fill="currentColor" d="M13.4 9.2C11 3.6 6.4.9.8.8c1 3 2.4 5 4.4 6.2-1 .5-1.7 1.1-2.2 1.9 1.9.9 3.8 1 5.2.7-.6 1-.8 2-.5 3.2 1.4.4 3.4-.2 5.7-3.6z"/><path fill="currentColor" transform="matrix(-1 0 0 1 28 0)" d="M13.4 9.2C11 3.6 6.4.9.8.8c1 3 2.4 5 4.4 6.2-1 .5-1.7 1.1-2.2 1.9 1.9.9 3.8 1 5.2.7-.6 1-.8 2-.5 3.2 1.4.4 3.4-.2 5.7-3.6z"/></svg>';
const esc=t=>String(t).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/"/g,'&quot;');
const get=(k,d)=>{ try{ const v=JSON.parse(LS.getItem(k)||'null'); return v==null?d:v; }catch(e){ return d; } };
const stem=()=>window.ladderPage?ladderPage():(location.pathname.split('/').pop()||'').replace(/\.html$/,'');
const CM=()=>window.LADDER_CARDMAP||{};
const once={};
function script(src,test){ if(test&&test()) return Promise.resolve(true); if(once[src]) return once[src];
  return once[src]=new Promise(res=>{ const s=document.createElement('script'); s.src=src; s.onload=()=>res(true); s.onerror=()=>res(false); document.head.appendChild(s); }); }
function rich(el,t){ el.innerHTML=''; String(t).split(/(\$[^$]+\$)/).forEach(p=>{ if(/^\$[^$]+\$$/.test(p)){ const sp=document.createElement('span'), x=p.slice(1,-1);
    if(window.katex){ try{ katex.render(x,sp,{throwOnError:false,strict:false}); }catch(e){ sp.textContent=x; } } else sp.textContent=x; el.appendChild(sp); } else el.appendChild(document.createTextNode(p)); }); }
const mine=el=>!el.closest('#desk,#stick,.aqu');
const srcQs=()=>{ const a=[...document.querySelectorAll('section.step .sayback ol')].filter(mine); return a.length?a:[...document.querySelectorAll('.wrap .sayback ol, .wrap #qs ol')].filter(mine); };
const origin=t=>[...document.querySelectorAll('.qid,.id')].find(o=>mine(o)&&o.textContent.trim()===t);
function measures(s){ const S=window.LadderStick; if(!S||!S.where) return []; const w=S.where(s); if(!w) return [];
  if(w.core&&w.core[w.core.length-1]===s) return w.lastRung?[['floor',w.fl,'measure floor '+w.fl]]:[['rung',w.r,'measure rung '+w.r]]; return [['step',s,'measure this step']]; }
function msState(sc,k){ const S=window.LadderStick; const c=S&&S.certKey?get('cert:'+S.certKey(sc,k),null):null; return c?(c.via==='measure'?'measured ahead':'measured '+(c.score||'')):'not yet measured'; }
function sqState(id){ const r=get('sq:'+id,{}); return r.done?'answered':(r.until&&r.until>Date.now()?'resting':''); }
function laundry(){ const d=document.getElementById('desk'), b=document.getElementById('deskbtn'); if(d&&!d.classList.contains('open')&&b) b.click(); const t=d&&d.querySelector('.dtabs [data-p="rand"]'); if(t) t.click(); }
const LBL={un:'Understanding',cw:'Crosswalk',ms:'Measuring Stick',sq:'Standing Questions'};
function fill(pane){ const s=stem(); pane.innerHTML='<p class="aqu-n">Gathering what this step unlocks…</p>';
  Promise.all([window.LadderStick&&LadderStick.maps?LadderStick.maps().catch(()=>null):null,script('sq/index.js',()=>window.LADDER_SQINDEX),script('sq/titles.js',()=>window.LADDER_SQTITLES),script('laundry-new.js',()=>window.LADDER_LNEW)]).then(()=>{
    const qs=srcQs(), c=CM()[s], ms=measures(s), sq=((window.LADDER_SQINDEX||{})[s]||[]), ln=+((window.LADDER_LNEW||{})[s]||0), rb=document.querySelector('#desk .dtabs [data-p="rand"]');
    const nq=qs.reduce((a,o)=>a+o.querySelectorAll(':scope>li').length,0), X=get('cards:x',{}), P=get('pages:done',{});
    const K=[]; if(nq) K.push('un'); if(c&&c[2]>0) K.push('cw'); if(ms.length) K.push('ms'); if(sq.length) K.push('sq');
    const sub={un:(P[s]&&P[s].v?STAR+' ':'')+nq+' question'+(nq===1?'':'s'),cw:(X[s]?CHI+' ':'')+(c?c[2]:0)+' cards',ms:ms.map(m=>m[0]==='step'?'this step':m[0]+' '+m[1]).join(''),sq:sq.length+' question'+(sq.length===1?'':'s')};
    pane.innerHTML='';
    if(!K.length&&!(ln>0)){ pane.innerHTML='<p class="aqu-n">This step unlocks no questions of its own.</p>'; return; }
    const bar=document.createElement('div'); bar.className='aqu-bar'; bar.innerHTML=K.map(k=>'<button type="button" class="aqu-k aqu-k-'+k+'" data-k="'+k+'" aria-pressed="false"><b>'+LBL[k]+'</b><span>'+sub[k]+'</span></button>').join('');
    pane.appendChild(bar); const box={};
    K.forEach(k=>{ const d=document.createElement('div'); d.className='aqu-sub aqu-s-'+k; d.hidden=true; box[k]=d; pane.appendChild(d); });
    if(ln>0&&rb&&!rb.classList.contains('lk-hide')){ const p=document.createElement('p'); p.className='aqu-lp'; p.innerHTML='<button type="button" class="aqu-l">Laundry · '+ln+' new pool'+(ln===1?'':'s')+' <span aria-hidden="true">→</span></button>'; p.firstChild.onclick=e=>{ e.preventDefault(); e.stopPropagation(); laundry(); }; pane.appendChild(p); }
    const made={};
    const make={
      un:d=>{ const w=document.createElement('div'); w.className='aqu-ql';
        qs.forEach(o=>o.querySelectorAll(':scope>li').forEach(li=>{ const id=li.querySelector('.qid,.id'); const t=id?id.textContent.trim():''; const r=document.createElement('div'); r.className='aqu-q';
          const c2=li.cloneNode(true); c2.querySelectorAll('[id]').forEach(e=>e.removeAttribute('id')); c2.querySelectorAll('.qid,.id,.ph,.qbr').forEach(e=>e.remove());
          r.innerHTML='<button type="button" class="aqu-qid" data-q="'+esc(t)+'">'+esc(t)+'</button><div class="aqu-qt"></div>'; while(c2.firstChild) r.lastChild.appendChild(c2.firstChild);
          w.appendChild(r); }));
        const paint=()=>w.querySelectorAll('.aqu-qid').forEach(b=>{ const o=origin(b.dataset.q); b.classList.toggle('done',!!(o&&o.classList.contains('done'))); });
        w.querySelectorAll('.aqu-qid').forEach(b=>b.onclick=e=>{ e.preventDefault(); e.stopPropagation(); const o=origin(b.dataset.q); if(o&&o.__tick){ o.__tick(); paint(); } });
        paint(); d.__paint=paint; d.appendChild(w);
        /* a tick made on the page or in the toolbox repaints this pane too */
        const mo=new MutationObserver(paint); w.querySelectorAll('.aqu-qid').forEach(b=>{ const o=origin(b.dataset.q); if(o) mo.observe(o,{attributes:true,attributeFilter:['class']}); }); },
      cw:d=>{ if(window.LadderCrosswalk&&LadderCrosswalk.deal) LadderCrosswalk.deal(d,s,()=>{ const b=bar.querySelector('.aqu-k-cw span'); if(b) b.innerHTML=CHI+' '+(c?c[2]:0)+' cards'; }); else d.innerHTML='<p class="aqu-n">The crosswalk is still loading.</p>'; },
      ms:d=>{ d.innerHTML='<p class="aqu-n">Fresh Laundry questions from this section’s own pools; 80% passes and gives the gold star.</p><ul class="aqu-list">'+ms.map(([sc,k,l])=>'<li><button type="button" class="aqu-go" data-s="'+sc+'" data-k="'+esc(k)+'">'+esc(l)+'</button> <span class="aqu-st">'+msState(sc,k)+'</span></li>').join('')+'</ul>';
        d.querySelectorAll('.aqu-go').forEach(b=>b.onclick=e=>{ e.preventDefault(); e.stopPropagation(); const sc=b.dataset.s; if(window.LadderStick) LadderStick.sit(sc,sc==='step'?b.dataset.k:+b.dataset.k,{via:'stick'}); }); },
      sq:d=>{ const TT=window.LADDER_SQTITLES||{};
        d.innerHTML='<p class="aqu-n">Each walks a branching path: a path to its answer, or a debate to the bottom of one line of inquiry.</p><ul class="aqu-list">'+sq.map(([id,kind,txt,has])=>'<li'+(get('sq:'+id,{}).done?' class="aqu-done"':'')+'><button type="button" class="aqu-go" data-id="'+esc(id)+'"'+(has?'':' disabled')+'>'+esc(id)+'</button> <span class="aqu-tt"></span> <span class="aqu-st">'+(kind==='debate'?'debate':'')+(sqState(id)?(kind==='debate'?' · ':'')+sqState(id):'')+'</span></li>').join('')+'</ul>';
        d.querySelectorAll('.aqu-tt').forEach((e,i)=>rich(e,TT[sq[i][0]]||sq[i][2]||''));
        d.querySelectorAll('.aqu-go').forEach(b=>b.onclick=e=>{ e.preventDefault(); e.stopPropagation(); if(window.LadderStanding) LadderStanding.walk(b.dataset.id,{stem:s}); }); } };
    bar.querySelectorAll('.aqu-k').forEach(b=>b.onclick=e=>{ e.preventDefault(); e.stopPropagation(); const k=b.dataset.k, v=box[k].hidden; box[k].hidden=!v; b.classList.toggle('on',v); b.setAttribute('aria-pressed',String(v));
      if(v&&!made[k]){ made[k]=true; make[k](box[k]); } else if(v&&box[k].__paint) box[k].__paint(); });
  }); }
function mark(){ document.querySelectorAll('.sayback').forEach(sb=>{ if(sb.closest('#desk,#stick')||sb.querySelector(':scope>.aqh')||!sb.querySelector('ol')) return;
  const h=document.createElement('div'); h.className='aqh'; h.innerHTML='<span class="aqh-s">here or in the toolbox</span><span class="aqh-t">Answering Questions</span>';
  const h3=sb.querySelector(':scope>h3'); if(h3) h3.after(h); else sb.prepend(h);
  const w=document.createElement('div'); w.className='aqu'; w.innerHTML='<button type="button" class="aqu-b" aria-expanded="false"><span>Unlocked by this step</span><span class="aqu-v" aria-hidden="true">▾</span></button><div class="aqu-pane" hidden></div>';
  sb.appendChild(w); const b=w.firstChild, pane=w.lastChild;
  b.onclick=e=>{ e.preventDefault(); e.stopPropagation(); const v=pane.hidden; pane.hidden=!v; b.setAttribute('aria-expanded',String(v)); b.classList.toggle('on',v); if(v&&!pane.dataset.made){ pane.dataset.made='1'; fill(pane); } }; }); }
if(document.readyState==='loading') document.addEventListener('DOMContentLoaded',mark); else mark();
/* a crosswalk x earned anywhere (this slide's pane or the toolbox's Crosswalk pane) shows in both */
function cwSync(){ const X=get('cards:x',{}), s=stem(), c=CM()[s];
  document.querySelectorAll('.aqu-k-cw span').forEach(e=>{ e.innerHTML=(X[s]?CHI+' ':'')+(c?c[2]:0)+' cards'; });
  const pane=document.querySelector('#stick .aq-p-cw'); if(pane&&!pane.hidden&&pane.childNodes.length&&!pane.querySelector('#cards')&&window.LadderCrosswalk){ const sc=pane.closest('#stick'), y=sc?sc.scrollTop:0; LadderCrosswalk.fill(pane); if(sc) sc.scrollTop=y; } }
new MutationObserver(ms=>{ for(const m of ms) for(const n of m.addedNodes){ if(n.nodeType===1&&(n.classList.contains('aq-cwdone')||(n.querySelector&&n.querySelector('.aq-cwdone')))){ setTimeout(cwSync,1700); return; } } }).observe(document.documentElement,{childList:true,subtree:true});
window.LadderStepUnlocks={mark,fill,cwSync};
})();

/* blankdraws r3 applied */

/* under pressure (Andrew 2026-11-22): the Settings button is the way to the rung Steps Towards Symbolizing Induction into Action */
document.addEventListener('click',e=>{ const b=e.target.closest&&e.target.closest('.recpress'); if(!b) return;
  try{ localStorage.setItem('ladder:pressure',String(Date.now())); }catch(_){} let L=null; try{ L=JSON.parse(localStorage.getItem('nook:last')||'null'); }catch(_){} const to=(L&&/^dbt(g|m|ie|er|dt)$/.test(L.page)?L.page+'.html#'+L.id:'dbtg.html'); /* the nook: its summary (G's title screen, Andrew 2026-11-23 19:21Z) on the first press, then pick up where you left off */
  /* anti-drama (Andrew 2026-11-23): a 1.7 second jogging load screen before the nook opens */
  e.preventDefault(); e.stopPropagation(); if(document.getElementById('antidrama')) return;
  const o=document.createElement('div'); o.id='antidrama'; o.setAttribute('role','status'); o.setAttribute('aria-label','anti-drama');
  o.innerHTML='<p>'+'anti-drama'.split('').map((c,i)=>'<s aria-hidden="true" style="animation-delay:'+(i*70)+'ms">'+c+'</s>').join('')+'</p>';
  document.body.appendChild(o); setTimeout(()=>{ location.href=to; },1700);
  window.addEventListener('pageshow',ev=>{ if(ev.persisted) o.remove(); }); /* coming back with the back button: no stuck screen */ },true);
