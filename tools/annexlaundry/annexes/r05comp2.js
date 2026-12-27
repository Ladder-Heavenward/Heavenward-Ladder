/* 5·comp2 What Sells Together? (computing, rung 5: fractions allowed). Techniques: level, rule, tree, ordering, window, map.
   No amount with a unit on the page, so no stations and no sources: number links only, on what the page counts (2⁵ − 1 = 31 sets of
   five items; a cut-off of three tenths of ten slips; hit rates such as 4/4, 4/8, 3/4; 10 − 3 + 1 = 8 windows).
   No link: the tree technique packs records into branches and the map technique sorts pairs of steps; neither has a count that follows
   from one number. The ordering technique's candidates depend on which orderings are common, not on a count. */
//@nl
const W_r05comp2=(r,c)=>{ const o=[]; for(const [why,v] of c){ if(v==null) continue; const q=typeof v==='number'?(Number.isInteger(v)&&v>0&&v<=99999?Q(v):null):v; if(!q||!(q.p>0)||qe(q,r)||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
/* level: n items give 2ⁿ − 1 sets that are not empty */
nl('5·comp2.sets',{cite:'the level technique',mk:()=>({}),
  say:(p,x,nm)=>'a shop sells '+nm+' items; give how many sets of items, leaving out the empty one, a count of every set would have to make',
  f:x=>{ const n=wh(x); return n&&n>=2&&n<=16?Q(Math.pow(2,n)-1):null; },
  w:x=>{ const n=wh(x); return W_r05comp2(Q(Math.pow(2,n)-1),[['the empty set is counted too',Math.pow(2,n)],['only the pairs are counted',n*(n-1)/2],['the items are squared',n*n],['the two choices for each item, in or out, are added, not multiplied',2*n]]); },
  ln:(x,p,r)=>'2 to the power '+qs(x)+', less the empty set: '+Math.pow(2,wh(x))+' − 1 = '+r});
/* level: the fewest slips a common set must be in, the cut-off share of the slips */
nl('5·comp2.cutoff',{cite:'the level technique',mk:()=>({c:pick([Q(3,10),Q(1,2),Q(1,4),Q(1,5)])}),
  say:(p,x,nm)=>'a shop keeps '+nm+' till slips, and a set of items is common when its slip share is at least '+qs(p.c)+'; give the fewest slips a common set must be in',
  f:(x,p)=>{ const n=wh(x); if(!n||n<4||n>2000) return null; const v=qm(x,p.c); return v.q===1?v:null; },
  w:(x,p)=>W_r05comp2(qm(x,p.c),[['the slips a set may miss are given',qm(x,qsub(Q(1),p.c))],['the slips are divided by the cut-off',qd(x,p.c)],['the cut-off’s top number is taken as the count',Q(p.c.p)],['the cut-off’s bottom number is taken as the count',Q(p.c.q)]]),
  ln:(x,p,r)=>qs(x)+' · '+qs(p.c)+' = '+r});
/* rule: a rule's hit rate, the slips holding the whole set over the slips holding the if-part */
nl('5·comp2.hit',{cite:'the rule technique',mk:()=>({k:pick([2,3,4,5,6])}),
  say:(p,x,nm)=>'the if-part of a rule about baskets is in '+nm+' slips, and the if-part and the then-part together in '+p.k+' of them; give the rule’s hit rate as a fraction',
  f:(x,p)=>{ const n=wh(x); return n&&n>p.k&&n<=60?Q(p.k,n):null; },
  w:(x,p)=>{ const n=wh(x); return W_r05comp2(Q(p.k,n),[['the fraction is turned upside down',Q(n,p.k)],['the slips that miss the then-part are counted',Q(n-p.k,n)],['the together slips are added to the if-part’s',Q(p.k,n+p.k)],['the together slips are given as the rate',Q(p.k)]]); },
  ln:(x,p,r)=>'hit rate = '+p.k+' ÷ '+qs(x)+' = '+r});
/* window: a record n minutes long holds n − w + 1 windows w minutes wide */
nl('5·comp2.windows',{cite:'the window technique',mk:()=>({w:pick([2,3,4,5])}),
  say:(p,x,nm)=>'a machine’s alarm record is '+nm+' minutes long, and windows '+p.w+' minutes wide start at every minute; give how many windows lie wholly inside the record',
  f:(x,p)=>{ const n=wh(x); return n&&n>p.w+1&&n<=500?Q(n-p.w+1):null; },
  w:(x,p)=>{ const n=wh(x); return W_r05comp2(Q(n-p.w+1),[['the one at the start is forgotten',n-p.w],['a window is taken to start at every minute, even near the end',n],['the record is cut into windows that do not overlap',n%p.w===0?n/p.w:null],['the width is added, not taken off',n+p.w-1]]); },
  ln:(x,p,r)=>qs(x)+' − '+p.w+' + 1 = '+r});
sd('5·comp2.counts','5·comp2','items, slips and minutes',()=>pick([pick([3,4,5,6,8]),pick([10,12,20,30,40,60,100])]));
