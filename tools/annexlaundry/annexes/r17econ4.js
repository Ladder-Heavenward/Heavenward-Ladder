/* 17·econ4 When Everyone Pays but Only One Wins? (economics, rung 17). Techniques: losers-pay, spread-worth, waiting,
   share-of-effort, rank-pay. Numbers only from the page: a voucher of 100 dollars, bids spread evenly from 0 to 100, 50 each on
   average, the whole prize taken; worths spread evenly, each bid half the square of the worth (0.4 bids 0.08), each bidder 1/6 and
   both 1/3 on average; a loss of 1 thousand a month against a prize of 10 thousand, quitting rate 1/10 a month; a hamper of 120,
   each buys V(n − 1)/n², all together (n − 1)/n of it (30 each, 60, 80, 90, 108); effort (W − L)/8 for luck over a stretch of 8,
   the best gap drawing the effort where one more unit is worth what it costs. Other prizes, costs, stretches and worths are made-up cases.
   No link: the share still open, e^(−t/10), is not exact at whole months. */
//@nl
const W_r17econ4=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isInteger(v)&&v>0?Q(v):null):v; if(!q||!(q.p>0)||!(q.q>=1)||q.p>999||q.q>12||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
/* waiting: the steady quitting rate, cost a month over the prize */
nl('17·econ4.quit',{cite:'the waiting technique',mk:()=>pick([{c:Q(1),s:'1 thousand'},{c:Q(2),s:'2 thousand'},{c:Q(1,2),s:'half a thousand'}]),
  say:(p,x,nm)=>'two shops wait each other out: while both stay open each loses '+p.s+' dollars a month, and the one left is worth '+nm+' thousand dollars; give the steady quitting rate, the share of rivals still open that close in a month',
  f:(x,p)=>qpos(x)&&qlt(p.c,x)?qd(p.c,x):null,
  w:(x,p)=>W_r17econ4(qd(p.c,x),[['the rate is put the wrong way up',qd(x,p.c)],['the cost is shared between the two shops',qd(p.c,qm(x,Q(2)))],['the cost is left out',qd(Q(1),x)]]),
  ln:(x,p,r)=>'h = c ÷ V = '+qs(p.c)+' ÷ '+qs(x)+' = '+r});
/* share-of-effort: n rivals together spend (n − 1)/n of the prize */
nl('17·econ4.burn',{cite:'the share-of-effort technique',mk:()=>({}),
  say:(p,x,nm)=>'a contest has '+nm+' rivals alike, each winning the prize with a chance equal to their share of all the effort, effort costing one for one; give the share of the prize they spend together',
  f:x=>{ const n=wh(x); return n&&n>=2&&n<=12?Q(n-1,n):null; },
  w:x=>{ const n=x.p; return W_r17econ4(Q(n-1,n),[['each one’s spending is given, not all together',Q(n-1,n*n)],['the share one rival wins is given',Q(1,n)],['half is taken whatever the number of rivals',Q(1,2)],['the whole prize is taken to be spent',Q(1)]]); },
  ln:(x,p,r)=>'(n − 1) ÷ n = ('+qs(x)+' − 1) ÷ '+qs(x)+' = '+r});
/* rank-pay: effort is the gap between the pays over the length of the luck's stretch */
nl('17·econ4.effort',{cite:'the rank-pay technique',mk:()=>({L:pick([4,6,8,10,12])}),
  say:(p,x,nm)=>'two sellers are paid by rank, the gap between the better and the worse pay being '+nm+' hundred dollars; the difference in their luck is spread evenly over a stretch of length '+p.L+', and effort costs half its square: give each one’s effort',
  f:(x,p)=>qpos(x)&&qlt(x,Q(100))?qd(x,Q(p.L)):null,
  w:(x,p)=>W_r17econ4(qd(x,Q(p.L)),[['half the stretch is used',qd(x,Q(p.L/2))],['the stretch is left out and the gap halved',qd(x,Q(2))],['the ratio is put the wrong way up',qd(Q(p.L),x)]]),
  ln:(x,p,r)=>'e = (W − L) ÷ '+p.L+' = '+qs(x)+' ÷ '+p.L+' = '+r});
/* rank-pay: the best gap, the stretch times the effort at which one more unit is worth what it costs */
nl('17·econ4.bestgap',{cite:'the rank-pay technique',mk:()=>({m:pick([1,2,3])}),
  say:(p,x,nm)=>'a firm pays two sellers by rank; the difference in their luck is spread evenly over a stretch of length '+nm+', effort costs half its square, and each unit of effort brings the firm '+p.m+' hundred dollars; give the gap between the pays that draws the best effort, in hundreds',
  f:(x,p)=>qpos(x)&&qlt(x,Q(60))?qm(x,Q(p.m)):null,
  w:(x,p)=>W_r17econ4(qm(x,Q(p.m)),[['the best effort is taken as 1 whatever it brings',x],['the stretch is halved',qm(x,Q(p.m,2))],['the effort is given, not the gap',p.m],['the gap is divided by the effort',qd(x,Q(p.m))]]),
  ln:(x,p,r)=>'e = '+p.m+', gap = '+qs(x)+' × '+p.m+' = '+r});
sd('17·econ4.counts','17·econ4','prizes, rivals and gaps',()=>pick([pick([10,20,5,12,30]),pick([2,3,4,5,10]),pick([8,4,16,6,12])]));
//@st
const SI_r17econ4=v=>{ if(!v||!(v.p>0)||!(v.q>=1)) return false; for(const E of [9,6,3,0,-3,-6,-9]){ const k=1-E; let n=v.p, d=v.q; if(k>=0) n=n*Math.pow(10,k); else d=d*Math.pow(10,-k); if(n%d===0){ const t=n/d; if(t>=10&&t<10000) return true; } } return false; };
const OK_r17econ4=v=>!!v&&v.p>0&&v.q>=1&&nice(v)&&SI_r17econ4(v);
const V_r17econ4=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!OK_r17econ4(v)||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
/* losers-pay and spread-worth: dollars of prize to dollars spent on average, every bid paid by two bidders */
T('17·econ4.take','17·econ4','dollars','dollars','the losers-pay technique',
  q=>{ const c=pk([['worth the same to both, so each spreads a bid evenly from nothing to the prize','each one bids',Q(1,2)],['worth the same to both, so each spreads a bid evenly from nothing to the prize','the two bid together',Q(1)],['worth to each an amount spread evenly from nothing up to it, each bidding half the square of their worth over the top','each one bids',Q(1,6)],['worth to each an amount spread evenly from nothing up to it, each bidding half the square of their worth over the top','the two bid together',Q(1,3)]].filter(c=>OK_r17econ4(qm(q.v,c[2])))); return c?{w:c[0],s:c[1],k:c[2]}:null; },
  p=>'that is a prize two bidders seal bids for, '+p.w+'; the bigger bid wins and every bid is paid: find what '+p.s+' on average, in dollars',
  (p,x)=>qm(x,p.k),
  (p,x)=>V_r17econ4(qm(x,p.k),[[qm(x,qm(p.k,Q(2))),p.s==='each one bids'?'the two bids together are given':'one bid is counted twice over'],[qm(x,qd(p.k,Q(2))),p.s==='each one bids'?'the bid is halved again for the chance of losing':'only one bidder’s bids are counted'],[qd(x,Q(4)),'the losers are taken to bid a quarter of the prize'],[qm(x,Q(1,3)),'the average take of the rules where only the winner pays is used']]));
/* spread-worth: dollars a voucher is worth to one bidder to the stuck bid, half the square of the worth, worths spread from 0 to 100 */
T('17·econ4.bid','17·econ4','dollars','dollars','the spread-worth technique',
  (q,c)=>{ if(!(q.v.p>0)||qf(q.v)>100||qf(q.v)<10) return null; const r=qd(qm(q.v,q.v),Q(200)); return OK_r17econ4(r)?{}:null; },
  ()=>'that is what a voucher is worth to one of two bidders, worths being spread evenly from nothing to 100 dollars, the bigger bid winning and every bid paid; the stuck bid is half the square of the worth, worths and bids counted in hundreds: find the bid in dollars',
  (p,x)=>qd(qm(x,x),Q(200)),
  (p,x)=>V_r17econ4(qd(qm(x,x),Q(200)),[[qd(x,Q(2)),'half the worth is bid, as if only the winner paid'],[qd(qm(x,x),Q(100)),'the square is not halved'],[qd(qm(x,x),Q(2)),'the worth is squared in dollars, not in hundreds'],[x,'the whole worth is bid']]));
/* share-of-effort: dollars of prize to what each of n rivals spends, V(n − 1)/n² */
T('17·econ4.each','17·econ4','dollars','dollars','the share-of-effort technique',
  q=>{ const n=pk([2,3,4,5,10].filter(n=>OK_r17econ4(qm(q.v,Q(n-1,n*n))))); return n?{n}:null; },
  p=>'that is a prize '+p.n+' rivals alike try for, each winning with a chance equal to their share of all the dollars spent, and none getting back what they spend: find what each spends at the stuck point, in dollars',
  (p,x)=>qm(x,Q(p.n-1,p.n*p.n)),
  (p,x)=>V_r17econ4(qm(x,Q(p.n-1,p.n*p.n)),[[qd(x,Q(p.n)),'the prize is shared out equally'],[qm(x,Q(p.n-1,p.n)),'what all spend together is given'],[qd(x,Q(p.n*p.n)),'the (n − 1) is left out'],[qd(x,Q(2)),'each spends half the prize, as two do'],[qd(x,Q(4)),'each spends a quarter, as two do']]));
//@src
S('17·econ4.s_prize','17·econ4','dollars','a prize to bid for',()=>{ const n=pk([20,40,60,90,100,120,180,240,300]), w=pk(WHO); return {v:Q(n),story:w+' puts up a prize at '+AT()+' for which every bid is paid, win or lose: a hamper worth '+n+' dollars.'}; });
