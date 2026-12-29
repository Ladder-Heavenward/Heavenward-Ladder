/* 21·eng14 How Does a Part Find Its Own Place? (engineering, rung 21). Techniques: vee, taper, settling-seat, one-way.
   Numbers only from the page: a rod of radius r in a vee of half-angle α sits d = r ÷ sin α from the point (r = 10 and 12 mm at
   α = π/4); a taper of half-angle α turns a width difference δ into a shift δ ÷ (2 tan α) along its axis (0.05 mm at tan α 0.026);
   a plate with four equal holes on a square fits 4 turns + 4 flips = 8 ways. The page's π/4 and 0.026 do not give exact answers,
   so the vee's half-angles here are made-up cases (30°, or a 3-4-5 triangle) and the tapers made-up slopes of 1 in n.
   No link: the settling-seat technique is a yes or no test (is the seat steeper than the friction angle?), and three points under a
   face is a fixed count. */
//@nl
const W3_r21eng14=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isInteger(v)?Q(v):null):v; if(!q||!(q.p>0)||!(q.q>=1)||q.q>12||q.p>999||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
/* one-way: n equal holes spaced evenly round a circle are carried onto themselves by n turns and n flips */
nl('21·eng14.ways',{cite:'the one-way technique',mk:()=>({}),
  say:(p,x,nm)=>'a cover plate has '+nm+' equal holes spaced evenly round a circle, over as many pins, and either face may go down; give how many ways it fits, one for each turn or flip that carries the pattern onto itself',
  f:x=>{ const n=wh(x); return n&&n>=3&&n<=24?Q(2*n):null; },
  w:x=>{ const n=wh(x); return W3_r21eng14(Q(2*n),[['the flips are forgotten, so only the turns are counted',n],['each turn is paired with each flip, so the counts are multiplied',n*n],['the way it is first put on is not counted',2*n-1],['only one flip is added to the turns',n+1]]); },
  ln:(x,p,r)=>qs(x)+' turns + '+qs(x)+' flips = '+r});
sd('21·eng14.holes','21·eng14','holes in a pattern',()=>pick([3,4,5,6,8,10,12]));
//@st
const OK_r21eng14=v=>{ if(!v||!(v.p>0)||!(v.q>=1)||!Number.isInteger(v.p)||!nice(v)) return false; const T=BigInt(10);
  for(let E=-9;E<=9;E+=3){ let n=BigInt(v.p)*T, d=BigInt(v.q); if(E>=0) d*=T**BigInt(E); else n*=T**BigInt(-E); if(n%d!==BigInt(0)) continue; const t=n/d; if(t>=BigInt(10)&&t<BigInt(10000)) return true; } return false; };
const V_r21eng14=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!OK_r21eng14(v)||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
/* vee: a round part of radius r sits with its middle r ÷ sin α from the vee's point */
T('21·eng14.vee','21·eng14','millimetres','millimetres','the vee technique',
  q=>{ const C=pk([{s:Q(1,2),c:null,t:'is 30°, so its sine is 1/2'},{s:Q(3,5),c:Q(4,5),t:'has sine 3/5 and cosine 4/5, as in a 3-4-5 triangle'},{s:Q(4,5),c:Q(3,5),t:'has sine 4/5 and cosine 3/5, as in a 3-4-5 triangle'}].filter(a=>qf(q.v)<=200&&OK_r21eng14(qd(q.v,a.s)))); return C?C:null; },
  p=>'that is the radius of a round rod laid in a vee groove whose half-angle, between one flank and the middle line, '+p.t+'; the radius meets the flank square, so it faces the half-angle in a right triangle: find how far the rod’s middle sits from the vee’s point, in millimetres',
  (p,x)=>qd(x,p.s),
  (p,x)=>V_r21eng14(qd(x,p.s),[[qm(x,p.s),'the radius is multiplied by the sine, not divided'],[p.c?qd(x,p.c):null,'the cosine is used, as if the radius lay next to the half-angle'],[qd(qm(Q(2),x),p.s),'the rod’s width is used, not its radius'],[qa(x,qd(x,p.s)),'the radius is added on top, to the rod’s top edge']]));
/* taper: a width difference δ shifts the seat δ ÷ (2 tan α) along the axis; slope 1 in n each side, δ in micrometres */
T('21·eng14.taper','21·eng14','micrometres','millimetres','the taper technique',
  q=>{ const n=pk([10,20,25,40,50].filter(n=>qf(q.v)<=500&&OK_r21eng14(qm(q.v,Q(n,2000))))); return n?{n}:null; },
  p=>'that is how much too fat a tapered shank is for its socket, the taper’s side sloping in 1 in '+p.n+' along the axis, so its half-angle has tangent 1/'+p.n+'; the difference is taken up half on each side, so the shank stops short by the difference over twice that tangent: find the shift along the axis, in millimetres',
  (p,x)=>qm(x,Q(p.n,2000)),
  (p,x)=>V_r21eng14(qm(x,Q(p.n,2000)),[[qm(x,Q(p.n,1000)),'the whole difference is taken on one side, not half on each'],[qm(x,Q(1,2000*p.n)),'the difference is multiplied by the tangent instead of divided'],[qm(x,Q(p.n,2)),'the micrometres are not changed to millimetres'],[qm(x,Q(1,2000)),'the slope is left out, so only half the difference is given']]));
//@src
S('21·eng14.s_rod','21·eng14','millimetres','a round rod for a vee block',()=>{ const n=pk([5,6,8,10,12,15,20,24]), w=pk(WHO); return {v:Q(n),story:w+' lays a round rod in a vee block at '+AT()+': its radius is '+n+' mm.'}; });
S('21·eng14.s_taper','21·eng14','micrometres','a tapered shank a little too fat',()=>{ const n=pk([10,20,40,50,80,100]), w=pk(WHO); return {v:Q(n),story:w+' gauges a tapered shank at '+AT()+': it is '+n+' micrometres too fat for its socket.'}; });
