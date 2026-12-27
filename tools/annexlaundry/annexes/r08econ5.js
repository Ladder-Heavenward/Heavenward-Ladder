/* 8·econ5 What Can Ratios Read From a Company’s Accounts? (economics, rung 8). Techniques: three-way split, cash-clock, funds-needed,
   steady-growth, checklist, weighted-score, surprise, ranking, smoothed-ratio, capital. Money on the page is in thousands with no unit;
   thousand dollars is the web's unit for it. Numbers only from the page: margin 5%, turnover 2, stretch 2.5 (and the jeweller's 25%,
   0.5, 2); days = line ÷ yearly flow × 365, customers by sales, stock by cost of goods sold (730 and 365); owned 60% and self-growing
   owed 10% of sales, margin 5%, 40% kept, sales 1,000 to 1,200; share kept 1/2 of a 20% return; nine tests; weights 1.2, 1.4, 0.6;
   surprise = (reported − mean) ÷ spread; profit less cash over average owned (20 of 400); price over ten-year profit 25, yield 4%;
   weights 35% home loans, 100% loans to firms, floor 8% (18% for the largest banks). Other turnovers, flows and spreads are stated cases.
   No link: the ranking technique adds two ranks within a list of firms, an order, not an amount carried from one figure. */
//@nl
const W_r08econ5=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isFinite(v)&&v>0?Q(v):null):v; if(!q||!(q.p>0)||q.p>999||q.q>12||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
/* checklist: nine yes-or-no tests, one point for each yes */
nl('8·econ5.tests',{cite:'the checklist technique',mk:()=>({}),
  say:(p,x,nm)=>'a firm’s accounts are put to nine yes-or-no tests, this year against last, one point for each yes, and '+nm+' of the tests come out no; give its score',
  f:x=>{ const n=wh(x); return n&&n>=1&&n<=8?Q(9-n):null; },
  w:x=>{ const n=wh(x); return W_r08econ5(Q(9-n),[['the noes are scored, not the yeses',n],['a no is taken to cost a point from the nine',9-2*n],['the score is taken out of ten tests',10-n],['the score is written as a share of the nine',Q(9-n,9)]]); },
  ln:(x,p,r)=>'score = 9 − '+qs(x)+' = '+r});
/* weighted-score: a ratio times its fixed weight is its part of the score */
nl('8·econ5.weight',{cite:'the weighted-score technique',mk:()=>pick([{r:'money tied up in trade over owned',k:Q(6,5)},{r:'kept profit over owned',k:Q(7,5)},{r:'shares at market price over owed',k:Q(3,5)}]),
  say:(p,x,nm)=>'a fixed score multiplies each ratio of a borrower’s accounts by a set weight and adds; its ratio of '+p.r+' is '+nm+', and that ratio’s weight is '+qs(p.k)+'; give that ratio’s part of the score',
  f:(x,p)=>{ if(!qpos(x)||qlt(Q(5),x)) return null; const v=qm(x,p.k); return v.q<=12&&v.p<=999?v:null; },
  w:(x,p)=>W_r08econ5(qm(x,p.k),[['the ratio is divided by the weight',qd(x,p.k)],['the weight is given without the ratio',p.k],['the weight is added to the ratio',qa(x,p.k)],['the ratio is given without its weight',x]]),
  ln:(x,p,r)=>qs(p.k)+' × '+qs(x)+' = '+r});
/* surprise: the reported profit a share less the mean forecast, over the forecasts' spread */
nl('8·econ5.surprise',{cite:'the surprise technique',mk:()=>({s:pick([2,4,5,10])}),
  say:(p,x,nm)=>'a firm reports a profit a share '+nm+' cents above the mean of the analysts’ forecasts, and the forecasts spread '+p.s+' cents about their mean; give the surprise on a common scale',
  f:(x,p)=>{ const n=wh(x); if(!n||n<1||n>99) return null; const v=Q(n,p.s); return v.q<=12?v:null; },
  w:(x,p)=>{ const n=wh(x); return W_r08econ5(Q(n,p.s),[['the gap is not put over the spread',n],['the gap is multiplied by the spread',n*p.s],['the spread is put over the gap',Q(p.s,n)],['the gap is put over the spread squared',Q(n,p.s*p.s)]]); },
  ln:(x,p,r)=>'surprise = '+qs(x)+' ÷ '+p.s+' = '+r});
/* smoothed-ratio: price over ten years' mean profit, turned upside down as a yield in percent */
nl('8·econ5.yield',{cite:'the smoothed-ratio technique',mk:()=>({}),
  say:(p,x,nm)=>'a share market’s price is '+nm+' times the mean of ten years of its profits, each raised to today’s prices; give the smoothed profit yield in percent',
  f:x=>{ if(!qpos(x)||qlt(x,Q(2))||qlt(Q(100),x)) return null; const v=qd(Q(100),x); return v.q<=12&&v.p<=999?v:null; },
  w:x=>W_r08econ5(qd(Q(100),x),[['the ratio itself is read as the yield',x],['the upside-down is not made a percent',qd(Q(1),x)],['the ratio is made a percent, not turned upside down',qd(x,Q(100))],['the ratio is taken off 100',qlt(x,Q(100))?qsub(Q(100),x):null]]),
  ln:(x,p,r)=>'yield = 100 ÷ '+qs(x)+' = '+r+'%'});
sd('8·econ5.counts','8·econ5','tests failed, ratios and cents',()=>pick([pick([1,2,3,4,5]),pick([Q(1,2),1,2,Q(3,2),3]),pick([10,20,25,40,50]),pick([4,8,10,12,20])]));
//@st
const V_r08econ5=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!v||!(v.p>0)||v.p>99999||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
const sub_r08econ5=(a,b)=>qa(a,qn(b)), pc_r08econ5=k=>{ const v=qm(k,Q(100)); return String(v.p/v.q)+'%'; }, qlt_r08econ5=(a,b)=>a.p*b.q<b.p*a.q;
/* three-way split: the owner's part to the year's profit, by margin × turnover × stretch */
T('8·econ5.split','8·econ5','thousand dollars','thousand dollars','the three-way split technique',
  q=>{ if(!(q.v.p>0)) return null; const c=pk([[Q(1,20),Q(2),Q(5,2)],[Q(1,4),Q(1,2),Q(2)],[Q(1,10),Q(3,2),Q(2)],[Q(1,25),Q(3),Q(2)],[Q(1,20),Q(3),Q(2)]].filter(([m,t,s])=>nice(qm(q.v,qm(m,qm(t,s)))))); return c?{m:c[0],t:c[1],s:c[2]}:null; },
  p=>'that is a firm’s owner’s part, its stake plus kept profit; its margin, profit over sales, is '+pc_r08econ5(p.m)+', its turnover, sales over owned, is '+qs(p.t)+', and its stretch, owned over the owner’s part, is '+qs(p.s)+'; the return on the owner’s part is the three multiplied: find the year’s profit, in thousand dollars',
  (p,x)=>qm(x,qm(p.m,qm(p.t,p.s))),
  (p,x)=>V_r08econ5(qm(x,qm(p.m,qm(p.t,p.s))),[[qm(x,qm(p.m,p.t)),'the stretch is left out, as if the owner had put in all that is owned'],[qm(x,p.m),'the margin is taken on the owner’s part, not on sales'],[qm(x,qm(p.t,p.s)),'the margin is left out, so sales are given'],[qm(x,qa(p.m,qa(p.t,p.s))),'the three ratios are added, not multiplied']]));
/* cash-clock: a line of the owned list to days, over its own yearly flow, times 365 */
T('8·econ5.days','8·econ5','thousand dollars','days','the cash-clock technique',
  q=>{ if(!(q.v.p>0)) return null; const c=pk([].concat(...[[730,365],[1460,730],[1095,730],[365,292]].map(([S,C])=>[[0,S,C],[1,S,C]])).filter(([l,S,C])=>{ const v=qd(qm(q.v,Q(365)),Q(l?C:S)); return v.q===1&&v.p>=1&&v.p<=300; })); return c?{l:c[0],S:c[1],C:c[2]}:null; },
  p=>'that is '+(p.l?'the stock a firm holds':'what a firm’s customers owe it')+'; it sells '+p.S.toLocaleString('en-US')+' thousand dollars a year, and the goods it sold cost '+p.C+' thousand; a line becomes days when it is divided by its own yearly flow and multiplied by the 365 days of a year: find the days '+(p.l?'goods sit in stock':'customers take to pay'),
  (p,x)=>qd(qm(x,Q(365)),Q(p.l?p.C:p.S)),
  (p,x)=>V_r08econ5(qd(qm(x,Q(365)),Q(p.l?p.C:p.S)),[[qd(qm(x,Q(365)),Q(p.l?p.S:p.C)),p.l?'the stock is divided by sales, not by the cost of goods sold':'what customers owe is divided by the cost of goods sold, not by sales'],[qd(qm(Q(p.l?p.C:p.S),Q(365)),x),'the line and its flow are turned upside down'],[qd(qm(x,Q(360)),Q(p.l?p.C:p.S)),'a year is taken as 360 days'],[qd(qm(x,Q(12)),Q(p.l?p.C:p.S)),'the flow is cut into months, not days']]));
/* funds-needed: a rise in sales to what must be borrowed or raised as new stake */
T('8·econ5.funds','8·econ5','thousand dollars','thousand dollars','the funds-needed technique',
  (q,c)=>{ if(!(q.v.p>0)) return null; const S=pk([500,1000,2000,1500].filter(S=>{ const v=sub_r08econ5(qm(q.v,Q(1,2)),qm(qa(Q(S),q.v),Q(1,50))); return v.p>0&&nice(v); })); return S?{S}:null; },
  p=>'that is how much a firm expects its sales to rise next year from '+p.S.toLocaleString('en-US')+' thousand dollars this year; its owned lines run at 60% of sales, the owed lines that grow by themselves at 10%, its margin is 5% and it keeps 40% of profit: find what it must borrow or raise as new stake, in thousand dollars',
  (p,x)=>sub_r08econ5(qm(x,Q(1,2)),qm(qa(Q(p.S),x),Q(1,50))),
  (p,x)=>V_r08econ5(sub_r08econ5(qm(x,Q(1,2)),qm(qa(Q(p.S),x),Q(1,50))),[[qm(x,Q(3,5)),'only the owned share of the rise is counted'],[qm(x,Q(1,2)),'the profit kept next year is forgotten'],[sub_r08econ5(qm(x,Q(1,2)),Q(p.S,50)),'the profit kept is taken on this year’s sales, not next year’s'],[sub_r08econ5(qm(x,Q(3,5)),qm(qa(Q(p.S),x),Q(1,50))),'the owed lines that grow by themselves are forgotten']]),{par:1});
/* steady-growth: the return on the owner's part to the growth without new stake, times the share kept */
T('8·econ5.grow','8·econ5','percent','percent','the steady-growth technique',
  q=>{ if(!(q.v.p>0)||q.v.p>100*q.v.q) return null; const k=pk([Q(1,2),Q(2,5),Q(3,5),Q(1,4),Q(3,4)].filter(k=>nice(qm(q.v,k)))); return k?{k}:null; },
  p=>'that is a firm’s return on its owner’s part at the start of a year; it raises no new stake, keeps its margin, turnover and stretch fixed, and keeps '+pc_r08econ5(p.k)+' of each year’s profit: find how fast its sales can grow, in percent',
  (p,x)=>qm(x,p.k),
  (p,x)=>V_r08econ5(qm(x,p.k),[[x,'the return is taken as the growth, as if all profit were kept'],[qm(x,qa(Q(1),qn(p.k))),'the share paid out is used, not the share kept'],[qd(x,p.k),'the return is divided by the share kept']]));
/* surprise: profit not backed by cash over average owned, in percent */
T('8·econ5.accrual','8·econ5','thousand dollars','percent','the surprise technique',
  (q,c)=>{ if(!(q.v.p>0)) return null; const O=pk([200,250,400,500,1000].filter(O=>{ const v=qd(qm(q.v,Q(100)),Q(O)); return nice(v)&&qlt_r08econ5(v,Q(100)); })); return O?{O}:null; },
  p=>'that is a year’s profit less its cash from trading, the part not yet come in as cash, and the firm owned '+p.O.toLocaleString('en-US')+' thousand dollars on average over the year; its share not backed by cash is that part over average owned: find it in percent',
  (p,x)=>qd(qm(x,Q(100)),Q(p.O)),
  (p,x)=>V_r08econ5(qd(qm(x,Q(100)),Q(p.O)),[[qd(Q(100*p.O),x),'the average owned is put over the part not backed by cash'],[x,'the part not backed by cash is read as the percent'],[qd(x,Q(p.O)),'the share is left as a share and called a percent']]));
/* capital: a holding to the least capital it needs, its weight times the 8% floor; the kind of holding rides as q.sub */
T('8·econ5.capital','8·econ5','thousand dollars','thousand dollars','the capital technique',
  (q,c)=>{ if(!(q.v.p>0)) return null; const L=[['home loans',Q(7,20),'35%'],['loans to firms',Q(1),'100%']]; const m=q.sub?L.find(a=>a[0]===q.sub):pk(L.filter(a=>nice(qm(q.v,qm(a[1],Q(2,25)))))); if(!m||!nice(qm(q.v,qm(m[1],Q(2,25))))) return null; return {sub:m[0],k:m[1],w:m[2],dealt:!q.sub}; },
  p=>'that is what a bank holds in '+p.sub+'; the rules weight '+p.sub+' at '+p.w+', and the bank’s capital must stay at least 8% of its weighted holdings: find the least capital this holding needs, in thousand dollars',
  (p,x)=>qm(x,qm(p.k,Q(2,25))),
  (p,x)=>V_r08econ5(qm(x,qm(p.k,Q(2,25))),[[qm(x,Q(2,25)),'the weight is left out, as if capital were set against all holdings alike'],[qm(x,p.k),'the floor is left out, so the weighted holding is given'],[qm(x,qm(p.k,Q(9,50))),'the 18% floor of the largest banks is used']]));
//@src
S('8·econ5.s_part','8·econ5','thousand dollars','a shop’s owner’s part',()=>{ const n=pk([100,200,250,400,500]), w=pk(WHO); return {v:Q(n),story:w+' reads the owned list of a hardware shop at '+AT()+': the owner’s part is '+n+' thousand dollars.'}; });
S('8·econ5.s_owed','8·econ5','thousand dollars','what customers owe a workshop',()=>{ const n=pk([40,60,80,100,120]), w=pk(WHO); return {v:Q(n),story:w+' looks over a furniture workshop’s books at '+AT()+': its customers owe it '+n+' thousand dollars.'}; });
