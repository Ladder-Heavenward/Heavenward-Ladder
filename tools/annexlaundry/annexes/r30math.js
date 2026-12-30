/* 30·math Can a Losing Game Help You Win? (probability, rung 30). Techniques: settled-loss, fixed-order, endless-average, seeing-or-doing,
   fair-bet. Numbers from the page: game B's settled list (5/13, 2/13, 6/13); a smaller amount 2ᵏ with chance (1/3)(2/3)ᵏ, so seeing 2ⁿ
   the other envelope holds 2/5 · 2ⁿ⁺¹ + 3/5 · 2ⁿ⁻¹ = 1.1 · 2ⁿ on average, and seeing 1 it holds 2; boxes of 1,000 and 1,000,000 and a
   predictor right 99 times in 100; stakes of a fifth of the poorer player's counters, a win × 1.2 and a loss × 0.8. Other predictor
   chances and stake shares are made-up cases.
   No link: the fixed-order technique multiplies three-by-three grids and gives shares such as 167/326, too fine to hand on. */
//@nl
const W_r30math=(r,c)=>{ const o=[]; for(const [why,v] of c){ if(!v||!(v.p>0)||!(v.q>=1)||v.q>12||v.p>999||(r&&qe(v,r))||o.some(z=>qe(z[1],v))) continue; o.push([why,v]); } return o.slice(0,3); };
/* settled-loss: game B is played from a multiple of 3 in the share 5/13 of its rounds */
nl('30·math.share',{cite:'the settled-loss technique',mk:()=>({}),
  say:(p,x,nm)=>'a coin game whose win chance depends on the money held modulo 3 settles, by its chain, into playing 5/13 of its rounds from a multiple of 3; over '+nm+' rounds, give how many are played from a multiple of 3 on average',
  f:x=>{ const n=wh(x); return n!==null&&n>=13&&n%13===0&&n<=2600?Q(5*n/13):null; },
  w:x=>{ const n=wh(x); return W_r30math(Q(5*n/13),[['the three remainders are taken as equally often',Q(n,3)],['the rounds from the other two remainders are given',Q(8*n/13)],['the share of remainder 2, 6/13, is used',Q(6*n/13)]]); },
  ln:(x,p,r)=>qs(x)+' × 5/13 = '+r});
/* endless-average: seeing 2ⁿ, the other envelope holds 2/5 · 2ⁿ⁺¹ + 3/5 · 2ⁿ⁻¹ on average; seeing 1, it holds 2 */
nl('30·math.swap',{cite:'the endless-average technique',mk:()=>({}),
  say:(p,x,nm)=>'two envelopes are filled so the smaller holds 2ᵏ with chance (1/3)(2/3)ᵏ and the other twice that; one is opened and holds '+nm+': give the average the other holds, turning the chances around',
  f:x=>{ const n=wh(x); if(n===null||n<1||n>512||(n&(n-1))!==0) return null; return n===1?Q(2):Q(11*n,10); },
  w:x=>{ const n=wh(x); return W_r30math(n===1?Q(2):Q(11*n,10),[['the opened one is taken as equally likely to be the smaller or the larger',Q(5*n,4)],['swapping is taken to gain nothing',Q(n)],['the other is taken to be the larger for sure',Q(2*n)],['the chances 2/5 and 3/5 are swapped',Q(7*n,5)]]); },
  ln:(x,p,r)=>(wh(x)===1?'seeing 1, the other must hold 2: ':'2/5 × 2 × '+qs(x)+' + 3/5 × '+qs(x)+' ÷ 2 = ')+r});
sd('30·math.counts','30·math','rounds and amounts seen',()=>pick([13,26,39,52,65,130,260,1,2,4,8,16,32,64,128]));
//@st
const OK_r30math=v=>{ if(!v||!(v.p>0)||!(v.q>=1)||!nice(v)) return false; let f=v.p/v.q; if(!isFinite(f)) return false; while(f>=1000) f/=1000; while(f<1) f*=1000; return Math.abs(f*10-Math.round(f*10))<1e-7; };
const V_r30math=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!OK_r30math(v)||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
/* seeing-or-doing: the average take of the closed box alone, weighing the full case by its chance given the act */
T('30·math.news','30·math','dollars','dollars','the seeing-or-doing technique',
  q=>{ const m=pk([[Q(99,100),'99 times in 100'],[Q(9,10),'9 times in 10'],[Q(4,5),'4 times in 5'],[Q(3,4),'3 times in 4']].filter(([r])=>OK_r30math(qm(q.v,r)))); return m?{r:m[0],s:m[1]}:null; },
  p=>'that is what a closed box holds when full; a predictor right '+p.s+' filled it only if it predicted the closed box would be taken alone: find the average take of the closed box alone, weighing the full case by its chance given the act, in dollars',
  (p,x)=>qm(x,p.r),
  (p,x)=>V_r30math(qm(x,p.r),[[qm(x,qa(Q(1),qn(p.r))),'the chance the box is full when both are taken is used'],[x,'the box is taken as always full'],[qm(x,Q(1,2)),'full and empty are taken as even']]));
/* fair-bet: a win and a loss of the same share s leave (1 + s)(1 − s) of what was held */
T('30·math.drift','30·math','tokens','tokens','the fair-bet technique',
  q=>{ const m=pk([[5,'a fifth'],[10,'a tenth'],[4,'a quarter'],[2,'a half']].filter(([d])=>OK_r30math(qm(q.v,Q(d*d-1,d*d))))); return m?{d:m[0],s:m[1]}:null; },
  p=>'that is what a player holds who is the poorer in each of two fair coin bets, where the loser hands the winner '+p.s+' of what the poorer holds; the player wins the first toss and loses the second: find what is left, in tokens',
  (p,x)=>qm(x,Q(p.d*p.d-1,p.d*p.d)),
  (p,x)=>V_r30math(qm(x,Q(p.d*p.d-1,p.d*p.d)),[[x,'fair bets are taken to leave the holding where it started'],[qm(x,Q((p.d-1)*(p.d-1),p.d*p.d)),'both tosses are counted as losses'],[qm(x,Q((p.d+1)*(p.d+1),p.d*p.d)),'both tosses are counted as wins']]));
//@src
S('30·math.s_start','30·math','tokens','a player’s stake at the start',()=>{ const n=pk([100,200,250,400,500]), w=pk(WHO); return {v:Q(n),story:w+' sits down to a game of fair coin bets at '+AT()+' with '+n+' tokens.'}; });
