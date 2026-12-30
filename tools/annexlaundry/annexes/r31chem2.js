/* 31·chem2 How Do Chemists Read a Mechanism From Rates? (chemistry, rung 31). Techniques: ring-pull, helper-line, top-place,
   fast-shapes, liquid-scale, off-line, two-bond-square, label, clock.
   Numbers from the page: log(k_X/k_H) = ρσ; α = Δlog k/ΔpKa and E = E₀ + αΔH;
   two bowls k x² and k(x − 1)² + ΔH cross at x = 1/2 + ΔH/(2k), barrier E = k x² (k = 100 kJ, ΔH = +40 gives 0.7 and 49);
   products of fast-swapping shapes as share times speed, the shares dropping out once the tops are compared; Y for water about 3.5; the square
   E ≈ E‡ − au² + bv², a lowered finish moving the top back by g/(2a); labels m + 3 and m + 14, swapped products m and m + 17;
   a clock of 2.3 × 10⁵ each second, k_T = ratio × clock ÷ [T] (3.0 at 0.10 mol/L gives 6.9 × 10⁶).
   Pulls, curvatures, concentrations and shares other than the page's are cases, said as cases.
   No stations: the page's amounts are kilojoules a mole, moles a litre and rate constants, which have few or no stations in the web,
   so every step is a number link. No link: the off-line technique's held-near amount is a ratio of two rate constants the page
   gives only by name, and a point off a line is a judgement, not an amount. */
//@nl
const W_r31chem2=(r,c)=>{ const o=[]; for(const [why,v] of c){ if(!v||!(v.p>0)||!(v.q>=1)||v.q>12||v.p>999||(r&&qe(v,r))||o.some(z=>qe(z[1],v))) continue; o.push([why,v]); } return o.slice(0,3); };
const G_r31chem2=v=>v&&v.p>0&&v.q>=1&&v.q<=12&&v.p<=999?v:null;
/* ring-pull: the log of the rate over the plain one is the feel times the pull, ρσ */
nl('31·chem2.pull',{cite:'the ring-pull technique',mk:()=>({s:pick([Q(1,2),Q(1,4),Q(3,4),Q(1,3),Q(2,3),Q(1,5)])}),
  say:(p,x,nm)=>'a reaction has feel ρ = '+nm+' for the pull of a group on a ring, and a group whose tabled pull is σ = '+qs(p.s)+' is put on the far corner; give the log of its rate over the plain one',
  f:(x,p)=>x.p>0?G_r31chem2(qm(x,p.s)):null,
  w:(x,p)=>W_r31chem2(qm(x,p.s),[['the feel is divided by the pull',qd(x,p.s)],['the feel and the pull are added',qa(x,p.s)],['the pull alone is taken as the log, the feel left out',p.s]]),
  ln:(x,p,r)=>'log(k_X/k_H) = ρσ = '+qs(x)+' · '+qs(p.s)+' = '+r});
/* helper-line: in energies, the barrier moves by a share α of each change in the heat of the step */
nl('31·chem2.share',{cite:'the helper-line technique',mk:()=>({a:pick([Q(1,2),Q(1,3),Q(1,4),Q(2,3),Q(3,4)])}),
  say:(p,x,nm)=>'across a family of like steps the barrier is E = E₀ + αΔH with share felt α = '+qs(p.a)+', and one step’s heat is raised by '+nm+' kJ; give how many kJ its barrier rises',
  f:(x,p)=>x.p>0?G_r31chem2(qm(x,p.a)):null,
  w:(x,p)=>W_r31chem2(qm(x,p.a),[['the whole change in heat is taken as felt at the top',x],['the share of the finish, 1 − α, is used',qm(x,qsub(Q(1),p.a))],['the change is divided by the share',qd(x,p.a)]]),
  ln:(x,p,r)=>'ΔE = αΔH = '+qs(p.a)+' · '+qs(x)+' = '+r});
/* helper-line: the share felt from two acids, α = Δlog k over ΔpKa */
nl('31·chem2.alpha',{cite:'the helper-line technique',mk:()=>({d:pick([2,3,4,5,6])}),
  say:(p,x,nm)=>'two acids that help a reaction differ by '+p.d+' in pKa, and the logs of the rate constants they give differ by '+nm+'; give the share felt α, the slope of log k on log K_a',
  f:(x,p)=>x.p>0&&qlt(x,Q(p.d))?G_r31chem2(qd(x,Q(p.d))):null,
  w:(x,p)=>W_r31chem2(qd(x,Q(p.d)),[['the slope is turned over, run over rise',qd(Q(p.d),x)],['the share of the whole step not yet gone, 1 − α, is given',qsub(Q(1),qd(x,Q(p.d)))],['the difference of logs is given as the share',x]]),
  ln:(x,p,r)=>'α = Δlog k ÷ ΔpKa = '+qs(x)+' ÷ '+p.d+' = '+r});
/* top-place: two bowls k x² and k(x − 1)² + ΔH cross at x = 1/2 + ΔH/(2k) */
nl('31·chem2.top',{cite:'the top-place technique',mk:()=>({k:pick([100,100,10,20,30,50])}),
  say:(p,x,nm)=>'a step is drawn as two bowls along the path, k x² about the start and k(x − 1)² + ΔH about the finish, with k = '+p.k+' kJ, and the step runs uphill by ΔH = '+nm+' kJ; give the place of the top along the path, from 0 at the start to 1 at the finish',
  f:(x,p)=>x.p>0&&qlt(x,Q(p.k))?G_r31chem2(qa(Q(1,2),qd(x,Q(2*p.k)))):null,
  w:(x,p)=>W_r31chem2(qa(Q(1,2),qd(x,Q(2*p.k))),[['the half is left off',qd(x,Q(2*p.k))],['the top is moved toward the lower end',qsub(Q(1,2),qd(x,Q(2*p.k)))],['the 2 below ΔH is dropped',qa(Q(1,2),qd(x,Q(p.k)))]]),
  ln:(x,p,r)=>'x_top = 1/2 + ΔH/(2k) = 1/2 + '+qs(x)+'/'+(2*p.k)+' = '+r});
/* top-place: the barrier E = k x_top², the start's bowl read at the place of the top */
nl('31·chem2.barrier',{cite:'the top-place technique',mk:()=>({k:pick([100,100,36,72,144])}),
  say:(p,x,nm)=>'in the two-bowl picture of a step, k x² about the start and k(x − 1)² + ΔH about the finish with k = '+p.k+' kJ, the top sits at place '+nm+' along the path, from 0 at the start to 1 at the finish; give the barrier, the start’s bowl read at the top, in kJ',
  f:(x,p)=>x.p>0&&qlt(x,Q(1))?G_r31chem2(qm(Q(p.k),qm(x,x))):null,
  w:(x,p)=>W_r31chem2(qm(Q(p.k),qm(x,x)),[['the place of the top is not squared',qm(Q(p.k),x)],['the finish’s bowl is read without its raise ΔH',qm(Q(p.k),qm(qsub(Q(1),x),qsub(Q(1),x)))],['k is left out',qm(x,x)]]),
  ln:(x,p,r)=>'E = k x_top² = '+p.k+' · ('+qs(x)+')² = '+r});
/* fast-shapes: the products come as share times speed, ([B]/[A])(k_B/k_A); the shares drop out only when the tops are compared */
nl('31·chem2.tops',{cite:'the fast-shapes technique',mk:()=>({n:pick([9,4,3,2])}),
  say:(p,x,nm)=>'a ring flips between two shapes far faster than either reacts, '+p.n+' molecules in the commoner shape for each one in the rarer, and the rarer shape reacts '+nm+' times as fast; give how many of its products come for each product of the commoner shape, share times speed',
  f:(x,p)=>x.p>0?G_r31chem2(qd(x,Q(p.n))):null,
  w:(x,p)=>W_r31chem2(qd(x,Q(p.n)),[['the shares are left out, as if the speeds alone decided',x],['the shares alone are taken to decide',Q(1,p.n)],['the share ratio is turned over',qm(x,Q(p.n))]]),
  ln:(x,p,r)=>'P_B/P_A = (1/'+p.n+') · '+qs(x)+' = '+r});
/* liquid-scale: the feel for the liquid m = log(k/k₀) ÷ Y, water's Y about 3.5 */
nl('31·chem2.liquid',{cite:'the liquid-scale technique',mk:()=>({}),
  say:(p,x,nm)=>'the log of the rate at which a carbon to chlorine bond breaks in water over its rate in the reference mix is '+nm+', and water’s tabled ion-steadying number is Y = 3.5; give the reaction’s feel m for the liquid',
  f:x=>x.p>0?G_r31chem2(qd(x,Q(7,2))):null,
  w:x=>W_r31chem2(qd(x,Q(7,2)),[['the log is multiplied by Y',qm(x,Q(7,2))],['Y is left out',x],['the ratio is turned over',qd(Q(7,2),x)]]),
  ln:(x,p,r)=>'m = log(k/k₀) ÷ Y = '+qs(x)+' ÷ 3.5 = '+r});
/* two-bond-square: a lowered finish, −gu, moves the top back along the path by g/(2a) */
nl('31·chem2.square',{cite:'the two-bond-square technique',mk:()=>({a:pick([1,2,3,4,5,6]),side:pick([0,1])}),
  say:(p,x,nm)=>'near the saddle of a square of two bond changes the energy is E‡ − au² + bv² with '+(p.side?'b':'a')+' = '+p.a+', and a change '+(p.side?'lowers a side corner, adding −hv with h':'lowers the finish, adding −gu with g')+' = '+nm+'; give how far the top moves '+(p.side?'across the path':'along the path'),
  f:(x,p)=>x.p>0?G_r31chem2(qd(x,Q(2*p.a))):null,
  w:(x,p)=>W_r31chem2(qd(x,Q(2*p.a)),[['the 2 from the slope of the square is dropped',qd(x,Q(p.a))],['the tilt is multiplied by the curvature',qm(x,Q(2*p.a))],['the ratio is turned over',qd(Q(2*p.a),x)]]),
  ln:(x,p,r)=>(p.side?'v = h/(2b)':'|u| = g/(2a)')+' = '+qs(x)+' ÷ '+(2*p.a)+' = '+r});
/* label: copies labelled +3 and +14; if the group comes off, the heaviest swapped product carries both, m + 17 */
nl('31·chem2.label',{cite:'the label technique',mk:()=>({}),
  say:(p,x,nm)=>'in a swap test the plain molecule weighs '+nm+' units, one copy’s moving group carries three heavy hydrogens, three units heavier, and the other copy’s staying part an extra carbon with its two hydrogens, fourteen units heavier; give the weight of the heaviest product a group that comes off can make',
  f:x=>{ const m=wh(x); return m&&m>=16&&m<=982?Q(m+17):null; },
  w:x=>{ const m=wh(x); return m?W_r31chem2(Q(m+17),[['only the heavier label is counted',Q(m+14)],['only the lighter label is counted',Q(m+3)],['the lightest swapped product is given',Q(m)]]):[]; },
  ln:(x,p,r)=>qs(x)+' + 3 + 14 = '+r});
/* clock: k_T = ratio × clock ÷ [T], the clock 2.3 × 10⁵ each second */
nl('31·chem2.clock',{cite:'the clock technique',mk:()=>({c:pick([Q(1,10),Q(1,5),Q(1,2),Q(1)])}),
  say:(p,x,nm)=>'a loose piece curls into a ring at 2.3 × 10⁵ each second, a clock, and a catch held at '+qs(p.c)+' mol/L seizes it; the products come '+nm+' open chains to each ring; give the catch’s rate constant k_T in units of 10⁵ L/(mol s)',
  f:(x,p)=>x.p>0?G_r31chem2(qd(qm(x,Q(23,10)),p.c)):null,
  w:(x,p)=>W_r31chem2(qd(qm(x,Q(23,10)),p.c),[['the ratio is multiplied by the concentration, not divided',qm(qm(x,Q(23,10)),p.c)],['the concentration is left out',qm(x,Q(23,10))],['the ratio is turned over',qd(Q(23,10),qm(x,p.c))]]),
  ln:(x,p,r)=>'k_T = '+qs(x)+' × 2.3 ÷ '+qs(p.c)+' = '+r});
sd('31·chem2.vals','31·chem2','feels, heats, logs and ratios',()=>pick([pick([1,2,3,Q(5,2),Q(3,2),Q(1,2)]),pick([10,20,40,60,30,80]),pick([10,90,100,2,4,6,18]),pick([3,5,10,12]),pick([72,88,100,120,150])]));
