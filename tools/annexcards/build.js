#!/usr/bin/env node
/* Phase H: branching trees for the standing questions (gap build 2 copy: parts/ beside this file).
   usage: node build.js STAGE/docs OUT
   Reads parts/<stem>.js (module.exports = {chid: tree}) beside this file, checks every tree,
   and writes OUT/sq/<stem>.js, OUT/sq/has.js and OUT/sq/index.js (the "has a tree" flag set).
   Tree shapes are the ones rung.js reads (0.3.1 standing questions):
   challenge: {kind, start, n:{id:{t, c:[{t, why, go|win|fail}]}}}
   debate:    {kind, start, areas:[...], n:{id:{t, area, c:[{t, cost, faces, go}]} | {t, area, end:1}}} */
'use strict';
const fs=require('fs'), path=require('path');
const [docs,out]=process.argv.slice(2);
if(!docs||!out){ console.error('usage: node build.js STAGE/docs OUT'); process.exit(2); }
const P=path.join(__dirname,'parts');
const idx=fs.readFileSync(path.join(docs,'sq','index.js'),'utf8');
const I=JSON.parse(idx.slice(idx.indexOf('{'),idx.lastIndexOf('}')+1));
const bad=[]; const err=(c,m)=>bad.push(c+': '+m);
function hash(t){ let h=2166136261; for(let i=0;i<t.length;i++){ h^=t.charCodeAt(i); h=Math.imul(h,16777619); } return h>>>0; }
function check(chid,T,kind){
  if(T.kind!==kind) err(chid,'kind '+T.kind+' but the index says '+kind);
  const N=T.n||{}; if(!N[T.start]) err(chid,'no start node');
  const seen=new Set(); const q=[T.start]; let wins=0, ends=0;
  while(q.length){ const id=q.pop(); if(seen.has(id)) continue; seen.add(id); const n=N[id]; if(!n){ err(chid,'missing node '+id); continue; }
    if(typeof n.t!=='string'||!n.t.trim()) err(chid,id+' has no text');
    if(T.kind==='challenge'){
      if(!Array.isArray(n.c)||n.c.length<2) err(chid,id+' needs two or more choices');
      (n.c||[]).forEach((c,k)=>{ const kinds=['go','win','fail'].filter(x=>c[x]!=null); if(kinds.length!==1) err(chid,id+'.'+k+' needs exactly one of go, win, fail');
        if(!c.t||!c.why) err(chid,id+'.'+k+' needs t and why'); if(c.go!=null){ if(!N[c.go]) err(chid,id+'.'+k+' goes nowhere'); else q.push(c.go); } if(c.win) wins++; });
      if(!(n.c||[]).some(c=>c.go!=null||c.win)) err(chid,id+' has no right path');
    } else {
      if(typeof n.area!=='number'||!(T.areas||[])[n.area]) err(chid,id+' has no area');
      if(n.end){ ends++; if(n.c) err(chid,id+' is a leaf with choices'); if(n.area<(T.areas||[]).length-2) err(chid,id+' ends outside the last two areas'); }
      else { if(!Array.isArray(n.c)||n.c.length<2) err(chid,id+' needs two or more choices');
        (n.c||[]).forEach((c,k)=>{ if(!c.t||!c.cost||!c.faces) err(chid,id+'.'+k+' needs t, cost and faces'); if(!N[c.go]) err(chid,id+'.'+k+' goes nowhere'); else q.push(c.go); }); }
    } }
  Object.keys(N).forEach(id=>{ if(!seen.has(id)) err(chid,'node '+id+' is never reached'); });
  if(T.kind==='challenge'&&!wins) err(chid,'no winning end'); if(T.kind==='debate'&&!ends) err(chid,'no leaf');
  const txt=JSON.stringify(T); if(/—|theorem|lemma|conjecture|\bdebt/i.test(txt)) err(chid,'a word the pages keep out');
}
const stems=fs.readdirSync(P).filter(f=>/\.js$/.test(f)).map(f=>f.slice(0,-3)).sort();
let text=idx, trees=0; const done=[];
fs.mkdirSync(path.join(out,'sq'),{recursive:true});
for(const stem of stems){
  const part=require(path.join(P,stem+'.js')); const rows=I[stem]; if(!rows){ err(stem,'not a step in sq/index.js'); continue; }
  const kinds={}; rows.forEach(r=>kinds[r[0]]=r[1]);
  for(const chid of Object.keys(part)){ if(!kinds[chid]){ err(chid,'not a standing question of '+stem); continue; } check(chid,part[chid],kinds[chid]);
    const at=text.indexOf('['+JSON.stringify(chid)+','); if(at<0){ err(chid,'not found in the index text'); continue; }
    let i=at, depth=0, str=false; for(;i<text.length;i++){ const ch=text[i]; if(str){ if(ch==='\\') i++; else if(ch==='"') str=false; } else if(ch==='"') str=true; else if(ch==='[') depth++; else if(ch===']'){ depth--; if(!depth) break; } }
    const ent=text.slice(at,i+1); if(!/,[01]\]$/.test(ent)){ err(chid,'index entry has no flag'); continue; }
    text=text.slice(0,at)+ent.replace(/,[01]\]$/,',1]')+text.slice(i+1); trees++; }
  /* the parts list the right path first; the built file orders each challenge node's choices by a fixed hash, so the right one is not always on top */
  const mixed={}; for(const chid of Object.keys(part)){ const T=JSON.parse(JSON.stringify(part[chid])); if(T.kind==='challenge') for(const id of Object.keys(T.n)){ const n=T.n[id]; if(!n.c) continue;
      n.c=n.c.map((c,k)=>[hash(chid+'/'+id+'/'+k+'/'+c.t),c]).sort((x,y)=>x[0]-y[0]).map(x=>x[1]); } mixed[chid]=T; }
  fs.writeFileSync(path.join(out,'sq',stem+'.js'),'/* standing question trees, '+stem+' (ladder-work/phaseH) */\nwindow.LADDER_SQ=Object.assign(window.LADDER_SQ||{},'+JSON.stringify(mixed)+');\n');
  done.push(stem);
}
if(bad.length){ console.error(bad.join('\n')); console.error('STOPPED: '+bad.length+' faults, nothing to release'); process.exit(1); }
const hasTxt=fs.readFileSync(path.join(docs,'sq','has.js'),'utf8'); const had=JSON.parse(hasTxt.slice(hasTxt.indexOf('['),hasTxt.lastIndexOf(']')+1));
const order=Object.keys(I); const has=[...new Set(had.concat(done))].sort((a,b)=>order.indexOf(a)-order.indexOf(b));
fs.writeFileSync(path.join(out,'sq','has.js'),hasTxt.slice(0,hasTxt.indexOf('['))+JSON.stringify(has)+hasTxt.slice(hasTxt.lastIndexOf(']')+1));
fs.writeFileSync(path.join(out,'sq','index.js'),text);
const J=JSON.parse(text.slice(text.indexOf('{'),text.lastIndexOf('}')+1)); let flagged=0,all=0; Object.values(J).forEach(v=>v.forEach(r=>{ all++; if(r[3]) flagged++; }));
console.log('steps with trees '+has.length+'; trees in this build '+trees+'; questions with a tree '+flagged+' of '+all);
