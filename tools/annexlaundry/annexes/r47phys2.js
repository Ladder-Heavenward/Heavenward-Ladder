/* 47·phys2 How Do Physicists Count Particles Made and Destroyed? (physics, rung 47). Techniques: pair-wall, count-move, mixing,
   picture, turned-loop, sharing, taming, running, grid.
   Numbers from the page: a pair-making wall is higher than E + 2mc²; R = (k − q)/(k + q) with q below 0 beyond the wall; energy
   Σ ε a†a in count order (no ½); a term with as many adds as takes keeps the count; ω = √(ε² − Δ²); each corner a factor of the charge
   e in the amount, α = e²-like in the rate, the next correction two corners more; lifetimes 0.125 and 142 billionths of a second;
   turned-loop paces 2πnkT/ħ, odd multiples of πkT/ħ for particles that change sign in a swap; Δ = m² + x(1 − x)p²;
   b = 11 − (2/3)n_f; ⟨W⟩ = (tanh β)^A over A tiles. Other energies, pushes, sizes and ratios are cases, said as cases.
   No stations: the only amounts with units are the two measured lifetimes, fixed facts of one atom (a dealt time cannot be a
   lifetime), and energies in MeV and GeV, which show raw; both are taken as number links.
   No link: the taming technique's agreed part is −π² ln Δ and the running of α uses 2/(3π): π stays in every answer. */
//@nl
const W_r47phys2=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isInteger(v)?Q(v):null):v; if(!q||!(q.p>0)||!(q.q>=1)||q.q>12||q.p>999||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
const PW_r47phys2=x=>{ const n=wh(x); return n!==null&&n>0?n:null; };
const G_r47phys2=v=>v&&v.p>0&&v.q>=1&&v.q<=12&&v.p<=999?v:null;
/* pair-wall: the lowest wall that makes pairs is the energy plus 2mc², in rest energies x + 2 */
nl('47·phys2.wall',{cite:'the pair-wall technique',mk:()=>({}),
  say:(p,x,nm)=>'a fast particle has an energy of '+nm+' times its rest energy mc²; give the height, in rest energies, a wall of energy must pass to make pairs',
  f:x=>qpos(x)?G_r47phys2(qa(x,Q(2))):null,
  w:x=>W_r47phys2(qa(x,Q(2)),[['one rest energy is added, as if one particle were made, not a pair',qa(x,Q(1))],['the energy is doubled instead',qm(x,Q(2))],['the rest energy is taken off',qpos(qsub(x,Q(2)))?qsub(x,Q(2)):null],['the wall is taken to need only the energy',x]]),
  ln:(x,p,r)=>'wall > E + 2mc² = '+qs(x)+' + 2 = '+r});
/* pair-wall: beyond the wall q is below 0, so R = (k + |q|)/(k − |q|) */
nl('47·phys2.bounce',{cite:'the pair-wall technique',mk:()=>({q:pick([1,2,3,Q(1,2)])}),
  say:(p,x,nm)=>'a wave meets a pair-making wall with wave number '+nm+' before it, and beyond it the wave that leaves the wall has wave number −'+qs(Q(p.q))+'; give the bounce R = (k − q)/(k + q)',
  f:(x,p)=>{ const q=Q(p.q), d=qsub(x,q); return qpos(x)&&qpos(d)?G_r47phys2(qd(qa(x,q),d)):null; },
  w:(x,p)=>{ const q=Q(p.q), d=qsub(x,q); return qpos(d)?W_r47phys2(qd(qa(x,q),d),[['the sign of q is kept positive, as for a wave beyond a low wall',qd(d,qa(x,q))],['the bounce is taken to stay at 1 at most, so all of it',Q(1)],['the top is divided by k alone',qd(qa(x,q),x)],['the bottom is taken as k + |q|',qd(d,x)]]):[]; },
  ln:(x,p,r)=>'R = (k + |q|) ÷ (k − |q|) = ('+qs(x)+' + '+qs(Q(p.q))+') ÷ ('+qs(x)+' − '+qs(Q(p.q))+') = '+r});
/* count-move: a term with a adds and t takes changes the count by a − t */
nl('47·phys2.count',{cite:'the count-move technique',mk:()=>{ const [a,t]=pick([[2,1],[1,2],[2,0],[1,0],[0,1],[3,1]]); return {a,t}; },
  say:(p,x,nm)=>'a box holds '+nm+' photons, and a term with '+p.a+' add move'+(p.a===1?'':'s')+' and '+p.t+' take move'+(p.t===1?'':'s')+' acts on it; give the count after',
  f:(x,p)=>{ const n=PW_r47phys2(x); return n&&n>=p.t&&n+p.a-p.t>0&&n+p.a-p.t<=999?Q(n+p.a-p.t):null; },
  w:(x,p)=>{ const n=PW_r47phys2(x); return W_r47phys2(Q(n+p.a-p.t),[['the takes are added like the adds',n+p.a+p.t],['the adds and takes are swapped',n-p.a+p.t],['the count is taken to be kept by every term',n],['only the adds are counted',n+p.a]]); },
  ln:(x,p,r)=>'count after = '+qs(x)+' + '+p.a+' − '+p.t+' = '+r});
/* count-move: the energy in count order is ε times the count, the ½ dropped */
nl('47·phys2.energy',{cite:'the count-move technique',mk:()=>({e:pick([1,2,3,5])}),
  say:(p,x,nm)=>'one shaking of energy '+p.e+' unit'+(p.e===1?'':'s')+' holds '+nm+' photons; give the energy of the shaking, in units, in count order',
  f:(x,p)=>{ const n=PW_r47phys2(x); return n&&n*p.e<=999?Q(n*p.e):null; },
  w:(x,p)=>{ const n=PW_r47phys2(x); return W_r47phys2(Q(n*p.e),[['the ½ of each shaking is kept, as if not in count order',Q(2*n*p.e+p.e,2)],['one more quantum is counted for the empty box',(n+1)*p.e],['the count is taken as the energy',p.e===1?null:n],['the energies are added, not multiplied',n+p.e]]); },
  ln:(x,p,r)=>'ε · n = '+p.e+' · '+qs(x)+' = '+r});
/* mixing: ω = √(ε² − Δ²); with Δ a set share of ε the root is exact */
nl('47·phys2.mix',{cite:'the mixing technique',mk:()=>pick([{r:Q(3,5),c:Q(4,5)},{r:Q(4,5),c:Q(3,5)},{r:Q(5,13),c:Q(12,13)},{r:Q(12,13),c:Q(5,13)}]),
  say:(p,x,nm)=>'a shaking of energy ε = '+nm+' units has a pair term of strength Δ = '+qs(p.r)+' of ε; give the energy ω of the new quanta once the mixed move clears the pair terms',
  f:(x,p)=>qpos(x)?G_r47phys2(qm(x,p.c)):null,
  w:(x,p)=>W_r47phys2(qm(x,p.c),[['Δ is taken off ε, with no root',qm(x,qsub(Q(1),p.r))],['the root is forgotten, giving ε² − Δ² over ε',qm(x,qsub(Q(1),qm(p.r,p.r)))],['the pair term is left out, so ω = ε',x],['Δ itself is given',qm(x,p.r)]]),
  ln:(x,p,r)=>'ω = √(ε² − Δ²) = '+qs(x)+' · √(1 − ('+qs(p.r)+')²) = '+qs(x)+' · '+qs(p.c)+' = '+r});
/* picture: the first correction to a process has two corners more */
nl('47·phys2.corners',{cite:'the picture technique',mk:()=>({}),
  say:(p,x,nm)=>'the pictures with the fewest corners for a process have '+nm+' corners; give how many corners the pictures of its first correction have',
  f:x=>{ const n=PW_r47phys2(x); return n&&n>=2&&n<=60?Q(n+2):null; },
  w:x=>{ const n=PW_r47phys2(x); return W_r47phys2(Q(n+2),[['one corner is added, though corners come in pairs',n+1],['the corners are doubled',2*n],['the photon lines are counted, not the corners',n+3]]); },
  ln:(x,p,r)=>'first correction: '+qs(x)+' + 2 = '+r});
/* picture: each corner puts one factor of the charge e in the amount, so the rate, its square, holds e to twice the corners */
nl('47·phys2.charge',{cite:'the picture technique',mk:()=>({}),
  say:(p,x,nm)=>'a process picture has '+nm+' corners, each multiplying the amount by the charge e; give the power of e in the rate',
  f:x=>{ const n=PW_r47phys2(x); return n&&n>=2&&n<=60?Q(2*n):null; },
  w:x=>{ const n=PW_r47phys2(x); return W_r47phys2(Q(2*n),[['the rate is taken to be the amount, not its square',n],['one is added for the square',n+1],['the power is squared, not doubled',n*n]]); },
  ln:(x,p,r)=>'amount ∝ e^'+qs(x)+', rate = amount² ∝ e^'+r});
/* picture: lifetimes counted in the two-photon lifetime of 0.125 billionths of a second */
nl('47·phys2.life',{cite:'the picture technique',mk:()=>({}),
  say:(p,x,nm)=>'an electron and its partner with spins opposite last about 0.125 billionths of a second; give how many such lifetimes fit in '+nm+' billionths of a second',
  f:x=>qpos(x)?G_r47phys2(qm(x,Q(8))):null,
  w:x=>W_r47phys2(qm(x,Q(8)),[['the time is multiplied by 0.125, not divided',qd(x,Q(8))],['0.125 is read as a quarter',qm(x,Q(4))],['a place is slipped in the decimal, 0.0125',qm(x,Q(80))]]),
  ln:(x,p,r)=>qs(x)+' ÷ 0.125 = '+qs(x)+' · 8 = '+r});
/* turned-loop: paces for particles that change sign in a swap are odd multiples of πkT/ħ */
nl('47·phys2.pace',{cite:'the turned-loop technique',mk:()=>({}),
  say:(p,x,nm)=>'for particles that change sign in a swap, waves on a turned loop take paces that are odd multiples of πkT/ħ; give the multiple for pace number '+nm+', counting the first as number 0',
  f:x=>{ const n=PW_r47phys2(x); return n&&n<=400?Q(2*n+1):null; },
  w:x=>{ const n=PW_r47phys2(x); return W_r47phys2(Q(2*n+1),[['the even multiples of the other particles are used',2*n],['the paces are counted from 1',2*n-1],['the number itself is taken as the multiple',n]]); },
  ln:(x,p,r)=>'2n + 1 = 2 · '+qs(x)+' + 1 = '+r});
/* sharing: with the sharing number at ½ the shared bottom's Δ = m² + p²/4 */
nl('47·phys2.share',{cite:'the sharing technique',mk:()=>({q:pick([2,4,6])}),
  say:(p,x,nm)=>'a loop’s bottoms are joined with the sharing number x = ½, for a mass m = '+nm+' and an outside push p = '+p.q+' in natural units; give Δ = m² + x(1 − x)p²',
  f:(x,p)=>qpos(x)?G_r47phys2(qa(qm(x,x),Q(p.q*p.q,4))):null,
  w:(x,p)=>W_r47phys2(qa(qm(x,x),Q(p.q*p.q,4)),[['x(1 − x) is taken as ½',qa(qm(x,x),Q(p.q*p.q,2))],['the sharing factor is left out',qa(qm(x,x),Q(p.q*p.q))],['the mass is not squared',qa(x,Q(p.q*p.q,4))],['the slide is squared with m inside',qm(qa(x,Q(p.q,2)),qa(x,Q(p.q,2)))]]),
  ln:(x,p,r)=>'Δ = '+qs(x)+'² + ¼ · '+p.q+'² = '+r});
/* running: the strong pull's b = 11 − (2/3)n_f for n_f kinds of quark */
nl('47·phys2.run',{cite:'the running technique',mk:()=>({}),
  say:(p,x,nm)=>'the strong pull’s pace is −(b/2π)α² with b = 11 − ⅔ n_f; give b when '+nm+' kinds of quark are light enough to count',
  f:x=>{ const n=PW_r47phys2(x); return n&&n<=6?Q(33-2*n,3):null; },
  w:x=>{ const n=PW_r47phys2(x); return W_r47phys2(Q(33-2*n,3),[['the third is dropped, so each quark takes 2',11-2*n],['the quarks are taken to add to the gluons',Q(33+2*n,3)],['the fraction is turned upside down',Q(22-3*n,2)]]); },
  ln:(x,p,r)=>'b = 11 − ⅔ · '+qs(x)+' = '+r});
/* grid: a loop round a rectangle of sites holds width times length tiles */
nl('47·phys2.area',{cite:'the grid technique',mk:()=>({t:pick([2,3,4,5,6])}),
  say:(p,x,nm)=>'a loop on the grid goes round a rectangle '+nm+' links wide and '+p.t+' links long in turned time; give how many tiles lie inside, the area its reading falls with',
  f:(x,p)=>{ const n=PW_r47phys2(x); return n&&n*p.t<=999?Q(n*p.t):null; },
  w:(x,p)=>{ const n=PW_r47phys2(x); return W_r47phys2(Q(n*p.t),[['the links round the loop are counted',2*(n+p.t)],['the sites are counted, not the tiles',(n+1)*(p.t+1)],['the sides are added',n+p.t]]); },
  ln:(x,p,r)=>'A = '+qs(x)+' · '+p.t+' = '+r});
/* grid: with tanh β = ½ a loop round A tiles reads (½)^A on average */
nl('47·phys2.loop',{cite:'the grid technique',mk:()=>({}),
  say:(p,x,nm)=>'on a flat grid with the group {+1, −1} and tanh β = ½, a loop goes round '+nm+' tiles; give its average reading',
  f:x=>{ const n=PW_r47phys2(x); return n&&n<=3?Q(1,Math.pow(2,n)):null; },
  w:x=>{ const n=PW_r47phys2(x); return W_r47phys2(Q(1,Math.pow(2,n)),[['one tile’s average is taken for the whole loop',Q(1,2)],['the tiles’ averages are added, not multiplied',Q(n,2)],['the area is put on top',Q(n,2*n+2)],['the tile count is halved',Q(2,n)],['the loop is read as 1, as with no pull at all',Q(1)]]); },
  ln:(x,p,r)=>'⟨W⟩ = (tanh β)^A = (½)^'+qs(x)+' = '+r});
sd('47·phys2.counts','47·phys2','counts of corners, quanta and tiles',()=>pick([pick([1,2,3]),pick([2,3,4,5,6]),pick([4,8,10,12,20])]));
