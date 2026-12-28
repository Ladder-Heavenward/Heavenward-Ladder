/* 15·econ4 What Shapes Can a Loan Take? (economics, rung 15). Techniques: target-and-draw, order, growing-balance, payment-rule,
   income-share, carried-amount, pool, shaping, self-value. Numbers only from the page: a draw forever stands only the pot's interest
   (500,000 at 4%: 20,000); +20% and −20% with 10 drawn at each year's end from 100 give 78 good year first and 74 bad year first;
   with no payments a balance grows by one plus its rate each year (6%); 26 half payments a year make 13 monthly ones; tax 7,200 and
   insurance 1,800 a year add 600 + 150 to the monthly payment; 9% of income above 25,000; a carried amount plus the rate times it less
   the payment (4% and 60 a year); cover 1.5, so each payment is the cash over 1.5; owners pay early a share of what is left.
   Other pots, rates, incomes and shares are cases.
   No link: the deposit that reaches a target and the self-value technique need (1 + i)ⁿ for ten or fifteen years, which is no exact
   small rational; the draw-forever link stands for target-and-draw. */
//@nl
const W3_r15econ4=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isInteger(v)&&v>0?Q(v):null):v; if(!q||!(q.p>0)||q.p>999||q.q>12||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
/* order: a losing year (−20%) then a gaining year (+20%), d drawn at each year's end */
nl('15·econ4.order',{cite:'the order technique',mk:()=>({d:pick([5,10,20])}),
  say:(p,x,nm)=>'a pot of '+nm+' dollars has one year that loses 20% and then one that gains 20%, and '+p.d+' dollars is drawn at the end of each year; give what is left at the end, in dollars',
  f:(x,p)=>{ if(!qpos(x)) return null; const r=qsub(qm(x,Q(24,25)),Q(11*p.d,5)); return qpos(r)?r:null; },
  w:(x,p)=>W3_r15econ4(qsub(qm(x,Q(24,25)),Q(11*p.d,5)),[['the gaining year is taken first',qsub(qm(x,Q(24,25)),Q(9*p.d,5))],['the order is taken not to matter, so the draws are taken off at the end',qsub(qm(x,Q(24,25)),Q(2*p.d))],['the draws are forgotten',qm(x,Q(24,25))]]),
  ln:(x,p,r)=>'('+qs(x)+' × 0.8 − '+p.d+') × 1.2 − '+p.d+' = '+r});
/* payment-rule: half the monthly payment every two weeks is 26 halves, 13 monthly payments a year */
nl('15·econ4.fortnight',{cite:'the payment-rule technique',mk:()=>({}),
  say:(p,x,nm)=>'a home loan’s monthly payment is '+nm+' dollars, and half of it is paid every two weeks instead; give the dollars paid in a year',
  f:x=>qpos(x)?qm(x,Q(13)):null,
  w:x=>W3_r15econ4(qm(x,Q(13)),[['a year is taken as twelve months of payments, as before',qm(x,Q(12))],['the 26 payments are counted as whole monthly payments, not halves',qm(x,Q(26))],['a year is taken as 24 half payments, two a month',qm(x,Q(12))],['the half payments are counted, not their dollars',Q(26)]]),
  ln:(x,p,r)=>'26 × '+qs(x)+' ÷ 2 = 13 × '+qs(x)+' = '+r});
/* shaping: each year's payment is that year's cash over the target cover */
nl('15·econ4.shape',{cite:'the shaping technique',mk:()=>({c:pick([Q(3,2),Q(5,4),Q(2),Q(4,3)])}),
  say:(p,x,nm)=>'a project’s cash after running costs this year is '+nm+' million dollars, and its lenders want the cash to cover the loan payment '+qs(p.c)+' times; give the year’s loan payment, in millions of dollars',
  f:(x,p)=>qpos(x)?qd(x,p.c):null,
  w:(x,p)=>W3_r15econ4(qd(x,p.c),[['the cash is multiplied by the cover',qm(x,p.c)],['the cover is taken off the cash',qsub(x,p.c)],['the whole cash is taken as the payment',x]]),
  ln:(x,p,r)=>'payment = cash ÷ cover = '+qs(x)+' ÷ '+qs(p.c)+' = '+r});
/* pool: owners pay off early a share of what is left after the scheduled repayment */
nl('15·econ4.early',{cite:'the pool technique',mk:()=>({k:pick([Q(1,10),Q(1,5),Q(1,4),Q(1,20)])}),
  say:(p,x,nm)=>'a pool of home loans has '+nm+' thousand dollars left after this month’s scheduled repayment, and owners who sell or refinance pay off '+qs(p.k)+' of it early; give the thousands of dollars left',
  f:(x,p)=>qpos(x)?qm(x,qsub(Q(1),p.k)):null,
  w:(x,p)=>W3_r15econ4(qm(x,qsub(Q(1),p.k)),[['the early payment is given, not what is left',qm(x,p.k)],['early payment is forgotten',x],['the early share is taken off twice',qm(x,qsub(Q(1),qm(Q(2),p.k)))]]),
  ln:(x,p,r)=>qs(x)+' × (1 − '+qs(p.k)+') = '+r});
sd('15·econ4.amounts','15·econ4','pots, payments and cash',()=>pick([100,50,75,125,250,12,15,18,20,24,30,40,60,200,400]));
//@st
const OK_r15econ4=v=>{ if(!v||!(v.p>0)||!(v.q>=1)||v.p/v.q<1||v.p/v.q>99999) return false; let t=v,k=0; while(t.q!==1&&k<4){ t=qm(t,Q(10)); k++; } return t.q===1&&String(t.p).replace(/0+$/,'').length<=4; };
const V3_r15econ4=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!OK_r15econ4(v)||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
const SUB_r15econ4=(a,b)=>qa(a,qn(b));
const POW_r15econ4=(a,k)=>{ let r=Q(1); for(let i=0;i<k;i++) r=qm(r,a); return r; };
/* target-and-draw: a pot to the yearly draw it can stand forever, its interest */
T('15·econ4.forever','15·econ4','dollars','dollars a year','the target-and-draw technique',
  q=>{ const i=pk([4,5,8,10].filter(i=>OK_r15econ4(qm(q.v,Q(i,100))))); return i?{i}:null; },
  p=>'that is a pot that earns '+p.i+'% a year, and a draw at the end of each year forever can take only its interest, or the pot itself would shrink: find the yearly draw in dollars',
  (p,x)=>qm(x,Q(p.i,100)),
  (p,x)=>V3_r15econ4(qm(x,Q(p.i,100)),[[qd(x,Q(30)),'the pot is spent evenly over thirty years, as if a draw forever could spend it'],[qa(qm(x,Q(p.i,100)),qd(x,Q(30))),'the draw for thirty years, interest and pot together, is taken for the draw forever'],[qm(x,Q(p.i,1000)),'the percent is moved one place too far'],[qm(x,Q(100+p.i,100)),'the pot with a year’s interest is taken as the draw']]));
/* income-share: a year's income to the year's payment, the share of income above the threshold */
T('15·econ4.income','15·econ4','dollars a year','dollars a year','the income-share technique',
  (q,c)=>{ const z=pk([[9,25000],[9,20000],[10,25000],[5,20000],[9,10000],[10,5000],[5,10000],[10,1000]].filter(([s,t])=>qf(q.v)>t&&OK_r15econ4(qm(SUB_r15econ4(q.v,Q(t)),Q(s,100))))); return z?{s:z[0],t:z[1]}:null; },
  p=>'that is a borrower’s yearly income, and a study loan is repaid at '+p.s+'% of income above '+p.t.toLocaleString('en-US')+' dollars a year, with what is left cancelled after a set time: find the year’s payment in dollars',
  (p,x)=>qm(SUB_r15econ4(x,Q(p.t)),Q(p.s,100)),
  (p,x)=>V3_r15econ4(qm(SUB_r15econ4(x,Q(p.t)),Q(p.s,100)),[[qm(x,Q(p.s,100)),'the share is taken of the whole income'],[SUB_r15econ4(x,Q(p.t)),'all the income above the threshold is taken'],[qm(qa(x,Q(p.t)),Q(p.s,100)),'the threshold is added on instead of taken off'],[qm(SUB_r15econ4(x,Q(p.t)),Q(p.s,10)),'the percent is moved one place too far']]));
/* payment-rule: the monthly loan payment to the true monthly cost, tax and insurance spread over twelve months */
T('15·econ4.piti','15·econ4','dollars','dollars','the payment-rule technique',
  (q,c)=>{ const z=pk([[7200,1800],[3600,1200],[4800,1200],[6000,2400],[2400,1200]].filter(([t,s])=>qf(q.v)>=200&&qf(q.v)<=9000&&OK_r15econ4(qa(q.v,Q(t+s,12))))); return z?{t:z[0],s:z[1]}:null; },
  p=>'that is a home loan’s monthly payment, and the house’s tax is '+p.t.toLocaleString('en-US')+' dollars a year and its insurance '+p.s.toLocaleString('en-US')+' dollars a year: find the true monthly cost in dollars',
  (p,x)=>qa(x,Q(p.t+p.s,12)),
  (p,x)=>V3_r15econ4(qa(x,Q(p.t+p.s,12)),[[qa(x,Q(p.t+p.s)),'the yearly tax and insurance are added to a monthly payment'],[qa(x,Q(p.t,12)),'the insurance is left out'],[qd(qa(x,Q(p.t+p.s)),Q(12)),'the payment is divided by twelve along with the yearly costs'],[qa(x,Q(p.t+p.s,26)),'the yearly costs are spread over 26 fortnights, not twelve months']]),{par:1});
/* carried-amount: the amount carried at the start of a year to the amount at its end */
T('15·econ4.carry','15·econ4','dollars','dollars','the carried-amount technique',
  (q,c)=>{ const z=pk([[4,60],[5,50],[6,80],[4,40],[5,75]].filter(([i,m])=>qf(q.v)<=5000&&OK_r15econ4(SUB_r15econ4(qm(q.v,Q(100+i,100)),Q(m))))); return z?{i:z[0],m:z[1]}:null; },
  p=>'that is the amount a firm carries in its books for a bond it sold, at a rate of '+p.i+'% a year fixed on the first day, and the bond pays '+p.m+' dollars at the end of the year: find the amount carried after that payment, in dollars',
  (p,x)=>SUB_r15econ4(qm(x,Q(100+p.i,100)),Q(p.m)),
  (p,x)=>V3_r15econ4(SUB_r15econ4(qm(x,Q(100+p.i,100)),Q(p.m)),[[SUB_r15econ4(x,Q(p.m)),'the year’s interest is left out'],[qm(x,Q(100+p.i,100)),'the payment is not taken off'],[qa(SUB_r15econ4(x,qm(x,Q(p.i,100))),Q(p.m)),'the interest is taken off and the payment added'],[SUB_r15econ4(qa(x,Q(p.m)),qm(x,Q(p.i,100))),'the payment is added and the interest taken off']]));
/* growing-balance: a balance with no payments grows by one plus its rate each year */
T('15·econ4.grow','15·econ4','dollars','dollars still owed','the growing-balance technique',
  q=>{ const z=pk([[6,1],[5,2],[10,2],[20,1],[4,1],[10,3]].filter(([i,n])=>OK_r15econ4(qm(q.v,POW_r15econ4(Q(100+i,100),n))))); return z?{i:z[0],n:z[1]}:null; },
  p=>'that is what is borrowed against a house at '+p.i+'% a year, with no payments made, so each year the balance is multiplied by one plus the rate: find the balance after '+p.n+' year'+(p.n===1?'':'s')+', in dollars',
  (p,x)=>qm(x,POW_r15econ4(Q(100+p.i,100),p.n)),
  (p,x)=>V3_r15econ4(qm(x,POW_r15econ4(Q(100+p.i,100),p.n)),[[qm(x,Q(100+p.i*p.n,100)),'interest is added on the first balance only, not on interest already added'],[qm(x,Q(p.i*p.n,100)),'only the interest is given'],[qm(x,POW_r15econ4(Q(100+p.i,100),p.n+1)),'one year too many is counted'],[qm(x,Q(100+p.i,100)),'the rate is added once for all the years'],[qm(x,POW_r15econ4(Q(100-p.i,100),p.n)),'the interest is taken off each year as if it were paid']]));
//@src
S('15·econ4.s_pot','15·econ4','dollars','a pot to draw from',()=>{ const n=pk([20000,25000,40000,50000,60000]), w=pk(WHO); return {v:Q(n),story:w+' has a savings pot of '+n.toLocaleString('en-US')+' dollars at '+AT()+' to draw an income from.'}; });
S('15·econ4.s_income','15·econ4','dollars a year','an income above a threshold',()=>{ const n=pk([30000,35000,40000,50000,60000]), w=pk(WHO); return {v:Q(n),story:w+' earns '+n.toLocaleString('en-US')+' dollars a year at '+AT()+'.'}; });
