/* 39·comp4 How Does a Computer Solve the Flow Equations? (computing). Techniques: hop-and-collide, share-hopping, carried-points,
   touching-grains, pressure-correction, three-cell, slice-and-ring, swirl-panel, long-body. Numbers only from the page: four directions,
   a row of 4 bits, a 16-row table; ν = (τ − 1/2)/3, τ = 1 gives 1/6; Δt = ν Δx²/ν_water with water 10⁻⁶ m²/s (a textbook constant);
   tent weights give density m/s; tick about a twentieth of one touch; 4 d p′ = excess, d = 0.5; face value 6/8 C + 3/8 D − 1/8 U;
   turning effect ρ V² α × volume, air 1.225 kg/m³ (textbook), 20 m/s, 0.05 rad (also 10 m/s and 0.1 rad as cases).
   No link: slice-and-ring and swirl-panel carry π and settle only approximately (a ≈ 0.047); the touch time itself is π√(m/k),
   so only the tick from a given touch time is linked. */
//@nl
const W_r39comp4=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isInteger(v)&&v>0?Q(v):null):v; if(!q||!(q.p>0)||q.q>12||q.p>999||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
/* hop-and-collide: one bit a direction, so a collision table of 2^d rows */
nl('39·comp4.rows',{cite:'the hop-and-collide technique',mk:()=>({}),
  say:(p,x,nm)=>'each cell of a grid holds at most one particle moving in each of '+nm+' directions, one bit a direction; give the rows of the collision table, one for each state of a cell',
  f:x=>{ const n=wh(x); return n&&n>=2&&n<=9?Q(Math.pow(2,n)):null; },
  w:x=>{ const n=wh(x); return W_r39comp4(Q(Math.pow(2,n)),[['the bits are counted, not their states',n],['two states a direction are added, not multiplied',2*n],['the directions are squared',n*n],['the empty cell is left out',Math.pow(2,n)-1]]); },
  ln:(x,p,r)=>'2^'+qs(x)+' = '+r});
/* share-hopping: the stickiness in grid units from the relaxing time, (τ − 1/2)/3 */
nl('39·comp4.visc',{cite:'the share-hopping technique',mk:()=>({}),
  say:(p,x,nm)=>'shares of fluid hop on a grid of nine directions and relax with a relaxing time of '+nm+' ticks; give the stickiness in grid units',
  f:x=>qpos(x)&&qlt(Q(1,2),x)?qd(qsub(x,Q(1,2)),Q(3)):null,
  w:x=>W_r39comp4(qd(qsub(x,Q(1,2)),Q(3)),[['the half is left out',qd(x,Q(3))],['the half is added',qd(qa(x,Q(1,2)),Q(3))],['the third multiplies the wrong way',qm(qsub(x,Q(1,2)),Q(3))]]),
  ln:(x,p,r)=>'ν = ('+qs(x)+' − 1/2) ÷ 3 = '+r});
/* carried-points: tent weights that total 1 give each point the density m/s */
nl('39·comp4.dens',{cite:'the carried-points technique',mk:()=>({s:pick([2,4,5,10]),k:pick([2,3])}),
  say:(p,x,nm)=>'points of '+nm+' grams each sit in a row '+p.s+' mm apart, with tent weights reaching '+p.k+' gaps and totalling 1; give each point’s density, in grams a millimetre',
  f:(x,p)=>qpos(x)?qd(x,Q(p.s)):null,
  w:(x,p)=>W_r39comp4(qd(x,Q(p.s)),[['only the point’s own weight is counted',qd(x,Q(p.k*p.s))],['the mass is taken as the density',x],['the gap multiplies instead of divides',qm(x,Q(p.s))]]),
  ln:(x,p,r)=>'ρ = m ÷ s = '+qs(x)+' ÷ '+p.s+' = '+r});
/* pressure-correction: an excess of inflow pushes all four faces out, 4 d p′ = excess */
nl('39·comp4.corr',{cite:'the pressure-correction technique',mk:()=>({d:pick([Q(1,2),Q(1),Q(2),Q(1,4)])}),
  say:(p,x,nm)=>'a cell of a grid takes in '+nm+' more than it lets out, and a pressure correction p′ pushes each of its four faces out by d p′ with d = '+qs(p.d)+', its neighbours held fixed; give p′',
  f:(x,p)=>qpos(x)?qd(x,qm(Q(4),p.d)):null,
  w:(x,p)=>W_r39comp4(qd(x,qm(Q(4),p.d)),[['only one face is pushed',qd(x,p.d)],['d is left out',qd(x,Q(4))],['d multiplies the excess',qd(qm(x,p.d),Q(4))],['the four faces multiply',qm(Q(4),qd(x,p.d))]]),
  ln:(x,p,r)=>'p′ = '+qs(x)+' ÷ (4 × '+qs(p.d)+') = '+r});
/* three-cell: 6/8 of the near upwind cell, 3/8 of the downwind, less 1/8 of the far upwind */
nl('39·comp4.face',{cite:'the three-cell technique',mk:()=>pick([{U:0,C:1},{U:1,C:2},{U:2,C:3},{U:1,C:1},{U:4,C:2}]),
  say:(p,x,nm)=>'smoke is carried across a face; the far upwind cell holds '+p.U+', the near upwind cell '+p.C+' and the downwind cell '+nm+'; give the value read at the face by the three-cell curve',
  f:(x,p)=>{ if(!qpos(x)) return null; const r=qd(qsub(qa(Q(6*p.C),qm(Q(3),x)),Q(p.U)),Q(8)); return qpos(r)?r:null; },
  w:(x,p)=>W_r39comp4(qd(qsub(qa(Q(6*p.C),qm(Q(3),x)),Q(p.U)),Q(8)),[['the plain both-ways average is taken',qd(qa(Q(p.C),x),Q(2))],['the upwind cell alone is taken',Q(p.C)],['the far upwind cell is added, not taken off',qd(qa(qa(Q(6*p.C),qm(Q(3),x)),Q(p.U)),Q(8))],['the weights of the near cells are swapped',p.U<=3*p.C?qd(qsub(qa(Q(3*p.C),qm(Q(6),x)),Q(p.U)),Q(8)):null]]),
  ln:(x,p,r)=>'(6 × '+p.C+' + 3 × '+qs(x)+' − '+p.U+') ÷ 8 = '+r});
sd('39·comp4.counts','39·comp4','directions, relaxing times and cell values',()=>pick([pick([4,6,8,9]),pick([Q(1),Q(2),Q(3,4),Q(7,2),Q(5,4)]),pick([Q(1),Q(2),Q(1,5),Q(3)])]));
//@st
const B_r39comp4=BigInt, PR_r39comp4=[['giga',9],['mega',6],['kilo',3],['',0],['milli',-3],['micro',-6],['nano',-9]], BS_r39comp4={joules:[-9,9],watts:[-9,9],volts:[-9,9],amps:[-9,9],newtons:[-6,9],pascals:[-3,9],hertz:[0,9],ohms:[-3,9],metres:[-9,3],grams:[-6,3],seconds:[-9,0],litres:[-3,0]};
const OK_r39comp4=(v,u)=>{ if(!v||!(v.p>0)||!(v.q>=1)||!Number.isFinite(v.p)||!Number.isFinite(v.q)) return false; const m=/^([a-z-]+)/.exec(String(u)); let P=null; if(m) for(const [w,e] of PR_r39comp4){ if(!m[1].startsWith(w)) continue; const b=m[1].slice(w.length); if(BS_r39comp4[b]){ P={e,b}; break; } }
  if(!P) return v.q<=12&&v.p<=60000; const [lo,hi]=BS_r39comp4[P.b]; for(const E of [9,6,3,0,-3,-6,-9]){ if(E<lo||E>hi) continue; const k=P.e-E+1; let n=B_r39comp4(Math.round(v.p)), d=B_r39comp4(v.q); if(k>=0) n*=B_r39comp4(10)**B_r39comp4(k); else d*=B_r39comp4(10)**B_r39comp4(-k); if(n%d!==B_r39comp4(0)) continue; const t=n/d; if(t>=B_r39comp4(10)&&t<B_r39comp4(10000)) return true; } return false; };
const V_r39comp4=(r,u,c)=>{ const o=[]; for(const [v,why] of c){ if(!OK_r39comp4(v,u)||(r&&qe(v,r))||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
/* share-hopping: the grid spacing to the time one tick stands for, Δt = ν Δx² / ν_water */
T('39·comp4.tick','39·comp4','millimetres','milliseconds','the share-hopping technique',
  (q,c)=>{ const m=pk([['2',Q(1,2)],['3.5',Q(1)],['1.25',Q(1,4)]].filter(([t,n])=>qf(q.v)<=5&&OK_r39comp4(qm(qm(q.v,q.v),qm(n,Q(1000))),'milliseconds'))); return m?{t:m[0],n:m[1]}:null; },
  p=>'that is the spacing of a grid on which shares of water hop, relaxed with a time of '+p.t+' ticks, so the stickiness is '+qs(p.n)+' in grid units; water’s stickiness is a millionth of a square metre a second, and a tick stands for the grid stickiness times the spacing squared over water’s: find the time of one tick in milliseconds',
  (p,x)=>qm(qm(x,x),qm(p.n,Q(1000))),
  (p,x)=>V_r39comp4(qm(qm(x,x),qm(p.n,Q(1000))),'milliseconds',[[qm(x,qm(p.n,Q(1000))),'the spacing is not squared'],[qd(qm(qm(x,x),Q(1000)),p.n),'the grid stickiness divides instead of multiplies'],[qm(qm(x,x),Q(1000)),'the grid stickiness is left out'],[qm(qm(x,x),p.n),'the millimetres are not changed to metres']]));
/* touching-grains: the time of one touch to a tick a twentieth of it */
T('39·comp4.grain','39·comp4','milliseconds','microseconds','the touching-grains technique',
  q=>qf(q.v)<=100&&OK_r39comp4(qm(q.v,Q(50)),'microseconds')?{}:null,
  ()=>'that is the time two grains in a flow stay touching, half a swing of the spring between them; each tick of the stepping must be a small part of it, about a twentieth: find the tick in microseconds',
  (p,x)=>qm(x,Q(50)),
  (p,x)=>V_r39comp4(qm(x,Q(50)),'microseconds',[[qm(x,Q(1000)),'the touch time is changed to microseconds and not cut up'],[qd(x,Q(20)),'the milliseconds are taken as microseconds'],[qm(x,Q(20000)),'the time is multiplied by twenty, not divided']]));
/* long-body: a closed blimp's volume to the turning effect left, ρ V² α × volume */
T('39·comp4.blimp','39·comp4','cubic metres','newton metres of turning push','the long-body technique',
  q=>{ const m=pk([[20,Q(1,20),'0.05'],[10,Q(1,10),'0.1'],[20,Q(1,10),'0.1'],[10,Q(1,20),'0.05']].filter(([V,a])=>{ const v=qm(q.v,qm(Q(49*V*V,40),a)); return nice(v)&&qf(v)<=99999; })); return m?{V:m[0],a:m[1],as:m[2]}:null; },
  p=>'that is the volume of a long thin blimp, closed to a point at both ends, flying at '+p.V+' metres a second, '+p.as+' radians nose up, in air of 1.225 kilograms a cubic metre; the side forces cancel but leave a turning effect of the density times the speed squared times the angle times the volume: find it in newton metres',
  (p,x)=>qm(x,qm(Q(49*p.V*p.V,40),p.a)),
  (p,x)=>[[qm(x,qm(Q(49*p.V,40),p.a)),'the speed is not squared'],[qm(x,Q(49*p.V*p.V,40)),'the angle is left out'],[qm(x,qm(Q(49*p.V*p.V,80),p.a)),'a half is put in front, as for a pressure']]);
//@src
S('39·comp4.s_blimp','39·comp4','cubic metres','a small blimp',()=>{ const n=pk([200,400,800,1000,2000,5000]), w=pk(WHO); return {v:Q(n),story:w+' looks after a small blimp at '+AT()+' whose envelope holds '+n.toLocaleString('en-US')+' cubic metres.'}; });
S('39·comp4.s_grid','39·comp4','millimetres','a flow grid',()=>{ const v=pk([Q(1,10),Q(1,5),Q(1,2),Q(1)]), w=pk(WHO); return {v,story:w+' sets up a grid for water seeping through gravel at '+AT()+', its cells '+(v.q===1?'1':'0.'+(10*v.p/v.q))+' mm across.'}; });
