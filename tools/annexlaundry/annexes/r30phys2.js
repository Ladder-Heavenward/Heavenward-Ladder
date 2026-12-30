/* 30·phys2 How Do You Measure Free Energy by Simulation? (heat and thermodynamics, rung 30). Techniques: patch-flip, one-side,
   both-sides, window, pulling-average, crossing. Every amount on the page is an energy in units of J or of kT, a chance or a count, with
   no amount of a real unit to walk, so no stations and no sources: number links only. Numbers only from the page: a patch's edge has
   m agreeing pairs before the flip and n after, E_b − E_a = 2J(m − n); a neighbour joins with chance 1 − e^(−2J/kT); ΔF is at most the
   plain average of ΔU (five samples adding to 8, 1.6 kT); windows are stitched by the shift at their overlap (2.0 against 0.4, 1.6);
   a biased run gives the true average as the weighted average over the average weight. Other counts and values are made-up cases.
   No link: the one-side, both-sides, pulling-average and crossing answers are −kT ln of averages of e^(−ΔU/kT) or e^(−W/kT), which are
   not exact for the page's samples; the flip-or-stay chance e^(−ΔE/kT) likewise. Their bound, the plain average, is linked. */
//@nl
const W3_r30phys2=(r,c)=>{ const o=[]; for(const [why,v] of c){ if(!v||!(v.p>0)||!sm(v)||(r&&qe(v,r))||o.some(z=>qe(z[1],v))) continue; o.push([why,v]); } return o.slice(0,3); };
/* patch-flip: flipping a grown patch changes the energy by 2J for each agreeing edge pair lost */
nl('30·phys2.edge',{cite:'the patch-flip technique',mk:()=>({n:pick([0,1,2,3,4])}),
  say:(p,x,nm)=>'a grown patch of agreeing magnets has '+nm+' agreeing pairs across its edge before the flip and '+p.n+' after it, each pair adding −J if it agrees and +J if not; give the rise in energy when the patch flips, in units of J',
  f:(x,p)=>{ const m=wh(x); return m&&m>p.n&&m<=400?Q(2*(m-p.n)):null; },
  w:(x,p)=>W3_r30phys2(Q(2*(x.p-p.n)),[['each pair is taken to change by J, not from −J to +J',Q(x.p-p.n)],['the pairs after the flip are added, not taken off',Q(2*(x.p+p.n))],['the pairs after the flip are forgotten',Q(2*x.p)],['each pair is taken to change by 4J',Q(4*(x.p-p.n))]]),
  ln:(x,p,r)=>'E_b − E_a = 2J(m − n) = 2 × ('+qs(x)+' − '+p.n+') = '+r});
/* patch-flip: the chance an agreeing neighbour joins, one less the refusing chance e^(−2J/kT) */
nl('30·phys2.join',{cite:'the patch-flip technique',mk:()=>({}),
  say:(p,x,nm)=>'at some temperature e^(−2J/kT) is one over '+nm+'; give the chance that an agreeing neighbour is added to a growing patch',
  f:x=>{ const n=wh(x); return n&&n>=2&&n<=12?Q(n-1,n):null; },
  w:x=>{ const n=x.p; return W3_r30phys2(Q(n-1,n),[['the refusing chance is given, not one less it',Q(1,n)],['the 2 in the power is put on top, doubling the refusing chance',n>2?Q(n-2,n):null],['the chance of flipping a bonded patch, one half, is used',Q(1,2)],['every agreeing neighbour is taken to join',Q(1)]]); },
  ln:(x,p,r)=>'p = 1 − e^(−2J/kT) = 1 − 1/'+qs(x)+' = '+r});
/* one-side: the free-energy gap is at most the plain average of ΔU */
nl('30·phys2.bound',{cite:'the one-side technique',mk:()=>({k:pick([4,5,6,8,10])}),
  say:(p,x,nm)=>p.k+' samples of the energy gap ΔU taken in state 0 add to '+nm+', in units of kT; since e^x ≥ 1 + x, give the most the free-energy gap can be, in units of kT',
  f:(x,p)=>x&&x.p>0?qd(x,Q(p.k)):null,
  w:(x,p)=>W3_r30phys2(qd(x,Q(p.k)),[['the samples are added, not averaged',x],['one sample too few is counted',qd(x,Q(p.k-1))],['the average is halved, as if both states were sampled',qd(x,Q(2*p.k))],['the samples are multiplied by their number',qm(x,Q(p.k))]]),
  ln:(x,p,r)=>'ΔF ≤ ⟨ΔU⟩ = '+qs(x)+' ÷ '+p.k+' = '+r});
/* window: stitch window 2 onto window 1 by the shift where they overlap */
nl('30·phys2.stitch',{cite:'the window technique',mk:()=>({v:pick([Q(1,2),Q(1),Q(2),Q(2,5)]),u:pick([Q(1),Q(2),Q(3),Q(5,2),Q(4)])}),
  say:(p,x,nm)=>'at a twist where two windows overlap, window 1 gives the profile '+nm+' kT and window 2 gives '+qs(p.v)+' kT; at a twist only window 2 covers it reads '+qs(p.u)+' kT: give that point on window 1’s scale, in kT',
  f:(x,p)=>x&&x.p>0?qa(p.u,qa(x,qn(p.v))):null,
  w:(x,p)=>W3_r30phys2(qa(p.u,qa(x,qn(p.v))),[['window 2’s reading is left unshifted',p.u],['the shift is taken off, not added',qa(p.u,qa(p.v,qn(x)))],['window 1’s reading is added without taking off window 2’s',qa(p.u,x)],['the shift itself is given',qa(x,qn(p.v))]]),
  ln:(x,p,r)=>'shift = '+qs(x)+' − '+qs(p.v)+'; '+qs(p.u)+' + shift = '+r});
/* window: the true average from a biased run, the weighted average over the average weight */
nl('30·phys2.unbias',{cite:'the window technique',mk:()=>({d:pick([2,3,4,5,6,10])}),
  say:(p,x,nm)=>'a run biased by w gives the average of A·e^(w/kT) as '+nm+' and the average of e^(w/kT) as '+p.d+'; give the true average of A',
  f:(x,p)=>x&&x.p>0?qd(x,Q(p.d)):null,
  w:(x,p)=>W3_r30phys2(qd(x,Q(p.d)),[['the weighted average is not divided by the average weight',x],['the two averages are multiplied',qm(x,Q(p.d))],['the division is turned upside down',qd(Q(p.d),x)],['the average weight is taken off, not divided',qa(x,Q(-p.d))]]),
  ln:(x,p,r)=>'⟨A⟩ = ⟨A e^(w/kT)⟩_b ÷ ⟨e^(w/kT)⟩_b = '+qs(x)+' ÷ '+p.d+' = '+r});
sd('30·phys2.counts','30·phys2','edge pairs, sums of samples and averages',()=>pick([pick([2,3,4,5,6,8,10,12]),pick([8,10,12,15,16,20,24]),pick([Q(5,2),Q(3),Q(4)])]));
