/* 22·econ3 When Does a Chain of Passing It On Run Out? (money and banking). Techniques: deposit-round, thrift, invite-wave,
   customer-worth, join-month, capped-wait, lasting-gap. Numbers only from the page: a reserve of 1/10 (1000 dollars become 10,000),
   cash kept 1/5 (share passed on 0.72); first round 100, saving 0.2 or 0.25 (income 500 or 400); 500 readers, 4 invites, 1 in 5 taken
   up (K = 0.8, 2500); a margin of 12 dollars a month, 9 in 10 stay, 1 in a hundred a month (12 × 1.01/0.11, or 120 with no interest);
   a join-month row keeping 0.85 then 0.9; a rare card at 1 in 50 promised on pack 60; output growing 2 in a hundred, money at 4
   (1000 × 1.02/0.02 = 51,000). Made-up cases, said as cases: other reserve, saving and stay shares, and a prize won 1 time in 2 or 3
   with a short cap, so the sum stays exact.
   Every technique linked; the join-month row is a number link, since its counts are people already counted by the table. */
//@nl
const W_r22econ3=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isInteger(v)&&v>0?Q(v):null):v; if(!q||!(q.p>0)||q.p>999||q.q>12||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
/* deposit-round: reserve 1/10, 1 in n of each payment kept as cash: multiple 1/(1 − 0.9(1 − 1/n)) = 10n/(n + 9) */
nl('22·econ3.cash',{cite:'the deposit-round technique',mk:()=>({}),
  say:(p,x,nm)=>'each bank keeps 1/10 of every deposit as a reserve and lends the rest, and 1 in '+nm+' of each payment from a loan is kept as cash, not paid in; give the deposit multiple',
  f:x=>{ const n=wh(x); return n&&n>=2&&n<=200?Q(10*n,n+9):null; },
  w:x=>{ const n=wh(x); return n?W_r22econ3(Q(10*n,n+9),[['the cash kept is left out, so 1 over the reserve',10],['the reserve share is used in place of the share passed on',Q(10,9)],['the two leaks are added, not the shares passed on multiplied',Q(10*n,n+10)],['the cash share is taken as the share passed on',Q(10*n,10*n-9)]]):[]; },
  ln:(x,p,r)=>'passed on 0.9 × (1 − 1/'+qs(x)+'); 1 ÷ (1 − that) = '+r});
/* customer-worth: n in 10 stay each month, so a customer stays 10/(10 − n) months on average */
nl('22·econ3.stay',{cite:'the customer-worth technique',mk:()=>({}),
  say:(p,x,nm)=>'each month '+nm+' customers in 10 stay on and the rest leave; give how many months, on average, a customer stays, counting the first',
  f:x=>{ const n=wh(x); return n&&n>=1&&n<=9?Q(10,10-n):null; },
  w:x=>{ const n=wh(x); return n?W_r22econ3(Q(10,10-n),[['the stay share is used where the leave share belongs',Q(10,n)],['the first month is not counted',Q(n,10-n)],['the leavers are counted, not the months',10-n],['the stay share is taken as the months',Q(n,10)]]):[]; },
  ln:(x,p,r)=>'1 ÷ (1 − '+qs(x)+'/10) = '+r});
/* capped-wait: a prize won with chance p each try, promised on try n: average tries (1 − qⁿ)/p */
nl('22·econ3.capped',{cite:'the capped-wait technique',mk:()=>({d:pick([2,2,3])}),
  say:(p,x,nm)=>'each try wins a prize with chance 1 in '+p.d+', and the prize is promised on try '+nm+' if it has not come before; give the average number of tries bought',
  f:(x,p)=>{ const n=wh(x); if(!n||n<1||n>4) return null; const r=qm(Q(p.d),qsub(Q(1),Q(Math.pow(p.d-1,n),Math.pow(p.d,n)))); return r.q<=12?r:null; },
  w:(x,p)=>{ const n=wh(x); if(!n) return []; const S=k=>qm(Q(p.d),qsub(Q(1),Q(Math.pow(p.d-1,k),Math.pow(p.d,k)))); return W_r22econ3(S(n),[['the promise is ignored, so the wait is 1 over the chance',p.d],['every try up to the promised one is taken as bought',n],['the promised try is left out of the sum',n>1?S(n-1):null],['one try more is summed than can be bought',S(n+1)]]); },
  ln:(x,p,r)=>'1 + '+(p.d-1)+'/'+p.d+' + … , '+qs(x)+' terms: (1 − ('+(p.d-1)+'/'+p.d+')^'+qs(x)+') × '+p.d+' = '+r});
/* lasting-gap: output growing 2 in a hundred, money at r in a hundred: all future output is 1.02/(r/100 − 0.02) times today's */
nl('22·econ3.lasting',{cite:'the lasting-gap technique',mk:()=>({}),
  say:(p,x,nm)=>'a country’s output grows 2 in a hundred a year and money is counted at '+nm+' in a hundred a year; give the worth now of all future years’ output, as a multiple of this year’s',
  f:x=>{ const r=wh(x); return r&&r>2&&r<=40?Q(102,r-2):null; },
  w:x=>{ const r=wh(x); return r?W_r22econ3(Q(102,r-2),[['the first year’s growth is left out',Q(100,r-2)],['growth is left out of the count',Q(100,r)],['the growth is added to the rate, not taken off',Q(102,r+2)],['this year’s output is counted too',Q(r+100,r-2)]]):[]; },
  ln:(x,p,r)=>'1.02 ÷ ('+qs(x)+'/100 − 0.02) = '+r});
/* join-month: a row that keeps 17/20 the first month and 9/10 each month after */
nl('22·econ3.kept',{cite:'the join-month technique',mk:()=>({k:pick([1,2])}),
  say:(p,x,nm)=>p.k===1?'a row of a join-month table starts with '+nm+' subscribers, and the first month keeps 0.85 of them; give how many are still subscribed after one month'
    :'a row of a join-month table has '+nm+' subscribers left after its first month, and each later month keeps 0.9 of those left; give how many are still subscribed one month later',
  f:(x,p)=>{ const n=wh(x); if(!n||n<10) return null; const r=p.k===1?Q(17*n,20):Q(9*n,10); return r.q===1?r:null; },
  w:(x,p)=>{ const n=wh(x); if(!n) return []; return W_r22econ3(p.k===1?Q(17*n,20):Q(9*n,10),[['the later share 0.9 is used for the first month too',p.k===1?Q(9*n,10):null],['the first month’s share 0.85 is used for a later month',p.k===1?null:Q(17*n,20)],['the leavers are counted, not those still in',p.k===1?Q(3*n,20):Q(n,10)],['the first month is taken to keep everyone',p.k===1?n:null],['the share is taken twice',p.k===1?Q(289*n,400):Q(81*n,100)],['nobody is taken to leave',n]]); },
  ln:(x,p,r)=>qs(x)+' × '+(p.k===1?'0.85':'0.9')+' = '+r});
sd('22·econ3.counts','22·econ3','shares, rates, caps and counts of subscribers',()=>pick([pick([2,3,4,5,9,11,21]),pick([1,2,3,4]),pick([4,5,6,7,8,12]),pick([20,40,100,200,220,400])]));
//@st
const V_r22econ3=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!v||!(v.p>0)||!(v.q>=1)||!nice(v)||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
/* deposit-round: a first deposit to the deposits it becomes, 1/(1 − (1 − ρ)(1 − h)) */
T('22·econ3.deposits','22·econ3','dollars','dollars','the deposit-round technique',
  q=>{ const c=pk([[Q(1,10),Q(0)],[Q(1,5),Q(0)],[Q(1,4),Q(0)],[Q(1,10),Q(1,5)],[Q(1,5),Q(1,2)]].filter(([r,h])=>nice(qd(q.v,qa(r,qa(h,qn(qm(r,h)))))))); return c?{r:c[0],h:c[1]}:null; },
  p=>'that is a first deposit paid into a bank; each bank keeps '+qs(p.r)+' of every deposit as a reserve and lends the rest, and each loan comes back as a new deposit'+(p.h.p?' less '+qs(p.h)+' kept as cash':' in full')+': find the deposits it becomes in all, in dollars',
  (p,x)=>qd(x,qa(p.r,qa(p.h,qn(qm(p.r,p.h))))),
  (p,x)=>{ const k=qa(p.r,qa(p.h,qn(qm(p.r,p.h)))); return V_r22econ3(qd(x,k),[[qd(x,qa(Q(1),qn(p.r))),'the multiple is taken as one over the share lent on'],[qm(x,qa(Q(1),qn(k))),'only the first loan is counted'],[qd(x,p.r),'the cash kept is left out'],[qd(x,qa(p.r,p.h)),'the two leaks are added'],[qm(x,qd(qa(Q(1),qn(k)),k)),'the first deposit is left out']]); });
/* thrift: a fixed first round of spending to income, A over the share saved */
T('22·econ3.income','22·econ3','dollars','dollars','the thrift technique',
  q=>{ const s=pk([Q(1,5),Q(1,4),Q(1,10),Q(1,3)].filter(s=>nice(qd(q.v,s)))); return s?{s}:null; },
  p=>'that is what firms spend a year on new building in a town, whatever its income, the first round of its chain of spending; every household saves '+qs(p.s)+' of each new dollar and spends the rest, and nothing else leaks: find the town’s income a year in dollars',
  (p,x)=>qd(x,p.s),
  (p,x)=>V_r22econ3(qd(x,p.s),[[x,'total saving, which stays at the first round, is taken as income'],[qd(x,qa(Q(1),qn(p.s))),'the share spent is used where the share saved belongs'],[qm(x,qd(qa(Q(1),qn(p.s)),p.s)),'the first round is left out'],[qm(x,qa(Q(1),qa(Q(1),qn(p.s)))),'only one round of spending is counted']]));
/* invite-wave: a seed of members to all the members it brings, S/(1 − K) */
T('22·econ3.invites','22·econ3','members','members','the invite-wave technique',
  q=>{ const c=pk([[4,5],[3,4],[2,4],[5,10],[2,3]].filter(([a,d])=>nice(qd(q.v,Q(d-a,d))))); return c?{a:c[0],d:c[1]}:null; },
  p=>'those are the first members of a newsletter; each new member sends invites to '+p.a+' friends and 1 invite in '+p.d+' is taken up, wave after wave: find the members it settles at',
  (p,x)=>qd(x,Q(p.d-p.a,p.d)),
  (p,x)=>V_r22econ3(qd(x,Q(p.d-p.a,p.d)),[[qm(x,Q(p.d+p.a,p.d)),'only the first wave of invites is counted'],[qm(x,Q(p.a,p.d-p.a)),'the first members are left out'],[qd(x,Q(p.a,p.d)),'the total is taken as the seed over the pass-on number'],[qm(x,Q(p.a)),'every invite is taken up']]));
/* customer-worth: a margin a month to the worth now of a customer, m(1 + j)/(1 + j − r) */
T('22·econ3.worth','22·econ3','dollars a month','dollars','the customer-worth technique',
  q=>{ const c=pk([[Q(9,10),Q(0)],[Q(3,4),Q(0)],[Q(4,5),Q(0)],[Q(9,10),Q(1,100)]].filter(([r,j])=>nice(qd(qm(q.v,qa(Q(1),j)),qa(Q(1),qa(j,qn(r)))))&&qf(q.v)<=200)); return c?{r:c[0],j:c[1]}:null; },
  p=>'that is the margin a subscriber brings each month, paid at the start of the month; each month '+qs(p.r)+' of subscribers stay on, and money '+(p.j.p?'earns 1 in a hundred a month':'is taken to earn nothing')+': find what a new subscriber is worth now, in dollars',
  (p,x)=>qd(qm(x,qa(Q(1),p.j)),qa(Q(1),qa(p.j,qn(p.r)))),
  (p,x)=>{ const L=qa(Q(1),qn(p.r)); return V_r22econ3(qd(qm(x,qa(Q(1),p.j)),qa(Q(1),qa(p.j,qn(p.r)))),[[qd(x,L),'the interest is left out'],[qm(x,qd(p.r,L)),'the first month, paid for certain, is left out'],[qd(x,p.r),'the stay share is used where the leave share belongs'],[qm(x,L),'the margin is multiplied by the leave share'],[qm(x,Q(12)),'a year of margins is taken as the worth']]); });
//@src
S('22·econ3.s_deposit','22·econ3','dollars','a deposit at a bank',()=>{ const n=pk([500,1000,2000,3000,5000]), w=pk(WHO); return {v:Q(n),story:w+' pays '+n.toLocaleString('en-US')+' dollars into a bank at '+AT()+'.'}; });
S('22·econ3.s_readers','22·econ3','members','a newsletter’s first readers',()=>{ const n=pk([100,200,300,500,600]), w=pk(WHO); return {v:Q(n),story:w+' starts a newsletter at '+AT()+' with '+n+' readers.'}; });
S('22·econ3.s_margin','22·econ3','dollars a month','a subscription’s margin',()=>{ const n=pk([6,8,10,12,15,20]), w=pk(WHO); return {v:Q(n),story:w+' runs a monthly delivery box from '+AT()+'; each subscriber brings a margin of '+n+' dollars a month.'}; });
