/* 32·phys5 How Do Two Beams Measure a Length or a Turn? (light and optics, rung 32). Techniques: flip, two-bounce, quarter-wave-stack,
   thickness-ripple, moving-mirror, pinhole, matched-path, shared-path. Numbers only from the page: bands λD/(2h) apart (633 nm, 1 m,
   h = 0.5 mm: 0.63 mm); layers λ/(4n) thick (n_H 2.3, n_L 1.45); each pair multiplies Y by (n_H/n_L)², the share sent back
   ((Y − 1)/(Y + 1))²; d = λ/(2Δθ) with X-rays of 0.154 nm; a record X long parts colours 1/X apart (4 cm: 0.25 a cm), the gain √M
   (14 400 colours: 120); slice 0.88 λ over n − √(n² − NA²), sideways 0.61 λ/NA; matching length λ²/Δλ (0.6² ÷ 0.2 = 1.8 μm); the time
   round a coil L n/c and the wobble one over twice it (1 km at c/1.47: 4.9 μs, about 100 kHz). Glass of 1.5 in the coil and the
   other heights, ratios, lamps and lenses are made-up cases; light's three hundred thousand kilometres a second is a textbook constant.
   No link: the two-bounce technique's lag comes from a formula the page only quotes, and its two bounces just add 45° and 45°. */
//@nl
const W3_r32phys5=(r,c)=>{ const o=[]; for(const [why,v] of c){ if(!v||!(v.p>0)||!(v.q>=1)||!sm(v)||(r&&qe(v,r))||o.some(z=>qe(z[1],v))) continue; o.push([why,v]); } return o.slice(0,3); };
/* thickness-ripple: X-rays of 0.154 nm whose ripples stand Δθ apart give a film d = λ/(2Δθ) thick; Δθ in thousandths of a radian */
nl('32·phys5.film',{cite:'the thickness-ripple technique',mk:()=>({}),
  say:(p,x,nm)=>'X-rays of 0.154 nm graze a thin film, and its thickness ripples stand '+nm+' thousandths of a radian apart; the bounces from the film’s top and base differ in path by about 2dθ: give the film’s thickness in nanometres',
  f:x=>qpos(x)&&qlt(x,Q(40))?qd(Q(77),x):null,
  w:x=>W3_r32phys5(qd(Q(77),x),[['the path gap is taken as dθ, not 2dθ',qd(Q(154),x)],['the 2 is counted twice',qd(Q(77,2),x)],['the spacing multiplies instead of divides',qm(Q(77,1000000),x)]]),
  ln:(x,p,r)=>'d = 0.154 nm ÷ (2 × '+qs(x)+' thousandths) = 77 ÷ '+qs(x)+' = '+r});
/* moving-mirror: a record running to a path gap X parts colours 1/X apart */
nl('32·phys5.part',{cite:'the moving-mirror technique',mk:()=>({}),
  say:(p,x,nm)=>'a moving-mirror record of the joined light runs to a path gap of '+nm+' cm; give, in waves per centimetre, how close two colours can be and still be parted',
  f:x=>qpos(x)&&qlt(x,Q(200))?qd(Q(1),x):null,
  w:x=>W3_r32phys5(qd(Q(1),x),[['the record’s length itself is given',x],['the mirror’s move, half the gap, is used',qd(Q(2),x)],['twice the gap is used',qd(Q(1),qm(Q(2),x))]]),
  ln:(x,p,r)=>'1 ÷ '+qs(x)+' = '+r});
/* moving-mirror: hearing M colours for the whole time gains √M where the detector's own noise rules */
nl('32·phys5.gain',{cite:'the moving-mirror technique',mk:()=>({}),
  say:(p,x,nm)=>'a moving-mirror instrument hears '+nm+' colours for the whole time, where its noise is the detector’s own; give how many times its signal over noise beats a slit instrument reading one colour at a time',
  f:x=>{ const n=wh(x); if(!n||n<4||n>99999) return null; const r=Math.round(Math.sqrt(n)); return r*r===n?Q(r):null; },
  w:x=>{ const r=Math.round(Math.sqrt(x.p)); return W3_r32phys5(Q(r),[['the gain is taken as the count itself',x],['the count is halved',Q(x.p,2)],['the gain is lost, as for noise that is the light’s own count',Q(1)],['the root is doubled',Q(2*r)]]); },
  ln:(x,p,r)=>'√'+qs(x)+' = '+r});
/* quarter-wave-stack: a stack looking like Y sends back ((Y − 1)/(Y + 1))² */
nl('32·phys5.kept',{cite:'the quarter-wave-stack technique',mk:()=>({}),
  say:(p,x,nm)=>'a stack of quarter-wave layers looks, straight on, like a plain block of bend number '+nm+'; give the share of the light it sends back, ((Y − 1) ÷ (Y + 1))²',
  f:x=>qlt(Q(1),x)&&qlt(x,Q(100))?(r=>qm(r,r))(qd(qsub(x,Q(1)),qa(x,Q(1)))):null,
  w:x=>{ const r=qd(qsub(x,Q(1)),qa(x,Q(1))); return W3_r32phys5(qm(r,r),[['the ratio is not squared',r],['the share let through is given',qsub(Q(1),qm(r,r))],['1 is taken off only above',(z=>qm(z,z))(qd(qsub(x,Q(1)),x))]]); },
  ln:(x,p,r)=>'(('+qs(x)+' − 1) ÷ ('+qs(x)+' + 1))² = '+r});
/* quarter-wave-stack: each pair of layers multiplies the number a stack looks like by (n_H/n_L)² */
nl('32·phys5.pair',{cite:'the quarter-wave-stack technique',mk:()=>({r:pick([2,3])}),
  say:(p,x,nm)=>'a stack of quarter-wave layers looks like a bend number of '+nm+'; one more pair, a low layer then a high one with bend numbers in the ratio '+p.r+' to 1, goes on top: give the number the stack looks like now',
  f:(x,p)=>qpos(x)&&qlt(x,Q(100))?qm(x,Q(p.r*p.r)):null,
  w:(x,p)=>W3_r32phys5(qm(x,Q(p.r*p.r)),[['the ratio is not squared',qm(x,Q(p.r))],['the ratio squared is added',qa(x,Q(p.r*p.r))],['the ratio squared divides',qd(x,Q(p.r*p.r))]]),
  ln:(x,p,r)=>qs(x)+' × '+p.r+'² = '+r});
sd('32·phys5.counts','32·phys5','gaps, counts and bend numbers',()=>pick([pick([1,2,4,5,7,11]),pick([16,25,36,100,400,900,14400]),pick([2,3,5,Q(3,2),Q(5,3)])]));
//@st
const F_r32phys5=a=>a.p/a.q, sub_r32phys5=(a,b)=>qa(a,qn(b)), EQ_r32phys5=(a,b)=>a.p*b.q===b.p*a.q;
/* the walk writes an amount from rung 8 up as 1.0 to 999.9 with a front part (kilo, milli ...) where the unit takes one; other units must stay nice */
const OK_r32phys5=(v,u)=>{ if(!v||!(v.p>0)||!(v.q>=1)||!Number.isInteger(v.p)||!isFinite(v.p/v.q)) return false; const B={metres:[-9,3],seconds:[-9,0],hertz:[0,9],grams:[-6,3]}, m=/^([a-z-]+)/.exec(String(u)), T=BigInt(10);
  if(m) for(const [w,e] of [['giga',9],['mega',6],['kilo',3],['milli',-3],['micro',-6],['nano',-9],['',0]]){ if(!m[1].startsWith(w)) continue; const b=m[1].slice(w.length); if(!B[b]) continue; const [lo,hi]=B[b];
    for(const E of [-9,-6,-3,0,3,6,9]){ if(E<lo||E>hi) continue; const k=e-E+1; let n=BigInt(v.p), d=BigInt(v.q); if(k>=0) n*=T**BigInt(k); else d*=T**BigInt(-k); if(n%d!==BigInt(0)) continue; const t=n/d; if(t>=BigInt(10)&&t<BigInt(10000)) return true; } return false; }
  return v.q<=12&&v.p<=60000; };
const V3_r32phys5=(r,u,c)=>{ const o=[]; for(const [v,why] of c){ if(!v||!OK_r32phys5(v,u)||EQ_r32phys5(v,r)||o.some(z=>EQ_r32phys5(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
/* a station whose cases are listed by C(q); a case is kept only when the answer and three distinct slips can be written */
/* use: T(id, step, in, out, cite, ...ST_r32phys5(out, cases, say, f, slips, two)); two = 1 keeps the station from being walked back */
const ST_r32phys5=(ou,C,say,f,w,two)=>{ const chk=q=>{ if(!q||!q.v||!(q.v.p>0)) return null; const P=C(q).filter(p=>{ const r=f(p,q.v); return OK_r32phys5(r,ou)&&V3_r32phys5(r,ou,w(p,q.v)).length===3; }); return P.length?pk(P):null; };
  return [two?((q,c)=>chk(q)):(q=>chk(q)),say,f,(p,x)=>V3_r32phys5(f(p,x),ou,w(p,x))]; };
const DEC_r32phys5=v=>{ for(let k=0;k<=5;k++){ const m=Math.pow(10,k); if((v.p*m)%v.q===0) return (v.p/v.q).toFixed(k); } return qs(v); };
/* flip: a screen's distance to the spacing of the bands from a slit and its image in black glass, λD/(2h) */
T('32·phys5.flip','32·phys5','metres','millimetres','the flip technique',...ST_r32phys5('millimetres',
  q=>{ if(F_r32phys5(q.v)>20) return []; const o=[]; for(const l of [633,532,500,600]) for(const [h,s] of [[Q(1,2),'0.5'],[Q(1,4),'0.25'],[Q(1),'1'],[Q(2),'2']]) o.push({l,s,k:qd(Q(l,2000),h)}); return o; },
  p=>'that is how far a screen stands from a narrow slit lit by a laser of '+p.l+' nm, with black glass laid almost edge on '+p.s+' mm below the slit; the slit and its image in the glass make bands λD/(2h) apart: find the spacing in millimetres',
  (p,x)=>qm(x,p.k),
  (p,x)=>[[qm(x,qm(p.k,Q(2))),'the slit’s height is taken as the gap between slit and image'],[qd(qm(x,p.k),Q(2)),'the gap is doubled twice'],[qm(x,qm(p.k,Q(1000))),'the metres are not matched to the millimetres']]));
/* quarter-wave-stack: a design wavelength to the thickness of one layer, λ/(4n) */
T('32·phys5.layer','32·phys5','nanometres','nanometres','the quarter-wave-stack technique',...ST_r32phys5('nanometres',
  q=>[['2.3',Q(23,10)],['1.45',Q(29,20)],['1.5',Q(3,2)],['2',Q(2)],['2.5',Q(5,2)],['1.38',Q(69,50)]].map(([s,n])=>({s,n})),
  p=>'that is the design wavelength of a mirror made of clear layers, and one layer has bend number '+p.s+' and is a quarter of a wave thick inside itself: find its thickness in nanometres',
  (p,x)=>qd(x,qm(Q(4),p.n)),
  (p,x)=>[[qd(x,Q(4)),'the bend number is left out'],[qd(x,qm(Q(2),p.n)),'a half wave is used'],[qd(qm(x,p.n),Q(4)),'the bend number multiplies']]));
/* matched-path: a lamp's spread of colour to its matching length, λ²/Δλ */
T('32·phys5.match','32·phys5','nanometres','micrometres','the matched-path technique',...ST_r32phys5('micrometres',
  q=>F_r32phys5(q.v)>300?[]:[400,500,600,800,1000].map(l=>({l})),
  p=>'that is the spread of colour of a lamp centred on '+p.l+' nm; its bands last only while the two paths match to within about λ²/Δλ: find that matching length in micrometres',
  (p,x)=>qd(Q(p.l*p.l,1000),x),
  (p,x)=>[[qd(Q(p.l*p.l,2000),x),'the length is halved'],[qd(Q(p.l,1000),x),'the wavelength is not squared'],[qd(Q(p.l*p.l),x),'the nanometres are not turned into micrometres'],[qd(qm(x,x),Q(p.l*1000)),'the spread and the wavelength are swapped']],1));
/* pinhole: a wavelength to the thickness of the slice a pinhole microscope sees, 0.88 λ over n − √(n² − NA²) */
T('32·phys5.slice','32·phys5','nanometres','nanometres','the pinhole technique',...ST_r32phys5('nanometres',
  q=>[['1','0.6','0.2',Q(1,5),Q(3,5)],['1','0.8','0.4',Q(2,5),Q(4,5)],['1.5','1.2','0.6',Q(3,5),Q(6,5)],['1.5','0.9','0.3',Q(3,10),Q(9,10)],['1.25','0.75','0.25',Q(1,4),Q(3,4)]].map(([n,a,g,d,A])=>({n,a,g,d,A})),
  p=>'that is the wavelength of the light in a pinhole microscope whose lens has light-gathering number '+p.a+' in stuff of bend number '+p.n+', so n − √(n² − NA²) = '+p.g+'; the slice it sees is about 0.88 λ over that: find the slice’s thickness in nanometres',
  (p,x)=>qd(qm(x,Q(22,25)),p.d),
  (p,x)=>[[qd(x,p.d),'the 0.88 of the full blur is left out'],[qd(qm(x,Q(61,100)),p.A),'the sideways width, 0.61 λ/NA, is given'],[qm(qm(x,Q(22,25)),p.d),'the path difference multiplies instead of divides']]));
/* shared-path: a coil's length of fibre to the time light takes through it, L n / c, glass of 1.5 */
T('32·phys5.loop','32·phys5','metres','microseconds','the shared-path technique',...ST_r32phys5('microseconds',
  q=>F_r32phys5(q.v)<10||F_r32phys5(q.v)>20000?[]:[{}],
  ()=>'that is the length of fibre wound on a gyro’s coil; the glass has bend number 1.5, so light runs through it at two thirds of three hundred thousand kilometres a second: find the time through the coil, in microseconds',
  (p,x)=>qd(x,Q(200)),
  (p,x)=>[[qd(x,Q(300)),'light’s speed outside the glass is used'],[qd(x,Q(100)),'the light is taken round the coil twice'],[qd(x,Q(450)),'the bend number multiplies the speed']]));
/* shared-path: the time through the coil to the wobble's pace, one over twice the time */
T('32·phys5.wobble','32·phys5','microseconds','kilohertz','the shared-path technique',...ST_r32phys5('kilohertz',
  q=>F_r32phys5(q.v)>=1/10&&F_r32phys5(q.v)<=5000?[{}]:[],
  ()=>'that is the time light takes through a fibre gyro’s coil; a phase shifter near one end wobbles the light at the pace at which the two beams meet it half a wobble apart, one over twice the time through the coil: find that pace in kilohertz',
  (p,x)=>qd(Q(500),x),
  (p,x)=>[[qd(Q(1000),x),'one over the time itself is taken'],[qd(Q(250),x),'one over four times the time is taken'],[qd(Q(1,2),x),'the microseconds are not turned into seconds']],1));
//@src
S('32·phys5.s_laser','32·phys5','nanometres','a laser for a two-beam test',()=>{ const n=pk([633,532,500,600,800]), w=pk(WHO); return {v:Q(n),story:w+' sets a laser in front of a two-beam instrument at '+AT()+': '+n+' nm.'}; });
S('32·phys5.s_lamp','32·phys5','nanometres','a lamp’s spread of colour',()=>{ const n=pk([10,20,50,100,200]), w=pk(WHO); return {v:Q(n),story:w+' tries a filtered lamp for measuring steps at '+AT()+': its colour spreads over '+n+' nm.'}; });
S('32·phys5.s_fibre','32·phys5','metres','fibre on a gyro’s coil',()=>{ const n=pk([200,500,1000,1500,2000]), w=pk(WHO); return {v:Q(n),story:w+' winds fibre on a gyro’s coil at '+AT()+': '+n.toLocaleString('en-US')+' m of it.'}; });
