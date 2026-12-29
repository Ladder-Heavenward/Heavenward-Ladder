/* 21·nav17 How Else Could You Get to Orbit Without a Rocket? (navigation, rung 21). Techniques: balance-height, thickening, tip-speed,
   ring, track, gas-ceiling, well-depth, small-rock, rock-rocket. Numbers only from the page: r³ = GM T²/(4π²), so the balance radius
   goes as the day to the power 2/3; the thickening factor is e to the power W ÷ (s/ρ) (48.4 MJ/kg over 0.25, 2.5, 30); tips at v − u and
   v + u (7.6 and 3.0 km/s); v = v_o √(1 + w/λ); L = v²/(2a); sound speed goes as √(T/m); a well is gR deep (1.62 × 1,737 km for the
   moon); a push F on a 300 kg robot for one second gives F/300 m/s (100 N: a third); each kilogram thrown takes ½u². Day ratios, load
   ratios, accelerations, temperature and mass ratios, surface pulls and robot masses are cases chosen so roots come out exact.
   No link: the balance height itself needs a cube root of GM T²/(4π²), the thickening factor a power of e, and the rock-rocket's share
   1 − e^(−Δv/u), none of them exact. */
//@nl
const W3_r21nav17=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isInteger(v)?Q(v):null):v; if(!q||!(q.p>0)||!(q.q>=1)||q.q>12||q.p>999||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
/* balance-height: r³ goes as T², so a day k times as long moves the balance radius by k to the power 2/3 */
nl('21·nav17.day',{cite:'the balance-height technique',mk:()=>pick([{k:'8 times as long',f:Q(4),w:Q(8),w2:Q(64)},{k:'27 times as long',f:Q(9),w:Q(27),w2:Q(729)},{k:'an eighth as long',f:Q(1,4),w:Q(1,8),w2:Q(1,64)}]),
  say:(p,x,nm)=>'a planet’s balance height lies '+nm+' thousand km from its centre, where its pull equals what a body carried round once a day needs; give the distance, in thousand km, for a planet of the same mass with a day '+p.k,
  f:(x,p)=>x&&x.p>0&&x.q>=1?qm(x,p.f):null,
  w:(x,p)=>W3_r21nav17(qm(x,p.f),[['the distance is taken to go as the day',qm(x,p.w)],['the cube root is taken but the day is not squared',qm(x,p.f.p===4?Q(2):p.f.p===9?Q(3):Q(1,2))],['the day is squared without the cube root',qm(x,p.w2)]]),
  ln:(x,p,r)=>'r goes as T to the power 2/3: '+qs(x)+' × '+qs(p.f)+' = '+r});
/* thickening: the power e is raised to is the lift work over the strength over density */
nl('21·nav17.power',{cite:'the thickening technique',mk:()=>pick([{m:Q(1,4),ms:'0.25'},{m:Q(5,2),ms:'2.5'},{m:Q(30),ms:'30'},{m:Q(2),ms:'2'},{m:Q(5),ms:'5'}]),
  say:(p,x,nm)=>'lifting a kilogram through a cable’s length against the pull left over takes '+nm+' MJ, and the cable’s material has strength over density '+p.ms+' MJ/kg; give the power e is raised to in the thickening factor',
  f:(x,p)=>x&&x.p>0&&x.q>=1?qd(x,p.m):null,
  w:(x,p)=>W3_r21nav17(qd(x,p.m),[['the work is multiplied by the strength over density',qm(x,p.m)],['the ratio is turned upside down',qd(p.m,x)],['the strength over density is left out',x]]),
  ln:(x,p,r)=>qs(x)+' ÷ '+p.ms+' = '+r});
sd('21·nav17.counts','21·nav17','balance distances and lift works',()=>pick([pick([6,8,12,20,42]),pick([5,10,15,30,48])]));
//@st
const OK_r21nav17=(v,u)=>{ if(!v||!(v.p>0)||!(v.q>=1)||!Number.isInteger(v.p)) return false; const B={joules:[-9,9],watts:[-9,9],volts:[-9,9],amps:[-9,9],newtons:[-6,9],pascals:[-3,9],hertz:[0,9],ohms:[-3,9],metres:[-9,3],grams:[-6,3],seconds:[-9,0],litres:[-3,0]};
  const w0=String(u).split(' ')[0], T=BigInt(10);
  for(const [w,e] of [['giga',9],['mega',6],['kilo',3],['milli',-3],['micro',-6],['nano',-9],['',0]]){ if(!w0.startsWith(w)) continue; const b=w0.slice(w.length); if(!B[b]) continue; const [lo,hi]=B[b];
    for(const E of [-9,-6,-3,0,3,6,9]){ if(E<lo||E>hi) continue; const k=e-E+1; let n=BigInt(v.p), d=BigInt(v.q); if(k>=0) n*=T**BigInt(k); else d*=T**BigInt(-k); if(n%d!==BigInt(0)) continue; const t=n/d; if(t>=BigInt(10)&&t<BigInt(10000)) return true; } return false; }
  return v.q<=12&&v.p<=60000; };
const V_r21nav17=(r,u,c)=>{ const o=[]; for(const [v,why] of c){ if(!OK_r21nav17(v,u)||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
const F_r21nav17=a=>a.p/a.q, D_r21nav17=(a,b)=>qa(a,qn(b));
/* tip-speed: metres a second of the tether's middle to metres a second of a tip, v + u or v − u */
T('21·nav17.tip','21·nav17','metres a second','metres a second','the tip-speed technique',
  (q,c)=>{ const v=F_r21nav17(q.v); if(v<1000||v>20000) return null; const C=pk([1000,2000,2500,3000].flatMap(u=>[[u,'top'],[u,'bottom']]).filter(([u,e])=>(e==='top'||v>u+500)&&OK_r21nav17(e==='top'?qa(q.v,Q(u)):D_r21nav17(q.v,Q(u)),'metres a second'))); return C?{u:C[0],e:C[1]}:null; },
  p=>'that is the orbit speed of the middle of a tether spinning end over end, each tip going round the middle at '+p.u.toLocaleString('en-US')+' m/s; at the '+p.e+' of each turn the spin runs '+(p.e==='top'?'forward with':'backward against')+' the orbit: find the speed of the tip there, in metres a second',
  (p,x)=>p.e==='top'?qa(x,Q(p.u)):D_r21nav17(x,Q(p.u)),
  (p,x)=>V_r21nav17(p.e==='top'?qa(x,Q(p.u)):D_r21nav17(x,Q(p.u)),'metres a second',[[x,'the spin is left out'],[p.e==='top'?D_r21nav17(x,Q(p.u)):qa(x,Q(p.u)),'the other tip’s speed is given'],[Q(p.u),'the tip’s speed about the middle is given'],[p.e==='top'?qa(x,Q(2*p.u)):D_r21nav17(x,Q(2*p.u)),'the spin is counted twice']]),{par:1});
/* ring: metres a second of circle speed to the ring's speed, v_o √(1 + w/λ) */
T('21·nav17.ring','21·nav17','metres a second','metres a second','the ring technique',
  q=>{ const v=F_r21nav17(q.v); if(v<100||v>20000) return null; const C=pk([[Q(3),'3 tonnes for every tonne',Q(2),null],[Q(5,4),'5 tonnes for every 4',Q(3,2),null],[Q(9,16),'9 tonnes for every 16',Q(5,4),Q(5,3)],[Q(16,9),'16 tonnes for every 9',Q(5,3),Q(5,4)]].filter(c=>OK_r21nav17(qm(q.v,c[2]),'metres a second'))); return C?{r:C[0],rs:C[1],k:C[2],ki:C[3]}:null; },
  p=>'that is the speed a circle needs at the height of a ring spun round a planet; the ring carries a still load of '+p.rs+' of ring, and its spare outward push holds the load when its speed is the circle speed times the root of 1 plus the load over the ring: find the ring’s speed in metres a second',
  (p,x)=>qm(x,p.k),
  (p,x)=>V_r21nav17(qm(x,p.k),'metres a second',[[qm(x,qa(Q(1),p.r)),'the square root is forgotten'],[x,'the ring is spun at circle speed'],[qd(x,p.k),'the circle speed is divided by the root'],[qm(x,qa(Q(1),qd(p.r,Q(2)))),'half the load over the ring is added, as for a small root'],[p.ki?qm(x,p.ki):null,'the load over the ring is turned upside down']]));
/* track: metres a second of exit speed to metres of track, v²/(2a) */
T('21·nav17.track','21·nav17','metres a second','metres','the track technique',
  (q,c)=>{ const v=F_r21nav17(q.v); if(v<10||v>5000) return null; const a=pk([10,20,25,30,40,50,100,200,500,1000,2000,5000].filter(a=>OK_r21nav17(qd(qm(q.v,q.v),Q(2*a)),'metres')&&v*v/(2*a)<=200000)); return a?{a}:null; },
  p=>'that is the exit speed a throwing track on an airless moon must give a bucket; it drives the bucket at a steady '+p.a.toLocaleString('en-US')+' m/s², so the track must be the speed squared over twice the acceleration long: find its length in metres',
  (p,x)=>qd(qm(x,x),Q(2*p.a)),
  (p,x)=>V_r21nav17(qd(qm(x,x),Q(2*p.a)),'metres',[[qd(qm(x,x),Q(p.a)),'the 2 is forgotten'],[qd(x,Q(2*p.a)),'the speed is not squared'],[qd(qm(x,x),Q(4*p.a)),'the acceleration is doubled twice'],[qd(x,Q(p.a)),'the time to reach the speed is given, not the length']]));
/* gas-ceiling: metres a second of sound speed to sound speed in a hotter or lighter gas, as √(T/m) */
T('21·nav17.sound','21·nav17','metres a second','metres a second','the gas-ceiling technique',
  q=>{ const v=F_r21nav17(q.v); if(v<50||v>10000) return null; const C=pk([['heated to 4 times its absolute temperature',Q(2),Q(4)],['heated to 9 times its absolute temperature',Q(3),Q(9)],['made of molecules a quarter as heavy, at the same temperature',Q(2),Q(4)],['made of molecules a sixteenth as heavy, at the same temperature',Q(4),Q(16)],['cooled to a quarter of its absolute temperature',Q(1,2),Q(1,4)]].filter(c=>OK_r21nav17(qm(q.v,c[1]),'metres a second'))); return C?{s:C[0],k:C[1],k2:C[2]}:null; },
  p=>'that is the speed of sound in a gas; sound speed grows as the square root of the absolute temperature over the mass of the molecule, and a gas push dies away near a few times it: find the sound speed in a gas '+p.s+', in metres a second',
  (p,x)=>qm(x,p.k),
  (p,x)=>V_r21nav17(qm(x,p.k),'metres a second',[[qm(x,p.k2),'the square root is forgotten'],[qd(x,p.k),'the change is taken the wrong way round'],[x,'the sound speed is taken as fixed'],[qm(x,qd(p.k2,Q(2))),'the ratio is halved instead of square-rooted'],[qm(x,qa(p.k,Q(-1))),'only the gain in speed is given']]));
/* well-depth: kilometres of radius to kilojoules for one kilogram to leave, g R */
T('21·nav17.well','21·nav17','kilometres','kilojoules','the well-depth technique',
  (q,c)=>{ const R=F_r21nav17(q.v); if(R<1||R>10000) return null; const C=pk([[Q(81,50),'1.62 m/s², the moon’s'],[Q(371,100),'3.71 m/s², Mars’s'],[Q(1,2),'0.5 m/s²'],[Q(1),'1 m/s²'],[Q(2),'2 m/s²'],[Q(1,10),'0.1 m/s²']].filter(g=>OK_r21nav17(qm(q.v,g[0]),'kilojoules'))); return C?{g:C[0],gs:C[1]}:null; },
  p=>'that is the radius of a body whose surface pull is '+p.gs+'; the depth of its well, the energy a kilogram needs to leave it, is the surface pull times the radius: find it in kilojoules, for one kilogram',
  (p,x)=>qm(x,p.g),
  (p,x)=>V_r21nav17(qm(x,p.g),'kilojoules',[[qd(qm(x,p.g),Q(2)),'half the pull times the radius is taken'],[qm(x,qm(p.g,Q(1000))),'the radius is put in metres but the answer is still read in kilojoules'],[qd(x,p.g),'the radius is divided by the pull'],[qm(x,qm(p.g,Q(2))),'twice the pull times the radius, the escape speed squared, is taken']]));
/* small-rock: newtons of push to metres a second gained in one second by a robot of m kg */
T('21·nav17.push','21·nav17','newtons','metres a second','the small-rock technique',
  q=>{ const F=F_r21nav17(q.v); if(F<1||F>5000) return null; const m=pk([100,200,300,400,500].filter(m=>OK_r21nav17(qd(q.v,Q(m)),'metres a second'))); return m?{m}:null; },
  p=>'that is the push a robot of '+p.m+' kg gives a shovel on a small rock, and the shovel pushes back as hard; nothing holds the robot down, so after one second it moves off at the push times the time over its mass: find its speed in metres a second',
  (p,x)=>qd(x,Q(p.m)),
  (p,x)=>V_r21nav17(qd(x,Q(p.m)),'metres a second',[[qd(x,Q(p.m*10)),'the robot’s weight on the earth is used for its mass'],[qd(x,Q(2*p.m)),'the speed is halved as for a distance'],[qm(x,Q(p.m)),'the push is multiplied by the mass'],[qd(Q(p.m),x),'the mass is divided by the push']]));
/* rock-rocket: kilograms thrown to kilojoules, half the throw speed squared for each kilogram */
T('21·nav17.throw','21·nav17','kilograms','kilojoules','the rock-rocket technique',
  q=>{ const m=F_r21nav17(q.v); if(m<=0||m>1000) return null; const u=pk([200,500,1000,2000].filter(u=>OK_r21nav17(qm(q.v,Q(u*u,2000)),'kilojoules'))); return u?{u}:null; },
  p=>'that is the mass of rubble a throwing track on a small rock throws off the back at '+p.u.toLocaleString('en-US')+' m/s; each kilogram takes half the throw speed squared of energy: find the energy in kilojoules',
  (p,x)=>qm(x,Q(p.u*p.u,2000)),
  (p,x)=>V_r21nav17(qm(x,Q(p.u*p.u,2000)),'kilojoules',[[qm(x,Q(p.u*p.u,1000)),'the half is forgotten'],[qm(x,Q(p.u,2000)),'the speed is not squared'],[qm(x,Q(p.u*p.u,2)),'joules are read as kilojoules']]));
//@src
S('21·nav17.s_orbit','21·nav17','metres a second','a speed round the earth',()=>{ const n=pk([7500,7600,7800]), w=pk(WHO); return {v:Q(n),story:w+' reads a satellite’s speed round the earth off a tracking screen at '+AT()+': '+n.toLocaleString('en-US')+' metres a second.'}; });
S('21·nav17.s_push','21·nav17','newtons','a robot’s push',()=>{ const n=pk([50,100,150,200,300]), w=pk(WHO); return {v:Q(n),story:w+' sets a digging robot’s shovel to push at '+AT()+': '+n+' newtons.'}; });
S('21·nav17.s_bags','21·nav17','kilograms','bags of rubble',()=>{ const n=pk([10,20,50,100]), w=pk(WHO); return {v:Q(n),story:w+' weighs out bags of rubble at '+AT()+': '+n+' kilograms.'}; });
