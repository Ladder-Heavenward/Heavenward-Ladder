/* 7·elec Why Does a Plug Have a Third Pin? (electrical engineering, rung 7). Techniques: zero, fault, earth, node, fault-loop.
   The live web already holds 7·elec.earth, 7·elec.fault, 7·elec.zero and the source 7·elec.kettle; this file adds to them.
   Numbers only from the page: 240 volts between live and neutral; a person taken as 2,000 ohms (0.12 amperes); an earth wire of
   0.2 ohm (1,200 amperes), a fuse of 8 amperes; packs of 9 V and 6 V, each with 3 Ω of wiring, a lamp of 1 Ω, top push 3 V, lamp
   3 A; a fault loop of 0.3 + 0.4 + 0.5 = 1.2 Ω, 200 A, the case at 200 · 0.5 = 100 V; a breaker of 32 A opening at once at five
   times, 160 A, longest loop 240 ÷ 160 = 1.5 Ω. Other resistances below are cases, said as cases.
   No new link for the earth technique: 7·elec.fault already carries volts to amps down the earth wire.
   No link: the guard that counts what comes back subtracts two near-equal currents, out and back; the page gives one case and no
   rule to carry an amount through. */
//@nl
/* zero: with one joining point called 0, a circuit of N joining points has N − 1 unknown pushes */
nl('7·elec.unknowns',{cite:'the zero technique',mk:()=>({}),
  say:(p,x,nm)=>'a circuit has '+nm+' joining points, and one of them is chosen and called 0; give how many unknown pushes are left to find',
  f:x=>{ const n=wh(x); return n>0&&n>=3&&n<=999?Q(n-1):null; },
  w:x=>{ const n=wh(x); return [['the point called 0 is still counted as unknown',x],['two points are taken as fixed, one at each end of the supply',Q(n-2)],['one more unknown is added for the zero',Q(n+1)]]; },
  ln:(x,p,r)=>qs(x)+' − 1 = '+r});
sd('7·elec.points','7·elec','joining points in a circuit',()=>pick([3,4,5,6,8]));
//@st
const V3_r07elec=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!v||!(v.p>0)||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
/* fault: the push on a live case to the current through a person touching it, in milliamps */
T('7·elec.body','7·elec','volts','milliamps','the fault technique',
  q=>{ if(qf(q.v)>400) return null; const R=pk([1000,2000,4000,5000].filter(R=>nice(qm(q.v,Q(1000,R))))); return R?{R}:null; },
  p=>'that is the push above ground on a metal case gone live with no earth wire; take a person touching it, feet on the ground, as a resistance of '+p.R.toLocaleString('en-US')+' ohms, and the current is push over resistance: find the current through the person in milliamps',
  (p,x)=>qm(x,Q(1000,p.R)),
  (p,x)=>V3_r07elec(qm(x,Q(1000,p.R)),[[qd(x,Q(p.R)),'the answer is left in amperes and not turned into milliamps'],[qm(x,Q(p.R,1000)),'the push is multiplied by the resistance'],[qm(x,Q(2000,p.R)),'the push is doubled, the neutral counted as well as the live']]));
/* fault-loop: the loop's resistance to the fault current, 240 V over the sum round the loop */
T('7·elec.loop','7·elec','ohms','amps','the fault-loop technique',
  (q,c)=>{ const v=qd(Q(240),q.v); return qf(q.v)>=0.1&&qf(q.v)<=60&&nice(v)?{}:null; },
  p=>'that is the resistance round a fault loop, the supply, the live wire to the case and the earth wire back, all in one path; the supply pushes 240 volts: find the fault current in amps',
  (p,x)=>qd(Q(240),x),
  (p,x)=>V3_r07elec(qd(Q(240),x),[[qm(Q(240),x),'the push is multiplied by the resistance'],[qd(x,Q(240)),'the resistance is put over the push'],[qd(Q(120),x),'half the push is taken, as if the case sat halfway']]));
/* fault-loop: the fault current to the push on the case, the current times the earth wire's resistance */
T('7·elec.case','7·elec','amps','volts','the fault-loop technique',
  q=>{ if(qf(q.v)>2000) return null; const o=pk([[1,2,'half an ohm'],[1,5,'a fifth of an ohm'],[2,5,'two fifths of an ohm'],[1,1,'1 ohm']].filter(o=>nice(qm(q.v,Q(o[0],o[1])))&&qf(qm(q.v,Q(o[0],o[1])))<240)); return o?{a:o[0],b:o[1],w:o[2]}:null; },
  p=>'that is the fault current round a loop whose earth wire has '+p.w+'; the case sits at the earth wire’s drop above ground, the current times that resistance: find the push on the case in volts',
  (p,x)=>qm(x,Q(p.a,p.b)),
  (p,x)=>V3_r07elec(qm(x,Q(p.a,p.b)),[[qd(x,Q(p.a,p.b)),'the current is divided by the resistance'],[qm(x,qa(Q(p.a,p.b),Q(7,10))),'the whole loop’s drop is taken, as if 0.7 ohm of supply and live wire sat in the earth wire too'],[qm(x,qm(Q(p.a,p.b),Q(10))),'the decimal point of the resistance slips one place']]));
/* fault-loop: a breaker's rating to the current at which it opens at once, five times the rating */
T('7·elec.trip','7·elec','amps','amps','the fault-loop technique',
  q=>q.v.q===1&&q.v.p>=1&&q.v.p<=125?{}:null,
  ()=>'that is a breaker’s rating; it opens at once, inside a tenth of a second, when the current reaches five times its rating, and below that only slowly, by heating: find the current that opens it at once, in amps',
  (p,x)=>qm(x,Q(5)),
  (p,x)=>[[x,'the rating itself is taken as opening it at once'],[qa(x,Q(5)),'five is added, not multiplied'],[qm(x,Q(10)),'ten times the rating is taken']]);
/* fault-loop: the current that opens the breaker at once to the longest loop that still drives it, 240 V over that current */
T('7·elec.longest','7·elec','amps','ohms','the fault-loop technique',
  (q,c)=>{ const v=qd(Q(240),q.v); return qf(q.v)>=5&&qf(q.v)<=2400&&nice(v)?{}:null; },
  p=>'that is the current at which a breaker opens at once, and the supply pushes 240 volts round the fault loop; the loop’s resistance must be no more than the push over that current: find the longest loop that still opens it at once, in ohms',
  (p,x)=>qd(Q(240),x),
  (p,x)=>V3_r07elec(qd(Q(240),x),[[qd(x,Q(240)),'the current is put over the push'],[qd(Q(240),qd(x,Q(5))),'the current is taken as the rating and multiplied by five again'],[qd(Q(48),x),'the push is divided by five as well as by the current']]));
/* node: a pack of E volts and one of 6 V, each through 3 Ω, feeding a lamp of 1 Ω: (E − V)/3 + (6 − V)/3 = V, so V = (E + 6)/5 */
T('7·elec.node','7·elec','volts','amps','the node technique',
  (q,c)=>{ const v=qd(qa(q.v,Q(6)),Q(5)); return qf(q.v)>=1&&qf(q.v)<=60&&nice(v)?{}:null; },
  p=>'that is the push of one battery pack, which with a 6 V pack feeds a lamp of 1 Ω, each pack through 3 Ω of its own wiring; call the bottom wire 0, write each path’s current from the push V at the top joint, and set in equal to out: find the lamp’s current in amps',
  (p,x)=>qd(qa(x,Q(6)),Q(5)),
  (p,x)=>V3_r07elec(qd(qa(x,Q(6)),Q(5)),[[qd(qa(x,Q(6)),Q(2)),'the lamp’s current is left out of the junction sum'],[qd(qa(x,Q(6)),Q(7)),'the packs and lamp are taken as one path, their resistances added'],[qd(qa(x,Q(6)),Q(3)),'only the wiring of one pack is counted']]));
//@src
S('7·elec.s_breaker','7·elec','amps','a breaker on a circuit',()=>{ const n=pk([6,10,16,20,32]), w=pk(WHO); return {v:Q(n),story:w+' reads the rating on the breaker of a socket circuit at '+AT()+': '+n+' amps.'}; });
