/* 34·math4 What Must Every Continuous Map Do? (topology, rung 34). Techniques: opposite-points, labelled-pair, level-chord,
   depth-step, overlap-count. No amount with a unit on the page, so number links only, on the counts the page works with: a lift
   gaining (2m + 1) half turns from each point to the opposite one winds 2m + 1 times; a level chord of one n-th of the route for
   every whole n; depth steps total round a loop (four rising flights; ratios whose product must be 1); the overlap total
   χ{h ≥ 1} + χ{h ≥ 2} + ⋯ (0 + 3 + 0 = 3 lanterns), patches of characteristic 1 each, a ring 0. Other counts are cases.
   No link: the labelled-pair technique (an odd count of doors is all it gives, not a number from one in hand). */
//@nl
const W_r34math4=(r,c)=>{ const o=[]; for(const [why,v] of c){ if(!v||!(v.p>0)||v.q>12||v.p>999||(r&&qe(v,r))||o.some(z=>qe(z[1],v))) continue; o.push([why,v]); } return o.slice(0,3); };
/* opposite-points: half way round the lift gains m whole turns and a half, so once round it winds 2m + 1 times */
nl('34·math4.wind',{cite:'the opposite-points technique',mk:()=>({}),
  say:(p,x,nm)=>'a loop on the circle turns over at opposite points, and from each point to the opposite one its lift gains '+nm+' whole turns and then half a turn more; give its winding number, the turns once round',
  f:x=>{ const m=wh(x); return m&&m>=2&&2*m+1<=999?Q(2*m+1):null; },
  w:x=>{ const m=wh(x); return W_r34math4(Q(2*m+1),[['the gain half way round is given as the winding',qa(x,Q(1,2))],['the half turn is dropped before doubling',Q(2*m)],['the turns are counted in half turns',Q(4*m+2)],['only the whole turns are doubled and the half added',qa(Q(2*m),Q(1,2))]]); },
  ln:(x,p,r)=>'twice ('+qs(x)+' + 1/2) = '+r});
/* level-chord: a route that ends as high as it starts has a level chord of one n-th of its length */
nl('34·math4.chord',{cite:'the level-chord technique',mk:()=>({n:pick([2,3,4,5])}),
  say:(p,x,nm)=>'a loop route of length '+nm+' ends as high as it starts; give the length of the level chord the technique makes sure of for one '+(['','','half','third','quarter','fifth'][p.n])+' of the route',
  f:(x,p)=>{ if(!x||!(x.p>0)) return null; const r=qm(x,Q(1,p.n)); return r.q<=12&&r.p<=999?r:null; },
  w:(x,p)=>W_r34math4(qm(x,Q(1,p.n)),[['the length is multiplied by the whole number',qm(x,Q(p.n))],['the rest of the route is given',qm(x,Q(p.n-1,p.n))],['the route is split into one piece more',qm(x,Q(1,p.n+1))]]),
  ln:(x,p,r)=>qs(x)+' ÷ '+p.n+' = '+r});
/* depth-step: flights round a square each rise; the steps must total 0 round a loop for a solid */
nl('34·math4.stairs',{cite:'the depth-step technique',mk:()=>({k:pick([3,4,5,6])}),
  say:(p,x,nm)=>'a staircase is drawn as '+p.k+' flights round a loop, every flight a true picture rising by '+nm+'; give the total of the depth steps round the loop, which a solid needs to be 0',
  f:(x,p)=>{ const n=wh(x); return n&&n>=1&&n*p.k<=999?Q(n*p.k):null; },
  w:(x,p)=>{ const n=wh(x); return W_r34math4(Q(n*p.k),[['one flight is taken for the whole loop',Q(n)],['one flight is left out, as if the loop closed early',Q(n*(p.k-1))],['the flights are added to the rise, not multiplied',Q(n+p.k)]]); },
  ln:(x,p,r)=>p.k+' · '+qs(x)+' = '+r});
/* depth-step with perspective: the steps are ratios, and their product round a loop must be 1 */
nl('34·math4.ratio',{cite:'the depth-step technique',mk:()=>{ const L=[[2,1],[1,2],[3,1],[1,3],[3,2],[2,3]]; return {a:pick(L),b:pick(L)}; },
  say:(p,x,nm)=>'a drawing with perspective has three pieces round a loop, grown by '+nm+' from the first to the second, by '+p.a[0]+(p.a[1]>1?'/'+p.a[1]:'')+' from the second to the third and by '+p.b[0]+(p.b[1]>1?'/'+p.b[1]:'')+' from the third back to the first; give the product round the loop, which a solid needs to be 1',
  f:(x,p)=>{ if(!x||!(x.p>0)) return null; const r=qm(x,qm(Q(p.a[0],p.a[1]),Q(p.b[0],p.b[1]))); return r.q<=12&&r.p<=999?r:null; },
  w:(x,p)=>{ const A=Q(p.a[0],p.a[1]), B=Q(p.b[0],p.b[1]); return W_r34math4(qm(x,qm(A,B)),[['the ratios are added like depth steps',qa(x,qa(A,B))],['the last step back is forgotten',qm(x,A)],['the first ratio is turned over',qm(qi(x),qm(A,B))],['the last ratio is turned over',qm(x,qd(A,B))]]); },
  ln:(x,p,r)=>qs(x)+' · '+qs(Q(p.a[0],p.a[1]))+' · '+qs(Q(p.b[0],p.b[1]))+' = '+r});
/* overlap-count: N = χ{h ≥ 1} + χ{h ≥ 2} + χ{h ≥ 3} */
nl('34·math4.total',{cite:'the overlap-count technique',mk:()=>({a:pick([0,1,2,3]),b:pick([0,1,2])}),
  say:(p,x,nm)=>'patches of light, each one piece with no hole, cover the ground; where at least one reaches the lit ground has characteristic '+nm+', where at least two reach it '+p.a+', and where at least three reach it '+p.b+', with none under four; give the number of patches',
  f:(x,p)=>{ const n=wh(x); return n&&n>=1&&n+p.a+p.b<=999&&(p.b===0||p.a>0)?Q(n+p.a+p.b):null; },
  w:(x,p)=>{ const n=wh(x); return W_r34math4(Q(n+p.a+p.b),[['the lit pieces are counted, as if no patches overlapped',Q(n)],['the highest level is forgotten',Q(n+p.a)],['the levels are taken with alternating signs',Q(n-p.a+p.b)],['the number of levels is given',Q(p.b?3:p.a?2:1)]]); },
  ln:(x,p,r)=>qs(x)+' + '+p.a+' + '+p.b+' = '+r});
/* overlap-count: for patches of any shape the total is the sum of their characteristics, a ring adding 0 */
nl('34·math4.rings',{cite:'the overlap-count technique',mk:()=>({r:pick([1,2,3])}),
  say:(p,x,nm)=>'lanterns light '+nm+' patches of ground; '+p.r+' of the patches '+(p.r===1?'is a ring':'are rings')+' with a hole, characteristic 0, and the rest are discs, characteristic 1; give the overlap total of the light meters’ readings',
  f:(x,p)=>{ const n=wh(x); return n&&n>p.r&&n<=999?Q(n-p.r):null; },
  w:(x,p)=>{ const n=wh(x); return W_r34math4(Q(n-p.r),[['every patch is taken to add 1, rings too',Q(n)],['the rings are counted, not the discs',Q(p.r)],['each ring is taken to take 1 away',Q(n-2*p.r)]]); },
  ln:(x,p,r)=>'each disc adds 1, each ring 0: '+qs(x)+' − '+p.r+' = '+r});
sd('34·math4.counts','34·math4','turns, rises, characteristics and lengths',()=>pick([pick([1,2,3,4,5]),pick([2,3,4,6,8,12])]));
