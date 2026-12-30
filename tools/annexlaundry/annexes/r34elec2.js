/* 34·elec2 How Do You Stop a Wave Bouncing Back Down a Cable? (electrical, rung 34). Techniques: reflection-chart, quarter-wave,
   two-reactance, quarter-gap, split-and-ring, stub-filter, bounce-drawing, loading, hybrid.
   Numbers only from the page: ρ turns by 2βd, a whole turn each half wavelength; fixed resistance r draws a circle of centre r/(r + 1);
   a quarter wave of Z_q shows Z_L as Z_q²/Z_L and matches R_S to R_L at Z_q = √(R_S R_L) (75 and 300 give 150); R_p = R_s(1 + Q²),
   Q = √(R_big/R_small − 1) (10 to 50 gives Q = 2); a sheet a quarter wavelength from the wall, λ = c/f (3 GHz, 10 cm, gap 2.5 cm);
   a shorted stub of ratio L·Z₀ and an open stub of Z₀/C at an eighth wave; a 10 V source with 25 Ω inside on a 50 Ω line sends
   6.67 V and settles at 100/125 × 10 = 8 V on 100 Ω; return loss −20 log |ρ|. Other loads, sources and frequencies are cases.
   No link: the split-and-ring technique (its √2 Z₀ is never exact, and the 2Z₀ resistor is a bare doubling); the loading technique
   (its fade has roots of RC and LC, and its cut-off carries π). */
//@nl
const W_r34elec2=(r,c)=>{ const o=[]; for(const [why,v] of c){ if(!v||!(v.p>0)||v.q>12||v.p>999||(r&&qe(v,r))||o.some(z=>qe(z[1],v))) continue; o.push([why,v]); } return o.slice(0,3); };
/* two-reactance: Q = √(R_big/R_small − 1), whole when the ratio less 1 is a square */
nl('34·elec2.factor',{cite:'the two-reactance technique',mk:()=>({}),
  say:(p,x,nm)=>'a load is to be matched to a line whose resistance is '+nm+' times its own, by one coil and one capacitor; give the Q the row part must make, √(R_big/R_small − 1)',
  f:x=>{ const n=wh(x); if(!n||n<2) return null; const s=Math.round(Math.sqrt(n-1)); return s*s===n-1?Q(s):null; },
  w:x=>{ const n=wh(x); return W_r34elec2(Q(Math.round(Math.sqrt(n-1))),[['the root is not taken',Q(n-1)],['the ratio less 1 is halved instead of rooted',Q(n-1,2)],['the ratio itself is given',x]]); },
  ln:(x,p,r)=>'Q = √('+qs(x)+' − 1) = '+r});
/* reflection-chart: moving d wavelengths toward the source turns ρ by 2βd = 720·(d/λ) degrees */
nl('34·elec2.turn',{cite:'the reflection-chart technique',mk:()=>({}),
  say:(p,x,nm)=>'a load’s point is marked on the reflection chart, and the reading is moved '+nm+' wavelengths toward the source along a line without losses; give, in degrees, how far the point turns clockwise about the centre',
  f:x=>{ if(!x||!(x.p>0)) return null; const r=qm(x,Q(720)); return r.p<=999&&r.q<=12?r:null; },
  w:x=>W_r34elec2(qm(x,Q(720)),[['the turn is taken as βd, the trip one way',qm(x,Q(360))],['half a wavelength is taken as half a turn',qm(x,Q(180))],['the turn is doubled twice',qm(x,Q(1440))]]),
  ln:(x,p,r)=>'2βd = 720° × '+qs(x)+' = '+r+'°'});
/* reflection-chart: fixed resistance r draws a circle of centre r/(r + 1) and radius 1/(r + 1) */
nl('34·elec2.circle',{cite:'the reflection-chart technique',mk:()=>({}),
  say:(p,x,nm)=>'on the reflection chart, ρ = (z − 1)/(z + 1), the loads of fixed resistance r = '+nm+' and any reactance draw a circle; give where its centre sits on the line through the chart’s middle',
  f:x=>{ if(!x||!(x.p>0)) return null; const r=qd(x,qa(x,Q(1))); return r.q<=12?r:null; },
  w:x=>W_r34elec2(qd(x,qa(x,Q(1))),[['the radius is given, not the centre',qi(qa(x,Q(1)))],['the share is turned over',qd(qa(x,Q(1)),x)],['the reflection share of the plain load is given',qd(qsub(x,Q(1)),qa(x,Q(1)))]]),
  ln:(x,p,r)=>'centre = r/(r + 1) = '+qs(x)+'/('+qs(x)+' + 1) = '+r});
/* stub-filter: a coil of L (cut-off units) becomes a shorted stub of L·Z₀, a capacitor of C an open stub of Z₀/C */
nl('34·elec2.stub',{cite:'the stub-filter technique',mk:()=>({c:pick([0,1])}),
  say:(p,x,nm)=>'a lumped low-pass filter, in units where its cut-off is 1, has a '+(p.c?'capacitor of':'coil of')+' '+nm+'; on a 50 ohm board every stub is an eighth of a wave at the cut-off: give, in ohms, the ratio of the '+(p.c?'open':'shorted')+' stub that stands for it',
  f:(x,p)=>{ if(!x||!(x.p>0)) return null; const r=p.c?qd(Q(50),x):qm(x,Q(50)); return r.p<=999&&r.q<=12?r:null; },
  w:(x,p)=>W_r34elec2(p.c?qd(Q(50),x):qm(x,Q(50)),[[p.c?'the coil’s rule, L times Z₀, is used for a capacitor':'the capacitor’s rule, Z₀ over C, is used for a coil',p.c?qm(x,Q(50)):qd(Q(50),x)],['every stub is given the line’s own ratio',Q(50)],['the stub is taken as twice the line, as in the splitter',p.c?qd(Q(100),x):qm(x,Q(100))]]),
  ln:(x,p,r)=>(p.c?'Z₀/C = 50/'+qs(x):'L·Z₀ = '+qs(x)+' × 50')+' = '+r});
/* hybrid: a leak of |ρ| = 1 in 10ᵏ scores a return loss of −20 log |ρ| = 20k decibels */
nl('34·elec2.loss',{cite:'the hybrid technique',mk:()=>({}),
  say:(p,x,nm)=>'a bridge’s balancing network leaves a leak of one in '+nm+' of the voltage, |ρ| = 1/'+nm+'; give the return loss in decibels, −20 log₁₀ |ρ|',
  f:x=>{ const k=[10,100,1000].indexOf(wh(x)); return k<0?null:Q(20*(k+1)); },
  w:x=>{ const k=[10,100,1000].indexOf(wh(x))+1; return W_r34elec2(Q(20*k),[['the power rule, 10 log, is used on a voltage share',Q(10*k)],['only the noughts are counted',Q(k)],['the noughts of the power share are counted, not turned into decibels',Q(2*k)]]); },
  ln:(x,p,r)=>'−20 log₁₀ (1/'+qs(x)+') = '+r});
/* bounce-drawing: the zigzag settles where the source's line V = 10 − 25I meets the load's V = R_L I */
nl('34·elec2.settle',{cite:'the bounce-drawing technique',mk:()=>({}),
  say:(p,x,nm)=>'a 10 V source with 25 ohms inside is switched onto a 50 ohm line ending in '+nm+' ohms; give, in volts, where the bounces on the voltage and current plane settle, the crossing of the two ends’ curves',
  f:x=>{ if(!x||!(x.p>0)) return null; const r=qd(qm(x,Q(10)),qa(x,Q(25))); return r.q<=12?r:null; },
  w:x=>W_r34elec2(qd(qm(x,Q(10)),qa(x,Q(25))),[['the share across the source’s own resistance is given',qd(Q(250),qa(x,Q(25)))],['the line’s ratio is used for the source’s',qd(qm(x,Q(10)),qa(x,Q(50)))],['the whole source voltage is taken to reach the load',Q(10)]]),
  ln:(x,p,r)=>'V = 10 × '+qs(x)+'/('+qs(x)+' + 25) = '+r});
sd('34·elec2.ratios','34·elec2','load ratios, lengths in wavelengths and stub values',()=>pick([pick([2,5,10,17,26,50]),pick([Q(1,8),Q(1,4),Q(1,6),Q(1,12),Q(1,3)]),pick([1,2,3,Q(1,2)]),pick([25,50,75,100,200]),pick([10,100,1000]),pick([10,100])]));
//@st
const B_r34elec2={volts:[-9,9],hertz:[0,9],ohms:[-3,9],metres:[-9,3],seconds:[-9,0],pascals:[-3,9],newtons:[-6,9]};
const OK_r34elec2=(v,u)=>{ if(!v||!(v.p>0)||!(v.q>=1)||!Number.isInteger(v.p)||!Number.isInteger(v.q)) return false; const m=/^([a-z]+)/.exec(String(u||'')); if(!m) return false;
  for(const [w,e] of [['giga',9],['mega',6],['kilo',3],['milli',-3],['micro',-6],['nano',-9],['',0]]){ if(!m[1].startsWith(w)) continue; const b=m[1].slice(w.length); if(!B_r34elec2[b]) continue; const [lo,hi]=B_r34elec2[b];
    for(let E=-9;E<=9;E+=3){ if(E<lo||E>hi) continue; const k=e-E+1, T=BigInt(10); let n=BigInt(v.p), d=BigInt(v.q); if(k>=0) n*=T**BigInt(k); else d*=T**BigInt(-k); if(n%d!==BigInt(0)) continue; const t=n/d; if(t>=BigInt(10)&&t<BigInt(10000)) return true; } return false; }
  return v.q<=12&&v.p<=60000; };const V_r34elec2=(r,u,c)=>{ const o=[]; for(const [v,why] of c){ if(!OK_r34elec2(v,u)||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
/* quarter-wave: ohms of a load to the ohms a quarter wave of Z_q shows, Z_q²/Z_L */
const QW_r34elec2=(x,z)=>V_r34elec2(qd(Q(z*z),x),'ohms',[[x,'the section is taken to change nothing'],[Q(z),'the section’s own ratio is taken as what the cable sees'],[qd(qm(x,x),Q(z)),'the load and the section are swapped'],[qd(Q(z*z),qa(x,Q(z))),'the load and the section are added below, as in the reflection share']]);
T('34·elec2.quarter','34·elec2','ohms','ohms','the quarter-wave technique',
  (q,c)=>{ const z=pk([50,75,100,150].filter(z=>!qe(Q(z),q.v)&&qf(q.v)<=2000&&OK_r34elec2(qd(Q(z*z),q.v),'ohms')&&QW_r34elec2(q.v,z).length===3)); return z?{z}:null; },
  p=>'that load sits at the far end of a section of line '+p.z+' ohms in ratio and a quarter wavelength long, which turns the reflection chart half round, so z becomes 1/z: find, in ohms, what the section shows at its near end',
  (p,x)=>qd(Q(p.z*p.z),x),
  (p,x)=>QW_r34elec2(x,p.z));
/* quarter-wave: ohms of a load to the ratio of the quarter wave that matches it to a line of R_S, √(R_S R_L) */
const MW_r34elec2=(x,s,r)=>V_r34elec2(r,'ohms',[[qd(qa(x,Q(s)),Q(2)),'the two ratios are averaged'],[qd(qm(x,Q(s)),qa(x,Q(s))),'the two are taken side by side'],[Q(s),'the line’s own ratio is used'],[qm(x,Q(s)),'the root of the product is not taken']]);
T('34·elec2.match','34·elec2','ohms','ohms','the quarter-wave technique',
  (q,c)=>{ const L=q.v.q===1?q.v.p:null; if(!L||L>2000) return null; const g=pk([25,50,75,100,150,200,300].filter(s=>{ const t=Math.round(Math.sqrt(s*L)); return s!==L&&t*t===s*L&&OK_r34elec2(Q(t),'ohms')&&MW_r34elec2(q.v,s,Q(t)).length===3; })); return g?{s:g,t:Math.round(Math.sqrt(g*L))}:null; },
  p=>'that is the plain resistance of a load to be fed from a line of '+p.s+' ohms through a quarter wave of another line, which shows the load as Z_q²/Z_L: find, in ohms, the ratio Z_q that matches them',
  (p,x)=>Q(p.t),
  (p,x)=>MW_r34elec2(x,p.s,Q(p.t)));
/* two-reactance: ohms of resistance with Q times as much reactance in its row to the larger resistance it shows from outside, R(1 + Q²) */
const RW_r34elec2=(x,k)=>V_r34elec2(qm(x,Q(1+k*k)),'ohms',[[qm(x,Q(k*k)),'the 1 is left out'],[qm(x,Q(1+k)),'Q is not squared'],[qm(x,Q(k)),'the resistance is multiplied by Q alone'],[qd(x,Q(1+k*k)),'the flip is taken the wrong way, dividing']]);
T('34·elec2.row','34·elec2','ohms','ohms','the two-reactance technique',
  q=>{ const k=pk([1,2,3,7].filter(k=>qf(q.v)<=1000&&OK_r34elec2(qm(q.v,Q(1+k*k)),'ohms')&&RW_r34elec2(q.v,k).length===3)); return k?{k}:null; },
  p=>'that is a resistance with a coil in its row whose reactance is '+p.k+' time'+(p.k===1?'':'s')+' as large, Q = '+p.k+'; flipped, the row looks from outside like a larger resistance R(1 + Q²) with a reactance beside it: find that resistance in ohms',
  (p,x)=>qm(x,Q(1+p.k*p.k)),
  (p,x)=>RW_r34elec2(x,p.k));
/* quarter-gap: hertz to the gap in metres between a sheet and a metal wall, a quarter of c/f */
const GW_r34elec2=x=>V_r34elec2(qd(Q(75000000),x),'metres',[[qd(Q(300000000),x),'the whole wavelength is given'],[qd(Q(150000000),x),'half a wavelength is taken'],[qd(Q(37500000),x),'an eighth of a wavelength, the stub length of a filter, is taken']]);
T('34·elec2.gap','34·elec2','hertz','metres','the quarter-gap technique',
  (q,c)=>qf(q.v)>=1000000&&OK_r34elec2(qd(Q(75000000),q.v),'metres')&&GW_r34elec2(q.v).length===3?{}:null,
  ()=>'that is the frequency of test signals in a room whose metal wall is to stop echoing them; a sheet of 377 ohms per square hung a quarter wavelength in front of the metal takes in the whole wave, the wavelength being 3 × 10⁸ metres a second over the frequency: find the gap in metres',
  (p,x)=>qd(Q(75000000),x),
  (p,x)=>GW_r34elec2(x));
/* bounce-drawing: volts of a source to the first wave it sends down a line, V Z₀/(Z₀ + R_s) */
const FW_r34elec2=(x,z,s)=>V_r34elec2(qm(x,Q(z,z+s)),'volts',[[qm(x,Q(s,z+s)),'the share across the source’s own resistance is given'],[x,'the whole source voltage is taken to start down the line'],[qd(x,Q(2)),'the voltage is taken to split evenly'],[qm(x,Q(z,z+2*s)),'the source’s resistance is counted twice']]);
T('34·elec2.first','34·elec2','volts','volts','the bounce-drawing technique',
  q=>{ const g=pk([[50,25],[50,50],[75,25],[50,10],[100,25]].filter(([z,s])=>qf(q.v)<=1000&&OK_r34elec2(qm(q.v,Q(z,z+s)),'volts')&&FW_r34elec2(q.v,z,s).length===3)); return g?{z:g[0],s:g[1]}:null; },
  p=>'that source, with '+p.s+' ohms inside it, is switched onto a still line of '+p.z+' ohms; the first wave rides the line V = Z₀I until it meets the source’s own line on the voltage and current plane: find the voltage of the first wave sent',
  (p,x)=>qm(x,Q(p.z,p.z+p.s)),
  (p,x)=>FW_r34elec2(x,p.z,p.s));
//@src
S('34·elec2.s_aerial','34·elec2','ohms','an aerial to be fed',()=>{ const n=pk([12,18,25,72,100,200,300,450]), w=pk(WHO); return {v:Q(n),story:w+' measures a plain resistive aerial at '+AT()+': it shows '+n+' ohms.'}; });
S('34·elec2.s_band','34·elec2','hertz','test signals in a radio room',()=>{ const n=pk([[3000000000,'3 gigahertz'],[1000000000,'1 gigahertz'],[2500000000,'2.5 gigahertz'],[300000000,'300 megahertz'],[5000000000,'5 gigahertz']]), w=pk(WHO); return {v:Q(n[0]),story:w+' tests radios in a lined room at '+AT()+' at '+n[1]+'.'}; });
S('34·elec2.s_supply','34·elec2','volts','a step from a source',()=>{ const n=pk([5,10,12,20,24,30]), w=pk(WHO); return {v:Q(n),story:w+' switches a source onto a line at '+AT()+': it gives '+n+' volts with nothing connected.'}; });
