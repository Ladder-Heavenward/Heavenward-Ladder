/* 27·phys5 What Shapes Can an Orbit Take? (physics, rung 27). Techniques: two-body, energy-curve, orbit-statement,
   cube-law, closing, shifted-pull, tilt-trade.
   Numbers from the page: the joined mass μ = m₁m₂ ÷ (m₁ + m₂), the Earth 81.3 Moons giving μ ≈ 0.988 m₂ and a balance point 4 670 km
   from the Earth's centre, the gap over (1 + the mass ratio); E = −k ÷ (r₁ + r₂); β² = 1 − μk/L²; swings √(3 + β) a turn for f ∝ r^β;
   r_s about 29.5 km for 10 Suns, the last circle at 3r_s, a sixteenth of mc² given off; e_max² = 1 − (5/3)cos² i₀. Other masses,
   gaps, radii and powers are made-up cases.
   No link: the orbit-statement technique's fifth-power pull is a shape, not a count, and the Moon's β ≈ 0.9915 is not exact. */
//@nl
const W_r27phys5=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isInteger(v)&&v>0?Q(v):null):v; if(!q||!(q.p>0)||!(q.q>=1)||q.p>999||q.q>12||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
const G_r27phys5=v=>v&&v.p>0&&v.q>=1&&v.q<=12&&v.p<=999?v:null;
/* two-body: a heavier body k times the lighter gives μ = m₁m₂/(m₁ + m₂) = k/(k + 1) of the lighter one's mass */
nl('27·phys5.joined',{cite:'the two-body technique',mk:()=>({}),
  say:(p,x,nm)=>'two bodies pull only on each other, the heavier '+nm+' times the lighter; give the joined mass μ = m₁m₂/(m₁ + m₂) as a share of the lighter one’s mass',
  f:x=>qpos(x)&&!qlt(x,Q(1))?G_r27phys5(qd(x,qa(x,Q(1)))):null,
  w:x=>W_r27phys5(qd(x,qa(x,Q(1))),[['the heavier one’s share of the total is turned round, 1/(k + 1)',qd(Q(1),qa(x,Q(1)))],['the heavier body is taken as held still, so μ is the lighter mass',Q(1)],['the fraction is turned upside down',qd(qa(x,Q(1)),x)],['the masses are multiplied and not divided',x]]),
  ln:(x,p,r)=>qs(x)+' ÷ ('+qs(x)+' + 1) = '+r});
/* energy-curve: under the square law the turning radii add to −k/E, so the size of E is k ÷ (r₁ + r₂) */
nl('27·phys5.energy',{cite:'the energy-curve technique',mk:()=>({k:pick([12,24,60,120]),r:pick([2,3,4,6])}),
  say:(p,x,nm)=>'in made-up units where k = '+p.k+', a body under the square-law pull swings between turning radii '+nm+' and '+p.r+'; give the size of its energy, which is negative',
  f:(x,p)=>qpos(x)?G_r27phys5(qd(Q(p.k),qa(x,Q(p.r)))):null,
  w:(x,p)=>W_r27phys5(qd(Q(p.k),qa(x,Q(p.r))),[['the circle’s least energy k/2r is used with the sum as the radius',qd(Q(p.k),qm(Q(2),qa(x,Q(p.r))))],['only the near radius is used',qd(Q(p.k),x)],['the radii are multiplied, not added',qd(Q(p.k),qm(x,Q(p.r)))],['the fraction is turned upside down',qd(qa(x,Q(p.r)),Q(p.k))]]),
  ln:(x,p,r)=>'|E| = k ÷ (r₁ + r₂) = '+p.k+' ÷ ('+qs(x)+' + '+p.r+') = '+r});
/* cube-law: with L² equal to s times μk, the orbit statement's pace is β² = 1 − 1/s */
nl('27·phys5.cube',{cite:'the cube-law technique',mk:()=>({}),
  say:(p,x,nm)=>'a puck on an air table is pulled at k/r³, and its spin squared L² is '+nm+' times μk, so spin wins; give β² = 1 − μk/L² in its orbit statement',
  f:x=>qpos(x)&&qlt(Q(1),x)?G_r27phys5(qsub(Q(1),qd(Q(1),x))):null,
  w:x=>W_r27phys5(qsub(Q(1),qd(Q(1),x)),[['the ratio is not turned over, 1 − s',null],['the one is left out, μk/L² alone',qd(Q(1),x)],['the ratio less 1 is given',qsub(x,Q(1))],['the one is added, not taken off',qa(Q(1),qd(Q(1),x))]]),
  ln:(x,p,r)=>'β² = 1 − 1/'+qs(x)+' = '+r});
/* closing: a circle nudged under a pull f ∝ r^β swings in and out √(3 + β) times a turn */
nl('27·phys5.swings',{cite:'the closing technique',mk:()=>({}),
  say:(p,x,nm)=>'a body circles under a central pull that grows as the distance to the power '+nm+'; nudged, it swings in and out √(3 + β) times a turn: give that count',
  f:x=>{ const b=wh(x); if(!(b>=1)||b>100) return null; const s=Math.round(Math.sqrt(3+b)); return s*s===3+b?Q(s):null; },
  w:x=>{ const b=wh(x), s=Math.round(Math.sqrt(3+b)); return W_r27phys5(Q(s),[['the root is not taken',3+b],['the power itself is taken as the count',b],['the square law’s one swing a turn is taken for every pull',1],['the spring’s two swings a turn are taken for every pull',2],['the 3 is taken off, not added',(()=>{ const t=b-3, u=Math.round(Math.sqrt(t)); return t>0&&u*u===t?u:null; })()]]); },
  ln:(x,p,r)=>'√(3 + '+qs(x)+') = '+r});
/* tilt-trade: from a round start at tilt i₀ with cos² i₀ = 1/n, e_max² = 1 − (5/3)cos² i₀ = 1 − 5/(3n) */
nl('27·phys5.tilt',{cite:'the tilt-trade technique',mk:()=>({}),
  say:(p,x,nm)=>'a satellite starts on a round orbit tilted so that cos² i₀ is 1 over '+nm+', steeper than 39.2°, and a distant moon’s averaged pull trades its tilt for stretch; give e_max² = 1 − (5/3)cos² i₀, the square of the most stretch it reaches',
  f:x=>{ const n=wh(x); return n>=2&&n<=60?G_r27phys5(qsub(Q(1),Q(5,3*n))):null; },
  w:x=>{ const n=wh(x); return W_r27phys5(qsub(Q(1),Q(5,3*n)),[['the 5/3 is left out',qsub(Q(1),Q(1,n))],['the 5/3 is turned over',qsub(Q(1),Q(3,5*n))],['the tilt’s part itself is given',Q(5,3*n)],['cos² i₀ is taken as the count itself, not one over it',null]]); },
  ln:(x,p,r)=>'1 − 5/3 × 1/'+qs(x)+' = '+r});
sd('27·phys5.counts','27·phys5','mass ratios, radii, powers and tilts',()=>pick([pick([1,2,3,4,5,9,11]),pick([2,4,6,8]),pick([2,4,Q(4,3),Q(3,2)]),pick([1,6,13,22]),pick([2,3,4,5,10])]));
//@st
const SI_r27phys5=v=>{ if(!v||!(v.p>0)||!(v.q>=1)) return false; for(const E of [9,6,3,0,-3,-6,-9]){ const k=1-E; let n=v.p, d=v.q; if(k>=0) n=n*Math.pow(10,k); else d=d*Math.pow(10,-k); if(n%d===0){ const t=n/d; if(t>=10&&t<10000) return true; } } return false; };
const OK_r27phys5=v=>!!v&&v.p>0&&v.q>=1&&nice(v)&&SI_r27phys5(v)&&qf(v)<=99999;
const V_r27phys5=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!OK_r27phys5(v)||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
/* two-body: kilometres between two bodies to the balance point's distance from the heavier one's centre, the gap over (k + 1) */
T('27·phys5.balance','27·phys5','kilometres','kilometres','the two-body technique',
  q=>{ const k=pk([1,2,3,4,5,7,9,11,19,24,49].filter(k=>OK_r27phys5(qd(q.v,Q(k+1)))&&OK_r27phys5(qd(qm(q.v,Q(k)),Q(k+1))))); return k?{k}:null; },
  p=>'that is the gap between two bodies that pull only on each other, '+(p.k===1?'the two of equal mass':'the heavier '+p.k+' times the lighter')+'; both circle their balance point: find its distance from the heavier one’s centre in kilometres',
  (p,x)=>qd(x,Q(p.k+1)),
  (p,x)=>V_r27phys5(qd(x,Q(p.k+1)),[[qd(qm(x,Q(p.k)),Q(p.k+1)),'the distance from the lighter body is given'],[qd(x,Q(p.k)),'the gap is divided by the mass ratio, not by the total'],[qd(x,Q(2)),'the balance point is taken half way'],[x,'the whole gap is taken, as if the balance point sat in the lighter body']]));
/* two-body: kilograms of one body to the joined mass with a partner of m kilograms (not walked back) */
T('27·phys5.mu','27·phys5','kilograms','kilograms','the two-body technique',
  (q,c)=>{ const m=pk([1,2,3,4,5,6,10,12,20,30,60,100,1000].filter(m=>OK_r27phys5(qd(qm(q.v,Q(m)),qa(q.v,Q(m)))))); return m?{m}:null; },
  p=>'that is the mass of one of two bodies that pull only on each other, the other '+p.m.toLocaleString('en-US')+' kg; their gap moves as one body of the joined mass, the product over the sum: find the joined mass in kilograms',
  (p,x)=>qd(qm(x,Q(p.m)),qa(x,Q(p.m))),
  (p,x)=>V_r27phys5(qd(qm(x,Q(p.m)),qa(x,Q(p.m))),[[qa(x,Q(p.m)),'the masses are added'],[qm(x,Q(p.m)),'the product is not divided by the sum'],[qd(qa(x,Q(p.m)),Q(2)),'the masses are averaged'],[Q(Math.min(qf(x),p.m)),'the lighter mass is taken, as if the heavier were held still']]));
/* shifted-pull: kilometres of r_s to the radius of the last circle that holds, 3r_s */
T('27·phys5.last','27·phys5','kilometres','kilometres','the shifted-pull technique',
  q=>OK_r27phys5(qm(q.v,Q(3)))&&qf(q.v)<=20000?{}:null,
  ()=>'that is the radius r_s = 2GM/c² of a black hole, modelled with Newton’s pull shifted to GM/(r − r_s)²; circles hold only where L² grows with r: find the radius of the last circle that holds, in kilometres',
  (p,x)=>qm(x,Q(3)),
  (p,x)=>V_r27phys5(qm(x,Q(3)),[[x,'the last circle is put at r_s itself'],[qm(x,Q(2)),'the last circle is put at 2r_s'],[qm(x,Q(3,2)),'the 2 of r_s is taken off again'],[qm(x,Q(6)),'r_s is doubled again before tripling']]));
/* shifted-pull: kilograms of gas spiralling in to the last circle to the mass whose mc² it gives off, a sixteenth */
T('27·phys5.glow','27·phys5','kilograms','kilograms','the shifted-pull technique',
  q=>OK_r27phys5(qd(q.v,Q(16)))?{}:null,
  ()=>'that is the mass of gas that spirals in through ever smaller circles to the last circle round a black hole, giving off c²/16 for each kilogram: find the mass whose whole energy mc² that equals, in kilograms',
  (p,x)=>qd(x,Q(16)),
  (p,x)=>V_r27phys5(qd(x,Q(16)),[[qd(x,Q(4)),'the pull energy at the last circle, c²/4, is taken as given off'],[qd(qm(x,Q(3)),Q(16)),'the speed’s energy, 3c²/16, is taken as given off'],[qd(x,Q(100)),'one percent is taken, as for burning hydrogen'],[qd(x,Q(8)),'the 16 is halved']]));
//@src
S('27·phys5.s_hole','27·phys5','kilometres','a black hole’s size',()=>{ const c=pk([[2,'5.9',Q(59,10)],[4,'11.8',Q(59,5)],[10,'29.5',Q(59,2)],[20,'59',Q(59)]]), w=pk(WHO); return {v:c[2],story:w+' models gas swirling into a black hole of '+c[0]+' Suns at '+AT()+': its radius r_s = 2GM/c² is about '+c[1]+' kilometres.'}; });
S('27·phys5.s_pair','27·phys5','kilometres','two bodies in a model',()=>{ const n=pk([1200,2000,3000,6000,10000,20000]), w=pk(WHO); return {v:Q(n),story:w+' sets up a model of two moons pulling only on each other at '+AT()+': they are '+n.toLocaleString('en-US')+' kilometres apart.'}; });
