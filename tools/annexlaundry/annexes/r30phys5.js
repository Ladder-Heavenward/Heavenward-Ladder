/* 30·phys5 What Do Simple Random Rules Make in a Crowd? (heat and thermodynamics, rung 30). Techniques: copy-rule, loopless-tree,
   spreading-birth, self-tuning, no-overtaking, random-trade, big-rise, washboard-chain, helpful-noise, semicircle.
   The page's amounts with units (rings 5 and 10 kpc round in 100 and 200 Myr, 100 tokens each) feed only shares, turns and chances,
   so number links only, no stations. Numbers only from the page: red wins with chance k/N; opening share 1/(z − 1), average children
   (z − 1)p and νp; a ring twice as far out at the same speed goes round half as often, half a turn gained; a square of four grains
   topples, one to each neighbour, a corner losing two past the edge and an edge square one; flow qρ(1 − ρ), a quarter at most;
   best hops one each half rocking, r = 2/T; walk counts 1, 2, 5, 14 for powers 2, 4, 6, 8. Other sizes and rates are made-up cases.
   No link: random-trade shares (e^(−3), 1 − e^(−1)) are not exact; the big-rise technique has no number; the washboard chain's
   balance is a sum of sines; the best noise strength ΔV ÷ ln(r₀T/2) is not exact (its hop rate is linked). */
//@nl
const W3_r30phys5=(r,c)=>{ const o=[]; for(const [why,v] of c){ if(!v||!(v.p>0)||!sm(v)||(r&&qe(v,r))||o.some(z=>qe(z[1],v))) continue; o.push([why,v]); } return o.slice(0,3); };
/* copy-rule: the count of one opinion is a fair game, so it wins everything with chance equal to its starting share */
nl('30·phys5.win',{cite:'the copy-rule technique',mk:()=>({n:pick([6,8,9,10,12])}),
  say:(p,x,nm)=>'a ring of '+p.n+' places each holds a red or a blue flag, '+nm+' of them red, and each tick one place copies a neighbour chosen at random; give the chance that red ends up on every place',
  f:(x,p)=>{ const k=wh(x); return k&&k<p.n?Q(k,p.n):null; },
  w:(x,p)=>W3_r30phys5(Q(x.p,p.n),[['blue’s chance is given',Q(p.n-x.p,p.n)],['the odds, red against blue, are given',Q(x.p,p.n-x.p)],['each colour is taken to win half the time',Q(1,2)],['the larger side is taken to win for sure',2*x.p>p.n?Q(1):null]]),
  ln:(x,p,r)=>'P(all red) = k/N = '+qs(x)+'/'+p.n+' = '+r});
/* loopless-tree: the opening share 1 ÷ (z − 1) */
nl('30·phys5.open',{cite:'the loopless-tree technique',mk:()=>({}),
  say:(p,x,nm)=>'a loopless tree has '+nm+' tubes at each joint, each open with chance p; give the opening share, the p at which water first reaches the endless far end',
  f:x=>{ const z=wh(x); return z&&z>=3&&z<=13?Q(1,z-1):null; },
  w:x=>W3_r30phys5(Q(1,x.p-1),[['every tube at the joint is counted, the one arrived by too',Q(1,x.p)],['the onward tubes are given, not one over them',Q(x.p-1)],['two tubes are taken off, not one',x.p>3?Q(1,x.p-2):null],['the opening share of a three-tube tree is used whatever z is',x.p===3?null:Q(1,2)]]),
  ln:(x,p,r)=>'p_c = 1 ÷ ('+qs(x)+' − 1) = '+r});
/* loopless-tree: the average children of a joint, (z − 1)p */
nl('30·phys5.kids',{cite:'the loopless-tree technique',mk:()=>({p:pick([Q(1,2),Q(2,3),Q(3,4),Q(3,5),Q(1,3)])}),
  say:(p,x,nm)=>'a loopless tree has '+nm+' tubes at each joint, each open with chance '+qs(p.p)+'; give the average number of onward tubes open from a joint reached, its children in the family line',
  f:(x,p)=>{ const z=wh(x); return z&&z>=2&&z<=60?qm(Q(z-1),p.p):null; },
  w:(x,p)=>W3_r30phys5(qm(Q(x.p-1),p.p),[['the tube arrived by is counted too',qm(x,p.p)],['the tubes are divided by the chance',qd(Q(x.p-1),p.p)],['every onward tube is taken as open',Q(x.p-1)],['the chance a tube is shut is used',qm(Q(x.p-1),qa(Q(1),qn(p.p)))]]),
  ln:(x,p,r)=>'('+qs(x)+' − 1) × '+qs(p.p)+' = '+r});
/* spreading-birth: rings at the same speed along the ring, k times as far out, go round k times fewer: the inner gains turns */
nl('30·phys5.arm',{cite:'the spreading-birth technique',mk:()=>({k:pick([2,3,4])}),
  say:(p,x,nm)=>'in a model galaxy an inner ring goes round '+nm+' times while a ring '+p.k+' times as far out, moving at the same speed along the ring, goes round fewer; give the turns the inner ring gains on the outer one',
  f:(x,p)=>x&&x.p>0?qm(x,Q(p.k-1,p.k)):null,
  w:(x,p)=>W3_r30phys5(qm(x,Q(p.k-1,p.k)),[['the outer ring’s turns are given',qd(x,Q(p.k))],['the outer ring is taken to go round k times more',qm(x,Q(p.k-1))],['both rings are taken to turn alike, so nothing is gained',null],['the outer ring is taken to go round k² times fewer',qm(x,Q(p.k*p.k-1,p.k*p.k))]]),
  ln:(x,p,r)=>qs(x)+' − '+qs(x)+'/'+p.k+' = '+r});
/* self-tuning: grains lost past the edge when a corner or edge square of a grid topples n times */
nl('30·phys5.lost',{cite:'the self-tuning technique',mk:()=>({c:pick([true,false])}),
  say:(p,x,nm)=>'in a pile on a square grid, '+(p.c?'a corner':'an edge')+' square topples '+nm+' times, each time giving one grain to each of its four sides, and a grain given past the edge is lost; give the grains lost',
  f:(x,p)=>{ const n=wh(x); return n&&n<=400?Q((p.c?2:1)*n):null; },
  w:(x,p)=>W3_r30phys5(Q((p.c?2:1)*x.p),[['all four grains of each toppling are taken as lost',Q(4*x.p)],[p.c?'the corner is taken to lose one grain, as an edge square does':'the edge square is taken to lose two, as a corner does',Q((p.c?1:2)*x.p)],['the grains kept on the grid are counted',Q((p.c?2:3)*x.p)],['the topplings are not counted, one toppling’s loss given',Q(p.c?2:1)]]),
  ln:(x,p,r)=>(p.c?'2':'1')+' a toppling × '+qs(x)+' = '+r});
/* no-overtaking: cars crossing a line in T ticks, T q ρ(1 − ρ) */
nl('30·phys5.flow',{cite:'the no-overtaking technique',mk:()=>({n:pick([10,20]),q:pick([Q(1),Q(1,2)]),t:100}),
  say:(p,x,nm)=>'a one-lane ring road of '+p.n+' cells holds '+nm+' cars, each moving up one cell a tick with chance '+qs(p.q)+' when the cell ahead is free; give how many cars cross a fixed line in '+p.t+' ticks, on average',
  f:(x,p)=>{ const m=wh(x); return m&&m<p.n?qm(Q(p.t*m*(p.n-m),p.n*p.n),p.q):null; },
  w:(x,p)=>{ const m=x.p, r=qm(Q(p.t*m*(p.n-m),p.n*p.n),p.q); return W3_r30phys5(r,[['the empty share is left out, so more cars always flow more',qm(Q(p.t*m,p.n),p.q)],['the road is taken to carry its greatest flow, a quarter',qm(Q(p.t,4),p.q)],['the full share is left out',qm(Q(p.t*(p.n-m),p.n),p.q)],['the moving chance is left out',p.q.q===1?null:Q(p.t*m*(p.n-m),p.n*p.n)]]); },
  ln:(x,p,r)=>'ρ = '+qs(x)+'/'+p.n+': '+p.t+' × '+qs(p.q)+' × ρ(1 − ρ) = '+r});
/* helpful-noise: the best hop rate, one hop each half rocking */
nl('30·phys5.hop',{cite:'the helpful-noise technique',mk:()=>({}),
  say:(p,x,nm)=>'a ball in one of two dips is rocked once every '+nm+' seconds by a signal too weak to carry it over; give the rate of noisy hops, a second, at which it follows the signal best',
  f:x=>x&&x.p>0?qd(Q(2),x):null,
  w:x=>W3_r30phys5(qd(Q(2),x),[['one hop a whole rocking is used',qd(Q(1),x)],['the period is halved, not its reciprocal taken',qd(x,Q(2))],['the period is doubled',qm(x,Q(2))],['four hops a rocking are used',qd(Q(4),x)]]),
  ln:(x,p,r)=>'r = 2 ÷ T = 2 ÷ '+qs(x)+' = '+r});
/* semicircle: the average of the 2k-th power of the stretches counts closed walks tracing a tree, 1, 2, 5, 14, ... */
nl('30·phys5.walks',{cite:'the semicircle technique',mk:()=>({}),
  say:(p,x,nm)=>'a big random symmetric grid, entries of average 0 and spread 1/N, has stretches whose average power counts the closed walks that trace a tree with each link twice; give the average of the stretches to the power 2 × '+nm,
  f:x=>{ const k=wh(x); const C=[1,1,2,5,14,42,132,429]; return k&&k>=2&&k<=7?Q(C[k]):null; },
  w:x=>{ const k=x.p, C=[1,1,2,5,14,42,132,429,1430]; return W3_r30phys5(Q(C[k]),[['the count for one power lower is given',k>=1?Q(C[k-1]):null],['the count for one power higher is given',Q(C[k+1])],['every walk shape is counted, doubling each time',Q(Math.pow(2,k-1))],['the power itself is given',Q(2*k)]]); },
  ln:(x,p,r)=>'tree walks of '+(2*wh(x))+' steps: 1, 2, 5, 14, … , so '+r});
sd('30·phys5.counts','30·phys5','flags, tubes, topplings, cars and periods',()=>pick([pick([1,2,3,4,5,6,7]),pick([3,4,5,6]),pick([2,4,5,8,10,12])]));
