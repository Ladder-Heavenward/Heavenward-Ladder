/* 12·aero3 How Long a Runway, and How Fast a Climb? (aircraft, rung 12). Techniques: ground-run, weight-and-run, spare-power, ceiling,
   density-height. Numbers only from the page: 1500 N on 1000 kg, 1.5 m/s each second, lift-off 30 m/s, run 300 m; headwind 10 m/s, tailwind
   5 m/s; landing at 25 m/s slowing 2.5 m/s each second, 125 m; a tenth heavier: take-off × 1.21, landing × 1.1; 10,000 N, spare 40 kW,
   climb 4.0 m/s, slope over 25 to 45 m/s; climb 4.0 near the sea, 2.4 at 2000 m, lost 0.8 m/s each 1000 m, top 5000 m, book ceiling at
   0.5 m/s; pilots' rule 120 ft a degree above standard (7 °C at 4000 ft, 15 °C at the sea). The gas-law density and the table read
   between rows need four-figure decimals, so the density-height link is the pilots' rule only. */
//@nl
const W_r12aero3=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=typeof v==='number'?Q(v):v; if(!q||!sm(q)||!(q.p>0)||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
/* ceiling: the book ceiling, where the straight line of climb rate falls to half a metre a second */
nl('12·aero3.book',{cite:'the ceiling technique',mk:()=>({d:pick([Q(4,5),Q(1),Q(1,2),Q(2,5)])}),
  say:(p,x,nm)=>'a plane climbs at '+nm+' m/s near the sea, and its climb rate falls along a straight line by '+qs(p.d)+' m/s for each 1000 m of height; the book ceiling is where it falls to 1/2 m/s: give that height in kilometres',
  f:(x,p)=>qpos(x)&&qlt(Q(1,2),x)&&qlt(x,Q(11))?qd(qsub(x,Q(1,2)),p.d):null,
  w:(x,p)=>W_r12aero3(qd(qsub(x,Q(1,2)),p.d),[['the top height, where the climb reaches nothing, is given',qd(x,p.d)],['the rate lost each 1000 m is multiplied, not divided',qm(qsub(x,Q(1,2)),p.d)],['the 1/2 m/s is added, not taken off',qd(qa(x,Q(1,2)),p.d)]]),
  ln:(x,p,r)=>'('+qs(x)+' − 1/2) ÷ '+qs(p.d)+' = '+r});
/* density-height: the pilots' rule, about 120 ft added to the pressure height for each degree above the standard temperature */
nl('12·aero3.hot',{cite:'the density-height technique',mk:()=>pick([{h:'the sea',s:15},{h:'2000 ft',s:11},{h:'4000 ft',s:7},{h:'6000 ft',s:3}]),
  say:(p,x,nm)=>'a field’s pressure height is '+p.h+', where the standard air is at '+p.s+' °C, and the thermometer reads '+nm+' °C; by the pilots’ rule, add about 120 ft for each degree above standard: give the feet to add to the pressure height',
  f:(x,p)=>{ const t=wh(x); return t!==null&&t>p.s&&t-p.s<=8?Q(120*(t-p.s)):null; },
  w:(x,p)=>{ const t=wh(x); return W_r12aero3(Q(120*(t-p.s)),[['the whole reading is used, not the part above standard',120*t],['the 30 ft a hectopascal of the altimeter rule is used for each degree',30*(t-p.s)],['the rule is read as 12 ft a degree',12*(t-p.s)],['the standard temperature is added, not taken off',120*(t+p.s)]]); },
  ln:(x,p,r)=>'120 × ('+qs(x)+' − '+p.s+') = '+r});
sd('12·aero3.temps','12·aero3','climb rates in m/s and field temperatures in °C',()=>pick([pick([2,3,4,Q(7,2),Q(9,2),5,6]),pick([16,18,20,21,22,9,10,12,13,14])]));
//@st
const SI_r12aero3=(v,pe,lo,hi)=>{ if(!v||!(v.p>0)) return false; for(const E of [-9,-6,-3,0,3,6,9]){ if(E<(lo==null?-9:lo)||E>(hi==null?9:hi)) continue; const k=pe-E+1; let n=v.p, d=v.q; if(k>=0) n=n*Math.pow(10,k); else d=d*Math.pow(10,-k); if(n%d!==0) continue; const t=n/d; if(t>=10&&t<10000) return true; } return false; };
const OK_r12aero3=(v,si)=>!!v&&v.p>0&&v.q>=1&&(si?SI_r12aero3(v,...si)&&v.q<=100000:v.q<=12&&v.p<=60000);
const V_r12aero3=(r,c,si)=>{ const o=[]; for(const [v,why] of c){ if(!OK_r12aero3(v,si)||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
const M_r12aero3=[0,-9,3];
/* ground-run: the lift-off speed through the air to the ground run, (speed less headwind) squared over twice the rate */
const F_r12aero3_run=(p,x)=>{ const g=qa(x,Q(-p.h)); return qd(qm(g,g),qm(Q(2),p.k)); },
  W_r12aero3_run=(p,x)=>{ const g=qa(x,Q(-p.h)), two=qm(Q(2),p.k); return V_r12aero3(F_r12aero3_run(p,x),(p.h?[[qa(qd(qm(x,x),two),qd(Q(-p.h*p.h*Math.sign(p.h)),two)),'the wind is taken off after squaring, not before'],[qd(qm(x,x),two),'the wind is left out']]:[])
    .concat([[qd(qm(g,g),p.k),'twice the rate is not put under the speed squared, only the rate'],[qd(g,two),'the speed is not squared'],[qd(qm(qm(g,g),p.k),Q(2)),'the rate is put on top']]),M_r12aero3); };
T('12·aero3.run','12·aero3','metres a second','metres','the ground-run technique',
  (q,c)=>{ if(!(q.v.p>0)||q.v.p>60*q.v.q) return null; const cs=[]; [Q(3,2),Q(2),Q(5,2),Q(3)].forEach(k=>[0,0,5,10,-5].forEach(h=>{ const p={k,h}; if(qf(qa(q.v,Q(-h)))>=10&&OK_r12aero3(F_r12aero3_run(p,q.v),M_r12aero3)&&W_r12aero3_run(p,q.v).length>=2) cs.push(p); })); return cs.length?pk(cs):null; },
  p=>'that is the speed through the air at which a light plane’s wing can lift it; it speeds up from rest along the runway at a steady '+qs(p.k)+' m/s each second, '+(p.h>0?'into a headwind of '+p.h+' m/s, which comes off the speed before it is squared':p.h<0?'with a wind of '+(-p.h)+' m/s from behind, which goes on the speed before it is squared':'in still air')+', and the run is the speed over the ground squared over twice the rate: find the ground run in metres',
  F_r12aero3_run,W_r12aero3_run);
/* ground-run: a steady rate of speeding up (or slowing) to the run, the speed squared over twice the rate */
const F_r12aero3_roll=(p,x)=>qd(Q(p.v*p.v),qm(Q(2),x)),
  W_r12aero3_roll=(p,x)=>V_r12aero3(F_r12aero3_roll(p,x),[[qd(Q(p.v*p.v),x),'the 2 under the speed squared is left out'],[qd(Q(p.v),x),'the time to reach the speed is given, not the distance'],[qd(qm(Q(p.v*p.v),x),Q(2)),'the rate is put on top'],[qd(Q(p.v),qm(Q(2),x)),'the speed is not squared']],M_r12aero3);
T('12·aero3.roll','12·aero3','metres a second gained each second','metres','the ground-run technique',
  (q,c)=>{ if(!(q.v.p>0)||q.v.p>10*q.v.q) return null; const cs=[[25,0],[30,1],[35,1],[40,1],[25,0],[20,0]].map(([v,up])=>({v,up})).filter(p=>OK_r12aero3(F_r12aero3_roll(p,q.v),M_r12aero3)&&W_r12aero3_roll(p,q.v).length>=2); return cs.length?pk(cs):null; },
  p=>p.up?'that is how fast a plane gains speed along the runway, steadily, from rest in still air until it reaches its lift-off speed of '+p.v+' m/s; the run is the speed squared over twice the rate: find the ground run in metres'
    :'that is how fast a plane slows on the runway, steadily, after its wheels touch at '+p.v+' m/s in still air; slowing is speeding up run backwards, so the run is the speed squared over twice the rate: find the run after touchdown in metres',
  F_r12aero3_roll,W_r12aero3_roll);
/* weight-and-run: a book run to the run at another weight, the weight ratio squared on take-off and once on landing */
T('12·aero3.heavy','12·aero3','metres','metres','the weight-and-run technique',
  q=>{ const cs=[]; [Q(11,10),Q(6,5),Q(9,10),Q(5,4),Q(4,5)].forEach(r=>[true,false].forEach(up=>{ const p={r,up}, R=qm(q.v,up?qm(r,r):r); if(qf(q.v)>=50&&qf(q.v)<=2000&&OK_r12aero3(R,M_r12aero3)) cs.push(p); })); return cs.length?pk(cs):null; },
  p=>'that is the '+(p.up?'take-off ground run':'ground run after touchdown')+' a plane’s book gives at its book weight; loaded to '+qs(p.r)+' of that weight, its '+(p.up?'lift-off':'touchdown')+' speed squared grows with the weight, '+(p.up?'and the same push gains speed more slowly':'while the brakes grip in step with the weight, so the slowing rate stays')+': find the new run in metres',
  (p,x)=>qm(x,p.up?qm(p.r,p.r):p.r),
  (p,x)=>V_r12aero3(qm(x,p.up?qm(p.r,p.r):p.r),p.up?[[qm(x,p.r),'only the speed squared is grown; the slower speeding up is forgotten'],[qm(x,qm(p.r,qm(p.r,p.r))),'the weight ratio is cubed'],[qd(x,qm(p.r,p.r)),'the ratio is turned over']]
    :[[qm(x,qm(p.r,p.r)),'the landing is treated as a take-off, the ratio squared'],[x,'the run is taken not to change'],[qd(x,p.r),'the ratio is turned over']],M_r12aero3));
/* spare-power: spare kilowatts to the climb rate, spare power over weight */
const F_r12aero3_climb=(p,x)=>qd(qm(x,Q(1000)),Q(p.W)),
  W_r12aero3_climb=(p,x)=>V_r12aero3(F_r12aero3_climb(p,x),[[qd(x,Q(p.W)),'the kilowatts are not turned into watts'],[qd(qm(x,Q(10000)),Q(p.W)),'the weight in newtons is turned into kilograms, taking g as 10, and the kilograms used in its place'],[qd(Q(p.W),qm(x,Q(1000))),'the power and the weight are turned over'],[qd(qm(x,Q(1000)),Q(p.W+1000*p.W/10)),'a tenth is added to the weight']],M_r12aero3);
T('12·aero3.climb','12·aero3','kilowatts','metres a second','the spare-power technique',
  q=>{ const W=pk([8000,9000,10000,12000,15000].filter(W=>{ const p={W}, r=F_r12aero3_climb(p,q.v); return OK_r12aero3(r,M_r12aero3)&&qf(r)<=12&&W_r12aero3_climb(p,q.v).length>=2; })); return W?{W}:null; },
  p=>'that is a light plane’s spare power: what its propeller gives less what level flight takes; the plane weighs '+p.W.toLocaleString('en-US')+' N, and lifting a weight at a rate takes the weight times the rate in watts: find its climb rate in metres a second',
  F_r12aero3_climb,W_r12aero3_climb);
SING['percent']='percent';
/* spare-power: the climb rate to the climb's slope, rate over forward speed */
T('12·aero3.slope','12·aero3','metres a second','percent','the spare-power technique',
  q=>{ if(!(q.v.p>0)||q.v.p>12*q.v.q) return null; const V=pk([25,30,35,40,45,50].filter(V=>OK_r12aero3(qd(qm(q.v,Q(100)),Q(V))))); return V?{V}:null; },
  p=>'that is a plane’s climb rate, the height it gains each second, flying at '+p.V+' m/s; the climb’s slope is its rise over its run, the climb rate over the speed: find the slope in percent',
  (p,x)=>qd(qm(x,Q(100)),Q(p.V)),
  (p,x)=>V_r12aero3(qd(qm(x,Q(100)),Q(p.V)),[[qd(x,Q(p.V)),'the ratio is not made a percent'],[qd(Q(100*p.V),x),'the speed is put over the climb rate'],[x,'the climb rate is read as the slope'],[qd(qm(x,Q(100)),Q(p.V+10)),'the speed of the fastest climb is used, not the speed flown']]));
/* ceiling: the climb rate near the sea to the top height, where the straight line reaches nothing */
const F_r12aero3_top=(p,x)=>qd(qm(x,Q(1000)),p.d),
  W_r12aero3_top=(p,x)=>V_r12aero3(F_r12aero3_top(p,x),[[qd(x,p.d),'the 1000 m the loss is counted over is forgotten'],[qd(qm(qa(x,Q(-1,2)),Q(1000)),p.d),'the book ceiling is given, where the climb falls to 1/2 m/s'],[qm(qm(x,Q(1000)),p.d),'the rate lost is multiplied, not divided'],[qd(qm(p.d,Q(1000)),x),'the ratio is turned over']],M_r12aero3);
T('12·aero3.top','12·aero3','metres a second','metres','the ceiling technique',
  q=>{ if(!(q.v.p>q.v.q)||q.v.p>10*q.v.q) return null; const d=pk([Q(4,5),Q(1),Q(1,2),Q(2,5),Q(3,5)].filter(d=>{ const p={d}; return OK_r12aero3(F_r12aero3_top(p,q.v),M_r12aero3)&&W_r12aero3_top(p,q.v).length>=2; })); return d?{d}:null; },
  p=>'that is a plane’s climb rate near the sea; measured at two heights, it falls along a straight line by '+qs(p.d)+' m/s for each 1000 m of height: find the top height, where the line reaches nothing, in metres',
  F_r12aero3_top,W_r12aero3_top);
//@src
S('12·aero3.s_spare','12·aero3','kilowatts','a plane’s spare power',()=>{ const n=pk([18,24,30,36,40,45,48]), w=pk(WHO); return {v:Q(n),story:w+' reads a light plane’s book at '+AT()+': at its best speed the propeller gives '+n+' kilowatts more than level flight takes.'}; });
S('12·aero3.s_lift','12·aero3','metres a second','a plane’s lift-off speed',()=>{ const n=pk([20,25,30,35,40]), w=pk(WHO); return {v:Q(n),story:w+' reads a light plane’s book at '+AT()+': its wing can carry it once it moves through the air at '+n+' metres a second.'}; });
