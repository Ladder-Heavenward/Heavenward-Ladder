/* 17·aero5 When Does an Aircraft Wear Out? (aircraft, rung 17). Techniques: pressure-swing, crack-tolerance, alloy-choice,
   laid-carbon, runaway-twist, flutter. Numbers only from the page: a cabin gap of about 0.55 bar, σ = pR/t (55,000 × 2.0 ÷ 0.0016,
   about 69 MPa), about three times that at the edge of a round hole; life counted in flights, some tens of thousands; weight of a
   squeezed skin as ρ over the cube root of E; a carbon skin about 0.6 of the aluminium's weight; runaway speed as the square root of
   the twisting stiffness; the dying log carried forward to zero (350 + 50 × 0.18/0.16 ≈ 406 kt); free of flutter up to 1.15 times
   the design diving speed. Other radii, thicknesses, stiffnesses, densities, logs and flights a day are cases.
   No link: the crack-tolerance count, a_d^−½ − a_c^−½, gives a root of a crack length in metres that is not exact for the page's
   cracks (25 mm, 2 mm, 100 mm). */
//@nl
const W3_r17aero5=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isInteger(v)&&v>0?Q(v):null):v; if(!q||!(q.p>0)||q.p>999||q.q>12||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
const RT_r17aero5=n=>{ if(!(n>0)) return null; const r=Math.round(Math.sqrt(n)); return r*r===n?r:null; };
const CB_r17aero5=n=>{ if(!(n>0)) return null; const r=Math.round(Math.cbrt(n)); return r*r*r===n?r:null; };
const QR_r17aero5=x=>{ if(!x||!(x.p>0)) return null; const a=RT_r17aero5(x.p), b=RT_r17aero5(x.q); return a&&b?Q(a,b):null; };
/* runaway-twist: the speed pressure that runs away is K/(eSa), so the runaway speed goes as the square root of the stiffness */
nl('17·aero5.stiff',{cite:'the runaway-twist technique',mk:()=>({}),
  say:(p,x,nm)=>'a straight wing is made '+nm+' times as stiff in twist; the speed pressure at which its twist runs away is the stiffness over e times S times a, and the speed pressure goes as the speed squared: give how many times as fast the runaway speed is',
  f:x=>{ if(!qpos(x)||qe(x,Q(1))) return null; return QR_r17aero5(x); },
  w:x=>{ const r=QR_r17aero5(x); return W3_r17aero5(r,[['the speed is taken to grow in step with the stiffness',x],['the speed is taken to grow as the stiffness squared',qm(x,x)],['the stiffness is halved, not rooted',qm(x,Q(1,2))],['the root is turned over',r?qd(Q(1),r):null]]); },
  ln:(x,p,r)=>(x.q===1?'√'+qs(x):'√('+qs(x)+')')+' = '+r});
/* alloy-choice: a thin squeezed skin's weight goes as its density over the cube root of its stiffness */
nl('17·aero5.bow',{cite:'the alloy-choice technique',mk:()=>({E:pick([27,64,125,216,343])}),
  say:(p,x,nm)=>'a skin material, taken as a case, has a density of '+nm+' tonnes a cubic metre and a stiffness of '+p.E+' GPa; a thin squeezed skin is sized by bowing, so its weight goes as the density over the cube root of the stiffness: give that weight figure',
  f:(x,p)=>qpos(x)&&x.q<=4&&qlt(x,Q(20))?qd(x,Q(CB_r17aero5(p.E))):null,
  w:(x,p)=>{ const c=CB_r17aero5(p.E); return W3_r17aero5(qd(x,Q(c)),[['the stiffness is not cube-rooted',qd(x,Q(p.E))],['the density is multiplied by the root',qm(x,Q(c))],['the stiffness is square-rooted, as for a column',RT_r17aero5(p.E)?qd(x,Q(RT_r17aero5(p.E))):null],['the stiffness is left out, as if strength sized the skin',x],['the cube root is taken of the density as well',CB_r17aero5(wh(x))?qd(Q(CB_r17aero5(wh(x))),Q(c)):null]]); },
  ln:(x,p,r)=>qs(x)+' ÷ ∛'+p.E+' = '+qs(x)+' ÷ '+CB_r17aero5(p.E)+' = '+r});
sd('17·aero5.figs','17·aero5','densities and stiffness factors',()=>pick([2,3,4,6,8,Q(8,5),Q(14,5),4,9,16,25,Q(9,4)]));
//@st
const OK_r17aero5=(v,u)=>{ if(!v||!(v.p>0)||!(v.q>=1)||!Number.isInteger(v.p)||!nice(v)) return false; const B={grams:[-6,3],metres:[-9,3],newtons:[-6,9],joules:[-9,9],litres:[-3,0],volts:[-9,9],amps:[-9,9],ohms:[-3,9],seconds:[-9,0],pascals:[-3,9],watts:[-3,9]};
  const w0=String(u||'').split(' ')[0], T=BigInt(10);
  for(const [w,e] of [['giga',9],['mega',6],['kilo',3],['milli',-3],['micro',-6],['nano',-9],['',0]]){ if(!w0.startsWith(w)) continue; const b=w0.slice(w.length); if(!B[b]) continue; const [lo,hi]=B[b];
    for(const E of [-9,-6,-3,0,3,6,9]){ if(E<lo||E>hi) continue; const k=e-E+1; let n=BigInt(v.p), d=BigInt(v.q); if(k>=0) n*=T**BigInt(k); else d*=T**BigInt(-k); if(n%d!==BigInt(0)) continue; const t=n/d; if(t>=BigInt(10)&&t<BigInt(10000)) return true; } return false; }
  return true; };
const V_r17aero5=(r,u,c)=>{ const o=[]; for(const [v,why] of c){ if(!OK_r17aero5(v,u)||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
/* pressure-swing: the cabin's pressure gap to the round stress in its skin, pR/t (kilopascals × metres ÷ millimetres = megapascals) */
T('17·aero5.hoop','17·aero5','kilopascals','megapascals','the pressure-swing technique',
  q=>{ const C=pk([['2.0','1.6',Q(5,4)],['2.0','2.0',Q(1)],['1.5','1.2',Q(5,4)],['3.0','2.0',Q(3,2)],['2.0','1.0',Q(2)],['1.8','1.2',Q(3,2)]].filter(c=>qf(q.v)<=100&&OK_r17aero5(qm(q.v,c[2]),'megapascals'))); return C?{R:C[0],t:C[1],k:C[2]}:null; },
  p=>'that is the gap between a cabin’s pressure and the air outside at cruise; the cabin is a thin pipe '+p.R+' m in radius with a skin '+p.t+' mm thick, and its skin carries the round stress pR/t: find that stress, in megapascals',
  (p,x)=>qm(x,p.k),
  (p,x)=>V_r17aero5(qm(x,p.k),'megapascals',[[qm(x,qd(Q(1),p.k)),'the thickness is put over the radius'],[qm(x,qm(p.k,Q(1,2))),'the stress along the pipe, pR/2t, is taken for the round one'],[qm(x,qm(p.k,Q(1,1000))),'the millimetres are not changed to metres'],[qm(x,qm(p.k,Q(3))),'the threefold rise at a hole is put in for the plain skin']]));
/* pressure-swing: the stress far from a hole to the stress at the edge of a round hole, about three times */
T('17·aero5.hole','17·aero5','megapascals','megapascals','the pressure-swing technique',
  q=>OK_r17aero5(qm(q.v,Q(3)),'megapascals')&&qf(q.v)<=300?{}:null,
  ()=>'that is the stress swing in a wide skin far from any hole, once each flight; at the edge of a round hole, a rivet hole or a window, it is about three times the stress far away: find the swing there, in megapascals',
  (p,x)=>qm(x,Q(3)),
  (p,x)=>V_r17aero5(qm(x,Q(3)),'megapascals',[[qd(x,Q(3)),'the hole is taken to ease the stress'],[qa(x,Q(3)),'3 is added, not multiplied'],[qm(x,Q(2)),'the stress is taken as doubled, as if the hole only halved the width'],[qm(x,Q(9)),'the factor is squared']]));
/* pressure-swing: a design life in flights to the days it lasts, at so many flights a day */
T('17·aero5.life','17·aero5','flights','days','the pressure-swing technique',
  q=>{ const n=pk([2,4,5,6,8].filter(n=>OK_r17aero5(qd(q.v,Q(n)),'days')&&qf(q.v)<=80000)); return n?{n}:null; },
  p=>'that is the number of pressure swings an airliner’s structure is designed for, one each flight, and it flies '+p.n+' flights a day: find how many days of flying that life lasts',
  (p,x)=>qd(x,Q(p.n)),
  (p,x)=>V_r17aero5(qd(x,Q(p.n)),'days',[[qm(x,Q(p.n)),'the flights are multiplied by the flights a day'],[qd(x,Q(24)),'the life is taken in hours, one a flight, over a day of 24'],[qd(x,Q(2*p.n)),'each flight is taken as two swings, one up and one down'],[qd(x,Q(p.n*365)),'the days are counted as years']]));
/* laid-carbon: an aluminium squeezed skin's weight to the carbon skin that replaces it, about 0.6 of it */
T('17·aero5.carbon','17·aero5','kilograms','kilograms','the laid-carbon technique',
  q=>OK_r17aero5(qm(q.v,Q(3,5)),'kilograms')&&qf(q.v)<=900?{}:null,
  ()=>'that is the weight of an aluminium skin sized by bowing; a skin of carbon fibre laid at mixed angles, sized the same way, weighs about 0.42 over 0.68, about 0.6, of it: find the carbon skin’s weight, in kilograms',
  (p,x)=>qm(x,Q(3,5)),
  (p,x)=>V_r17aero5(qm(x,Q(3,5)),'kilograms',[[qm(x,Q(5,3)),'the share is turned over'],[qm(x,Q(21,50)),'the carbon’s figure 0.42 is taken as the share'],[qm(x,Q(4,7)),'only the densities, 1.6 over 2.8, are compared'],[qm(x,Q(2,5)),'the saving is taken as the carbon’s weight']]));
/* flutter: the speed at the last test point to where the dying log would reach zero, carried forward in a straight line */
T('17·aero5.flutter','17·aero5','knots','knots','the flutter technique',
  (q,c)=>{ const C=pk([[Q(9,50),Q(4,25),'0.18','0.16'],[Q(1,5),Q(1,10),'0.20','0.10'],[Q(3,20),Q(1,10),'0.15','0.10'],[Q(3,25),Q(4,25),'0.12','0.16'],[Q(1,4),Q(1,5),'0.25','0.20']].filter(c=>qf(q.v)>=50&&qf(q.v)<=800&&OK_r17aero5(qa(q.v,qm(Q(50),qd(c[0],c[1]))),'knots'))); return C?{d:C[0],s:C[1],ds:C[2],ss:C[3]}:null; },
  p=>'that is the speed of a flight test’s last point, where the log of one peak of the shaking over the next is '+p.ds+'; it has been falling about '+p.ss+' for each 50 knots: carried forward in a straight line, find the speed where it would reach zero, in knots',
  (p,x)=>qa(x,qm(Q(50),qd(p.d,p.s))),
  (p,x)=>V_r17aero5(qa(x,qm(Q(50),qd(p.d,p.s))),'knots',[[qa(x,qm(Q(50),qd(p.s,p.d))),'the log and its fall are swapped'],[qa(x,Q(50)),'one more step of 50 knots is taken'],[qm(Q(50),qd(p.d,p.s)),'the last test speed is left out'],[qa(x,qd(p.d,p.s)),'the 50 knots of each step are left out']]),{par:1});
/* flutter: the design diving speed to the speed up to which the aircraft must be shown free of flutter, 1.15 times */
T('17·aero5.clear','17·aero5','knots','knots','the flutter technique',
  q=>OK_r17aero5(qm(q.v,Q(23,20)),'knots')&&qf(q.v)>=100&&qf(q.v)<=600?{}:null,
  ()=>'that is an aircraft’s design diving speed, and it must be shown free of flutter up to 1.15 times it: find that speed, in knots',
  (p,x)=>qm(x,Q(23,20)),
  (p,x)=>V_r17aero5(qm(x,Q(23,20)),'knots',[[qd(x,Q(23,20)),'the diving speed is divided by 1.15'],[qa(x,Q(15)),'15 knots are added'],[qm(x,Q(3,20)),'only the margin, 0.15, is given'],[qm(x,Q(23,10)),'1.15 is read as 2.3']]));
//@src
S('17·aero5.s_cabin','17·aero5','kilopascals','a cabin’s pressure gap',()=>{ const n=pk([55,60,50,40,48]), w=pk(WHO); return {v:Q(n),story:w+' reads the gap between cabin pressure and the air outside on a flight from '+AT()+': '+n+' kilopascals.'}; });
S('17·aero5.s_life','17·aero5','flights','an airliner’s design life',()=>{ const n=pk([20000,30000,40000,48000,60000,75000]), w=pk(WHO); return {v:Q(n),story:w+' reads an airliner type’s design life at '+AT()+': '+n.toLocaleString('en-US')+' flights.'}; });
S('17·aero5.s_dive','17·aero5','knots','a design diving speed',()=>{ const n=pk([300,340,360,400,420,440]), w=pk(WHO); return {v:Q(n),story:w+' looks up a jet’s design diving speed at '+AT()+': '+n+' knots.'}; });
