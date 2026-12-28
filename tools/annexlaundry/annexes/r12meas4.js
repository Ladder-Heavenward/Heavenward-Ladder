/* 12·meas4 How Do You Measure a Force or a Twist? (measuring instruments, rung 12). Techniques: spring-gauge, carrier-ring,
   stretch-gauge, click-wrench, shaft. Numbers only from the page: a mass of m kg weighs m × 9.8 N; ring table 300 kN at 0.898 mm,
   320 kN at 0.958 mm, a straight line between rows; gauge resistance changes by twice the stretch share, output x·V (2 × 0.001 on 5 V
   is 10 mV); wrench setting = wanted × L/(L + E) (100 × 0.40/0.50 = 80 N m), click at a pull of T/L; shaft at 90 turns a minute is
   540° a second, 0.000 25 s late is 0.135°, 0.30° of lag is 1000 kN m (450 kN m). Other stretches, wrench lengths, extensions and
   delays are made-up cases of the same rules.
   No link: the shaft technique's check by a known resistor (the share a resistor across a gauge lowers it by, 120/(120 + S), is a
   fraction too fine for the walk), and the spring-gauge's rub share (the page's 0.9 over 50 is not exact as given). */
//@nl
const D_r12meas4=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=typeof v==='number'?Q(v):v; if(!q||!qpos(q)||!sm(q)||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
/* carrier-ring: a reading between two rows of the ring's table, on the straight line between them */
nl('12·meas4.ring',{cite:'the carrier-ring technique',mk:()=>({}),
  say:(p,x,nm)=>'a carrier ring’s table gives 300 kN at one row and 320 kN at the next, 60 thousandths of a millimetre more shortening; the ring reads '+nm+' thousandths of a millimetre past the 300 kN row; give the load in kilonewtons, on the straight line between the rows',
  f:x=>{ const n=wh(x); return n&&n>=1&&n<60?Q(300*3+n,3):null; },
  w:x=>D_r12meas4(Q(900+x.p,3),[['the thousandths past the row are read as kilonewtons',Q(300+x.p)],['the share is counted back from the upper row',Q(960-x.p,3)],['the lower row is left out',Q(x.p,3)],['the gap between the rows is taken as 60 kN',Q(300+x.p)]]),
  ln:(x,p,r)=>'300 + '+qs(x)+'/60 × 20 = '+r});
sd('12·meas4.counts','12·meas4','thousandths of a millimetre past a ring’s row',()=>pick([6,12,14,15,24,30,36,42,45,48]));
//@st
const OK_r12meas4=(v,u)=>{ if(!v||!(v.p>0)||!(v.q>=1)||!Number.isInteger(v.p)) return false; const B={grams:[-6,3],metres:[-9,3],newtons:[-6,9],joules:[-9,9],litres:[-3,0],volts:[-9,9],amps:[-9,9],ohms:[-3,9],seconds:[-9,0],pascals:[-3,9]};
  const w0=String(u).split(' ')[0], T=BigInt(10);
  for(const [w,e] of [['giga',9],['mega',6],['kilo',3],['milli',-3],['micro',-6],['nano',-9],['',0]]){ if(!w0.startsWith(w)) continue; const b=w0.slice(w.length); if(!B[b]) continue; const [lo,hi]=B[b];
    for(const E of [-9,-6,-3,0,3,6,9]){ if(E<lo||E>hi) continue; const k=e-E+1; let n=BigInt(v.p), d=BigInt(v.q); if(k>=0) n*=T**BigInt(k); else d*=T**BigInt(-k); if(n%d!==BigInt(0)) continue; const t=n/d; if(t>=BigInt(10)&&t<BigInt(10000)) return true; } return false; }
  return v.q<=12&&v.p<=60000; };
const V_r12meas4=(r,u,c)=>{ const o=[]; for(const [v,why] of c){ if(!OK_r12meas4(v,u)||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
const F_r12meas4=a=>a.p/a.q;
/* spring-gauge: a known mass to the weight it hangs with, 9.8 N a kilogram */
T('12·meas4.weight','12·meas4','kilograms','newtons','the spring-gauge technique',
  q=>OK_r12meas4(qm(q.v,Q(49,5)),'newtons')&&F_r12meas4(q.v)<=100?{}:null,
  ()=>'that is a known mass hung on a spring force gauge to check it, and a mass of m kilograms hangs with a weight of m times 9.8 newtons: find the pull the gauge should read, in newtons',
  (p,x)=>qm(x,Q(49,5)),
  (p,x)=>V_r12meas4(qm(x,Q(49,5)),'newtons',[[x,'the kilograms are read as newtons'],[qd(x,Q(49,5)),'the mass is divided by 9.8'],[qm(x,Q(98)),'9.8 is read a place out'],[qm(x,Q(49,50)),'9.8 is read a place out the other way']]));
/* stretch-gauge: a bridge's supply to its output, the gauges' share of change (twice the stretch share) × the supply */
T('12·meas4.bridge','12·meas4','volts','millivolts','the stretch-gauge technique',
  q=>{ if(F_r12meas4(q.v)>24) return null; const s=pk([[1000,'one part in a thousand'],[2000,'one part in two thousand'],[500,'one part in five hundred']].filter(s=>OK_r12meas4(qm(q.v,Q(2000,s[0])),'millivolts'))); return s?{s:s[0],w:s[1]}:null; },
  p=>'that is the supply across a bridge of four stretch gauges wired as two crossed dividers on a bar that stretches '+p.w+' at full load; each gauge changes by twice the stretch share, and the output is that share of change times the supply: find the output at full load, in millivolts',
  (p,x)=>qm(x,Q(2000,p.s)),
  (p,x)=>V_r12meas4(qm(x,Q(2000,p.s)),'millivolts',[[qm(x,Q(1000,p.s)),'the factor of 2 is left out'],[qm(x,Q(4000,p.s)),'both middles’ moves are counted twice'],[qm(x,Q(500,p.s)),'only one divider is taken to move'],[qm(x,Q(2,p.s)),'the output is left in volts']]));
/* click-wrench: a wanted turning effect at the nut to the setting with an extension in line, × L/(L + E) */
T('12·meas4.set','12·meas4','newton metres of turning push','newton metres of turning push','the click-wrench technique',
  q=>{ const m=pk([['0.40','0.10',4,5],['0.30','0.10',3,4],['0.50','0.10',5,6],['0.40','0.20',2,3]].filter(m=>OK_r12meas4(qm(q.v,Q(m[2],m[3])),'newton metres of turning push'))); return m?{L:m[0],E:m[1],a:m[2],b:m[3]}:null; },
  p=>'that is the turning effect wanted at a wheel nut, reached with a torque wrench '+p.L+' m from its drive to its marked grip and an extension '+p.E+' m long in line; the hand is further from the nut than the wrench knows: find the setting on the wrench, in newton metres',
  (p,x)=>qm(x,Q(p.a,p.b)),
  (p,x)=>V_r12meas4(qm(x,Q(p.a,p.b)),'newton metres of turning push',[[qm(x,Q(p.b,p.a)),'the ratio is turned over, so the nut gets more than wanted'],[x,'the setting is left as the wanted value'],[qm(x,Q(p.b-p.a,p.b)),'the extension’s share is given'],[qm(x,Q(2*p.a-p.b,p.a)),'the extension is taken off the length instead of added']]));
/* click-wrench: the setting to the pull at the marked grip at which it clicks, T over L */
T('12·meas4.pull','12·meas4','newton metres of turning push','newtons','the click-wrench technique',
  q=>{ const m=pk([['0.30',Q(10,3)],['0.40',Q(5,2)],['0.50',Q(2)]].filter(m=>OK_r12meas4(qm(q.v,m[1]),'newtons'))); return m?{L:m[0],k:m[1]}:null; },
  p=>'that is the setting of a click torque wrench '+p.L+' m from its drive to its marked grip, pulled square to the bar at the grip; the turning effect is the pull times its distance from the nut: find the pull at which it clicks, in newtons',
  (p,x)=>qm(x,p.k),
  (p,x)=>V_r12meas4(qm(x,p.k),'newtons',[[qd(x,p.k),'the setting is multiplied by the length'],[x,'the turning effect is taken as the pull'],[qm(x,qm(p.k,Q(1,100))),'the length is taken in centimetres'],[qm(x,qm(p.k,Q(1,2))),'the pull is shared between two hands']]));
/* shaft: a shaft's speed to its turning effect from the lag between two toothed wheels: degrees a second × delay, 1000 kN m for each 0.30° */
T('12·meas4.shaft','12·meas4','turns a minute','kilonewton metres of turning','the shaft technique',
  q=>{ if(F_r12meas4(q.v)>600) return null; const t=pk([[250,5],[100,2],[200,4],[500,10]].filter(t=>OK_r12meas4(qm(q.v,Q(t[1])),'kilonewton metres of turning'))); return t?{t:t[0],k:t[1]}:null; },
  p=>'that is the speed of a ship’s propeller shaft with two toothed wheels some metres apart on it, and under load the far wheel’s clicks come '+p.t+' microseconds late; the lag in degrees is that time times the degrees the shaft turns each second, its turns a minute over 60 times 360, and each 0.30 degree of lag is 1000 kN m: find the turning effect, in kilonewton metres',
  (p,x)=>qm(x,Q(p.k)),
  (p,x)=>V_r12meas4(qm(x,Q(p.k)),'kilonewton metres of turning',[[qm(x,Q(60*p.k)),'the turns a minute are taken as turns a second'],[qm(x,Q(p.k,360)),'the turns are not turned into degrees'],[qm(x,Q(p.k,10)),'the 0.30 degree is read as 3 degrees'],[qm(x,Q(10*p.k)),'the microseconds are read a place out']]));
//@src
S('12·meas4.s_mass','12·meas4','kilograms','a known mass',()=>{ const n=pk([1,2,5,10,20]), w=pk(WHO); return {v:Q(n),story:w+' takes a known mass from the box of check masses at '+AT()+': '+n+' kg.'}; });
S('12·meas4.s_nut','12·meas4','newton metres of turning push','a wheel nut',()=>{ const n=pk([80,100,110,120,140]), w=pk(WHO); return {v:Q(n),story:w+' reads in a car’s handbook at '+AT()+' that its wheel nuts take a turning effect of '+n+' newton metres.'}; });
