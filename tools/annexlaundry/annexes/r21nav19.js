/* 21·nav19 How Far Away Is That Star? (navigation, rung 21). Techniques: spread-point, two-watcher, scale, late-signal, tilt, drift,
   meeting-point, three-distances. Numbers only from the page: steady-sky rate = count ÷ sin h × 2.2^(6.5 − faintest), 2.2 the
   faint-step factor, a sky showing stars to 5.5 one step short; height = gap ÷ (cot α − cot β); the speed across and the speed along
   at right angles add by the right-triangle rule; speed across = speed along × tan λ; today distance D = (2c/H₀)(1 − 1/√(1 + z))
   with c/H₀ = 14.0 billion light years; brightness distance (1 + z)D, size distance D ÷ (1 + z). Sight-line heights and angles from
   the meeting point are made-up cases with tangents and sines from whole-number right triangles (and 30°), so the trig is exact.
   No link: the scale, late-signal and tilt techniques run on measured constants (0.723, 276.4 s, 9.94 × 10⁻⁵ rad, 1.496 × 10¹¹ m)
   that never come out exact; the drift technique's 4.74 km/s and the meeting-point's distance over 4.74 μ need hundredths of a
   second of arc a year, which the card writing cannot keep. */
//@nl
const W3_r21nav19=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isInteger(v)?Q(v):null):v; if(!q||!(q.p>0)||!(q.q>=1)||q.q>12||q.p>999||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
const ok_r21nav19=v=>!!v&&v.p>0&&v.q>=1&&v.q<=12&&v.p<=999;
const pos_r21nav19=x=>!!x&&x.p>0&&x.q>=1;
/* spread-point: hourly count ÷ sin of the spread point's height × 2.2 for a sky one step short of 6.5 */
nl('21·nav19.rate',{cite:'the spread-point technique',mk:()=>pick([{s:Q(1,2),ss:'1/2, 30° up'},{s:Q(3,5),ss:'3/5'},{s:Q(4,5),ss:'4/5'},{s:Q(1),ss:'1, straight overhead'}]),
  say:(p,x,nm)=>'a meteor shower’s count is '+nm+' in one hour, with its spread point at a height whose sine is '+p.ss+' and the faintest star seen at magnitude 5.5, one step short of 6.5, the faint-step factor being 2.2; give the steady-sky rate, meteors an hour',
  f:(x,p)=>{ const n=wh(x); if(!(n>=2)) return null; const r=qm(qd(x,p.s),Q(11,5)); return ok_r21nav19(r)?r:null; },
  w:(x,p)=>W3_r21nav19(qm(qd(x,p.s),Q(11,5)),[['the count is multiplied by the sine, not divided',qm(qm(x,p.s),Q(11,5))],['the pale sky is not corrected',qd(x,p.s)],['the spread point’s height is not corrected',qm(x,Q(11,5))],['the count is divided by the faint-step factor',qd(qd(x,p.s),Q(11,5))]]),
  ln:(x,p,r)=>qs(x)+' ÷ '+qs(p.s)+' × 2.2 = '+r});
/* three-distances: today distance in a universe of matter only, 28(1 − 1/√(1 + z)) billion light years */
nl('21·nav19.today',{cite:'the three-distances technique',mk:()=>({}),
  say:(p,x,nm)=>'a far galaxy’s light is stretched by a factor '+nm+', and in a universe holding only matter, with c/H₀ about 14 billion light years, its today distance is 2c/H₀ times (1 − 1/√(stretch)); give it in billions of light years',
  f:x=>{ const n=wh(x); if(!(n>=4)) return null; const r=isq(n); if(!r) return null; const v=qm(Q(28),qsub(Q(1),Q(1,r))); return ok_r21nav19(v)?v:null; },
  w:x=>{ const n=wh(x), r=isq(n); return W3_r21nav19(qm(Q(28),qsub(Q(1),Q(1,r))),[['the 2 is left off, so c/H₀ is used alone',qm(Q(14),qsub(Q(1),Q(1,r)))],['the root is left off the stretch',qm(Q(28),qsub(Q(1),Q(1,n)))],['the 1 − is left off',Q(28,r)],['the stretch less one, z, is put under the root',isq(n-1)?qm(Q(28),qsub(Q(1),Q(1,isq(n-1)))):null],['the today distance is multiplied by the stretch, giving the brightness distance',qm(Q(28*n),qsub(Q(1),Q(1,r)))],['the today distance is divided by the stretch, giving the size distance',qm(Q(28,n),qsub(Q(1),Q(1,r)))]]); },
  ln:(x,p,r)=>'28 × (1 − 1/√'+qs(x)+') = 28 × (1 − 1/'+isq(wh(x))+') = '+r});
/* three-distances: brightness distance = stretch × today distance */
nl('21·nav19.bright',{cite:'the three-distances technique',mk:()=>({k:pick([2,3,4])}),
  say:(p,x,nm)=>'a far galaxy is '+nm+' billion light years away today and its light is stretched by a factor '+p.k+'; give its brightness distance, how far away it seems from how faint it looks, in billions of light years',
  f:(x,p)=>{ if(!pos_r21nav19(x)) return null; const r=qm(x,Q(p.k)); return ok_r21nav19(r)?r:null; },
  w:(x,p)=>W3_r21nav19(qm(x,Q(p.k)),[['the today distance is divided by the stretch, giving the size distance',qd(x,Q(p.k))],['one distance is taken for every purpose',x],['the stretch is squared',qm(x,Q(p.k*p.k))]]),
  ln:(x,p,r)=>p.k+' × '+qs(x)+' = '+r});
/* three-distances: size distance = today distance ÷ stretch */
nl('21·nav19.size',{cite:'the three-distances technique',mk:()=>({k:pick([2,3,4])}),
  say:(p,x,nm)=>'a far galaxy is '+nm+' billion light years away today and its light is stretched by a factor '+p.k+'; give its size distance, how far away it seems from how wide it looks, in billions of light years',
  f:(x,p)=>{ if(!pos_r21nav19(x)) return null; const r=qd(x,Q(p.k)); return ok_r21nav19(r)?r:null; },
  w:(x,p)=>W3_r21nav19(qd(x,Q(p.k)),[['the today distance is multiplied by the stretch, giving the brightness distance',qm(x,Q(p.k))],['one distance is taken for every purpose',x],['the stretch is squared',qd(x,Q(p.k*p.k))]]),
  ln:(x,p,r)=>qs(x)+' ÷ '+p.k+' = '+r});
sd('21·nav19.counts','21·nav19','hourly counts, stretch factors and distances',()=>pick([pick([10,12,20,25,30,40,50]),pick([4,9,16,25,36,49]),pick([6,8,9,12,14,21])]));
//@st
const OK_r21nav19=(v,u)=>{ if(!v||!(v.p>0)||!(v.q>=1)||!Number.isInteger(v.p)) return false; const B={joules:[-9,9],watts:[-9,9],volts:[-9,9],amps:[-9,9],newtons:[-6,9],pascals:[-3,9],hertz:[0,9],ohms:[-3,9],metres:[-9,3],grams:[-6,3],seconds:[-9,0],litres:[-3,0]};
  const w0=String(u).split(' ')[0], T=BigInt(10);
  for(const [w,e] of [['giga',9],['mega',6],['kilo',3],['milli',-3],['micro',-6],['nano',-9],['',0]]){ if(!w0.startsWith(w)) continue; const b=w0.slice(w.length); if(!B[b]) continue; const [lo,hi]=B[b];
    for(const E of [-9,-6,-3,0,3,6,9]){ if(E<lo||E>hi) continue; const k=e-E+1; let n=BigInt(v.p), d=BigInt(v.q); if(k>=0) n*=T**BigInt(k); else d*=T**BigInt(-k); if(n%d!==BigInt(0)) continue; const t=n/d; if(t>=BigInt(10)&&t<BigInt(10000)) return true; } return false; }
  return v.q<=12&&v.p<=60000; };
const V_r21nav19=(r,u,c)=>{ const o=[]; for(const [v,why] of c){ if(!OK_r21nav19(v,u)||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
const F_r21nav19=a=>a.p/a.q;
/* pick a case whose right answer the walk can show and that leaves three distinct slips */
const P_r21nav19=(cs,g,w,u,q,lo,hi)=>pk(cs.filter(c=>{ const x=q.v; if(!(x.p>0)||F_r21nav19(x)<lo||F_r21nav19(x)>hi) return false; const r=g(c,x); return OK_r21nav19(r,u)&&V_r21nav19(r,u,w(c,x)).length===3; }))||null;
/* two-watcher: kilometres of gap to kilometres of height, gap ÷ (cot α − cot β) */
const hG_r21nav19=(p,x)=>qd(x,qsub_r21nav19(p.ca,p.cb)), hW_r21nav19=(p,x)=>[[qd(x,qsub_r21nav19(p.tb,p.ta)),'the tangents are used in place of the cotangents'],[qd(x,qa(p.ca,p.cb)),'the cotangents are added'],[qm(x,qsub_r21nav19(p.ca,p.cb)),'the gap is multiplied by the difference'],[x,'the height is taken as the gap']];
const qsub_r21nav19=(a,b)=>qa(a,qm(b,Q(-1)));
T('21·nav19.height','21·nav19','kilometres','kilometres','the two-watcher technique',
  q=>P_r21nav19([[3,4,4,3],[1,3,1,1],[1,2,2,1],[1,4,1,1],[1,2,3,2]].map(([a,b,c,d])=>({ta:Q(a,b),tb:Q(c,d),ca:Q(b,a),cb:Q(d,c),tas:a+'/'+b,tbs:d===1?String(c):c+'/'+d})),hG_r21nav19,hW_r21nav19,'kilometres',q,5,200),
  p=>'that is the gap between two watchers on a line under a meteor’s path who time the same bright meteor, the farther seeing it at a height whose tangent is '+p.tas+' and the nearer at one whose tangent is '+p.tbs+'; each distance across is the height over the tangent, so the height is the gap over the difference of the cotangents: find the meteor’s height in kilometres',
  hG_r21nav19,(p,x)=>V_r21nav19(hG_r21nav19(p,x),'kilometres',hW_r21nav19(p,x)));
/* meeting-point: kilometres a second along the line of sight to kilometres a second across, × tan λ */
const cG_r21nav19=(p,x)=>qm(x,p.t), cW_r21nav19=(p,x)=>[[qd(x,p.t),'the speed along is divided by the tangent'],[p.s?qm(x,p.s):null,'the sine is used in place of the tangent'],[p.c?qm(x,p.c):null,'the cosine is used, as for the speed along'],[x,'the speed across is taken as the speed along']];
T('21·nav19.cross','21·nav19','kilometres a second','kilometres a second','the meeting-point technique',
  q=>P_r21nav19([{t:Q(3,4),s:Q(3,5),c:Q(4,5),ts:'3/4'},{t:Q(4,3),s:Q(4,5),c:Q(3,5),ts:'4/3'},{t:Q(5,12),s:Q(5,13),c:Q(12,13),ts:'5/12'},{t:Q(12,5),s:Q(12,13),c:Q(5,13),ts:'12/5'}],cG_r21nav19,cW_r21nav19,'kilometres a second',q,2,300),
  p=>'that is the speed along the line of sight, read from the colours, of a star in a cluster moving together, and the star lies at an angle from the cluster’s meeting point whose tangent is '+p.ts+'; its speed across is the speed along times that tangent: find the speed across in kilometres a second',
  cG_r21nav19,(p,x)=>V_r21nav19(cG_r21nav19(p,x),'kilometres a second',cW_r21nav19(p,x)));
/* drift: kilometres a second across to the whole speed through space, by the right-triangle rule with the speed along */
const TR_r21nav19=[[3,4,5],[5,12,13],[8,15,17],[7,24,25],[20,21,29]];
const wG_r21nav19=(p,x)=>Q(p.h), wW_r21nav19=(p,x)=>[[qa(x,Q(p.b)),'the two speeds are added as if in one line'],[Q(Math.abs(p.b-x.p)),'the smaller speed is taken from the larger'],[Q(Math.max(p.b,x.p)),'the larger part is taken as the whole speed'],[Q(p.h*2),'the right-triangle rule is applied, then doubled for the two parts']];
T('21·nav19.whole','21·nav19','kilometres a second','kilometres a second','the drift technique',
  (q,c)=>{ const x=q.v; if(x.q!==1||!(x.p>=3)||x.p>400) return null; const cs=[]; for(const [a,b,h] of TR_r21nav19) for(const [u,v] of [[a,b],[b,a]]) if(x.p%u===0) cs.push({b:v*x.p/u,h:h*x.p/u}); return P_r21nav19(cs.filter(c=>c.b<=500),wG_r21nav19,wW_r21nav19,'kilometres a second',q,3,400); },
  p=>'that is a star’s speed across the sky, and its speed along the line of sight, read from its colours, is '+p.b+' km/s; the two are at right angles, so the whole speed through space comes by the right-triangle rule: find it in kilometres a second',
  wG_r21nav19,(p,x)=>V_r21nav19(wG_r21nav19(p,x),'kilometres a second',wW_r21nav19(p,x)),{par:1});
//@src
S('21·nav19.s_along','21·nav19','kilometres a second','a star’s speed along the line of sight',()=>{ const n=pk([24,36,39,40,48,60]), w=pk(WHO); return {v:Q(n),story:w+' reads the shift of a cluster star’s colours at '+AT()+': it moves along the line of sight at '+n+' km/s.'}; });
S('21·nav19.s_gap','21·nav19','kilometres','two meteor watchers',()=>{ const n=pk([21,30,40,50,60,70]), w=pk(WHO); return {v:Q(n),story:w+' sets up two meteor watchers on a line at '+AT()+': they stand '+n+' km apart.'}; });
