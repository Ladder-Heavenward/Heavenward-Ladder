/* 30·econ4 What Happens When Many Simple Players Meet? (economics, rung 30). Techniques: mild-wish, threshold, copying,
   random-trader, dealer-and-gap, shared-code, free-talk, noisy-reading, cursed, trembling-reply.
   Numbers only from the page: each hint multiplies the odds by 0.7/0.3 = 7/3 for its side; a dealer posts 49.5 and 50.5 round
   a worth of 50 and moves both prices 0.2 a unit of stock; n jobs, n cards, n drills give n! shared codes; with a lean b the
   ranges fit while 2N(N − 1)b is below 1; a firm worth v to its owner, even from 0 to 100, is worth 1.5v to the buyer, so a sale
   at price p is worth 0.75p to him, and a cursed buyer values it at 1.5 × 50 = 75.
   No amounts with real units, so number links only. No link: mild-wish and random-trader results come from runs of the computer;
   the threshold technique's crossing is read from a curve; noisy-reading gives one cutoff, 1/2, whatever comes in; the trembling
   reply needs powers of e that are not exact. */
//@nl
const W_r30econ4=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isInteger(v)?Q(v):null):v; if(!q||!(q.p>0)||q.q>12||q.p>999||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
const OK_r30econ4=v=>v&&v.p>0&&v.q>=1&&v.q<=12&&v.p<=999;
/* copying: each private hint for one side multiplies the public odds by 7/3, each hint against divides them */
nl('30·econ4.odds',{cite:'the copying technique',mk:()=>({up:pick([true,false])}),
  say:(p,x,nm)=>'the public odds for café A stand at '+nm+', and each private hint, right with chance 0.7, multiplies them by 0.7/0.3 when it points to A and divides them by it when it points to B; one more hint points to '+(p.up?'A':'B')+': give the new odds for A',
  f:(x,p)=>{ if(!qpos(x)) return null; const r=qm(x,p.up?Q(7,3):Q(3,7)); return OK_r30econ4(r)?r:null; },
  w:(x,p)=>W_r30econ4(qm(x,p.up?Q(7,3):Q(3,7)),[['the hint is applied the wrong way round',qm(x,p.up?Q(3,7):Q(7,3))],['the hint’s chance 0.7 is used as the factor, not 0.7/0.3',qm(x,p.up?Q(7,10):Q(3,10))],['the hint is taken to tell nothing, since the earlier choices already lean',x],['the factor is added to the odds, not multiplied',p.up?qa(x,Q(7,3)):null]]),
  ln:(x,p,r)=>qs(x)+(p.up?' × 7/3':' × 3/7')+' = '+r});
/* dealer-and-gap: with k units of stock the dealer's buying price is 49.5 less 0.2 for each unit held */
nl('30·econ4.quote',{cite:'the dealer-and-gap technique',mk:()=>({side:pick(['buy','sell'])}),
  say:(p,x,nm)=>'a dealer in a share worth about 50 posts 49.5 to buy and 50.5 to sell when she holds no stock, and lowers both prices by 0.2 for each unit she holds; she holds '+nm+' units: give the price at which she '+(p.side==='buy'?'buys':'sells'),
  f:(x,p)=>{ const k=wh(x); return k&&k>=2&&k<=40?qa(Q(p.side==='buy'?99:101,2),Q(-k,5)):null; },
  w:(x,p)=>{ const k=wh(x), b=Q(p.side==='buy'?99:101,2), o=Q(p.side==='buy'?101:99,2); return W_r30econ4(qa(b,Q(-k,5)),[['both prices are raised, as for stock sold without owning',qa(b,Q(k,5))],['the other side’s price is given',qa(o,Q(-k,5))],['a whole unit of price comes off for each unit held',k<49?qa(b,Q(-k)):null],['the stock is left out',b]]); },
  ln:(x,p,r)=>(p.side==='buy'?'49.5':'50.5')+' − 0.2 × '+qs(x)+' = '+r});
/* shared-code: n states, n signals, n acts give n! shared codes */
nl('30·econ4.codes',{cite:'the shared-code technique',mk:()=>({}),
  say:(p,x,nm)=>'a sender sees one of '+nm+' states and sends one of as many signals, and a receiver, seeing only the signal, picks one of as many acts; give how many pairs of rules are shared codes, under which the right act always comes',
  f:x=>{ const n=wh(x); if(!n||n<2||n>6) return null; let f=1; for(let i=2;i<=n;i++) f*=i; return Q(f); },
  w:x=>{ const n=wh(x); let f=1; for(let i=2;i<=n;i++) f*=i; return W_r30econ4(Q(f),[['every rule of the sender is counted, n to the power n',Math.pow(n,n)],['the states times the signals are counted',n*n],['one code is counted for each state',n],['the order is taken to matter only once, so half the codes are counted',f/2]]); },
  ln:(x,p,r)=>qs(x)+'! = '+r});
/* free-talk: with a lean of 1/m of the road, N ranges fit while 2N(N − 1)/m is below 1 */
nl('30·econ4.ranges',{cite:'the free-talk technique',mk:()=>({}),
  say:(p,x,nm)=>'an adviser who knows the best spot, even from 0 to 1, leans by one part in '+nm+' of the road, and with a square loss N ranges fit only while 2N(N − 1) times the lean stays below 1; give the most ranges free talk can convey',
  f:x=>{ const m=wh(x); if(!m||m<3||m>400) return null; let N=1; while(2*(N+1)*N<m) N++; return Q(N); },
  w:x=>{ const m=wh(x); let N=1; while(2*(N+1)*N<m) N++; let M=1; while((M+1)*M<m) M++; return W_r30econ4(Q(N),[['the 2 is left out of 2N(N − 1)',M],['one more range is taken, the first that does not fit',N+1],['talk is taken to say nothing, since every spot named is discounted',N>1?1:null]]); },
  ln:(x,p,r)=>{ const m=wh(x); let N=1; while(2*(N+1)*N<m) N++; return '2 · '+N+' · '+(N-1)+' = '+(2*N*(N-1))+' < '+qs(x)+' ≤ 2 · '+(N+1)+' · '+N+' = '+(2*(N+1)*N)+', so N = '+r; }});
/* cursed: a firm worth v to its owner, even from 0 to 100, is worth 1.5v to the buyer; sold at p, its average to him is 0.75p */
nl('30·econ4.sale',{cite:'the cursed technique',mk:()=>({}),
  say:(p,x,nm)=>'an owner knows her firm’s worth to her, even from 0 to 100, and sells if it is below the price named, '+nm+'; the firm is worth 1.5 times as much to the buyer: give its average worth to him given that she sells',
  f:x=>{ const n=wh(x); return n&&n>=4&&n<=100?qm(x,Q(3,4)):null; },
  w:x=>W_r30econ4(qm(x,Q(3,4)),[['the sale is forgotten, so every firm is counted, the cursed reading',75],['the 1.5 is forgotten',qm(x,Q(1,2))],['the price is taken as the owner’s worth',qm(x,Q(3,2))]]),
  ln:(x,p,r)=>'sold: v even on 0 to '+qs(x)+', average '+qs(x)+'/2; × 1.5 = '+r});
sd('30·econ4.counts','30·econ4','stocks, states, prices and odds',()=>pick([pick([2,3,4,5,6]),pick([5,8,10,12,20,30,40]),pick([20,40,50,60,80,100]),pick([Q(7,3),Q(3,7),Q(49,9),Q(1)])]));
