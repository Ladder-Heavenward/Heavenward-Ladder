/* 31·comp4 What Tools Handle Big or Awkward Matrices? (algorithms, rung 31). Techniques: powers, straightening, mixing,
   pair-stretch, nudge, part-undo.
   Numbers from the page: shrink (√κ − 1)/(√κ + 1) a step (κ = 100 gives 9/11), plain steps (κ − 1)/(κ + 1); for symmetric A the
   small grid has three diagonals; mixing two guesses of a straight repeat jumps to its settled value (0, 1, 1.9 gives 10);
   a problem in λ² is a pair problem of twice the size; the first-order move xᵀ(δA)x and the second-order term c²/(gap)
   (0.2²/(1 − 3) = −0.02); the part-undoer of (1 1) sends 2 to (1, 1), the shortest answer aᵀb/|a|².
   Ratios, shares, gaps and rows other than the page's are cases.
   No stations: the page's grids and steps carry no units. No link: the pair stretches themselves (3λ² − 8λ + 1 = 0) are not exact;
   the straightening's shadows and the easer act on vectors, not amounts; the steps to cut an error a millionfold need a log. */
//@nl
const W_r31comp4=(r,c)=>{ const o=[]; for(const [why,v] of c){ if(!v||!(v.p>0)||!(v.q>=1)||v.q>12||v.p>999||(r&&qe(v,r))||o.some(z=>qe(z[1],v))) continue; o.push([why,v]); } return o.slice(0,3); };
const G_r31comp4=v=>v&&v.p>0&&v.q>=1&&v.q<=12&&v.p<=999?v:null;
/* powers: a spread κ of the stretches bounds the shrink a step by (√κ − 1)/(√κ + 1) */
nl('31·comp4.shrink',{cite:'the powers technique',mk:()=>({}),
  say:(p,x,nm)=>'a symmetric grid with xᵀAx above 0 has its largest stretch '+nm+' times its smallest; give the most the error can be left, as a share, after one step of directions that never spoil each other',
  f:x=>{ const n=wh(x); if(!n||n<4) return null; const s=Math.round(Math.sqrt(n)); return s*s===n&&s<=11?Q(s-1,s+1):null; },
  w:x=>{ const n=wh(x), s=Math.round(Math.sqrt(n)); return W_r31comp4(Q(s-1,s+1),[['the plain steepest-step bound is used',Q(n-1,n+1)],['the share is turned over',Q(s+1,s-1)],['the 1 below is left out',Q(s-1,s)],['one over the root is taken',Q(1,s)]]); },
  ln:(x,p,r)=>{ const s=Math.round(Math.sqrt(wh(x))); return '(√'+qs(x)+' − 1)/(√'+qs(x)+' + 1) = ('+s+' − 1)/('+s+' + 1) = '+r; }});
/* straightening: a symmetric grid's small grid has three diagonals, 3k − 2 entries not 0 */
nl('31·comp4.diag',{cite:'the straightening technique',mk:()=>({}),
  say:(p,x,nm)=>'a symmetric grid is straightened for '+nm+' steps, giving a small square grid of that many rows; give how many of its entries can be other than 0',
  f:x=>{ const k=wh(x); return k&&k>=3&&k<=300?Q(3*k-2):null; },
  w:x=>{ const k=wh(x); return k?W_r31comp4(Q(3*k-2),[['every entry is counted',Q(k*k)],['the grid is taken as a staircase plus one below, as for a grid that is not symmetric',Q(k*(k+1)/2+k-1)],['each diagonal is taken as a full row long',Q(3*k)]]):[]; },
  ln:(x,p,r)=>'3 · '+qs(x)+' − 2 = '+r});
/* mixing: two guesses of a straight repeat, leftovers x and xr, mix to the settled value x/(1 − r) */
nl('31·comp4.mix',{cite:'the mixing technique',mk:()=>({r:pick([Q(1,2),Q(2,3),Q(3,4),Q(1,3),Q(9,10),Q(4,5)])}),
  say:(p,x,nm)=>'a straight repeat started at 0 moves to '+nm+', and each move is '+qs(p.r)+' of the one before; the two leftovers are mixed with weights adding to 1 so that they cancel; give the settled value',
  f:(x,p)=>x.p>0?G_r31comp4(qd(x,qsub(Q(1),p.r))):null,
  w:(x,p)=>W_r31comp4(qd(x,qsub(Q(1),p.r)),[['the next guess is given, not the mix',qm(x,qa(Q(1),p.r))],['the weights are not made to add to 1, so the leftover is taken off',qm(x,qsub(Q(1),p.r))],['the ratio is used in place of one less it',qd(x,p.r)]]),
  ln:(x,p,r)=>qs(x)+' ÷ (1 − '+qs(p.r)+') = '+r});
/* pair-stretch: listing x beside λx turns a problem in λ² of n unknowns into a pair problem of 2n */
nl('31·comp4.double',{cite:'the pair-stretch technique',mk:()=>({}),
  say:(p,x,nm)=>'a frame of '+nm+' unknowns with a damper obeys (λ²M + λC + K)x = 0; listing x beside λx makes a pair problem: give how many pair stretches it has',
  f:x=>{ const n=wh(x); return n&&n>=2&&n<=400?Q(2*n):null; },
  w:x=>{ const n=wh(x); return n?W_r31comp4(Q(2*n),[['the doubling of the list is forgotten',Q(n)],['each unknown is taken to give a square of stretches',Q(n*n)],['both grids are doubled again',Q(4*n)]]):[]; },
  ln:(x,p,r)=>'2 · '+qs(x)+' = '+r});
/* nudge: the first-order move xᵀ(δA)x when one diagonal entry is raised, the axis's squared reading there */
nl('31·comp4.first',{cite:'the nudge technique',mk:()=>pick([{s:Q(1,2),t:Q(1,2)},{s:Q(1,4),t:Q(3,4)},{s:Q(3,4),t:Q(1,4)},{s:Q(1,3),t:Q(2,3)},{s:Q(9,25),t:Q(16,25)}]),
  say:(p,x,nm)=>'an axis of size 1 of a symmetric grid has squared readings '+qs(p.s)+' and '+qs(p.t)+' on two storeys, and the first storey’s diagonal entry is raised by '+nm+'; give the first-order move of its stretch',
  f:(x,p)=>x.p>0?G_r31comp4(qm(x,p.s)):null,
  w:(x,p)=>W_r31comp4(qm(x,p.s),[['the whole nudge is taken as the move',x],['the other storey’s reading is used',qm(x,p.t)],['the squared reading is squared again',qm(x,qm(p.s,p.s))]]),
  ln:(x,p,r)=>'xᵀ(δA)x = '+qs(p.s)+' · '+qs(x)+' = '+r});
/* nudge: the second-order term, the coupling squared over the gap between the stretches */
nl('31·comp4.second',{cite:'the nudge technique',mk:()=>({g:pick([1,2,3,4,5,6])}),
  say:(p,x,nm)=>'a nudge couples one axis of a symmetric grid to another by '+nm+', and its stretch lies '+p.g+' above the other’s; give the size of the second-order term, coupling squared over the gap',
  f:(x,p)=>x.p>0?G_r31comp4(qd(qm(x,x),Q(p.g))):null,
  w:(x,p)=>W_r31comp4(qd(qm(x,x),Q(p.g)),[['the coupling is not squared',qd(x,Q(p.g))],['the gap is multiplied, not divided',qm(qm(x,x),Q(p.g))],['the gap is squared too',qd(qm(x,x),Q(p.g*p.g))]]),
  ln:(x,p,r)=>'('+qs(x)+')² ÷ '+p.g+' = '+r});
/* part-undo: one row a, a scale reading b: the shortest answer is aᵀb/|a|², its first entry a₁b/|a|² */
nl('31·comp4.undo',{cite:'the part-undo technique',mk:()=>pick([{a:[1,1]},{a:[1,2]},{a:[2,1]},{a:[1,1,1]},{a:[1,3]},{a:[2,1,1]}]),
  say:(p,x,nm)=>'a scale weighs parcels together with counts ('+p.a.join(', ')+'), one equation for '+p.a.length+' unknowns, and reads '+nm+'; give the first parcel’s weight in the shortest answer, the part-undoer’s',
  f:(x,p)=>{ if(!(x.p>0)) return null; const n2=p.a.reduce((s,a)=>s+a*a,0); return G_r31comp4(qd(qm(x,Q(p.a[0])),Q(n2))); },
  w:(x,p)=>{ const n2=p.a.reduce((s,a)=>s+a*a,0), sa=p.a.reduce((s,a)=>s+a,0); return W_r31comp4(qd(qm(x,Q(p.a[0])),Q(n2)),[['the reading is put all on the first parcel',qd(x,Q(p.a[0]))],['the reading is shared alike, the counts left out',qd(x,Q(p.a.length))],['the counts are added, not squared',qd(qm(x,Q(p.a[0])),Q(sa))],['the reading is taken whole',x]]); },
  ln:(x,p,r)=>{ const n2=p.a.reduce((s,a)=>s+a*a,0); return 'a₁b/|a|² = '+p.a[0]+' · '+qs(x)+' ÷ '+n2+' = '+r; }});
sd('31·comp4.vals','31·comp4','spreads, counts and readings',()=>pick([pick([4,9,16,25,36,49,64,81,100,121]),pick([2,3,4,5,6,10,12]),pick([Q(1,2),Q(1,5),Q(2,5),1,2])]));
