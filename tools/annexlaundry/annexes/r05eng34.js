/* 5·eng34 How Is a Magnet Switched On and Off? (engineering, rung 5). Techniques: coil-grip, plunger, safe-state, turning-grip.
   Numbers only from the page: 500 turns × 20 A = 1000 turns × 10 A = 10,000 ampere-turns; a 4 kW lifting magnet held a quarter of
   an hour uses 1 kWh; pull goes with the square of push over gap (4 mm 1 N, 2 mm 4 N, 1 mm 16 N; a quarter of the current 64 N
   to 4 N); a 1 kWh battery on a 4 kW magnet lasts a quarter of an hour. Other turns, times and powers are stated cases.
   New unit: ampere-turns (a coil's push); it leads out again to amps by the coil-grip trade.
   No link: the turning-grip technique adds and cancels two equal fields (1 + 1, 1 − 1), nothing to carry along a walk. */
//@st
const V_r05eng34=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!v||!(v.p>0)||v.p>99999||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
SING['ampere-turns']='ampere-turn';
/* coil-grip: amps to ampere-turns, turns times current */
T('5·eng34.push','5·eng34','amps','ampere-turns','the coil-grip technique',
  (q,c)=>{ if(!(q.v.p>0)) return null; const N=pk([20,50,100,200,250,500,1000].filter(N=>nice(qm(q.v,Q(N)))&&qf(q.v)*N<=60000)); return N?{N}:null; },
  p=>'that is the current through a coil of '+p.N.toLocaleString('en-US')+' turns, and a coil’s push is its turns times its current: find the push in ampere-turns',
  (p,x)=>qm(x,Q(p.N)),
  (p,x)=>V_r05eng34(qm(x,Q(p.N)),[[x,'the current alone is taken as the push'],[Q(p.N),'the turns alone are taken as the push'],[qa(x,Q(p.N)),'the turns and the current are added'],[qd(Q(p.N),x),'the turns are divided by the current']]));
/* coil-grip: ampere-turns to amps, turns and current trading in inverse proportion for the same push */
T('5·eng34.trade','5·eng34','ampere-turns','amps','the coil-grip technique',
  (q,c)=>{ if(!(q.v.p>0)) return null; const N=pk([20,50,100,200,250,500,1000,2000].filter(N=>nice(qd(q.v,Q(N)))&&qf(q.v)/N>=0.1&&qf(q.v)/N<=100)); return N?{N}:null; },
  p=>'that is the push a coil must give, and it is to be wound with '+p.N.toLocaleString('en-US')+' turns; turns and current trade in inverse proportion for the same push: find the current in amps',
  (p,x)=>qd(x,Q(p.N)),
  (p,x)=>V_r05eng34(qd(x,Q(p.N)),[[qm(x,Q(p.N)),'the push is multiplied by the turns'],[x,'the push is taken as the current'],[qd(Q(p.N),x),'the turns are put over the push']]));
/* coil-grip: kilowatts drawn while holding to kilowatt-hours spent, power times time */
T('5·eng34.hold','5·eng34','kilowatts','kilowatt-hours','the coil-grip technique',
  (q,c)=>{ if(!(q.v.p>0)) return null; if(qf(q.v)>1000) return null; const t=pk([[Q(1,4),'a quarter of an hour',15],[Q(1,2),'half an hour',30],[Q(3,4),'three quarters of an hour',45],[Q(2),'two hours',120],[Q(3),'three hours',180]].filter(([t])=>nice(qm(q.v,t)))); return t?{t:t[0],s:t[1],m:t[2]}:null; },
  p=>'that is the power a lifting magnet’s coil draws while it holds a load, and it holds for '+p.s+'; the grip spends power for every moment it holds, though nothing moves: find the energy it uses in kilowatt-hours',
  (p,x)=>qm(x,p.t),
  (p,x)=>V_r05eng34(qm(x,p.t),[[qd(x,p.t),'the power is divided by the time'],[qm(x,Q(p.m)),'the minutes are used, not the hours'],[x,'the power is taken as the energy']]));
/* safe-state: kilowatt-hours in a reserve to minutes it holds a lifting magnet of P kilowatts, energy over power */
T('5·eng34.reserve','5·eng34','kilowatt-hours','minutes','the safe-state technique',
  (q,c)=>{ if(!(q.v.p>0)) return null; const P=pk([2,4,5,8,10].filter(P=>nice(qd(qm(q.v,Q(60)),Q(P)))&&qf(q.v)*60/P<=600&&qf(q.v)*60/P>=1)); return P?{P}:null; },
  p=>'that is the energy in a battery carried as a reserve by a lifting magnet that draws '+p.P+' kilowatts; if the power fails, the battery holds the load for its energy over the magnet’s power: find how long, in minutes',
  (p,x)=>qd(qm(x,Q(60)),Q(p.P)),
  (p,x)=>V_r05eng34(qd(qm(x,Q(60)),Q(p.P)),[[qd(x,Q(p.P)),'the hours are read as minutes'],[qd(Q(60*p.P),x),'the power is put over the energy'],[qm(qm(x,Q(60)),Q(p.P)),'the energy is multiplied by the power']]));
/* plunger: newtons of pull at a gap to newtons at a smaller gap, the square of push over gap */
T('5·eng34.pull','5·eng34','newtons','newtons','the plunger technique',
  (q,c)=>{ if(!(q.v.p>0)) return null; if(qf(q.v)>5000) return null; const k=pk([[2,'half'],[3,'a third'],[4,'a quarter']].filter(([k])=>nice(qm(q.v,Q(k*k))))); return k?{k:k[0],s:k[1]}:null; },
  p=>'that is the pull of a plunger coil with its gap open, and the gap closes to '+p.s+' of that at the same current; while the gap takes the push, the pull goes with the square of push over gap: find the pull at the smaller gap, in newtons',
  (p,x)=>qm(x,Q(p.k*p.k)),
  (p,x)=>V_r05eng34(qm(x,Q(p.k*p.k)),[[qm(x,Q(p.k)),'the pull is taken to grow as the gap shrinks, not as its square'],[qd(x,Q(p.k*p.k)),'the pull is taken to fall as the gap closes'],[qa(x,Q(p.k*p.k)),'the square is added, not multiplied']]));
/* plunger: newtons of closed pull to newtons of holding pull when the current is cut to 1/c, pull as the square of the push */
T('5·eng34.holdpull','5·eng34','newtons','newtons','the plunger technique',
  (q,c)=>{ if(!(q.v.p>0)) return null; if(qf(q.v)>5000) return null; const k=pk([[2,'half'],[4,'a quarter']].filter(([k])=>nice(qd(q.v,Q(k*k)))&&qf(q.v)/(k*k)>=0.1)); return k?{k:k[0],s:k[1]}:null; },
  p=>'that is the pull of a plunger coil once its gap has closed, and the current is cut to '+p.s+' to hold it there, the gap unchanged; the pull goes with the square of the push: find the holding pull in newtons',
  (p,x)=>qd(x,Q(p.k*p.k)),
  (p,x)=>V_r05eng34(qd(x,Q(p.k*p.k)),[[qd(x,Q(p.k)),'the pull is taken to fall as the current, not as its square'],[qm(x,Q(p.k*p.k)),'the square is multiplied, not divided'],[x,'the pull is taken not to change while the gap holds']]));
//@src
S('5·eng34.s_coil','5·eng34','amps','the current in a coil',()=>{ const n=pk([2,4,5,10,20]), w=pk(WHO); return {v:Q(n),story:w+' switches on a lifting coil at '+AT()+' and reads the current: '+n+' amps.'}; });
S('5·eng34.s_need','5·eng34','ampere-turns','the push a coil must give',()=>{ const n=pk([1000,2000,5000,10000]), w=pk(WHO); return {v:Q(n),story:w+' works out at '+AT()+' that a lifting coil must give a push of '+n.toLocaleString('en-US')+' ampere-turns.'}; });
S('5·eng34.s_brake','5·eng34','ampere-turns','a brake coil’s push',()=>{ const n=pk([400,600,800,1200,3000]), w=pk(WHO); return {v:Q(n),story:w+' reads from a hoist brake’s sheet at '+AT()+' that its coil must give '+n.toLocaleString('en-US')+' ampere-turns to free the brake.'}; });
S('5·eng34.s_lift','5·eng34','kilowatts','a lifting magnet',()=>{ const n=pk([2,4,5,8]), w=pk(WHO); return {v:Q(n),story:w+' reads the plate on a crane’s lifting magnet at '+AT()+': it draws '+n+' kilowatts.'}; });
S('5·eng34.s_valve','5·eng34','newtons','a valve’s plunger coil',()=>{ const n=pk([1,2,3,4,5]), w=pk(WHO); return {v:Q(n),story:w+' tests a valve’s plunger coil at '+AT()+': with the gap open it pulls '+n+' newton'+(n===1?'':'s')+'.'}; });
