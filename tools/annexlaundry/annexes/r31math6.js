/* 31·math6 What Goes Wrong in Infinitely Many Directions? (analysis, rung 31). Techniques: far-step, tent-basis, gauge, rising-list,
   small-set, closed-set, tilt. Numbers only from the page: tents of height 1 on separate intervals are 1 apart; the tent list is 1 − x and
   x, then 2ᵏ⁻¹ tents at level k; the tent number is f at the peak less the average at the feet (¼ − ½(0 + 1) = −¼); the hours to a point
   are the least t with the point in tC; xⁿ below (1 − δ)ⁿ off [1 − δ, 1]; ‖x̄ − x₀‖ ≤ ε/k. Other values are made-up cases.
   No amount with a unit, so number links only.
   No link: far-step (its distances, √2 and θ, are not counts); rising-list ((1 + x/n)ⁿ is never a small fraction); closed-set (no number). */
//@nl
const W3_r31math6=(r,c)=>{ const o=[]; for(const [why,v] of c){ if(!v||!(v.p>0)||!sm(v)||(r&&qe(v,r))||o.some(z=>qe(z[1],v))) continue; o.push([why,v]); } return o.slice(0,3); };
/* tent-basis: through level k the list holds the two end pieces and 1 + 2 + … + 2ᵏ⁻¹ tents, 2ᵏ + 1 in all */
nl('31·math6.tents',{cite:'the tent-basis technique',mk:()=>({}),
  say:(p,x,nm)=>'the tent list on [0, 1] starts with 1 − x and x, and at each level k adds a tent on each interval between neighbouring points j/2ᵏ⁻¹; give how many members the list has once the levels up to k = '+nm+' are in',
  f:x=>{ const k=wh(x); return k&&k>=1&&k<=9?Q(Math.pow(2,k)+1):null; },
  w:x=>{ const k=wh(x); return W3_r31math6(Q(Math.pow(2,k)+1),[['the two end pieces are left out',Q(Math.pow(2,k)-1)],['only the tents of the last level are counted',Q(Math.pow(2,k-1))],['each level is taken to add two tents',Q(2*k+2)],['the end pieces are counted once, as one',Q(Math.pow(2,k))]]); },
  ln:(x,p,r)=>'2 + (1 + 2 + … + 2ᵏ⁻¹) = 2 + 2'+['','¹','²','³','⁴','⁵','⁶','⁷','⁸','⁹'][wh(x)]+' − 1 = '+r});
/* tent-basis: the number for a tent is f at its peak less the average of f at its two feet */
nl('31·math6.tentnum',{cite:'the tent-basis technique',mk:()=>pick([{a:0,b:1},{a:1,b:2},{a:2,b:4},{a:0,b:3},{a:1,b:1}]),
  say:(p,x,nm)=>'a continuous function is '+p.a+' and '+p.b+' at the two feet of a tent and '+nm+' at its peak; give the number that tent gets in the expansion',
  f:(x,p)=>{ const r=qsub(x,Q(p.a+p.b,2)); return qpos(x)&&qpos(r)?r:null; },
  w:(x,p)=>W3_r31math6(qsub(x,Q(p.a+p.b,2)),[['the value at the peak is taken as the number',x],['both feet are taken off whole, not averaged',qsub(x,Q(p.a+p.b))],['only the left foot is taken off',qsub(x,Q(p.a))],['the average of all three values is taken off',qsub(x,qd(qa(x,Q(p.a+p.b)),Q(3)))]]),
  ln:(x,p,r)=>qs(x)+' − ½('+p.a+' + '+p.b+') = '+r});
/* gauge: a boat at s km an hour in a current of c; the hours to a point d km straight downstream are d ÷ (s + c) */
nl('31·math6.gauge',{cite:'the gauge technique',mk:()=>pick([{s:4,c:2},{s:3,c:1},{s:5,c:1},{s:6,c:2},{s:2,c:1}]),
  say:(p,x,nm)=>'a boat moves at '+p.s+' km an hour through still water in a current of '+p.c+' km an hour, so the places it reaches in an hour fill a disc C whose centre has drifted downstream; a point lies '+nm+' km straight downstream: give its gauge, the least t with the point in tC, in hours',
  f:(x,p)=>qpos(x)?qd(x,Q(p.s+p.c)):null,
  w:(x,p)=>W3_r31math6(qd(x,Q(p.s+p.c)),[['the current is left out',qd(x,Q(p.s))],['the point is taken against the current, where p(−x) differs',qd(x,Q(p.s-p.c))],['the current alone is taken to carry the boat',qd(x,Q(p.c))]]),
  ln:(x,p,r)=>'t = '+qs(x)+' ÷ ('+p.s+' + '+p.c+') = '+r});
/* gauge: on a city of square blocks, the diamond walked in an hour gives the gauge (|x| + |y|) ÷ R */
nl('31·math6.blocks',{cite:'the gauge technique',mk:()=>({b:pick([1,2,3,4,5]),R:pick([2,3,4,6])}),
  say:(p,x,nm)=>'on a city of square blocks a walker covers '+p.R+' blocks an hour, so the corners reached in an hour fill a diamond; a corner lies '+nm+' blocks east and '+p.b+' north: give its gauge in hours',
  f:(x,p)=>qpos(x)?qd(qa(x,Q(p.b)),Q(p.R)):null,
  w:(x,p)=>W3_r31math6(qd(qa(x,Q(p.b)),Q(p.R)),[['the walk is taken as the blocks, not the hours',qa(x,Q(p.b))],['only the longer leg is counted, as if the shape were a square',qd(qlt(x,Q(p.b))?Q(p.b):x,Q(p.R))],['the legs are multiplied, not added',qd(qm(x,Q(p.b)),Q(p.R))]]),
  ln:(x,p,r)=>'('+qs(x)+' + '+p.b+') ÷ '+p.R+' = '+r});
/* small-set: leaving out [1 − δ, 1], every xⁿ is below (1 − δ)ⁿ */
nl('31·math6.lamps',{cite:'the small-set technique',mk:()=>({n:pick([2,2,3])}),
  say:(p,x,nm)=>'lamps along [0, 1] dim as xⁿ; leaving out the last stretch, of length '+nm+', give the bound on every other lamp after n = '+p.n+' minutes',
  f:(x,p)=>qpos(x)&&qlt(x,Q(1))?qpow(qsub(Q(1),x),p.n):null,
  w:(x,p)=>W3_r31math6(qpow(qsub(Q(1),x),p.n),[['the length left out is raised to the power, not what is left',qpow(x,p.n)],['the power is left off',qsub(Q(1),x)],['the power is taken first and then taken from 1',qsub(Q(1),qpow(x,p.n))]]),
  ln:(x,p,r)=>'(1 − '+qs(x)+')'+['','','²','³'][p.n]+' = '+r});
/* tilt: a nearly lowest point within ε, tilted by k, gives a strictly lowest point within ε/k */
nl('31·math6.tilt',{cite:'the tilt technique',mk:()=>({k:pick([Q(1,2),Q(2),Q(3),Q(4),Q(1,4)])}),
  say:(p,x,nm)=>'a height that is bounded below has a point within ε = '+nm+' of its floor, and it is tilted by k = '+qs(p.k)+' times the distance; give how far at most the strictly lowest point of the tilt lies from it',
  f:(x,p)=>qpos(x)?qd(x,p.k):null,
  w:(x,p)=>W3_r31math6(qd(x,p.k),[['ε is multiplied by the tilt',qm(x,p.k)],['the tilt is divided by ε',qd(p.k,x)],['the tilt is left out',x]]),
  ln:(x,p,r)=>'‖x̄ − x₀‖ ≤ '+qs(x)+' ÷ '+qs(p.k)+' = '+r});
sd('31·math6.cases','31·math6','levels, peaks, distances and lengths',()=>pick([pick([1,2,3,4,5,6]),pick([Q(1,2),Q(1,3),Q(2,3),Q(1,4),Q(3,4)]),pick([2,3,4,6,8,12])]));
