/* 31·phys2 How Do You Twist the Direction Light Shakes In? (light and optics, rung 31). Techniques: shake-pair, split-prism, band-rules,
   crossed-colour, stacked-plate, field-valve, reflection-ratio, four-reading. Numbers only from the page: a half-turn plate sends a line
   at α to −α; calcite 1.66 and 1.49, critical sine 1 over the bend number; sin²2θ sin²(δ/2) between crossed filters, colours missing where
   Γ holds a whole number of wavelengths; stages doubling in thickness; β = VBL, going and coming add; n² = sin²θ(1 + tan²θ q) at 60°,
   3/4 (1 + 3 × 0.667) = 2.25; p = √(S₁² + S₂² + S₃²) ÷ S₀. Quartz’s 0.009 is a textbook constant; the rod’s degrees a centimetre, plate
   thicknesses and readings are made-up cases.
   No link: the band-rules technique says only whether a cross term is zero, a yes or no, not an amount. */
//@nl
const W3_r31phys2=(r,c)=>{ const o=[]; for(const [why,v] of c){ if(!v||!(v.p>0)||!sm(v)||(r&&qe(v,r))||o.some(z=>qe(z[1],v))) continue; o.push([why,v]); } return o.slice(0,3); };
/* shake-pair: a half-turn plate turns a line of shaking by twice its angle from the slow line */
nl('31·phys2.half',{cite:'the shake-pair technique',mk:()=>({}),
  say:(p,x,nm)=>'light shaking along a line '+nm+' degrees from a half-turn plate’s slow line passes the plate and leaves at the same angle on the other side; give how many degrees the line has turned',
  f:x=>qpos(x)&&qlt(x,Q(46))?qm(Q(2),x):null,
  w:x=>W3_r31phys2(qm(Q(2),x),[['the line is taken to turn by its angle, not twice it',x],['the turn is taken from a right angle',qsub(Q(90),x)],['the angle is halved, as for a quarter-turn plate',qd(x,Q(2))]]),
  ln:(x,p,r)=>'α to −α: 2 × '+qs(x)+' = '+r});
/* split-prism: the sine of the critical slant is one over the bend number */
nl('31·phys2.crit',{cite:'the split-prism technique',mk:()=>({}),
  say:(p,x,nm)=>'light shaking along one line in a crystal meets a gap of air with bend number '+nm+'; give the sine of its critical slant, past which it is turned aside whole',
  f:x=>qlt(Q(1),x)&&qlt(x,Q(3))?qd(Q(1),x):null,
  w:x=>W3_r31phys2(qd(Q(1),x),[['the bend number itself is taken as the sine',x],['one is taken from the bend number',qsub(x,Q(1))],['the share left, 1 less one over n, is given',qsub(Q(1),qd(Q(1),x))]]),
  ln:(x,p,r)=>'sin θ = 1 ÷ '+qs(x)+' = '+r});
/* crossed-colour: the share passed, sin²2θ sin²(δ/2), at angles and delays that come out exact */
nl('31·phys2.cross',{cite:'the crossed-colour technique',mk:()=>Object.assign({},pick([{t:45,a:Q(1)},{t:15,a:Q(1,4)},{t:30,a:Q(3,4)}]),pick([{d:'a half turn',b:Q(1)},{d:'a quarter turn',b:Q(1,2)},{d:'a third of a turn',b:Q(3,4)}])),
  say:(p,x,nm)=>'a mineral grain whose slow line stands '+p.t+'° from the second of two crossed filters delays its slow line by '+p.d+'; '+nm+' units of one colour pass the first filter: give how many pass the second',
  f:(x,p)=>qpos(x)?qm(x,qm(p.a,p.b)):null,
  w:(x,p)=>W3_r31phys2(qm(x,qm(p.a,p.b)),[['the delay’s factor sin²(δ/2) is left out',qm(x,p.a)],['the angle’s factor sin²2θ is left out',qm(x,p.b)],['cos² is used for the angle’s factor',qm(x,qm(qsub(Q(1),p.a),p.b))],['cos² is used for the delay’s factor',qm(x,qm(p.a,qsub(Q(1),p.b)))]]),
  ln:(x,p,r)=>qs(x)+' × sin²'+(2*p.t)+'° × sin²(δ/2) = '+qs(x)+' × '+qs(p.a)+' × '+qs(p.b)+' = '+r});
/* stacked-plate: the thickest plate of k stages, each twice the one before */
nl('31·phys2.stack',{cite:'the stacked-plate technique',mk:()=>({d:pick([1,2,3,5])}),
  say:(p,x,nm)=>'a narrow colour filter stacks '+nm+' stages, each plate twice as thick as the one before, the thinnest '+p.d+' mm thick; give the thickest plate’s thickness in mm',
  f:(x,p)=>{ const k=wh(x); return k&&k>=2&&k<=7?Q(p.d*Math.pow(2,k-1)):null; },
  w:(x,p)=>{ const k=wh(x); return W3_r31phys2(Q(p.d*Math.pow(2,k-1)),[['the doubling is counted once too often',Q(p.d*Math.pow(2,k))],['the thicknesses are taken to grow by the thinnest each time',Q(p.d*k)],['the thicknesses of all the plates are added',Q(p.d*(Math.pow(2,k)-1))]]); },
  ln:(x,p,r)=>p.d+' × 2^('+qs(x)+' − 1) = '+r});
/* reflection-ratio: a bare surface met at 60°, n² = sin²θ (1 + tan²θ q), q the square of (1 − ρ) ÷ (1 + ρ) */
nl('31·phys2.ellip',{cite:'the reflection-ratio technique',mk:()=>({}),
  say:(p,x,nm)=>'light meets a bare polished surface at 60° from upright, where sin²θ = 3/4 and tan²θ = 3, and the reading gives ((1 − ρ) ÷ (1 + ρ))² = '+nm+'; give the square of the surface’s bend number',
  f:x=>qpos(x)&&qlt(x,Q(4))?qm(Q(3,4),qa(Q(1),qm(Q(3),x))):null,
  w:x=>W3_r31phys2(qm(Q(3,4),qa(Q(1),qm(Q(3),x))),[['the sin²θ in front is left off',qa(Q(1),qm(Q(3),x))],['the tan²θ is left off',qm(Q(3,4),qa(Q(1),x))],['the 1 inside the bracket is left out',qm(Q(9,4),x)]]),
  ln:(x,p,r)=>'n² = 3/4 × (1 + 3 × '+qs(x)+') = '+r});
/* four-reading: the share shaking one way, √(S₁² + S₂²) ÷ S₀ with S₃ = 0 */
nl('31·phys2.share',{cite:'the four-reading technique',mk:()=>pick([{a:3,b:4,c:5},{a:6,b:8,c:10},{a:5,b:12,c:13},{a:4,b:3,c:5},{a:8,b:6,c:10}]),
  say:(p,x,nm)=>'a beam’s four readings are S₀ = '+nm+', S₁ = '+p.a+', S₂ = '+p.b+' and S₃ = 0; give the share of it shaking one way',
  f:(x,p)=>qpos(x)&&!qlt(x,Q(p.c))?qd(Q(p.c),x):null,
  w:(x,p)=>W3_r31phys2(qd(Q(p.c),x),[['S₁ and S₂ are added, not squared',qd(Q(p.a+p.b),x)],['the squares are not rooted',qd(Q(p.a*p.a+p.b*p.b),qm(x,x))],['S₀ is taken in among the squares',qd(Q(p.c),qa(x,Q(p.c)))],['only S₁ is counted',qd(Q(p.a),x)]]),
  ln:(x,p,r)=>'p = √('+p.a+'² + '+p.b+'²) ÷ '+qs(x)+' = '+p.c+' ÷ '+qs(x)+' = '+r});
sd('31·phys2.counts','31·phys2','angles, stages, readings and bend numbers',()=>pick([pick([10,15,20,30,40,45]),pick([2,3,4,5,6]),pick([5,10,13,15,20,26]),pick([Q(3,2),Q(5,3),Q(5,4),Q(4,3),Q(2,3),Q(1,3)])]));
//@st
const EQ_r31phys2=(a,b)=>a.p*b.q===b.p*a.q;
const OK_r31phys2=v=>{ if(!v||!(v.p>0)||!(v.q>=1)) return false; let f=v.p/v.q; if(!isFinite(f)||f>99999) return false; while(f>=999.95) f/=1000; while(f<1) f*=1000; return Math.abs(f*10-Math.round(f*10))<1e-6; };
const V3_r31phys2=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!OK_r31phys2(v)||EQ_r31phys2(v,r)||o.some(z=>EQ_r31phys2(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
/* shake-pair: a plate's thickness to Γ, thickness times the difference of its bend numbers; the crystal rides as q.sub */
const M_r31phys2=[['calcite',Q(17,100),'1.66 and 1.49','0.17'],['quartz',Q(9,1000),'about 1.553 and 1.544','0.009']];
const W_r31phys2_g=(p,x)=>V3_r31phys2(qm(x,qm(p.k,Q(1000))),[[qm(x,p.k),'the micrometres are not turned into nanometres'],[qm(x,qm(p.k,Q(1000000))),'the thickness is read as millimetres'],[qm(x,qm(p.k,Q(500))),'the difference is halved, as if each line took half'],[qm(x,Q(1000)),'the difference of bend numbers is left out, so the thickness alone is turned into nanometres']]);
T('31·phys2.gamma','31·phys2','micrometres','nanometres','the shake-pair technique',
  (q,c)=>{ const m=q.sub?M_r31phys2.find(a=>a[0]===q.sub):pk(M_r31phys2.filter(a=>{ const r=qm(q.v,qm(a[1],Q(1000))); return nice(r)&&OK_r31phys2(r)&&qf(r)>=100&&qf(r)<=2000; })); if(!m) return null; const p={sub:m[0],k:m[1],n:m[2],kd:m[3],dealt:!q.sub}, r=qm(q.v,qm(m[1],Q(1000))); return nice(r)&&OK_r31phys2(r)&&W_r31phys2_g(p,q.v).length===3?p:null; },
  p=>(p.dealt?'the plate is of '+p.sub+'; ':'')+'that is the thickness of a plate cut with its axis across the beam, and its two bend numbers are '+p.n+', '+p.kd+' apart; Γ is the thickness times the difference: find Γ in nanometres',
  (p,x)=>qm(x,qm(p.k,Q(1000))),W_r31phys2_g);
/* crossed-colour: Γ of a grain to the k-th wavelength missing between crossed filters, Γ ÷ k */
const W_r31phys2_m=(p,x)=>V3_r31phys2(qd(x,Q(p.k)),[[qm(x,Q(p.k)),'Γ is multiplied by the count, not divided'],[qd(qm(x,Q(2)),Q(2*p.k+1)),'the brightest colour, where Γ holds a whole number and a half, is given'],[qd(x,Q(p.k+1)),'the count is started from 0, so one wavelength too many is fitted'],[qd(qm(x,Q(2)),Q(2*p.k-1)),'the brightest colour on the other side, where Γ holds a whole number less a half, is given'],[Q(550),'the green missing in the first order on the chart is given, whatever Γ is']]);
T('31·phys2.missing','31·phys2','nanometres','nanometres','the crossed-colour technique',
  q=>{ const k=pk([1,2,3,4].filter(k=>{ const r=qd(q.v,Q(k)); return nice(r)&&OK_r31phys2(r)&&qf(r)>=400&&qf(r)<=700&&W_r31phys2_m({k},q.v).length===3; })); return k?{k}:null; },
  p=>'that is Γ, the thickness times the difference of bend numbers, of a grain between crossed filters in white light; a colour is missing where Γ holds a whole number of its wavelengths: find the wavelength that fits Γ '+(p.k===1?'once':p.k+' times')+', in nanometres',
  (p,x)=>qd(x,Q(p.k)),W_r31phys2_m);
/* field-valve: a rod's length to the turn of the line of shaking, at a set number of degrees a centimetre in this field */
const W_r31phys2_r=(p,x)=>V3_r31phys2(qm(x,Q(p.k)),[[qm(x,Q(2*p.k)),'the turn coming back is counted too, though the light passes once'],[qd(x,Q(p.k)),'the length is divided by the turn a centimetre'],[qm(x,Q(p.k,2)),'the turn is halved, as if the field reached half the rod']]);
T('31·phys2.rod','31·phys2','centimetres','degrees of angle','the field-valve technique',
  q=>{ const k=pk([3,5,9,15].filter(k=>{ const r=qm(q.v,Q(k)); return nice(r)&&OK_r31phys2(r)&&qf(r)<=90&&W_r31phys2_r({k},q.v).length===3; })); return k?{k}:null; },
  p=>'that is the length of a glass rod in a strong magnet whose field runs along it, and in this field the rod turns the line of shaking by '+p.k+' degrees a centimetre, as β = VBL goes with the length: find the turn in degrees of angle for one pass',
  (p,x)=>qm(x,Q(p.k)),W_r31phys2_r);
//@src
S('31·phys2.s_plate','31·phys2','micrometres','a thin crystal plate',()=>{ const n=pk([2,3,4,5,50,60,80]), w=pk(WHO); return {v:Q(n),sub:n<10?'calcite':'quartz',story:w+' measures a thin '+(n<10?'calcite':'quartz')+' plate at '+AT()+': '+n+' micrometres thick.'}; });
S('31·phys2.s_rod','31·phys2','centimetres','a glass rod for a one-way valve',()=>{ const n=pk([2,3,5,6,9,10,15]), w=pk(WHO); return {v:Q(n),story:w+' cuts a glass rod for a laser’s one-way valve at '+AT()+': '+n+' centimetres long.'}; });
