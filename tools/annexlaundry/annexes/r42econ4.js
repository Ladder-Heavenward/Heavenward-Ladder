/* 42·econ4 What Changes When a Game Is Played on a Network? (economics, rung 42). Techniques: peeling, leg, meeting, state-game,
   pull, pair-stable, linked-share, shrinking-gains.
   No amount with a unit on the page (field, road and worths are bare numbers), so no stations: number links on what it counts.
   Numbers from the page: trees peel by their ends; legs c, c/2, c/3, …; label 5 as 101, code 11001101 of 8 digits; a walk of d and 2d
   back, 2d on average; a state paying 1 each round at a half is worth 2; the grid (3, 1; 2, 4) has value 10/4; four firms in a star,
   δ = 1/2, c = 0.4 worth 2.1, c = 0.6 worth 0.9; the line J, R, T shares 1/6, 2/3, 1/6; greedy picking of 2 boards reaches 3/4.
   No link: the pull technique decides which dots each player wins, a set and not an amount. */
//@nl
const W_r42econ4=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isInteger(v)?Q(v):null):v; if(!q||!(q.p>0)||!(q.q>=1)||q.q>12||q.p>999||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
/* peeling: a tree peels by its ends, one corner at a time, down to one dot */
nl('42·econ4.peel',{cite:'the peeling technique',mk:()=>({}),
  say:(p,x,nm)=>'paths join '+nm+' benches as a tree, and to show one chaser always wins it is peeled by taking out one corner at a time, an end each time, down to a single bench; give how many corners are taken out',
  f:x=>{ const n=wh(x); return n&&n>=3&&n<=999?Q(n-1):null; },
  w:x=>{ const n=wh(x); return n?W_r42econ4(Q(n-1),[['the last bench is taken out too',n],['the last two benches are taken out in one step',n-2],['only the ends of the first tree are counted',Math.ceil(n/2)]]):[]; },
  ln:(x,p,r)=>qs(x)+' benches down to 1: '+qs(x)+' − 1 = '+r});
/* leg: legs c, c/2, c/3, …; the run of the first k legs is c(1 + 1/2 + … + 1/k) */
const H_r42econ4={2:Q(3,2),3:Q(11,6),4:Q(25,12)}, S2_r42econ4={2:Q(5,4),3:Q(49,36),4:Q(205,144)};
nl('42·econ4.legs',{cite:'the leg technique',mk:()=>({k:pick([2,3,4])}),
  say:(p,x,nm)=>'a runner in a round field escapes by legs at right angles to the chaser, of lengths c, c/2, c/3 and so on, with c = '+nm+'; give the length run in the first '+p.k+' legs',
  f:(x,p)=>qpos(x)?qm(x,H_r42econ4[p.k]):null,
  w:(x,p)=>W_r42econ4(qm(x,H_r42econ4[p.k]),[['every leg is taken as long as the first',qm(x,Q(p.k))],['only the last leg is given',qm(x,Q(1,p.k))],['the squares of the legs are added, as for the distance from the centre',qm(x,S2_r42econ4[p.k])]]),
  ln:(x,p,r)=>qs(x)+' · (1'+[' + 1/2',' + 1/3',' + 1/4'].slice(0,p.k-1).join('')+') = '+r});
/* meeting: a label in base 2, each digit written twice, then 01: 2b + 2 digits */
nl('42·econ4.code',{cite:'the meeting technique',mk:()=>({}),
  say:(p,x,nm)=>'a walker on a circle has the label '+nm+', written in base 2 with each digit written twice and then 01 added at the end; give how many digits the code has',
  f:x=>{ const n=wh(x); return n&&n>=1&&n<=999?Q(2*n.toString(2).length+2):null; },
  w:x=>{ const n=wh(x); if(!n) return []; const b=n.toString(2).length; return W_r42econ4(Q(2*b+2),[['the digits are not doubled',b+2],['the end mark 01 is forgotten',2*b],['the label is written in tens, not twos',2*String(n).length+2]]); },
  ln:(x,p,r)=>qs(x)+' is '+wh(x).toString(2)+' in base 2: 2 · '+wh(x).toString(2).length+' + 2 = '+r});
/* meeting: wait while the other walks d one way and, if no one is there, 2d back: d or 3d, 2d on average */
nl('42·econ4.road',{cite:'the meeting technique',mk:()=>({}),
  say:(p,x,nm)=>'on a long road the other person is '+nm+' steps away on a side not known; one waits while the other walks that far one way and, if no one is there, twice as far back: give the average number of steps walked',
  f:x=>qpos(x)?qm(x,Q(2)):null,
  w:x=>W_r42econ4(qm(x,Q(2)),[['the unlucky case is given',qm(x,Q(3))],['the walk back is counted as one distance',qm(x,Q(3,2))],['the lucky case is given',x]]),
  ln:(x,p,r)=>'½ · '+qs(x)+' + ½ · 3 · '+qs(x)+' = '+r});
/* state-game: a state paying g each round, each round counting δ of the one before, is worth g/(1 − δ) */
nl('42·econ4.worth',{cite:'the state-game technique',mk:()=>({d:pick([Q(1,2),Q(1,3),Q(2,3),Q(3,4)])}),
  say:(p,x,nm)=>'in a state where neither player has a choice, the gain is '+nm+' each round and the game stays there, each round counting '+qs(p.d)+' of the one before; give the state’s worth',
  f:(x,p)=>qpos(x)?qd(x,qa(Q(1),qn(p.d))):null,
  w:(x,p)=>W_r42econ4(qd(x,qa(Q(1),qn(p.d))),[['one round only is counted',x],['the first round is left out',qm(qd(x,qa(Q(1),qn(p.d))),p.d)],['the gain is divided by the share instead',qd(x,p.d)]]),
  ln:(x,p,r)=>qs(x)+' ÷ (1 − '+qs(p.d)+') = '+r});
/* state-game: a two-by-two grid with no safe choice has value (ad − bc)/(a + d − b − c) */
nl('42·econ4.value',{cite:'the state-game technique',mk:()=>{ const [b,c,d]=pick([[1,2,4],[0,1,2],[1,0,3],[2,1,5],[0,2,3],[1,1,4]]); return {b,c,d}; },
  say:(p,x,nm)=>'a one-round game of gain against loss has '+nm+' and '+p.b+' in its top row and '+p.c+' and '+p.d+' in its bottom row, and no safe choice; give its value',
  f:(x,p)=>{ if(!qpos(x)||!(x.p>(Math.max(p.b,p.c))*x.q)) return null; return qd(qa(qm(x,Q(p.d)),Q(-p.b*p.c)),qa(x,Q(p.d-p.b-p.c))); },
  w:(x,p)=>{ const r=qd(qa(qm(x,Q(p.d)),Q(-p.b*p.c)),qa(x,Q(p.d-p.b-p.c))); return W_r42econ4(r,[['the cross product is added, not taken away',qd(qa(qm(x,Q(p.d)),Q(p.b*p.c)),qa(x,Q(p.d-p.b-p.c)))],['the four entries are averaged',qm(qa(x,Q(p.b+p.c+p.d)),Q(1,4))],['the larger of the row lows is taken, as if a choice were safe',Q(Math.max(Math.min(p.c,p.d),p.b))],['the off-diagonal entries are added below, not taken away',qd(qa(qm(x,Q(p.d)),Q(-p.b*p.c)),qa(x,Q(p.d+p.b+p.c)))]]); },
  ln:(x,p,r)=>'('+qs(x)+' · '+p.d+' − '+p.b+' · '+p.c+') ÷ ('+qs(x)+' + '+p.d+' − '+p.b+' − '+p.c+') = '+r});
/* pair-stable: a star of n firms, δ = 1/2, each link costing c to each end: 2(n − 1)δ + (n − 1)(n − 2)δ² − 2(n − 1)c */
nl('42·econ4.star',{cite:'the pair-stable technique',mk:()=>pick([{c:Q(2,5),s:'0.4'},{c:Q(3,5),s:'0.6'},{c:Q(3,10),s:'0.3'}]),
  say:(p,x,nm)=>'in a star of '+nm+' trading firms, the one at the centre is linked to all the rest; each gains ½ a year from each firm one link away and ¼ from each two links away, and each link costs each end '+p.s+': give the star’s total worth a year',
  f:(x,p)=>{ const n=wh(x); if(!n||n<3||n>12) return null; const r=qm(Q(n-1),qa(Q(n+2,4),qn(qm(Q(2),p.c)))); return qpos(r)?r:null; },
  w:(x,p)=>{ const n=wh(x); if(!n) return []; const r=qm(Q(n-1),qa(Q(n+2,4),qn(qm(Q(2),p.c))));
    return W_r42econ4(r,[['each pair two links apart is counted for one end only',qm(Q(n-1),qa(Q(n+6,8),qn(qm(Q(2),p.c))))],['each link is costed once, not to each end',qm(Q(n-1),qa(Q(n+2,4),qn(p.c)))],['the pairs two links apart are left out',qm(Q(n-1),qa(Q(1),qn(qm(Q(2),p.c))))]]); },
  ln:(x,p,r)=>'('+qs(x)+' − 1) · (2 · ½ + ('+qs(x)+' − 2) · ¼ − 2 · '+p.s+') = '+r});
/* linked-share: on the line J, R, T with any two linked firms winning v, arrival order gives R two thirds */
nl('42·econ4.share',{cite:'the linked-share technique',mk:()=>({}),
  say:(p,x,nm)=>'three firms are linked in a line, the middle one to each end, and any two linked firms can win a contract worth '+nm+'; shared by arrival order over the linked pieces, give the middle firm’s share',
  f:x=>qpos(x)&&x.q<=4?qm(x,Q(2,3)):null,
  w:x=>W_r42econ4(qm(x,Q(2,3)),[['the links are ignored, a third each',qm(x,Q(1,3))],['the two end firms are taken as linked too, so the middle gets half',qm(x,Q(1,2))],['an end firm’s share is given',qm(x,Q(1,6))]]),
  ln:(x,p,r)=>'the middle firm adds the worth in 4 of the 6 orders: '+qs(x)+' · 4/6 = '+r});
/* shrinking-gains: greedy picking of k items reaches at least 1 − (1 − 1/k)^k of the best */
nl('42·econ4.greedy',{cite:'the shrinking-gains technique',mk:()=>({k:pick([2,2,3])}),
  say:(p,x,nm)=>'the best '+p.k+' notice boards reach '+nm+' streets, and reach has gains that shrink; give the fewest streets that picking the best next board '+p.k+' times is sure to reach',
  f:(x,p)=>{ const n=wh(x); if(!n||n<2) return null; const r=qm(x,p.k===2?Q(3,4):Q(19,27)); return r.q===1?r:null; },
  w:(x,p)=>{ const g=p.k===2?Q(1,4):Q(8,27); return W_r42econ4(qm(x,qa(Q(1),qn(g))),[['greedy picking is taken to be best',x],['the gap left is given, not the reach',qm(x,g)],['one step’s bound only is used',qm(x,Q(p.k-1,p.k))]]); },
  ln:(x,p,r)=>qs(x)+' · (1 − (1 − 1/'+p.k+')^'+p.k+') = '+r});
sd('42·econ4.counts','42·econ4','benches, firms, gains and labels',()=>pick([pick([3,4,5,6,8]),pick([4,5,6,7,12]),pick([12,24,36,54]),pick([3,5,6,9])]));
