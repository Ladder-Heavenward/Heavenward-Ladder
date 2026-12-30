/* 30·math2 How Do Coupons, Urns and Duels Play Out? (probability, rung 30). Techniques: pairs, uneven-points, tail, thin-tail,
   collector-tail, largest-smallest, reward-jar, flea-swap. Numbers from the page: from k fair coins 2ᵏ − 1 events independent in pairs;
   a pot of 100 tokens, first to 5, Sarah winning a round with chance 0.6 and needing 2 to Randy's 3; a die's wait for a six, spread
   q/p² = 30; 6 cards, 6(1 + ½ + ⋯ + ⅙) = 14.7 boxes; kinds of chance ½, ⅓, ⅙ with the last after 7.3 boxes on average; a jar from one
   red and one blue, k reds in n draws with chance 1/(n + 1); 10 fleas, the gap to 5 shrinking by 1 − 2/10 a minute. Other counts,
   chances and jar sizes are made-up cases.
   No link: the thin-tail technique is about a game with no average at all; its log-price of 4 tokens is one fixed number. */
//@nl
const W_r30math2=(r,c)=>{ const o=[]; for(const [why,v] of c){ if(!v||!(v.p>0)||!(v.q>=1)||v.q>12||v.p>999||(r&&qe(v,r))||o.some(z=>qe(z[1],v))) continue; o.push([why,v]); } return o.slice(0,3); };
const H_r30math2=n=>{ let s=Q(0); for(let i=1;i<=n;i++) s=qa(s,Q(1,i)); return s; };
/* pairs: from k fair coins, the events “an odd number of heads among this chosen set” are 2ᵏ − 1 events independent in pairs */
nl('30·math2.pairs',{cite:'the pairs technique',mk:()=>({}),
  say:(p,x,nm)=>'from '+nm+' fair coins, each non-empty chosen set of coins gives the event “an odd number of heads among them”; give how many events independent in pairs this makes',
  f:x=>{ const k=wh(x); return k!==null&&k>=2&&k<=9?Q(Math.pow(2,k)-1):null; },
  w:x=>{ const k=wh(x); return W_r30math2(Q(Math.pow(2,k)-1),[['the empty set is counted too',Q(Math.pow(2,k))],['only the sets of one or two coins are counted',Q(k*(k+1)/2)],['only one event per coin is counted',Q(k)],['the pairs of coins are counted',Q(k*(k-1)/2)]]); },
  ln:(x,p,r)=>'2^'+qs(x)+' − 1 = '+r});
/* tail: the wait for a chance of 1/m has spread q/p² = m(m − 1) */
nl('30·math2.tailvar',{cite:'the tail technique',mk:()=>({}),
  say:(p,x,nm)=>'a fair die with '+nm+' faces is rolled until one chosen face turns up; give the spread of the number of rolls, q/p², found from the tail sums',
  f:x=>{ const m=wh(x); return m!==null&&m>=2&&m<=32?Q(m*(m-1)):null; },
  w:x=>{ const m=wh(x); return W_r30math2(Q(m*(m-1)),[['the average of the square is given, the square of the average not taken off',Q(m*(2*m-1))],['one over p² is given, q left out',Q(m*m)],['q/p is given',Q(m-1)]]); },
  ln:(x,p,r)=>'q/p² = (1 − 1/'+qs(x)+') × '+qs(x)+'² = '+r});
/* collector-tail: n kinds equally likely, n(1 + ½ + ⋯ + 1/n) draws on average */
nl('30·math2.collect',{cite:'the collector-tail technique',mk:()=>({}),
  say:(p,x,nm)=>'boxes each hold one of '+nm+' kinds of card, every kind equally likely; give the average number of boxes until every kind has turned up',
  f:x=>{ const n=wh(x); if(n===null||n<2||n>6) return null; return qm(Q(n),H_r30math2(n)); },
  w:x=>{ const n=wh(x); return W_r30math2(qm(Q(n),H_r30math2(n)),[['about one box a kind is taken',Q(n)],['the wait for the first kind, one box, is left out',qa(qm(Q(n),H_r30math2(n)),Q(-1))],['the sum is stopped one kind short',qm(Q(n),H_r30math2(n-1))],['n² boxes are taken',Q(n*n)]]); },
  ln:(x,p,r)=>qs(x)+'(1 + ½ + ⋯ + 1/'+qs(x)+') = '+r});
/* largest-smallest: two kinds of chance 1/m and (m − 1)/m: the last turns up after m + m/(m − 1) − 1 boxes on average */
nl('30·math2.maxmin',{cite:'the largest-smallest technique',mk:()=>({}),
  say:(p,x,nm)=>'a box holds a rare sticker with chance 1 in '+nm+' and the common one otherwise; give the average number of boxes until both have turned up, the singles less the pair',
  f:x=>{ const m=wh(x); return m!==null&&m>=3&&m<=13?Q(m*m-m+m-(m-1),m-1):null; },
  w:x=>{ const m=wh(x); const r=Q(m*(m-1)+m-(m-1),m-1); return W_r30math2(r,[['the pair is not taken away',Q(m*(m-1)+m,m-1)],['only the rare sticker’s wait is counted',Q(m)],['the pair is added, the sign not turned',Q(m*(m-1)+m+(m-1),m-1)]]); },
  ln:(x,p,r)=>qs(x)+' + '+qs(x)+'/('+qs(x)+' − 1) − 1 = '+r});
/* reward-jar: from one red and one blue, every count of reds in n draws has chance 1/(n + 1) */
nl('30·math2.jar',{cite:'the reward-jar technique',mk:()=>({}),
  say:(p,x,nm)=>'a jar starts with one red marble and one blue, and each marble drawn goes back with one more of its colour; give the chance that all of the first '+nm+' draws are red',
  f:x=>{ const n=wh(x); return n!==null&&n>=2&&n<=11?Q(1,n+1):null; },
  w:x=>{ const n=wh(x); return W_r30math2(Q(1,n+1),[['the draws are taken as tosses of a fair coin',Q(1,Math.pow(2,n))],['the chance is taken as one over the draws',Q(1,n)],['the share of the jar that is red at the end is given',Q(n+1,n+2)],['every draw is taken as an even chance, all together',Q(1,2)]]); },
  ln:(x,p,r)=>'1 × 2 × ⋯ × '+qs(x)+' over 2 × 3 × ⋯ × ('+qs(x)+' + 1) = 1/('+qs(x)+' + 1) = '+r});
/* flea-swap: the gap above N/2 shrinks on average by the factor 1 − 2/N each step */
nl('30·math2.flea',{cite:'the flea-swap technique',mk:()=>pick([{N:6},{N:8},{N:10},{N:12},{N:10}]),
  say:(p,x,nm)=>'two jars share '+p.N+' marbles, and each step one marble chosen at random moves to the other jar; one jar holds '+nm+' more than half: give the average gap above half after one step',
  f:(x,p)=>{ const g=wh(x); return g!==null&&g>=1&&2*g<=p.N?Q(g*(p.N-2),p.N):null; },
  w:(x,p)=>{ const g=wh(x); return W_r30math2(Q(g*(p.N-2),p.N),[['the gap is taken to drop by one each step',Q(g-1)],['the factor 1 − 1/N is used',Q(g*(p.N-1),p.N)],['the shrink is given, not what is left',Q(2*g,p.N)],['the gap is taken to halve',Q(g,2)]]); },
  ln:(x,p,r)=>qs(x)+' × (1 − 2/'+p.N+') = '+r});
sd('30·math2.counts','30·math2','coins, faces, kinds and gaps',()=>pick([2,3,4,5,6,2,3,4,5,6,7,8,9,10,12,20,30]));
//@st
const OK_r30math2=v=>{ if(!v||!(v.p>0)||!(v.q>=1)||!nice(v)) return false; let f=v.p/v.q; if(!isFinite(f)) return false; while(f>=1000) f/=1000; while(f<1) f*=1000; return Math.abs(f*10-Math.round(f*10))<1e-7; };
const V_r30math2=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!OK_r30math2(v)||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
const VP_r30math2=(a,b,p)=>{ if(a===0) return Q(1); if(b===0) return Q(0); return qa(qm(p,VP_r30math2(a-1,b,p)),qm(qa(Q(1),qn(p)),VP_r30math2(a,b-1,p))); };
/* uneven-points: a stopped pot to the first player's share, V(a, b) = p V(a − 1, b) + (1 − p) V(a, b − 1) */
T('30·math2.pot','30·math2','tokens','tokens','the uneven-points technique',
  q=>{ const m=pk([[2,3,Q(3,5),'0.6'],[1,2,Q(1,2),'one half'],[2,1,Q(2,3),'2/3'],[1,3,Q(1,2),'one half'],[2,2,Q(3,5),'0.6'],[1,2,Q(3,5),'0.6'],[2,3,Q(1,2),'one half'],[1,1,Q(3,5),'0.6'],[3,2,Q(2,3),'2/3']].filter(([a,b,p])=>OK_r30math2(qm(q.v,VP_r30math2(a,b,p))))); return m?{a:m[0],b:m[1],p:m[2],s:m[3]}:null; },
  p=>'that is a pot for a match of rounds, stopped with the stronger player needing '+p.a+' more round'+(p.a===1?'':'s')+' and the other '+p.b+'; the stronger wins each round with chance '+p.s+': find the stronger player’s fair share, the chance of winning from that score, in tokens',
  (p,x)=>qm(x,VP_r30math2(p.a,p.b,p.p)),
  (p,x)=>V_r30math2(qm(x,VP_r30math2(p.a,p.b,p.p)),[[qm(x,VP_r30math2(p.a,p.b,Q(1,2))),'the rounds are taken as even'],[qm(x,Q(p.b,p.a+p.b)),'the pot is split by the rounds each still needs, the other’s over the sum'],[qm(x,qa(Q(1),qn(VP_r30math2(p.a,p.b,p.p)))),'the weaker player’s share is given'],[qm(x,p.p),'the chance of one round is taken as the share']]));
//@src
S('30·math2.s_pot','30·math2','tokens','a pot for a match',()=>{ const n=pk([100,125,200,250,500,625]), w=pk(WHO); return {v:Q(n),story:w+' puts up a pot for a match of rounds at '+AT()+': '+n+' tokens.'}; });
