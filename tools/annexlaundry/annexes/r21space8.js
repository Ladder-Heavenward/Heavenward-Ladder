/* 21·space8 How Does a Station Turn Without Burning Fuel? (spacecraft, rung 21). Techniques: station-tipping, wheel-sum, emptying,
   pull-difference, hung-by-the-pull. Numbers only from the page: four gyros of 4760 N m s spun at 691 rad/s, spin sum 6.9 kg m², tipped at
   0.05 rad/s for 238 N m; speeding a wheel up costs twist times spin rate in power; 2 × 4760 cos 60° = 4760; full at three quarters of the
   greatest sum; a thruster of 130 N on a 3 m arm, exhaust 2900 m/s, propellant push times time over exhaust speed; T = (3/2)n²ΔI sin 2θ,
   96 N m at its largest for the model station, a steady push of 5 N m, sin 2θ = 5/96. Tilts as triangles whose tangent is 1/2, 1/3, 2, 3
   or 3/4, and other twists, rates and thrusters, are made-up cases.
   No link: the rock time, lap time over √3, is never exact; n² = GM/r³ at the page's heights is not. */
//@nl
const W_r21space8=(r,c)=>{ const o=[]; for(const [why,v] of c){ if(!v||!(v.p>0)||!(v.q>=1)||v.p>999||v.q>12||(r&&qe(v,r))||o.some(z=>qe(z[1],v))) continue; o.push([why,v]); } return o.slice(0,3); };
/* hung-by-the-pull: the tilt at which the pull cancels a steady push has sin 2θ = push over the largest pull twist */
nl('21·space8.balance',{cite:'the hung-by-the-pull technique',mk:()=>({M:pick([24,48,60,96,120])}),
  say:(p,x,nm)=>'a long station meets a steady push of '+nm+' newton metres of turning, and the pull’s twist on it is at most '+p.M+' newton metres, at an eighth of a turn; give sin 2θ for the tilt at which the pull cancels the steady push',
  f:(x,p)=>{ if(!qpos(x)||!(x.p<p.M*x.q)) return null; const r=qd(x,Q(p.M)); return r.q<=12&&r.p<=999?r:null; },
  w:(x,p)=>W_r21space8(qd(x,Q(p.M)),[['the fraction is turned upside down',qd(Q(p.M),x)],['the share is doubled, as if it were sin θ',qd(qm(x,Q(2)),Q(p.M))],['the share is halved, the 2 of the double angle put below',qd(x,Q(2*p.M))],['the largest twist is taken at a quarter turn, so halved',qd(qm(x,Q(2)),Q(p.M))]]),
  ln:(x,p,r)=>'sin 2θ = '+qs(x)+' ÷ '+p.M+' = '+r});
sd('21·space8.pushes','21·space8','steady pushes in newton metres',()=>pick([2,3,4,5,6,8,10,12,15,20,24,30]));
//@st
const B_r21space8=BigInt, PR_r21space8=[['giga',9],['mega',6],['kilo',3],['',0],['milli',-3],['micro',-6],['nano',-9]], BS_r21space8={joules:[-9,9],watts:[-9,9],volts:[-9,9],amps:[-9,9],newtons:[-6,9],pascals:[-3,9],hertz:[0,9],ohms:[-3,9],'watt-hours':[0,9],metres:[-9,3],grams:[-6,3],seconds:[-9,0],litres:[-3,0]};
const OK_r21space8=(v,u)=>{ if(!v||!(v.p>0)||!(v.q>=1)||!Number.isFinite(v.p)||!Number.isFinite(v.q)) return false; const m=/^([a-z-]+)/.exec(String(u)); let P=null; if(m) for(const [w,e] of PR_r21space8){ if(!m[1].startsWith(w)) continue; const b=m[1].slice(w.length); if(BS_r21space8[b]){ P={e,b}; break; } }
  if(!P) return v.q<=12&&v.p<=60000; const [lo,hi]=BS_r21space8[P.b]; for(const E of [9,6,3,0,-3,-6,-9]){ if(E<lo||E>hi) continue; const k=P.e-E+1; let n=B_r21space8(Math.round(v.p)), d=B_r21space8(v.q); if(k>=0) n*=B_r21space8(10)**B_r21space8(k); else d*=B_r21space8(10)**B_r21space8(-k); if(n%d!==B_r21space8(0)) continue; const t=n/d; if(t>=B_r21space8(10)&&t<B_r21space8(10000)) return true; } return false; };
const V_r21space8=(r,c,u)=>{ const o=[]; for(const [v,why] of c){ if(!OK_r21space8(v,u)||(r&&qe(v,r))||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
const DC_r21space8=v=>String(+(v.p/v.q).toFixed(4));
/* station-tipping: speeding a wheel up to give a twist costs the twist times the spin rate in power */
T('21·space8.power','21·space8','newton metres of turning push','watts','the station-tipping technique',
  q=>{ const w=pk([100,200,250,400,500,600,700].filter(w=>OK_r21space8(qm(q.v,Q(w)),'watts'))); return w?{w}:null; },
  p=>'that is the twist a station needs, got by speeding up a wheel that already spins at '+p.w+' radians a second; its motor spends the twist times the spin rate: find that power in watts',
  (p,x)=>qm(x,Q(p.w)),
  (p,x)=>V_r21space8(qm(x,Q(p.w)),[[qd(x,Q(p.w)),'the twist is divided by the spin rate'],[qd(qm(x,Q(p.w)),Q(2)),'a half is put in, as in the moving energy'],[x,'the twist is taken as the power']],'watts'));
/* station-tipping: the same twist from speeding a wheel up changes its spin rate by twist over spin sum each second */
T('21·space8.speedup','21·space8','newton metres of turning push','radians a second each second','the station-tipping technique',
  q=>{ const i=pk([5,6,7,8,10,12].filter(i=>OK_r21space8(qd(q.v,Q(i)),'radians a second each second'))); return i?{i}:null; },
  p=>'that is the twist a wheel of spin sum '+p.i+' kg m² must give if it is sped up instead of tipped: find how fast its spin rate must change, in radians a second each second',
  (p,x)=>qd(x,Q(p.i)),
  (p,x)=>V_r21space8(qd(x,Q(p.i)),[[qm(x,Q(p.i)),'the twist is multiplied by the spin sum'],[qd(Q(p.i),x),'the division is turned round'],[qd(x,Q(p.i*p.i)),'the spin sum is squared']],'radians a second each second'));
/* wheel-sum: stores added along a line, each counted by the cosine of its lean */
T('21·space8.sum','21·space8','newton metre seconds','newton metre seconds','the wheel-sum technique',
  q=>{ const m=pk([[4,Q(1),null,'each of four tipping gyros with their axles all along one line'],[2,Q(4,5),Q(3,5),'each of two tipping gyros whose axles lean off a line, one either side, by an angle whose tangent is 3/4'],[2,Q(3,5),Q(4,5),'each of two tipping gyros whose axles lean off a line, one either side, by an angle whose tangent is 4/3']].filter(m=>OK_r21space8(qm(q.v,qm(Q(m[0]),m[1])),'newton metre seconds')&&qf(q.v)<=12000)); return m?{n:m[0],c:m[1],s:m[2],d:m[3]}:null; },
  p=>'that is the spin store of '+p.d+'; the stores add along the line by each one times the cosine of its lean: find the wheel sum along the line, in newton metre seconds',
  (p,x)=>qm(x,qm(Q(p.n),p.c)),
  (p,x)=>V_r21space8(qm(x,qm(Q(p.n),p.c)),[[qm(x,Q(p.n)),'the lean is ignored'],p.s?[qm(x,qm(Q(p.n),p.s)),'the sine is used for the cosine']:[qm(x,Q(p.n-1)),'one wheel is left out'],[qm(x,p.c),'only one wheel is counted'],[qd(qm(x,Q(p.n)),Q(2)),'the stores are taken to cancel by half whatever the lean']],'newton metre seconds'));
/* emptying: wheels called full at three quarters of their greatest sum fill in that room over the steady twist */
T('21·space8.fill','21·space8','newton metre seconds','minutes','the emptying technique',
  q=>{ const t=pk([Q(1,2),Q(1),Q(2),Q(3),Q(4),Q(5)].filter(t=>OK_r21space8(qd(qm(q.v,Q(3,4)),qm(t,Q(60))),'minutes'))); return t?{t}:null; },
  p=>'that is the greatest wheel sum of a station’s gyros, called full at three quarters of it, and a steady turning effect of '+DC_r21space8(p.t)+' newton metre'+(qe(p.t,Q(1))?'':'s')+' fills them, at its own size each second: find how long until they are full, in minutes',
  (p,x)=>qd(qm(x,Q(3,4)),qm(p.t,Q(60))),
  (p,x)=>V_r21space8(qd(qm(x,Q(3,4)),qm(p.t,Q(60))),[[qd(x,qm(p.t,Q(60))),'the margin is left out'],[qd(qm(x,Q(1,4)),qm(p.t,Q(60))),'the margin is taken as the room'],[qd(qm(x,qm(Q(3,4),p.t)),Q(60)),'the room is multiplied by the turning effect']],'minutes'));
/* emptying: propellant is the thruster's push times its time over the exhaust speed; the arm does not enter */
T('21·space8.prop','21·space8','seconds','kilograms','the emptying technique',
  q=>{ if(qf(q.v)>999) return null; const m=pk([[130,3,2900],[100,3,2000],[200,5,2500],[150,4,3000],[100,2,2500]].filter(([F,r,v])=>OK_r21space8(qd(qm(q.v,Q(F)),Q(v)),'kilograms'))); return m?{F:m[0],r:m[1],v:m[2]}:null; },
  p=>'that is how long a thruster of '+p.F+' newtons on an arm of '+p.r+' m fires to empty a station’s wheels, its exhaust leaving at '+p.v.toLocaleString('en-US')+' m/s: find the propellant, push times time over the exhaust speed, in kilograms',
  (p,x)=>qd(qm(x,Q(p.F)),Q(p.v)),
  (p,x)=>V_r21space8(qd(qm(x,Q(p.F)),Q(p.v)),[[qd(qm(x,Q(p.F*p.r)),Q(p.v)),'the arm is multiplied in, as for the turning effect'],[qd(qm(x,Q(p.v)),Q(p.F)),'the push and the exhaust speed swap places'],[qd(qm(x,Q(p.F)),Q(p.v*p.r)),'the time is divided by the arm too']],'kilograms'));
/* pull-difference: the pull's twist at tilt θ is its largest times sin 2θ = 2t/(1 + t²) for tan θ = t */
T('21·space8.pull','21·space8','newton metres of turning push','newton metres of turning push','the pull-difference technique',
  q=>{ const m=pk([[Q(1,2),Q(4,5),Q(3,5)],[Q(1,3),Q(3,5),Q(4,5)],[Q(2),Q(4,5),Q(-3,5)],[Q(3),Q(3,5),Q(-4,5)]].filter(m=>OK_r21space8(qm(q.v,m[1]),'newton metres of turning push'))); return m?{t:m[0],s:m[1],c:m[2]}:null; },
  p=>'that is the largest twist the pull of the earth can give a long station, at an eighth of a turn from straight down; it is tilted by an angle whose tangent is '+qs(p.t)+', and the twist goes as sin 2θ: find the twist, in newton metres of turning push',
  (p,x)=>qm(x,p.s),
  (p,x)=>V_r21space8(qm(x,p.s),[[qm(x,p.c),'the cosine of twice the tilt is used'],[qm(x,p.t),'the tangent is taken as the share'],[qm(x,qm(Q(2),p.t)),'sin 2θ is taken as twice the tangent'],[x,'the tilt is ignored']],'newton metres of turning push'));
//@src
S('21·space8.s_set','21·space8','newton metre seconds','a set of tipping gyros',()=>{ const n=pk([4800,9600,12000,14400,19200]), w=pk(WHO); return {v:Q(n),story:w+' reads the greatest wheel sum of a station’s tipping gyros at '+AT()+': '+n.toLocaleString('en-US')+' newton metre seconds.'}; });
S('21·space8.s_twist','21·space8','newton metres of turning push','a steady push on a station',()=>{ const n=pk([2,4,5,6,10,20,30]), w=pk(WHO); return {v:Q(n),story:w+' works out the steady turning effect of air drag on a station’s panels at '+AT()+': '+n+' newton metres.'}; });
