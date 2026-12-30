/* 28·nav4 How Is an Orbit Found From a Few Sightings? (navigation, rung 28). Techniques: six-number, own-frame, chained-centre,
   three-place, guess-correcting, two-place, date-chart, sight-plane.
   Numbers from the page: with GM = 1, 1/a = 2/|r| − |v|² (|r| = 1, |v|² = 1.21 gives 1/a = 0.79); ℓ = |h|² = a(1 − e²);
   |r| = ℓ/(1 + e cos ν); places (1, 0) and (−1.5, 0) give e_x + 1 = ℓ and −1.5 e_x + 1.5 = ℓ, so ℓ = 1.2; the balance point of
   two bodies lies d·m/(M + m) from the heavier (384 400 km over 82.3). Mass ratios, distances and angles beyond these are cases.
   No link: guess-correcting and the sight-plane technique solve small grids of vectors with decimals; the two-place search and the
   date chart step and draw a time that comes from the circle angle, never exact. */
//@nl
const W_r28nav4=(r,c)=>{ const o=[]; for(const [why,v] of c){ if(!v||!(v.p>0)||!(v.q>=1)||v.q>12||v.p>999||(r&&qe(v,r))||o.some(z=>qe(z[1],v))) continue; o.push([why,v]); } return o.slice(0,3); };
const F_r28nav4=a=>a.p/a.q;
/* six-number: the size from the distance and the speed, 1/a = 2/|r| − |v|², GM = 1 */
nl('28·nav4.size',{cite:'the six-number technique',mk:()=>pick([{v:Q(1,2)},{v:Q(1)},{v:Q(1,4)},{v:Q(3,4)},{v:Q(1,3)}]),
  say:(p,x,nm)=>'a satellite is '+nm+' units from the earth’s centre, in units where GM = 1, and its speed squared is '+qs(p.v)+'; the size rule 1/a = 2/|r| − |v|² gives the orbit’s size: give a',
  f:(x,p)=>{ if(!(x.p>0)) return null; const s=qsub(qd(Q(2),x),p.v); return qpos(s)?qi(s):null; },
  w:(x,p)=>{ const s=qsub(qd(Q(2),x),p.v); return W_r28nav4(qpos(s)?qi(s):null,[['1/a is given and not turned over',s],['the speed squared is added, not taken away',qi(qa(qd(Q(2),x),p.v))],['the 2 is left off, 1/|r| − |v|²',qpos(qsub(qi(x),p.v))?qi(qsub(qi(x),p.v)):null],['the distance is given, as if the orbit were a circle',x]]); },
  ln:(x,p,r)=>'1/a = 2/'+qs(x)+' − '+qs(p.v)+', a = '+r});
/* six-number: ℓ = |h|² = a(1 − e²) */
nl('28·nav4.ell',{cite:'the six-number technique',mk:()=>pick([{e:Q(1,2)},{e:Q(1,3)},{e:Q(1,4)},{e:Q(3,5)},{e:Q(1,5)},{e:Q(2,3)}]),
  say:(p,x,nm)=>'an orbit has size a = '+nm+' and stretch '+qs(p.e)+'; the spin squared |h|², which is ℓ when GM = 1, equals a(1 − e²): give ℓ',
  f:(x,p)=>x.p>0?qm(x,qsub(Q(1),qm(p.e,p.e))):null,
  w:(x,p)=>W_r28nav4(qm(x,qsub(Q(1),qm(p.e,p.e))),[['the stretch is not squared',qm(x,qsub(Q(1),p.e))],['the stretch squared is added',qm(x,qa(Q(1),qm(p.e,p.e)))],['the size is given, as if the orbit were a circle',x],['only a times e² is given',qm(x,qm(p.e,p.e))]]),
  ln:(x,p,r)=>'ℓ = a(1 − e²) = '+qs(x)+' × (1 − '+qs(qm(p.e,p.e))+') = '+r});
/* own-frame: the distance at true angle ν, |r| = ℓ/(1 + e cos ν) */
nl('28·nav4.dist',{cite:'the own-frame technique',mk:()=>pick([{e:Q(1,2),n:60,c:Q(1,2)},{e:Q(1,3),n:0,c:Q(1)},{e:Q(1,2),n:120,c:Q(-1,2)},{e:Q(1,4),n:180,c:Q(-1)},{e:Q(1,5),n:90,c:Q(0)},{e:Q(1,3),n:60,c:Q(1,2)}]),
  say:(p,x,nm)=>'an orbit has ℓ = '+nm+' and stretch '+qs(p.e)+'; in its own frame the place at angle '+p.n+'° from the nearest point is ℓ/(1 + e cos ν) from the centre: give that distance',
  f:(x,p)=>x.p>0?qd(x,qa(Q(1),qm(p.e,p.c))):null,
  w:(x,p)=>W_r28nav4(qd(x,qa(Q(1),qm(p.e,p.c))),[['the sign of e cos ν is turned round',qd(x,qsub(Q(1),qm(p.e,p.c)))],['ℓ is multiplied, not divided',qm(x,qa(Q(1),qm(p.e,p.c)))],['the cosine is left out, as if at the nearest point',qd(x,qa(Q(1),p.e))],['ℓ is given as the distance at any angle',x]]),
  ln:(x,p,r)=>'|r| = '+qs(x)+' ÷ (1 + '+qs(p.e)+' × cos '+p.n+'°) = '+r});
/* three-place: places 1 and k units out on opposite sides of one line: e_x + 1 = ℓ and −k e_x + k = ℓ give ℓ = 2k/(1 + k) */
nl('28·nav4.three',{cite:'the three-place technique',mk:()=>({}),
  say:(p,x,nm)=>'two places of one orbit lie on one line through the centre, on opposite sides, at 1 unit and at '+nm+' units out; each gives e · r + |r| = ℓ, and elimination of the stretch arrow’s part along the line gives ℓ: give it',
  f:x=>x.p>0&&!qe(x,Q(1))&&F_r28nav4(x)<=20?qd(qm(Q(2),x),qa(Q(1),x)):null,
  w:x=>W_r28nav4(qd(qm(Q(2),x),qa(Q(1),x)),[['the two distances are averaged',qd(qa(Q(1),x),Q(2))],['the 2 is left off',qd(x,qa(Q(1),x))],['the far distance is taken as ℓ',x],['the two equations are added, not eliminated',qa(Q(1),x)]]),
  ln:(x,p,r)=>'e_x + 1 = ℓ, −'+qs(x)+' e_x + '+qs(x)+' = ℓ: ℓ = 2 × '+qs(x)+' ÷ (1 + '+qs(x)+') = '+r});
sd('28·nav4.sizes','28·nav4','distances and sizes with GM = 1',()=>pick([1,Q(3,2),2,Q(5,4),Q(6,5),3,Q(4,3),Q(1,2)]));
//@st
const S4_r28nav4=v=>{ const f=v.p/v.q; return f>=0.001&&f<100000&&Math.abs(Number(f.toPrecision(4))-f)<=1e-9*f; };
const V_r28nav4=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!v||!(v.p>0)||!nice(v)||!S4_r28nav4(v)||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
/* chained-centre: kilometres between two bodies to the distance of their balance point from the heavier, d/(k + 1) for a mass ratio k */
T('28·nav4.bary','28·nav4','kilometres','kilometres','the chained-centre technique',
  q=>{ const k=pk([3,4,7,9,11,19,24,49,99].filter(k=>{ const v=qd(q.v,Q(k+1)); return nice(v)&&S4_r28nav4(v); })); return k?{k}:null; },
  p=>'that is the distance between two bodies, the heavier '+p.k+' times the mass of the lighter; the next body out is placed from their balance point, which lies d·m/(M + m) from the heavier: find how far the balance point is from the heavier body, in kilometres',
  (p,x)=>qd(x,Q(p.k+1)),
  (p,x)=>V_r28nav4(qd(x,Q(p.k+1)),[[qd(x,Q(p.k)),'the mass ratio is used without adding 1, m/M in place of m/(M + m)'],[qm(x,Q(p.k,p.k+1)),'the distance from the lighter body is given'],[qd(x,Q(2)),'the balance point is put halfway, as if the masses were equal']]));
//@src
S('28·nav4.s_pair','28·nav4','kilometres','a moon and its planet',()=>{ const n=pk([20000,40000,60000,80000,90000]), w=pk(WHO); return {v:Q(n),story:w+' reads off a made-up moon’s distance from its planet in a model at '+AT()+': '+n.toLocaleString('en-US')+' kilometres.'}; });
