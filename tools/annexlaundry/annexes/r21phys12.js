/* 21·phys12 How Hard Can a Vehicle Turn, Brake or Climb? (mechanics, rung 21). Techniques: climbing-rate, three-part, oil-drive,
   lift, ride-up, wall. Numbers only from the page: power on height m g y′, g = 9.8, rider and bike 72 kg; road rising 8 m in each
   100 m along it (sine 0.08); a train's drag 30 + 0.6v + 0.05v² kN; a grade of 1 in 200 on a 2000 t train (98 kN); converter chart
   (speed ratio 0.2 to 0.9, turning-effect ratio 1.9 to 1.0), turning effect as n²; a front lifts at g d/h; the ride-up balance
   ½ρv² = p, tests a quarter higher, twice the speed for four times the pressure; the wall's least speed √(gr/μ), grip 0.8 (and 0.5 as a case).
   Tyre pressures and wall radii are chosen so the roots come out exact; a 90 kg rider and slopes of sine 1/20 and 1/10 are cases.
   No link: the slope form of the lift, g(d cos θ/h − sin θ), gives no clean card with g = 9.8 at any exact angle; the wall's lean
   tan φ = gr/v² is a word answer of an angle; the three-part fit from three readings is a pair of equations, not a step. */
//@nl
const W3_r21phys12=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isInteger(v)?Q(v):null):v; if(!q||!(q.p>0)||!(q.q>=1)||q.q>12||q.p>999||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
const ok_r21phys12=v=>!!v&&v.p>0&&v.q>=1&&v.q<=12&&v.p<=999, ps_r21phys12=x=>!!x&&x.p>0&&x.q>=1;
/* oil-drive: a converter passes the speed ratio times the turning-effect ratio of the power */
nl('21·phys12.conv',{cite:'the oil-drive technique',mk:()=>pick([{s:Q(1,5)},{s:Q(2,5)},{s:Q(3,5)},{s:Q(4,5)}]),
  say:(p,x,nm)=>'a converter’s turbine turns at '+qs(p.s)+' of its pump’s rate, and its turning effect out is '+nm+' times the turning effect in; give the share of the power it passes',
  f:(x,p)=>{ if(!ps_r21phys12(x)||x.p>3*x.q) return null; const r=qm(x,p.s); return ok_r21phys12(r)&&qlt(r,Q(1))?r:null; },
  w:(x,p)=>W3_r21phys12(qm(x,p.s),[['the coupling rule, the speed ratio alone, is used',p.s],['the turning-effect ratio is taken as the share',x],['the speed ratio is divided by the turning-effect ratio',qd(p.s,x)]]),
  ln:(x,p,r)=>'share = speed ratio × turning-effect ratio = '+qs(p.s)+' × '+qs(x)+' = '+r});
/* lift: on the level the front lifts at a = g d/h */
nl('21·phys12.lift',{cite:'the lift technique',mk:()=>pick([{w:'ahead of the back tyre’s contact',k:'speeding up',e:'front'},{w:'behind the front tyre’s contact',k:'braking',e:'back'}]),
  say:(p,x,nm)=>'a two-wheeler on level road has its mass centre '+nm+' times as far '+p.w+' as it is high; give the '+p.k+', in metres a second each second, at which its '+p.e+' wheel lifts, g = 9.8',
  f:x=>{ if(!ps_r21phys12(x)||x.p>3*x.q) return null; const r=qm(x,Q(49,5)); return ok_r21phys12(r)?r:null; },
  w:x=>W3_r21phys12(qm(x,Q(49,5)),[['the ratio is turned over, height over distance',qd(Q(49,5),x)],['g is left out',x],['g is shared between the two tyres',qm(x,Q(49,10))]]),
  ln:(x,p,r)=>'a = g d/h = 9.8 × '+qs(x)+' = '+r});
/* ride-up: the speed goes as the root of the pressure */
nl('21·phys12.ridesq',{cite:'the ride-up technique',mk:()=>pick([{k:4,r:Q(2),ks:'four times'},{k:9,r:Q(3),ks:'nine times'},{k:'1/4',r:Q(1,2),ks:'a quarter of'}]),
  say:(p,x,nm)=>'a tyre rides up on standing water at '+nm+' metres a second; its pressure is made '+p.ks+' what it was, the water the same: give the new ride-up speed in metres a second',
  f:(x,p)=>{ if(!ps_r21phys12(x)) return null; const r=qm(x,p.r); return ok_r21phys12(r)?r:null; },
  w:(x,p)=>W3_r21phys12(qm(x,p.r),[['the speed is taken to go as the pressure',qm(x,qm(p.r,p.r))],['the speed is taken not to depend on the pressure',x],['the root is turned over',qd(x,p.r)]]),
  ln:(x,p,r)=>'speed goes as √p: '+qs(x)+' × √('+p.k+') = '+r});
sd('21·phys12.counts','21·phys12','ratios and speeds',()=>pick([pick([Q(1,2),Q(3,4),Q(13,14),Q(15,14),Q(1),Q(5,4)]),pick([Q(19,10),Q(8,5),Q(13,10),Q(21,20)]),pick([20,30,40,50,60])]));
//@st
const OK_r21phys12=(v,u)=>{ if(!v||!(v.p>0)||!(v.q>=1)||!Number.isInteger(v.p)) return false; const B={joules:[-9,9],watts:[-9,9],volts:[-9,9],amps:[-9,9],newtons:[-6,9],pascals:[-3,9],hertz:[0,9],ohms:[-3,9],metres:[-9,3],grams:[-6,3],seconds:[-9,0],litres:[-3,0]};
  const w0=String(u).split(' ')[0], T=BigInt(10);
  for(const [w,e] of [['giga',9],['mega',6],['kilo',3],['milli',-3],['micro',-6],['nano',-9],['',0]]){ if(!w0.startsWith(w)) continue; const b=w0.slice(w.length); if(!B[b]) continue; const [lo,hi]=B[b];
    for(const E of [-9,-6,-3,0,3,6,9]){ if(E<lo||E>hi) continue; const k=e-E+1; let n=BigInt(v.p), d=BigInt(v.q); if(k>=0) n*=T**BigInt(k); else d*=T**BigInt(-k); if(n%d!==BigInt(0)) continue; const t=n/d; if(t>=BigInt(10)&&t<BigInt(10000)) return true; } return false; }
  return v.q<=12&&v.p<=60000; };
const V_r21phys12=(r,u,c)=>{ const o=[]; for(const [v,why] of c){ if(!v||!OK_r21phys12(v,u)||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
const F_r21phys12=a=>a.p/a.q, isq_r21phys12=n=>{ if(!Number.isInteger(n)||n<0) return null; const r=Math.round(Math.sqrt(n)); return r*r===n?r:null; };
const rt_r21phys12=v=>{ if(!v||!(v.p>=0)) return null; const a=isq_r21phys12(v.p), b=isq_r21phys12(v.q); return a!=null&&b!=null?Q(a,b):null; };
/* every station checks its answer shows cleanly and that three distinct slips survive */
const T_r21phys12=(id,i,o,cite,mk,say,f,w,ex)=>T(id,'21·phys12',i,o,cite,mk.length>1?(q,c)=>{ if(!q||!q.v||!(q.v.p>0)) return null; const p=mk(q,c); return p&&OK_r21phys12(f(p,q.v),o)&&w(p,q.v).length>=3?p:null; }:q=>{ if(!q||!q.v||!(q.v.p>0)) return null; const p=mk(q); return p&&OK_r21phys12(f(p,q.v),o)&&w(p,q.v).length>=3?p:null; },say,f,w,ex);
/* climbing-rate: the height gained in an hour to the power spent on height, m g y′, y′ the height over 3600 */
T_r21phys12('21·phys12.climb','metres','watts','the climbing-rate technique',
  q=>{ const m=pk([72,90].filter(m=>OK_r21phys12(qm(q.v,Q(m*49,5*3600)),'watts')&&F_r21phys12(q.v)>=50&&F_r21phys12(q.v)<=3000)); return m?{m}:null; },
  p=>'that is the height a rider and bike of '+p.m+' kg gain in one hour of steady climbing; the power spent on height is m g times the height gained each second, g = 9.8: find it in watts',
  (p,x)=>qm(x,Q(p.m*49,5*3600)),
  (p,x)=>V_r21phys12(qm(x,Q(p.m*49,5*3600)),'watts',[[qm(x,Q(p.m,3600)),'g is left out'],[qm(x,Q(49,5*3600)),'the power for each kilogram is given, not for the whole'],[qm(x,Q(p.m,360)),'g is taken as 100, a slip of a nought'],[qm(x,Q(p.m*49,5*1000)),'an hour is taken as 1000 seconds']]));
/* climbing-rate: the height rate to the speed along the road, over the sine of the slope */
T_r21phys12('21·phys12.road','metres a second','metres a second','the climbing-rate technique',
  q=>{ const c=pk([[8,Q(2,25)],[5,Q(1,20)],[10,Q(1,10)]].filter(([n,s])=>OK_r21phys12(qd(q.v,s),'metres a second')&&F_r21phys12(qd(q.v,s))<=30)); return c?{n:c[0],s:c[1]}:null; },
  p=>'that is how fast a rider gains height on a road that rises '+p.n+' m for every 100 m along it, so the sine of its slope is '+qs(p.s)+'; the height rate is the up part of the speed along the road: find that speed in metres a second',
  (p,x)=>qd(x,p.s),
  (p,x)=>V_r21phys12(qd(x,p.s),'metres a second',[[qm(x,p.s),'the height rate is multiplied by the sine'],[x,'the height rate is taken as the road speed'],[qm(x,Q(100)),'the rise is taken as 1 in 100 whatever the road']]));
/* three-part: a freight train's drag 30 + 0.6v + 0.05v² kilonewtons at a speed v */
T_r21phys12('21·phys12.drag','metres a second','kilonewtons','the three-part technique',
  (q,c)=>q.v.q<=2&&F_r21phys12(q.v)>=2&&F_r21phys12(q.v)<=40?{}:null,
  ()=>'that is the speed of a 2000 t freight train on level track whose drag, fitted from coasting at three speeds, is 30 + 0.6v + 0.05v² kilonewtons: find its drag in kilonewtons',
  (p,x)=>qa(Q(30),qa(qm(x,Q(3,5)),qm(qm(x,x),Q(1,20)))),
  (p,x)=>V_r21phys12(qa(Q(30),qa(qm(x,Q(3,5)),qm(qm(x,x),Q(1,20)))),'kilonewtons',[[qa(Q(30),qm(qm(x,x),Q(1,20))),'the part in proportion to the speed is left out, as for a car'],[qa(qm(x,Q(3,5)),qm(qm(x,x),Q(1,20))),'the steady part is left out'],[qa(Q(30),qa(qm(x,Q(3,5)),qm(x,Q(1,20)))),'the last part is not squared']]));
/* three-part: a train's weight to the part of it along a grade of 1 in n */
T_r21phys12('21·phys12.grade','kilonewtons','kilonewtons of pull','the three-part technique',
  q=>{ const n=pk([100,200,400].filter(n=>OK_r21phys12(qd(q.v,Q(n)),'kilonewtons of pull')&&F_r21phys12(q.v)>=100)); return n?{n}:null; },
  p=>'that is the weight of a train on a grade that rises 1 in '+p.n+', so the sine of its slope is 1/'+p.n+'; the weight’s part along the grade is W sin θ, and the engines must pull that on top of the drag: find that part in kilonewtons',
  (p,x)=>qd(x,Q(p.n)),
  (p,x)=>V_r21phys12(qd(x,Q(p.n)),'kilonewtons of pull',[[qd(x,Q(2*p.n)),'the rise is halved, as if shared between two ends'],[qd(x,Q(p.n/10)),'the grade is read as a rise in each '+(p.n/10)+', a slip of a nought'],[qd(x,Q(p.n/2)),'the grade is doubled']]));
SING['kilonewtons of pull']='kilonewton of pull';
/* oil-drive: a pump's turning effect goes as the turning rate squared */
T_r21phys12('21·phys12.pump','newton metres of turning push','newton metres of turning push','the oil-drive technique',
  q=>{ const c=pk([[Q(2),'twice'],[Q(3,2),'one and a half times'],[Q(1,2),'half']].filter(([k])=>OK_r21phys12(qm(q.v,qm(k,k)),'newton metres of turning push'))); return c?{k:c[0],ks:c[1]}:null; },
  p=>'that is the turning effect an oil coupling’s pump takes at one engine speed and a fixed slip; at '+p.ks+' the engine speed its power goes as the speed cubed, so its turning effect as the speed squared: find the new turning effect in newton metres',
  (p,x)=>qm(x,qm(p.k,p.k)),
  (p,x)=>V_r21phys12(qm(x,qm(p.k,p.k)),'newton metres of turning push',[[qm(x,qm(p.k,qm(p.k,p.k))),'the power’s cube is used for the turning effect'],[qm(x,p.k),'the turning effect is taken to go as the speed'],[x,'the turning effect is taken to stay the same, as through the oil']]));
/* ride-up: the tyre's pressure to the speed at which it lifts onto water, ½ρv² = p and tests a quarter higher */
T_r21phys12('21·phys12.ride','kilopascals','metres a second','the ride-up technique',
  (q,c)=>{ const v=rt_r21phys12(qm(q.v,Q(2))); return v&&v.q===1&&v.p>=10&&v.p<=90?{v}:null; },
  ()=>'that is the pressure in a tyre rolling onto standing water; it rides up near where the water’s push ½ρv² matches the pressure, ρ = 1000 kg a cubic metre, and tests put the speed a quarter higher than that balance: find the tested ride-up speed in metres a second',
  (p,x)=>qm(p.v,Q(5,4)),
  (p,x)=>V_r21phys12(qm(p.v,Q(5,4)),'metres a second',[[p.v,'the plain balance is given, without the tests’ quarter'],[rt_r21phys12(x)?qm(rt_r21phys12(x),Q(5,4)):null,'the half in the push is left out'],[qm(p.v,Q(4,5)),'the quarter is taken off, not added'],[qm(p.v,Q(3,4)),'a quarter is taken off the balance']]));
/* wall: the drum's radius to the least speed, √(g r/μ) */
T_r21phys12('21·phys12.wall','metres','metres a second','the wall technique',
  (q,c)=>{ const m=pk([[Q(4,5),'0.8'],[Q(1,2),'0.5']].filter(([u])=>{ const v=rt_r21phys12(qd(qm(q.v,Q(49,5)),u)); return v&&F_r21phys12(q.v)<=50; })); if(!m) return null; return {u:m[0],us:m[1],v:rt_r21phys12(qd(qm(q.v,Q(49,5)),m[0]))}; },
  p=>'that is the radius of an upright wooden drum a rider goes round on its inside wall; the tyres grip the wall with a share of '+p.us+' of its press, which must hold the weight, so the least speed is √(g r/μ), g = 9.8: find it in metres a second',
  (p,x)=>p.v,
  (p,x)=>V_r21phys12(p.v,'metres a second',[[rt_r21phys12(qm(qm(x,Q(49,5)),p.u)),'the grip share is multiplied, not divided'],[rt_r21phys12(qm(x,Q(49,5))),'the grip share is left out'],[qd(qm(x,Q(49,5)),p.u),'the root is left off'],[qm(p.v,Q(2)),'the drum’s width is used for its radius']]));
//@src
S('21·phys12.s_tyre','21·phys12','kilopascals','a tyre’s pressure',()=>{ const n=pk([200,450,800,1250,1800]), w=pk(WHO); return {v:Q(n),story:w+' reads the pressure of a tyre at '+AT()+': '+n.toLocaleString('en-US')+' kilopascals.'}; });
S('21·phys12.s_climb','21·phys12','metres','an hour up a pass',()=>{ const n=pk([500,750,1000,1250,1500]), w=pk(WHO); return {v:Q(n),story:w+' rides a bicycle up a mountain pass near '+AT()+' and gains '+n.toLocaleString('en-US')+' m of height in an hour.'}; });
