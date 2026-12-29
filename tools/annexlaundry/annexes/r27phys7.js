/* 27·phys7 How Does a Pass-By Change a Path? (physics, rung 27). Techniques: focusing, bounce-mass, stopping, range, depth,
   many-bends, runaway, drag-trail.
   Numbers from the page: helium is 4, carbon 12, silicon 28 (share kept (24/32)²); the share kept K = ((M − m)/(M + m))²; the depth
   x = ΔE/[S] with [S] = K S_in + S_out (25 keV over 0.25 keV a nm gives 100 nm); the area caught 1 + v_e²/v_∞²; range E₀²/(2C), so
   it goes as the square of the energy; turning time as the cube of the speed; resistivity as T to the power −3/2; drag as M² and the
   heavy star's slowing time m/M of the light ones'. Neon 20, oxygen 16 and magnesium 24 are textbook masses; the [S] parts in the depth
   station and the beam energies are made-up cases.
   No link: the stopping sum and the runaway speed carry π, k, e and a log, and the far-pass bend needs G; none comes out exact.
   New unit: kiloelectronvolts, since the web's electronvolts are shown raw and a beam's energy runs to millions of them; it is
   entered by a source and left by the depth station (to nanometres). */
//@nl
const W_r27phys7=(r,c)=>{ const o=[]; for(const [why,v] of c){ if(!v||!(v.p>0)||!(v.q>=1)||v.q>12||v.p>999||(r&&qe(v,r))||o.some(z=>qe(z[1],v))) continue; o.push([why,v]); } return o.slice(0,3); };
const G_r27phys7=v=>v&&v.p>0&&v.q>=1&&v.q<=12&&v.p<=999?v:null;
const R_r27phys7=v=>{ const a=Math.round(Math.sqrt(v.p)), b=Math.round(Math.sqrt(v.q)); return a*a===v.p&&b*b===v.q?Q(a,b):null; };
/* focusing: a ball whose escape speed is r times the swarm's approach speed catches from 1 + r² of its own disc */
nl('27·phys7.focus',{cite:'the focusing technique',mk:()=>({}),
  say:(p,x,nm)=>'a planet’s escape speed is '+nm+' times the speed at which a swarm of small rocks drifts toward it from far away; every rock aimed within R√(1 + v_e²/v_∞²) is caught, so give how many times the planet’s own disc the catching area is',
  f:x=>x.p>0?G_r27phys7(qa(Q(1),qm(x,x))):null,
  w:x=>W_r27phys7(qa(Q(1),qm(x,x)),[['the 1 for the disc itself is left out',qm(x,x)],['the speed ratio is not squared',qa(Q(1),x)],['the 1 is added before squaring',qm(qa(Q(1),x),qa(Q(1),x))],['the area is taken as the disc at any speed',Q(1)]]),
  ln:(x,p,r)=>'1 + v_e²/v_∞² = 1 + ('+qs(x)+')² = '+r});
/* range: with the log held fixed, E² falls in a straight line with distance, so the range goes as the square of the starting energy */
nl('27·phys7.range',{cite:'the range technique',mk:()=>({}),
  say:(p,x,nm)=>'ions of one kind are sent into a wafer, and a second beam starts with '+nm+' times the energy of the first; with the log held fixed the range is E₀²/(2C): give how many times as deep the second beam stops',
  f:x=>x.p>0&&!qe(x,Q(1))?G_r27phys7(qm(x,x)):null,
  w:x=>W_r27phys7(qm(x,x),[['the range is taken to grow as the energy',x],['the 2 of 2C is taken as a second factor of the energy',qm(Q(2),qm(x,x))],['the energy is cubed',qm(x,qm(x,x))],['the range is taken to fall as the energy rises',qi(qm(x,x))]]),
  ln:(x,p,r)=>'range goes as E₀²: ('+qs(x)+')² = '+r});
/* many-bends: the turning time grows as the cube of the speed */
nl('27·phys7.turn',{cite:'the many-bends technique',mk:()=>({}),
  say:(p,x,nm)=>'one electron crosses a charge gas '+nm+' times as fast as another in the same gas; the turning time goes as v³ over n ln Λ, so give how many times as long the faster one keeps its first direction',
  f:x=>x.p>0&&!qe(x,Q(1))?G_r27phys7(qm(x,qm(x,x))):null,
  w:x=>W_r27phys7(qm(x,qm(x,x)),[['the time is taken to grow as the speed',x],['the time is taken to grow as the square of the speed',qm(x,x)],['the faster electron is taken to turn sooner',qi(qm(x,qm(x,x)))],['the bends are added straight, so the time goes as the speed to the fourth',qm(qm(x,x),qm(x,x))]]),
  ln:(x,p,r)=>'τ goes as v³: ('+qs(x)+')³ = '+r});
/* runaway: the resistivity of a charge gas goes as T to the power −3/2, whatever the count of charges */
nl('27·phys7.resist',{cite:'the runaway technique',mk:()=>({}),
  say:(p,x,nm)=>'a charge gas is heated until its temperature is '+nm+' times what it was, its count of charges the same; its resistivity goes as ln Λ over T to the power 3/2, the log held fixed: give how many times the old resistivity the new one is',
  f:x=>{ if(!(x.p>0)||qe(x,Q(1))) return null; const s=R_r27phys7(x); return s?G_r27phys7(qi(qm(x,s))):null; },
  w:x=>{ const s=R_r27phys7(x); if(!s) return []; const r=qi(qm(x,s)); return W_r27phys7(r,[['a hotter gas is taken to resist more, as a metal does',qm(x,s)],['the power 3/2 is taken as 1',qi(x)],['the square root is left out, so the power is taken as 2',qi(qm(x,x))],['only the square root is taken',qi(s)]]); },
  ln:(x,p,r)=>'resistivity goes as T^(−3/2): 1 ÷ ('+qs(x)+' × √'+qs(x)+') = '+r});
/* drag-trail: the drag grows as the square of the heavy body's mass */
nl('27·phys7.drag',{cite:'the drag-trail technique',mk:()=>({}),
  say:(p,x,nm)=>'a star '+nm+' times the mass of another moves at the same speed through the same crowd of light stars; the drag is 4πG²M²ρ ln Λ/V², so give how many times the other’s drag it feels',
  f:x=>{ const n=wh(x); return n&&n>=2&&n<=30?G_r27phys7(qm(x,x)):null; },
  w:x=>W_r27phys7(qm(x,x),[['the drag is taken to grow as the mass',x],['the mass is cubed',qm(x,qm(x,x))],['the drag is taken as the same, as if only the crowd mattered',Q(1)],['the 2 of M² is taken as a factor',qm(Q(2),x)]]),
  ln:(x,p,r)=>'drag goes as M²: '+qs(x)+'² = '+r});
/* drag-trail: the heavy body's slowing time is m/M of a light one's */
nl('27·phys7.sink',{cite:'the drag-trail technique',mk:()=>({}),
  say:(p,x,nm)=>'a star '+nm+' times the mass of the sun-like stars round it moves through their cluster; its slowing time is V³/(4πG²Mρ ln Λ), so give what share of a light star’s time it takes to lose its speed and sink',
  f:x=>{ const n=wh(x); return n&&n>=2&&n<=12?qi(x):null; },
  w:x=>W_r27phys7(qi(x),[['the heavy star is taken to need longer, by its mass',x],['the time is taken to fall as the square of the mass, as the drag grows',qi(qm(x,x))],['the light star’s own mass is added in',qi(qa(x,Q(1)))],['the time is taken as the same for all',Q(1)]]),
  ln:(x,p,r)=>'t_heavy ÷ t_light = m ÷ M = 1 ÷ '+qs(x)+' = '+r});
sd('27·phys7.ratios','27·phys7','speed, energy, mass and warmth ratios',()=>pick([2,3,4,5,10,Q(1,2),Q(1,4),Q(3,2),Q(5,2),9,16,Q(1,4)]));
//@st
SING['kiloelectronvolts']='kiloelectronvolt';
const S4_r27phys7=v=>{ const f=qf(v); return f>=0.001&&f<100000&&Math.abs(Number(f.toPrecision(4))-f)<=1e-9*f; };
const V_r27phys7=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!v||!(v.p>0)||!nice(v)||!S4_r27phys7(v)||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
const A_r27phys7=[['carbon',12],['oxygen',16],['neon',20],['silicon',28],['magnesium',24]];
/* bounce-mass: the energy of a helium core to the energy it keeps when bounced straight back by an atom of mass M at rest */
T('27·phys7.bounce','27·phys7','kiloelectronvolts','kiloelectronvolts','the bounce-mass technique',
  q=>{ const c=pk(A_r27phys7.filter(([n,M])=>{ const v=qm(q.v,Q((M-4)*(M-4),(M+4)*(M+4))); return nice(v)&&S4_r27phys7(v)&&qf(q.v)<=20000; })); return c?{n:c[0],M:c[1]}:null; },
  p=>'that is the energy of a helium core, mass 4, sent at a film of '+p.n+' atoms, mass '+p.M+', at rest; a core bounced straight back keeps the share ((M − m)/(M + m))² of its energy, since energy and momentum are both kept: find the energy it comes back with in kiloelectronvolts',
  (p,x)=>qm(x,Q((p.M-4)*(p.M-4),(p.M+4)*(p.M+4))),
  (p,x)=>V_r27phys7(qm(x,Q((p.M-4)*(p.M-4),(p.M+4)*(p.M+4))),[[qm(x,Q(p.M-4,p.M+4)),'the share is not squared'],[qm(x,Q(8*p.M,(p.M+4)*(p.M+4))),'the energy handed to the atom is given, not the energy kept'],[qm(x,Q((p.M-4)*(p.M-4),p.M*p.M)),'the core’s mass is left out of the bottom'],[qm(x,Q(4,p.M)),'the share is taken as the core’s mass over the atom’s']]));
/* depth: kiloelectronvolts below the top edge K E₀ to the depth of the bouncing atom, x = ΔE/[S], [S] = K S_in + S_out */
T('27·phys7.depth','27·phys7','kiloelectronvolts','nanometres','the depth technique',
  q=>{ const c=pk([[Q(3,4),Q(1,5),Q(1,10),'3/4','0.2','0.1'],[Q(1,2),Q(1,5),Q(1,10),'1/2','0.2','0.1'],[Q(3,4),Q(2,5),Q(1,5),'3/4','0.4','0.2'],[Q(1,2),Q(3,10),Q(1,4),'1/2','0.3','0.25'],[Q(1,4),Q(2,5),Q(3,20),'1/4','0.4','0.15']].filter(c=>{ const v=qd(q.v,qa(qm(c[0],c[1]),c[2])); return nice(v)&&S4_r27phys7(v)&&qf(v)<=5000; })); return c?{K:c[0],si:c[1],so:c[2],tK:c[3],ti:c[4],to:c[5]}:null; },
  p=>'that is how far below the top edge K E₀ a bounced core’s energy lies, for cores bounced by atoms that keep K = '+p.tK+' of the energy, in a layer where the loss is '+p.ti+' keV a nanometre on the way in and '+p.to+' keV a nanometre on the way out; the depth is that energy over [S] = K S_in + S_out: find the depth in nanometres',
  (p,x)=>qd(x,qa(qm(p.K,p.si),p.so)),
  (p,x)=>V_r27phys7(qd(x,qa(qm(p.K,p.si),p.so)),[[qd(x,qa(p.si,p.so)),'the bounce share K is left off the loss on the way in'],[qd(x,p.so),'only the loss on the way out is counted'],[qd(x,qa(p.si,qm(p.K,p.so))),'K is put on the way out, not the way in'],[qm(x,qa(qm(p.K,p.si),p.so)),'the energy is multiplied by [S]']]));
//@src
S('27·phys7.s_beam','27·phys7','kiloelectronvolts','a beam of helium cores',()=>{ const n=pk([1000,1500,2000,2500,3000]), w=pk(WHO); return {v:Q(n),story:w+' sets a beam of helium cores at '+AT()+' to '+n.toLocaleString('en-US')+' kiloelectronvolts each.'}; });
S('27·phys7.s_drop','27·phys7','kiloelectronvolts','a band in a record of bounced energies',()=>{ const n=pk([10,15,20,25,30,40,50]), w=pk(WHO); return {v:Q(n),story:w+' reads a record of bounced helium cores at '+AT()+': the band from one metal layer is '+n+' kiloelectronvolts wide.'}; });
