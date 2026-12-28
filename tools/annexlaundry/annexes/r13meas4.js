/* 13·meas4 How Full Is the Tank? (measuring instruments, rung 13). Techniques: dip, glass, float, bottom-pressure, echo.
   Numbers only from the page: reference height 12.000 m, space 4.585 m, depth 7.415 m; drum water 800 and glass water 900 kg a cubic
   metre; a 2 kg float of face 0.2 m² in water (1000) and fuel (850); 39.2 kPa over water of 1000 (4.00 m) or brine of 1100; sound at
   343 m/s, halved; a radar sweep of 10¹² Hz a second over light's 3 × 10⁸ m/s. g is taken as 9.8 so the page's 39.2 kPa gives its
   4 m exactly. Other tanks, densities, floats and sweeps are made-up cases of the same rules. No new units.
   No link: the sound gauge's temperature correction goes as a square root of a ratio of temperatures, which is not exact.
   No number links: the page's one plain-number rule, a share of density error giving the same share of depth error the other way,
   would only hand its input back. */
//@st
const F_r13meas4=a=>a.p/a.q, SB_r13meas4=(a,b)=>qa(a,qn(b)), DS_r13meas4=a=>String(+(a.p/a.q).toFixed(4));
const OK_r13meas4=(v,u)=>{ if(!v||!(v.p>0)||!(v.q>=1)||!Number.isSafeInteger(v.p)||!Number.isSafeInteger(v.q)) return false; const B={metres:[-9,3],grams:[-6,3],seconds:[-9,0],hertz:[0,9],ohms:[-3,9],volts:[-9,9],amps:[-9,9],pascals:[-3,9],litres:[-3,0],watts:[-9,9]};
  const w0=String(u).split(' ')[0], T=BigInt(10);
  for(const [w,e] of [['giga',9],['mega',6],['kilo',3],['milli',-3],['micro',-6],['nano',-9],['',0]]){ if(!w0.startsWith(w)) continue; const b=w0.slice(w.length); if(!B[b]) continue; const [lo,hi]=B[b];
    for(const E of [-9,-6,-3,0,3,6,9]){ if(E<lo||E>hi) continue; const k=e-E+1; let n=BigInt(v.p), d=BigInt(v.q); if(k>=0) n*=T**BigInt(k); else d*=T**BigInt(-k); if(n%d!==BigInt(0)) continue; const t=n/d; if(t>=BigInt(10)&&t<BigInt(10000)) return true; } return false; }
  return v.q<=12&&v.p<=60000; };
const V_r13meas4=(r,u,c)=>{ const o=[]; for(const [v,why] of c){ if(!OK_r13meas4(v,u)||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
const G_r13meas4=(r,u,c)=>OK_r13meas4(r,u)&&V_r13meas4(r,u,c).length>=2;
const W_r13meas4=(id,inU,outU,cite,cases,gate,say,R,W,two,extra)=>T(id,'13·meas4',inU,outU,cite,
  two?(q,c)=>{ if(!gate(F_r13meas4(q.v))) return null; const k=pk(cases.filter(p=>G_r13meas4(R(p,q.v),outU,W(p,q.v)))); return k||null; }
     :q=>{ if(!gate(F_r13meas4(q.v))) return null; const k=pk(cases.filter(p=>G_r13meas4(R(p,q.v),outU,W(p,q.v)))); return k||null; },
  say,(p,x)=>R(p,x),(p,x)=>V_r13meas4(R(p,x),outU,W(p,x)),extra);
/* dip: the empty space above the liquid to its depth, reference height less space */
W_r13meas4('13·meas4.dip','metres','metres','the dip technique',
  [{H:12},{H:10},{H:15},{H:18},{H:8},{H:20}],v=>v>=0.1&&v<=19,
  p=>'that is the empty space above the oil in a tank, read by a tape held at the hatch’s reference mark, and the mark is stamped '+p.H+' m above the floor plate: find the oil’s depth, in metres',
  (p,x)=>SB_r13meas4(Q(p.H),x),
  (p,x)=>[[qa(Q(p.H),x),'the space is added to the reference height'],[qd(SB_r13meas4(Q(p.H),x),Q(2)),'the depth is halved, as if the tape went down and back'],[x,'the space is taken as the depth']],1,{par:1});
/* glass: the level in the drum to the glass's level, in the ratio of the densities */
W_r13meas4('13·meas4.glass','metres','metres','the glass technique',
  [{a:800,b:900},{a:750,b:900},{a:800,b:1000},{a:900,b:1000},{a:840,b:960},{a:700,b:875}],v=>v>=0.05&&v<=5,
  p=>'that is how far a boiler drum’s water stands above the bottom joint of a glass beside it; the drum’s water, near boiling, is '+p.a+' kg a cubic metre and the glass’s, cooled by the room, '+p.b+'; the two columns push alike at the bottom joint: find how high the glass stands, in metres',
  (p,x)=>qm(x,Q(p.a,p.b)),
  (p,x)=>[[qm(x,Q(p.b,p.a)),'the ratio is turned upside down, so the glass stands higher'],[x,'the glass is taken to show the drum’s level'],[qm(x,Q(p.b-p.a,p.b)),'the drop is given, not the level']]);
/* float: a float's mass to the depth it sits at, mass ÷ (density × area) */
W_r13meas4('13·meas4.float','kilograms','metres','the float technique',
  [{r:1000,A:Q(1,5)},{r:850,A:Q(1,5)},{r:800,A:Q(1,4)},{r:900,A:Q(1,2)},{r:1000,A:Q(1,4)},{r:800,A:Q(1,5)},{r:750,A:Q(2,5)}],v=>v>=0.2&&v<=40,
  p=>'that is the mass of a float with a flat face of '+DS_r13meas4(p.A)+' m² on a liquid of '+p.r+' kg a cubic metre; it sinks until it pushes aside its own mass: find how deep it sits, in metres',
  (p,x)=>qd(x,qm(Q(p.r),p.A)),
  (p,x)=>[[qd(x,Q(p.r)),'the face’s area is left out'],[p.r===1000?qd(x,qm(Q(850),p.A)):qd(x,qm(Q(1000),p.A)),p.r===1000?'a fuel’s density is used for water':'water’s density is used, as when the counter was set'],[qd(qm(x,p.A),Q(p.r)),'the area is multiplied, not divided']]);
/* bottom-pressure: the depth above a sensor to what it reads, ρ × 9.8 × depth; walked back, the reading gives the depth */
W_r13meas4('13·meas4.press','metres','kilopascals','the bottom-pressure technique',
  [{r:1000,s:'water'},{r:1100,s:'brine'},{r:800,s:'oil'},{r:1250,s:'syrup'},{r:900,s:'oil'},{r:1000,s:'water'}],v=>v>=0.05&&v<=40,
  p=>'that is the depth of '+p.s+' of '+p.r.toLocaleString('en-US')+' kg a cubic metre above a sensor near a tank’s floor; taking g as 9.8, the push at depth h is ρgh: find what the sensor reads above the air’s pressure, in kilopascals',
  (p,x)=>qm(x,Q(98*p.r,10000)),
  (p,x)=>[[qm(x,Q(p.r,1000)),'g is left out'],[p.r===1000?null:qm(x,Q(98,10)),'water’s density is used for the '+p.s],[qm(x,Q(98*p.r,10)),'the pascals are not turned into kilopascals']]);
/* echo: an echo's time to the empty space, sound's 343 m/s × time ÷ 2 */
W_r13meas4('13·meas4.echo','milliseconds','metres','the echo technique',
  [{}],v=>v>=0.1&&v<=1000,
  ()=>'that is how long a burst of sound from a gauge on a tank’s roof takes to come back off the surface, sound running at 343 m/s in the air at 20 °C: find the empty space above the surface, in metres',
  (p,x)=>qm(x,Q(343,2000)),
  (p,x)=>[[qm(x,Q(343,1000)),'the time is not halved for the trip down and back'],[qm(x,Q(343,4000)),'the time is halved twice'],[qm(x,Q(343,2)),'the milliseconds are taken as seconds']]);
/* echo: a radar gauge's distance to its beat, 2d ÷ c × the sweep rate */
W_r13meas4('13·meas4.sweep','metres','hertz','the echo technique',
  [{k:1e12,t:'a million million'},{k:3e11,t:'three hundred thousand million'},{k:15e11,t:'one and a half million million'},{k:6e11,t:'six hundred thousand million'}],v=>v>=0.3&&v<=60,
  p=>'that is the distance from a radar gauge on a tank’s roof down to the surface; the gauge sweeps its frequency up by '+p.t+' hertz each second, and the echo, there and back at 300 million m/s, left earlier at a lower frequency: find the beat, in hertz',
  (p,x)=>qm(x,Q(2*p.k,3e8)),
  (p,x)=>[[qm(x,Q(p.k,3e8)),'the trip is taken one way only'],[qd(qm(x,Q(2)),Q(3e8)),'the sweep rate is left out, so the time is given'],[qm(x,Q(4*p.k,3e8)),'the trip is doubled twice']]);
//@src
S('13·meas4.s_echo','13·meas4','milliseconds','a sound gauge’s echo',()=>{ const n=pk([10,20,24,30,40]), w=pk(WHO); return {v:Q(n),story:w+' reads a sound level gauge on a syrup tank’s roof at '+AT()+': its echo comes back after '+n+' milliseconds.'}; });
S('13·meas4.s_space','13·meas4','metres','a tank dipped by hand',()=>{ const n=pk([Q(917,200),Q(4),Q(5),Q(7,2),Q(6),Q(11,4)]), w=pk(WHO); return {v:n,story:w+' dips a tank of oil from the hatch at '+AT()+': the empty space above the oil is '+String(+(n.p/n.q))+' m.'}; });
S('13·meas4.s_depth','13·meas4','metres','water over a floor sensor',()=>{ const n=pk([2,3,4,5,6,8]), w=pk(WHO); return {v:Q(n),story:w+' fills a tall tank at '+AT()+' until '+n+' m of water stands over the sensor near its floor.'}; });
S('13·meas4.s_float','13·meas4','kilograms','a gauge’s float',()=>{ const n=pk([1,2,3,4,5]), w=pk(WHO); return {v:Q(n),story:w+' weighs a level gauge’s float at '+AT()+': '+n+' kg.'}; });
