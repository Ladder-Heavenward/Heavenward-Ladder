/* 34·elec Why Does a Signal Bounce Back Down a Cable? (electrical, rung 34). Techniques: reflection, matching (the fault echo),
   standing-wave ratio, radar. Already in the live web: the station and number link 34·elec.reflect (the share (Z − Z₀)/(Z + Z₀)),
   so the reflection technique is not linked again.
   Numbers only from the page: a wave speed of 2 × 10⁸ m/s, an echo after 1 microsecond putting the break at 100 m, out and back; the
   meter's ratio (1 + |ρ|)/(1 − |ρ|), |ρ| = 0.2 giving 1.5, a ratio of 2 sending back a ninth of the power; the echo falling as 1/R⁴,
   so twice the range needs 16 times the power. Other times, shares and ranges are cases.
   No link: the 12 decibels of radar's fourth power (10 log 16 is not exact). */
//@nl
const W_r34elec=(r,c)=>{ const o=[]; for(const [why,v] of c){ if(!v||!(v.p>0)||v.q>12||v.p>999||(r&&qe(v,r))||o.some(z=>qe(z[1],v))) continue; o.push([why,v]); } return o.slice(0,3); };
/* standing-wave: the meter reads (1 + |ρ|)/(1 − |ρ|) */
nl('34·elec.meter',{cite:'the standing-wave technique',mk:()=>({}),
  say:(p,x,nm)=>'a steady signal on a cable meets an end that sends back a share '+nm+' of its voltage; give the ratio of the largest to the smallest voltage along the cable that the meter reads',
  f:x=>{ if(!x||!(x.p>0)||!qlt(x,Q(1))) return null; const r=qd(qa(Q(1),x),qsub(Q(1),x)); return r.p<=999&&r.q<=12?r:null; },
  w:x=>W_r34elec(qd(qa(Q(1),x),qsub(Q(1),x)),[['the ratio is turned over, the dip over the peak',qd(qsub(Q(1),x),qa(Q(1),x))],['the dip is left out, only the peak 1 + |ρ| given',qa(Q(1),x)],['the peak is taken as 1, the arriving wave alone',qi(qsub(Q(1),x))]]),
  ln:(x,p,r)=>'(1 + '+qs(x)+')/(1 − '+qs(x)+') = '+r});
/* standing-wave: from the meter's ratio s back to the share of power returned, ((s − 1)/(s + 1))² */
nl('34·elec.back',{cite:'the standing-wave technique',mk:()=>({}),
  say:(p,x,nm)=>'a transmitter’s meter reads a ratio of '+nm+' between the largest and smallest voltage along its cable; give the share of the power coming back',
  f:x=>{ if(!x||!qlt(Q(1),x)) return null; const g=qd(qsub(x,Q(1)),qa(x,Q(1))), r=qm(g,g); return r.q<=12?r:null; },
  w:x=>{ const g=qd(qsub(x,Q(1)),qa(x,Q(1))); return W_r34elec(qm(g,g),[['the voltage share is given, not squared',g],['the ratio less 1 is put over the ratio',qm(qd(qsub(x,Q(1)),x),qd(qsub(x,Q(1)),x))],['one over the ratio squared is taken',qi(qm(x,x))]]); },
  ln:(x,p,r)=>'((' +qs(x)+' − 1)/('+qs(x)+' + 1))² = '+r});
/* radar: the echo falls as 1/R⁴, so seeing k times as far needs k⁴ times the power */
nl('34·elec.radar',{cite:'the radar technique',mk:()=>({}),
  say:(p,x,nm)=>'a radar’s wave spreads over a sphere going out and its echo spreads again coming back; give by what factor its power must grow to see '+nm+' times as far',
  f:x=>{ const n=wh(x); if(!n||n<2) return null; const r=Q(n*n*n*n); return r.p<=999?r:null; },
  w:x=>W_r34elec(qm(qm(x,x),qm(x,x)),[['only the trip out is counted',qm(x,x)],['the power is taken to grow as the range',x],['the echo is taken to fall as the cube',qm(x,qm(x,x))]]),
  ln:(x,p,r)=>qs(x)+'⁴ = '+r});
sd('34·elec.shares','34·elec','shares sent back, meter ratios and ranges',()=>pick([pick([Q(1,5),Q(1,3),Q(1,2),Q(1,4),Q(3,5)]),pick([2,3,5]),pick([2,3,4])]));
//@st
const B_r34elec={volts:[-9,9],hertz:[0,9],ohms:[-3,9],metres:[-9,3],seconds:[-9,0],pascals:[-3,9],newtons:[-6,9]};
const OK_r34elec=(v,u)=>{ if(!v||!(v.p>0)||!(v.q>=1)||!Number.isInteger(v.p)||!Number.isInteger(v.q)) return false; const m=/^([a-z]+)/.exec(String(u||'')); if(!m) return false;
  for(const [w,e] of [['giga',9],['mega',6],['kilo',3],['milli',-3],['micro',-6],['nano',-9],['',0]]){ if(!m[1].startsWith(w)) continue; const b=m[1].slice(w.length); if(!B_r34elec[b]) continue; const [lo,hi]=B_r34elec[b];
    for(let E=-9;E<=9;E+=3){ if(E<lo||E>hi) continue; const k=e-E+1, T=BigInt(10); let n=BigInt(v.p), d=BigInt(v.q); if(k>=0) n*=T**BigInt(k); else d*=T**BigInt(-k); if(n%d!==BigInt(0)) continue; const t=n/d; if(t>=BigInt(10)&&t<BigInt(10000)) return true; } return false; }
  return v.q<=12&&v.p<=60000; };const V_r34elec=(r,u,c)=>{ const o=[]; for(const [v,why] of c){ if(!OK_r34elec(v,u)||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
/* matching: microseconds for a fault's echo to metres along the cable, v t / 2 with v = 2 × 10⁸ m/s */
const EW_r34elec=x=>V_r34elec(qm(x,Q(100)),'metres',[[qm(x,Q(200)),'the echo is taken to go out only, not out and back'],[qm(x,Q(150)),'the speed of light is used, not two thirds of it'],[qm(x,Q(50)),'the time is halved twice'],[qm(x,Q(300)),'the speed of light is used, and the trip not halved']]);
T('34·elec.echo','34·elec','microseconds','metres','the matching technique',
  q=>qf(q.v)<=500&&OK_r34elec(qm(q.v,Q(100)),'metres')&&EW_r34elec(q.v).length===3?{}:null,
  ()=>'that is how long a pulse sent down a buried cable takes to come back as an echo from a break; the cable carries it at 2 × 10⁸ metres a second, two thirds of the speed of light, and the echo goes out and back: find how far along the cable the break is, in metres',
  (p,x)=>qm(x,Q(100)),
  (p,x)=>EW_r34elec(x));
//@src
S('34·elec.s_pulse','34·elec','microseconds','an echo on a buried cable',()=>{ const n=pk([1,2,3,4,5,8,10,15]), w=pk(WHO); return {v:Q(n),story:w+' sends a pulse down a buried cable at '+AT()+': an echo comes back after '+n+' microsecond'+(n===1?'':'s')+'.'}; });
