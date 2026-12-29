/* 21·chem8 How Big Is a Molecule You Cannot Weigh Directly? (chemistry, rung 21). Techniques: thickening, swelling, glow-slope,
   zero-angle, wander, settling, peak-width, blend. Numbers only from the page: [η] = K M^a, a about 0.5 with no swelling and 0.8 when
   swollen; size as N^(3/5) swollen, N^(1/2) neither, N^(1/3) collapsed; ln I falls with q² at slope −S²/3 (1.33 gives S = 2 nm); the
   height at zero angle and zero concentration is 1/M (2.00 × 10⁻⁶ mol/g gives 500 kg/mol); mean squared step 4Dt on a flat picture,
   30 frames a second; M = sRT/(D(1 − v̄ρ)); a peak twice as broad means a crystal half the size; 1/T = w₁/T₁ + w₂/T₂ in kelvin.
   Ratios of mass and length chosen so the powers come out whole, volumes per gram of 3/4, 7/10 and 4/5 mL/g in water, and softening
   points of 300 to 720 K are made-up cases.
   No link: the peak width’s own formula needs a degree width turned to radians (π) and λ = 0.154 nm, and the wander diameter kT/(3πηD)
   carries π, so both are linked only through their proportions. */
//@nl
const W_r21chem8=(r,c)=>{ const o=[]; for(const [why,v] of c){ if(!v||!(v.p>0)||v.p>999||v.q>12||(r&&qe(v,r))||o.some(z=>qe(z[1],v))) continue; o.push([why,v]); } return o.slice(0,3); };
/* exact whole roots: n^(a/b) when it is a whole number, else null */
const RT_r21chem8=(n,a,b)=>{ const r=Math.round(Math.pow(n,1/b)); if(Math.pow(r,b)!==n) return null; const v=Math.pow(r,a); return v<=99999?v:null; };
/* thickening: a chain k times as heavy thickens k^a times as much per gram */
nl('21·chem8.thick',{cite:'the thickening technique',mk:()=>pick([{a:1,b:2,d:'a solvent that neither swells nor shrinks the chain, power 1/2'},{a:4,b:5,d:'a solvent that swells the chain, power 4/5'}]),
  say:(p,x,nm)=>'in '+p.d+', the thickening per gram goes as the molar mass to that power; give how many times as much a sample '+nm+' times as heavy thickens per gram',
  f:(x,p)=>{ const n=wh(x); if(!n||n<2) return null; const v=RT_r21chem8(n,p.a,p.b); return v===null?null:Q(v); },
  w:(x,p)=>{ const n=wh(x), v=RT_r21chem8(n,p.a,p.b); return W_r21chem8(Q(v),[['the power is taken as 1, so one sample would be enough',x],['the mass ratio is multiplied by the power, not raised to it',qm(x,Q(p.a,p.b))],['the other solvent’s power is used',p.b===2?(RT_r21chem8(n,4,5)!==null?Q(RT_r21chem8(n,4,5)):null):(RT_r21chem8(n,1,2)!==null?Q(RT_r21chem8(n,1,2)):null)],['the power is turned over',RT_r21chem8(n,p.b,p.a)!==null?Q(RT_r21chem8(n,p.b,p.a)):null]]); },
  ln:(x,p,r)=>qs(x)+'^('+p.a+'/'+p.b+') = '+r});
/* thickening, run backwards: a sample that thickens k times as much is k^(1/a) times as heavy */
nl('21·chem8.mass',{cite:'the thickening technique',mk:()=>pick([{a:1,b:2,d:'a solvent that neither swells nor shrinks the chain, power 1/2'},{a:4,b:5,d:'a solvent that swells the chain, power 4/5'}]),
  say:(p,x,nm)=>'in '+p.d+', the thickening per gram goes as the molar mass to that power; an unknown sample thickens '+nm+' times as much per gram as a known one: give how many times as heavy it is',
  f:(x,p)=>{ const n=wh(x); if(!n||n<2) return null; const v=RT_r21chem8(n,p.b,p.a); return v===null?null:Q(v); },
  w:(x,p)=>{ const n=wh(x), v=RT_r21chem8(n,p.b,p.a); return W_r21chem8(Q(v),[['the power is used forwards, not run backwards',RT_r21chem8(n,p.a,p.b)!==null?Q(RT_r21chem8(n,p.a,p.b)):null],['the power is taken as 1',x],['the ratio is divided by the power, not raised to its reciprocal',qm(x,Q(p.b,p.a))]]); },
  ln:(x,p,r)=>qs(x)+'^('+p.b+'/'+p.a+') = '+r});
/* swelling: a chain k times as long is k^(3/5), k^(1/2) or k^(1/3) times as big */
nl('21·chem8.swell',{cite:'the swelling technique',mk:()=>pick([{a:3,b:5,d:'a solvent that swells it, its beads kept apart'},{a:1,b:2,d:'a solvent that exactly cancels the beads’ dislike of each other'},{a:1,b:3,d:'a solvent in which the beads prefer each other, so it collapses to a ball'}]),
  say:(p,x,nm)=>'a polymer chain sits in '+p.d+'; give how many times as big a chain '+nm+' times as long is',
  f:(x,p)=>{ const n=wh(x); if(!n||n<2) return null; const v=RT_r21chem8(n,p.a,p.b); return v===null?null:Q(v); },
  w:(x,p)=>{ const n=wh(x); const o=[['the size is taken to grow as the length',x]]; [[3,5,'the swollen chain’s three fifths power is used'],[1,2,'the square root of a chain with no swelling is used'],[1,3,'the collapsed ball’s cube root is used']].forEach(([a,b,why])=>{ if(a===p.a&&b===p.b) return; const v=RT_r21chem8(n,a,b); if(v!==null) o.push([why,Q(v)]); }); return W_r21chem8(Q(RT_r21chem8(n,p.a,p.b)),o); },
  ln:(x,p,r)=>qs(x)+'^('+p.a+'/'+p.b+') = '+r});
/* glow-slope: minus the slope of ln I against q² is S²/3, so S = √(3 × slope) */
nl('21·chem8.glow',{cite:'the glow-slope technique',mk:()=>({}),
  say:(p,x,nm)=>'at small angles the log of the scattered intensity from a protein falls by '+nm+' for each nm⁻² of q²; give the protein’s spread, in nm',
  f:x=>{ if(!(x.p>0)) return null; const t=qm(x,Q(3)), a=Math.round(Math.sqrt(t.p)), b=Math.round(Math.sqrt(t.q)); return a*a===t.p&&b*b===t.q?Q(a,b):null; },
  w:x=>{ const t=qm(x,Q(3)), a=Math.round(Math.sqrt(t.p)), b=Math.round(Math.sqrt(t.q)), rt=v=>{ const c=Math.round(Math.sqrt(v.p)), d=Math.round(Math.sqrt(v.q)); return c*c===v.p&&d*d===v.q?Q(c,d):null; };
    return W_r21chem8(Q(a,b),[['the spread squared is given, the root not taken',t],['the 3 is left out',rt(x)],['the slope is divided by 3, not multiplied',rt(qd(x,Q(3)))],['the slope is taken as the spread itself',x]]); },
  ln:(x,p,r)=>'S² = 3 × '+qs(x)+' = '+qs(qm(x,Q(3)))+'; S = '+r});
/* zero-angle: the height left at zero angle and zero concentration, in 10⁻⁶ mol/g, is 1/M, so M = 1000/height kg/mol */
nl('21·chem8.zero',{cite:'the zero-angle technique',mk:()=>({}),
  say:(p,x,nm)=>'scattered light from a polymer, run to zero angle and then to zero concentration, leaves a height of '+nm+' × 10⁻⁶ mol/g; give the molar mass in kg/mol',
  f:x=>x.p>0?qd(Q(1000),x):null,
  w:x=>W_r21chem8(qd(Q(1000),x),[['the height is taken as the mass',x],['a power of ten is lost: the millionth is taken as a hundred-thousandth',qd(Q(100),x)],['the mass is given in g/mol over a hundred',qd(Q(10000),x)]]),
  ln:(x,p,r)=>'M = 1 ÷ ('+qs(x)+' × 10⁻⁶) g/mol = '+r+' kg/mol'});
/* wander: the mean squared step on a flat picture is 4 D t, t = 1/30 s */
nl('21·chem8.wander',{cite:'the wander technique',mk:()=>({}),
  say:(p,x,nm)=>'a bead filmed at 30 frames a second has a mean squared step from frame to frame of '+nm+' µm²; give its wander constant, in µm² a second',
  f:x=>x.p>0?qm(x,Q(15,2)):null,
  w:x=>W_r21chem8(qm(x,Q(15,2)),[['the 4 of a flat picture is left out',qm(x,Q(30))],['2 is used, as for steps along a line',qm(x,Q(15))],['the time is put on top',qm(x,Q(2,15))]]),
  ln:(x,p,r)=>'D = '+qs(x)+' ÷ (4 × 1/30) = '+r});
/* settling: the lift of the liquid, 1 − v̄ρ, divides the mass worked out without it */
nl('21·chem8.lift',{cite:'the settling technique',mk:()=>pick([{v:'3/4',f:Q(1,4)},{v:'7/10',f:Q(3,10)},{v:'4/5',f:Q(1,5)}]),
  say:(p,x,nm)=>'a protein’s settling number and wander constant give s R T/D = '+nm+' kg/mol; the protein takes '+p.v+' mL a gram and the water 1 g a mL; give its molar mass, in kg/mol',
  f:(x,p)=>x.p>0?qd(x,p.f):null,
  w:(x,p)=>W_r21chem8(qd(x,p.f),[['the lift is left out',x],['the mass is multiplied by 1 − v̄ρ, not divided',qm(x,p.f)],['v̄ρ is used, not one less it',qd(x,qa(Q(1),qn(p.f)))]]),
  ln:(x,p,r)=>qs(x)+' ÷ (1 − '+p.v+' × 1) = '+qs(x)+' ÷ '+qs(p.f)+' = '+r});
sd('21·chem8.counts','21·chem8','ratios, slopes, heights and steps',()=>pick([pick([4,9,16,25,32,64,100,243]),pick([8,27,32,64,243]),pick([3,12,27,Q(4,3),Q(1,3),300]),pick([2,4,5,8,10]),pick([Q(1,2),1,2,4]),pick([10,17,20,40])]));
//@st
const F_r21chem8=a=>a.p/a.q;
const V_r21chem8=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!v||!(v.p>0)||!nice(v)||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
/* wander: nanometres of diameter to the diameter of a bead that wanders k times as fast, d ∝ 1/D */
T('21·chem8.bead','21·chem8','nanometres','nanometres','the wander technique',
  q=>{ const v=F_r21chem8(q.v); if(v<5||v>5000) return null; const k=pk([2,4,5,10].filter(k=>nice(qd(q.v,Q(k))))); return k?{k}:null; },
  p=>'that is the diameter of a bead found from how fast it wanders; another bead in the same liquid at the same temperature has a wander constant '+p.k+' times as big, and the diameter is kT over 3π times the liquid’s thickness times that constant: find its diameter in nanometres',
  (p,x)=>qd(x,Q(p.k)),
  (p,x)=>V_r21chem8(qd(x,Q(p.k)),[[qm(x,Q(p.k)),'a faster bead is taken to be bigger'],[qd(x,Q(p.k*p.k)),'the diameter is taken to fall as the square'],[x,'the wander constant is taken not to depend on size']]));
/* peak-width: nanometres of crystal to the size of one whose peak is k times as broad at the same angle, τ ∝ 1/β */
T('21·chem8.peak','21·chem8','nanometres','nanometres','the peak-width technique',
  q=>{ const v=F_r21chem8(q.v); if(v<2||v>100) return null; const k=pk([Q(2),Q(3),Q(4),Q(1,2)].filter(k=>nice(qd(q.v,k)))); return k?{k}:null; },
  p=>'that is the size of tiny crystals read from the width of an X-ray peak; another powder gives the same peak '+(qe(p.k,Q(1,2))?'half as broad':qs(p.k)+' times as broad')+', its instrument width already taken away, and the size is Kλ over the width in radians times cos θ: find the other crystals’ size in nanometres',
  (p,x)=>qd(x,p.k),
  (p,x)=>V_r21chem8(qd(x,p.k),[[qm(x,p.k),'a broader peak is taken to mean bigger crystals'],[qd(x,qm(p.k,p.k)),'the size is taken to fall as the square of the width'],[x,'the width is taken not to matter, only the angle']]));
/* blend: kelvin of the softer part to the blend's softening point, 1/T = w/T₁ + (1 − w)/T₂ */
T('21·chem8.blend','21·chem8','kelvin','kelvin','the blend technique',
  (q,c)=>{ const v=F_r21chem8(q.v); if(v<200||v>700) return null; const ch=[]; [450,480,600,720].forEach(T2=>{ if(T2<=v) return; [Q(1,2),Q(1,3),Q(2,3),Q(1,4),Q(3,4)].forEach(w=>{ const r=qi(qa(qd(w,q.v),qd(qa(Q(1),qn(w)),Q(T2)))); if(r&&nice(r)&&r.q===1) ch.push({T2,w}); }); }); return ch.length?pk(ch):null; },
  p=>'that is the softening point of a plastic; it is fully mixed with a second plastic that softens at '+p.T2+' K, '+qs(p.w)+' of the blend by weight being the first, and one over the blend’s softening point is the sum of each share over its own: find the blend’s softening point in kelvin',
  (p,x)=>qi(qa(qd(p.w,x),qd(qa(Q(1),qn(p.w)),Q(p.T2)))),
  (p,x)=>V_r21chem8(qi(qa(qd(p.w,x),qd(qa(Q(1),qn(p.w)),Q(p.T2)))),[[qa(qm(p.w,x),qm(qa(Q(1),qn(p.w)),Q(p.T2))),'the plain average by weight is taken'],[qi(qa(qd(qa(Q(1),qn(p.w)),x),qd(p.w,Q(p.T2)))),'the shares are swapped'],[qi(qa(qi(x),qi(Q(p.T2)))),'the reciprocals are added without their shares']]),{par:1});
//@src
S('21·chem8.s_bead','21·chem8','nanometres','a speck filmed in water',()=>{ const n=pk([50,80,100,100,200,400]), w=pk(WHO); return {v:Q(n),story:w+' films specks jittering in a drop of water at '+AT()+' and works out that one bead is '+n+' nanometres across.'}; });
S('21·chem8.s_gold','21·chem8','nanometres','a powder of tiny crystals',()=>{ const n=pk([8,12,16,17,20,40]), w=pk(WHO); return {v:Q(n),story:w+' reads the width of an X-ray peak from a gold powder at '+AT()+': its crystals are about '+n+' nanometres thick.'}; });
S('21·chem8.s_plastic','21·chem8','kelvin','a plastic’s softening point',()=>{ const n=pk([300,360,373,400]), w=pk(WHO); return {v:Q(n),story:w+' warms a strip of plastic at '+AT()+' and finds it turns from glassy to rubbery at '+n+' kelvin.'}; });
