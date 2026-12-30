/* 30·stat5 How Do You Draw an Honest Range? (statistics, rung 30). Techniques: error-bar, coverage, belt, share-range,
   free-quantity, ratio-range, maximise-away, sign-and-size. Numbers only from the page: sixteen plants, a spread of 8 cm, a
   wander bar of 8 ÷ √16 = 2 cm, a 95% arm of 1.96 × 2 = 3.9 cm; the largest of five fleet numbers M = 412, P(M/θ ≤ u) = u to
   the 5, free of θ, turned round for θ.
   Teaching cases: counts that are squares (4 to 100) so the wander bar is exact; two or three readings and cut chances 1/4, 1/8,
   1/9, 1/16, whose roots are exact, for the free-quantity range.
   Stations: error-bar (a spread of single readings to the wander bar, both in centimetres; a wander bar to the 95% arm).
   Number link: free-quantity (the largest reading to the top end of the range).
   No link: coverage sums binomial chances like 0.95 to the 20 that the page rounds; the belt is read from a table of bands; the
   share-range, ratio-range and maximise-away ranges are roots of quadratics or come through e to a power, not exact; the
   sign-and-size chances are read from bell tables. */
//@nl
const W_r30stat5=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isInteger(v)?Q(v):null):v; if(!q||!(q.p>0)||q.q>12||q.p>999||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
/* free-quantity: the largest M of n readings even on 0 to θ: M/θ at most u with chance u to the n; cut where that chance is c, θ up to M/u */
nl('30·stat5.top',{cite:'the free-quantity technique',mk:()=>pick([{n:2,c:'1/4',u:Q(1,2)},{n:2,c:'1/9',u:Q(1,3)},{n:3,c:'1/8',u:Q(1,2)},{n:2,c:'1/16',u:Q(1,4)}]),
  say:(p,x,nm)=>'numbers run from 1 up to an unknown top, and the largest of '+(p.n===2?'two':'three')+' seen, taken as dropped evenly up to the top, is '+nm+'; the share largest ÷ top is at most u with chance u to the power '+p.n+', whatever the top, and the range drops the shares whose chance is below '+p.c+': give the top end of the range, the largest over that u',
  f:(x,p)=>{ const m=wh(x); return m&&m>=2?qd(x,p.u):null; },
  w:(x,p)=>W_r30stat5(qd(x,p.u),[['the cut chance is used with no root taken',qd(x,p.n===2?qm(p.u,p.u):qm(p.u,qm(p.u,p.u)))],['the largest is multiplied by u, not divided',qm(x,p.u)],['the largest seen is taken as the top',x],['the largest is multiplied by the count seen',qm(x,Q(p.n))]]),
  ln:(x,p,r)=>'u = '+qs(p.u)+' since '+qs(p.u)+' to the '+p.n+' is '+p.c+': '+qs(x)+' ÷ '+qs(p.u)+' = '+r});
sd('30·stat5.largest','30·stat5','largest numbers seen',()=>pick([12,20,36,45,60,100,120,150,200]));
//@st
const OK_r30stat5=v=>{ if(!v||!(v.p>0)||!nice(v)||!isFinite(v.p/v.q)) return false; for(const E of [9,6,3,0,-3,-6,-9]){ const k=1-E; let n=v.p, d=v.q; if(k>=0) n=n*Math.pow(10,k); else d=d*Math.pow(10,-k); if(n%d===0){ const t=n/d; if(t>=10&&t<10000) return true; } } return false; };
const V_r30stat5=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!v||!OK_r30stat5(v)||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
/* error-bar: the spread width of single readings to the wander bar, width ÷ √n */
T('30·stat5.wander','30·stat5','centimetres','centimetres','the error-bar technique',
  q=>{ if(!(qf(q.v)>0)) return null; const n=pk([4,9,16,25,36,64,100].filter(n=>OK_r30stat5(qd(q.v,Q(Math.round(Math.sqrt(n))))))); return n?{n,r:Math.round(Math.sqrt(n))}:null; },
  p=>'that is the spread width of single readings in a group of '+p.n+', and the wander bar on the group’s plotted average is one width of the average either side, the spread width over the root of the count: find the wander bar in centimetres',
  (p,x)=>qd(x,Q(p.r)),
  (p,x)=>V_r30stat5(qd(x,Q(p.r)),[[qd(x,Q(p.n)),'the width is divided by the count, not its root'],[x,'the spread bar of single readings is drawn instead'],[qm(x,Q(p.r)),'the width is multiplied by the root of the count']]));
/* error-bar: a wander bar to the arm of the 95% interval, 1.96 widths */
T('30·stat5.arm','30·stat5','centimetres','centimetres','the error-bar technique',
  q=>qf(q.v)>0&&OK_r30stat5(qm(q.v,Q(49,25)))?{}:null,
  ()=>'that is the wander bar on a plotted average, one width of the average either side of the dot; a bar for the 95% interval reaches 1.96 widths either side: find the arm of the 95% bar in centimetres',
  (p,x)=>qm(x,Q(49,25)),
  (p,x)=>V_r30stat5(qm(x,Q(49,25)),[[x,'the wander bar is read as the 95% interval'],[qm(x,Q(329,200)),'the one-sided 5% point, 1.645, is used'],[qm(x,Q(49,50)),'the 1.96 is split between the two sides']]));
//@src
S('30·stat5.s_plants','30·stat5','centimetres','the spread of plant heights',()=>{ const n=pk([4,6,8,10,12,15]), w=pk(WHO); return {v:Q(n),story:w+' measures a group of tomato plants at '+AT()+': their heights spread with a width of '+n+' centimetres.'}; });
