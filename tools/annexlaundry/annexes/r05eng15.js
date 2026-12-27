/* 5·eng15 How Does an Invisible Leak Show Itself? (engineering, rung 5). Techniques: share-in-view, mark, tell, self-warning.
   Numbers only from the page: an air line 12 m long with 3 m in the open, 1/4 in view, 3/4 hidden; a smell noticed at a fifth of the
   danger level of 5 in 100, so at 1 in 100, five times short of danger; a pump usually running 2 minutes a day, now 10, five times;
   120 litres in, 114 out, 6 unaccounted for, 1/20 escaping; a bearing running at 60 degrees, its plug melting at 90, 3/2 of it.
   Other lengths, shares and levels are stated cases. Every technique linked. */
//@nl
const ok_r05eng15=r=>r&&r.p>0&&r.p<=999&&r.q<=12?r:null;
const W_r05eng15=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=typeof v==='number'?Q(v):v; if(!ok_r05eng15(q)||qe(q,r)||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
/* share-in-view: a line x metres long with k metres in the open; the hidden share, where no sign says nothing */
nl('5·eng15.hidden',{cite:'the share-in-view technique',mk:()=>({k:pick([1,2,3,4,5,6])}),
  say:(p,x,nm)=>'a line runs '+nm+' metres along a wall, and only '+p.k+' metre'+(p.k===1?' of it is':'s of it are')+' in the open; give the share of the line that is hidden, where seeing no leak says nothing',
  f:(x,p)=>qpos(x)&&qlt(Q(p.k),x)?ok_r05eng15(qd(qsub(x,Q(p.k)),x)):null,
  w:(x,p)=>W_r05eng15(qd(qsub(x,Q(p.k)),x),[['the share in view is given, not the share hidden',qd(Q(p.k),x)],['the hidden metres are given, not their share',qsub(x,Q(p.k))],['the hidden part is put over the part in view, not over the whole line',qd(qsub(x,Q(p.k)),Q(p.k))],['the share is turned upside down',qd(x,qsub(x,Q(p.k)))]]),
  ln:(x,p,r)=>'('+qs(x)+' − '+p.k+') ÷ '+qs(x)+' = '+r});
/* mark: the added smell must be noticed at a fifth of the danger level */
nl('5·eng15.mark',{cite:'the mark technique',mk:()=>({}),
  say:(p,x,nm)=>'a gas could burn once it makes up '+nm+' parts in 100 of the air, and the smell added to it must be noticed at a fifth of that level; give the level, in parts in 100, at which a nose must notice it',
  f:x=>qpos(x)&&qlt(x,Q(101))?ok_r05eng15(qd(x,Q(5))):null,
  w:x=>W_r05eng15(qd(x,Q(5)),[['the smell is set to be noticed at the danger level itself, leaving no room to act',x],['the danger level is multiplied by five, not divided',qm(x,Q(5))],['a fifth is taken off the danger level instead of taken of it',qsub(x,Q(1,5))],['a fifth of 100 is used, not a fifth of the danger level',20]]),
  ln:(x,p,r)=>qs(x)+' × 1/5 = '+r});
/* tell: how long a self-emptying pump runs, against its usual time, as a ratio */
nl('5·eng15.pump',{cite:'the tell technique',mk:()=>({u:pick([2,3,4,5,6])}),
  say:(p,x,nm)=>'a pump that empties a space by itself usually runs '+p.u+' minutes a day and now runs '+nm+' minutes a day; give how many times its usual running that is, the ratio that says whether to look for a leak',
  f:(x,p)=>qpos(x)?ok_r05eng15(qd(x,Q(p.u))):null,
  w:(x,p)=>W_r05eng15(qd(x,Q(p.u)),[['the usual time is taken off, not divided into',qsub(x,Q(p.u))],['the ratio is turned upside down',qd(Q(p.u),x)],['the two times are multiplied',qm(x,Q(p.u))],['the usual time is added, not divided into',qa(x,Q(p.u))]]),
  ln:(x,p,r)=>qs(x)+' ÷ '+p.u+' = '+r});
sd('5·eng15.counts','5·eng15','line lengths, danger levels and pump minutes',()=>pick([5,8,10,12,15,16,20,24]));
//@st
const V_r05eng15=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!v||!(v.p>0)||v.p>99999||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
const sub_r05eng15=(a,b)=>qa(a,qn(b));
/* share-in-view: metres of line to metres where a look cannot vouch for it */
T('5·eng15.view','5·eng15','metres','metres','the share-in-view technique',
  q=>{ if(qf(q.v)>1000) return null; const s=pk([Q(1,4),Q(1,3),Q(1,2),Q(2,3),Q(3,4)].filter(s=>nice(qm(q.v,sub_r05eng15(Q(1),s))))); return s?{s}:null; },
  p=>'that is the length of a line run along a wall, of which only '+qs(p.s)+' is in the open and the rest behind boards; seeing no leak counts only for the part in view: find the length where no sign says nothing, in metres',
  (p,x)=>qm(x,sub_r05eng15(Q(1),p.s)),
  (p,x)=>V_r05eng15(qm(x,sub_r05eng15(Q(1),p.s)),[[qm(x,p.s),'the length in view is given'],[x,'the whole line is taken as unchecked'],[sub_r05eng15(x,p.s),'the share is taken off the length as if it were metres']]));
/* tell: litres metered in to litres unaccounted for, the far meter reading a share of what went in */
T('5·eng15.balance','5·eng15','litres','litres','the tell technique',
  q=>{ if(qf(q.v)>99999) return null; const r=pk([Q(19,20),Q(9,10),Q(4,5),Q(3,4),Q(24,25)].filter(r=>nice(qm(q.v,sub_r05eng15(Q(1),r))))); return r?{r}:null; },
  p=>'that is what a meter at the near end of a closed main counts going in over a day, and the meter at the far end counts '+qs(p.r)+' of it coming out; what goes in less what comes out has escaped: find the litres unaccounted for',
  (p,x)=>qm(x,sub_r05eng15(Q(1),p.r)),
  (p,x)=>V_r05eng15(qm(x,sub_r05eng15(Q(1),p.r)),[[qm(x,p.r),'the far meter’s reading is given, not the difference'],[x,'only the near meter is read'],[qm(qm(x,p.r),sub_r05eng15(Q(1),p.r)),'the share escaping is taken of what comes out, not of what goes in']]));
/* self-warning: degrees of normal running to the degrees a melting plug is set at, well past normal */
T('5·eng15.plug','5·eng15','degrees','degrees','the self-warning technique',
  q=>{ if(qf(q.v)>400||qf(q.v)<10) return null; const k=pk([Q(3,2),Q(4,3),Q(5,4)].filter(k=>nice(qm(q.v,k)))); return k?{k}:null; },
  p=>'that is the heat a bearing reaches in normal running, and the plug that lets in a reserve of oil is set to melt at '+qs(p.k)+' times it, well past normal running so it acts only on the fault: find the melting heat, in degrees',
  (p,x)=>qm(x,p.k),
  (p,x)=>V_r05eng15(qm(x,p.k),[[x,'the plug is set at the normal running heat, so it gives way with no fault'],[qd(x,p.k),'the heat is divided by the ratio, setting the plug below normal running'],[qa(x,p.k),'the ratio is added to the heat']]));
//@src
S('5·eng15.s_main','5·eng15','litres','water metered into a main',()=>{ const n=pk([120,200,240,400,600,1200]), w=pk(WHO); return {v:Q(n),story:w+' reads the meter where water goes into a closed main at '+AT()+': '+n.toLocaleString('en-US')+' litres in a day.'}; });
S('5·eng15.s_line','5·eng15','metres','an air line along a wall',()=>{ const n=pk([12,16,20,24,30]), w=pk(WHO); return {v:Q(n),story:w+' paces out an air line along the wall of a workshop at '+AT()+': '+n+' metres.'}; });
S('5·eng15.s_bearing','5·eng15','degrees','a bearing in normal running',()=>{ const n=pk([40,48,60,72,80]), w=pk(WHO); return {v:Q(n),story:w+' reads the heat of a bearing in normal running at '+AT()+': '+n+' degrees.'}; });
