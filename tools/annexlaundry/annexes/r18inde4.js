/* 18·inde4 How Does a Drawing Say How Crooked a Part May Be? (industrial engineering, rung 18). Techniques: form-zone, frame,
   position, datum-chain, first-part, check-plan. Numbers only from the page: a straightness zone tilted through both end readings
   (readings 0, 0.02, 0.05, 0.03, 0.01 mm, width 0.045 against 0.05 level); a hole is good when twice the distance from its centre to
   the true place is at most the zone (offsets 0.12 and 0.05 give 2 × 0.13 = 0.26 ≤ 0.3); marked Ⓜ, the zone 0.3 grows by however
   much the hole is over its smallest size (8.1 against 8.0 gives 0.4); a size left between two cuts carries both tolerances
   (± 0.05 twice gives ± 0.1); three touches fix a circle's centre on both perpendicular bisectors (centre (30.12, 20.05), radius 4);
   a check plan checks a feature 1 in 10. Offsets, touches and run lengths other than the page's are cases.
   No link: the frame technique, whose boxes hold symbols and datum letters in order, not amounts. */
//@nl
const W_r18inde4=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isInteger(v)&&v>0?Q(v):null):v; if(!q||!(q.p>0)||!(q.q>=1)||q.p>999||q.q>12||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
/* form-zone: end readings 0 and e, middle reading h; tilted through both ends, the middle sits h − e/2 above the line */
nl('18·inde4.tilt',{cite:'the form-zone technique',mk:()=>({h:pick([3,4,5,6,8,10])}),
  say:(p,x,nm)=>'a dial gauge run along a line reads 0 at one end, '+p.h+' hundredths of a mm at the middle and '+nm+' hundredths at the other end; with the zone’s lines tilted through both end readings, the middle is the only reading off the line: give the zone’s width, in hundredths of a mm',
  f:(x,p)=>{ const n=wh(x); return n&&n>=1&&2*p.h>n?qsub(Q(p.h),Q(n,2)):null; },
  w:(x,p)=>W_r18inde4(qsub(Q(p.h),Q(x.p,2)),[['the zone is kept level with the plate',Q(p.h)],['the whole end reading is taken off, not half',p.h>x.p?Q(p.h-x.p):null],['half the end reading is added',qa(Q(p.h),Q(x.p,2))],['the end reading is taken as the width',x]]),
  ln:(x,p,r)=>p.h+' − '+qs(x)+' ÷ 2 = '+r});
/* position: with Ⓜ the zone of 30 hundredths grows by the amount the hole is over its smallest size */
nl('18·inde4.bonus',{cite:'the position technique',mk:()=>({z:pick([20,30,40])}),
  say:(p,x,nm)=>'a hole’s position zone is marked Ⓜ, '+p.z+' hundredths of a mm when the hole is at its smallest size, and the hole is drilled '+nm+' hundredths of a mm over that size; give the zone it now has, in hundredths of a mm',
  f:(x,p)=>{ const n=wh(x); return n&&n>=1&&n<=50?Q(p.z+n):null; },
  w:(x,p)=>W_r18inde4(Q(p.z+x.p),[['the zone is taken not to grow',Q(p.z)],['the larger hole is taken to need a tighter zone',p.z>x.p?Q(p.z-x.p):null],['the growth is counted on both sides',Q(p.z+2*x.p)],['the oversize is taken as the zone',x]]),
  ln:(x,p,r)=>p.z+' + '+qs(x)+' = '+r});
/* first-part: touches at (r, 0), (−r, 0) and (0, t); the centre lies on both perpendicular bisectors, y = (t² − r²)/(2t) */
nl('18·inde4.centre',{cite:'the first-part technique',mk:()=>({r:pick([3,4,6])}),
  say:(p,x,nm)=>'a measuring machine’s probe touches a hole’s wall at ('+p.r+', 0), (−'+p.r+', 0) and (0, '+nm+'), in mm from a chosen origin; the centre is equally far from all three touches: give its y coordinate, in mm',
  f:(x,p)=>qpos(x)&&qlt(Q(p.r),x)&&qlt(x,Q(40))?qd(qsub(qm(x,x),Q(p.r*p.r)),qm(Q(2),x)):null,
  w:(x,p)=>W_r18inde4(qd(qsub(qm(x,x),Q(p.r*p.r)),qm(Q(2),x)),[['the midpoint of the origin and the top touch is taken',qd(x,Q(2))],['the 2 below is forgotten',qd(qsub(qm(x,x),Q(p.r*p.r)),x)],['the radius is taken as '+p.r+', so the centre is put '+p.r+' below the top touch',qsub(x,Q(p.r))],['the squares are added, not taken away',qd(qa(qm(x,x),Q(p.r*p.r)),qm(Q(2),x))]]),
  ln:(x,p,r)=>'('+qs(x)+'² − '+p.r+'²) ÷ (2 × '+qs(x)+') = '+r});
/* check-plan: a run of parts checked 1 in k */
nl('18·inde4.checks',{cite:'the check-plan technique',mk:()=>({k:pick([5,10,20,25])}),
  say:(p,x,nm)=>'a check plan measures a hole’s size on 1 part in '+p.k+', and the run makes '+nm+' parts; give how many checks the run needs',
  f:(x,p)=>{ const n=wh(x); return n&&n>=p.k&&n%p.k===0&&n<=5000?Q(n/p.k):null; },
  w:(x,p)=>W_r18inde4(Q(x.p/p.k),[['the first part, already checked, is counted again',Q(x.p/p.k+1)],['the parts left unchecked are counted',Q(x.p-x.p/p.k)],['the interval is taken as the number of checks',Q(p.k)]]),
  ln:(x,p,r)=>qs(x)+' ÷ '+p.k+' = '+r});
sd('18·inde4.counts','18·inde4','readings, oversizes, touches and runs',()=>pick([pick([2,4,5,6]),pick([5,10,15,20]),pick([5,6,8,10]),pick([100,200,500,1000])]));
//@st
const OK_r18inde4=(v,u)=>{ if(!v||!(v.p>0)||!(v.q>=1)||!Number.isInteger(v.p)||!nice(v)) return false; const B={grams:[-6,3],metres:[-9,3],newtons:[-6,9],joules:[-9,9],litres:[-3,0],volts:[-9,9],amps:[-9,9],ohms:[-3,9],seconds:[-9,0],pascals:[-3,9],watts:[-3,9]};
  const w0=String(u||'').split(' ')[0], T=BigInt(10);
  for(const [w,e] of [['giga',9],['mega',6],['kilo',3],['milli',-3],['micro',-6],['nano',-9],['',0]]){ if(!w0.startsWith(w)) continue; const b=w0.slice(w.length); if(!B[b]) continue; const [lo,hi]=B[b];
    for(const E of [-9,-6,-3,0,3,6,9]){ if(E<lo||E>hi) continue; const k=e-E+1; let n=BigInt(v.p), d=BigInt(v.q); if(k>=0) n*=T**BigInt(k); else d*=T**BigInt(-k); if(n%d!==BigInt(0)) continue; const t=n/d; if(t>=BigInt(10)&&t<BigInt(10000)) return true; } return false; }
  return true; };
const V_r18inde4=(r,u,c)=>{ const o=[]; for(const [v,why] of c){ if(!OK_r18inde4(v,u)||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
/* position: a hole's offset along x, with the offset along y a set share of it, to twice the distance to the true place (18a2) */
T('18·inde4.pos','18·inde4','millimetres','millimetres','the position technique',
  (q,c)=>{ if(!(q.v.p>0)||qf(q.v)<0.005||qf(q.v)>2) return null; const C=pk([[Q(3,4),Q(5,4)],[Q(4,3),Q(5,3)],[Q(5,12),Q(13,12)]].filter(([r,h])=>OK_r18inde4(qm(q.v,qm(Q(2),h)),'millimetres')&&OK_r18inde4(qm(q.v,r),'millimetres'))); return C?{r:C[0],h:C[1]}:null; },
  p=>'that is how far a hole’s centre lies from its true place along x, and it lies '+qs(p.r)+' as far from it along y; the hole’s position is judged by twice the straight distance from its centre to the true place: find that, in millimetres',
  (p,x)=>qm(x,qm(Q(2),p.h)),
  (p,x)=>V_r18inde4(qm(x,qm(Q(2),p.h)),'millimetres',[[qm(x,qm(Q(2),qa(Q(1),p.r))),'the two offsets are added, as a square zone reads them'],[qm(x,p.h),'the distance is not doubled'],[qm(x,Q(2)),'the offset along y is left out'],[qm(x,qm(Q(2),qa(Q(1),qm(p.r,p.r)))),'the squares are added and no root taken']]));
/* datum-chain: one cut's plus-or-minus to that of a size left between n cuts, the tolerances added along the chain */
T('18·inde4.stack','18·inde4','millimetres','millimetres','the datum-chain technique',
  (q,c)=>{ if(!(q.v.p>0)||qf(q.v)<0.005||qf(q.v)>0.5) return null; const n=pk([2,3].filter(n=>OK_r18inde4(qm(q.v,Q(n)),'millimetres'))); return n?{n}:null; },
  p=>'that is the plus-or-minus a lathe holds on each length it cuts from the face it measures from; a drawing size is not cut itself but left between '+p.n+' cuts in a chain: find the plus-or-minus on that size, in millimetres',
  (p,x)=>qm(x,Q(p.n)),
  (p,x)=>V_r18inde4(qm(x,Q(p.n)),'millimetres',[[x,'the size is taken as one cut'],[qm(x,Q(p.n+1)),'the size itself is counted as a cut too'],[qm(x,Q(2*p.n)),'each plus-or-minus is doubled to a full width'],[qd(x,Q(p.n)),'the tolerance is shared out among the cuts']]));
//@src
S('18·inde4.s_hole','18·inde4','millimetres','a hole off its true place',()=>{ const n=pk([4,6,8,12,16,20]), w=pk(WHO); return {v:Q(n,100),story:w+' measures a drilled bracket at '+AT()+': the hole’s centre is '+(n/100)+' mm off its true place along x.'}; });
