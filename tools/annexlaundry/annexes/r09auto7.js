/* 9·auto7 How Does a Motorcycle Get Its Power to the Wheel? (road vehicles, rung 9). Techniques: primary, final-drive, sprocket.
   Numbers only from the page: crank gear 47 and clutch gear 85 (ratio about 1.81), top gear 1.04, sprockets 16 and 43, tyre rolls
   1.97 m a turn, chain links 15.875 mm, 20 links measured, stretch limit near 1.5 to 2 percent. The gear pairs, sprockets and tyre
   rolls in the links are made-up cases near the page's (whole-tooth pairs with small fractions).
   The final-drive technique is a trade of weight, upkeep and loss; it is linked through the chain's stretch, the one amount it measures. */
//@nl
const W3_r09auto7=(r,c)=>{ const o=[]; for(const [why,v] of c){ if(!v||!(v.p>0)||v.p>999||v.q>12||(r&&qe(v,r))||o.some(z=>qe(z[1],v))) continue; o.push([why,v]); } return o.slice(0,3); };
/* sprocket: stages on one line multiply, primary × gear × final */
nl('9·auto7.overall',{cite:'the sprocket technique',mk:()=>({g:pick([Q(5,4),Q(3,2),Q(2)]),F:pick([Q(5,2),Q(3),Q(8,3),Q(11,4)])}),
  say:(p,x,nm)=>'a motorcycle’s primary ratio is '+nm+', the gear in use '+qs(p.g)+' and the final ratio '+qs(p.F)+'; give the overall ratio, the crank’s turns for one turn of the wheel',
  f:(x,p)=>{ if(!qpos(x)||qlt(Q(5),x)) return null; const r=qm(qm(x,p.g),p.F); return r.p<=999&&r.q<=12?r:null; },
  w:(x,p)=>W3_r09auto7(qm(qm(x,p.g),p.F),[['the stage ratios are added, not multiplied',qa(qa(x,p.g),p.F)],['the final ratio is left out',qm(x,p.g)],['the gear in use is left out',qm(x,p.F)],['the primary ratio is left out',qm(p.g,p.F)]]),
  ln:(x,p,r)=>'overall = '+qs(x)+' × '+qs(p.g)+' × '+qs(p.F)+' = '+r});
/* sprocket: the final ratio is the rear sprocket's teeth over the front's */
nl('9·auto7.teeth',{cite:'the sprocket technique',mk:()=>({R:pick([36,40,42,45,48])}),
  say:(p,x,nm)=>'a motorcycle’s front sprocket has '+nm+' teeth and the sprocket on its back wheel '+p.R+'; give the final ratio, the front sprocket’s turns for one turn of the wheel',
  f:(x,p)=>{ const n=wh(x); if(!(n>=10&&n<=24)) return null; const r=Q(p.R,n); return r.q<=12?r:null; },
  w:(x,p)=>{ const n=wh(x); return W3_r09auto7(Q(p.R,n),[['the front’s teeth are put over the rear’s',Q(n,p.R)],['the teeth are taken away, not divided',Q(p.R-n)],['the rear sprocket’s teeth are taken as the ratio',Q(p.R)]]); },
  ln:(x,p,r)=>'final ratio = rear ÷ front = '+p.R+' ÷ '+qs(x)+' = '+r});
sd('9·auto7.counts','9·auto7','drive ratios and tooth counts',()=>pick([pick([Q(9,5),Q(5,3),Q(7,4),Q(3,2),Q(2)]),pick([12,14,15,16,18,20])]));
//@st
const V3_r09auto7=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!v||!(v.p>0)||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
/* primary: crank turns a minute to clutch turns a minute, crank gear's teeth over the clutch gear's */
T('9·auto7.primary','9·auto7','turns a minute','turns a minute','the primary technique',
  q=>{ if(qf(q.v)>15000) return null; const c=pk([[40,72],[30,54],[36,60],[40,70],[24,48],[30,45]].filter(([a,b])=>nice(qm(q.v,Q(a,b))))); return c?{a:c[0],b:c[1]}:null; },
  p=>'that is how fast a motorcycle’s crank turns, and a gear of '+p.a+' teeth on it meshes with a gear of '+p.b+' teeth on the clutch’s basket: find how fast the clutch turns, in turns a minute',
  (p,x)=>qm(x,Q(p.a,p.b)),
  (p,x)=>V3_r09auto7(qm(x,Q(p.a,p.b)),[[qm(x,Q(p.b,p.a)),'the ratio is used the wrong way up, so the clutch spins faster'],[x,'the gear pair is taken to keep the speed'],[qd(x,Q(p.b)),'the turns are divided by the clutch gear’s teeth alone']]));
/* sprocket: front sprocket turns a minute to wheel turns a minute, front teeth over rear teeth */
T('9·auto7.final','9·auto7','turns a minute','turns a minute','the sprocket technique',
  q=>{ if(qf(q.v)>12000) return null; const c=pk([[15,45],[16,48],[15,40],[16,40],[14,42],[17,51],[16,44]].filter(([a,b])=>nice(qm(q.v,Q(a,b))))); return c?{a:c[0],b:c[1]}:null; },
  p=>'that is how fast a motorcycle’s front sprocket turns, with '+p.a+' teeth, driving a chain round a sprocket of '+p.b+' teeth on the back wheel: find how fast the wheel turns, in turns a minute',
  (p,x)=>qm(x,Q(p.a,p.b)),
  (p,x)=>V3_r09auto7(qm(x,Q(p.a,p.b)),[[qm(x,Q(p.b,p.a)),'the final ratio is taken as front over rear'],[x,'the chain is taken to keep the speed, as if the sprockets were alike'],[qd(x,Q(p.b)),'the turns are divided by the rear sprocket’s teeth alone']]));
/* sprocket: wheel turns a minute to road speed, the tyre's roll a turn */
T('9·auto7.road','9·auto7','turns a minute','kilometres an hour','the sprocket technique',
  q=>{ const c=pk([['2',Q(2)],['1.8',Q(9,5)],['1.6',Q(8,5)]].filter(c=>{ const v=qm(q.v,qm(c[1],Q(3,50))); return nice(v)&&qf(v)<=400; })); return c?{s:c[0],c:c[1]}:null; },
  p=>'that is how fast a motorcycle’s back wheel turns, and its tyre rolls '+p.s+' m in a turn: find the road speed in kilometres an hour',
  (p,x)=>qm(x,qm(p.c,Q(3,50))),
  (p,x)=>V3_r09auto7(qm(x,qm(p.c,Q(3,50))),[[qm(x,p.c),'the metres a minute are given as they stand'],[qm(x,qm(p.c,Q(3,5))),'the metres an hour are divided by 100, not 1000'],[qd(qm(x,p.c),Q(60)),'the minutes are divided by 60, not multiplied']]));
/* final-drive: a chain's links to their span new, 15.875 mm a link; a new unit, since 'links' in the web counts DNA's linking */
SING['chain links']='chain link';
T('9·auto7.pitch','9·auto7','chain links','millimetres','the final-drive technique',
  q=>q.v.q===1&&q.v.p>=2&&q.v.p<=200?{}:null,
  ()=>'those are links of a new motorcycle chain, each 15.875 mm from pin to pin: find the span they measure new, in millimetres',
  (p,x)=>qm(x,Q(127,8)),
  (p,x)=>V3_r09auto7(qm(x,Q(127,8)),[[qm(x,Q(127,16)),'a link is taken as half a pitch'],[qm(qa(x,Q(-1)),Q(127,8)),'the gaps between pins are counted, one fewer than the links'],[qd(x,Q(127,8)),'the links are divided by the pitch']]));
/* final-drive: millimetres a chain has grown to its stretch in percent, over the span new */
T('9·auto7.stretch','9·auto7','millimetres','percent','the final-drive technique',
  q=>{ if(qf(q.v)>20) return null; const S=pk([300,320,400,500].filter(S=>nice(qm(q.v,Q(100,S))))); return S?{S}:null; },
  p=>'that is how far some links of a worn motorcycle chain have grown, and new they spanned '+p.S+' mm: find the stretch as a percent of the span new',
  (p,x)=>qm(x,Q(100,p.S)),
  (p,x)=>V3_r09auto7(qm(x,Q(100,p.S)),[[qd(qm(x,Q(100)),qa(x,Q(p.S))),'the worn span is used as the base'],[qd(x,Q(p.S)),'the share is not multiplied by 100'],[x,'the millimetres are taken as the percent']]));
//@src
S('9·auto7.s_links','9·auto7','chain links','a run of chain links',()=>{ const n=pk([10,16,20,40,100,110]), w=pk(WHO); return {v:Q(n),story:w+' counts off a run of links on a new motorcycle chain at '+AT()+': '+n+' links.'}; });
S('9·auto7.s_crank','9·auto7','turns a minute','a motorcycle engine',()=>{ const n=pk([3000,4500,6000,7200,9000]), w=pk(WHO); return {v:Q(n),story:w+' holds a motorcycle engine steady on a test stand at '+AT()+': '+n.toLocaleString('en-US')+' turns a minute.'}; });
S('9·auto7.s_chain','9·auto7','millimetres','a worn chain',()=>{ const n=pk([2,3,4,5,6,8]), w=pk(WHO); return {v:Q(n),story:w+' measures a run of links on a worn motorcycle chain at '+AT()+': they have grown '+n+' mm.'}; });
