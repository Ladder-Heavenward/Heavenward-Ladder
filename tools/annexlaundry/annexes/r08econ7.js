/* 8·econ7 How Does a Business Count Its Customers? (economics, rung 8). Techniques: funnel, lift, price-question, reach, credit,
   runway, sizing, staff-time, per-head, abroad, openness, grid, card. Money on the page has no unit; dollars is the web's unit for it.
   Numbers only from the page: step rates 40%, 25%, 50%, 80% (basket 30%, pay 85%); 1,000 baskets, bread 200, butter 100 with 60 both,
   milk 500 with 100; yes shares 80%, 65%, 45%, 25% at prices 3 to 6; reach 1 − (1 − p)ⁿ, points over reach; the mean over 3! = 6
   orders; spending 80, income 30 (thousands); walkers taking 12,000 a year; 40 hours a week for 46 weeks, days due 230, 46 missed;
   shares of people and of sales 8, 12, 10, 20, 14, 22; shares abroad 30%, 60%, 30%; trade 300 and 350 on output 1,000; shop's fee 2%,
   card bank's cut 1.5%, network 0.1%. Other cases are stated as cases.
   No link: the grid technique sorts products into boxes by two cuts, a place and not an amount. */
//@nl
const W_r08econ7=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isFinite(v)&&v>0?Q(v):null):v; if(!q||!(q.p>0)||q.p>999||q.q>12||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
/* lift: the hit rate of "who buys A buys B" over B's plain share of all baskets */
nl('8·econ7.lift',{cite:'the lift technique',mk:()=>pick([{B:100,k:60},{B:500,k:100},{B:200,k:40},{B:250,k:50}]),
  say:(p,x,nm)=>'of 1,000 baskets, '+nm+' hold a first item, '+p.B+' hold a second, and '+p.k+' hold both; give the lift of the rule “who buys the first buys the second”',
  f:(x,p)=>{ const n=wh(x); if(!n||n<p.k||n>1000) return null; const v=Q(1000*p.k,n*p.B); return v.q<=12&&v.p<=999?v:null; },
  w:(x,p)=>{ const n=wh(x); return W_r08econ7(Q(1000*p.k,n*p.B),[['the hit rate is given without dividing by the second item’s plain share',Q(p.k,n)],['the reach, both over all baskets, is given',Q(p.k,1000)],['the hit rate is divided by the first item’s share, not the second’s',Q(1000*p.k,n*n)],['the hit rate is turned the other way, both over the second item',Q(1000*p.k,p.B*p.B)]]); },
  ln:(x,p,r)=>'lift = ('+p.k+'/'+qs(x)+') ÷ ('+p.B+'/1000) = '+r});
/* reach: rating points over reach give the average repeats */
nl('8·econ7.repeats',{cite:'the reach technique',mk:()=>({r:pick([40,50,60,75,80])}),
  say:(p,x,nm)=>'a week of adverts buys '+nm+' rating points and reaches '+p.r+'% of the people it is aimed at; give the average repeats among those reached',
  f:(x,p)=>{ if(!qpos(x)||qlt(Q(500),x)||qlt(x,Q(p.r))) return null; const v=qd(x,Q(p.r)); return v.q<=12&&v.p<=999?v:null; },
  w:(x,p)=>W_r08econ7(qd(x,Q(p.r)),[['the reach is put over the points',qd(Q(p.r),x)],['the points are read as the repeats',x],['the points are taken over 100, as if everyone were reached',qd(x,Q(100))],['the points and the reach are multiplied',qm(x,Q(p.r,100))]]),
  ln:(x,p,r)=>'repeats = '+qs(x)+' ÷ '+p.r+' = '+r});
/* reach: n showings, each reaching a share p of those not yet reached, reach 1 − (1 − p)ⁿ */
nl('8·econ7.reach',{cite:'the reach technique',mk:()=>({}),
  say:(p,x,nm)=>'an advert is shown '+nm+' times, and each showing reaches half of those not yet reached as well as half of everyone; give the share reached at least once',
  f:x=>{ const n=wh(x); return n&&n>=2&&n<=3?qsub(Q(1),Q(1,Math.pow(2,n))):null; },
  w:x=>{ const n=wh(x); return W_r08econ7(qsub(Q(1),Q(1,Math.pow(2,n))),[['the share never reached is given',Q(1,Math.pow(2,n))],['the showings’ shares are added, as rating points',Q(n,2)],['only one showing is counted',Q(1,2)],['each showing is taken to reach half of those left, counted from the second',qsub(Q(1),Q(1,Math.pow(2,n-1)))]]); },
  ln:(x,p,r)=>'1 − (1/2)'+(wh(x)===2?'²':'³')+' = '+r});
/* credit: an advert's additions over all its orders of arrival, over the number of orders */
nl('8·econ7.credit',{cite:'the credit technique',mk:()=>({n:pick([2,3])}),
  say:(p,x,nm)=>'a buyer met '+p.n+' adverts; charging one of them what it adds on arrival in each of the '+(p.n===2?'2':'6')+' orders of arrival, its additions sum to '+nm+' sales for every 1,000 people; give its credit',
  f:(x,p)=>{ const n=wh(x); const d=p.n===2?2:6; return n&&n>=d&&n<=999&&n%d===0?Q(n/d):null; },
  w:(x,p)=>{ const n=wh(x), d=p.n===2?2:6; return W_r08econ7(Q(n/d),[['the sum is shared among the adverts, not the orders',Q(n,p.n)],['the sum is taken as the credit',n],['the orders are counted as 2 to the power of the adverts',Q(n,Math.pow(2,p.n))],['the sum is shared among the orders and again among the adverts',Q(n,d*p.n)]]); },
  ln:(x,p,r)=>qs(x)+' ÷ '+(p.n===2?'2':'3!')+' = '+r});
/* per-head: a region's share of the sales over its share of the people, times 100 */
nl('8·econ7.index',{cite:'the per-head technique',mk:()=>({s:pick([12,14,10,22,6,30])}),
  say:(p,x,nm)=>'a region holds '+nm+'% of a country’s people and '+p.s+'% of a brand’s sales; give its brand index',
  f:(x,p)=>{ const n=wh(x); if(!n||n<1||n>90) return null; const v=Q(100*p.s,n); return v.q<=12&&v.p<=999?v:null; },
  w:(x,p)=>{ const n=wh(x); return W_r08econ7(Q(100*p.s,n),[['the share of the people is put over the share of the sales',Q(100*n,p.s)],['the ratio is not made into an index',Q(p.s,n)],['the shares are taken off each other, round 100',100+p.s-n]]); },
  ln:(x,p,r)=>p.s+' ÷ '+qs(x)+' × 100 = '+r});
/* abroad: the mean of the shares of assets, sales and staff abroad */
nl('8·econ7.abroad',{cite:'the abroad technique',mk:()=>pick([{a:60,b:30},{a:40,b:20},{a:50,b:10},{a:30,b:30}]),
  say:(p,x,nm)=>'a firm has '+nm+'% of its assets abroad, '+p.a+'% of its sales and '+p.b+'% of its staff; give its abroad index in percent',
  f:(x,p)=>{ if(!qpos(x)||qlt(Q(100),x)) return null; const v=qd(qa(x,Q(p.a+p.b)),Q(3)); return v.q<=12?v:null; },
  w:(x,p)=>W_r08econ7(qd(qa(x,Q(p.a+p.b)),Q(3)),[['the three shares are added and not averaged',qa(x,Q(p.a+p.b))],['the share of staff is left out',qd(qa(x,Q(p.a)),Q(2))],['the sum is shared by two, not three',qd(qa(x,Q(p.a+p.b)),Q(2))]]),
  ln:(x,p,r)=>'('+qs(x)+' + '+p.a+' + '+p.b+') ÷ 3 = '+r});
/* staff-time: days missed over days due, summed over all the staff, in percent */
nl('8·econ7.absent',{cite:'the staff-time technique',mk:()=>pick([{d:230,m:46},{d:200,m:40},{d:250,m:50},{d:220,m:44}]),
  say:(p,x,nm)=>'a team of '+nm+' staff were each due at work '+p.d+' days in a year, and between them they missed '+p.m+'; give the absence rate in percent',
  f:(x,p)=>{ const n=wh(x); if(!n||n<1||n>40) return null; const v=Q(100*p.m,n*p.d); return v.q<=12&&v.p<=999?v:null; },
  w:(x,p)=>{ const n=wh(x); return W_r08econ7(Q(100*p.m,n*p.d),[['the days missed are put over one person’s days due',Q(100*p.m,p.d)],['the rate is not made a percent',Q(p.m,n*p.d)],['the days missed are shared among the staff and called the rate',Q(p.m,n)]]); },
  ln:(x,p,r)=>p.m+' ÷ ('+qs(x)+' × '+p.d+') × 100 = '+r});
/* runway: cash in the bank over the net burn, spending less income each month */
nl('8·econ7.runway',{cite:'the runway technique',mk:()=>pick([{s:80,t:30},{s:50,t:20},{s:40,t:15},{s:25,t:10},{s:60,t:20},{s:45,t:20}]),
  say:(p,x,nm)=>'a young firm has '+nm+' thousand dollars in the bank, and each month it spends '+p.s+' thousand and takes in '+p.t+' thousand; give its runway in months',
  f:(x,p)=>{ if(!qpos(x)||qlt(Q(5000),x)) return null; const v=qd(x,Q(p.s-p.t)); return v.q<=12&&v.p<=999&&!qlt(v,Q(1))?v:null; },
  w:(x,p)=>W_r08econ7(qd(x,Q(p.s-p.t)),[['the cash is divided by spending alone',qd(x,Q(p.s))],['the cash is divided by income',qd(x,Q(p.t))],['income is added to spending',qd(x,Q(p.s+p.t))]]),
  ln:(x,p,r)=>'runway = '+qs(x)+' ÷ ('+p.s+' − '+p.t+') = '+r});
/* openness: sales abroad plus purchases from abroad, over yearly output, in percent */
nl('8·econ7.open',{cite:'the openness technique',mk:()=>pick([{s:300,b:350},{s:200,b:250},{s:400,b:500},{s:150,b:100},{s:600,b:700}]),
  say:(p,x,nm)=>'a small country makes '+nm+' thousand dollars of goods and services a year, sells '+p.s+' thousand of goods abroad and buys '+p.b+' thousand from abroad; give its openness in percent',
  f:(x,p)=>{ if(!qpos(x)||qlt(Q(10000),x)) return null; const v=qd(Q(100*(p.s+p.b)),x); return v.q<=12&&v.p<=999&&!qlt(v,Q(5))?v:null; },
  w:(x,p)=>W_r08econ7(qd(Q(100*(p.s+p.b)),x),[['only the sales abroad are counted',qd(Q(100*p.s),x)],['the share is not made a percent',qd(Q(p.s+p.b),x)],['the purchases are taken off the sales, as a trade gap',qd(Q(100*Math.abs(p.s-p.b)),x)]]),
  ln:(x,p,r)=>'openness = ('+p.s+' + '+p.b+') ÷ '+qs(x)+' × 100 = '+r+'%'});
sd('8·econ7.counts','8·econ7','baskets, points, shares, staff and cash',()=>pick([pick([120,150,200,300]),pick([2,3]),pick([5,8,10,20,25]),pick([60,90,120,150]),pick([300,500,600,1000])]));
//@st
const V_r08econ7=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!v||!(v.p>0)||v.p>99999*v.q||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
const sub_r08econ7=(a,b)=>qa(a,qn(b)), pc_r08econ7=k=>{ const v=qm(k,Q(100)); return String(v.p/v.q)+'%'; };
/* funnel: visitors to buyers, the product of the step rates */
T('8·econ7.funnel','8·econ7','people','people','the funnel technique',
  q=>{ if(!(q.v.p>0)||q.v.q!==1) return null; const c=pk([[Q(2,5),Q(1,4),Q(1,2),Q(4,5)],[Q(2,5),Q(3,10),Q(1,2),Q(4,5)],[Q(1,2),Q(1,4),Q(1,2),Q(4,5)],[Q(2,5),Q(1,4),Q(1,2),Q(17,20)]].filter(r=>qm(q.v,r.reduce(qm)).q===1)); return c?{r:c}:null; },
  p=>'that is how many people visit a shop online in a month; '+pc_r08econ7(p.r[0])+' look at a kit, '+pc_r08econ7(p.r[1])+' of those put one in the basket, '+pc_r08econ7(p.r[2])+' of those go to the checkout and '+pc_r08econ7(p.r[3])+' of those pay; each step rate is over the count that reached that step: find how many pay',
  (p,x)=>qm(x,p.r.reduce(qm)),
  (p,x)=>V_r08econ7(qm(x,p.r.reduce(qm)),[[qm(x,p.r[3]),'only the last step’s rate is used, as if it were over all visitors'],[qm(x,qm(p.r[1],qm(p.r[2],p.r[3]))),'those who leave from the first page are forgotten'],[qm(x,p.r[0]),'only the first step is counted'],[qm(x,qm(p.r[0],p.r[1])),'the funnel is stopped at the basket']]));
/* price-question: a price to the takings for each 100 people asked, the price times the share who say yes */
T('8·econ7.takings','8·econ7','dollars','dollars','the price-question technique',
  q=>{ if(!(q.v.p>0)||qf(q.v)>20) return null; const s=pk([Q(4,5),Q(13,20),Q(9,20),Q(1,4)].filter(s=>nice(qm(q.v,qm(s,Q(100)))))); return s?{s}:null; },
  p=>'that is the price asked for a sandwich, and '+pc_r08econ7(p.s)+' of the people asked say yes, they would buy at it; the takings at a price are the price times the share who say yes: find the takings for each 100 people asked, in dollars',
  (p,x)=>qm(x,qm(p.s,Q(100))),
  (p,x)=>V_r08econ7(qm(x,qm(p.s,Q(100))),[[qm(x,p.s),'the takings are found for one person asked, not for 100'],[qm(x,Q(100)),'everyone asked is counted as buying'],[qm(x,qm(qa(Q(1),qn(p.s)),Q(100))),'the share who say no is used']]));
/* sizing: bottom up, the sellers counted times what each takes in a year */
T('8·econ7.size','8·econ7','people','thousand dollars','the sizing technique',
  q=>{ if(!(q.v.p>0)||q.v.q!==1||q.v.p>5000) return null; return {k:pk([12,10,15,20,8])}; },
  p=>'that is how many dog walkers work in three cities, and each takes in about '+(1000*p.k).toLocaleString('en-US')+' dollars a year; counted bottom up, a market is the sellers times what each takes in a year: find what is spent on dog walking there each year, in thousand dollars',
  (p,x)=>qm(x,Q(p.k)),
  (p,x)=>V_r08econ7(qm(x,Q(p.k)),[[qd(x,Q(p.k)),'the walkers are divided by the takings'],[qd(qm(x,Q(p.k)),Q(12)),'the yearly takings are taken as a month’s and shared out'],[qm(x,Q(12*p.k)),'the yearly takings are taken as a month’s and multiplied by 12'],[qa(x,Q(p.k)),'the takings are added to the count']]));
/* staff-time: the staff to the hours available in a year, hours a week times weeks at work */
T('8·econ7.hours','8·econ7','people','hours','the staff-time technique',
  q=>{ if(!(q.v.p>0)||q.v.q!==1||q.v.p>50) return null; return pk([{h:40,k:46},{h:35,k:46},{h:40,k:44},{h:30,k:48}]); },
  p=>'that is how many people a design studio employs, each at work '+p.h+' hours a week for '+p.k+' weeks a year; the hours available are summed over all the staff: find them for the year',
  (p,x)=>qm(x,Q(p.h*p.k)),
  (p,x)=>V_r08econ7(qm(x,Q(p.h*p.k)),[[qm(x,Q(p.h*52)),'every week of the year is counted, holidays too'],[qm(x,Q(p.h)),'one week is counted, not the year'],[Q(p.h*p.k),'one person’s hours are given for the whole studio']]));
/* card: a card sale to what the shop is paid, the sale less the shop's fee */
T('8·econ7.card','8·econ7','dollars','dollars','the card technique',
  q=>{ if(!(q.v.p>0)||qf(q.v)>5000) return null; const f=pk([Q(1,50),Q(3,100),Q(1,40)].filter(f=>nice(qm(q.v,qa(Q(1),qn(f)))))); return f?{f}:null; },
  p=>'that is a sale a café takes by card; the café’s bank keeps a shop’s fee of '+pc_r08econ7(p.f)+', out of which it passes 1.5% of the sale to the card bank and 0.1% to the network: find what the café is paid, in dollars',
  (p,x)=>qm(x,qa(Q(1),qn(p.f))),
  (p,x)=>V_r08econ7(qm(x,qa(Q(1),qn(p.f))),[[qm(x,p.f),'the shop’s fee is given, not what the café is paid'],[qm(x,qa(Q(1),qn(qa(p.f,Q(8,500))))),'the card bank’s cut and the network fee are taken off the café as well'],[qm(x,Q(197,200)),'only the card bank’s cut is taken off'],[qm(x,qa(Q(1),qn(qa(p.f,Q(-8,500))))),'only what the café’s bank keeps for itself is taken off']]));
//@src
S('8·econ7.s_visits','8·econ7','people','visitors to a shop online',()=>{ const n=pk([2500,5000,10000,20000,40000]), w=pk(WHO); return {v:Q(n),story:w+' checks the counter of a knitting shop online at '+AT()+': '+n.toLocaleString('en-US')+' people visited it this month.'}; });
