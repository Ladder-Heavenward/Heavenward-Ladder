/* 12·strc Will the Shelf Hold? (structural engineering, rung 12). Techniques: support-pushes, worst-place, spread-load, safety factor,
   rounding, push-to-pull, design-load, room-to-grow.
   The live web already carries this page’s support-pushes, worst-place, spread-load and room-to-grow links (12·strc.share, .push,
   .bend, .worst, .shelf, .mid, .even, .near, .grow, .gap, .bar, .perkm, .margin): this file adds only what they leave out.
   Numbers only from the page: a part passes when its capacity is at least s times the worst load, s = 4 for a scaffold part, 6 for its
   ropes (the page’s picture offers 2 as well); design load 1.2 × own weight + 1.6 × books (50 and 300 N a metre → 540), capacity
   trimmed by 0.9 (80 → 72); sag at most span over 360. Other own weights and spans are made-up cases of the same rules.
   No new units.
   No link: rounding (a choice of direction, not a step on an amount); push-to-pull (its answer is a push below 0, which the walk
   cannot carry, and the technique is the reading of that sign). */
//@st
const OK_r12strc=(v,u)=>{ if(!v||!(v.p>0)||!(v.q>=1)||!Number.isInteger(v.p)) return false; const B={metres:[-9,3],newtons:[-6,9]};
  const w0=String(u).split(' ')[0], T=BigInt(10);
  for(const [w,e] of [['giga',9],['mega',6],['kilo',3],['milli',-3],['micro',-6],['nano',-9],['',0]]){ if(!w0.startsWith(w)) continue; const b=w0.slice(w.length); if(!B[b]) continue; const [lo,hi]=B[b];
    for(const E of [-9,-6,-3,0,3,6,9]){ if(E<lo||E>hi) continue; const k=e-E+1; let n=BigInt(v.p), d=BigInt(v.q); if(k>=0) n*=T**BigInt(k); else d*=T**BigInt(-k); if(n%d!==BigInt(0)) continue; const t=n/d; if(t>=BigInt(10)&&t<BigInt(10000)) return true; } return false; }
  return v.q<=12&&v.p<=60000; };
const V_r12strc=(r,u,c)=>{ const o=[]; for(const [v,why] of c){ if(!OK_r12strc(v,u)||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
const F_r12strc=a=>a.p/a.q;
/* safety factor: a part's capacity to the most the loads may make, capacity over the factor */
T('12·strc.factor','12·strc','newton metres of bending','newton metres of bending','the safety-factor technique',
  q=>{ if(F_r12strc(q.v)>20000) return null; const s=pk([4,6,2].filter(s=>OK_r12strc(qd(q.v,Q(s)),'newton metres of bending')&&V_r12strc(qd(q.v,Q(s)),'newton metres of bending',[[qm(q.v,Q(s)),''],[qm(q.v,Q(s-1,s)),''],[qd(q.v,Q(s+1)),'']]).length>=2)); return s?{s}:null; },
  p=>'that is the capacity of a plank, the greatest turning effect it takes without breaking, found by breaking samples; it must be at least '+p.s+' times the worst turning effect it meets: find the most the loads may make, in newton metres',
  (p,x)=>qd(x,Q(p.s)),
  (p,x)=>V_r12strc(qd(x,Q(p.s)),'newton metres of bending',[[qm(x,Q(p.s)),'the capacity is multiplied by the factor instead of divided'],[qm(x,Q(p.s-1,p.s)),'only a share of 1 over '+p.s+' is kept back, as if the factor were a margin taken off'],[qd(x,Q(p.s+1)),'the part’s own load is counted as one more share']]));
/* design-load: the books on a span to the design load, 1.2 × own weight + 1.6 × books */
T('12·strc.design','12·strc','newtons','newtons','the design-load technique',
  q=>{ if(F_r12strc(q.v)>5000) return null; const G=pk([50,60,80,100,120,150].filter(G=>{ const r=qa(qm(Q(6,5),Q(G)),qm(Q(8,5),q.v)); return OK_r12strc(r,'newtons')&&V_r12strc(r,'newtons',[[qm(Q(8,5),qa(q.v,Q(G))),''],[qa(qm(Q(8,5),Q(G)),qm(Q(6,5),q.v)),''],[qa(Q(G),q.v),'']]).length>=2; })); return G?{G}:null; },
  p=>'that is the weight of the books a shelf is to carry; the shelf itself weighs '+p.G+' newtons, and it is checked under a design load of 1.2 times its own weight, which is known well, plus 1.6 times the books, which vary: find the design load in newtons',
  (p,x)=>qa(qm(Q(6,5),Q(p.G)),qm(Q(8,5),x)),
  (p,x)=>V_r12strc(qa(qm(Q(6,5),Q(p.G)),qm(Q(8,5),x)),'newtons',[[qm(Q(8,5),qa(x,Q(p.G))),'both loads are raised by 1.6'],[qa(qm(Q(8,5),Q(p.G)),qm(Q(6,5),x)),'the two factors are swapped'],[qa(Q(p.G),x),'the loads are added as they are, unraised']]),{par:1});
/* design-load: a capacity to the capacity trimmed by 0.9 before it is set against the design load */
T('12·strc.trim','12·strc','newton metres of bending','newton metres of bending','the design-load technique',
  q=>F_r12strc(q.v)<=20000&&OK_r12strc(qm(q.v,Q(9,10)),'newton metres of bending')?{}:null,
  ()=>'that is a shelf’s capacity, the greatest turning effect it takes without breaking; before it is set against the design load it is trimmed to 0.9 of itself: find the trimmed capacity in newton metres',
  (p,x)=>qm(x,Q(9,10)),
  (p,x)=>V_r12strc(qm(x,Q(9,10)),'newton metres of bending',[[qd(x,Q(9,10)),'the capacity is divided by 0.9, so raised instead of trimmed'],[qm(x,Q(1,10)),'only the tenth trimmed off is kept'],[qm(x,Q(5,8)),'the load factor 1.6 is divided out of the capacity']]));
/* design-load: a span to the most it may sag, span over 360, in millimetres */
T('12·strc.sag','12·strc','metres','millimetres','the design-load technique',
  q=>F_r12strc(q.v)<=20&&OK_r12strc(qm(q.v,Q(25,9)),'millimetres')&&V_r12strc(qm(q.v,Q(25,9)),'millimetres',[[qm(q.v,Q(1,360)),''],[qm(q.v,Q(25,18)),''],[qm(q.v,Q(50,9)),'']]).length>=2?{}:null,
  ()=>'that is the span of a shelf; however strong it is, under the books alone it may sag at most the span over 360: find that sag in millimetres',
  (p,x)=>qm(x,Q(25,9)),
  (p,x)=>V_r12strc(qm(x,Q(25,9)),'millimetres',[[qm(x,Q(1,360)),'the metres are not turned into millimetres'],[qm(x,Q(25,18)),'the span is divided by 720, as if the sag were shared between two ends'],[qm(x,Q(50,9)),'the span is divided by 180']]));
