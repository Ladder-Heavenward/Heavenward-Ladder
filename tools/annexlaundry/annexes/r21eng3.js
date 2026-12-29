/* 21·eng3 What Angle Should an Edge Be? (engineering, rung 21). Techniques: edge-angle, projection, cutting-angle, hollow-grind,
   wheel, saw, hook, flake, refit, fit. Numbers only from the page: a wedge parts the work with about the blow times 1/tan θ;
   a guide holds the blade 18 mm above the stone and sin θ = 18 ÷ P (30°: 36 mm); bevel up, the cutting angle is the bed plus the
   bevel (12° + 25° = 37°), bevel down the bed alone (45°); a wheel of radius R leaves a hollow R − √(R² − h²) on a bevel 2h wide;
   wear ratio = work removed ÷ wheel lost (60 ÷ 2 = 30, 45 ÷ 0.5 = 90); rim speed falls in step with the diameter (150 to 120 mm);
   the cut is the plate plus the set each side (0.9 + 2 × 0.15). The page's 25° and 35°, the 75 mm wheel with a 4 mm half bevel and
   the 0.15 mm set do not come out exact, so the tangents (1/2, 2/3, 3/4), sines (1/2, 3/5), wheel sizes (whole-number right
   triangles) and sets here are made-up cases.
   No link: the hook technique has no amount; the flake's sine ratio is exact only where β + φ is a right angle, where it shrinks to
   one sine of a non-standard angle; the refit technique builds an order, it does not count; the fit technique is a yes or no test
   (is tan α below the grip factor?) and its slopes of 1 in 20 fall outside twelfths. */
//@nl
const W3_r21eng3=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isInteger(v)?Q(v):null):v; if(!q||!(q.p>0)||!(q.q>=1)||q.q>12||q.p>999||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
/* hollow-grind: a wheel of radius R leaves a dip R − √(R² − h²) in a bevel 2h wide; wheel and half width from whole right triangles */
const H_r21eng3={5:[3,4],10:[6,8],13:[5,12],15:[9,12],17:[8,15],25:[7,15,20,24],26:[10,24],50:[14,30,40],65:[16,25,33,39],75:[21,45,60],85:[13,36,40,51]};
const hh_r21eng3=(x,p)=>{ const R=wh(x); if(!R||!H_r21eng3[R]) return null; const L=H_r21eng3[R]; return L[p.i%L.length]; };
const rt_r21eng3=n=>{ const s=Math.round(Math.sqrt(n)); return n>=0&&s*s===n?s:null; };
nl('21·eng3.hollow',{cite:'the hollow-grind technique',mk:()=>({i:rint(0,3)}),
  say:(p,x,nm)=>{ const h=hh_r21eng3(x,p); return 'a grinding wheel of radius '+nm+' mm grinds a chisel’s bevel '+(h?2*h:'some')+' mm wide on its rim; give the depth of the hollow in the middle of the bevel, in mm'; },
  f:(x,p)=>{ const h=hh_r21eng3(x,p); if(!h) return null; const R=wh(x); return Q(R-rt_r21eng3(R*R-h*h)); },
  w:(x,p)=>{ const h=hh_r21eng3(x,p), R=wh(x), d=rt_r21eng3(R*R-h*h), w2=rt_r21eng3(R*R-4*h*h); return W3_r21eng3(Q(R-d),[['the distance from the middle to the chord is given, not the dip',d],['the half width is taken off the radius',R-h],['the whole width is used where the half belongs',w2===null?null:R-w2],['the dip is counted on both faces',2*(R-d)]]); },
  ln:(x,p,r)=>{ const h=hh_r21eng3(x,p), R=wh(x); return qs(x)+' − √('+qs(x)+'² − '+h+'²) = '+R+' − '+rt_r21eng3(R*R-h*h)+' = '+r; }});
/* wheel: a wheel's wear ratio is the work it removes over the wheel it loses */
nl('21·eng3.wear',{cite:'the wheel technique',mk:()=>({k:pick([Q(1,2),Q(2),Q(3),Q(4),Q(5)])}),
  say:(p,x,nm)=>'a grinding wheel removes '+nm+' cubic centimetres of steel while losing '+(qe(p.k,Q(1,2))?'0.5':qs(p.k))+' cubic centimetre'+(qe(p.k,Q(1))?'':'s')+' of itself; give its wear ratio',
  f:(x,p)=>qpos(x)?qd(x,p.k):null,
  w:(x,p)=>W3_r21eng3(qd(x,p.k),[['the ratio is turned over, wheel lost over work removed',qd(p.k,x)],['the two volumes are multiplied',qm(x,p.k)],['the wheel lost is taken off the work removed',qlt(p.k,x)?qa(x,qn(p.k)):null],['the work removed is given as the ratio',x]]),
  ln:(x,p,r)=>qs(x)+' ÷ '+qs(p.k)+' = '+r});
sd('21·eng3.sizes','21·eng3','wheel radii and volumes removed',()=>pick([pick([5,10,13,15,17,25,26,50,65,75,85]),pick([30,45,60,90])]));
//@st
const OK_r21eng3=(v,raw)=>{ if(!v||!(v.p>0)||!(v.q>=1)||!Number.isInteger(v.p)||!nice(v)) return false; const T=BigInt(10);
  if(raw){ const n=BigInt(v.p)*T, d=BigInt(v.q); return n%d===BigInt(0)&&qf(v)<=9999; }
  for(let E=-9;E<=9;E+=3){ let n=BigInt(v.p)*T, d=BigInt(v.q); if(E>=0) d*=T**BigInt(E); else n*=T**BigInt(-E); if(n%d!==BigInt(0)) continue; const t=n/d; if(t>=BigInt(10)&&t<BigInt(10000)) return true; } return false; };
const V_r21eng3=(r,raw,c)=>{ const o=[]; for(const [v,why] of c){ if(!OK_r21eng3(v,raw)||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
/* edge-angle: a wedge of angle θ parts the work with about the blow times 1/tan θ */
T('21·eng3.wedge','21·eng3','newtons','newtons','the edge-angle technique',
  q=>{ const C=pk([[Q(1,2),'1/2, about 27°, a paring angle'],[Q(2,3),'2/3, about 34°, a chopping angle'],[Q(3,4),'3/4, about 37°, a steep edge']].filter(([t])=>qf(q.v)<=5000&&OK_r21eng3(qd(q.v,t),false))); return C?{t:C[0],s:C[1]}:null; },
  p=>'that is the blow driving a chisel into wood, its edge a wedge with one flat face and a bevel whose angle has tangent '+p.s+'; the wedge pushes sideways with about the blow times its length over its thickness, 1/tan θ: find the sideways push, in newtons',
  (p,x)=>qd(x,p.t),
  (p,x)=>V_r21eng3(qd(x,p.t),false,[[qm(x,p.t),'the blow is multiplied by the tangent instead of divided'],[x,'the wedge is taken to pass the blow on unchanged'],[qd(x,qm(p.t,p.t)),'the ratio is applied twice'],[qd(x,qm(Q(2),p.t)),'the thickness is taken as twice the slope, as for a wedge with two bevels']]));
/* projection: a blade held h above the stone, sticking out P from the clamp, sits at sin θ = h ÷ P */
T('21·eng3.proj','21·eng3','millimetres','millimetres','the projection technique',
  q=>{ const C=pk([{s:Q(1,2),c:null,t:'30°, whose sine is 1/2'},{s:Q(3,5),c:Q(4,5),t:'an angle whose sine is 3/5 and cosine 4/5, about 37°'}].filter(a=>qf(q.v)<=100&&OK_r21eng3(qd(q.v,a.s),false))); return C?C:null; },
  p=>'that is the height at which a honing guide holds a plane iron above the stone, and the edge must meet the stone at '+p.t+'; blade, stone and the upright from clamp to stone make a right triangle with the projection as its long side: find how far the blade must stick out from the clamp, in millimetres',
  (p,x)=>qd(x,p.s),
  (p,x)=>V_r21eng3(qd(x,p.s),false,[[qm(x,p.s),'the height is multiplied by the sine'],[p.c?qd(x,p.c):null,'the cosine is used, as if the height lay next to the angle'],[p.c?qm(x,qd(p.c,p.s)):null,'the run along the stone is given, not the projection'],[qa(x,qd(x,p.s)),'the clamp’s height is added on top'],[x,'the projection is taken as the height']]));
/* cutting-angle: bevel up, the edge meets the wood at the bed plus the bevel */
T('21·eng3.cut','21·eng3','degrees of angle','degrees of angle','the cutting-angle technique',
  q=>q.v.q===1&&q.v.p>=10&&q.v.p<=50?{b:12}:null,
  p=>'that is the bevel a plane iron is honed to, and it sits bevel up on a bed tilted '+p.b+'° to the sole, so the wood meets the top face of the bevel: find the cutting angle, in degrees',
  (p,x)=>qa(x,Q(p.b)),
  (p,x)=>V_r21eng3(qa(x,Q(p.b)),true,[[x,'the bevel alone is taken, as for an iron bevel down'],[Q(45),'the bench plane’s bed is used'],[qa(x,Q(-p.b)),'the bed is taken off the bevel'],[Q(p.b),'the bed alone is taken']]),{par:1});
/* wheel: the rim speed falls in step with the diameter as the wheel wears */
T('21·eng3.rim','21·eng3','metres a second','metres a second','the wheel technique',
  q=>{ const d=pk([90,100,120,125,135].filter(d=>qf(q.v)<=100&&OK_r21eng3(qm(q.v,Q(d,150)),false))); return d?{d}:null; },
  p=>'that is the rim speed of a new grinding wheel 150 mm across on a grinder turning at a fixed rate; the wheel wears down to '+p.d+' mm across, and the rim speed is the radius times the turning rate: find the worn wheel’s rim speed, in metres a second',
  (p,x)=>qm(x,Q(p.d,150)),
  (p,x)=>V_r21eng3(qm(x,Q(p.d,150)),false,[[qm(x,Q(150,p.d)),'the diameters are put the wrong way up'],[qm(x,Q(150-p.d,150)),'the speed lost is given, not the speed left'],[x,'the rim speed is taken to stay the same as the wheel wears'],[qm(x,Q(p.d*p.d,22500)),'the speed is taken to fall as the area of the wheel']]));
/* saw: the cut is the plate plus the set on each side */
T('21·eng3.saw','21·eng3','millimetres','millimetres','the saw technique',
  q=>{ const s=pk([Q(1,10),Q(1,5),Q(1,4)].filter(s=>qf(q.v)<=3&&OK_r21eng3(qa(q.v,qm(Q(2),s)),false))); return s?{s}:null; },
  p=>'that is the thickness of a hand saw’s plate, and alternate teeth are set '+(qe(p.s,Q(1,10))?'0.1':qe(p.s,Q(1,5))?'0.2':'0.25')+' mm out to each side: find how wide a cut the saw makes, in millimetres',
  (p,x)=>qa(x,qm(Q(2),p.s)),
  (p,x)=>V_r21eng3(qa(x,qm(Q(2),p.s)),false,[[qa(x,p.s),'the set is counted on one side only'],[qm(Q(2),p.s),'the plate is left out'],[qa(x,qm(Q(4),p.s)),'the set is counted twice on each side'],[x,'the set is left out, so the plate binds']]),{par:1});
//@src
S('21·eng3.s_guide','21·eng3','millimetres','a honing guide',()=>{ const n=pk([18,20,24,30]), w=pk(WHO); return {v:Q(n),story:w+' clamps a plane iron in a honing guide at '+AT()+': the clamp holds it '+n+' mm above the stone.'}; });
S('21·eng3.s_bevel','21·eng3','degrees of angle','a chisel’s bevel',()=>{ const n=pk([20,25,30,35]), w=pk(WHO); return {v:Q(n),story:w+' grinds a bevel on an iron at '+AT()+': '+n+' degrees.'}; });
S('21·eng3.s_blow','21·eng3','newtons','a mallet blow',()=>{ const n=pk([60,100,150,200,300]), w=pk(WHO); return {v:Q(n),story:w+' drives a chisel with a mallet at '+AT()+', each blow pushing it in with '+n+' newtons.'}; });
S('21·eng3.s_plate','21·eng3','millimetres','a saw plate',()=>{ const n=pk([[Q(9,10),'0.9'],[Q(1),'1'],[Q(6,5),'1.2'],[Q(1,2),'0.5']]), w=pk(WHO); return {v:n[0],story:w+' gauges an old hand saw’s plate at '+AT()+': it is '+n[1]+' mm thick.'}; });
