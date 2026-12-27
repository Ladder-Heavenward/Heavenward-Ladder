/* 9·econ8 How Do Brackets and Tiers Shape Tax and Pay? (economics). Techniques: rate-and-cap, bracket, falling-slices, overtime,
   stacked-rate, pairing, peak-rate, squared-count. Numbers only from the page: 15 per thousand (16.5 with the gaps covered), the cap
   at 4% of income; brackets 0 to 10,000, 20% to 40,000, 40% above; fee 5%, 4%, 3%, 2% of each million, then 1%; 20 an hour, time
   and a half past 40; a salary of 900; a benefit taken back at 50 for every 100; the hotel table; spells squared times days.
   Money on the page has no unit; dollars is the web's unit for it. */
//@nl
/* stacked-rate: the true rate on the next 100 is the tax step plus the benefit taken back */
nl('9·econ8.stack',{cite:'the stacked-rate technique',mk:()=>({b:50}),
  say:(p,x,nm)=>'tax takes '+nm+' of every 100 more earned, and over the same stretch a benefit is taken back at '+p.b+' for every 100 earned; give the true rate on the next unit, per 100',
  f:(x,p)=>{ const n=wh(x); return n!==null&&n>0&&n+p.b<100?Q(n+p.b):null; },
  w:(x,p)=>[['the benefit taken back is forgotten',x],['what is kept is given, not what is taken',qsub(Q(100-p.b),x)],['only the benefit taken back is counted',Q(p.b)]],
  ln:(x,p,r)=>'tax '+qs(x)+' + benefit lost '+p.b+' = '+r+' per 100'});
/* squared-count: spells squared times the total days */
nl('9·econ8.score',{cite:'the squared-count technique',mk:()=>({d:pick([10,12,20])}),
  say:(p,x,nm)=>'a worker was off '+p.d+' days in a year, in '+nm+' separate spells; give the absence score, the spells squared times the days',
  f:(x,p)=>{ const n=wh(x); return n!==null&&n>=2&&n<=p.d?Q(n*n*p.d):null; },
  w:(x,p)=>{ const n=wh(x); return n===null?[]:[['the spells are not squared',Q(n*p.d)],['the days are squared instead of the spells',Q(n*p.d*p.d)],['the squared spells are added to the days, not multiplied',Q(n*n+p.d)]]; },
  ln:(x,p,r)=>qs(x)+'² × '+p.d+' = '+r});
sd('9·econ8.seed','9·econ8','spells of absence, and tax steps per 100',()=>pick([1,2,3,4,5,10,20,40]));
//@st
/* rate-and-cap: thousands of dollars of value to the bill, at a rate per thousand */
T('9·econ8.rate','9·econ8','thousand dollars','dollars','the rate-and-cap technique',
  q=>{ const r=pk([Q(15),Q(33,2)].filter(r=>nice(qm(q.v,r)))); return r?{r}:null; },
  p=>'that is the value set on a house for tax; the town raises what it needs at '+(p.r.q===1?qs(p.r):'16.5')+' dollars per thousand dollars of value: find the bill in dollars',
  (p,x)=>qm(x,p.r),
  (p,x)=>[[qm(x,qd(p.r,Q(1000))),'the thousands are divided by a thousand again'],[qm(x,qd(p.r,Q(100))),'the rate is taken per hundred, not per thousand'],[qm(x,qm(p.r,Q(10))),'the rate is taken per hundred dollars of a value in thousands']]);
/* rate-and-cap: the cap at 4% of income */
T('9·econ8.cap','9·econ8','dollars a year','dollars','the rate-and-cap technique',
  q=>nice(qm(q.v,Q(1,25)))?{}:null,
  ()=>'that is a household’s income over a year; its state caps the household’s property bill at 4% of its income and pays the town the rest: find the cap in dollars',
  (p,x)=>qm(x,Q(4,100)),
  (p,x)=>[[qm(x,Q(4,1000)),'the 4% is taken per thousand, like the property rate'],[qm(x,Q(96,100)),'what is left after the cap is given'],[qd(x,Q(4)),'the income is divided by 4']]);
/* bracket: income to tax, slice by slice */
T('9·econ8.bracket','9·econ8','dollars a year','dollars a year','the bracket technique',
  (q,c)=>q.v.q===1&&q.v.p>10000&&q.v.p<=60000?{}:null,
  ()=>'that is an income; its tax charges nothing on the first 10,000, 20% on the slice from 10,000 to 40,000, and 40% on everything above 40,000: find the tax in dollars a year',
  (p,x)=>qf(x)<=40000?qm(Q(1,5),qa(x,qn(Q(10000)))):qa(Q(6000),qm(Q(2,5),qa(x,qn(Q(40000))))),
  (p,x)=>qf(x)<=40000?[[qm(x,Q(1,5)),'the first slice is taxed at 20% too'],[qm(Q(2,5),qa(x,qn(Q(10000)))),'the top rate is used on the slice above 10,000'],[qa(x,qn(Q(10000))),'the slice above 10,000 is given, not its tax']]
    :[[qm(x,Q(2,5)),'the whole income is taxed at the top rate'],[qm(Q(2,5),qa(x,qn(Q(40000)))),'the lower slices are forgotten'],[qm(Q(1,5),qa(x,qn(Q(10000)))),'every unit above 10,000 is taxed at 20%']]);
/* pairing: a one-earner couple taxed on half its pooled income, twice over */
T('9·econ8.pool','9·econ8','dollars a year','dollars a year','the pairing technique',
  (q,c)=>q.v.q===1&&q.v.p>20000&&q.v.p<=60000&&q.v.p%2===0?{}:null,
  ()=>'that is a couple’s pooled income, all earned by one of them; each couple is taxed on half its pooled income, twice over, under a tax of nothing on the first 10,000, 20% from 10,000 to 40,000 and 40% above: find the couple’s tax in dollars a year',
  (p,x)=>{ const h=qd(x,Q(2)), t=qf(h)<=40000?qm(Q(1,5),qa(h,qn(Q(10000)))):qa(Q(6000),qm(Q(2,5),qa(h,qn(Q(40000))))); return qm(t,Q(2)); },
  (p,x)=>{ const T=v=>qf(v)<=10000?Q(0):qf(v)<=40000?qm(Q(1,5),qa(v,qn(Q(10000)))):qa(Q(6000),qm(Q(2,5),qa(v,qn(Q(40000))))), h=qd(x,Q(2));
    return [[T(x),'the whole pooled income is taxed once, as if one person earned it'],[T(h),'the tax on half is not doubled'],[qm(Q(1,5),x),'the pooled income is taxed at 20% throughout']]; });
/* falling-slices: a sale in thousands to its fee in thousands */
T('9·econ8.fee','9·econ8','thousand dollars','thousand dollars','the falling-slices technique',
  (q,c)=>q.v.q===1&&q.v.p>1000&&q.v.p<=20000?{}:null,
  ()=>'that is the price a business sells for; the agent’s fee is 5% of the first million, 4% of the second, 3% of the third, 2% of the fourth and 1% of everything after: find the fee in thousands of dollars',
  (p,x)=>{ let left=qf(x), t=Q(0); [5,4,3,2].forEach(r=>{ const s=Math.min(left,1000); if(s>0) t=qa(t,qm(Q(s),Q(r,100))); left-=s; }); if(left>0) t=qa(t,qm(Q(left),Q(1,100))); return t; },
  (p,x)=>{ const v=qf(x), last=v<=1000?5:v<=2000?4:v<=3000?3:v<=4000?2:1; let left=v, up=Q(0); [1,2,3,4].forEach(r=>{ const s=Math.min(left,1000); if(s>0) up=qa(up,qm(Q(s),Q(r,100))); left-=s; }); if(left>0) up=qa(up,qm(Q(left),Q(5,100)));
    return [[qm(x,Q(5,100)),'the first slice’s 5% is used on the whole price'],[qm(x,Q(last,100)),'the rate of the last slice is used on the whole price, as a tier on the whole amount'],[up,'the slices are taken with the rates in the wrong order, 1% first']]; });
/* overtime: hours to a week's pay, time and a half past 40 */
T('9·econ8.overtime','9·econ8','hours','dollars','the overtime technique',
  (q,c)=>{ const v=qf(q.v); if(q.v.q>4) return null; const L=v>40&&v<=70?40:v>8&&v<=16?8:null; return L?{L,r:pk([12,15,20,24])}:null; },
  p=>'that is '+(p.L===40?'a week’s hours on a timesheet':'one day’s hours, paid, as a case, with a limit of 8 a day')+'; the pay is '+p.r+' dollars an hour, with hours past '+p.L+' paid at time and a half: find the pay in dollars',
  (p,x)=>qa(Q(p.L*p.r),qm(qa(x,qn(Q(p.L))),Q(3*p.r,2))),
  (p,x)=>[[qm(x,Q(p.r)),'the overtime is paid at the plain rate'],[qm(x,Q(3*p.r,2)),'every hour is paid at time and a half'],[qa(Q(p.L*p.r),qm(qa(x,qn(Q(p.L))),Q(p.r,2))),'only the half is paid for the hours past '+p.L+', as on a salary']]);
/* overtime: a fixed salary, each hour past 40 adding half the salary over the hours */
T('9·econ8.salary','9·econ8','hours','dollars','the overtime technique',
  (q,c)=>{ const v=qf(q.v); if(q.v.q!==1||v<=40||v>72) return null; const r=qd(Q(900),q.v); return nice(qm(r,Q(1,2)))?{}:null; },
  ()=>'that is a week’s hours worked on a fixed weekly salary of 900 dollars; the hourly rate is the salary over the hours, and each hour past 40 adds half that rate: find the week’s pay in dollars',
  (p,x)=>qa(Q(900),qm(qa(x,qn(Q(40))),qd(Q(450),x))),
  (p,x)=>[[qa(Q(900),qm(qa(x,qn(Q(40))),qd(Q(1350),x))),'time and a half is paid on top of the salary'],[qa(Q(900),qm(qa(x,qn(Q(40))),Q(45,4))),'the hourly rate is taken over 40 hours, not the hours worked'],[Q(900),'the salary is taken to cover every hour with nothing more']]);
//@src
S('9·econ8.s_house','9·econ8','thousand dollars','a house valued for tax, or a firm sold',()=>{ const w=pk(WHO); if(pk([0,1])){ const n=pk([120,160,200,240,300,360,400]); return {v:Q(n),story:w+'’s house at '+AT()+' is valued for tax at '+n+' thousand dollars.'}; }
  const n=pk([1500,2500,3500,4500,6000]); return {v:Q(n),story:'A business at '+AT()+' that '+w+' has built up sells for '+n.toLocaleString('en-US')+' thousand dollars.'}; });
S('9·econ8.s_sheet','9·econ8','hours','a week’s timesheet',()=>{ const n=pk([42,44,45,46,48,50,55,60]), w=pk(WHO); return {v:Q(n),story:w+'’s timesheet at '+AT()+' shows '+n+' hours this week.'}; });
//@rg
/* peak-rate: the tax raised at each rate, from the page's table */
K({id:'9·econ8.peak',step:'9·econ8',title:'the rate that raises most',make(){
  const R=[[0,1000,0],[10,900,90],[20,780,156],[30,620,186],[40,440,176],[50,240,120]], peak=R[3];
  const bins=R.map(([r,,t])=>[r-4,r+4,t]);
  const fig=plot({x:[-5,55],y:[0,200],sx:10,sy:50,xl:'rate, percent',yl:'tax raised, thousands',parts:[{t:'bars',bins}]},'the tax raised against the rate charged');
  if(pk([0,1])){ const c=pk(R.slice(1)), right=String(c[2]), o=four(right,[String(c[1]),String(c[0]*10),String(R[R.indexOf(c)===5?4:R.indexOf(c)+1][2])]); if(!o) return null;
    return card(this,{ix:'at'+c[0],fig,ask:'A town studies a tax on hotel stays. The bars give the tax raised, in thousands, at each rate. How many thousand does a rate of '+c[0]+'% raise?',right,opts:o,
      why:'Peak-rate technique: tax raised is the rate times the spending left to tax; at '+c[0]+'% the spending is '+c[1]+' thousand, and '+c[0]+'% of it is '+right+' thousand. '+c[1]+' is the spending, not the tax, and '+(c[0]*10)+' is '+c[0]+'% of the 1,000 thousand spent when there is no tax, as if spending did not shrink.'}); }
  const right='30%', o=four(right,['50%','40%','20%','0%']); if(!o) return null;
  return card(this,{ix:'peak',fig,ask:'A town studies a tax on hotel stays. The bars give the tax raised, in thousands, at each rate. Of these rates, which raises the most?',right,opts:o,
    why:'Peak-rate technique: at 0% nothing is raised, and as the rate climbs the spending taxed shrinks; the bars rise to 186 thousand at 30% and fall after, so a higher rate past it raises less. The highest rate on the chart is not the one that raises most.'}); }});
