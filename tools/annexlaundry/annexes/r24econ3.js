/* 24·econ3 Can Players Learn Their Way to an Equilibrium? (economics, rung 24). Techniques: record, best-reply, weighted-play,
   learned-mix, invasion-proof, share-growth, averaged-mix, risk-tree. Numbers only from the page: the switching gain |u| + |v| shrinks as
   e^(−t), so to a k-th after a time ln k; play by the share of the weight, weights e^(ηG); the scoring table 0.5, 0.9, 0.8, 0.3 with the
   mix x = 5/9, y = 2/3 (left-left scoring is the dealt case); the margin C(p − q)²/2 and the mix V/C; the logistic 1/(1 + Ce^(−dt)) with
   C = (1 − x₀)/x₀; a fixed share b gains (1 + b)(1 − b/2) a pair of months (9/8 at a half); the averaged mix ends with at least one over
   n + 1 of the best; weights in proportion to one over the spread squared. Other costs, shares, weights, spreads and sums of money are
   made-up cases, in dollars where money is meant.
   No link: the record technique's run lengths (1, 2, 4, 6, 8, 9) follow no rule to compute; the weighted-play bound ln n/η + ηT and
   its 2√(T ln n) are not exact. */
//@nl
const W_r24econ3=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isInteger(v)&&v>0?Q(v):null):v; if(!q||!(q.p>0)||!(q.q>=1)||q.p>999||q.q>12||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
/* best-reply: the total two players could gain by switching shrinks as e^(−t), so to a k-th after a time ln k */
nl('24·econ3.spiral',{cite:'the best-reply technique',mk:()=>({k:pick([2,3,4])}),
  say:(p,x,nm)=>'in a contest where one side’s gain is the other’s loss, both shares move toward the best reply at a rate equal to the gap, and the most the two could gain by switching is now '+nm+'; it shrinks as e^(−t): give it after a further time ln '+p.k,
  f:(x,p)=>qpos(x)&&x.p<=999?qd(x,Q(p.k)):null,
  w:(x,p)=>W_r24econ3(qd(x,Q(p.k)),[['the e^(−t) is read as growth',qm(x,Q(p.k))],['the part already lost is given, not the part left',qm(x,Q(p.k-1,p.k))],['the time is taken off as if the gain fell in a straight line',p.k===2?qsub(x,Q(1)):qd(x,Q(p.k*p.k))]]),
  ln:(x,p,r)=>qs(x)+' × e^(−ln '+p.k+') = '+qs(x)+' ÷ '+p.k+' = '+r});
/* weighted-play: play each side with the chance that is its share of the weight */
nl('24·econ3.chance',{cite:'the weighted-play technique',mk:()=>({}),
  say:(p,x,nm)=>'a kicker keeps a weight for each side, multiplied each round by e to the power η times what that side would have earned, and left’s weight is now '+nm+' times right’s; give the chance of kicking left next round',
  f:x=>qpos(x)&&x.p<=200?qd(x,qa(x,Q(1))):null,
  w:x=>W_r24econ3(qd(x,qa(x,Q(1))),[['the side that has paid most is always kicked',Q(1)],['the other side’s chance is given',qd(Q(1),qa(x,Q(1)))],['both sides are kicked evenly whatever the weights',Q(1,2)],['the ratio is taken as the chance',x]]),
  ln:(x,p,r)=>qs(x)+' ÷ ('+qs(x)+' + 1) = '+r});
/* learned-mix: the kicker's minimax share of left, the mix that makes the keeper's two choices pay the same */
nl('24·econ3.mix',{cite:'the learned-mix technique',mk:()=>({}),
  say:(p,x,nm)=>'a kicker scores '+nm+' times in ten kicking left when the keeper goes left, nine in ten when the keeper goes right, eight in ten kicking right when the keeper goes left and three in ten when both go right; give the share of left that two learners’ average play closes on for the kicker, the mix that makes the keeper’s two choices pay the same',
  f:x=>{ const a=wh(x); return a&&a>=1&&a<=7?Q(5,14-a):null; },
  w:x=>{ const a=x.p; return W_r24econ3(Q(5,14-a),[['the keeper’s share of left is given',Q(6,14-a)],['the kicker’s share of right is given',Q(9-a,14-a)],['the even split is taken',Q(1,2)]]); },
  ln:(x,p,r)=>qs(x)+'x/10 + 8(1 − x)/10 = 9x/10 + 3(1 − x)/10, so x = 5/(14 − '+qs(x)+') = '+r});
/* invasion-proof: the mix p = V/C beats a rare rival mix q by C(p − q)²/2 */
nl('24·econ3.margin',{cite:'the invasion-proof technique',mk:()=>pick([{p:Q(1,2),q:Q(0)},{p:Q(1,3),q:Q(1)},{p:Q(2,3),q:Q(0)},{p:Q(1,2),q:Q(1)},{p:Q(3,4),q:Q(1,4)}]),
  say:(p,x,nm)=>'drivers who push in at a bay pay '+nm+' on average when two push, and a share '+qs(p.p)+' of pushers is the mix that ties; a rare rival '+(qe(p.q,Q(0))?'never pushes':qe(p.q,Q(1))?'always pushes':'pushes with the share '+qs(p.q))+': give by how much the mix does better against the rival than the rival does against itself',
  f:(x,p)=>{ const d=qsub(p.p,p.q); return qpos(x)&&x.p<=999?qd(qm(x,qm(d,d)),Q(2)):null; },
  w:(x,p)=>{ const d=qsub(p.p,p.q), dd=qm(d,d); return W_r24econ3(qd(qm(x,dd),Q(2)),[['the half is left out',qm(x,dd)],['the gap is not squared',qd(qm(x,qpos(d)?d:qn(d)),Q(2))],['the cost is halved and nothing more, as if the rival always pushed',qd(x,Q(2))]]); },
  ln:(x,p,r)=>{ const d=qsub(p.p,p.q); return qs(x)+' × ('+qs(p.p)+' − '+qs(p.q)+')² ÷ 2 = '+qs(x)+' × '+qs(qm(d,d))+' ÷ 2 = '+r; }});
/* share-growth: the resting share of pushers, V/C, where the two habits pay the same */
nl('24·econ3.rest',{cite:'the share-growth technique',mk:()=>({C:pick([4,6,8,10,12])}),
  say:(p,x,nm)=>'getting into a bay first is worth '+nm+', and two drivers who both push in each pay '+p.C+' on average beyond sharing; the share of pushers grows as x(1 − x)(V − Cx)/2: give the share between 0 and 1 where it rests and holds',
  f:(x,p)=>qpos(x)&&qlt(x,Q(p.C))?qd(x,Q(p.C)):null,
  w:(x,p)=>W_r24econ3(qd(x,Q(p.C)),[['the cost is put over the worth',qd(Q(p.C),x)],['the waiters’ share is given',qd(qsub(Q(p.C),x),Q(p.C))],['the half in the rate is put into the share',qd(x,Q(2*p.C))]]),
  ln:(x,p,r)=>'V − Cx = 0: x = '+qs(x)+'/'+p.C+' = '+r});
/* share-growth: a habit that always pays d more grows as a logistic; after a time (ln k)/d its share is kx₀/(kx₀ + 1 − x₀) */
nl('24·econ3.logistic',{cite:'the share-growth technique',mk:()=>({k:pick([2,3,4,5])}),
  say:(p,x,nm)=>'a habit that always earns d more than the other starts with a share '+nm+' of the players, and its share grows as x′ = d x(1 − x); give its share after a time (ln '+p.k+')/d',
  f:(x,p)=>qpos(x)&&qlt(x,Q(1))?qd(qm(x,Q(p.k)),qa(qm(x,Q(p.k)),qsub(Q(1),x))):null,
  w:(x,p)=>W_r24econ3(qd(qm(x,Q(p.k)),qa(qm(x,Q(p.k)),qsub(Q(1),x))),[['the share is taken to grow without a ceiling',qm(x,Q(p.k))],['the habit is taken to reach every player',Q(1)],['the others’ share is given',qd(qsub(Q(1),x),qa(qm(x,Q(p.k)),qsub(Q(1),x)))]]),
  ln:(x,p,r)=>'C = (1 − '+qs(x)+')/'+qs(x)+', x = 1/(1 + C/'+p.k+') = '+r});
/* averaged-mix: a fixed share b in a fund that doubles then halves gains (1 + b)(1 − b/2) over each pair of months */
nl('24·econ3.pair',{cite:'the averaged-mix technique',mk:()=>({}),
  say:(p,x,nm)=>'a saver keeps a share '+nm+' of the money in a fund that doubles one month and halves the next, the rest in cash, moving back to that share every month; give by what factor the money grows over each pair of months',
  f:x=>qpos(x)&&qlt(x,Q(1))?qm(qa(Q(1),x),qsub(Q(1),qd(x,Q(2)))):null,
  w:x=>W_r24econ3(qm(qa(Q(1),x),qsub(Q(1),qd(x,Q(2)))),[['the fund alone is taken, which ends where it began',Q(1)],['only the doubling month is counted',qa(Q(1),x)],['the halving is taken as taking off the whole share',qm(qa(Q(1),x),qsub(Q(1),x))]]),
  ln:(x,p,r)=>'(1 + '+qs(x)+')(1 − '+qs(x)+'/2) = '+r});
/* averaged-mix: after n periods the averaged mix ends with at least one over n + 1 of the best fixed share */
nl('24·econ3.keepup',{cite:'the averaged-mix technique',mk:()=>({M:pick([2,3,4,5,6,8,10,12])}),
  say:(p,x,nm)=>'over '+nm+' months the best fixed share, chosen in hindsight, would have multiplied a saver’s money by '+p.M+'; the saver held the average over every fixed share instead: give the least factor the money can have grown by',
  f:(x,p)=>{ const n=wh(x); return n&&n>=1&&n<=200?Q(p.M,n+1):null; },
  w:(x,p)=>W_r24econ3(Q(p.M,x.p+1),[['the n is not raised by one',Q(p.M,x.p)],['the saver is taken to match the best exactly',Q(p.M)],['the shortfall is taken as one part in n + 1',Q(p.M*x.p,x.p+1)]]),
  ln:(x,p,r)=>p.M+' ÷ ('+qs(x)+' + 1) = '+r});
sd('24·econ3.counts','24·econ3','gains, weight ratios, costs, shares and months',()=>pick([pick([2,3,4,5,6,7,8,9,12]),pick([Q(1,2),Q(1,3),Q(2,3),Q(1,4),Q(1,5)]),pick([3,5,7,11])]));
//@st
const SI_r24econ3=v=>{ if(!v||!(v.p>0)||!(v.q>=1)) return false; for(const E of [9,6,3,0,-3,-6,-9]){ const k=1-E; let n=v.p, d=v.q; if(k>=0) n=n*Math.pow(10,k); else d=d*Math.pow(10,-k); if(n%d===0){ const t=n/d; if(t>=10&&t<10000) return true; } } return false; };
const OK_r24econ3=v=>!!v&&v.p>0&&v.q>=1&&nice(v)&&SI_r24econ3(v)&&qf(v)<=99999;
const V_r24econ3=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!OK_r24econ3(v)||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
/* risk-tree: money for a pair of holdings to the part one gets, in proportion to one over its spread squared */
T('24·econ3.split','24·econ3','dollars','dollars','the risk-tree technique',
  q=>{ const o=pk([[5,10],[10,20],[10,30],[5,15],[20,40],[10,5],[20,10],[30,10]].filter(([a,b])=>qf(q.v)>=100&&OK_r24econ3(qm(q.v,Q(b*b,a*a+b*b))))); return o?{a:o[0],b:o[1]}:null; },
  p=>'that is the money put into a pair of holdings that move closely together, whose yearly returns spread by '+p.a+'% and '+p.b+'%; within the pair each gets weight in proportion to one over its spread squared: find the money in the holding that spreads by '+p.a+'%, in dollars',
  (p,x)=>qm(x,Q(p.b*p.b,p.a*p.a+p.b*p.b)),
  (p,x)=>V_r24econ3(qm(x,Q(p.b*p.b,p.a*p.a+p.b*p.b)),[[qm(x,Q(p.b,p.a+p.b)),'the spreads are not squared'],[qm(x,Q(p.a*p.a,p.a*p.a+p.b*p.b)),'the weights are put in proportion to the spread squared, not one over it'],[qm(x,Q(1,2)),'the pair is split evenly']]));
//@src
S('24·econ3.s_fund','24·econ3','dollars','savings to split',()=>{ const n=pk([1000,2000,5000,10000,20000,50000]), w=pk(WHO); return {v:Q(n),story:w+' has '+n.toLocaleString('en-US')+' dollars of savings to put into a fund at '+AT()+'.'}; });
