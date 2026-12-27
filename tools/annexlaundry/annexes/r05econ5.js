/* 5·econ5 Why Must a Country’s Accounts Add Up Three Ways? (economics, rung 5). Techniques: own-addition, three-ways, price-split,
   corrections, unpaid-work, border, three-balances, bond-buying, peg-and-gap, netting, settle-day. Money on the page has no unit;
   dollars is the web's unit for it. Numbers only from the page: sales of 30, 50, 80 and own additions 30, 20, 30; 80 = 80 = 80;
   110 at first-year prices is 88, a price factor of 1.25; output 980, wear 100, 40 earned abroad, 25 paid abroad, 30 drawn down;
   15 hours priced at 12 (hire) or 20 (own wage); private 10, state −30, foreign 20; a bond bought at 98 earning 2 on 98;
   nets of what a member is owed less what it owes; Thursday + 2 working days = Monday. Other amounts are stated cases.
   No link: the three-ways technique adds the same pieces as the own-addition link; the border and bond-buying techniques write one
   amount twice, with nothing to work out; the overnight roll of the settle-day technique needs a year of 360 days and rates on
   amounts far past five digits. */
//@nl
const W_r05econ5=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isInteger(v)&&v>0?Q(v):null):v; if(!q||!(q.p>0)||q.p>999||q.q>12||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
/* three-balances: (S − I) + (T − G) + (M − X) = 0, so the state's shortfall is the private balance plus the foreign balance */
nl('5·econ5.twin',{cite:'the three-balances technique',mk:()=>({f:pick([10,20,30,50])}),
  say:(p,x,nm)=>'a country’s private balance, saving less investment, is '+nm+', and the rest of the world’s balance with it, what it buys abroad less what it sells there, is '+p.f+'; give the state’s shortfall, its spending less its taxes',
  f:(x,p)=>{ const n=wh(x); return n!==null&&n>=1&&n<=900?Q(n+p.f):null; },
  w:(x,p)=>{ const n=wh(x); return W_r05econ5(Q(n+p.f),[['the foreign balance is taken away, not added',Math.abs(n-p.f)],['the private balance is left out, as if the twins always matched',p.f],['the foreign balance is left out',n],['the foreign balance is counted twice',n+2*p.f]]); },
  ln:(x,p,r)=>'(S − I) + (T − G) + (M − X) = 0, so G − T = '+qs(x)+' + '+p.f+' = '+r});
/* peg-and-gap: a bond bought at a price and paying back g more a year later earns g on the price */
nl('5·econ5.rate',{cite:'the peg-and-gap technique',mk:()=>({g:pick([2,4,5,10])}),
  say:(p,x,nm)=>'a bond is bought for '+nm+' and a year later pays back '+p.g+' more than that price, and nothing before; give the rate it earns over the year, in percent',
  f:(x,p)=>{ const n=wh(x); return n!==null&&n>p.g&&n<=999?Q(100*p.g,n):null; },
  w:(x,p)=>{ const n=wh(x); return W_r05econ5(Q(100*p.g,n),[['the gain is taken on what is paid back, not on the price',Q(100*p.g,n+p.g)],['the gain itself is taken as the rate',Q(p.g)],['the gain over the price is left as a share of one, not turned into percent',Q(p.g,n)],['the price is divided by the gain',Q(n,p.g)],['the gain is taken on the price less the gain',n>2*p.g?Q(100*p.g,n-p.g):null],['the gain is counted twice',Q(200*p.g,n)],['the rate is taken per thousand, not per hundred',Q(1000*p.g,n)]]); },
  ln:(x,p,r)=>p.g+' ÷ '+qs(x)+' × 100 = '+r});
/* netting: each member settles only its net, what it is owed less what it owes */
nl('5·econ5.net',{cite:'the netting technique',mk:()=>({o:pick([10,20,30,40,50])}),
  say:(p,x,nm)=>'after a day of trades a member is owed '+nm+' by the others and owes them '+p.o+' in all, and every due is settled through one centre; give what the member receives from the centre',
  f:(x,p)=>{ const n=wh(x); return n!==null&&n>p.o&&n<=900?Q(n-p.o):null; },
  w:(x,p)=>{ const n=wh(x); return W_r05econ5(Q(n-p.o),[['every due is paid one by one, so both are counted',n+p.o],['what it owes is forgotten',n],['what it owes is taken as what it receives',p.o],['what it owes is taken off twice',n-2*p.o]]); },
  ln:(x,p,r)=>qs(x)+' − '+p.o+' = '+r});
/* settle-day: count working days from a trade, skipping weekends, and give the calendar days that pass */
const D_r05econ5=['Monday','Tuesday','Wednesday','Thursday','Friday'];
const C_r05econ5=(d,n)=>{ let day=d, k=0, c=0; while(k<n){ day=(day+1)%7; c++; if(day<5) k++; } return c; };
nl('5·econ5.settle',{cite:'the settle-day technique',mk:()=>({d:pick([0,1,2,3,4,3,4])}),
  say:(p,x,nm)=>'shares are sold on a '+D_r05econ5[p.d]+' and settle '+nm+' working days later, skipping Saturdays and Sundays, with no holiday on the way; give the calendar days from the trade to the settle day',
  f:(x,p)=>{ const n=wh(x); return n!==null&&n>=1&&n<=20?Q(C_r05econ5(p.d,n)):null; },
  w:(x,p)=>{ const n=wh(x), r=C_r05econ5(p.d,n); return W_r05econ5(Q(r),[['the weekends are not skipped',n],['the trade day is counted as the first working day',n>1?C_r05econ5(p.d,n-1):null],['one more working day is counted than asked',C_r05econ5(p.d,n+1)],['only one day of each weekend is skipped',r-Math.floor((r-n)/2)],['a weekend is skipped even where none falls',r===n?r+2:null]]); },
  ln:(x,p,r)=>'from a '+D_r05econ5[p.d]+', '+qs(x)+' working days with the weekends skipped: calendar days = '+r});
sd('5·econ5.counts','5·econ5','balances, bond prices and working days',()=>pick([pick([10,20,30,160]),pick([48,50,60,80,95,98]),pick([1,2,3,5])]));
//@st
const V_r05econ5=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!v||!(v.p>0)||v.p>99999||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
const sub_r05econ5=(a,b)=>qa(a,qn(b));
/* own-addition: a firm's sales to its own addition, less what it bought from other firms */
T('5·econ5.own','5·econ5','dollars','dollars','the own-addition technique',
  (q,c)=>{ const m=pk([['a mill','wheat',30],['a bakery','flour',50],['a mill','wheat',60],['a bakery','flour',100]].filter(m=>qf(q.v)>m[2])); return m?{f:m[0],g:m[1],b:m[2]}:null; },
  p=>'that is what '+p.f+' sold in a year, and it bought '+p.b+' dollars of '+p.g+' from other firms to make it: find its own addition to home output, in dollars',
  (p,x)=>sub_r05econ5(x,Q(p.b)),
  (p,x)=>V_r05econ5(sub_r05econ5(x,Q(p.b)),[[x,'the whole sales are counted, so the '+p.g+' is counted twice'],[qa(x,Q(p.b)),'the purchases are added, not taken away'],[Q(p.b),'the purchases are given as the own addition']]),{par:1});
/* price-split: a money total to the fixed-price total, divided by the price factor */
T('5·econ5.fixed','5·econ5','dollars','dollars','the price-split technique',
  q=>{ const k=pk([Q(5,4),Q(5,4),Q(11,10),Q(6,5)].filter(k=>nice(qd(q.v,k)))); return k?{k}:null; },
  p=>'that is a year’s money total, counted at that year’s prices, and prices have risen by a factor of '+qs(p.k)+' since the chosen year: find the fixed-price total, in dollars of the chosen year',
  (p,x)=>qd(x,p.k),
  (p,x)=>V_r05econ5(qd(x,p.k),[[qm(x,p.k),'the money total is multiplied by the price factor'],[x,'the money total is taken as what was made'],[qm(x,sub_r05econ5(Q(2),p.k)),'the percent rise in prices is taken off the money total']]));
/* corrections: home output to output after wear, to people's income, or to output after wear and drawdown */
T('5·econ5.correct','5·econ5','dollars','dollars','the corrections technique',
  (q,c)=>{ const m=pk([[1,100,0,0],[2,0,40,25],[3,100,0,30]].filter(m=>qf(q.v)>m[1]+m[3]+50)); return m?{t:m[0],w:m[1],e:m[2],a:m[3]}:null; },
  p=>p.t===1?'that is a country’s home output for a year, and its machines, roads and buildings wore out by '+p.w+' dollars in making it: find its output after wear, in dollars'
    :p.t===2?'that is a country’s home output for a year; its people earned '+p.e+' dollars from work and holdings abroad and paid '+p.a+' dollars to people abroad who hold firms at home: find the income of its people, in dollars'
    :'that is a country’s home output for a year; its machines wore out by '+p.w+' dollars and it cut '+p.a+' dollars more timber than its forests grew back: find its output after wear and drawdown, in dollars',
  (p,x)=>qa(x,Q(p.e-p.w-p.a)),
  (p,x)=>p.t===1?V_r05econ5(qa(x,Q(-p.w)),[[qa(x,Q(p.w)),'the wear is added, not taken away'],[x,'the wear is left out'],[Q(p.w),'the wear is given, not what is left']])
    :p.t===2?V_r05econ5(qa(x,Q(p.e-p.a)),[[qa(x,Q(p.a-p.e)),'the income earned abroad is taken away and the income paid abroad added'],[qa(x,Q(p.e+p.a)),'both are added'],[x,'home output is taken as the people’s income']])
    :V_r05econ5(qa(x,Q(-p.w-p.a)),[[qa(x,Q(-p.w)),'the drawdown is left out'],[qa(x,Q(-p.a)),'the wear is left out'],[qa(x,Q(p.a-p.w)),'the drawdown is added, as if cutting timber made something']]),{par:1});
/* unpaid-work: hours of unpaid work to dollars, at the hire price or the own-wage price */
T('5·econ5.unpaid','5·econ5','hours','dollars','the unpaid-work technique',
  q=>{ const c=pk([['hire',12],['own-wage',20]].filter(c=>nice(qm(q.v,Q(c[1])))&&qf(q.v)<=5000)); return c?{k:c[0],r:c[1]}:null; },
  p=>'that is unpaid work done at home, cooking and cleaning; a cleaner would charge 12 dollars an hour and the worker earns 20 dollars an hour at a paid job: find its '+p.k+' price, in dollars',
  (p,x)=>qm(x,Q(p.r)),
  (p,x)=>V_r05econ5(qm(x,Q(p.r)),[[qm(x,Q(p.r===12?20:12)),'the other price is used'],[qm(x,Q(8)),'the gap between the two wages is used'],[qa(x,Q(p.r)),'the wage is added to the hours']]));
//@src
S('5·econ5.s_sales','5·econ5','dollars','a firm’s sales for a year',()=>{ const n=pk([80,110,200,500,1000]), w=pk(WHO); return {v:Q(n),story:w+' adds up a small firm’s sales for the year at '+AT()+': '+n.toLocaleString('en-US')+' dollars.'}; });
S('5·econ5.s_hours','5·econ5','hours','unpaid work in a week',()=>{ const n=pk([10,12,15,20,25]), w=pk(WHO); return {v:Q(n),story:w+' keeps a diary at '+AT()+' of the hours spent cooking and cleaning at home in a week: '+n+'.'}; });
