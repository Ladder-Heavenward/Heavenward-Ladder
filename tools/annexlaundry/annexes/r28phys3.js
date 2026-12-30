/* 28·phys3 How Do Fields Steer a Charged Beam? (physics, rung 28). Techniques: trail, slide, mirror, plate, three-tube, four-pole,
   oval, cavity.
   Numbers from the page: a chord of 20 cm standing 1 cm off gives r = L²/(8s) = 0.5 m; p/q = Br (1.5 T); slide speed E/B
   (2 × 10⁴ V/m over 0.1 T); turn-back where B = B₀/sin²θ₀; spot shift y = L V_d ℓ/(2 d V_a) (20 cm, 2 cm, 0.5 cm, 2000 V);
   a four-pole lens of power gℓ/(p/q) (10 T/m, 0.2 m, 3.3 T m), a pair d apart of power d/f²; Σ₁₁ = ε(β₀ + d²/β₀);
   wall loss E²L/r (3 MV/m, 50 MΩ/m, 180 kW a metre). Other fields, sizes and voltages are made-up cases.
   New unit: tesla metres, the momentum per charge the page uses for a stiff beam (3.3 T m); entered from metres of circle radius
   (the trail station) and left to metres of focal length (the four-pole station).
   No link: the three-tube lens's power is a rough guide from an integral, not exact; the fitted spark field is found by feeding a
   guess back in and comes out 14.7 only roughly; the ring-holding test gives an angle from its cosine. */
//@nl
const W_r28phys3=(r,c)=>{ const o=[]; for(const [why,v] of c){ if(!v||!(v.p>0)||!(v.q>=1)||v.q>12||v.p>999||(r&&qe(v,r))||o.some(z=>qe(z[1],v))) continue; o.push([why,v]); } return o.slice(0,3); };
/* slide: the guiding point slides at E/B, whatever the charge and mass */
nl('28·phys3.slide',{cite:'the slide technique',mk:()=>pick([{b:Q(1,10),t:'0.1'},{b:Q(1,5),t:'0.2'},{b:Q(1,2),t:'0.5'},{b:Q(1,20),t:'0.05'}]),
  say:(p,x,nm)=>'an electric field of '+nm+' kilovolts a metre lies square to a magnetic field of '+p.t+' tesla; every charge circles while its guiding point slides at E/B: give that slide speed in kilometres a second',
  f:(x,p)=>x.p>0?qd(x,p.b):null,
  w:(x,p)=>W_r28phys3(qd(x,p.b),[['the fields are multiplied',qm(x,p.b)],['the ratio is turned over',qd(p.b,x)],['the field B is squared, as in E × B/B² read as sizes',qd(x,qm(p.b,p.b))]]),
  ln:(x,p,r)=>'v_d = E/B = '+qs(x)+' ÷ '+p.t+' = '+r});
/* mirror: a charge crossing the weakest field B₀ at angle θ₀ turns back where B = B₀/sin²θ₀ */
nl('28·phys3.mirror',{cite:'the mirror technique',mk:()=>pick([{a:30,s:Q(1,4),h:Q(1,2)},{a:45,s:Q(1,2),h:null},{a:60,s:Q(3,4),h:null},{a:90,s:Q(1),h:Q(1)}]),
  say:(p,x,nm)=>'a charge spirals along a field line and crosses the weakest point, where the field is '+nm+' microtesla, at '+p.a+'° to the line; μ and the speed are kept, so it turns back where B = B₀/sin²θ₀: give that field in microtesla',
  f:(x,p)=>x.p>0?qd(x,p.s):null,
  w:(x,p)=>W_r28phys3(qd(x,p.s),[['the sine is not squared',p.h?qd(x,p.h):null],['the field is multiplied by sin²θ₀, not divided',qm(x,p.s)],['the charge is taken to turn back at the weakest point itself',x],['the cosine squared is used',p.a===90?null:qd(x,qsub(Q(1),p.s))]]),
  ln:(x,p,r)=>'B = B₀/sin²θ₀ = '+qs(x)+' ÷ '+qs(p.s)+' = '+r});
/* oval: after a gap d from the narrowest point, Σ₁₁ grows from εβ₀ to ε(β₀ + d²/β₀): the width squared is 1 + (d/β₀)² times as large */
nl('28·phys3.oval',{cite:'the oval technique',mk:()=>pick([{b:1},{b:2}]),
  say:(p,x,nm)=>'a beam is at its narrowest where β₀ = '+p.b+' m, and drifts through a gap of '+nm+' metres; a gap carries Σ to MΣMᵀ, so Σ₁₁ becomes ε(β₀ + d²/β₀): give how many times its narrowest width squared the width squared has become',
  f:(x,p)=>x.p>0?qa(Q(1),qm(qd(x,Q(p.b)),qd(x,Q(p.b)))):null,
  w:(x,p)=>W_r28phys3(qa(Q(1),qm(qd(x,Q(p.b)),qd(x,Q(p.b)))),[['the gap is not squared',qa(Q(1),qd(x,Q(p.b)))],['the narrowest part is left out',qm(qd(x,Q(p.b)),qd(x,Q(p.b)))],['the 1 is added before squaring',qm(qa(Q(1),qd(x,Q(p.b))),qa(Q(1),qd(x,Q(p.b))))],['β₀ is not divided out of the gap',qa(Q(1),qm(x,x))]]),
  ln:(x,p,r)=>'Σ₁₁/(εβ₀) = 1 + (d/β₀)² = 1 + ('+qs(x)+' ÷ '+p.b+')² = '+r});
sd('28·phys3.fields','28·phys3','fields, gaps and kilovolts a metre',()=>pick([pick([1,2,3,4,5,6]),pick([10,20,30,40,50]),pick([Q(1,2),1,2,3])]));
//@st
SING['tesla metres']='tesla metre';
const S4_r28phys3=v=>{ const f=v.p/v.q; return f>=0.001&&f<100000&&Math.abs(Number(f.toPrecision(4))-f)<=1e-9*f; };
const V_r28phys3=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!v||!(v.p>0)||!nice(v)||!S4_r28phys3(v)||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
/* trail: millimetres a trail bulges off its chord to the circle's radius in metres, r = L²/(8s) */
T('28·phys3.bulge','28·phys3','millimetres','metres','the trail technique',
  (q,c)=>{ if(!(qf(q.v)>=1&&qf(q.v)<=50)) return null; const L=pk([10,20,40].filter(L=>{ const v=qd(Q(L*L,80),q.v); return nice(v)&&S4_r28phys3(v); })); return L?{L}:null; },
  p=>'that is how far a curved trail in a cloud chamber stands off a chord '+p.L+' cm long, at the chord’s middle; a circle of radius r stands L²/(8r) off its chord there: find the trail’s radius in metres',
  (p,x)=>qd(Q(p.L*p.L,80),x),
  (p,x)=>V_r28phys3(qd(Q(p.L*p.L,80),x),[[qd(Q(p.L,8),x),'the chord is not squared (with centimetres and millimetres turned into metres)'],[qd(Q(p.L*p.L,40),x),'the 8 is taken as 4, the half chord forgotten'],[qd(Q(p.L*p.L,160),x),'the 8 is taken as 16'],[qd(Q(p.L*p.L,8),x),'the millimetres are not turned into metres']]));
/* trail: metres of circle radius to the momentum per charge, p/q = Br */
T('28·phys3.mom','28·phys3','metres','tesla metres','the trail technique',
  q=>{ const b=pk([[Q(1,2),'0.5'],[Q(1),'1'],[Q(3,2),'1.5'],[Q(2),'2']].filter(([b])=>{ const v=qm(q.v,b); return nice(v)&&S4_r28phys3(v)&&qf(q.v)<=500; })); return b?{b:b[0],t:b[1]}:null; },
  p=>'that is the radius of the circle a charged particle draws square to a magnetic field of '+p.t+' tesla; by p = qBr its momentum per charge is the field times the radius, whatever its kind: find it in tesla metres',
  (p,x)=>qm(x,p.b),
  (p,x)=>V_r28phys3(qm(x,p.b),[[qd(x,p.b),'the radius is divided by the field'],[qm(x,qm(p.b,Q(2))),'the diameter is used for the radius'],[qa(x,p.b),'the field is added to the radius']]));
/* four-pole: tesla metres of momentum per charge to the focal length of one four-pole magnet, f = (p/q)/(gℓ) */
T('28·phys3.quad','28·phys3','tesla metres','metres','the four-pole technique',
  q=>{ const k=pk([[10,Q(1,5),'0.2'],[5,Q(1,2),'0.5'],[20,Q(1,5),'0.2'],[10,Q(1,2),'0.5'],[5,Q(1),'1'],[20,Q(1,2),'0.5']].filter(([g,l])=>{ const v=qd(q.v,qm(Q(g),l)); return nice(v)&&S4_r28phys3(v); })); return k?{g:k[0],l:k[1],t:k[2]}:null; },
  p=>'that is the momentum per charge of a stiff beam sent through a four-pole magnet whose field grows by '+p.g+' tesla a metre out from the axis, over a length of '+p.t+' m; it is a thin lens of power gℓ/(p/q), gathering in one plane and spreading in the other: find its focal length in metres',
  (p,x)=>qd(x,qm(Q(p.g),p.l)),
  (p,x)=>V_r28phys3(qd(x,qm(Q(p.g),p.l)),[[qm(x,qm(Q(p.g),p.l)),'the momentum is multiplied by gℓ'],[qd(qm(Q(p.g),p.l),x),'the power is given, not the focal length'],[qd(x,Q(p.g)),'the length is left out']]));
/* four-pole: metres of focal length of one magnet to the focal length of an opposite pair d apart, F = f²/d */
T('28·phys3.pair','28·phys3','metres','metres','the four-pole technique',
  (q,c)=>{ if(!(qf(q.v)>=0.5&&qf(q.v)<=20)) return null; const d=pk([[Q(1,2),'0.5'],[Q(1),'1'],[Q(2),'2']].filter(([d])=>{ const v=qd(qm(q.v,q.v),d); return nice(v)&&S4_r28phys3(v); })); return d?{d:d[0],t:d[1]}:null; },
  p=>'that is the focal length of each of two four-pole magnets of equal strength, the second turned a quarter turn, set '+p.t+' m apart; in each plane they are a gathering and a spreading lens, with power 1/f − 1/f + d/f² = d/f²: find the pair’s focal length in metres',
  (p,x)=>qd(qm(x,x),p.d),
  (p,x)=>V_r28phys3(qd(qm(x,x),p.d),[[qd(x,Q(2)),'the two are taken as two gathering lenses together'],[qd(x,p.d),'the focal length is not squared'],[qm(qm(x,x),p.d),'f² is multiplied by the gap, not divided'],[qm(x,Q(2)),'the gap is taken as the pair’s focal length doubled']]));
/* plate: volts on the plates to the spot's shift on the screen in centimetres, y = L V_d ℓ/(2 d V_a) */
T('28·phys3.plate','28·phys3','volts','centimetres','the plate technique',
  q=>{ const k=pk([[20,2,Q(1,2),2000,'0.5'],[20,2,Q(1,2),1000,'0.5'],[30,3,Q(1),1500,'1'],[16,2,Q(1),2000,'1'],[24,3,Q(1,2),1800,'0.5']].filter(([L,l,d,a])=>{ const v=qm(q.v,qd(Q(L*l),qm(d,Q(2*a)))); return nice(v)&&S4_r28phys3(v)&&qf(v)<=20; })); return k?{L:k[0],l:k[1],d:k[2],a:k[3],t:k[4]}:null; },
  p=>'that is the voltage across two plates '+p.l+' cm long and '+p.t+' cm apart in a tube whose beam was sped up through '+p.a.toLocaleString('en-US')+' V; the beam leaves on a slope V_dℓ/(2dV_a), as if bent at the plates’ middle, which is '+p.L+' cm from the screen: find how far the spot moves, in centimetres',
  (p,x)=>qm(x,qd(Q(p.L*p.l),qm(p.d,Q(2*p.a)))),
  (p,x)=>{ const y=qm(x,qd(Q(p.L*p.l),qm(p.d,Q(2*p.a)))); return V_r28phys3(y,[[qm(y,Q(2)),'the 2 is left off'],[qd(y,Q(p.L)),'the slope is given, not the shift on the screen'],[qm(y,qm(p.d,p.d)),'the gap is multiplied, not divided'],[qd(y,Q(2)),'the screen is measured from the plates’ far end, as if bent there and the shift halved']]); });
/* cavity: metres of cavity to kilowatts wasted in its walls, E²L/r */
T('28·phys3.cavity','28·phys3','metres','kilowatts','the cavity technique',
  q=>{ const k=pk([[3,50],[2,50],[1,25],[2,40],[3,45],[1,20],[2,25]].filter(([E,r])=>{ const v=qm(q.v,Q(1000*E*E,r)); return nice(v)&&S4_r28phys3(v)&&qf(q.v)<=20; })); return k?{E:k[0],r:k[1]}:null; },
  p=>'that is the length of a copper cavity giving a beam a push field of '+p.E+' megavolts a metre, with a wall figure of '+p.r+' megohms a metre; its walls waste E²L/r: find the power wasted, in kilowatts',
  (p,x)=>qm(x,Q(1000*p.E*p.E,p.r)),
  (p,x)=>V_r28phys3(qm(x,Q(1000*p.E*p.E,p.r)),[[qm(x,Q(1000*p.E,p.r)),'the field is not squared'],[qm(x,Q(p.E*p.E,p.r)),'megawatts are written as kilowatts'],[Q(1000*p.E*p.E,p.r),'the length is left out, the power per metre given'],[qm(x,Q(2000*p.E*p.E,p.r)),'the push voltage is doubled, as for the surface field']]));
//@src
S('28·phys3.s_trail','28·phys3','millimetres','a curved trail in a cloud chamber',()=>{ const n=pk([2,4,5,8,10,20]), w=pk(WHO); return {v:Q(n),story:w+' measures a thin curved trail in a cloud chamber at '+AT()+': it stands '+n+' millimetres off its chord at the middle.'}; });
S('28·phys3.s_plates','28·phys3','volts','an old oscilloscope',()=>{ const n=pk([25,50,75,100,150]), w=pk(WHO); return {v:Q(n),story:w+' sets the deflection plates of an old oscilloscope at '+AT()+' to '+n+' volts.'}; });
S('28·phys3.s_line','28·phys3','tesla metres','a proton line',()=>{ const n=pk([Q(33,10),Q(2),Q(3),Q(4),Q(5,2)]), w=pk(WHO); return {v:n,story:w+' reads the stiffness of a proton beam off a line’s sheet at '+AT()+': its momentum per charge is '+(n.q===1?n.p:(n.p/n.q))+' tesla metres.'}; });
