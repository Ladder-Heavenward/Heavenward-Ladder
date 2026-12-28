/* 11·stat2 How Tightly Are Two Columns of a Table Tied? (statistics, rung 11). Techniques: corner, strength, guess-gain,
   beyond-chance, agreement-band, matched-bands. Numbers only from the page: corner score (8 − 2)/10; no-link count row total times
   column total over the whole count (50 · 60 / 100 = 30), misfit terms 10²/30 and 10²/20; guess gain (55 − 45)/55; beyond-chance
   (0.85 − 0.65)/(1 − 0.65); the scales’ mean difference 7.5 g and σ 3.1 g, band 7.5 ± 6.2; band terms 8 · 16/40, 18 · 20/60.
   Other leans, spreads, counts and chance rates are cases, said as cases.
   Units: only the agreement band has an amount with a unit (grams), so it gets the one station and a source; the rest are counts and
   shares, number links. The strength itself takes a square root of a non-square, which waits for its floor, so its link stops at the
   misfit sum’s terms and the no-link count. */
//@nl
const W3_r11stat2=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isInteger(v)&&v>0?Q(v):null):v; if(!q||!(q.p>0)||q.q<1||q.q>12||q.p>999||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
/* corner: n pairs, d of them in disagreeing corners, none on a line: (n − 2d) / n */
nl('11·stat2.corner',{cite:'the corner technique',mk:()=>({d:pick([1,2,3])}),
  say:(p,x,nm)=>'paired data has '+nm+' pairs, none on a mean line, and '+p.d+' of them '+(p.d===1?'sits':'sit')+' in a disagreeing corner, one above its mean and the other below; give the corner score',
  f:(x,p)=>{ const n=wh(x); return n&&n>2*p.d&&n<=60?qd(Q(n-2*p.d),Q(n)):null; },
  w:(x,p)=>{ const n=wh(x); return n?W3_r11stat2(qd(Q(n-2*p.d),Q(n)),[['only the agreeing corners are counted',qd(Q(n-p.d),Q(n))],['the count is not divided by the pairs',n-2*p.d],['the agreeing corners are put over the disagreeing',qd(Q(n-p.d),Q(p.d))],['the disagreeing share is given',qd(Q(p.d),Q(n))]]):[]; },
  ln:(x,p,r)=>'(('+qs(x)+' − '+p.d+') − '+p.d+') / '+qs(x)+' = '+r});
/* strength: a cell’s no-link count, its row total times its column total over the whole count */
nl('11·stat2.nolink',{cite:'the strength technique',mk:()=>{ const N=pick([50,60,100,120,200]); return {N,C:pick([N/2,N/5,(3*N)/5,(2*N)/5].filter(Number.isInteger))}; },
  say:(p,x,nm)=>'a table of '+p.N+' counts has a row totalling '+nm+' and a column totalling '+p.C+'; give the cell’s no-link count, what it would hold if the row and column had nothing to do with each other',
  f:(x,p)=>{ const R=wh(x); return R&&R>=1&&R<p.N?qd(Q(R*p.C),Q(p.N)):null; },
  w:(x,p)=>{ const R=wh(x); return R?W3_r11stat2(qd(Q(R*p.C),Q(p.N)),[['the row is split evenly between two columns',qd(Q(R),Q(2))],['the product is not divided by the whole count',R*p.C],['the row total is put over the column total',qd(Q(R),Q(p.C))],['the row is shared by the whole count, not by the column’s share of it',qd(Q(R),Q(p.N))]]):[]; },
  ln:(x,p,r)=>qs(x)+' · '+p.C+' / '+p.N+' = '+r});
/* strength: one cell’s term of the misfit sum, the gap squared over the no-link count */
nl('11·stat2.misfit',{cite:'the strength technique',mk:()=>({e:pick([10,20,25,30,40,50])}),
  say:(p,x,nm)=>'a cell’s real count sits '+nm+' away from its no-link count of '+p.e+'; give the cell’s term in the misfit sum',
  f:(x,p)=>{ const g=wh(x); return g&&g>=1&&g<=3*p.e?qd(Q(g*g),Q(p.e)):null; },
  w:(x,p)=>{ const g=wh(x); return g?W3_r11stat2(qd(Q(g*g),Q(p.e)),[['the gap is not squared',qd(Q(g),Q(p.e))],['the square is not divided by the no-link count',g*g],['the gap is doubled, not squared',qd(Q(2*g),Q(p.e))],['the no-link count is squared too',qd(Q(g*g),Q(p.e*p.e))]]):[]; },
  ln:(x,p,r)=>qs(x)+'² / '+p.e+' = '+r});
/* guess-gain: errors without the row a, errors knowing the row E: (a − E) / a; E is the first of a few counts, from a dealt start, that suits a */
const GE_r11stat2=(x,s)=>{ const a=wh(x), L=[2,3,5,10,15,20,30,45]; if(!a||a<3||a>200) return null; for(let k=0;k<L.length;k++){ const E=L[(s+k)%L.length]; if(E>=a) continue; const r=qd(Q(a-E),Q(a)); if(r.q<=12) return E; } return null; };
nl('11·stat2.gain',{cite:'the guess-gain technique',mk:()=>({s:rint(0,7)}),
  say:(p,x,nm)=>'guessing the commonest column every time makes '+nm+' errors, and guessing each row’s commonest column makes '+(GE_r11stat2(x,p.s)||1)+'; give the guess gain',
  f:(x,p)=>{ const E=GE_r11stat2(x,p.s); return E?qd(Q(wh(x)-E),Q(wh(x))):null; },
  w:(x,p)=>{ const E=GE_r11stat2(x,p.s); if(!E) return []; const a=wh(x); return W3_r11stat2(qd(Q(a-E),Q(a)),[['the errors removed are put over the errors left',qd(Q(a-E),Q(E))],['the share of errors left is given',qd(Q(E),Q(a))],['the errors removed are not divided',a-E],['the errors removed are put over the errors with the row added to them',qd(Q(a-E),Q(a+E))]]); },
  ln:(x,p,r)=>'('+qs(x)+' − '+GE_r11stat2(x,p.s)+') / '+qs(x)+' = '+r});
/* beyond-chance: a of N items agreed, chance agreement c: (a/N − c) / (1 − c); N is the first of a few sizes that suits a */
const KN_r11stat2=(x,c)=>{ const a=wh(x); if(!a||a<1) return null; for(const N of [10,12,20,25,40,50,60,100,200]){ if(N<a) continue; const s=qsub(Q(a,N),c); if(s.p>0){ const r=qd(s,qsub(Q(1),c)); if(r.q<=12&&r.p<=999) return N; } } return null; };
nl('11·stat2.kappa',{cite:'the beyond-chance technique',mk:()=>({c:pick([Q(1,5),Q(1,4),Q(2,5),Q(1,2),Q(3,5),Q(13,20)])}),
  say:(p,x,nm)=>'two judges sort the same '+(KN_r11stat2(x,p.c)||100)+' items and agree on '+nm+' of them; their own rates would give an agreement of '+qs(p.c)+' by chance: give the beyond-chance score',
  f:(x,p)=>{ const N=KN_r11stat2(x,p.c); return N?qd(qsub(Q(wh(x),N),p.c),qsub(Q(1),p.c)):null; },
  w:(x,p)=>{ const N=KN_r11stat2(x,p.c); if(!N) return []; const a=wh(x), s=qsub(Q(a,N),p.c); return W3_r11stat2(qd(s,qsub(Q(1),p.c)),[['the plain share of agreement is given',Q(a,N)],['the gain over chance is not divided by what is left to gain',s],['the gain over chance is divided by the chance agreement',qd(s,p.c)],['the plain share is divided by what is left to gain',qd(Q(a,N),qsub(Q(1),p.c))]]); },
  ln:(x,p,r)=>'('+qs(x)+'/'+KN_r11stat2(x,p.c)+' − '+qs(p.c)+') / (1 − '+qs(p.c)+') = '+r});
/* agreement-band: the band’s top, the mean difference plus twice the σ of the differences */
nl('11·stat2.band',{cite:'the agreement-band technique',mk:()=>({s:pick([1,2,3,Q(3,2),Q(5,2)]),up:pick([0,1])}),
  say:(p,x,nm)=>'two instruments differ by '+nm+' on average, and the σ of their differences is '+qs(Q(p.s))+'; give the '+(p.up?'top':'bottom')+' of the agreement band',
  f:(x,p)=>{ if(!x||!(x.p>0)) return null; const t=qm(Q(p.s),Q(2)), r=p.up?qa(x,t):qsub(x,t); return r.p>0?r:null; },
  w:(x,p)=>{ const s=Q(p.s), t=qm(s,Q(2)); return W3_r11stat2(p.up?qa(x,t):qsub(x,t),[['one σ is used, not two',p.up?qa(x,s):qsub(x,s)],['the other end of the band is given',p.up?qsub(x,t):qa(x,t)],['the mean difference is left out',t],['twice the mean is taken with one σ',p.up?qa(qm(x,Q(2)),s):qsub(qm(x,Q(2)),s)]]); },
  ln:(x,p,r)=>qs(x)+(p.up?' + ':' − ')+'2 · '+qs(Q(p.s))+' = '+r});
/* matched-bands: one band’s share of the pooled top sum, right times wrong over the band’s count */
nl('11·stat2.pool',{cite:'the matched-bands technique',mk:()=>pick([{a:8,d:16},{a:18,d:20},{a:18,d:6},{a:6,d:10},{a:2,d:3},{a:3,d:4},{a:4,d:6},{a:2,d:5}]),
  say:(p,x,nm)=>'a band of '+nm+' students has '+p.a+' from one group right and '+p.d+' from the other wrong; give the band’s term in the pooled top sum, the product over the band’s count',
  f:(x,p)=>{ const n=wh(x); return n&&n>p.a+p.d&&n<=200?qd(Q(p.a*p.d),Q(n)):null; },
  w:(x,p)=>{ const n=wh(x); return n?W3_r11stat2(qd(Q(p.a*p.d),Q(n)),[['the product is not shared by the band’s count',p.a*p.d],['the two counts are added, not multiplied',qd(Q(p.a+p.d),Q(n))],['the product is shared by half the band',qd(Q(2*p.a*p.d),Q(n))]]):[]; },
  ln:(x,p,r)=>p.a+' · '+p.d+' / '+qs(x)+' = '+r});
sd('11·stat2.counts','11·stat2','pairs, totals, gaps, errors and band counts',()=>pick([pick([8,10,12,20]),pick([10,20,25,30,40]),pick([2,5,10]),pick([30,40,55,60,80]),pick([70,80,85,90,95]),pick([Q(15,2),3,5])]));
//@st
const F_r11stat2=a=>a.p/a.q, sub_r11stat2=(a,b)=>qa(a,qn(b));
const V3_r11stat2=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!v||!(v.p>0)||v.q<1||qe(v,r)||o.some(z=>qe(z[0],v))||F_r11stat2(v)>99999) continue; o.push([v,why]); } return o.slice(0,3); };
/* agreement-band: grams read on one scale to the top of the band where a second scale’s reading of the same thing falls (added, no walk back) */
const BD_r11stat2=[[Q(15,2),Q(31,10)],[Q(2),Q(1)],[Q(5),Q(2)],[Q(3),Q(3,2)],[Q(1),Q(1,2)]];
T('11·stat2.scale','11·stat2','grams','grams','the agreement-band technique',
  (q,c)=>{ if(!(q.v.p>0)||F_r11stat2(q.v)>20000) return null; const b=pk(BD_r11stat2.filter(([m,s])=>nice(qa(q.v,qa(m,qm(s,Q(2))))))); return b?{m:b[0],s:b[1]}:null; },
  p=>'that is a weight read on a lab scale; a second scale, checked against it on many items, reads '+qs(p.m)+' g more on average, with a σ of '+qs(p.s)+' g in the differences: find the top of the band where the second scale’s reading most likely falls, in grams',
  (p,x)=>qa(x,qa(p.m,qm(p.s,Q(2)))),
  (p,x)=>V3_r11stat2(qa(x,qa(p.m,qm(p.s,Q(2)))),[[qa(x,p.m),'only the lean is added, the spread left out'],[qa(x,qa(p.m,p.s)),'one σ is used, not two'],[qa(x,qm(p.s,Q(2))),'the lean is left out'],[sub_r11stat2(qa(x,p.m),qm(p.s,Q(2))),'the bottom of the band is given']]),{par:1});
//@src
S('11·stat2.s_bag','11·stat2','grams','a bag of flour on a lab scale',()=>{ const n=pk([250,500,750,1000,1500]), w=pk(WHO); return {v:Q(n),story:w+' weighs a bag of flour on a lab scale at '+AT()+': '+n.toLocaleString('en-US')+' grams.'}; });
