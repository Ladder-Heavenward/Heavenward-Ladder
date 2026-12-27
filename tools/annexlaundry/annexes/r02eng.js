/* 2·eng How Can One Part Do Two Jobs? (engineering, rung 2: whole numbers only). Techniques: parts-and-jobs, shared-part,
   two-in-one, shared-part price. No amount with a unit on the page (the patent years are dates, not amounts), so no stations and
   no sources: number links only, on the counts the page sifts (parts that must stay separate, units put into one shell, walls
   across which the pressures differ).
   No link: the shared-part technique gives an old part one more pair in the does relation; the jobs and the parts it leaves out
   are named, and their count says nothing the parts-and-jobs link does not. */
//@nl
/* parts-and-jobs: the parts that must stay separate are a sift S; the members left over, P minus S, are merged (2g8) */
nl('2·eng.merge',{cite:'the parts-and-jobs technique',mk:()=>({k:pick([2,3,4])}),
  say:(p,x,nm)=>'a design has '+nm+' parts, and '+p.k+' of them must stay separate because each moves against a neighbour, must be of another stuff or must come apart; give how many parts are left over to merge into a neighbour',
  f:(x,p)=>{ const n=wh(x); return n!==null&&n-p.k>=2&&n!==2*p.k&&n<=40?Q(n-p.k):null; },
  w:(x,p)=>{ const n=wh(x); return n===null?[]:[['the parts that must stay separate are counted, not the members left over',Q(p.k)],['every part is merged, the separate ones too',Q(n)],['all the parts left over are taken to make one merged piece, and that piece is counted',Q(1)]]; },
  ln:(x,p,r)=>'merge the members left over: '+qs(x)+' − '+p.k+' = '+r});
/* two-in-one: two units that share shell, heat or handling become one unit; the set of jobs is unchanged */
nl('2·eng.units',{cite:'the two-in-one technique',mk:()=>({}),
  say:(p,x,nm)=>'a plant has '+nm+' units, and two of them, which need the same shell and the same heat, are put into one; give how many units it has after, its jobs unchanged',
  f:x=>{ const n=wh(x); return n!==null&&n>=3&&n<=30?Q(n-1):null; },
  w:x=>{ const n=wh(x); return n===null?[]:[['both units are taken away and the merged one is forgotten',Q(n-2)],['the jobs, which stay the same, are counted in place of the units',Q(n)],['the merged unit is counted as a new one beside the two',Q(n+1)]]; },
  ln:(x,p,r)=>'two units become one: '+qs(x)+' − 1 = '+r});
/* shared-part price: the walls that must be strong are the sift of those across which the pressures differ */
nl('2·eng.walls',{cite:'the shared-part price technique',mk:()=>({k:pick([1,2,3])}),
  say:(p,x,nm)=>'a deep-diving craft has '+nm+' walls, and across '+p.k+' of them the pressures on the two sides are equal; give how many walls must be strong',
  f:(x,p)=>{ const n=wh(x); return n!==null&&n-2*p.k>=1&&n!==2*p.k&&n!==3*p.k&&n<=40?Q(n-p.k):null; },
  w:(x,p)=>{ const n=wh(x); return n===null?[]:[['the walls between equal pressures are taken as the ones that must be strong',Q(p.k)],['every wall is made strong, as if a wall always held something back',Q(n)],['each wall between equal pressures is taken off twice, once for each side',Q(n-2*p.k)]]; },
  ln:(x,p,r)=>'strong walls are those across which the pressures differ: '+qs(x)+' − '+p.k+' = '+r});
sd('2·eng.counts','2·eng','parts, units and walls',()=>pick([4,5,6,7,8,9,10,12]));
