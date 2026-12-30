/* 28·nav5 What Happens Near the Balance Points of Two Bodies? (navigation, rung 28). Techniques: frame-map, frame-number,
   pass-mark, slow-path, held-orbit, lane-swap.
   Numbers from the page: J = 2W − v²; the pass mark T = a_P/a + 2√(a(1 − e²)/a_P) cos i, and the meeting speed v_P√(3 − T);
   two moons gain on each other at (3/2)n Δa/a, meeting once in P ÷ ((3/2)Δa/a) (0.695 days over 4.95 × 10⁻⁴, about 1400 days);
   their shifts are in inverse share to their masses (100 km in all). Orbit sizes, tilts of 0° and 60°, periods, gaps and mass
   ratios beyond the page's are made-up cases.
   No link: the frame map's flat points and the neck's width come from fitted values (11.3, −4.15) and roots that are not exact;
   the held-orbit technique chooses among families of orbits and gives no amount. */
//@nl
const W_r28nav5=(r,c)=>{ const o=[]; for(const [why,v] of c){ if(!v||!(v.p>0)||!(v.q>=1)||v.q>12||v.p>999||(r&&qe(v,r))||o.some(z=>qe(z[1],v))) continue; o.push([why,v]); } return o.slice(0,3); };
const R_r28nav5=v=>{ if(!v||!(v.p>0)) return null; const a=Math.round(Math.sqrt(v.p)), b=Math.round(Math.sqrt(v.q)); return a*a===v.p&&b*b===v.q?Q(a,b):null; };
/* frame-number: J = 2W − v² for a coasting body */
nl('28·nav5.jnum',{cite:'the frame-number technique',mk:()=>pick([{s:Q(1,2)},{s:Q(1)},{s:Q(1,3)},{s:Q(3,2)},{s:Q(2)}]),
  say:(p,x,nm)=>'a coasting body sits where twice the frame map, 2W, is '+nm+' in the units of the gap and the turning rate, and its speed in the turning frame is '+qs(p.s)+'; the frame number it keeps is J = 2W − v²: give J',
  f:(x,p)=>{ if(!(x.p>0)) return null; const j=qsub(x,qm(p.s,p.s)); return qpos(j)?j:null; },
  w:(x,p)=>W_r28nav5(qsub(x,qm(p.s,p.s)),[['the speed is not squared',qpos(qsub(x,p.s))?qsub(x,p.s):null],['the speed squared is added, as for an energy',qa(x,qm(p.s,p.s))],['2W is doubled again',qsub(qm(x,Q(2)),qm(p.s,p.s))],['the speed is left out, as if the body were at rest',x]]),
  ln:(x,p,r)=>'J = 2W − v² = '+qs(x)+' − '+qs(qm(p.s,p.s))+' = '+r});
/* pass-mark: a body on a circle A times the planet's radius, tilted by i: T = 1/A + 2√A cos i */
nl('28·nav5.mark',{cite:'the pass-mark technique',mk:()=>pick([{i:0,c:Q(1)},{i:60,c:Q(1,2)}]),
  say:(p,x,nm)=>'a small body goes round the sun on a circle '+nm+' times the radius of a planet’s circle, tilted '+p.i+'° to the planet’s plane; with no stretch its pass mark is T = a_P/a + 2√(a/a_P) cos i: give T',
  f:(x,p)=>{ const s=R_r28nav5(x); return s&&x.p*9>=x.q&&x.p<=16*x.q?qa(qi(x),qm(Q(2),qm(s,p.c))):null; },
  w:(x,p)=>{ const s=R_r28nav5(x); if(!s) return []; return W_r28nav5(qa(qi(x),qm(Q(2),qm(s,p.c))),[['the square root is not taken',qa(qi(x),qm(Q(2),qm(x,p.c)))],['the ratio in the first term is turned over',qa(x,qm(Q(2),qm(s,p.c)))],['the 2 is left off the second term',qa(qi(x),qm(s,p.c))],['the tilt is left out',qa(qi(x),qm(Q(2),s))]]); },
  ln:(x,p,r)=>{ const s=R_r28nav5(x); return 'T = 1/'+(x.q===1?qs(x):'('+qs(x)+')')+' + 2 × '+qs(s)+' × cos '+p.i+'° = '+r; }});
/* pass-mark: the meeting speed at the planet's distance, √(3 − T) of the planet's own speed */
nl('28·nav5.meet',{cite:'the pass-mark technique',mk:()=>({}),
  say:(p,x,nm)=>'a body’s pass mark with a planet is '+nm+'; where it meets the planet its speed relative to the planet is v_P√(3 − T): give that speed as a share of the planet’s own speed',
  f:x=>{ if(!(x.p>0)) return null; const d=qsub(Q(3),x); return qpos(d)?R_r28nav5(d):null; },
  w:x=>{ const d=qsub(Q(3),x), r=qpos(d)?R_r28nav5(d):null; return W_r28nav5(r,[['the square root is not taken',d],['the root of the mark itself is taken, not of 3 less the mark',R_r28nav5(x)],['the 3 is taken as 4',R_r28nav5(qsub(Q(4),x))],['the root is halved, as if each body met the other halfway',r?qd(r,Q(2)):null]]); },
  ln:(x,p,r)=>'√(3 − '+qs(x)+') = '+r});
sd('28·nav5.marks','28·nav5','orbit ratios, marks and frame numbers',()=>pick([pick([4,Q(1,4),Q(9,4),Q(4,9),9,Q(1,9)]),pick([2,Q(11,4),Q(26,9),Q(23,9),Q(3,4)]),pick([3,4,5,6])]));
//@st
const S4_r28nav5=v=>{ const f=v.p/v.q; return f>=0.001&&f<100000&&Math.abs(Number(f.toPrecision(4))-f)<=1e-9*f; };
const V_r28nav5=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!v||!(v.p>0)||!nice(v)||!S4_r28nav5(v)||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
/* lane-swap: days a lap to days between meetings, P ÷ ((3/2)Δa/a) */
T('28·nav5.lanes','28·nav5','days','days','the lane-swap technique',
  q=>{ const g=pk([600,1000,1500,2000,3000].filter(g=>{ const v=qm(q.v,Q(2*g,3)); return nice(v)&&S4_r28nav5(v)&&qf(v)<=9999; })); return g?{g}:null; },
  p=>'that is how long a small moon takes to go once round its planet, and a second moon shares almost the same circle, its radius larger by one part in '+p.g.toLocaleString('en-US')+'; the inner one gains (3/2)Δa/a of a lap each lap: find the days between their meetings',
  (p,x)=>qm(x,Q(2*p.g,3)),
  (p,x)=>V_r28nav5(qm(x,Q(2*p.g,3)),[[qm(x,Q(p.g)),'the 3/2 is left out, as if the turning rate changed as the radius'],[qm(x,Q(3*p.g,2)),'the 3/2 is turned over'],[qm(x,Q(p.g,3)),'the gap is counted twice, once for each moon']]));
/* lane-swap: kilometres the lanes swap by in all to the shift of the heavier moon, in inverse share to its mass */
T('28·nav5.shift','28·nav5','kilometres','kilometres','the lane-swap technique',
  q=>{ const k=pk([2,3,4,5,9,11].filter(k=>{ const v=qd(q.v,Q(k+1)); return nice(v)&&S4_r28nav5(v)&&qf(q.v)<=1000; })); return k?{k}:null; },
  p=>'that is how far two moons sharing almost one circle swap lanes in all, and one has '+p.k+' times the other’s mass; the pushes are equal and opposite, so each moves in inverse share to its mass: find how far the heavier one moves, in kilometres',
  (p,x)=>qd(x,Q(p.k+1)),
  (p,x)=>V_r28nav5(qd(x,Q(p.k+1)),[[qm(x,Q(p.k,p.k+1)),'the lighter moon’s shift is given'],[qd(x,Q(p.k)),'the mass ratio is used without adding 1'],[qd(x,Q(2)),'the two are taken to move the same']]));
//@src
S('28·nav5.s_moon','28·nav5','days','a small moon’s lap',()=>{ const n=pk([Q(3,5),Q(3,4),Q(6,5),Q(3,2),Q(9,10)]), w=pk(WHO); return {v:n,story:w+' times a small moon of a ringed planet at '+AT()+': it goes round once in '+qs(n)+' days.'}; });
S('28·nav5.s_swap','28·nav5','kilometres','two moons swapping lanes',()=>{ const n=pk([60,80,100,120,150]), w=pk(WHO); return {v:Q(n),story:w+' finds at '+AT()+' that two small moons sharing one orbit swap lanes by '+n+' kilometres in all.'}; });
