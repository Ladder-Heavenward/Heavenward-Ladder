/* 9·econ When Should a Cost Count? (economics, rung 9). Techniques: steady-amount, steady-fraction, countdown, use, finished-job
   (with profit by the share of cost spent beside it), payment-share, bundle, set-aside, held-over (with the tax pool beside it).
   The page's money has no unit (an oven for 12,000, a hall for 9 million), so number links only, amounts in thousands where large.
   Numbers only from the page: 12 less 2 scrap over 5 years; two fifths a year; countdown shares 5/15 to 1/15; 10,000 over 200,000
   batches, 50,000 this year; 2.5, 3 and 2 of 7.5 million spent, 1.5 million profit; a piano at 6,000 that cost 4,000; a bundle of
   1,200 from 900 and 600; 90, 8 and 2 in 100 kettles costing 0, 20 and 100; tax a quarter of profit; a pool charged a fifth a year.
   Other prices, lives, uses, payments, bundles, costs and rates are made-up cases. All techniques linked. */
//@nl
const W_r09econ=(r,c)=>{ const o=[]; for(const [why,v] of c){ if(!v||!(v.p>0)||v.p>999||v.q>12||(r&&qe(v,r))||o.some(z=>qe(z[1],v))) continue; o.push([why,v]); } return o.slice(0,3); };
/* steady-amount: (price − scrap) ÷ years of life, every year */
nl('9·econ.steady',{cite:'the steady-amount technique',mk:()=>({n:pick([4,5,6,8,10]),s:pick([0,1,2,3])}),
  say:(p,x,nm)=>'an asset costs '+nm+' thousand and is expected to last '+p.n+' years and then '+(p.s?'fetch '+p.s+' thousand for scrap':'fetch nothing for scrap')+'; give its steady-amount wear charge each year, in thousands',
  f:(x,p)=>qpos(x)&&qlt(Q(p.s),x)?qd(qsub(x,Q(p.s)),Q(p.n)):null,
  w:(x,p)=>W_r09econ(qd(qsub(x,Q(p.s)),Q(p.n)),[['the scrap value is not taken off',p.s?qd(x,Q(p.n)):null],['the scrap value is added, not taken off',p.s?qd(qa(x,Q(p.s)),Q(p.n)):null],['the price is spread over one year fewer',qd(qsub(x,Q(p.s)),Q(p.n-1))],['the price is spread over one year more',qd(qsub(x,Q(p.s)),Q(p.n+1))],['the whole price less scrap is charged in one year',qsub(x,Q(p.s))]]),
  ln:(x,p,r)=>'('+qs(x)+' − '+p.s+') ÷ '+p.n+' = '+r});
/* steady-fraction: a year's charge is twice the steady rate times the book value at the year's start */
nl('9·econ.fraction',{cite:'the steady-fraction technique',mk:()=>({n:pick([4,5,6,8,10])}),
  say:(p,x,nm)=>'an asset’s book value at the start of a year, well before its last, is '+nm+' thousand, and it is charged by the steady fraction at twice the steady rate for a life of '+p.n+' years; give that year’s wear charge, in thousands',
  f:(x,p)=>qpos(x)?qm(x,Q(2,p.n)):null,
  w:(x,p)=>W_r09econ(qm(x,Q(2,p.n)),[['the steady rate is used, not twice it',qd(x,Q(p.n))],['the book value left at the year’s end is given',qm(x,Q(p.n-2,p.n))],['the rate is turned over',qm(x,Q(p.n,2))]]),
  ln:(x,p,r)=>qs(x)+' × 2/'+p.n+' = '+r});
/* countdown: year k of n gets (n − k + 1) shares of n(n + 1)/2, times the price less scrap */
nl('9·econ.countdown',{cite:'the countdown technique',mk:()=>{ const n=pick([3,4,5]); return {n,k:rint(1,n)}; },
  say:(p,x,nm)=>'an asset’s price less its scrap value is '+nm+' thousand, charged by the countdown over a life of '+p.n+' years; give the charge in year '+p.k+', in thousands',
  f:(x,p)=>qpos(x)?qm(x,Q(2*(p.n-p.k+1),p.n*(p.n+1))):null,
  w:(x,p)=>W_r09econ(qm(x,Q(2*(p.n-p.k+1),p.n*(p.n+1))),[['the years are numbered from the first, not the last',qm(x,Q(2*p.k,p.n*(p.n+1)))],['the steady amount is charged instead',qd(x,Q(p.n))],['the year’s number is put over the years of life, not over their sum',qm(x,Q(p.n-p.k+1,p.n))],['the sum is not halved',qm(x,Q(p.n-p.k+1,p.n*(p.n+1)))]]),
  ln:(x,p,r)=>'sum 1 to '+p.n+' = '+(p.n*(p.n+1)/2)+'; '+(p.n-p.k+1)+'/'+(p.n*(p.n+1)/2)+' × '+qs(x)+' = '+r});
/* use: (price − scrap) ÷ the life's use, times this year's use */
nl('9·econ.use',{cite:'the use technique',mk:()=>pick([{U:200,u:50},{U:200,u:40},{U:100,u:30},{U:150,u:50},{U:120,u:30},{U:200,u:60}]),
  say:(p,x,nm)=>'an oven’s price less its scrap value is '+nm+' thousand, and it is expected to bake '+p.U+' thousand batches in its life; this year it bakes '+p.u+' thousand: give this year’s use charge, in thousands',
  f:(x,p)=>qpos(x)?qm(x,Q(p.u,p.U)):null,
  w:(x,p)=>W_r09econ(qm(x,Q(p.u,p.U)),[['the life’s use is put over this year’s',qm(x,Q(p.U,p.u))],['the use still to come is charged',qm(x,Q(p.U-p.u,p.U))],['the batches are taken as hundreds, not thousands, of the life’s use',qm(x,Q(10*p.u,p.U))],['this year’s use is taken as the charge',Q(p.u)]]),
  ln:(x,p,r)=>qs(x)+' ÷ '+p.U+' × '+p.u+' = '+r});
/* finished-job: beside it, profit counted by the share of cost spent; the finished-job rule counts none until the end */
const JOB_r09econ=[[Q(5,2),'2.5',Q(15,2),'7.5'],[Q(3),'3',Q(15,2),'7.5'],[Q(2),'2',Q(15,2),'7.5'],[Q(1),'1',Q(4),'4'],[Q(2),'2',Q(5),'5'],[Q(3),'3',Q(10),'10']];
nl('9·econ.share',{cite:'the finished-job technique',mk:()=>({i:pick([0,1,2,3,4,5])}),
  say:(p,x,nm)=>{ const j=JOB_r09econ[p.i]; return 'a long building job is expected to make '+nm+' million of profit on a cost of '+j[3]+' million, and '+j[1]+' million of that cost is spent this year; give the profit counted this year in step with the share of cost spent, not by the finished-job rule, in millions'; },
  f:(x,p)=>qpos(x)?qm(x,qd(JOB_r09econ[p.i][0],JOB_r09econ[p.i][2])):null,
  w:(x,p)=>{ const j=JOB_r09econ[p.i]; return W_r09econ(qm(x,qd(j[0],j[2])),[['the whole profit is counted this year',x],['the share is turned over',qm(x,qd(j[2],j[0]))],['the profit is multiplied by the cost spent, not its share',qm(x,j[0])],['the profit left for later years is given',qm(x,qsub(Q(1),qd(j[0],j[2])))]]); },
  ln:(x,p,r)=>{ const j=JOB_r09econ[p.i]; return qs(x)+' × '+j[1]+'/'+j[3]+' = '+r; }});
/* payment-share: each payment carries the profit's share of the price */
nl('9·econ.payment',{cite:'the payment-share technique',mk:()=>pick([{P:6000,C:4000},{P:5000,C:3000},{P:4000,C:3000},{P:9000,C:6000},{P:8000,C:6000}]),
  say:(p,x,nm)=>'a shop sells a piano for '+p.P.toLocaleString('en-US')+' that cost it '+p.C.toLocaleString('en-US')+', on payments it may not all receive; a payment of '+nm+' comes in: give the profit counted with it',
  f:(x,p)=>qpos(x)&&qlt(x,Q(p.P+1))?qm(x,Q(p.P-p.C,p.P)):null,
  w:(x,p)=>W_r09econ(qm(x,Q(p.P-p.C,p.P)),[['the whole payment is counted as profit',x],['the cost’s share of the price is taken',qm(x,Q(p.C,p.P))],['the profit is put over the cost, not the price',qm(x,Q(p.P-p.C,p.C))]]),
  ln:(x,p,r)=>'('+p.P+' − '+p.C+')/'+p.P+' × '+qs(x)+' = '+r});
/* bundle: a part's share of the bundle's price is its share of the separate prices */
nl('9·econ.bundle',{cite:'the bundle technique',mk:()=>pick([{a:900,b:600},{a:300,b:200},{a:400,b:100},{a:600,b:300},{a:500,b:250}]),
  say:(p,x,nm)=>'a phone with two years of service is sold for one price of '+nm+'; sold apart, the phone would be '+p.a+' and the service '+p.b+': give the part of the price counted for the phone on the day it is handed over',
  f:(x,p)=>qpos(x)?qm(x,Q(p.a,p.a+p.b)):null,
  w:(x,p)=>W_r09econ(qm(x,Q(p.a,p.a+p.b)),[['the whole price is counted on the day of sale',x],['the phone’s own separate price is counted',Q(p.a)],['the service’s share is given',qm(x,Q(p.b,p.a+p.b))],['the service’s separate price is taken off the bundle',qsub(x,Q(p.b))]]),
  ln:(x,p,r)=>qs(x)+' × '+p.a+'/('+p.a+' + '+p.b+') = '+r});
/* set-aside: many like promises counted now at their expected cost, each outcome's cost times its chance */
nl('9·econ.setaside',{cite:'the set-aside technique',mk:()=>pick([{r:20,R:100},{r:25,R:50},{r:10,R:100},{r:50,R:200},{r:20,R:50}]),
  say:(p,x,nm)=>'a shop sells '+nm+' kettles, each promised a free fix for a year; past years show 90 in 100 need nothing, 8 need a repair costing '+p.r+' and 2 must be replaced at '+p.R+': give the set-aside counted this year',
  f:(x,p)=>{ const n=wh(x); return n&&n>=2&&n<=999?qm(x,Q(8*p.r+2*p.R,100)):null; },
  w:(x,p)=>W_r09econ(qm(x,Q(8*p.r+2*p.R,100)),[['the replacements are left out',qm(x,Q(8*p.r,100))],['the repairs are left out',qm(x,Q(2*p.R,100))],['the chances are swapped',qm(x,Q(2*p.r+8*p.R,100))],['nothing has broken yet, so a tenth of a kettle’s worth is guessed per kettle',qm(x,Q(p.R,10))]]),
  ln:(x,p,r)=>qs(x)+' × (0.08 × '+p.r+' + 0.02 × '+p.R+') = '+r});
/* held-over: the tax held over grows by the tax rate times the year's gap between tax charge and book charge */
nl('9·econ.held',{cite:'the held-over technique',mk:()=>pick([{r:Q(1,4),t:'a quarter'},{r:Q(1,5),t:'a fifth'},{r:Q(3,10),t:'three tenths'},{r:Q(1,3),t:'a third'}]),
  say:(p,x,nm)=>'this year a machine’s tax charge is '+nm+' thousand more than its book charge, and tax is '+p.t+' of profit; give how much the tax held over grows this year, in thousands',
  f:(x,p)=>qpos(x)?qm(x,p.r):null,
  w:(x,p)=>W_r09econ(qm(x,p.r),[['the whole gap is held over',x],['the gap less the tax is given',qm(x,qsub(Q(1),p.r))],['the gap is divided by the rate',qd(x,p.r)]]),
  ln:(x,p,r)=>qs(x)+' × '+qs(p.r)+' = '+r});
/* held-over, the pool beside it: a fixed fraction of a class's pool is charged each year, the rest kept */
nl('9·econ.pool',{cite:'the held-over technique',mk:()=>pick([{f:Q(1,5),t:'a fifth'},{f:Q(1,4),t:'a quarter'},{f:Q(3,10),t:'three tenths'}]),
  say:(p,x,nm)=>'a pool of machines of one class stands at '+nm+' thousand after its first year, and tax rules let the firm charge '+p.t+' of the pool each year after; give the pool at the end of the next year, in thousands',
  f:(x,p)=>qpos(x)?qm(x,qsub(Q(1),p.f)):null,
  w:(x,p)=>W_r09econ(qm(x,qsub(Q(1),p.f)),[['the year’s charge is given, not what is kept',qm(x,p.f)],['the first year’s half rule is used again',qm(x,qsub(Q(1),qd(p.f,Q(2))))],['the charge is taken twice',qm(x,qsub(Q(1),qm(p.f,Q(2))))]]),
  ln:(x,p,r)=>qs(x)+' × (1 − '+qs(p.f)+') = '+r});
sd('9·econ.amounts','9·econ','prices, payments and gaps, in thousands',()=>pick([pick([10,12,15,20,24,30,40,60]),pick([Q(3,2),3,6,9,12]),pick([100,120,150,200,300,600,900]),pick([500,800,960])]));
