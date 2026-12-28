/* 16·auto How Does an Engine Breathe? (road vehicles, rung 16). Techniques: port-timing, sweep, mixing, echo, band, two-length.
   Numbers only from the page: a port opens and shuts at equal angles either side of the bottom (exhaust 100° to 260°); t = θ ÷ 6N
   seconds; sound at 500 m/s in hot exhaust and 340 m/s in cool intake air; L = cθ ÷ 12N (150° at 6250 turns a minute, 1 m; 120° in the
   intake, 3400 ÷ N); the useful window 140° to 160°, band from c·140 ÷ 12L to c·160 ÷ 12L; under full mixing each puff of 1/n leaves
   the stale share times one less 1/n. Other speeds, angles and lengths are made-up cases.
   No link: sweep (three ways to aim the charge, nothing counted); two-length (the length rule of the echo technique again, one length for
   each band: the echo link deals both the exhaust and the intake case). */
//@nl
const W_r16auto=(r,c)=>{ const o=[]; for(const [why,v] of c){ if(!v||!(v.p>0)||v.q>12||v.p>999||(r&&qe(v,r))||o.some(z=>qe(z[1],v))) continue; o.push([why,v]); } return o.slice(0,3); };
/* mixing: a puff of 1/k of a cylinder under full mixing leaves the stale share times (1 − 1/k) */
nl('16·auto.stale',{cite:'the mixing technique',mk:()=>({k:pick([2,3,4])}),
  say:(p,x,nm)=>'the burnt share of a cylinder’s gas is '+nm+'; a puff of fresh charge of one '+(p.k===2?'half':p.k===3?'third':'quarter')+' of the cylinder first pushes out an equal volume of the gas as it is mixed, then fills the room and mixes; give the burnt share left',
  f:(x,p)=>{ if(!qpos(x)||x.p>x.q) return null; const r=qm(x,Q(p.k-1,p.k)); return r.q<=12&&r.p<=999?r:null; },
  w:(x,p)=>W_r16auto(qm(x,Q(p.k-1,p.k)),[['the puff is taken to push out only burnt gas, a clean push',qsub(x,Q(1,p.k))],['the share pushed out is given, not the share left',qm(x,Q(1,p.k))],['the burnt share before the puff is forgotten',Q(p.k-1,p.k)],['the puff is taken to add to the burnt gas',qm(x,Q(p.k+1,p.k))]]),
  ln:(x,p,r)=>'stale × (1 − 1/'+p.k+') = '+qs(x)+' × '+(p.k-1)+'/'+p.k+' = '+r});
sd('16·auto.shares','16·auto','burnt shares of a cylinder',()=>pick([Q(1),Q(1),Q(1,2),Q(3,4),Q(2,3),Q(1,3),Q(3,8)]));
//@st
const SI_r16auto=v=>{ if(!v||!(v.p>0)||!(v.q>=1)) return false; for(const E of [9,6,3,0,-3,-6,-9]){ const k=1-E; let n=v.p, d=v.q; if(k>=0) n=n*Math.pow(10,k); else d=d*Math.pow(10,-k); if(n%d===0){ const t=n/d; if(t>=10&&t<10000) return true; } } return false; };
const NP_r16auto=['degrees of angle','turns a minute'];
const OK_r16auto=(v,u)=>nice(v)&&(NP_r16auto.includes(u)||SI_r16auto(v));
const V_r16auto=(r,c,u)=>{ const o=[]; for(const [v,why] of c){ if(!v||!(v.p>0)||!(v.q>=1)||qe(v,r)||!OK_r16auto(v,u)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
const D_r16auto=v=>{ for(let k=0;k<=4;k++){ const n=v.p*Math.pow(10,k); if(n%v.q===0) return (v.p/v.q).toFixed(k); } return qs(v); };
const F_r16auto=a=>a.p/a.q;
const sub_r16auto=(a,b)=>qa(a,qm(b,Q(-1)));
/* port-timing: degrees of crank angle to milliseconds at N turns a minute, θ ÷ 6N seconds */
T('16·auto.time','16·auto','degrees of angle','milliseconds','the port-timing technique',
  q=>{ if(F_r16auto(q.v)>720) return null; const N=pk([5000,6250,7500,2500,3000,4000,6000].filter(N=>OK_r16auto(qd(qm(q.v,Q(1000)),Q(6*N)),'milliseconds'))); return N?{N}:null; },
  p=>'that is a crank angle in an engine turning at '+p.N.toLocaleString('en-US')+' turns a minute, which is 6 times that many degrees a second: find how long the crank takes to turn it, in milliseconds',
  (p,x)=>qd(qm(x,Q(1000)),Q(6*p.N)),
  (p,x)=>V_r16auto(qd(qm(x,Q(1000)),Q(6*p.N)),[[qd(qm(x,Q(1000)),Q(p.N)),'the 6 is left out, as if the turns a minute were degrees a second'],[qd(qm(x,Q(6000)),Q(p.N)),'the angle is multiplied by 6, not divided'],[qd(qm(x,Q(1000)),Q(360*p.N)),'the turns a minute are taken as turns a second']],'milliseconds'));
/* port-timing: the crank angle a port opens at, counted from the top, to the degrees it is open, 360 − 2θ */
T('16·auto.open','16·auto','degrees of angle','degrees of angle','the port-timing technique',
  (q,c)=>q.v.q===1&&q.v.p>90&&q.v.p<175?{}:null,
  ()=>'that is the crank angle, counted from the top, at which the piston uncovers a port in the cylinder wall; the port shuts at the same angle short of a full turn, equal angles either side of the bottom at 180°: find how many degrees of crank it is open',
  (p,x)=>sub_r16auto(Q(360),qm(x,Q(2))),
  (p,x)=>V_r16auto(sub_r16auto(Q(360),qm(x,Q(2))),[[sub_r16auto(Q(180),x),'only one side of the bottom is counted'],[sub_r16auto(Q(360),x),'the angle it shuts at is given'],[qm(x,Q(2)),'the angle from the top is doubled']],'degrees of angle'),{par:1});
/* echo: metres of pipe to the milliseconds a pulse takes there and back, 2L ÷ c */
const C_r16auto=[[500,'hot exhaust gas',340],[340,'cool intake air',500]];
T('16·auto.trip','16·auto','metres','milliseconds','the echo technique',
  q=>{ if(F_r16auto(q.v)>20) return null; const k=pk(C_r16auto.filter(k=>OK_r16auto(qd(qm(q.v,Q(2000)),Q(k[0])),'milliseconds'))); return k?{c:k[0],g:k[1],o:k[2]}:null; },
  p=>'that is the length of a pipe from an engine’s port to the end that sends a pulse back, and sound runs in its '+p.g+' at '+p.c+' metres a second: find how long a pulse takes to run down the pipe and back, in milliseconds',
  (p,x)=>qd(qm(x,Q(2000)),Q(p.c)),
  (p,x)=>V_r16auto(qd(qm(x,Q(2000)),Q(p.c)),[[qd(qm(x,Q(1000)),Q(p.c)),'only the run down the pipe is counted'],[qd(qm(x,Q(2000)),Q(p.o)),'the speed of sound in the other gas is used'],[qd(qm(x,Q(4000)),Q(p.c)),'there and back is counted twice over']],'milliseconds'));
/* echo: turns a minute to the pipe length that brings the push back at angle θ, L = cθ ÷ 12N */
const E_r16auto=[[500,150,'the exhaust','hot exhaust gas',340],[500,140,'the exhaust','hot exhaust gas',340],[500,160,'the exhaust','hot exhaust gas',340],[340,120,'the intake','cool intake air',500]];
T('16·auto.length','16·auto','turns a minute','metres','the echo technique',
  (q,c)=>{ if(F_r16auto(q.v)>20000) return null; const k=pk(E_r16auto.filter(k=>OK_r16auto(qd(Q(k[0]*k[1]),qm(q.v,Q(12))),'metres'))); return k?{c:k[0],t:k[1],w:k[2],g:k[3],o:k[4]}:null; },
  p=>'that is an engine speed at which a pipe on '+p.w+' is to be tuned: the returning push is wanted '+p.t+' degrees of crank after the pulse leaves, and sound runs in the '+p.g+' at '+p.c+' metres a second; the trip there and back must take the angle’s time, so the length is c times the angle over 12 times the speed: find the length in metres',
  (p,x)=>qd(Q(p.c*p.t),qm(x,Q(12))),
  (p,x)=>V_r16auto(qd(Q(p.c*p.t),qm(x,Q(12))),[[qd(Q(p.c*p.t),qm(x,Q(6))),'the trip there and back is forgotten, so the length is not halved'],[qd(Q(p.c*p.t),qm(x,Q(720))),'the turns a minute are taken as turns a second'],[qd(Q(p.o*p.t),qm(x,Q(12))),'the speed of sound in the other gas is used']],'metres'));
/* band: metres of exhaust pipe to the engine speed at one end of the band, c·θ ÷ 12L with θ 140 or 160 */
T('16·auto.band','16·auto','metres','turns a minute','the band technique',
  (q,c)=>{ if(F_r16auto(q.v)>10) return null; const k=pk([[140,160,'lowest'],[160,140,'highest']].filter(k=>OK_r16auto(qd(Q(500*k[0]),qm(q.v,Q(12))),'turns a minute'))); return k?{t:k[0],o:k[1],e:k[2]}:null; },
  p=>'that is the length of a two-stroke’s exhaust pipe from the port to its narrowing cone; sound runs in the hot gas at 500 metres a second, and the push helps only if it returns between 140 and 160 degrees of crank after the port opens: find the '+p.e+' engine speed at which it helps, in turns a minute',
  (p,x)=>qd(Q(500*p.t),qm(x,Q(12))),
  (p,x)=>V_r16auto(qd(Q(500*p.t),qm(x,Q(12))),[[qd(Q(500*p.o),qm(x,Q(12))),'the other end of the window is used'],[qd(Q(500*p.t),qm(x,Q(6))),'the trip there and back is forgotten'],[qd(qm(x,Q(500*p.t)),Q(12)),'the length is multiplied, not divided']],'turns a minute'));
//@src
S('16·auto.s_speed','16·auto','turns a minute','an engine’s tuned speed',()=>{ const n=pk([5000,6000,6250,7500,3400,6800,2500]), w=pk(WHO); return {v:Q(n),story:w+' sets up a small engine at '+AT()+' to run best at '+n.toLocaleString('en-US')+' turns a minute.'}; });
S('16·auto.s_port','16·auto','degrees of angle','a port’s opening angle',()=>{ const n=pk([95,100,105,110,115,120,125]), w=pk(WHO); return {v:Q(n),story:w+' reads a drawing of a moped’s two-stroke at '+AT()+': the piston uncovers its exhaust port '+n+' degrees of crank after the top.'}; });
S('16·auto.s_pipe','16·auto','metres','an exhaust pipe',()=>{ const n=pk([Q(1),Q(1),Q(3,4),Q(6,5),Q(4,5),Q(1,2)]), w=pk(WHO); return {v:n,story:w+' measures a kart’s exhaust pipe at '+AT()+': '+D_r16auto(n)+' '+(qe(n,Q(1))?'metre':'metres')+' from the port to its narrowing cone.'}; });
