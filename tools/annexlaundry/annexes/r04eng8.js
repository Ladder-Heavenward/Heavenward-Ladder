/* 4·eng8 Why Do the Work in Stages? (engineering, rung 4: whole numbers, powers as the page uses them). Techniques: stage,
   preparing, ordering, counting-orders. Numbers only from the page: a hand drill, one pair 3 turns, two pairs 3 · 3 = 9; clay
   64 mm to 1 mm in three stages, each opening a quarter of the last; baths of 30 degrees each, n · 30; a filler of 10 g fast and 1 g
   slow strokes, 47 g in 4 + 7 = 11; a loop of 4 steps (grip, push, release, return), 50 steps rest at release, 2; 4 jobs in
   4 · 3 · 2 · 1 = 24 orders, 6 good with two chains of two. Pairs of ratio 2 and lumps other than 64 mm are made-up cases.
   Stations reuse turns and millimetres (same unit in and out, so not walked back).
   All techniques linked. */
//@nl
const W3_r04eng8=(r,c)=>{ const o=[]; for(const [why,v] of c){ if(!(Number.isInteger(v)&&v>0&&v<=999)||(r&&v===r)||o.some(z=>z[1].p===v)) continue; o.push([why,Q(v)]); } return o.slice(0,3); };
/* stage: stages that each add a fixed amount add, n stages of d give n · d */
nl('4·eng8.baths',{cite:'the stage technique',mk:()=>({d:pick([30,30,10,20])}),
  say:(p,x,nm)=>'a liquid is cooled by '+nm+' baths in a row, and each bath cools it by '+p.d+' degrees; give the degrees it is cooled by in all',
  f:(x,p)=>{ const n=wh(x); return n!==null&&n>=2&&n*p.d<=999?Q(n*p.d):null; },
  w:(x,p)=>{ const n=wh(x); return W3_r04eng8(n*p.d,[['the baths and the degrees are added',n+p.d],['one bath’s cooling is taken for the whole row',p.d],['the cooling is taken to multiply like a ratio',Math.pow(p.d,n)],['one bath is left out',(n-1)*p.d],['one bath is counted twice',(n+1)*p.d]]); },
  ln:(x,p,r)=>'amounts add: '+qs(x)+' · '+p.d+' = '+r});
/* preparing: fast strokes of 10 g take the quotient, slow strokes of 1 g the remainder */
nl('4·eng8.fill',{cite:'the preparing technique',mk:()=>({}),
  say:(p,x,nm)=>'a filler puts in 10 grams a stroke fast and 1 gram a stroke slowly, fast first, and must reach '+nm+' grams exactly; give the strokes it makes in all',
  f:x=>{ const n=wh(x); if(n===null||n<11||n>999||n%10===0) return null; const r=Math.floor(n/10)+n%10; return W3_r04eng8(r,[['',n],['',Math.floor(n/10)],['',Math.floor(n/10)+1],['',n%10],['',Math.floor(n/10)*10]]).length===3?Q(r):null; },
  w:x=>{ const n=wh(x); return W3_r04eng8(Math.floor(n/10)+n%10,[['the slow strokes alone are counted, one for every gram',n],['the remainder is forgotten',Math.floor(n/10)],['the remainder is taken as one more fast stroke',Math.floor(n/10)+1],['only the slow strokes are counted',n%10]]); },
  ln:(x,p,r)=>qs(x)+' = 10 · '+Math.floor(wh(x)/10)+' + '+(wh(x)%10)+': '+Math.floor(wh(x)/10)+' + '+(wh(x)%10)+' = '+r});
/* ordering: a loop of k stages that repeats stands, after n steps, at the remainder of n by k */
nl('4·eng8.loop',{cite:'the ordering technique',mk:()=>({k:pick([4,4,3,5,6])}),
  say:(p,x,nm)=>'a machine runs a loop of '+p.k+' stages, numbered 0 to '+(p.k-1)+', over and over from stage 0; give the stage it stands at after '+nm+' steps',
  f:(x,p)=>{ const n=wh(x); if(n===null||n<=2*p.k||n>999||n%p.k===0) return null; const r=n%p.k; return W3_r04eng8(r,[['',Math.floor(n/p.k)],['',p.k-r],['',r+1],['',n-p.k]]).length===3?Q(r):null; },
  w:(x,p)=>{ const n=wh(x), r=n%p.k; return W3_r04eng8(r,[['the whole loops are counted, not the stage',Math.floor(n/p.k)],['the steps are counted back from the next whole loop',p.k-r],['the stages are counted from 1',r+1],['only one loop is taken off',n-p.k]]); },
  ln:(x,p,r)=>qs(x)+' = '+p.k+' · '+Math.floor(wh(x)/p.k)+' + '+r+', so stage '+r});
/* counting-orders: n stages can be done in n factorial orders */
nl('4·eng8.orders',{cite:'the counting-orders technique',mk:()=>({}),
  say:(p,x,nm)=>'a job has '+nm+' stages done one at a time, any of them first; give how many orders they can be done in',
  f:x=>{ const n=wh(x); if(n===null||n<3||n>6) return null; let r=1; for(let i=2;i<=n;i++) r*=i; return Q(r); },
  w:x=>{ const n=wh(x); let r=1; for(let i=2;i<=n;i++) r*=i; return W3_r04eng8(r,[['one order is counted for each stage',n],['only the first two places are counted',n*(n-1)],['the stages are added down to one, not multiplied',n*(n+1)/2],['each stage is taken as first or not',Math.pow(2,n)],['a stage is let into every place again, as if it could be done twice',n*n]]); },
  ln:(x,p,r)=>{ const n=wh(x), a=[]; for(let i=n;i>=1;i--) a.push(i); return a.join(' · ')+' = '+r; }});
/* counting-orders: two jobs that keep their order and the rest in one chain: choose the two places */
nl('4·eng8.chains',{cite:'the counting-orders technique',mk:()=>({}),
  say:(p,x,nm)=>'a day has '+nm+' jobs done one at a time in two chains: 2 jobs that must keep their own order, and the rest, which must keep theirs; give how many orders are good',
  f:x=>{ const n=wh(x); return n!==null&&n>=4&&n<=44?Q(n*(n-1)/2):null; },
  w:x=>{ const n=wh(x); let f=1; for(let i=2;i<=n;i++) f*=i; return W3_r04eng8(n*(n-1)/2,[['the two places are chosen in order, not halved',n*(n-1)],['only one order is taken as good',1],['every order is counted',f],['one order is counted for each job',n]]); },
  ln:(x,p,r)=>'choose the 2 places of '+qs(x)+': '+qs(x)+' · '+(wh(x)-1)+' ÷ 2 = '+r});
sd('4·eng8.counts','4·eng8','stages, steps and grams',()=>pick([3,4,5,6,8,10,15,47,50,63]));
//@st
const V3_r04eng8=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!v||!(v.p>0)||v.q!==1||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
/* stage: turns of a hand drill's handle to turns of the bit, n pairs of ratio r in a row */
T('4·eng8.drill','4·eng8','turns','turns','the stage technique',
  (q,c)=>{ if(q.v.q!==1||q.v.p<1) return null; const m=pk([[2,3],[3,2],[2,2],[3,3]].filter(([n,r])=>q.v.p*Math.pow(r,n)<=20000)); return m?{n:m[0],r:m[1]}:null; },
  p=>'those are turns of a hand drill’s handle; the drill has '+p.n+' pairs of wheels in a row, each pair turning the next shaft '+p.r+' times for every turn it is given: find the turns of the bit',
  (p,x)=>qm(x,Q(Math.pow(p.r,p.n))),
  (p,x)=>V3_r04eng8(qm(x,Q(Math.pow(p.r,p.n))),[[qm(x,Q(p.r*p.n)),'the ratios of the pairs are added, not multiplied'],[qm(x,Q(p.r)),'only one pair is counted'],[qm(x,Q(Math.pow(p.n,p.r))),'the power is turned round'],[qa(x,Q(Math.pow(p.r,p.n))),'the ratio is added to the turns']]));
/* stage: millimetres of a lump to millimetres after n stages, each opening a quarter of the last */
T('4·eng8.crush','4·eng8','millimetres','millimetres','the stage technique',
  (q,c)=>{ if(q.v.q!==1) return null; const n=pk([2,3].filter(n=>q.v.p%Math.pow(4,n)===0&&q.v.p/Math.pow(4,n)>=1)); return n?{n}:null; },
  p=>'that is the size of a lump of clay broken in '+p.n+' stages in a row, each stage’s opening a quarter of the last, so each stage leaves pieces a quarter the size: find the size of the pieces after the last stage, in millimetres',
  (p,x)=>Q(x.p/Math.pow(4,p.n)),
  (p,x)=>V3_r04eng8(Q(x.p/Math.pow(4,p.n)),[[Q(x.p/Math.pow(4,p.n-1)),'one stage is left out'],[Q(x.p/(4*p.n)),'the stages’ quarters are added, as if '+p.n+' stages of 4 made '+(4*p.n)],[Q(x.p/Math.pow(4,p.n+1)),'one stage is counted twice'],[Q(x.p/4),'only the first stage is counted']]));
//@src
S('4·eng8.s_drill','4·eng8','turns','a hand drill',()=>{ const n=pk([2,3,4,5,6,10]), w=pk(WHO); return {v:Q(n),story:w+' turns the handle of a hand drill at '+AT()+' '+n+' times.'}; });
S('4·eng8.s_clay','4·eng8','millimetres','a lump of clay',()=>{ const n=pk([64,64,128,192,256,320]), w=pk(WHO); return {v:Q(n),story:w+' measures a lump of clay for a grinder at '+AT()+': it is '+n+' mm across.'}; });
