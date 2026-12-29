/* 25·inde Why Does a Line Run Faster When the Part Never Stops or Turns? (industrial engineering, rung 25). Techniques:
   conserved-vector, rate, continuous-motion, stop-price, handoff, riding-tool, facing.
   Numbers only from the page: rate = speed over pitch (0.5 m/s over 0.2 m is 2.5 a second); a machine is the speed times the job's
   time (0.5 × 0.3 = 0.15 m); shortest move 2√(p/a), push 4p/t² (0.2 m in 0.2 s needs 20 m/s²); a stop costs s/a of time
   (0.3 over 0.5 is 0.6 s) and ½ m s² of energy (800 kg at 0.3 m/s is 36 J); a wheel of N pockets at pitch p turns 60v/(Np) a
   minute (1 m/s, 0.1 m, 12 pockets: 50); a drum of circle c cutting sheets L long moves at c v/L on average (2 × 3/3 = 2 m/s);
   a feeder carries the rate wanted over the share landing right (60 a minute at a quarter is 240). Other speeds, pitches,
   pushes and counts are cases.
   No link: conserved-vector (a design intent; its amounts are priced by the other techniques). */
//@nl
const W_r25inde=(r,c)=>{ const o=[]; for(const [why,v] of c){ if(!v||!(v.p>0)||!(v.q>=1)||v.q>12||v.p>999||(r&&qe(v,r))||o.some(z=>qe(z[1],v))) continue; o.push([why,v]); } return o.slice(0,3); };
const OK_r25inde=v=>!!v&&v.p>0&&v.q>=1&&v.q<=12&&v.p<=999;
/* rate: parts a minute from a line speed and a pitch, 60 s/p */
nl('25·inde.rate',{cite:'the rate technique',mk:()=>({p:pick([Q(1,10),Q(1,5),Q(1,4),Q(1,2)])}),
  say:(p,x,nm)=>'parts that never stop ride a line at '+nm+' m/s, spaced '+qs(p.p)+' m apart from one to the next; give how many pass a point each minute',
  f:(x,p)=>{ if(!(x.p>0)) return null; const r=qm(qd(x,p.p),Q(60)); return OK_r25inde(r)?r:null; },
  w:(x,p)=>W_r25inde(qm(qd(x,p.p),Q(60)),[['the rate a second is given',qd(x,p.p)],['the speed is multiplied by the pitch',qm(qm(x,p.p),Q(60))],['the pitch is divided by the speed',qm(qd(p.p,x),Q(60))]]),
  ln:(x,p,r)=>'60 × '+qs(x)+' ÷ '+qs(p.p)+' = '+r});
/* continuous-motion: the push a one-pitch move needs in time t, a = 4p/t² */
nl('25·inde.push',{cite:'the continuous-motion technique',mk:()=>({p:pick([Q(1,5),Q(1,10),Q(1,2),Q(1)])}),
  say:(p,x,nm)=>'a stop-and-go machine moves each part one pitch of '+qs(p.p)+' m in '+nm+' s, speeding up then slowing down; give the push it needs, 4p/t², in m/s²',
  f:(x,p)=>{ if(!(x.p>0)) return null; const r=qd(qm(Q(4),p.p),qm(x,x)); return OK_r25inde(r)?r:null; },
  w:(x,p)=>W_r25inde(qd(qm(Q(4),p.p),qm(x,x)),[['the time is not squared',qd(qm(Q(4),p.p),x)],['the 4 is left off',qd(p.p,qm(x,x))],['the 4 is taken as 2',qd(qm(Q(2),p.p),qm(x,x))]]),
  ln:(x,p,r)=>'a = 4 × '+qs(p.p)+' ÷ '+qs(x)+'² = '+r});
/* facing: a feeder must carry the rate wanted over the share that lands right, one way in k */
nl('25·inde.feed',{cite:'the facing technique',mk:()=>({k:pick([2,3,4,6])}),
  say:(p,x,nm)=>'a press takes '+nm+' parts a minute, fed from a bowl where a loose part lands in the one right facing one time in '+p.k+' and the rest fall back; give how many a minute the track must carry',
  f:(x,p)=>{ if(!(x.p>0)) return null; const r=qm(x,Q(p.k)); return OK_r25inde(r)?r:null; },
  w:(x,p)=>W_r25inde(qm(x,Q(p.k)),[['the rate is divided by the ways, not multiplied',qd(x,Q(p.k))],['only those that fall back are counted',qm(x,Q(p.k-1))],['the bowl is taken to carry what the press takes',x]]),
  ln:(x,p,r)=>qs(x)+' × '+p.k+' = '+r});
sd('25·inde.seed','25·inde','speeds, times and rates',()=>pick([pick([Q(1,2),Q(1),Q(2),Q(3)]),pick([Q(1,5),Q(2,5),Q(1,2),Q(1)]),pick([30,60,90,120])]));
//@st
const SI_r25inde=v=>{ if(!v||!(v.p>0)||!(v.q>=1)) return false; for(const E of [9,6,3,0,-3,-6,-9]){ const k=1-E; let n=v.p, d=v.q; if(k>=0) n=n*Math.pow(10,k); else d=d*Math.pow(10,-k); if(n%d===0){ const t=n/d; if(t>=10&&t<10000) return true; } } return false; };
const OK2_r25inde=v=>!!v&&v.p>0&&v.q>=1&&nice(v)&&SI_r25inde(v);
const V_r25inde=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!OK2_r25inde(v)||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
const F_r25inde=v=>v.p/v.q;
/* rate: the time a job takes to the length of the machine that does it on a moving line, speed times time */
const WL_r25inde=(x,s)=>V_r25inde(qm(x,s),[[qd(x,s),'the time is divided by the speed'],[qm(x,qm(s,Q(2))),'the tool is taken to need room to ride there and back'],[qd(s,x),'the speed is divided by the time']]);
T('25·inde.length','25·inde','seconds','metres','the rate technique',
  q=>{ if(F_r25inde(q.v)>30) return null; const s=pk([Q(1,2),Q(1),Q(2),Q(3)].filter(s=>OK2_r25inde(qm(q.v,s))&&WL_r25inde(q.v,s).length===3)); return s?{s}:null; },
  p=>'that is the time a job takes on a part that never stops; the line runs at '+qs(p.s)+' m/s, and the tool rides with the part while it works: find how long the machine must be along the line, in metres',
  (p,x)=>qm(x,p.s),
  (p,x)=>WL_r25inde(x,p.s));
/* stop-price: a line speed to the time lost at each stop and start, s/a */
const WP_r25inde=(x,a)=>V_r25inde(qd(x,a),[[qd(qm(x,Q(2)),a),'the whole braking and starting time is counted, not what it costs beyond running at speed'],[qm(x,a),'the speed is multiplied by the braking rate'],[qd(a,x),'the braking rate is divided by the speed']]);
T('25·inde.lost','25·inde','metres a second','seconds','the stop-price technique',
  q=>{ if(F_r25inde(q.v)>5) return null; const a=pk([Q(1,2),Q(1),Q(2),Q(1,4)].filter(a=>OK2_r25inde(qd(q.v,a))&&WP_r25inde(q.v,a).length===3)); return a?{a}:null; },
  p=>'that is the speed of a line that stops each part at a station, braking and starting at '+qs(p.a)+' m/s²; braking and starting take 2s/a over a stretch that at speed takes s/a: find the time lost at each stop, in seconds',
  (p,x)=>qd(x,p.a),
  (p,x)=>WP_r25inde(x,p.a));
/* stop-price: a moving mass to the energy thrown into the brakes at each stop, ½ m s² */
const WE_r25inde=(x,s)=>V_r25inde(qm(x,qm(Q(1,2),qm(s,s))),[[qm(x,qm(s,s)),'the half is left off'],[qm(x,qm(Q(1,2),s)),'the speed is not squared'],[qm(x,qm(Q(1,2),qm(s,qm(s,s)))),'the speed is cubed'],[qm(x,s),'the half is left off and the speed not squared']]);
T('25·inde.brake','25·inde','kilograms','joules','the stop-price technique',
  q=>{ if(F_r25inde(q.v)>5000) return null; const s=pk([Q(3,10),Q(1,2),Q(3,2)].filter(s=>{ const e=qm(q.v,qm(Q(1,2),qm(s,s))); return OK2_r25inde(e)&&e.p<=99999*e.q&&WE_r25inde(q.v,s).length===3; })); return s?{s}:null; },
  p=>'that is the mass of a part with its carrier, moving at '+qs(p.s)+' m/s, and each stop throws its moving energy, half the mass times the speed squared, into the brakes: find the energy lost at each stop, in joules',
  (p,x)=>qm(x,qm(Q(1,2),qm(p.s,p.s))),
  (p,x)=>WE_r25inde(x,p.s));
/* handoff: a belt speed to the turns a minute of a star wheel whose pockets match it, 60v/(Np) */
const WW_r25inde=(x,N,pt)=>V_r25inde(qm(x,qd(Q(60,N),pt)),[[qm(x,qd(Q(1,N),pt)),'the turns a second are given'],[qm(x,qd(Q(60),pt)),'the pockets are left out, one bottle a turn'],[qm(x,qd(Q(60*N),pt)),'the pocket count multiplies instead of dividing']]);
T('25·inde.wheel','25·inde','metres a second','turns a minute','the handoff technique',
  q=>{ if(F_r25inde(q.v)>5) return null; const c=pk([[12,Q(1,10)],[10,Q(1,10)],[6,Q(1,5)],[24,Q(1,10)],[8,Q(1,4)]].filter(([N,pt])=>{ const r=qm(q.v,qd(Q(60,N),pt)); return OK2_r25inde(r)&&WW_r25inde(q.v,N,pt).length===3; })); if(!c) return null; return {N:c[0],pt:c[1]}; },
  p=>'that is the speed of a belt of bottles feeding a star wheel with '+p.N+' pockets round its rim, '+qs(p.pt)+' m apart, so pitch and speed match at the handoff and the wheel takes as many bottles a second as the belt brings: find the wheel’s turns a minute',
  (p,x)=>qm(x,qd(Q(60,p.N),p.pt)),
  (p,x)=>WW_r25inde(x,p.N,p.pt));
/* riding-tool: a strip speed to a drum knife's average speed, its circle c over the sheet length L times the strip speed */
const WK_r25inde=(x,c,L)=>V_r25inde(qm(x,Q(c,L)),[[x,'the drum is taken to turn steadily at the strip’s speed'],[qm(x,Q(L,c)),'the circle and the sheet length are swapped'],[Q(c),'the circle is taken as one turn a second']]);
T('25·inde.drum','25·inde','metres a second','metres a second','the riding-tool technique',
  q=>{ if(F_r25inde(q.v)>10) return null; const k=pk([[2,3],[2,4],[3,4],[1,2],[3,6]].filter(([c,L])=>OK2_r25inde(qm(q.v,Q(c,L)))&&WK_r25inde(q.v,c,L).length===3)); return k?{c:k[0],L:k[1]}:null; },
  p=>'that is the speed of a steel strip cut into sheets '+p.L+' m long by a drum whose knife runs round a circle '+p.c+' m long, one turn a sheet, matched to the strip through each cut: find the knife’s average speed over a turn, in metres a second',
  (p,x)=>qm(x,Q(p.c,p.L)),
  (p,x)=>WK_r25inde(x,p.c,p.L));
//@src
S('25·inde.s_line','25·inde','metres a second','a line’s speed',()=>{ const n=pk([Q(1,2),Q(1),Q(2),Q(3),Q(3,10)]), w=pk(WHO); return {v:n,story:w+' times a line of cartons at '+AT()+': they move at '+qs(n)+' m/s.'}; });
S('25·inde.s_body','25·inde','kilograms','a car body on its skid',()=>{ const n=pk([400,600,800,1000,1200]), w=pk(WHO); return {v:Q(n),story:w+' weighs a car body on its skid at '+AT()+': '+n.toLocaleString('en-US')+' kilograms.'}; });
