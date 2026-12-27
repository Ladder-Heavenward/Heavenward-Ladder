/* 4·math3 How Do You Get the Wolf, the Goat and the Cabbage Across? (puzzles, rung 4: whole numbers only). Techniques: wave-search,
   ladder, place-and-memory, fold, compare-plans, wall-follower, turn-count, mark, one-path, answer-map. Numbers only from the page:
   four on the starting bank or not, 2⁴ = 16 states; places times memories; a hand 0 to 4, 5 values, a pair of hands in any order
   15 kinds; the bridge: 1, 2, 5 and 10 minutes, plan one 19, plan two 17 (the other walkers' times in the station are made-up cases);
   each passage walked at most twice; seven rings in 7! = 5040 orders.
   No link: wave search and the answer map search a map, the ladder's floor is a count of places that differ (no step on one number),
   and the wall-follower and turn-count techniques are walking rules. */
//@nl
const W_r04math3=(r,c)=>{ const o=[]; for(const [why,v] of c){ if(typeof v!=='number'||!Number.isInteger(v)||v<1||v>999||v===r||o.some(z=>z[1].p===v)) continue; o.push([why,Q(v)]); } return o.slice(0,3); };
/* the state: each traveller on the starting bank or not */
nl('4·math3.states',{cite:'the wave-search technique',mk:()=>({}),
  say:(p,x,nm)=>'a river puzzle has to remember only who of '+nm+' travellers, the ferryman among them, is on the starting bank; give how many states there are before the forbidden ones are struck',
  f:x=>{ const n=wh(x); return n!==null&&n>=2&&n<=9?Q(Math.pow(2,n)):null; },
  w:x=>{ const n=wh(x); return W_r04math3(Math.pow(2,n),[['each traveller’s two banks are added, not multiplied',2*n],['the travellers are multiplied by themselves',n*n],['the state with nobody left is not counted',Math.pow(2,n)-1],['one traveller too many is counted',Math.pow(2,n+1)],['the ferryman is left out',Math.pow(2,n-1)]]); },
  ln:(x,p,r)=>'2 multiplied '+qs(x)+' times = '+r});
/* place-and-memory: at most places times memories states */
nl('4·math3.memory',{cite:'the place-and-memory technique',mk:()=>({m:pick([2,3,4])}),
  say:(p,x,nm)=>'a walk has '+nm+' places, and its rule must remember which of '+p.m+' colours of trail came last; give the most states the map of pairs can have',
  f:(x,p)=>{ const n=wh(x); return n!==null&&n>=2&&n<=200?Q(n*p.m):null; },
  w:(x,p)=>{ const n=wh(x); return W_r04math3(n*p.m,[['the places and memories are added',n+p.m],['the memory is left out of the state',n],['the colours are squared, not multiplied by the places',p.m*p.m],['the places are squared',n*n],['each pair is counted twice',2*n*p.m],['one more place is counted',(n+1)*p.m]]); },
  ln:(x,p,r)=>qs(x)+' · '+p.m+' = '+r});
/* fold: a pair of alike hands, in any order, from k values: k · (k + 1) ÷ 2 kinds */
nl('4·math3.fold',{cite:'the fold technique',mk:()=>({}),
  say:(p,x,nm)=>'a hand in a game can show any of '+nm+' values, and a player’s two hands can be swapped without changing anything; give how many kinds of pair there are, folding the swapped pairs together',
  f:x=>{ const k=wh(x); return k!==null&&k>=2&&k<=40?Q(k*(k+1)/2):null; },
  w:x=>{ const k=wh(x); return W_r04math3(k*(k+1)/2,[['the swapped pairs are not folded',k*k],['pairs of two equal hands are left out',k*(k-1)/2],['the two hands are added, not paired',2*k],['the doubled count is not halved',k*(k+1)],['one more is taken for the hands',k+1]]); },
  ln:(x,p,r)=>qs(x)+' · '+(wh(x)+1)+' ÷ 2 = '+r});
/* mark: each passage walked at most twice, once each way */
nl('4·math3.marks',{cite:'the mark technique',mk:()=>({}),
  say:(p,x,nm)=>'a cave has '+nm+' passages, and a walker with chalk marks each passage at its mouth and never walks one marked twice; give the most passage walks the exploring can take',
  f:x=>{ const n=wh(x); return n!==null&&n>=2&&n<=499?Q(2*n):null; },
  w:x=>{ const n=wh(x); return W_r04math3(2*n,[['each passage is taken to be walked once',n],['the marks are counted, two for each walk',4*n],['one walk is counted for the way in and one more for the way out',n+2],['one more walk back to the start is counted',2*n+1],['each passage is taken to be walked three times',3*n]]); },
  ln:(x,p,r)=>'2 · '+qs(x)+' = '+r});
/* one-path: n rings visited in n! orders */
nl('4·math3.rings',{cite:'the one-path technique',mk:()=>({}),
  say:(p,x,nm)=>'a one-path labyrinth with '+nm+' rings visits each ring once, and its design is the order of the rings; give how many orders there are to choose from',
  f:x=>{ const n=wh(x); if(n===null||n<3||n>6) return null; let f=1; for(let i=2;i<=n;i++) f*=i; return Q(f); },
  w:x=>{ const n=wh(x); let f=1; for(let i=2;i<=n;i++) f*=i; return W_r04math3(f,[['the rings are multiplied by themselves',n*n],['two ways are taken for each ring',Math.pow(2,n)],['the rings are added up, 1 + 2 + … + '+n,n*(n+1)/2],['the last ring is left out of the product',f/n]]); },
  ln:(x,p,r)=>{ const n=wh(x); return Array.from({length:n},(_,i)=>n-i).join(' · ')+' = '+r; }});
sd('4·math3.counts','4·math3','travellers, places and passages',()=>pick([pick([3,4,5]),pick([5,7,10,12]),pick([6,7,8,20])]));
//@st
const V_r04math3=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!v||!(v.p>0)||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
/* compare-plans: the slowest walker's minutes to the minutes of the better of the two bridge plans */
T('4·math3.bridge','4·math3','minutes','minutes','the compare-plans technique',
  (q,c)=>{ if(q.v.q!==1) return null; const k=pk([[1,2,5],[1,3,6],[2,3,8],[1,4,5]].filter(([a,b,cc])=>q.v.p>cc&&q.v.p<=60)); return k?{a:k[0],b:k[1],c:k[2]}:null; },
  p=>'that is how long the slowest of four friends takes to cross a narrow bridge at night with one torch; the others take '+p.a+', '+p.b+' and '+p.c+' minutes, at most two cross at once at the slower one’s pace, and someone must bring the torch back; plan one has the fastest walk each friend across and come back, plan two sends the two slowest together: find the better plan’s time in minutes',
  (p,x)=>{ const d=x.p; return Q(Math.min(2*p.a+p.b+p.c+d,p.a+3*p.b+d)); },
  (p,x)=>{ const d=x.p, one=2*p.a+p.b+p.c+d, two=p.a+3*p.b+d, best=Math.min(one,two); return V_r04math3(Q(best),[[Q(Math.max(one,two)),'the plans’ minutes are not compared, and the slower plan is taken'],[Q(p.a+p.b+p.c+d),'each walker is counted once and nobody brings the torch back'],[Q(best+d),'the slowest walker’s time is counted twice'],[Q(best+p.a),'one more return of the torch is counted']]); },{par:1});
//@src
S('4·math3.s_bridge','4·math3','minutes','a slow walker on a footbridge',()=>{ const n=pk([8,10,12,15,20]), w=pk(WHO); return {v:Q(n),story:w+' times the slowest walker of a group crossing a narrow footbridge at '+AT()+': '+n+' minutes.'}; });
