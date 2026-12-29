/* 25·mech2 How Do Turbines Get the Most From a Stream? (mechanical, rung 25). Techniques: fall-power, free-current, flared-outlet,
   setting, cross-flow.
   Numbers only from the page: ρ 1000 kilograms a cubic metre, g 9.81; P = η ρ g Q H; a pipe sized to lose a tenth of the drop;
   wheel 0.80 and generator 0.85 of what each is handed; no rotor takes more than 16/27 of ½ρAv³ (1.5 m/s through one square metre:
   1000 W); a flared outlet with four times the area leaves at a quarter of the speed, a sixteenth of the speed height, less its own
   rub (0.20 m); the setting rule H_s ≤ 10.09 m − σH (10.33 m of air less 0.24 m of vapour at 20 °C; σ 0.10 and 0.60); the cross-flow
   blade's tan α = 1/4 at θ = 90° when it runs at four times the current; a sine-squared pull averages to half its peak.
   Flows, drops, shares, areas, other area ratios, rubs, boiling shares and speed ratios are made-up cases.
   No link: the speed height v²/2g with g = 9.81 is never exact from a speed, so the free current's own height is left out. */
//@nl
const W_r25mech2=(r,c)=>{ const o=[]; for(const [why,v] of c){ if(!v||!(v.p>0)||!(v.q>=1)||v.q>12||v.p>999||(r&&qe(v,r))||o.some(z=>qe(z[1],v))) continue; o.push([why,v]); } return o.slice(0,3); };
/* fall-power: the shares of wheel and generator multiply into the set's overall share */
nl('25·mech2.share',{cite:'the fall-power technique',mk:()=>pick([{a:Q(4,5),b:Q(17,20)},{a:Q(3,4),b:Q(9,10)},{a:Q(4,5),b:Q(9,10)},{a:Q(2,3),b:Q(3,4)},{a:Q(5,6),b:Q(4,5)}]),
  say:(p,x,nm)=>'a fall hands a turbine’s wheel '+nm+' kilowatts; the wheel passes on '+qs(p.a)+' of what it feels and the generator '+qs(p.b)+' of what the wheel gives it, and the shares multiply: give the kilowatts the generator sends out',
  f:(x,p)=>x.p>0?qm(x,qm(p.a,p.b)):null,
  w:(x,p)=>W_r25mech2(qm(x,qm(p.a,p.b)),[['only the wheel’s share is taken',qm(x,p.a)],['only the generator’s share is taken',qm(x,p.b)],['the two shares are averaged, not multiplied',qm(x,qd(qa(p.a,p.b),Q(2)))],['the losses of both are added and taken off once',qm(x,qsub(Q(1),qa(qsub(Q(1),p.a),qsub(Q(1),p.b))))]]),
  ln:(x,p,r)=>qs(x)+' · '+qs(p.a)+' · '+qs(p.b)+' = '+r});
/* cross-flow: at θ = 90°, square across the current, tan α = 1/λ, λ the blade's speed round over the current's */
nl('25·mech2.attack',{cite:'the cross-flow technique',mk:()=>({}),
  say:(p,x,nm)=>'a blade turning about an upright shaft runs round at '+nm+' times the current’s speed and meets it at tan α = sin θ/(λ + cos θ); give tan α where the blade crosses the current, at θ = 90°',
  f:x=>x.p>0&&qlt(Q(1),x)?qi(x):null,
  w:x=>W_r25mech2(qi(x),[['the speed ratio itself is given',x],['cos θ is taken as 1 there',qi(qa(x,Q(1)))],['cos θ is taken as −1 there',qi(qsub(x,Q(1)))]]),
  ln:(x,p,r)=>'tan α = 1/('+qs(x)+' + 0) = '+r});
sd('25·mech2.counts','25·mech2','kilowatts and speed ratios',()=>pick([2,3,4,5,6,8,10,12,20,30,40,60,100]));
//@st
const SI_r25mech2=v=>{ if(!v||!(v.p>0)||!(v.q>=1)) return false; for(const E of [9,6,3,0,-3,-6,-9]){ const k=1-E; let n=v.p, d=v.q; if(k>=0) n=n*Math.pow(10,k); else d=d*Math.pow(10,-k); if(n%d===0){ const t=n/d; if(t>=10&&t<10000) return true; } } return false; };
const OK_r25mech2=v=>!!v&&v.p>0&&v.q>=1&&nice(v)&&SI_r25mech2(v);
const qsub_r25mech2=(a,b)=>qa(a,qn(b));
const V_r25mech2=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!OK_r25mech2(v)||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
const G_r25mech2=Q(981,100);
/* fall-power: a flow in litres a second to the power a set gives, η ρ g Q H */
T('25·mech2.fall','25·mech2','litres a second','watts','the fall-power technique',
  q=>{ const o=pk([[Q(1,2),4],[Q(1,2),10],[Q(4,5),5],[Q(3,4),8],[Q(1,2),8],[Q(4,5),10],[Q(2,3),6],[Q(3,5),10],[Q(1,2),20],[Q(4,5),25]].filter(([e,H])=>qf(q.v)<=2000&&OK_r25mech2(qm(q.v,qm(e,qm(G_r25mech2,Q(H))))))); return o?{e:o[0],H:o[1]}:null; },
  p=>'that much water flows each second down a pipe to a small turbine set, with a net drop of '+p.H+' metres after the pipe rubs away a tenth of the drop by level, and the set passes on '+qs(p.e)+' of what the fall carries; a litre is a thousandth of a cubic metre, and the power is η ρ g Q H with ρ 1000 kilograms a cubic metre and g 9.81: find the power in watts',
  (p,x)=>qm(x,qm(p.e,qm(G_r25mech2,Q(p.H)))),
  (p,x)=>V_r25mech2(qm(x,qm(p.e,qm(G_r25mech2,Q(p.H)))),[[qm(x,qm(G_r25mech2,Q(p.H))),'the set’s share is left out'],[qm(x,qm(p.e,Q(p.H))),'g is left out'],[qm(x,qm(p.e,qm(G_r25mech2,Q(p.H*1000)))),'the litres are taken as cubic metres'],[qm(x,qm(p.e,qm(G_r25mech2,Q(p.H*10,9)))),'the drop by level is used, not the net drop']]));
/* fall-power: the drop by level to the net drop, less the share the pipe rubs away */
T('25·mech2.net','25·mech2','metres','metres','the fall-power technique',
  q=>{ const f=pk([Q(1,10),Q(1,20),Q(1,5)].filter(f=>qf(q.v)<=1000&&OK_r25mech2(qm(q.v,qsub_r25mech2(Q(1),f))))); return f?{f}:null; },
  p=>'that is the drop by level from a dam to a turbine, and the pipe down the hill is sized to rub away '+qs(p.f)+' of it: find the net drop in metres',
  (p,x)=>qm(x,qsub_r25mech2(Q(1),p.f)),
  (p,x)=>V_r25mech2(qm(x,qsub_r25mech2(Q(1),p.f)),[[qm(x,p.f),'the height lost is given, not the height left'],[qm(x,qa(Q(1),p.f)),'the pipe’s loss is added'],[x,'the drop by level is used as it is']]));
/* free-current: a current's speed to the most a rotor of A square metres can take, 16/27 of ½ρAv³ */
T('25·mech2.free','25·mech2','metres a second','watts','the free-current technique',
  (q,c)=>{ const A=pk([1,2,4,5,10,27].filter(A=>qf(q.v)<=5&&OK_r25mech2(qm(Q(8000*A,27),qm(q.v,qm(q.v,q.v)))))); return A?{A}:null; },
  p=>'that is the speed of a free current, with no fall anywhere near, and a rotor hung in it sweeps '+p.A+' square metre'+(p.A===1?'':'s')+'; the current carries ½ρAv³ through it, ρ 1000 kilograms a cubic metre, and no rotor takes more than 16/27 of that: find the most the rotor can take, in watts',
  (p,x)=>qm(Q(8000*p.A,27),qm(x,qm(x,x))),
  (p,x)=>V_r25mech2(qm(Q(8000*p.A,27),qm(x,qm(x,x))),[[qm(Q(500*p.A),qm(x,qm(x,x))),'the 16/27 is left out'],[qm(Q(8000*p.A,27),qm(x,x)),'the speed is squared, not cubed'],[qm(Q(16000*p.A,27),qm(x,qm(x,x))),'the ½ is left out']]));
/* flared-outlet: the speed height leaving the runner to the height won back, h(1 − 1/k²) less the rub, in centimetres */
T('25·mech2.flare','25·mech2','metres','centimetres','the flared-outlet technique',
  (q,c)=>{ const o=pk([[2,10],[2,20],[3,10],[3,20],[4,10],[4,20],[4,30],[5,10],[5,20],[2,5],[5,5]].filter(([k,L])=>qf(q.v)<=12&&OK_r25mech2(qsub_r25mech2(qm(q.v,Q(100*(k*k-1),k*k)),Q(L))))); return o?{k:o[0],L:o[1]}:null; },
  p=>'that is the speed height of the water leaving a turbine’s runner; a gently flared pipe below it ends under the tail water with '+p.k+' times the area, so the water leaves at 1/'+p.k+' of the speed and 1/'+(p.k*p.k)+' of the speed height, and the pipe’s own rub costs '+p.L+' centimetres: find the height won back in centimetres',
  (p,x)=>qsub_r25mech2(qm(x,Q(100*(p.k*p.k-1),p.k*p.k)),Q(p.L)),
  (p,x)=>V_r25mech2(qsub_r25mech2(qm(x,Q(100*(p.k*p.k-1),p.k*p.k)),Q(p.L)),[[qsub_r25mech2(qm(x,Q(100*(p.k-1),p.k)),Q(p.L)),'the speed height is taken to fall as the speed, not its square'],[qsub_r25mech2(qm(x,Q(100)),Q(p.L)),'the speed height leaving the pipe is not taken off'],[qm(x,Q(100*(p.k*p.k-1),p.k*p.k)),'the pipe’s rub is left out']]),{par:1});
/* setting: the drop to the greatest height a runner may sit above the tail water, 10.09 m − σH, in centimetres */
T('25·mech2.set','25·mech2','metres','centimetres','the setting technique',
  (q,c)=>{ const s=pk([Q(1,20),Q(1,10),Q(3,20),Q(1,5)].filter(s=>qf(q.v)<=200&&OK_r25mech2(qsub_r25mech2(Q(1009),qm(q.v,qm(s,Q(100))))))); return s?{s}:null; },
  p=>'that is the drop across a turbine at a sea-level site; the air’s column less the vapour push at 20 °C is 10.09 metres of water, and the boiling share σ measured on a model is '+qs(p.s)+', so the runner may sit at most 10.09 m − σH above the tail water: find that height in centimetres',
  (p,x)=>qsub_r25mech2(Q(1009),qm(x,qm(p.s,Q(100)))),
  (p,x)=>V_r25mech2(qsub_r25mech2(Q(1009),qm(x,qm(p.s,Q(100)))),[[Q(1009),'the boiling share is left out, H_s taken as the air’s column less vapour'],[qsub_r25mech2(Q(1033),qm(x,qm(p.s,Q(100)))),'the vapour push is left out'],[qsub_r25mech2(Q(1009),qm(x,p.s)),'σH is left in metres while the rest is in centimetres'],[qm(x,qm(p.s,Q(100))),'σH alone is given']]),{par:1});
/* cross-flow: a straight blade's peak forward pull to the steady pull of a twisted one, the average of sin²θ over a turn, a half */
T('25·mech2.twist','25·mech2','newtons','newtons','the cross-flow technique',
  q=>OK_r25mech2(qd(q.v,Q(2)))?{}:null,
  ()=>'that is the peak forward pull of one straight blade of a rotor turning across a current, its pull going as sin²θ round the turn; twisted into a helix that wraps the whole turn, the blade has some slice at every place at once and feels the average of sin²θ over a turn, a half: find its steady pull in newtons',
  (p,x)=>qd(x,Q(2)),
  (p,x)=>V_r25mech2(qd(x,Q(2)),[[x,'the twist is taken to hold the peak pull all the way round'],[qd(x,Q(4)),'sin²θ is averaged as if sin θ were halved first'],[qm(x,Q(2)),'the twist is taken to add pull']]));
//@src
S('25·mech2.s_brook','25·mech2','litres a second','a brook timed with a bucket',()=>{ const n=pk([5,10,20,25,40,50]), w=pk(WHO); return {v:Q(n),story:w+' dams a brook with boards at '+AT()+' and times a bucket at the spout: '+n+' litres a second.'}; });
S('25·mech2.s_tide','25·mech2','metres a second','a tidal current',()=>{ const n=pk([Q(3,4),Q(3,2),Q(3)]), w=pk(WHO); return {v:n,story:w+' times a float through a tidal strait at '+AT()+': the current runs at '+(qf(n)).toString()+' metres a second.'}; });
