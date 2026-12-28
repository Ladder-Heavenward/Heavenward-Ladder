/* 18·chem2 Which Form of a Metal Is Stable Here? (chemistry, rung 18). Techniques: stability-map, energy-ladder, cover-ratio,
   scale-growth, grown-coat, salt-patch, slanted-panel. Numbers only from the page: 0.059 V times hydrogen ions over electrons per unit
   of pH; copper's steps 0.15 V (+2 to +1) and 0.52 V (+1 to 0), one electron each, giving 0.34 V; cover ratios about 1.29, 0.81 and
   2.15, protecting from 1 to about 2; gains of 1, 2, 3, 4 mg/cm² after 1, 4, 9, 16 hours, twice the thickness in four times the time;
   a panel 0.10 by 0.15 m, both faces, losing 0.081 g, 2.7 g/m²; 3 mL on a patch of 1,250 mm², 0.5 mg/L for each μS/cm, a rise of 15
   giving 18 mg/m². Other pulls, pHs, ratios, panels and patches are cases.
   No link: the slanted-panel rule 5.10 − 5.24 log₁₀ x is exact only at the near end, and its reach is a comparison of two weighings
   with no fixed factor; the cover ratio from masses of a mole and densities does not come out exact, so ratios are given as cases. */
//@nl
const W3_r18chem2=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isInteger(v)&&v>0?Q(v):null):v; if(!q||!(q.p>0)||!(q.q>=1)||q.p>999||q.q>12||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
const ok_r18chem2=v=>v&&v.p>0&&v.q>=1&&v.p<=999&&v.q<=12?v:null;
const rt_r18chem2=v=>{ if(!v||!(v.p>0)) return null; const a=Math.round(Math.sqrt(v.p)), b=Math.round(Math.sqrt(v.q)); return a*a===v.p&&b*b===v.q?Q(a,b):null; };
/* stability-map: a half's line falls 59 m/n millivolts for each unit of pH, m hydrogen ions and n electrons */
nl('18·chem2.drop',{cite:'the stability-map technique',mk:()=>pick([{m:2,n:1},{m:1,n:2},{m:3,n:2},{m:4,n:2},{m:2,n:3},{m:1,n:3}]),
  say:(p,x,nm)=>'a half-change between two forms of a metal takes '+p.m+' hydrogen '+(p.m===1?'ion':'ions')+' and '+p.n+' '+(p.n===1?'electron':'electrons')+'; by the crowd law its pull moves 59 millivolts times hydrogen ions over electrons for each unit of pH: give how far its line falls, in millivolts, from pH 0 to pH '+nm,
  f:(x,p)=>{ const n=wh(x); return n&&n<=14?ok_r18chem2(Q(59*p.m*n,p.n)):null; },
  w:(x,p)=>{ const n=wh(x); return W3_r18chem2(Q(59*p.m*n,p.n),[['the hydrogen ions and electrons are left out, as for a flat line',59*n],['the ratio is turned over, electrons over hydrogen ions',Q(59*p.n*n,p.m)],['the electrons are not divided out',59*p.m*n],['the slope is used for one unit of pH only',Q(59*p.m,p.n)]]); },
  ln:(x,p,r)=>'59 × '+p.m+'/'+p.n+' × '+qs(x)+' = '+r});
/* scale-growth: under the square law the gain squared grows in a straight line with time, gain² = k t */
nl('18·chem2.gain',{cite:'the scale-growth technique',mk:()=>({k:pick([Q(1),Q(4),Q(9),Q(1,4),Q(1,9),Q(16)])}),
  say:(p,x,nm)=>'a coupon’s gain in mg/cm² follows the square law, its square equal to '+qs(p.k)+' times the hours; give the gain after '+nm+' hours, in mg/cm²',
  f:(x,p)=>qpos(x)?ok_r18chem2(rt_r18chem2(qm(p.k,x))):null,
  w:(x,p)=>{ const r=rt_r18chem2(qm(p.k,x)); return W3_r18chem2(r,[['the straight-line law is used, the gain itself going as the time',qm(p.k,x)],['the time is rooted but k is not',rt_r18chem2(x)?qm(p.k,rt_r18chem2(x)):null],['the gain is taken as half of k times the time',qd(qm(p.k,x),Q(2))],['the root of the time is taken, k left out',rt_r18chem2(x)],['the gain is squared, not rooted',qm(qm(p.k,x),qm(p.k,x))]]); },
  ln:(x,p,r)=>'√('+qs(p.k)+' × '+qs(x)+') = '+r});
/* grown-coat: milligrams lost on stripping a panel, both faces, to grams a square metre */
nl('18·chem2.coat',{cite:'the grown-coat technique',mk:()=>pick([{a:10,b:15},{a:10,b:10},{a:5,b:10},{a:10,b:20},{a:5,b:12}]),
  say:(p,x,nm)=>'a phosphated steel panel '+p.a+' cm by '+p.b+' cm, coated on both faces, loses '+nm+' milligrams when its coat is stripped; give the coat weight in grams a square metre',
  f:(x,p)=>qpos(x)?ok_r18chem2(qd(qm(x,Q(5)),Q(p.a*p.b))):null,
  w:(x,p)=>{ const r=qd(qm(x,Q(5)),Q(p.a*p.b)); return W3_r18chem2(r,[['one face only is counted',qm(r,Q(2))],['the milligrams are kept as grams',qm(r,Q(1000))],['the square centimetres are turned into square metres by a hundred',qm(r,Q(100))],['the area is counted four times, two faces each side',qd(r,Q(2))]]); },
  ln:(x,p,r)=>qs(x)+' mg ÷ (2 × '+p.a+' × '+p.b+' cm²) = '+r+' g/m²'});
/* salt-patch: a rise in conductivity in μS/cm to salt per square metre: 0.5 mg/L each, times the litres, over the area */
nl('18·chem2.salt',{cite:'the salt-patch technique',mk:()=>pick([{v:3,a:1250},{v:5,a:1250},{v:3,a:1000},{v:6,a:1250},{v:4,a:1250}]),
  say:(p,x,nm)=>'a rubber patch '+p.a.toLocaleString('en-US')+' mm² inside is washed with '+p.v+' mL of pure water, and the water’s conductivity rises by '+nm+' μS/cm, each μS/cm being 0.5 mg of sea salt a litre; give the salt on the steel in mg a square metre',
  f:(x,p)=>qpos(x)?ok_r18chem2(qm(x,Q(500*p.v,p.a))):null,
  w:(x,p)=>W3_r18chem2(qm(x,Q(500*p.v,p.a)),[['the salt a litre is given, and the volume and area left out',qd(x,Q(2))],['the reading is multiplied by the volume and not divided by the area',qm(x,Q(p.v,2))],['the 0.5 mg a litre is left out',qm(x,Q(1000*p.v,p.a))],['the area is taken in square centimetres, not square metres',qm(x,Q(5*p.v,p.a))]]),
  ln:(x,p,r)=>qs(x)+' × 0.5 × '+p.v+'/1000 ÷ '+p.a+'/1,000,000 = '+r});
sd('18·chem2.counts','18·chem2','pH values, hours, readings and losses',()=>pick([pick([2,3,4,6,7,9,10,12,13]),pick([1,4,9,16,25,36]),pick([5,10,15,20,25,30]),pick([30,60,81,90,120])]));
//@st
const OK_r18chem2=(v,u)=>{ if(!v||!(v.p>0)||!(v.q>=1)||!Number.isInteger(v.p)||!nice(v)) return false; const B={grams:[-6,3],metres:[-9,3],newtons:[-6,9],joules:[-9,9],litres:[-3,0],volts:[-9,9],amps:[-9,9],ohms:[-3,9],seconds:[-9,0],pascals:[-3,9],watts:[-3,9]};
  const w0=String(u||'').split(' ')[0], T=BigInt(10);
  for(const [w,e] of [['giga',9],['mega',6],['kilo',3],['milli',-3],['micro',-6],['nano',-9],['',0]]){ if(!w0.startsWith(w)) continue; const b=w0.slice(w.length); if(!B[b]) continue; const [lo,hi]=B[b];
    for(const E of [-9,-6,-3,0,3,6,9]){ if(E<lo||E>hi) continue; const k=e-E+1; let n=BigInt(v.p), d=BigInt(v.q); if(k>=0) n*=T**BigInt(k); else d*=T**BigInt(-k); if(n%d!==BigInt(0)) continue; const t=n/d; if(t>=BigInt(10)&&t<BigInt(10000)) return true; } return false; }
  return v.p/v.q<=99999; };
const qlt_r18chem2=(a,b)=>a.p*b.q<b.p*a.q;
const V_r18chem2=(r,u,c)=>{ const o=[]; for(const [v,why] of c){ if(!OK_r18chem2(v,u)||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
/* energy-ladder: the pull of the step below to the pull of both steps as one, the mean weighted by electrons */
T('18·chem2.mean','18·chem2','millivolts','millivolts','the energy-ladder technique',
  (q,c)=>{ const C=pk([[150,1,1],[150,1,1],[300,2,1],[200,1,2],[450,1,1],[100,2,1],[600,1,2]].filter(([e,a,b])=>OK_r18chem2(qd(qa(Q(a*e),qm(Q(b),q.v)),Q(a+b)),'millivolts')&&qf(q.v)<=2000)); return C?{e:C[0],a:C[1],b:C[2]}:null; },
  p=>'that is the pull of the lower step of a metal, from its charge +'+p.a+' down to the metal, taking '+p.a+' '+(p.a===1?'electron':'electrons')+'; the step above it, from +'+(p.a+p.b)+' to +'+p.a+', takes '+p.b+' '+(p.b===1?'electron':'electrons')+' at a pull of '+p.e+' millivolts, and energies add, pulls do not: find the pull of the two steps taken as one, in millivolts',
  (p,x)=>qd(qa(Q(p.b*p.e),qm(Q(p.a),x)),Q(p.a+p.b)),
  (p,x)=>V_r18chem2(qd(qa(Q(p.b*p.e),qm(Q(p.a),x)),Q(p.a+p.b)),'millivolts',[[qa(x,Q(p.e)),'the two pulls are added'],[qd(qa(x,Q(p.e)),Q(2)),'the plain mean is taken, not weighted by electrons'],[qd(qa(Q(p.a*p.e),qm(Q(p.b),x)),Q(p.a+p.b)),'the electrons are given to the wrong steps'],[x,'the lower step’s pull is kept for the whole']]),{par:1});
/* cover-ratio: the volume of metal used to the volume of oxide it makes, by the metal's cover ratio */
T('18·chem2.cover','18·chem2','millilitres','millilitres','the cover-ratio technique',
  q=>{ const r=pk([Q(13,10),Q(4,5),Q(2),Q(3,2),Q(6,5),Q(5,2),Q(9,10)].filter(r=>OK_r18chem2(qm(q.v,r),'millilitres')&&qf(q.v)<=500)); return r?{r}:null; },
  p=>'that is the volume of a metal that turns to oxide; the metal’s cover ratio, the volume of oxide made over the volume of metal it came from, is '+qs(p.r)+', '+(qlt_r18chem2(p.r,Q(1))?'too little to cover it':qlt_r18chem2(Q(2),p.r)?'enough to buckle and flake':'enough to cover it snugly')+': find the volume of oxide in millilitres',
  (p,x)=>qm(x,p.r),
  (p,x)=>V_r18chem2(qm(x,p.r),'millilitres',[[qd(x,p.r),'the ratio is used the wrong way up'],[x,'the oxide is taken to fill the same room as the metal'],[qm(x,qa(p.r,Q(-1))),'only the change in volume is given'],[qa(x,p.r),'the ratio is added, not multiplied']]));
/* scale-growth: hours for a coat to grow under the square law to hours for one r times as thick, r² as long */
T('18·chem2.grow','18·chem2','hours','hours','the scale-growth technique',
  q=>{ const r=pk([2,3,Q(3,2),Q(1,2)].map(r=>typeof r==='number'?Q(r):r).filter(r=>OK_r18chem2(qm(q.v,qm(r,r)),'hours')&&qf(q.v)<=2000)); return r?{r}:null; },
  p=>'that is the time a coat slowed by passage through it, growing by the square law, takes to reach some thickness: find the hours, from bare metal, to grow one '+(qe(p.r,Q(1,2))?'half as thick':qs(p.r)+' times as thick'),
  (p,x)=>qm(x,qm(p.r,p.r)),
  (p,x)=>V_r18chem2(qm(x,qm(p.r,p.r)),'hours',[[qm(x,p.r),'the straight-line law is used'],[qm(x,qm(p.r,qm(p.r,p.r))),'the thickness ratio is cubed'],[qd(x,qm(p.r,p.r)),'the square is divided, not multiplied'],[qm(x,qm(Q(2),p.r)),'the thickness ratio is doubled, not squared']]));
//@src
S('18·chem2.s_coupon','18·chem2','hours','a coupon in a furnace',()=>{ const n=pk([1,2,4,5,8,10,20]), w=pk(WHO); return {v:Q(n),story:w+' hangs an alloy coupon in a furnace at '+AT()+': its scale reaches the gain wanted after '+n+(n===1?' hour.':' hours.')}; });
S('18·chem2.s_step','18·chem2','millivolts','a step’s pull from a table',()=>{ const n=pk([150,340,520]), w=pk(WHO); return {v:Q(n),story:w+' reads the pull of one step of a metal from a table at '+AT()+': '+n+' millivolts.'}; });
S('18·chem2.s_metal','18·chem2','millilitres','metal turning to oxide',()=>{ const n=pk([10,20,30,40,50,100]), w=pk(WHO); return {v:Q(n),story:w+' works out the volume of metal turned to oxide on a heated part at '+AT()+': '+n+' millilitres.'}; });
