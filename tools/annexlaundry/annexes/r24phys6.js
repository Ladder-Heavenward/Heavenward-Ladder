/* 24·phys6 Is It a Solid or a Liquid? (physics, rung 24). Techniques: estimate, spring-and-damper, threshold-and-power,
   warmth-and-blend, ice-flow, film, bead-and-spring.
   Numbers from the page: steel stretch share 1.2 × 10⁻⁵ a degree, stiffness 2 × 10¹¹ Pa, a hundred degrees giving 2.4 × 10⁸ Pa, the
   bar yielding near that; τ = η/E; push = K × rate to the n; blends average the logs of thickness by share (30 and 300, target 100);
   ice speed (A/2)(ρgs)³H⁴, twice the thickness sixteen times faster, about 5 m a year; a chain forgets its shape in a time growing as
   N², tangled as N³. Bar areas, stiffnesses, K and the thickness ratios are made-up cases.
   No link: the estimate's tube rule turned round (πr⁴Δp/(8QL)) carries π and powers of ten past a card; the warmth fit ln ν = A + B/T
   is logs that are not exact; the film rules use roots and two-thirds powers. */
//@nl
const W_r24phys6=(r,c)=>{ const o=[]; for(const [why,v] of c){ if(!v||!(v.p>0)||!(v.q>=1)||v.q>12||v.p>999||(r&&qe(v,r))||o.some(z=>qe(z[1],v))) continue; o.push([why,v]); } return o.slice(0,3); };
const G_r24phys6=v=>v&&v.p>0&&v.q>=1&&v.q<=12&&v.p<=999?v:null;
/* spring-and-damper: the let-go time, thickness over stiffness */
nl('24·phys6.relax',{cite:'the spring-and-damper technique',mk:()=>({E:pick([1,2,4,5,10])}),
  say:(p,x,nm)=>'a material’s thickness is '+nm+' million pascal seconds and its stiffness '+p.E+' million pascals; give in seconds how long it takes to let go of a held stress, its thickness over its stiffness',
  f:(x,p)=>x.p>0?G_r24phys6(qd(x,Q(p.E))):null,
  w:(x,p)=>W_r24phys6(qd(x,Q(p.E)),[['the thickness is multiplied by the stiffness',qm(x,Q(p.E))],['stiffness over thickness is taken',qd(Q(p.E),x)],['the stiffness is left out',x],['the time is halved, as if the stress let go in a half-life',qd(x,Q(2*p.E))]]),
  ln:(x,p,r)=>'τ = η/E = '+qs(x)+' ÷ '+p.E+' = '+r});
/* warmth-and-blend: half and half of two oils, k² apart, gives k times the thinner, the logs averaged */
nl('24·phys6.blend',{cite:'the warmth-and-blend technique',mk:()=>({k:pick([2,3,4,5])}),
  say:(p,x,nm)=>'an oil '+nm+' units thick is blended half and half with one '+(p.k*p.k)+' times as thick; a blend’s log of thickness is the shares’ average of the logs: give the blend’s thickness',
  f:(x,p)=>x.p>0?G_r24phys6(qm(x,Q(p.k))):null,
  w:(x,p)=>W_r24phys6(qm(x,Q(p.k)),[['the thicknesses are averaged, not their logs',qm(x,Q(1+p.k*p.k,2))],['the thicker oil’s thickness is given',qm(x,Q(p.k*p.k))],['the thicker oil’s thickness is halved',qm(x,Q(p.k*p.k,2))]]),
  ln:(x,p,r)=>'ν = √('+qs(x)+' × '+(p.k*p.k)+' × '+qs(x)+') = '+r});
/* threshold-and-power: push = K × rate to the n, n = 2 or 1/2 */
nl('24·phys6.power',{cite:'the threshold-and-power technique',mk:()=>{ const c=pick([[2,2],[3,2],[5,2],[2,1],[4,1],[10,1]]); return {K:c[0],h:c[1]===1}; },
  say:(p,x,nm)=>'a liquid that bends has push K times the slide rate to the power n, with K = '+p.K+' and n = '+(p.h?'1/2, so it thins as stirred':'2, so it thickens as stirred')+'; give the push in pascals at a slide rate of '+nm+' a second',
  f:(x,p)=>{ if(!(x.p>0)||x.p===x.q) return null; if(!p.h) return G_r24phys6(qm(Q(p.K),qm(x,x))); const a=Math.round(Math.sqrt(x.p)), b=Math.round(Math.sqrt(x.q)); return a*a===x.p&&b*b===x.q?G_r24phys6(qm(Q(p.K),Q(a,b))):null; },
  w:(x,p)=>{ const r=p.h?qm(Q(p.K),Q(Math.round(Math.sqrt(x.p)),Math.round(Math.sqrt(x.q)))):qm(Q(p.K),qm(x,x)); const o=p.h?Q(Math.round(Math.sqrt(x.p)),Math.round(Math.sqrt(x.q))):qm(x,x); return W_r24phys6(r,[['it is taken as plain water, n = 1',qm(Q(p.K),x)],['the power is turned round',p.h?qm(Q(p.K),qm(x,x)):qm(Q(p.K),Q(Math.round(Math.sqrt(x.p)),Math.round(Math.sqrt(x.q))))],['K is left out',o],['the power is used as a multiplier',qm(Q(p.K),qm(x,p.h?Q(1,2):Q(2)))]]); },
  ln:(x,p,r)=>'push = '+p.K+' × '+qs(x)+(p.h?'^(1/2)':'²')+' = '+r});
sd('24·phys6.figures','24·phys6','thicknesses, rates and stiffnesses',()=>pick([pick([1,4,9,16,25,Q(1,4)]),pick([10,30,60,100]),pick([Q(1,2),2,3,5])]));
//@st
const SI_r24phys6=v=>{ if(!v||!(v.p>0)||!(v.q>=1)) return false; for(const E of [9,6,3,0,-3,-6,-9]){ const k=1-E; let n=v.p, d=v.q; if(k>=0) n=n*Math.pow(10,k); else d=d*Math.pow(10,-k); if(n%d===0){ const t=n/d; if(t>=10&&t<10000) return true; } } return false; };
const OK_r24phys6=v=>!!v&&v.p>0&&v.q>=1&&nice(v)&&SI_r24phys6(v);
const V_r24phys6=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!OK_r24phys6(v)||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
const F_r24phys6=v=>v.p/v.q;
/* estimate: kelvin of cooling to the pull in a steel bar held fast, 200 GPa × 1.2 × 10⁻⁵ = 2.4 MPa a kelvin */
const WC_r24phys6=x=>V_r24phys6(qm(x,Q(12,5)),[[qm(x,Q(2)),'the stretch share 1.2 × 10⁻⁵ is rounded to 10⁻⁵'],[qm(x,Q(24)),'the stretch share is read as 1.2 × 10⁻⁴'],[qm(x,Q(6,25)),'the stiffness is taken as 20 gigapascals']]);
T('24·phys6.cool','24·phys6','kelvin','megapascals','the estimate technique',
  q=>F_r24phys6(q.v)<=100&&OK_r24phys6(qm(q.v,Q(12,5)))&&WC_r24phys6(q.v).length===3?{}:null,
  ()=>'that is how far a steel bar held fast at both ends is cooled; steel’s stretch share is 1.2 × 10⁻⁵ a kelvin and its stiffness 200 gigapascals, and the held pull is the stiffness times the stretch share times the change: find that pull in megapascals',
  (p,x)=>qm(x,Q(12,5)),
  (p,x)=>WC_r24phys6(x));
/* estimate: a pull in megapascals on a bar of A square millimetres to the force in kilonewtons */
const WA_r24phys6=(x,A)=>V_r24phys6(qm(x,Q(A,1000)),[[qm(x,Q(A,100)),'newtons are turned into kilonewtons by 100, not 1,000'],[qd(x,Q(A)),'the pull is divided by the area'],[qm(x,Q(A,1000000)),'the area is turned into square metres and the megapascals left as they are']]);
T('24·phys6.force','24·phys6','megapascals','kilonewtons','the estimate technique',
  q=>{ if(F_r24phys6(q.v)>1000) return null; const A=pk([100,200,250,400,500].filter(A=>OK_r24phys6(qm(q.v,Q(A,1000)))&&WA_r24phys6(q.v,A).length===3)); return A?{A}:null; },
  p=>'that is the pull in a held bar '+p.A+' square millimetres in cross-section; the force is the pull times the area, and a megapascal on a square millimetre is one newton: find the force in kilonewtons',
  (p,x)=>qm(x,Q(p.A,1000)),
  (p,x)=>WA_r24phys6(x,p.A));
/* ice-flow: a glacier's surface speed, as the fourth power of thickness and the cube of the slope */
const IC_r24phys6=[[1,2,1],[1,1,2],[1,3,1],[0,2,1],[0,3,1],[0,1,2]];
const IP_r24phys6=(a,b,n)=>Q(Math.pow(a,n),Math.pow(b,n));
const WI_r24phys6=(x,t,a,b)=>V_r24phys6(qm(x,IP_r24phys6(a,b,t?4:3)),t?[[qm(x,IP_r24phys6(a,b,3)),'the flow law’s power, 3, is used for the thickness'],[qm(x,IP_r24phys6(a,b,1)),'the speed is taken to go as the thickness'],[qm(x,IP_r24phys6(a,b,2)),'the speed is taken to go as the thickness squared']]:[[qm(x,IP_r24phys6(a,b,4)),'the thickness’s fourth power is used for the slope'],[qm(x,IP_r24phys6(a,b,1)),'the speed is taken to go as the slope'],[qm(x,IP_r24phys6(a,b,2)),'the speed is taken to go as the slope squared']]);
T('24·phys6.ice','24·phys6','metres a year','metres a year','the ice-flow technique',
  q=>{ if(F_r24phys6(q.v)>200) return null; const c=pk(IC_r24phys6.filter(([t,a,b])=>OK_r24phys6(qm(q.v,IP_r24phys6(a,b,t?4:3)))&&WI_r24phys6(q.v,t,a,b).length===3)); return c?{t:c[0],a:c[1],b:c[2]}:null; },
  p=>{ const w=p.b===2?'half':p.a===2?'twice':'three times'; return 'that is how fast a valley glacier’s surface moves over its bed; '+(p.t?'a glacier '+w+' as thick, on the same slope, moves as the fourth power of its thickness':'a glacier as thick on a slope '+w+' as steep moves as the cube of the slope')+': find its surface speed in metres a year'; },
  (p,x)=>qm(x,IP_r24phys6(p.a,p.b,p.t?4:3)),
  (p,x)=>WI_r24phys6(x,p.t,p.a,p.b));
/* ice-flow: a glacier's surface speed to how far a stake on it is carried in n years */
const WK_r24phys6=(x,n)=>V_r24phys6(qm(x,Q(n)),[[qd(x,Q(n)),'the speed is divided by the years'],[x,'the speed is taken as the distance'],[qm(x,Q(n,2)),'the stake is taken to move at half the surface speed, as if it stood at the bed']]);
T('24·phys6.stake','24·phys6','metres a year','metres','the ice-flow technique',
  q=>{ if(F_r24phys6(q.v)>500) return null; const n=pk([2,4,5,10,20].filter(n=>OK_r24phys6(qm(q.v,Q(n)))&&WK_r24phys6(q.v,n).length===3)); return n?{n}:null; },
  p=>'that is how fast a valley glacier’s surface moves over its bed, and a stake set in the surface is carried along with it for '+p.n+' years: find how far it is carried, in metres',
  (p,x)=>qm(x,Q(p.n)),
  (p,x)=>WK_r24phys6(x,p.n));
/* bead-and-spring: a chain's time to forget its shape, as N² free and N³ tangled */
const WB_r24phys6=(x,k,t)=>{ const n=t?3:2; return V_r24phys6(qm(x,Q(Math.pow(k,n))),[[qm(x,Q(k)),'the time is taken to grow as the length'],[qm(x,Q(Math.pow(k,t?2:3))),t?'the free chain’s square is used for a tangled one':'the tangled chain’s cube is used for a free one'],[qm(x,Q(Math.pow(k,4))),'the size squared and the drag are each taken to grow as N²']]); };
T('24·phys6.chain','24·phys6','seconds','seconds','the bead-and-spring technique',
  q=>{ if(F_r24phys6(q.v)>100) return null; const c=pk([[2,0],[3,0],[4,0],[2,1],[3,1]].filter(([k,t])=>OK_r24phys6(qm(q.v,Q(Math.pow(k,t?3:2))))&&WB_r24phys6(q.v,k,t).length===3)); return c?{k:c[0],t:c[1]}:null; },
  p=>'that is how long a chain molecule takes to forget its shape; a chain '+(p.k===2?'twice':p.k+' times')+' as long, '+(p.t?'tangled among others and sliding along a tube, takes a time growing as the cube':'free in a thin solution, takes a time growing as the square')+' of its length: find its time in seconds',
  (p,x)=>qm(x,Q(Math.pow(p.k,p.t?3:2))),
  (p,x)=>WB_r24phys6(x,p.k,p.t));
//@src
S('24·phys6.s_glacier','24·phys6','metres a year','a valley glacier',()=>{ const n=pk([2,3,4,5,6,10]), w=pk(WHO); return {v:Q(n),story:w+' marks stakes across a valley glacier from '+AT()+': its surface moves '+n+' metres a year.'}; });
S('24·phys6.s_cool','24·phys6','kelvin','a steel bar held fast',()=>{ const n=pk([10,20,25,50,100]), w=pk(WHO); return {v:Q(n),story:w+' bolts a hot steel bar fast between two walls at '+AT()+' and lets it cool by '+n+' kelvin.'}; });
