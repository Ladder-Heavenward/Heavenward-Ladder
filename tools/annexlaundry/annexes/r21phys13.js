/* 21·phys13 Where Will a Thrown Thing Land? (mechanics, rung 21). Techniques: aiming, reach-curve, falling-frame, exit-point,
   reach-circle. Numbers only from the page: the path y = x tan θ − k(1 + tan² θ), k = gx²/(2v²), g = 9.8; the reach curve's top v²/2g
   and its edge at launch level v²/g; the falling can met after the aiming line's length over the speed, both ½gt² below; the canopy sinks at 5 m/s and flies forward at 10 m/s, glide 2, over the ground (10 − w)/5 into a wind w;
   winds of 4, 6 and 10 m/s, the 10 blowing at an angle whose east part is 3/5 (a 3-4-5 case).
   Launch speeds that are multiples of 7 make g = 9.8 come out exact.
   No link: the count of angles (two, one or none) is a word answer; the release in free fall at 55 m/s gives no clean drift. */
//@nl
const W3_r21phys13=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isInteger(v)?Q(v):null):v; if(!q||!(q.p>0)||!(q.q>=1)||q.q>12||q.p>999||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
const ok_r21phys13=v=>!!v&&v.p>0&&v.q>=1&&v.q<=12&&v.p<=999, ps_r21phys13=x=>!!x&&x.p>0&&x.q>=1;
/* aiming: the path written in T = tan θ, y = XT − k(1 + T²), k = gX²/(2v²) */
nl('21·phys13.height',{cite:'the aiming technique',mk:()=>pick([{X:10,v:14,k:Q(5,2)},{X:20,v:28,k:Q(5,2)},{X:5,v:7,k:Q(5,2)},{X:20,v:14,k:Q(10)}]),
  say:(p,x,nm)=>'a ball leaves at '+p.v+' metres a second at a slant whose tangent is '+nm+'; by the aiming equation y = XT − k(1 + T²), with k = gX²/(2v²) = '+qs(p.k)+' for X = '+p.X+' m across, give its height in metres above the launch point there',
  f:(x,p)=>{ if(!ps_r21phys13(x)||x.p>6*x.q) return null; const r=qsub(qm(Q(p.X),x),qm(p.k,qa(Q(1),qm(x,x)))); return ok_r21phys13(r)?r:null; },
  w:(x,p)=>W3_r21phys13(qsub(qm(Q(p.X),x),qm(p.k,qa(Q(1),qm(x,x)))),[['the 1 is left out of 1 + T²',qsub(qm(Q(p.X),x),qm(p.k,qm(x,x)))],['the fall is left out, as if the path were straight',qm(Q(p.X),x)],['T is not squared',qsub(qm(Q(p.X),x),qm(p.k,qa(Q(1),x)))]]),
  ln:(x,p,r)=>'y = '+p.X+' × '+qs(x)+' − '+qs(p.k)+' × (1 + '+qs(x)+'²) = '+r});
/* reach-circle: the glide over the ground into a wind, (10 − w)/5 metres across each metre down */
nl('21·phys13.glide',{cite:'the reach-circle technique',mk:()=>pick([{w:2},{w:4},{w:5},{w:6},{w:8}]),
  say:(p,x,nm)=>'a canopy flies forward through the air at 10 m/s while sinking at 5 m/s, facing into a wind of '+p.w+' m/s; give the metres it covers over the ground on '+nm+' metres of height',
  f:(x,p)=>{ if(!ps_r21phys13(x)) return null; const r=qm(x,Q(10-p.w,5)); return ok_r21phys13(r)?r:null; },
  w:(x,p)=>W3_r21phys13(qm(x,Q(10-p.w,5)),[['the wind is left out, the still-air glide of 2 used',qm(x,Q(2))],['the wind is taken from behind',qm(x,Q(10+p.w,5))],['the ground speed is divided by the forward speed, not the sink',qm(x,Q(10-p.w,10))]]),
  ln:(x,p,r)=>'glide over the ground = (10 − '+p.w+')/5; '+qs(x)+' × '+qs(Q(10-p.w,5))+' = '+r});
sd('21·phys13.counts','21·phys13','slants and heights',()=>pick([pick([Q(1,2),Q(1),Q(3,2),Q(2),Q(3)]),pick([50,100,200,300,500])]));
//@st
const OK_r21phys13=(v,u)=>{ if(!v||!(v.p>0)||!(v.q>=1)||!Number.isInteger(v.p)) return false; const B={joules:[-9,9],watts:[-9,9],volts:[-9,9],amps:[-9,9],newtons:[-6,9],pascals:[-3,9],hertz:[0,9],ohms:[-3,9],metres:[-9,3],grams:[-6,3],seconds:[-9,0],litres:[-3,0]};
  const w0=String(u).split(' ')[0], T=BigInt(10);
  for(const [w,e] of [['giga',9],['mega',6],['kilo',3],['milli',-3],['micro',-6],['nano',-9],['',0]]){ if(!w0.startsWith(w)) continue; const b=w0.slice(w.length); if(!B[b]) continue; const [lo,hi]=B[b];
    for(const E of [-9,-6,-3,0,3,6,9]){ if(E<lo||E>hi) continue; const k=e-E+1; let n=BigInt(v.p), d=BigInt(v.q); if(k>=0) n*=T**BigInt(k); else d*=T**BigInt(-k); if(n%d!==BigInt(0)) continue; const t=n/d; if(t>=BigInt(10)&&t<BigInt(10000)) return true; } return false; }
  return v.q<=12&&v.p<=60000; };
const V_r21phys13=(r,u,c)=>{ const o=[]; for(const [v,why] of c){ if(!v||!OK_r21phys13(v,u)||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
const F_r21phys13=a=>a.p/a.q, isq_r21phys13=n=>{ if(!Number.isInteger(n)||n<0) return null; const r=Math.round(Math.sqrt(n)); return r*r===n?r:null; };
const rt_r21phys13=v=>{ if(!v||!(v.p>=0)) return null; const a=isq_r21phys13(v.p), b=isq_r21phys13(v.q); return a!=null&&b!=null?Q(a,b):null; };
/* every station checks its answer shows cleanly and that three distinct slips survive */
const T_r21phys13=(id,i,o,cite,mk,say,f,w,ex)=>T(id,'21·phys13',i,o,cite,mk.length>1?(q,c)=>{ if(!q||!q.v||!(q.v.p>0)) return null; const p=mk(q,c); return p&&OK_r21phys13(f(p,q.v),o)&&w(p,q.v).length>=3?p:null; }:q=>{ if(!q||!q.v||!(q.v.p>0)) return null; const p=mk(q); return p&&OK_r21phys13(f(p,q.v),o)&&w(p,q.v).length>=3?p:null; },say,f,w,ex);
/* reach-curve: the launch speed to the reach at launch level (v²/g) or the top of the curve (v²/2g) */
T_r21phys13('21·phys13.reach','metres a second','metres','the reach-curve technique',
  (q,c)=>{ const m=pk([[Q(5,49),'the farthest a drop lands at the nozzle’s level, v²/g',1],[Q(5,98),'the top of the curve, straight above the nozzle, v²/2g',2]].filter(([k])=>OK_r21phys13(qm(qm(q.v,q.v),k),'metres')&&F_r21phys13(q.v)<=60)); return m?{k:m[0],s:m[1],h:m[2]}:null; },
  p=>'that is the speed at which a fountain sprays drops in every direction upward; every drop stays under the reach curve y = v²/2g − gx²/(2v²), g = 9.8: find '+p.s+', in metres',
  (p,x)=>qm(qm(x,x),p.k),
  (p,x)=>V_r21phys13(qm(qm(x,x),p.k),'metres',[[qd(x,Q(49,5)),'the speed is not squared'],[p.h===1?qm(qm(x,x),Q(5,98)):qm(qm(x,x),Q(5,49)),p.h===1?'the top v²/2g is given for the reach':'the reach v²/g is given for the top'],[qm(qm(x,x),Q(10,49)),'the 2 is put on top'],[qm(x,x),'g is left out, the speed squared alone']]));
/* falling-frame: the length of the aiming line to how far both ball and can have fallen when they meet, ½g(L/v)² */
T_r21phys13('21·phys13.can','metres','metres','the falling-frame technique',
  (q,c)=>{ const v=pk([7,14].filter(v=>OK_r21phys13(qm(qm(q.v,q.v),Q(49,10*v*v)),'metres')&&F_r21phys13(q.v)<=40)); return v?{v}:null; },
  p=>'that is the straight distance along the aiming line from a launcher to a can hung across the room; a ball fired at '+p.v+' m/s straight at the can as the can is let go covers that line in a time t, and both fall ½gt², g = 9.8: find the fall both have made when they meet, in metres',
  (p,x)=>qm(qm(x,x),Q(49,10*p.v*p.v)),
  (p,x)=>V_r21phys13(qm(qm(x,x),Q(49,10*p.v*p.v)),'metres',[[qm(qm(x,x),Q(49,5*p.v*p.v)),'the half is left off ½gt²'],[qm(x,Q(49,10*p.v)),'the time is not squared'],[qm(x,Q(49,5*p.v)),'the fall is taken as gt, the speed gained'],[qm(qm(x,x),Q(49,20*p.v*p.v)),'the half is taken twice']]));
/* exit-point: a layer of height to the wind's drift across it under the canopy, depth over 5 m/s times the wind */
T_r21phys13('21·phys13.drift','metres','metres','the exit-point technique',
  q=>{ const c=pk([[Q(4),'4 m/s toward the east','east'],[Q(6),'6 m/s toward the east','east'],[Q(6),'10 m/s toward a bearing whose east part is 3/5 of it','east']].filter(([e])=>OK_r21phys13(qm(q.v,qd(e,Q(5))),'metres')&&F_r21phys13(q.v)<=4000)); return c?{e:c[0],s:c[1]}:null; },
  p=>'that is the depth of a layer of air a canopy sinks through at 5 m/s, in a wind of '+p.s+'; the time in the layer is its depth over the sink speed, and the drift is the wind’s velocity times that time: find the drift east in metres',
  (p,x)=>qm(x,qd(p.e,Q(5))),
  (p,x)=>V_r21phys13(qm(x,qd(p.e,Q(5))),'metres',[[qm(x,p.e),'the time is left out, depth times wind'],[qm(x,qd(Q(5),p.e)),'the time is taken as the sink speed over the depth'],[qm(x,qd(p.e,Q(55))),'the free-fall speed of 55 m/s is used under the canopy'],[qm(x,qd(p.e,Q(10))),'the canopy’s forward speed of 10 m/s is used for its sink']]));
/* reach-circle: the opening height to the radius of the circle a canopy can still reach, glide ratio times height */
T_r21phys13('21·phys13.circle','metres','metres','the reach-circle technique',
  q=>{ const c=pk([[10,5],[12,4],[9,6]].filter(([f,s])=>OK_r21phys13(qm(q.v,Q(f,s)),'metres')&&F_r21phys13(q.v)<=3000)); return c?{f:c[0],s:c[1]}:null; },
  p=>'that is the height at which a canopy opens; it flies forward at '+p.f+' m/s through the air while sinking at '+p.s+' m/s, so in still air it glides '+qs(Q(p.f,p.s))+' m across for each metre down, and it can land anywhere within its glide ratio times its height of the wind’s drift point: find the circle’s radius in metres',
  (p,x)=>qm(x,Q(p.f,p.s)),
  (p,x)=>V_r21phys13(qm(x,Q(p.f,p.s)),'metres',[[qm(x,Q(p.s,p.f)),'the glide ratio is turned over'],[qm(x,Q(2*p.f,p.s)),'the radius is doubled as if it were the circle’s width'],[x,'the canopy is taken to reach only the point below it']]));
//@src
S('21·phys13.s_jet','21·phys13','metres a second','a garden fountain',()=>{ const n=pk([7,14,21,28]), w=pk(WHO); return {v:Q(n),story:w+' sets the nozzle of a garden fountain at '+AT()+' to spray drops at '+n+' metres a second.'}; });
S('21·phys13.s_open','21·phys13','metres','a canopy opening',()=>{ const n=pk([300,500,600,800,1000,1200]), w=pk(WHO); return {v:Q(n),story:w+' jumps for sport over '+AT()+' and opens the canopy '+n.toLocaleString('en-US')+' m above the ground.'}; });
