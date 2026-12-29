/* 21·eng6 Why Pivot Every Arm on One Arc? (engineering, rung 21). Techniques: reach-circle, arc-face, arc-spacing, one-centre.
   Numbers only from the page: type bars 90 mm long, a pivot at 91 mm falling 1 mm short; resting face 20 mm from the pivot, a flat
   face pushing √(20² + s²) − 20; n pivots end to end leave n − 1 gaps (42 pivots, 41 gaps); arc = angle × radius; cart of wheelbase
   2 m and track 1 m, inner wheel at tan a = 2/4.5. Pivot places, slides, reaches and angles are made-up cases picked so roots come out
   whole (right triangles such as 3-4-5, 5-12-13, 8-15-17, 7-24-25, 20-21-29).
   No link: a whole turn of n teeth gives steps of 2π/n, which carry π; the segment's 2π/3 likewise. */
//@nl
const W3_r21eng6=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isInteger(v)?Q(v):null):v; if(!q||!(q.p>0)||!(q.q>=1)||q.q>12||q.p>999||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
/* reach-circle: an arm of length r reaches P only from a pivot r from it; a pivot (a, b) from P is √(a² + b²) away */
const TRI_r21eng6=[[60,80,100],[54,72,90],[30,40,50],[50,120,130],[36,48,60],[24,70,74]];
nl('21·eng6.short',{cite:'the reach-circle technique',mk:()=>{ const t=pick(TRI_r21eng6); return {a:t[0],b:t[1],c:t[2]}; },
  say:(p,x,nm)=>'a type bar’s pivot stands '+p.a+' mm across and '+p.b+' mm along from the printing point, and the bar is '+nm+' mm long; give how far its type falls short of the point, in mm',
  f:(x,p)=>qlt(Q(9),x)&&qlt(x,Q(p.c))?qsub(Q(p.c),x):null,
  w:(x,p)=>W3_r21eng6(qsub(Q(p.c),x),[['the across and along distances are added, not taken by the right triangle',qsub(Q(p.a+p.b),x)],['the pivot’s distance is given, not the shortfall',Q(p.c)],['the longer side alone is taken as the distance',qlt(x,Q(p.b))?qsub(Q(p.b),x):null]]),
  ln:(x,p,r)=>'|QP| = √('+p.a+'² + '+p.b+'²) = '+p.c+'; '+p.c+' − '+qs(x)+' = '+r});
/* arc-face: a flat face R from the pivot, slid s along, pushes the tooth out by √(R² + s²) − R */
const FACE_r21eng6={5:[12,13],6:[8,10],7:[24,25],8:[15,17],9:[12,15],12:[16,20],15:[20,25],21:[20,29]};
nl('21·eng6.push',{cite:'the arc-face technique',mk:()=>({}),
  say:(p,x,nm)=>{ const t=FACE_r21eng6[wh(x)]||[20,25]; return 'a resting face cut flat, along the line touching the arc about its pivot, lies '+t[0]+' mm from the pivot and slides '+nm+' mm under a tooth; give how far the flat face pushes the tooth out, in mm'; },
  f:x=>{ const t=FACE_r21eng6[wh(x)]; return t?Q(t[1]-t[0]):null; },
  w:x=>{ const t=FACE_r21eng6[wh(x)]; return t?W3_r21eng6(Q(t[1]-t[0]),[['the push is taken as the slide itself',x],['the tooth’s distance from the pivot is given, not the push',Q(t[1])],['the slide squared is put over the reach without halving',qd(qm(x,x),Q(t[0]))],['the slide squared is put over twice the reach, a rule for small slides only',qd(qm(x,x),Q(2*t[0]))]]):[]; },
  ln:(x,p,r)=>{ const t=FACE_r21eng6[wh(x)]; return '√('+t[0]+'² + '+qs(x)+'²) − '+t[0]+' = '+t[1]+' − '+t[0]+' = '+r; }});
/* one-centre: the inner front wheel turns at tan a = wheelbase ÷ its distance from the centre */
nl('21·eng6.steer',{cite:'the one-centre technique',mk:()=>({L:pick([2,2,3])}),
  say:(p,x,nm)=>'a cart of wheelbase '+p.L+' m and track 1 m, its rear axle fixed, turns about a centre on the rear axle’s line '+nm+' m from the cart’s middle; give the tangent of the inner front wheel’s angle',
  f:(x,p)=>qlt(Q(1),x)&&qlt(x,Q(20))&&qd(Q(p.L),qsub(x,Q(1,2))).q<=12?qd(Q(p.L),qsub(x,Q(1,2))):null,
  w:(x,p)=>W3_r21eng6(qd(Q(p.L),qsub(x,Q(1,2))),[['the distance is taken from the cart’s middle, not the inner wheel',qd(Q(p.L),x)],['the outer wheel’s distance is used',qd(Q(p.L),qa(x,Q(1,2)))],['the tangent is turned over',qd(qsub(x,Q(1,2)),Q(p.L))]]),
  ln:(x,p,r)=>'tan a = '+p.L+' ÷ ('+qs(x)+' − 0.5) = '+r});
sd('21·eng6.sizes','21·eng6','arm lengths, slides and distances',()=>pick([pick([40,50,80,88,90,99,120]),pick([5,6,7,8,9,12,15,21]),pick([2,3,4,5,Q(5,2)])]));
//@st
const OK_r21eng6=(v,u)=>{ if(!v||!(v.p>0)||!(v.q>=1)||v.p>99999) return false; const B={joules:[-9,9],watts:[-9,9],volts:[-9,9],amps:[-9,9],newtons:[-6,9],pascals:[-3,9],hertz:[0,9],ohms:[-3,9],metres:[-9,3],grams:[-6,3],seconds:[-9,0],litres:[-3,0]};
  const m=/^([a-z-]+)/.exec(String(u||'')), w0=m?m[1]:'', T=BigInt(10);
  for(const [w,e] of [['giga',9],['mega',6],['kilo',3],['milli',-3],['micro',-6],['nano',-9],['',0]]){ if(!w0.startsWith(w)) continue; const b=w0.slice(w.length); if(!B[b]) continue; const [lo,hi]=B[b];
    for(const E of [-9,-6,-3,0,3,6,9]){ if(E<lo||E>hi) continue; const k=e-E+1; let n=BigInt(v.p), d=BigInt(v.q); if(k>=0) n*=T**BigInt(k); else d*=T**BigInt(-k); if(n%d!==BigInt(0)) continue; const t=n/d; if(t>=BigInt(10)&&t<BigInt(10000)) return true; } return false; }
  return v.q<=12&&v.p<=60000; };
const V_r21eng6=(r,u,c)=>{ const o=[]; for(const [v,why] of c){ if(!OK_r21eng6(v,u)||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
/* arc-spacing: n pivots end to end leave n − 1 gaps */
T('21·eng6.gap','21·eng6','millimetres','millimetres','the arc-spacing technique',
  q=>{ if(qf(q.v)>1000) return null; const n=pk([4,5,6,7,9,11,13,21,41].filter(n=>OK_r21eng6(qd(q.v,Q(n-1)),'millimetres'))); return n?{n}:null; },
  p=>'that is the length of an arc along which '+p.n+' pivots stand evenly, the first at one end and the last at the other: find the gap from one pivot to the next, in millimetres',
  (p,x)=>qd(x,Q(p.n-1)),
  (p,x)=>V_r21eng6(qd(x,Q(p.n-1)),'millimetres',[[qd(x,Q(p.n)),'n pivots are taken to leave n gaps'],[qd(x,Q(p.n+1)),'a gap is counted beyond each end as well'],[qm(x,Q(p.n-1)),'the arc is multiplied by the gaps, not shared among them']]));
/* arc-spacing: an arc's length is its angle in radians times its radius */
T('21·eng6.arc','21·eng6','millimetres','millimetres','the arc-spacing technique',
  q=>{ if(qf(q.v)>500) return null; const t=pk([[Q(1,2),'0.5'],[Q(2,5),'0.4'],[Q(3,2),'1.5'],[Q(1,4),'0.25'],[Q(2),'2'],[Q(6,5),'1.2']].filter(([t])=>OK_r21eng6(qm(q.v,t),'millimetres'))); return t?{t:t[0],s:t[1]}:null; },
  p=>'that is the radius of an arc that turns through '+p.s+' radians about its centre, and an arc’s length is its angle times its radius: find the arc’s length, in millimetres',
  (p,x)=>qm(x,p.t),
  (p,x)=>V_r21eng6(qm(x,p.t),'millimetres',[[qd(x,p.t),'the radius is divided by the angle'],[qm(x,qm(Q(2),p.t)),'the diameter is used for the radius'],[qm(qm(x,x),qd(p.t,Q(2))),'the sector’s area rule, half the radius squared times the angle, is used']]));
//@src
S('21·eng6.s_seg','21·eng6','millimetres','a type-bar segment',()=>{ const n=pk([60,80,90,100,120,160,200,240]), w=pk(WHO); return {v:Q(n),story:w+' takes the curved segment out of an old typewriter at '+AT()+' and measures '+n+' mm.'}; });
