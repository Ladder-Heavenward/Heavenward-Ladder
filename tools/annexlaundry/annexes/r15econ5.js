/* 15·econ5 What Is a Company Worth? (economics, rung 15). Techniques: growing-forever, free-cash, same-pie, tax-saving, surplus,
   books-plus-surplus, chance-weighted, buyout, index-copy. Numbers only from the page: a payment next year of 2 growing 3% at a rate
   wanted of 8% is worth 2/(0.08 − 0.03) = 40; profit 100 taxed at 25%, wear 20, machines 30, stock and bills 5 give 60; with no tax a
   firm earning 100 is worth 1,000 at 10%, and owners who borrow at 5% get 10% + (10% − 5%) × loan over own part (15% at 500 to 500);
   a loan held forever saves the tax rate times the loan (0.25 × 500 = 125); capital charged at 9% (1,000 charged 90 a year); cases of
   30, 8 and 1 million at chances 0.3, 0.5 and 0.2 average 13.2; a loan row 300 + 6% − 50 = 268.
   Other payments, rates and loans are cases.
   No link: books-plus-surplus (a check that two sums agree, it moves no amount the others do not) and index-copy (needs four
   years of 8% growth on running payments, no small exact case). */
//@nl
const W3_r15econ5=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isInteger(v)&&v>0?Q(v):null):v; if(!q||!(q.p>0)||q.p>999||q.q>12||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
/* same-pie: the owners' rate after borrowing, the no-loan rate plus its gap over the loan rate times loan over own part */
nl('15·econ5.owners',{cite:'the same-pie technique',mk:()=>pick([{u:10,b:5},{u:12,b:6},{u:8,b:4},{u:9,b:5},{u:10,b:6}]),
  say:(p,x,nm)=>'with no tax, a firm with no loans would give its owners '+p.u+'% a year; it borrows at '+p.b+'%, and its loans are '+nm+' times its owners’ part; give the owners’ rate now, in percent',
  f:(x,p)=>qpos(x)?qa(Q(p.u),qm(Q(p.u-p.b),x)):null,
  w:(x,p)=>W3_r15econ5(qa(Q(p.u),qm(Q(p.u-p.b),x)),[['the owners’ rate is taken not to change',Q(p.u)],['the no-loan rate is left off',qm(Q(p.u-p.b),x)],['the whole no-loan rate, not its gap over the loan rate, is multiplied',qa(Q(p.u),qm(Q(p.u),x))]]),
  ln:(x,p,r)=>p.u+' + ('+p.u+' − '+p.b+') × '+qs(x)+' = '+r});
/* chance-weighted: three cases weighed by their chances */
nl('15·econ5.cases',{cite:'the chance-weighted technique',mk:()=>({}),
  say:(p,x,nm)=>'in five years a young firm will be worth '+nm+' million dollars if it succeeds, 8 million if it muddles along and 1 million if it fails, with chances 0.3, 0.5 and 0.2; give its average worth then, in millions of dollars',
  f:x=>qpos(x)?qa(qm(x,Q(3,10)),Q(21,5)):null,
  w:x=>W3_r15econ5(qa(qm(x,Q(3,10)),Q(21,5)),[['the best case is taken as the worth',x],['the three cases are averaged as if equally likely',qd(qa(x,Q(9)),Q(3))],['the failing case is left out',qa(qm(x,Q(3,10)),Q(4))]]),
  ln:(x,p,r)=>'0.3 × '+qs(x)+' + 0.5 × 8 + 0.2 × 1 = '+r});
/* buyout: one row of the loan table, the balance plus a year's interest less the year's cash */
nl('15·econ5.row',{cite:'the buyout technique',mk:()=>pick([{i:6,c:50},{i:5,c:40},{i:4,c:30},{i:10,c:20}]),
  say:(p,x,nm)=>'a fund owes '+nm+' million dollars for a firm it bought, at '+p.i+'% a year, and all the firm’s '+p.c+' million of cash after interest pays the loan down; give the loan after one year, in millions of dollars',
  f:(x,p)=>{ if(!qpos(x)) return null; const r=qsub(qm(x,Q(100+p.i,100)),Q(p.c)); return qpos(r)?r:null; },
  w:(x,p)=>W3_r15econ5(qsub(qm(x,Q(100+p.i,100)),Q(p.c)),[['the year’s interest is left out',qsub(x,Q(p.c))],['the cash is not taken off',qm(x,Q(100+p.i,100))],['the interest is taken off with the cash',qsub(qm(x,Q(100-p.i,100)),Q(p.c))]]),
  ln:(x,p,r)=>qs(x)+' + '+p.i+'% of it − '+p.c+' = '+r});
sd('15·econ5.amounts','15·econ5','loans, ratios and cases',()=>pick([1,2,Q(1,2),3,10,20,30,40,50,100,200,300,500]));
//@st
const OK_r15econ5=v=>{ if(!v||!(v.p>0)||!(v.q>=1)||v.p/v.q<1||v.p/v.q>99999) return false; let t=v,k=0; while(t.q!==1&&k<4){ t=qm(t,Q(10)); k++; } return t.q===1&&String(t.p).replace(/0+$/,'').length<=4; };
const V3_r15econ5=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!OK_r15econ5(v)||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
const SUB_r15econ5=(a,b)=>qa(a,qn(b));
/* growing-forever: next year's payment to the worth today, payment over (rate wanted − growth) */
T('15·econ5.forever','15·econ5','dollars','dollars','the growing-forever technique',
  (q,c)=>{ const z=pk([[8,3],[10,5],[9,3],[12,2],[7,2],[11,1],[9,4]].filter(([r,g])=>OK_r15econ5(qm(q.v,Q(100,r-g))))); return z?{r:z[0],g:z[1]}:null; },
  p=>'that is what a share will pay next year, and the payment is expected to grow '+p.g+'% a year forever, while its buyer wants '+p.r+'% a year: find what the share is worth today, in dollars',
  (p,x)=>qm(x,Q(100,p.r-p.g)),
  (p,x)=>V3_r15econ5(qm(x,Q(100,p.r-p.g)),[[qm(x,Q(100,p.r)),'the growth is left out'],[qm(x,Q(100,p.r+p.g)),'the growth is added to the rate instead of taken off'],[qm(x,Q(100+p.g,p.r-p.g)),'the payment is grown a year before dividing, though it is already next year’s'],[qm(x,Q(p.r-p.g,100)),'the payment is multiplied by the gap instead of divided']]));
/* free-cash: profit on operations to the cash for all funders */
T('15·econ5.cash','15·econ5','dollars','dollars','the free-cash technique',
  (q,c)=>{ const t=pk([25,20,30].filter(t=>{ const W=qm(q.v,Q(1,5)), M=qm(q.v,Q(3,10)), K=qm(q.v,Q(1,20)); return [W,M,K].every(v=>v.q===1)&&qf(q.v)<=60000&&OK_r15econ5(qa(SUB_r15econ5(SUB_r15econ5(qa(qm(q.v,Q(100-t,100)),W),M),K),Q(0))); })); if(!t) return null; return {t,W:qm(q.v,Q(1,5)).p,M:qm(q.v,Q(3,10)).p,K:qm(q.v,Q(1,20)).p}; },
  p=>'that is a firm’s operating profit for a year, taxed at '+p.t+'%; it sets aside '+p.W.toLocaleString('en-US')+' dollars for wear on its machines (not cash leaving), spends '+p.M.toLocaleString('en-US')+' dollars on new machines and ties up '+p.K.toLocaleString('en-US')+' dollars more in stock and unpaid bills: find the year’s cash for all its funders, in dollars',
  (p,x)=>SUB_r15econ5(SUB_r15econ5(qa(qm(x,Q(100-p.t,100)),Q(p.W)),Q(p.M)),Q(p.K)),
  (p,x)=>V3_r15econ5(SUB_r15econ5(SUB_r15econ5(qa(qm(x,Q(100-p.t,100)),Q(p.W)),Q(p.M)),Q(p.K)),[[SUB_r15econ5(SUB_r15econ5(SUB_r15econ5(qm(x,Q(100-p.t,100)),Q(p.W)),Q(p.M)),Q(p.K)),'the wear set aside is taken off as if it were cash leaving'],[SUB_r15econ5(SUB_r15econ5(qa(x,Q(p.W)),Q(p.M)),Q(p.K)),'the tax is forgotten'],[SUB_r15econ5(qa(qm(x,Q(100-p.t,100)),Q(p.W)),Q(p.M)),'the money tied up in stock and bills is left out']]));
/* tax-saving: a loan held forever to the worth now of its tax savings, the tax rate times the loan */
T('15·econ5.shield','15·econ5','dollars','dollars','the tax-saving technique',
  (q,c)=>{ const z=pk([[25,5],[20,5],[30,4],[25,6],[20,8]].filter(([t,b])=>OK_r15econ5(qm(q.v,Q(t,100)))&&OK_r15econ5(qm(q.v,Q(t*b,10000))))); return z?{t:z[0],b:z[1]}:null; },
  p=>'that is a loan a firm keeps forever at '+p.b+'% a year, the interest paid before a tax of '+p.t+'% on profit, so each year’s saving is as safe as the loan: find what the savings are worth today, in dollars',
  (p,x)=>qm(x,Q(p.t,100)),
  (p,x)=>V3_r15econ5(qm(x,Q(p.t,100)),[[qm(x,Q(p.t*p.b,10000)),'one year’s saving is given, not all of them counted now'],[qm(x,Q(p.b,100)),'the year’s interest is given'],[qm(x,Q(100-p.t,100)),'the loan less its tax is taken'],[x,'the whole loan is taken as saved']]));
/* surplus: the capital a firm uses to the yearly charge for it */
T('15·econ5.charge','15·econ5','dollars','dollars a year','the surplus technique',
  q=>{ const r=pk([8,9,10,12,6].filter(r=>OK_r15econ5(qm(q.v,Q(r,100))))); return r?{r}:null; },
  p=>'that is the capital a shop uses, and money like it could earn '+p.r+'% a year elsewhere, so the shop is charged that much a year for its capital: find the yearly charge in dollars',
  (p,x)=>qm(x,Q(p.r,100)),
  (p,x)=>V3_r15econ5(qm(x,Q(p.r,100)),[[qm(x,Q(p.r,1200)),'the charge is taken for a month'],[qd(x,Q(10)),'the charge is taken as a tenth of the capital whatever the rate'],[qm(x,Q(100-p.r,100)),'the capital less the rate is taken'],[qm(x,Q(p.r,1000)),'the percent is moved one place too far']]));
//@src
S('15·econ5.s_div','15·econ5','dollars','a share’s next payment',()=>{ const n=pk([1,2,3,4,5,6]), w=pk(WHO); return {v:Q(n),story:w+' reads at '+AT()+' that a share of a water company will pay '+n+' dollar'+(n===1?'':'s')+' next year.'}; });
S('15·econ5.s_cap','15·econ5','dollars','a shop’s capital',()=>{ const n=pk([1000,2000,5000,10000,20000,40000]), w=pk(WHO); return {v:Q(n),story:w+' has '+n.toLocaleString('en-US')+' dollars of capital tied up in a shop at '+AT()+'.'}; });
