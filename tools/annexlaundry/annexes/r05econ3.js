/* 5·econ3 How Do the Books Always Balance? (economics, rung 5). Techniques: two-entry, day-book, fixed-float, matching, difference,
   earned-basis, three-lists, whole-week, separate-pots, group, two-roads. Money on the page has no unit; dollars is the web's unit for it.
   Numbers only from the page: 600 + 200 = 300 + 500; a float of 100 less 12, 7 and 25; the bank's 1,105 plus 90 less 180; a difference
   of 54 = 9 · 6, half a difference for an entry on the wrong side; insurance of 120 for three months, 40 a month; 460 − 300 − 80 = 80;
   4 + 4 + 5 = 13 weeks a quarter; a roof budget of 2,000 less 400 spent and 900 promised; 80% held, outsiders 20% of 400 = 80;
   held 900 less owed 750 = 150. Other floats, gaps and holdings are stated cases.
   No link: the day-book technique (copying entries, a check that agrees or not) moves no amount; its sum is the two-entry link's. */
//@nl
const W_r05econ3=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isInteger(v)&&v>0?Q(v):null):v; if(!q||!(q.p>0)||q.p>999||q.q>12||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
/* two-entry: owned = owed + kept, so kept = owned − owed */
nl('5·econ3.kept',{cite:'the two-entry technique',mk:()=>({o:pick([100,200,300])}),
  say:(p,x,nm)=>'a shop’s books list '+nm+' dollars owned and '+p.o+' dollars owed; by the owned-and-owed line, give what the owner has kept in the shop, in dollars',
  f:(x,p)=>{ const n=wh(x); return n!==null&&n>p.o&&n<=999?Q(n-p.o):null; },
  w:(x,p)=>{ const n=wh(x); return W_r05econ3(Q(n-p.o),[['what is owed is added to what is owned',n+p.o],['what is owned is taken as what is kept',n],['what is owed is taken as what is kept',p.o],['what is owed is taken off twice',n-2*p.o],['what is owned is halved',n%2===0?n/2:null]]); },
  ln:(x,p,r)=>'kept = owned − owed = '+qs(x)+' − '+p.o+' = '+r});
/* difference: an entry copied to the wrong side counts twice, so it is half the difference */
nl('5·econ3.side',{cite:'the difference technique',mk:()=>({}),
  say:(p,x,nm)=>'a totals check does not agree, its columns '+nm+' dollars apart, and the slip is one entry copied to the wrong side; give the size of that entry',
  f:x=>{ const n=wh(x); return n!==null&&n>=2&&n%2===0&&n<=999?Q(n/2):null; },
  w:x=>{ const n=wh(x); return W_r05econ3(Q(n/2),[['the entry is taken to be copied to one side only',n],['the difference is doubled, not halved',2*n],['the difference is read as two digits swapped, divided by 9',n%9===0?n/9:null],['the difference is shared among the two columns and one side again',n%3===0?n/3:null],['the difference is halved twice, once for each column',n%4===0?n/4:null],['half the difference is added to it, not taken as the entry',3*n/2]]); },
  ln:(x,p,r)=>qs(x)+' ÷ 2 = '+r});
/* difference: a difference that 9 divides may be two digits swapped, differing by the difference over 9 */
nl('5·econ3.nines',{cite:'the difference technique',mk:()=>({}),
  say:(p,x,nm)=>'a totals check is '+nm+' dollars out, and the slip is a two-digit figure copied with its digits swapped; give how far apart its two digits are',
  f:x=>{ const n=wh(x); return n!==null&&n>=9&&n<=81&&n%9===0?Q(n/9):null; },
  w:x=>{ const n=wh(x); return W_r05econ3(Q(n/9),[['the difference is halved, as for an entry on the wrong side',n%2===0?n/2:null],['the difference is divided by 10, as for a figure moved one place',n%10===0?n/10:null],['9 is taken away, not divided',n-9],['the difference is divided by 11, the sum of the two places',n%11===0?n/11:null],['the difference itself is taken as the gap',n],['the quotient is doubled, as for two digits',2*n/9]]); },
  ln:(x,p,r)=>qs(x)+' = 9 · (a − b), so a − b = '+qs(x)+' ÷ 9 = '+r});
/* whole-week: each quarter cut 4, 4, 5 weeks */
nl('5·econ3.weeks',{cite:'the whole-week technique',mk:()=>({}),
  say:(p,x,nm)=>'a shop cuts each quarter of its year into whole weeks, four, four and five; give the weeks in '+nm+' quarters',
  f:x=>{ const n=wh(x); return n!==null&&n>=1&&n<=40?Q(13*n):null; },
  w:x=>{ const n=wh(x); return W_r05econ3(Q(13*n),[['each quarter is taken as three months of four weeks',12*n],['one four-week period of each quarter is forgotten',9*n],['each quarter is taken as one four-week month',4*n]]); },
  ln:(x,p,r)=>qs(x)+' · (4 + 4 + 5) = '+r});
sd('5·econ3.counts','5·econ3','differences in a totals check, quarters and dollars owned',()=>pick([pick([18,36,54,72]),pick([1,2,3,4]),pick([600,800,500])]));
//@st
const V_r05econ3=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!v||!(v.p>0)||v.p>99999||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
const sub_r05econ3=(a,b)=>qa(a,qn(b)), qsub_r05econ3=h=>qa(Q(1),qn(h));
/* fixed-float: dollars paid out of a cash box against slips to the cash left in it */
T('5·econ3.float','5·econ3','dollars','dollars','the fixed-float technique',
  (q,c)=>{ const F=pk([100,200,500].filter(F=>qf(q.v)<F&&q.v.p>0)); return F?{F}:null; },
  p=>'that is what has been paid out of a cash box kept at a fixed float of '+p.F+' dollars, each payment against a slip: find the cash left in the box, in dollars',
  (p,x)=>sub_r05econ3(Q(p.F),x),
  (p,x)=>V_r05econ3(sub_r05econ3(Q(p.F),x),[[qa(Q(p.F),x),'the slips are added to the float'],[x,'the slips are given, not the cash'],[Q(p.F),'the box is taken to hold its float whatever is paid out'],[sub_r05econ3(Q(p.F),qm(x,Q(2))),'each payment is taken off twice, once for the cash and once for the slip']]),{par:1});
/* matching: the bank's figure to the true balance, adding what it has not yet received and taking away what it has not yet paid */
T('5·econ3.match','5·econ3','dollars','dollars','the matching technique',
  (q,c)=>{ const m=pk([[90,180],[50,120],[200,75]].filter(m=>qf(q.v)>m[1])); return m?{i:m[0],o:m[1]}:null; },
  p=>'that is what a bank’s monthly list says a café holds; the café has paid in '+p.i+' dollars the bank has not yet recorded and written a cheque for '+p.o+' dollars the bank has not yet paid: find the true balance, in dollars',
  (p,x)=>qa(x,Q(p.i-p.o)),
  (p,x)=>V_r05econ3(qa(x,Q(p.i-p.o)),[[qa(x,Q(p.o-p.i)),'the two are turned round: the cheque added and the money paid in taken away'],[qa(x,Q(p.i+p.o)),'both are added'],[x,'the bank’s figure is taken as the true balance'],[sub_r05econ3(x,Q(p.i+p.o)),'both are taken away']]),{par:1});
/* earned-basis: dollars paid ahead for k months of cover to the cost used up in one month */
T('5·econ3.month','5·econ3','dollars','dollars','the earned-basis technique',
  q=>{ const k=pk([3,6,12].filter(k=>nice(qd(q.v,Q(k))))); return k?{k}:null; },
  p=>'that is what was paid on the first of a month for insurance covering '+p.k+' months; earned books count a cost in the month it is used up: find the cost counted in that first month, in dollars',
  (p,x)=>qd(x,Q(p.k)),
  (p,x)=>V_r05econ3(qd(x,Q(p.k)),[[x,'the cost is counted when the cash goes out, as cash books do'],[qm(x,Q(p.k-1,p.k)),'what is still paid ahead is given, not the month’s cost'],[qm(x,Q(p.k)),'the payment is multiplied by the months']]));
/* three-lists: a period's profit to its change in cash, less the rises in what others owe and in what is paid ahead */
T('5·econ3.cash','5·econ3','dollars','dollars','the three-lists technique',
  (q,c)=>{ const m=pk([[300,80],[100,40],[200,60]].filter(m=>qf(q.v)>m[0]+m[1])); return m?{a:m[0],b:m[1]}:null; },
  p=>'that is a month’s profit by earned books; over the month what customers owe the firm rose by '+p.a+' dollars and what it has paid ahead rose by '+p.b+' dollars: find the rise in cash, in dollars',
  (p,x)=>sub_r05econ3(x,Q(p.a+p.b)),
  (p,x)=>V_r05econ3(sub_r05econ3(x,Q(p.a+p.b)),[[qa(x,Q(p.a+p.b)),'the rises are added to the profit'],[x,'the profit is taken as the rise in cash'],[sub_r05econ3(x,Q(p.a)),'the rise in what is paid ahead is forgotten'],[sub_r05econ3(x,Q(p.b)),'the rise in what customers owe is forgotten']]),{par:1});
/* separate-pots: a pot's budget to its free part, less what is spent and what is promised */
T('5·econ3.free','5·econ3','dollars','dollars','the separate-pots technique',
  (q,c)=>{ const m=pk([[400,900],[200,500],[300,600]].filter(m=>qf(q.v)>m[0]+m[1])); return m?{s:m[0],o:m[1]}:null; },
  p=>'that is a pot of money given only for a new roof; '+p.s+' dollars of it have been spent and tiles for '+p.o+' dollars ordered, to be paid on delivery: find what is still free to order, in dollars',
  (p,x)=>sub_r05econ3(x,Q(p.s+p.o)),
  (p,x)=>V_r05econ3(sub_r05econ3(x,Q(p.s+p.o)),[[sub_r05econ3(x,Q(p.s)),'the order is not taken off until it is paid'],[sub_r05econ3(x,Q(p.o)),'what has been spent is forgotten'],[x,'the whole budget is taken as free']]),{par:1});
/* group: a controlled firm's stake to the outsiders' share of it */
T('5·econ3.outside','5·econ3','dollars','dollars','the group technique',
  q=>{ const h=pk([Q(4,5),Q(3,4),Q(3,5)].filter(h=>nice(qm(q.v,qsub_r05econ3(h))))); return h?{h}:null; },
  p=>'that is the stake of a shop whose parent firm holds '+qs(qm(p.h,Q(100)))+'% of it; the group books show the part of the stake held by others as its own line: find the outsiders’ share, in dollars',
  (p,x)=>qm(x,qsub_r05econ3(p.h)),
  (p,x)=>V_r05econ3(qm(x,qsub_r05econ3(p.h)),[[qm(x,p.h),'the part the parent holds is given'],[x,'the whole stake is given'],[qm(x,qm(p.h,qsub_r05econ3(p.h))),'the outsiders’ percent is taken of the parent’s part, not of the whole stake']]));
/* two-roads: what a stall holds to its profit, held less owed */
T('5·econ3.roads','5·econ3','dollars','dollars','the two-roads technique',
  (q,c)=>{ const o=pk([750,400,600].filter(o=>qf(q.v)>o)); return o?{o}:null; },
  p=>'that is what a stall holds in a four-column book, and the owed column, what the stall owes and what its owner has put in, stands at '+p.o+' dollars: find the profit, in dollars',
  (p,x)=>sub_r05econ3(x,Q(p.o)),
  (p,x)=>V_r05econ3(sub_r05econ3(x,Q(p.o)),[[qa(x,Q(p.o)),'the owed column is added to what is held'],[x,'what is held is taken as the profit'],[Q(p.o),'the owed column is taken as the profit']]),{par:1});
//@src
S('5·econ3.s_stake','5·econ3','dollars','a stake put into a shop',()=>{ const n=pk([500,800,1000,1500,2000]), w=pk(WHO); return {v:Q(n),story:w+' opens a repair shop at '+AT()+' and puts in '+n.toLocaleString('en-US')+' dollars.'}; });
S('5·econ3.s_cover','5·econ3','dollars','insurance paid ahead',()=>{ const n=pk([120,240,360,600,1200]), w=pk(WHO); return {v:Q(n),story:w+' pays ahead for insurance on a stall at '+AT()+': '+n.toLocaleString('en-US')+' dollars.'}; });
