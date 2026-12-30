/* 39·comp7 How Can a Few Scrambled Bits Remember a Crowd? (data structures). Techniques: bit-sieve, coin-tower, two-choice,
   shuffle-then-sort, random-merge, alike-collide, scrambled-slot, unseen-vote. No amount with a unit on the page, so number links only,
   on the counts the page uses: a false yes of (1/2)ᵏ when half the bits are set; about 2 log₂ n steps a search; shares of full bins
   squared; (n − 1)! one-loop shuffles; at most n(n − 1)/2 least cuts; the overlap share, shared over either.
   No link: scrambled-slot (its 1/m chances and 0.1 others a slot need slot counts far past a fraction in twelfths); unseen-vote
   ((1 − 1/n)ⁿ is near 1/e and exact only for tiny n, never a fraction in twelfths past n = 2). */
//@nl
const W_r39comp7=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isInteger(v)?Q(v):null):v; if(!q||!(q.p>0)||q.q>12||q.p>999||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
/* bit-sieve: half the bits set, k places checked: a false yes once in 2ᵏ checks */
nl('39·comp7.falseyes',{cite:'the bit-sieve technique',mk:()=>({}),
  say:(p,x,nm)=>'a bit sieve is tuned so that half its bits are 1, and each item is checked at '+nm+' scrambled places; give one in how many checks of an unlisted item gives a false yes',
  f:x=>{ const k=wh(x); return k&&k>=2&&k<=9?Q(Math.pow(2,k)):null; },
  w:x=>{ const k=wh(x); return W_r39comp7(Q(Math.pow(2,k)),[['the places are doubled, not 2 raised to their number',2*k],['the number of places is squared',k*k],['one place is taken as sure to be 1',Math.pow(2,k-1)],['the share of 1s is taken as a quarter, not a half',Math.pow(4,k)]]); },
  ln:(x,p,r)=>'all '+qs(x)+' places 1: (1/2) to the power '+qs(x)+', one in 2^'+qs(x)+' = '+r});
/* coin-tower: about two steps a level, log₂ n levels */
nl('39·comp7.climb',{cite:'the coin-tower technique',mk:()=>({}),
  say:(p,x,nm)=>'a sorted chain of '+nm+' items is given towers of random height by coin tosses; give about how many steps a search takes on average, two a level over log₂ of the count',
  f:x=>{ const n=wh(x); if(!n||n<4||n>65536||(n&(n-1))!==0) return null; return Q(2*Math.log2(n)); },
  w:x=>{ const n=wh(x), k=Math.round(Math.log2(n)); return W_r39comp7(Q(2*k),[['one step a level is counted, though each climb waits for a head',k],['the plain chain is walked, half the items on average',n/2],['the levels are squared, not doubled',k*k]]); },
  ln:(x,p,r)=>'2 · log₂ '+qs(x)+' = 2 · '+Math.round(Math.log2(wh(x)))+' = '+r});
/* two-choice: the share of bins with one more job is the old share squared */
nl('39·comp7.square',{cite:'the two-choice technique',mk:()=>({}),
  say:(p,x,nm)=>'jobs go each to the emptier of two machines picked at random, and one machine in '+nm+' holds at least some number of jobs; give one in how many holds at least one job more, the share squared',
  f:x=>{ const n=wh(x); return n&&n>=2&&n<=31?Q(n*n):null; },
  w:x=>{ const n=wh(x); return W_r39comp7(Q(n*n),[['the share is halved, not squared',2*n],['one more machine is counted, as if the share fell by one',n+1],['the share is cubed',n*n*n]]); },
  ln:(x,p,r)=>'(1/'+qs(x)+')² = 1/'+r+', so one in '+r});
/* shuffle-then-sort: picking strictly before each place gives each of the (n − 1)! one-loop shuffles once */
nl('39·comp7.loops',{cite:'the shuffle-then-sort technique',mk:()=>({}),
  say:(p,x,nm)=>'a list of '+nm+' items is shuffled with each pick taken only from the places strictly before it; give how many one-loop shuffles it can give, each from exactly one list of picks',
  f:x=>{ const n=wh(x); if(!n||n<4||n>7) return null; let r=1; for(let i=2;i<n;i++) r*=i; return Q(r); },
  w:x=>{ const n=wh(x); let r=1; for(let i=2;i<n;i++) r*=i; return W_r39comp7(Q(r),[['a pick may land on its own place, the fair shuffle’s count',r*n],['one pick is counted for each place, not multiplied',n-1],['each pick is taken as a choice of two',Math.pow(2,n-1)]]); },
  ln:(x,p,r)=>'('+qs(x)+' − 1)! = '+r});
/* random-merge: no network of n nodes has more than n(n − 1)/2 least cuts */
nl('39·comp7.cuts',{cite:'the random-merge technique',mk:()=>({}),
  say:(p,x,nm)=>'random merging finds any given least cut of a network of '+nm+' nodes with chance at least 2/(n(n − 1)), and the chances of different cuts add to at most 1; give the most least cuts such a network can have',
  f:x=>{ const n=wh(x); return n&&n>=3&&n<=44?Q(n*(n-1)/2):null; },
  w:x=>{ const n=wh(x); return W_r39comp7(Q(n*(n-1)/2),[['the 2 is left off',n*(n-1)],['only the links round one node are counted',n-1],['n² is halved in place of n(n − 1)',Q(n*n,2)]]); },
  ln:(x,p,r)=>qs(x)+' · '+(wh(x)-1)+' ÷ 2 = '+r});
/* alike-collide: firsts agree with chance the overlap share, shared over either */
nl('39·comp7.overlap',{cite:'the alike-collide technique',mk:()=>pick([[6,8],[8,8],[6,10],[10,10],[9,7],[5,9],[6,6]]),
  say:(p,x,nm)=>'one set has '+p[0]+' pieces and another '+p[1]+', and '+nm+' pieces are in both; give the chance their first pieces agree under a random order of all pieces, the pieces in both over the pieces in either',
  f:(x,p)=>{ const s=wh(x); if(!s||s>Math.min(p[0],p[1])) return null; const r=Q(s,p[0]+p[1]-s); return r.q<=12?r:null; },
  w:(x,p)=>{ const s=wh(x), a=p[0], b=p[1]; return W_r39comp7(Q(s,a+b-s),[['the pieces in both are counted twice in the either',Q(s,a+b)],['only the first set’s pieces are counted',Q(s,a)],['the pieces in both are taken off both sets',a+b-2*s>0?Q(s,a+b-2*s):null],['the larger set alone is counted',Q(s,Math.max(a,b))]]); },
  ln:(x,p,r)=>qs(x)+' ÷ ('+p[0]+' + '+p[1]+' − '+qs(x)+') = '+r});
sd('39·comp7.counts','39·comp7','counts of places, items, machines and nodes',()=>pick([pick([2,3,4,5,6,7,8,9]),pick([3,4,5,6,7,10,12,20]),pick([16,64,256,1024,4096,65536])]));
