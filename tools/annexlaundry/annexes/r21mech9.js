/* 21·mech9 How Are a Vehicle's Wheels Set Out? (mechanical engineering, rung 21). Techniques: tyre-code, one-centre, three-angles,
   scrub, bump-steer, clearance, lift, start. Numbers only from the page: 205/55 R16, an inch is 25.4 mm, whole diameter = rim + twice
   width × sidewall percentage (406.4 + 2 × 112.8); true over shown speed is the new diameter over the old; tan δ_i = wheelbase over
   the inner wheel's distance from the centre, the centre's distance less half the upright spacing (2.6 over 6 − 0.75); trail =
   radius × tan of the swivel lean; scrub = inset − radius × tan of the front lean (70 − 310 tan 12°); ramp limit tan = height over
   overhang (0.35/0.8); heaviest train from grip 0.2 × engine mass × cos θ against M (sin θ + 1/200 × cos θ), grade 1 in 50, cos θ
   taken as 1 as the page's 0.9998 (80 t: 640 t, 560 behind). Wheelbases, spacings, leans with tangents 1/12 to 1/4, overhangs and
   diameters are made-up cases.
   No link: bump-steer's arcs carry roots that come out exact only by contrivance; the lift technique's tilt has tangent v²/(rg)
   with g = 9.81, and its sine is not exact; the roll length carries π. */
//@nl
const W3_r21mech9=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isInteger(v)?Q(v):null):v; if(!q||!(q.p>0)||!(q.q>=1)||q.q>12||q.p>999||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
const ok_r21mech9=v=>!!v&&v.p>0&&v.q>=1&&v.q<=12&&v.p<=999;
/* tyre-code: the meter counts turns times the old roll length, so the true speed is the shown speed times new diameter over old */
nl('21·mech9.meter',{cite:'the tyre-code technique',mk:()=>pick([{a:600,b:630},{a:600,b:640},{a:600,b:660},{a:640,b:600},{a:630,b:600},{a:660,b:600}]),
  say:(p,x,nm)=>'a speedometer set for tyres '+p.a+' mm across shows '+nm+' kilometres an hour on tyres '+p.b+' mm across; give the true speed in kilometres an hour',
  f:(x,p)=>{ if(!(x.p>0)||!(x.q>=1)) return null; const r=qm(x,Q(p.b,p.a)); return ok_r21mech9(r)?r:null; },
  w:(x,p)=>W3_r21mech9(qm(x,Q(p.b,p.a)),[['the diameters are put the wrong way up',qm(x,Q(p.a,p.b))],['the meter is taken to read true whatever the tyre',x],['the change in diameter is added straight on as kilometres an hour',qa(x,Q((p.b-p.a)/10))]]),
  ln:(x,p,r)=>'true = '+qs(x)+' × '+p.b+'/'+p.a+' = '+r});
/* one-centre: the inner front wheel's angle has tangent wheelbase over its distance across from the centre, R − t/2 */
nl('21·mech9.tanin',{cite:'the one-centre technique',mk:()=>pick([{L:3,t:2},{L:4,t:2},{L:2,t:2},{L:3,t:1}]),
  say:(p,x,nm)=>'a van with a wheelbase of '+p.L+' m and steering uprights '+p.t+' m apart turns about a centre '+nm+' m from the middle of its back axle; give the tangent of the inner front wheel’s angle',
  f:(x,p)=>{ if(!(x.p>0)||!(x.q>=1)||x.p<=p.t*x.q) return null; const r=qd(Q(p.L),qa(x,Q(-p.t,2))); return ok_r21mech9(r)?r:null; },
  w:(x,p)=>W3_r21mech9(qd(Q(p.L),qa(x,Q(-p.t,2))),[['the centre’s distance from the axle’s middle is used for the wheel',qd(Q(p.L),x)],['the outer wheel’s distance is used',qd(Q(p.L),qa(x,Q(p.t,2)))],['the cotangent is given, distance over wheelbase',qd(qa(x,Q(-p.t,2)),Q(p.L))]]),
  ln:(x,p,r)=>'tan δ_i = '+p.L+' ÷ ('+qs(x)+' − '+qs(Q(p.t,2))+') = '+r});
/* clearance: the steepest ramp an overhang clears has tangent height over length */
nl('21·mech9.ramp',{cite:'the clearance technique',mk:()=>pick([{h:Q(1,4),hs:'0.25'},{h:Q(1,2),hs:'0.5'},{h:Q(2,5),hs:'0.4'},{h:Q(3,10),hs:'0.3'}]),
  say:(p,x,nm)=>'a truck’s front bumper reaches '+nm+' m ahead of its front wheels, its lowest edge '+p.hs+' m above the ground; give the tangent of the steepest ramp it clears',
  f:(x,p)=>{ if(!(x.p>0)||!(x.q>=1)) return null; const r=qd(p.h,x); return ok_r21mech9(r)?r:null; },
  w:(x,p)=>W3_r21mech9(qd(p.h,x),[['the length is set over the height',qd(x,p.h)],['the belly’s rule, twice the height, is used for the overhang',qd(qm(p.h,Q(2)),x)],['the bumper’s height is halved',qd(p.h,qm(x,Q(2)))]]),
  ln:(x,p,r)=>'tan α = '+qs(p.h)+' ÷ '+qs(x)+' = '+r});
sd('21·mech9.counts','21·mech9','shown speeds, turn centres and overhangs',()=>pick([pick([60,80,90,100,120]),pick([4,5,7,10,13]),pick([Q(4,5),1,Q(5,4),2])]));
//@st
const OK_r21mech9=(v,u)=>{ if(!v||!(v.p>0)||!(v.q>=1)||!Number.isInteger(v.p)) return false; const B={joules:[-9,9],watts:[-9,9],volts:[-9,9],amps:[-9,9],newtons:[-6,9],pascals:[-3,9],hertz:[0,9],ohms:[-3,9],metres:[-9,3],grams:[-6,3],seconds:[-9,0],litres:[-3,0]};
  const w0=String(u).split(' ')[0], T=BigInt(10);
  for(const [w,e] of [['giga',9],['mega',6],['kilo',3],['milli',-3],['micro',-6],['nano',-9],['',0]]){ if(!w0.startsWith(w)) continue; const b=w0.slice(w.length); if(!B[b]) continue; const [lo,hi]=B[b];
    for(const E of [-9,-6,-3,0,3,6,9]){ if(E<lo||E>hi) continue; const k=e-E+1; let n=BigInt(v.p), d=BigInt(v.q); if(k>=0) n*=T**BigInt(k); else d*=T**BigInt(-k); if(n%d!==BigInt(0)) continue; const t=n/d; if(t>=BigInt(10)&&t<BigInt(10000)) return true; } return false; }
  return v.q<=12&&v.p<=60000; };
const V_r21mech9=(r,u,c)=>{ const o=[]; for(const [v,why] of c){ if(!OK_r21mech9(v,u)||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
const F_r21mech9=a=>a.p/a.q;
/* tyre-code: a tyre's width to its whole diameter, rim (inches × 25.4) plus twice width × sidewall percentage */
T('21·mech9.tyre','21·mech9','millimetres','millimetres','the tyre-code technique',
  (q,c)=>{ const m=pk([[14,65],[15,60],[16,55],[16,60],[17,50],[18,45],[15,65]].filter(([R,P])=>F_r21mech9(q.v)>=135&&F_r21mech9(q.v)<=335&&OK_r21mech9(qa(Q(127*R,5),qm(q.v,Q(P,50))),'millimetres'))); return m?{R:m[0],P:m[1]}:null; },
  p=>'that is the width of a tyre marked with a sidewall of '+p.P+' percent of its width on a rim of '+p.R+' inches, an inch being 25.4 mm; its whole diameter is the rim plus a sidewall above and one below: find the whole diameter in millimetres',
  (p,x)=>qa(Q(127*p.R,5),qm(x,Q(p.P,50))),
  (p,x)=>V_r21mech9(qa(Q(127*p.R,5),qm(x,Q(p.P,50))),'millimetres',[[qa(Q(127*p.R,5),qm(x,Q(p.P,100))),'only one sidewall is counted'],[qa(Q(127*p.R,5),qm(x,Q(2))),'the whole width is taken as the sidewall'],[qa(Q(25*p.R),qm(x,Q(p.P,50))),'an inch is taken as 25 mm'],[qa(Q(p.R),qm(x,Q(p.P,50))),'the rim’s inches are added as millimetres']]),{par:1});
/* three-angles: a wheel's radius to the trail behind its steering line, radius × tan of the swivel lean */
T('21·mech9.trail','21·mech9','millimetres','millimetres','the three-angles technique',
  q=>{ const t=pk([[Q(1,10),'1/10'],[Q(1,8),'1/8'],[Q(1,12),'1/12']].filter(([t])=>F_r21mech9(q.v)>=150&&F_r21mech9(q.v)<=500&&OK_r21mech9(qm(q.v,t),'millimetres'))); return t?{t:t[0],ts:t[1]}:null; },
  p=>'that is the radius of a front wheel whose steering line, seen from the side, leans back at the top by an angle whose tangent is '+p.ts+'; the tyre trails the point where that line meets the road by the radius times the tangent: find the trail in millimetres',
  (p,x)=>qm(x,p.t),
  (p,x)=>V_r21mech9(qm(x,p.t),'millimetres',[[qd(x,p.t),'the radius is divided by the tangent'],[qm(x,qm(p.t,Q(2))),'the wheel’s diameter is used'],[qm(x,qm(p.t,p.t)),'the tangent is taken twice']]));
/* scrub: a wheel's radius to its scrub length, the steering line's inset at the wheel's centre less radius × tan of its front lean */
T('21·mech9.scrub','21·mech9','millimetres','millimetres','the scrub technique',
  (q,c)=>{ const m=pk([[70,Q(1,5),'1/5'],[80,Q(1,4),'1/4'],[60,Q(1,6),'1/6'],[90,Q(1,4),'1/4']].filter(([i,t])=>{ const r=qa(Q(i),qm(qm(q.v,t),Q(-1))); return F_r21mech9(q.v)>=200&&F_r21mech9(q.v)<=400&&r.p>0&&OK_r21mech9(r,'millimetres'); })); return m?{i:m[0],t:m[1],ts:m[2]}:null; },
  p=>'that is the radius of a front wheel whose steering line, seen from the front, is '+p.i+' mm in from the tyre’s middle at the wheel’s centre height and leans in at the top by an angle whose tangent is '+p.ts+'; followed down to the road it moves out by the radius times that tangent: find the scrub length on the road, in millimetres',
  (p,x)=>qa(Q(p.i),qm(qm(x,p.t),Q(-1))),
  (p,x)=>V_r21mech9(qa(Q(p.i),qm(qm(x,p.t),Q(-1))),'millimetres',[[qa(Q(p.i),qm(x,p.t)),'the outward move is added to the inset'],[qm(x,p.t),'the inset is left out'],[Q(p.i),'the lean is left out'],[qa(Q(p.i),qm(qm(x,qm(p.t,Q(2))),Q(-1))),'the wheel’s diameter is used']]),{par:1});
/* start: an engine's mass to the heaviest train behind it on a grade of 1 in n, grip 1/5 of its weight against sin θ + 1/200 */
T('21·mech9.start','21·mech9','tonnes','tonnes','the start technique',
  q=>{ const n=pk([25,40,50,100,200].filter(n=>F_r21mech9(q.v)>=5&&F_r21mech9(q.v)<=400&&OK_r21mech9(qm(q.v,qa(qd(Q(1,5),qa(Q(1,n),Q(1,200))),Q(-1))),'tonnes'))); return n?{n}:null; },
  p=>'that is the mass of an engine with all its weight on its driving wheels, gripping the rail with a fifth of its weight; the train must be started up a grade of 1 in '+p.n+' against a starting drag of one two-hundredth of its weight, the cosine of so gentle a grade taken as 1: find the heaviest train the engine can start behind it, in tonnes',
  (p,x)=>qm(x,qa(qd(Q(1,5),qa(Q(1,p.n),Q(1,200))),Q(-1))),
  (p,x)=>{ const k=qd(Q(1,5),qa(Q(1,p.n),Q(1,200))); return V_r21mech9(qm(x,qa(k,Q(-1))),'tonnes',[[qm(x,k),'the engine is counted in the train'],[qm(x,qa(Q(p.n,5),Q(-1))),'the starting drag is left out'],[qm(x,qa(qd(Q(1),qa(Q(1,p.n),Q(1,200))),Q(-1))),'the whole weight is taken as grip']]); });
//@src
S('21·mech9.s_tyre','21·mech9','millimetres','a tyre’s width',()=>{ const n=pk([185,195,205,215,225]), w=pk(WHO); return {v:Q(n),story:w+' reads the width off a tyre’s wall at '+AT()+': '+n+' mm.'}; });
S('21·mech9.s_engine','21·mech9','tonnes','an engine’s mass',()=>{ const n=pk([60,80,100,120]), w=pk(WHO); return {v:Q(n),story:w+' reads an engine’s mass off its plate at '+AT()+': '+n+' tonnes.'}; });
