/* 14·mech3 How Much Thrust Can a Disc of Air Give? (engines, rung 14). Techniques: jet-share, advance, duct, crosswind, requirements.
   Numbers only from the page: 1500 N at 50 m/s, jets of 100 and 60 m/s; the useful share 2 ÷ (1 + Vj/V); a propeller turning 40 times
   a second; a ducted disc needs ½Tw against the bare disc's Tv; air 1.2 kg a cubic metre, a kite with lift number 1, lift over drag 5,
   best pay-out at a third of the wind, P = 2/27 ρ A C (L/D)² v³; the take-off line (W/S) ÷ 2400 and the chart's rows at 300, 406, 500
   and 600 N/m². Other speeds, turn rates, areas and weights are made-up cases.
   No link: the advance ratio itself, V ÷ nD, needs the diameter's decimals and is carried as the advance per turn instead. */
//@nl
const W_r14mech3=(r,c)=>{ const o=[]; for(const [why,v] of c){ if(!v||!(v.p>0)||!(v.q>=1)||v.p>999||v.q>12||(r&&qe(v,r))||o.some(z=>qe(z[1],v))) continue; o.push([why,v]); } return o.slice(0,3); };
/* jet-share: the useful share from the jet speed over the flying speed, 2 ÷ (1 + Vj/V) */
nl('14·mech3.share',{cite:'the jet-share technique',mk:()=>({}),
  say:(p,x,nm)=>'a propeller throws its air back at '+nm+' times the speed it flies; give the share of the power it spends that becomes useful',
  f:x=>qpos(x)&&qlt(Q(1),x)&&qlt(x,Q(40))?qd(Q(2),qa(Q(1),x)):null,
  w:x=>W_r14mech3(qd(Q(2),qa(Q(1),x)),[['the flying speed over the jet speed is taken',qd(Q(1),x)],['the 2 is left off the top',qd(Q(1),qa(Q(1),x))],['the one is left out below',qd(Q(2),x)]]),
  ln:(x,p,r)=>'2 ÷ (1 + '+qs(x)+') = '+r});
/* crosswind: the pay-out speed that gives the most power, a third of the wind's */
nl('14·mech3.payout',{cite:'the crosswind technique',mk:()=>({}),
  say:(p,x,nm)=>'a kite is flown across a wind of '+nm+' m/s and its line drives a generator; give the pay-out speed of the line, in m/s, that gives the most power',
  f:x=>qpos(x)&&qlt(x,Q(40))?qd(x,Q(3)):null,
  w:x=>W_r14mech3(qd(x,Q(3)),[['half the wind’s speed is taken, as for paddles',qd(x,Q(2))],['the line is paid out as fast as the wind',x],['two thirds is taken, the wind left along the line',qm(x,Q(2,3))]]),
  ln:(x,p,r)=>'r(1 − r)² is greatest at r = 1/3: '+qs(x)+' ÷ 3 = '+r});
/* requirements: a take-off line, least thrust share = wing loading ÷ R, R set by the runway (2400 for the page's; others made-up cases) */
const R_r14mech3=x=>[2400,2000,3000,1800,1200,3600,4800,1600].find(R=>sm(qd(x,Q(R)))&&qlt(qd(x,Q(R)),Q(1,2)))||2400;
nl('14·mech3.takeoff',{cite:'the requirements technique',mk:()=>({}),
  say:(p,x,nm)=>'a light plane’s wing loading is '+nm+' N/m², and its runway asks for a thrust share of at least the wing loading over '+R_r14mech3(x)+'; give that least thrust share',
  f:x=>{ const n=wh(x); if(!n||n<50||n>1200) return null; const R=R_r14mech3(x), r=qd(x,Q(R)); return sm(r)&&qlt(r,Q(1,2))?r:null; },
  w:x=>{ const R=R_r14mech3(x); return W_r14mech3(qd(x,Q(R)),[['the share is doubled, the runway number halved',qd(x,Q(R/2))],['the line is read as '+R+' over the wing loading',qd(Q(R),x)],['the share left over, 1 less it, is given',qsub(Q(1),qd(x,Q(R)))]]); },
  ln:(x,p,r)=>qs(x)+' ÷ '+R_r14mech3(x)+' = '+r});
sd('14·mech3.ratios','14·mech3','speed ratios, winds and wing loadings',()=>pick([2,3,4,5,Q(6,5),Q(3,2),6,9,12,15,300,400,600,800,1200]));
//@st
const V_r14mech3=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!v||!(v.p>0)||!(v.q>=1)||qe(v,r)||!nice(v)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
/* jet-share: newtons of thrust to watts spent, T(V + Vj) ÷ 2 */
T('14·mech3.spent','14·mech3','newtons','watts','the jet-share technique',
  q=>{ if(!(q.v.p>0)) return null; const c=pk([[50,100],[50,60],[40,60],[30,50],[60,80],[20,40]].filter(([V,J])=>nice(qm(q.v,Q(V+J,2))))); return c?{V:c[0],J:c[1]}:null; },
  p=>'that is the thrust of a propeller on a plane flying at '+p.V+' m/s, throwing its air back at '+p.J+' m/s; the power spent is the energy of motion added each second: find it, in watts',
  (p,x)=>qm(x,Q(p.V+p.J,2)),
  (p,x)=>V_r14mech3(qm(x,Q(p.V+p.J,2)),[[qm(x,Q(p.V)),'only the useful power, thrust times flying speed, is counted'],[qm(x,Q(p.J)),'the thrust is multiplied by the jet speed'],[qm(x,Q(p.J-p.V,2)),'only the energy left in the jet is counted'],[qm(x,Q(p.V+p.J)),'the half is left out']]));
/* advance: metres a second of flight to metres moved in one turn, V ÷ n */
T('14·mech3.turn','14·mech3','metres a second','metres','the advance technique',
  q=>{ if(!(q.v.p>0)||qf(q.v)>300) return null; const n=pk([20,25,30,40,50].filter(n=>nice(qd(q.v,Q(n))))); return n?{n}:null; },
  p=>'that is a plane’s flying speed, and its propeller turns '+p.n+' times a second: find how far the plane moves in one turn, the advance the propeller is matched by, in metres',
  (p,x)=>qd(x,Q(p.n)),
  (p,x)=>V_r14mech3(qd(x,Q(p.n)),[[qm(x,Q(p.n)),'the speed is multiplied by the turns'],[qd(x,Q(2*p.n)),'each blade is counted as a turn'],[qd(Q(p.n),x),'the turns are divided by the speed']]));
/* duct: newtons of thrust to watts, ½Tw for a ducted disc whose stream leaves at w */
T('14·mech3.duct','14·mech3','newtons','watts','the duct technique',
  q=>{ if(!(q.v.p>0)) return null; const w=pk([4,5,6,8,9,10,12].filter(w=>nice(qm(q.v,Q(w,2))))); return w?{w}:null; },
  p=>'that is the thrust of a hovering rotor in a short duct with a rounded lip, so its stream cannot narrow and leaves at the '+p.w+' m/s it has through the disc: find the power it needs, in watts',
  (p,x)=>qm(x,Q(p.w,2)),
  (p,x)=>V_r14mech3(qm(x,Q(p.w,2)),[[qm(x,Q(p.w)),'the bare disc’s rule, thrust times speed, is used'],[qm(x,Q(2*p.w)),'the speed far below a bare disc, twice that at it, is used'],[qm(x,Q(p.w*p.w,2)),'the speed is squared']]));
/* crosswind: square metres of kite to watts, 2/27 ρ A C (L/D)² v³ with ρ = 1.2 and C = 1 */
T('14·mech3.kite','14·mech3','square metres','watts','the crosswind technique',
  q=>{ if(!(q.v.p>0)||qf(q.v)>200) return null; const c=pk([[3,5],[6,5],[6,4],[3,6],[9,4],[6,6],[9,5]].filter(([v,G])=>nice(qm(q.v,Q(4*G*G*v*v*v,45))))); return c?{v:c[0],G:c[1]}:null; },
  p=>'that is a stiff kite’s area, with lift number 1 and lift '+p.G+' times its drag, flown across a '+p.v+' m/s wind with its line paid out at a third of the wind’s speed; air is 1.2 kg a cubic metre and the power is 2/27 times the density, the area, the lift number, lift over drag squared and the wind’s speed cubed: find the power, in watts',
  (p,x)=>qm(x,Q(4*p.G*p.G*p.v*p.v*p.v,45)),
  (p,x)=>V_r14mech3(qm(x,Q(4*p.G*p.G*p.v*p.v*p.v,45)),[[qm(x,Q(4*p.G*p.v*p.v*p.v,45)),'lift over drag is not squared'],[qm(x,Q(4*p.G*p.G*p.v*p.v,45)),'the wind’s speed is squared, not cubed'],[qm(x,Q(p.G*p.G*p.v*p.v*p.v*3,40)),'the line is paid out at half the wind’s speed, giving 1/8 for 4/27'],[qm(x,Q(8*p.v*p.v*p.v,25)),'the turbine’s 16/27 is used, as if the kite swept only its own area']]));
/* requirements: newtons of weight to square metres of wing at the design point's wing loading */
T('14·mech3.wing','14·mech3','newtons','square metres','the requirements technique',
  q=>{ if(!(q.v.p>0)) return null; const L=pk([300,400,500,600].filter(L=>nice(qd(q.v,Q(L)))&&qf(q.v)/L>=1&&qf(q.v)/L<=500)); return L?{L}:null; },
  p=>'that is a light plane’s weight, and its chart of requirements puts the design point at a wing loading of '+p.L+' N/m²: find the wing area, in square metres',
  (p,x)=>qd(x,Q(p.L)),
  (p,x)=>V_r14mech3(qd(x,Q(p.L)),[[qd(Q(p.L),x),'the wing loading is divided by the weight'],[qd(x,Q(2400)),'the take-off line’s 2400 is taken as the wing loading'],[qd(x,Q(2*p.L)),'the area is halved, one wing on each side']]));
/* requirements: newtons of weight to newtons of thrust, the largest share asked at the design point */
T('14·mech3.engine','14·mech3','newtons','newtons','the requirements technique',
  q=>{ if(!(q.v.p>0)) return null; const c=pk([[300,13,22,14],[500,21,14,13],[600,25,12,13]].filter(c=>nice(qm(q.v,Q(Math.max(c[1],c[2],c[3]),100))))); return c?{L:c[0],t:c[1],c:c[2],k:c[3]}:null; },
  p=>'that is a light plane’s weight; at its wing loading of '+p.L+' N/m² take-off asks for a thrust share of at least '+(p.t/100)+', cruise '+(p.c/100)+' and climb '+(p.k/100)+': find the least thrust that meets them all, in newtons',
  (p,x)=>qm(x,Q(Math.max(p.t,p.c,p.k),100)),
  (p,x)=>V_r14mech3(qm(x,Q(Math.max(p.t,p.c,p.k),100)),[[qm(x,Q(p.c,100)),'the engine is sized for cruise alone'],[qm(x,Q(Math.min(p.t,p.c,p.k),100)),'the smallest share is taken'],[qd(x,Q(Math.max(p.t,p.c,p.k),100)),'the weight is divided by the share']]));
//@src
S('14·mech3.s_thrust','14·mech3','newtons','thrust a plane needs',()=>{ const n=pk([600,1000,1500,2000,3000,6000]), w=pk(WHO); return {v:Q(n),story:w+' reads off a plane’s sheet at '+AT()+' the thrust it needs in cruise: '+n.toLocaleString('en-US')+' newtons.'}; });
S('14·mech3.s_kite','14·mech3','square metres','a stiff kite',()=>{ const n=pk([5,10,15,20,30]), w=pk(WHO); return {v:Q(n),story:w+' unpacks a stiff kite at '+AT()+': '+n+' square metres of wing.'}; });
