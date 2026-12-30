/* 33·phys5 How Is Gravity Written in the Shape of Space? (relativity, rung 33). Techniques: length-unit, source-grid, field-total,
   bend-total, focusing, rolled-direction. Numbers only from the page: GM/c² is 1.48 km for the Sun (a sun of mass); light’s energy
   per volume is its flow over c, and on a dark sail T^xx equals it as a push; the plain pull bends a grazing ray by 2GM/(c²b) and the
   whole ruler twice that; a bundle drawing in at θ₀ with no swirl meets within 3/|θ₀|; sound round a pipe of radius 5 cm has turnings
   that travel only above n × 1092 Hz. c is taken as 3 × 10⁸ m/s. Light flows other than sunlight’s 1361 W a square metre, and sail areas, are cases.
   No link: field-total (it gives the statement Δφ = 4πGρ, no amount); the tower’s masses nħ/(Rc) need ħ, whose digits do not stay exact. */
//@nl
const W_r33phys5=(r,c)=>{ const o=[]; for(const [why,v] of c){ if(!v||!(v.p>0)||!(v.q>=1)||v.q>12||v.p>999||(r&&qe(v,r))||o.some(z=>qe(z[1],v))) continue; o.push([why,v]); } return o.slice(0,3); };
/* bend-total: the whole ruler bends a grazing ray twice as far as the plain pull */
nl('33·phys5.bend',{cite:'the bend-total technique',mk:()=>({}),
  say:(p,x,nm)=>'the plain pull of a star on light running at c bends a ray grazing it by '+nm+' millionths of a radian; the space part of the ruler is stretched as much as the time part is slowed: give the whole bend, in millionths of a radian',
  f:x=>x.p>0?qm(x,Q(2)):null,
  w:x=>W_r33phys5(qm(x,Q(2)),[['the plain pull’s bend is kept',x],['the plain pull is taken as the extra half and halved',qm(x,Q(1,2))],['the bend is doubled twice',qm(x,Q(4))],['the space part is taken to add half again',qm(x,Q(3,2))]]),
  ln:(x,p,r)=>'4GM/(c²b) = 2 × 2GM/(c²b) = 2 × '+qs(x)+' = '+r});
/* focusing: a bundle drawing in at θ₀ with no swirl meets within 3/|θ₀| */
nl('33·phys5.focus',{cite:'the focusing technique',mk:()=>({}),
  say:(p,x,nm)=>'a cloud of free-falling grains with no swirl is drawing in, its spread θ₀ = −'+nm+' a unit of time; every term of θ′ = −θ²/3 − σ² − 4πGρ pulls θ down: give the time within which the bundle must meet',
  f:x=>x.p>0?qd(Q(3),x):null,
  w:x=>W_r33phys5(qd(Q(3),x),[['the 3 of θ²/3 is left out',qi(x)],['the fraction is turned over',qd(x,Q(3))],['the 3 is put below',qd(Q(1,3),x)],['the time is taken as three times the spread',qm(x,Q(3))]]),
  ln:(x,p,r)=>'θ′ ≤ −θ²/3, so 1/θ falls by at least 1/3 a unit of time: 3 ÷ '+qs(x)+' = '+r});
/* rolled-direction: the highest turning that travels in a pipe’s gap at a tone of x × 1092 Hz */
nl('33·phys5.tower',{cite:'the rolled-direction technique',mk:()=>({}),
  say:(p,x,nm)=>'sound in the gap round a pipe of radius 5 cm travels in turnings n = 0, 1, 2, …, each only above n × 1092 Hz; a tone of '+nm+' times 1092 Hz is played: give the highest n that travels',
  f:x=>{ if(!(x.p>=x.q)) return null; const n=Math.floor(x.p/x.q); return n>=1&&n<=40?Q(n):null; },
  w:x=>{ const n=Math.floor(x.p/x.q); return W_r33phys5(Q(n),[['the number of turnings that travel, n = 0 among them, is given',Q(n+1)],['n is counted from 1, so one too few',n>1?Q(n-1):null],['the frequencies are taken as n × 546 Hz',Q(Math.floor(2*x.p/x.q))],['the turnings each way round are counted as two, giving 2n',Q(2*n)]]); },
  ln:(x,p,r)=>'n × 1092 ≤ '+qs(x)+' × 1092, so n ≤ '+qs(x)+': n = '+r});
sd('33·phys5.seed','33·phys5','bends, spreads and tones',()=>pick([pick([1,2,3,Q(3,2),Q(5,2),Q(7,4)]),pick([Q(1,2),Q(3,4),Q(3,2),3,6]),pick([2,4,5,8])]));
//@st
const OK_r33phys5=v=>{ if(!v||!(v.p>0)||!(v.q>=1)||!Number.isInteger(v.p)||!Number.isInteger(v.q)) return false; const T=BigInt(10);
  for(const E of [-12,-9,-6,-3,0,3,6,9,12]){ const k=1-E; let n=BigInt(v.p), d=BigInt(v.q); if(k>=0) n*=T**BigInt(k); else d*=T**BigInt(-k); if(n%d!==BigInt(0)) continue; const t=n/d; if(t>=BigInt(10)&&t<BigInt(10000)) return true; } return false; };
const V_r33phys5=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!OK_r33phys5(v)||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
/* length-unit: suns of mass to kilometres of GM/c², 1.48 km a sun */
const LW_r33phys5=x=>V_r33phys5(qm(x,Q(37,25)),[[qm(x,Q(74,25)),'r_s = 2GM/c² is given'],[qd(x,Q(37,25)),'the mass is divided by the kilometres a sun'],[qm(x,Q(37,250)),'1.48 km is read as 0.148'],[qm(x,Q(37,50)),'the mass-length is halved']]);
T('33·phys5.len','33·phys5','suns','kilometres','the length-unit technique',
  q=>OK_r33phys5(qm(q.v,Q(37,25)))&&LW_r33phys5(q.v).length===3?{}:null,
  ()=>'that is a star’s mass in suns; G/c² turns each kilogram into 7.43 × 10⁻²⁸ m, so one sun is GM/c² = 1.48 km: find the star’s mass written as a length, in kilometres',
  (p,x)=>qm(x,Q(37,25)),
  (p,x)=>LW_r33phys5(x));
/* source-grid: watts a square metre of light on a dark sail to the push on the whole sail, T^xx = flow/c times its area, in newtons */
const AC_r33phys5=[100,300,1000,3000,10000];
const SW_r33phys5=(x,A)=>{ const u=qd(qm(x,Q(A)),Q(300000000)); return V_r33phys5(u,[[qm(u,Q(2)),'the sail is taken as a mirror, the light thrown back'],[qd(u,Q(3)),'a third of the energy per volume is taken, as for light from every side'],[qd(x,Q(300000000)),'the area is left out, the push on one square metre given'],[qd(u,Q(1000)),'c is read as 3 × 10¹¹ m/s']]); };
T('33·phys5.sail','33·phys5','watts a square metre','newtons','the source-grid technique',
  (q,c)=>{ if(!(q.v.p>0)) return null; const A=pk(AC_r33phys5.filter(A=>OK_r33phys5(qd(qm(q.v,Q(A)),Q(300000000)))&&SW_r33phys5(q.v,A).length===3)); return A?{A}:null; },
  p=>'that is the flow of light falling square on a dark sail of '+p.A.toLocaleString('en-US')+' square metres above the air; its energy per volume is the flow over c = 3 × 10⁸ m/s, and in the source grid T^xx, the push on each square metre, equals it: find the push on the whole sail in newtons',
  (p,x)=>qd(qm(x,Q(p.A)),Q(300000000)),
  (p,x)=>SW_r33phys5(x,p.A));
//@src
S('33·phys5.s_lamp','33·phys5','watts a square metre','light on a test sail',()=>{ const n=pk([300,600,900,1200,1500,3000]), w=pk(WHO); return {v:Q(n),story:w+' shines a bank of lamps square on a test sail at '+AT()+': '+n.toLocaleString('en-US')+' watts a square metre.'}; });
S('33·phys5.s_star','33·phys5','suns','a star’s mass',()=>{ const n=pk([1,2,3,5,10,20]), w=pk(WHO); return {v:Q(n),story:w+' reads at '+AT()+' that a star in a double holds '+n+' sun'+(n===1?'':'s')+'.'}; });
