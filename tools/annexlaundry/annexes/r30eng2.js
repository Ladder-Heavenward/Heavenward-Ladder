/* 30·eng2 How Do You Find the Best Shape? (engineering, rung 30). Techniques: full-stress, lightest-layout, metal-where-it-works,
   least-drag-curve, burn-throttle-coast, splitting.
   Numbers only from the page: a fully stressed member has area force over allowed stress; resizing halves the long rod's share each
   round; a two-bar frame needs 2WL/(σₐ sin 2θ), least at 45°; a cell's stiffness goes as ρ³, the give saved per unit of metal 3ρ²c;
   for a given volume the drag goes as V²/L⁴; the held speed where kv²(1 + v/c) = mg, g = 9.8; splitting with costs (x − 4)² and
   2(z − 1)², ρ = 2: x = (8 − λ + 2z)/4, the price moving by 2(x − z) (turns 2, 4/3, 4/3; 7/3, 5/3, 8/3; 13/6, 11/6, 10/3).
   Made-up cases: allowed stresses, drag constants 0.0049 and 0.0098 kg/m (k/g of 1/2000 and 1/1000), exhaust speeds, cell shares.
   No link: the least-drag curve's own volume and drag carry π, so only its V²/L⁴ scaling is linked. */
//@nl
const W_r30eng2=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isInteger(v)?Q(v):null):v; if(!q||!(q.p>0)||!(q.q>=1)||q.q>12||q.p>999||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
const R_r30eng2=r=>r&&r.p>0&&r.q>=1&&r.q<=12&&r.p<=999?r:null;
/* full-stress: resizing by stress over limit halves the long rod's area against the short one's each round */
nl('30·eng2.wither',{cite:'the full-stress technique',mk:()=>({}),
  say:(p,x,nm)=>'two rods share a load, one twice as long as the other, so the long one always works at half the short one’s stress; starting equal, the areas are resized by stress over the limit '+nm+' times; give the long rod’s area over the short one’s',
  f:x=>{ const n=wh(x); return n&&n>=1&&n<=3?Q(1,Math.pow(2,n)):null; },
  w:x=>{ const n=wh(x); return W_r30eng2(Q(1,Math.pow(2,n)),[['the share is taken to fall by a half each round, not to halve',Q(1,2*n)],['one round is taken as enough, as when forces do not depend on sizes',Q(1,2)],['the share is taken to halve one round too many',Q(1,Math.pow(2,n+1))],['the long rod is taken to grow, not shrink',Q(Math.pow(2,n))]]); },
  ln:(x,p,r)=>'each round halves the share: (1/2)^'+qs(x)+' = '+r});
/* lightest-layout: V = 2WL/(σₐ sin 2θ), so bars at 15° (sin 2θ = 1/2) need twice the steel of bars at 45° */
nl('30·eng2.layout',{cite:'the lightest-layout technique',mk:()=>({}),
  say:(p,x,nm)=>'a fully stressed two-bar frame from a wall, its bars at 45° to the level, needs '+nm+' cubic centimetres of steel; give the steel if the bars sit at 15° instead, where sin 2θ is 1/2',
  f:x=>qpos(x)?R_r30eng2(qm(x,Q(2))):null,
  w:x=>W_r30eng2(qm(x,Q(2)),[['sin 2θ is multiplied, not divided by',qm(x,Q(1,2))],['the angle is taken not to matter, since the load is the same',x],['the half is squared',qm(x,Q(4))]]),
  ln:(x,p,r)=>'V goes as 1/sin 2θ: '+qs(x)+' ÷ 1/2 = '+r});
/* metal-where-it-works: a part-full cell saves 3ρ²c of give for each unit of metal added */
nl('30·eng2.cell',{cite:'the metal-where-it-works technique',mk:()=>({c:pick([1,2,3,4,6,8,12])}),
  say:(p,x,nm)=>'a part-full cell has density '+nm+', and its share of the give at full stiffness is '+p.c+'; its stiffness goes as the cube of its density: give the give it saves for each unit of metal added, 3ρ²c',
  f:(x,p)=>qpos(x)&&qlt(x,Q(1))?R_r30eng2(qm(Q(3*p.c),qm(x,x))):null,
  w:(x,p)=>W_r30eng2(qm(Q(3*p.c),qm(x,x)),[['the stiffness is taken to grow as the density',Q(p.c)],['the power is not brought down',qm(Q(p.c),qm(x,x))],['the cube itself is taken, not its slope',qm(Q(p.c),qm(x,qm(x,x)))],['the power is brought down one too few',qm(Q(3*p.c),x)]]),
  ln:(x,p,r)=>'3 · '+qs(x)+'² · '+p.c+' = '+r});
/* splitting: the first copy's least, x = (8 − λ + 2z)/4, for cost (x − 4)², ρ = 2 */
nl('30·eng2.xstep',{cite:'the splitting technique',mk:()=>({z:pick([Q(1),Q(4,3),Q(5,3),Q(11,6),Q(2)])}),
  say:(p,x,nm)=>'one part costs (x − 4)², the price on the gap x − z is '+nm+', the penalty is (2/2)(x − z)², and the other copy stands at z = '+qs(p.z)+'; give the x that makes the part’s cost plus price plus penalty least, where 2(x − 4) + λ + 2(x − z) = 0',
  f:(x,p)=>qpos(x)?R_r30eng2(qd(qa(qsub(Q(8),x),qm(Q(2),p.z)),Q(4))):null,
  w:(x,p)=>W_r30eng2(qd(qa(qsub(Q(8),x),qm(Q(2),p.z)),Q(4)),[['the price is added, not taken off',qd(qa(qa(Q(8),x),qm(Q(2),p.z)),Q(4))],['the penalty is left out',qd(qsub(Q(8),x),Q(2))],['the price is left out',qd(qa(Q(8),qm(Q(2),p.z)),Q(4))],['the 4 below is taken as 2',qd(qa(qsub(Q(8),x),qm(Q(2),p.z)),Q(2))]]),
  ln:(x,p,r)=>'x = (8 − '+qs(x)+' + 2 · '+qs(p.z)+')/4 = '+r});
/* splitting: the price moves by ρ times the gap left, λ ← λ + 2(x − z) */
nl('30·eng2.price',{cite:'the splitting technique',mk:()=>pick([{a:Q(2),b:Q(4,3)},{a:Q(7,3),b:Q(5,3)},{a:Q(13,6),b:Q(11,6)},{a:Q(5,2),b:Q(3,2)}]),
  say:(p,x,nm)=>'in a turn of splitting with penalty weight 2, the price stood at '+nm+' and the copies came out at x = '+qs(p.a)+' and z = '+qs(p.b)+'; give the new price',
  f:(x,p)=>qpos(x)?R_r30eng2(qa(x,qm(Q(2),qsub(p.a,p.b)))):null,
  w:(x,p)=>W_r30eng2(qa(x,qm(Q(2),qsub(p.a,p.b))),[['the penalty weight is left off the gap',qa(x,qsub(p.a,p.b))],['the gap is taken off',qsub(x,qm(Q(2),qsub(p.a,p.b)))],['the old price is dropped',qm(Q(2),qsub(p.a,p.b))]]),
  ln:(x,p,r)=>'λ + 2(x − z) = '+qs(x)+' + 2('+qs(p.a)+' − '+qs(p.b)+') = '+r});
sd('30·eng2.counts','30·eng2','rounds, volumes, densities and prices',()=>pick([pick([1,2,3]),pick([10,20,40,50,100]),pick([Q(1,2),Q(1,3),Q(2,3),Q(1,4),Q(3,4)]),pick([Q(4,3),Q(8,3),Q(2),Q(3)])]));
//@st
const D1_r30eng2=v=>{ if(!v||!(v.p>0)||!(v.q>=1)) return false; let f=v.p/v.q; while(f>=999.95) f/=1000; while(f<1) f*=1000; return Math.abs(Math.round(f*10)-f*10)<1e-7; };
const V_r30eng2=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!v||!(v.p>0)||!(v.q>=1)||!D1_r30eng2(v)||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
/* full-stress: kilonewtons of pull to the square millimetres of a fully stressed rod, 1000F/σₐ */
const FS_r30eng2=(p,x)=>[[qd(x,Q(p.s)),'kilonewtons are not turned into newtons'],[qd(qm(x,Q(p.s)),Q(1000)),'the stress is multiplied by the force'],[qd(qm(x,Q(2000)),Q(p.s)),'the rod is given twice the area, as if it ran at half the limit'],[qd(qm(x,Q(500)),Q(p.s)),'the pull is taken as shared with a second rod']];
T('30·eng2.full','30·eng2','kilonewtons','square millimetres','the full-stress technique',
  q=>{ const s=pk([100,125,160,200,250].filter(s=>{ const r=qd(qm(q.v,Q(1000)),Q(s)); return nice(r)&&D1_r30eng2(r)&&V_r30eng2(r,FS_r30eng2({s},q.v)).length===3; })); return s?{s}:null; },
  p=>'a steel rod fully stressed works at the most stress allowed, '+p.s+' megapascals, that is '+p.s+' newtons a square millimetre, so its area is its pull over that stress: find the rod’s area in square millimetres',
  (p,x)=>qd(qm(x,Q(1000)),Q(p.s)),
  (p,x)=>V_r30eng2(qd(qm(x,Q(1000)),Q(p.s)),FS_r30eng2(p,x)));
/* least-drag-curve: square metres of drag over dynamic pressure to the same for a body k times as long, same volume, V²/L⁴ */
const DR_r30eng2=(p,x)=>[[qd(x,Q(p.k*p.k)),'the drag is taken to go as 1/L², as for a fixed largest area'],[qd(x,Q(p.k)),'the drag is taken to go as 1/L'],[qm(x,Q(p.k*p.k*p.k*p.k)),'the longer body is taken to pay more'],[qd(x,Q(p.k*p.k*p.k)),'the power is taken as three']];
T('30·eng2.drag','30·eng2','square metres','square metres','the least-drag-curve technique',
  q=>{ const k=pk([2,3].filter(k=>{ const r=qd(q.v,Q(k*k*k*k)); return nice(r)&&qf(r)>=1&&D1_r30eng2(r)&&V_r30eng2(r,DR_r30eng2({k},q.v)).length===3; })); return k?{k}:null; },
  p=>'for slender bodies faster than sound with the least-drag area curve and the same volume, the wave drag over the dynamic pressure goes as V²/L⁴, and a body '+p.k+' times as long is drawn: find its drag over the dynamic pressure in square metres',
  (p,x)=>qd(x,Q(p.k*p.k*p.k*p.k)),
  (p,x)=>V_r30eng2(qd(x,Q(p.k*p.k*p.k*p.k)),DR_r30eng2(p,x)));
/* burn-throttle-coast: metres a second held to the kilograms left at which it is held, kv²(1 + v/c) = mg (not walked back) */
const HM_r30eng2=(p,v)=>qd(qm(qm(v,v),qa(Q(1),qd(v,Q(p.c)))),Q(p.g));
const HW_r30eng2=(p,v)=>[[qd(qm(v,v),Q(p.g)),'the share v/c is left off, as if drag alone equalled the weight'],[qd(qm(v,qa(Q(1),qd(v,Q(p.c)))),Q(p.g)),'the speed is not squared'],[qd(qm(qm(v,v),qsub_r30eng2(Q(1),qd(v,Q(p.c)))),Q(p.g)),'the share v/c is taken off, not added'],[qm(HM_r30eng2(p,v),Q(49,5)),'the weight in newtons is given, not divided by g'],[qd(qm(qm(v,v),qa(Q(1),qd(v,Q(p.c)))),Q(p.g*2)),'k/g is taken as half its size']];
const qsub_r30eng2=(a,b)=>qa(a,qn(b));
T('30·eng2.held','30·eng2','metres a second','kilograms','the burn-throttle-coast technique',
  (q,c)=>{ const v=q.v; if(!(v.p>0)||qf(v)>600) return null; const o=[]; [1000,2000].forEach(g=>[1000,2000,4000].forEach(cc=>{ const p={g,c:cc}, r=HM_r30eng2(p,v); if(nice(r)&&qf(r)>=1&&qf(r)<=999&&D1_r30eng2(r)&&V_r30eng2(r,HW_r30eng2(p,v)).length===3) o.push(p); })); return o.length?pk(o):null; },
  p=>'that is the speed a sounding rocket holds on its throttled stretch, where drag kv² raised by the share v/c equals the weight mg; its drag constant k is '+(p.g===2000?'0.0049':'0.0098')+' kg/m, so with g = 9.8 m/s² k/g is 1/'+p.g+', and its exhaust speed c is '+p.c.toLocaleString('en-US')+' m/s: find the mass left, in kilograms, at which that speed is held',
  (p,x)=>HM_r30eng2(p,x),
  (p,x)=>V_r30eng2(HM_r30eng2(p,x),HW_r30eng2(p,x)));
//@src
S('30·eng2.s_sign','30·eng2','kilonewtons','a sign to hang',()=>{ const n=pk([5,10,20,30,40]), w=pk(WHO); return {v:Q(n),story:w+' is to hang a heavy sign from a steel rod at '+AT()+': it pulls '+n+' kilonewtons.'}; });
S('30·eng2.s_climb','30·eng2','metres a second','a sounding rocket’s held speed',()=>{ const n=pk([100,200,300,400]), w=pk(WHO); return {v:Q(n),story:w+' plans the climb of a small sounding rocket at '+AT()+' to hold '+n+' metres a second through the thick air.'}; });
