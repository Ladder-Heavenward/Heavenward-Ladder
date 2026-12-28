/* 10·econ2 How Fast Are Prices Really Rising? (economics, rung 10). Techniques: three-rates, trimming, both-years, restating,
   fixed-brackets, spiral, smoothed-rate, basket-wage. Money on the page has no currency; dollars (and dollars a year, a week, an hour)
   are the web's units for it. Numbers only from the page: index 100, 101, 103.5 (year-on 3.5%); weights summing 75 and 80 after
   trimming; food 0.6 and fuel 0.4 with factors 1.05 and 1.6 (old basket 1.27); index 200 to 240 and 220 to 240; tax nothing on the
   first 10,000, 20% to 40,000, 40% above, prices and pay up 10%; shares 0.8 × 0.75 = 0.6, first rise 5, total 12.5; crowns 40 and 44
   brought by 117/104 and (117/108)/(104/102), that is 9/8 and 17/16; basket less 30 for the child, two adults, 20% above 250 a week,
   37.5 hours. Other index pairs, shares and price rises are stated cases.
   No link: the yearly pace of the three-rates technique and the both-years index itself need fourth, twelfth and fractional powers of
   factors like 1.00485, which never come out as small fractions (the old-basket index of that footing is linked instead); tax paid
   late at 4% a month needs 1.04 to the sixth, likewise. */
//@nl
const W_r10econ2=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isFinite(v)&&Number.isInteger(v)?Q(v):null):v; if(!q||!(q.p>0)||!(q.q>=1)||q.p>999||q.q>12||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
/* three-rates: the year-on (or so-far) rate, index now over index then, less one, in percent */
nl('10·econ2.rate',{cite:'the three-rates technique',mk:()=>pick([{b:100,w:'the same quarter a year ago'},{b:200,w:'the same quarter a year ago'},{b:120,w:'the end of last year'},{b:250,w:'the end of last year'}]),
  say:(p,x,nm)=>'a price index stands at '+nm+' now and stood at '+p.b+' at '+p.w+'; give the rate of rise since then, in percent',
  f:(x,p)=>qpos(x)&&qlt(Q(p.b),x)&&qlt(x,Q(3*p.b))?qm(qsub(qd(x,Q(p.b)),Q(1)),Q(100)):null,
  w:(x,p)=>W_r10econ2(qm(qsub(qd(x,Q(p.b)),Q(1)),Q(100)),[['the points of rise are read as the percent',qsub(x,Q(p.b))],['the one is not taken off',qm(qd(x,Q(p.b)),Q(100))],['the rise is put over the index now, not then',qm(qd(qsub(x,Q(p.b)),x),Q(100))],['the factor is given, not the rate',qd(x,Q(p.b))]]),
  ln:(x,p,r)=>'('+qs(x)+' ÷ '+p.b+' − 1) × 100 = '+r});
/* trimming: after leaving out chosen groups, the weighted changes over the weight left */
nl('10·econ2.trim',{cite:'the trimming technique',mk:()=>({W:pick([50,60,75,80])}),
  say:(p,x,nm)=>'a month’s price changes are trimmed by leaving out chosen groups; the groups left have weights adding to '+p.W+' of 100, and their weights times their changes, in percent, add to '+nm+'; give the reweighted change, in percent',
  f:(x,p)=>qpos(x)&&qlt(x,Q(5*p.W))?qd(x,Q(p.W)):null,
  w:(x,p)=>W_r10econ2(qd(x,Q(p.W)),[['the total is still divided by the full 100',qd(x,Q(100))],['the weighted changes are not divided at all',x],['the total is divided by the weight left out',qd(x,Q(100-p.W))],['the weight left is put over the total',qd(Q(p.W),x)],['the total is multiplied by the share of weight left',qm(x,Q(p.W,100))]]),
  ln:(x,p,r)=>qs(x)+' ÷ '+p.W+' = '+r});
/* both-years: the old-basket index, food share s at factor 1.05 and fuel 1 − s at 1.6, last year 100 */
nl('10·econ2.oldbasket',{cite:'the both-years technique',mk:()=>({}),
  say:(p,x,nm)=>'a household spent the share '+nm+' of its money on food last year and the rest on fuel; food now costs 1.05 times as much and fuel 1.6 times; give last year’s basket at this year’s prices, as an index with last year 100',
  f:x=>qpos(x)&&qlt(x,Q(1))?qa(qm(x,Q(105)),qm(qsub(Q(1),x),Q(160))):null,
  w:x=>W_r10econ2(qa(qm(x,Q(105)),qm(qsub(Q(1),x),Q(160))),[['the shares are swapped between the goods',qa(qm(x,Q(160)),qm(qsub(Q(1),x),Q(105)))],['the two factors are averaged plainly',Q(265,2)],['the fuel is left out',qm(x,Q(105))],['the two factors are multiplied',Q(168)],['the food share is used for both goods',qm(x,Q(265))]]),
  ln:(x,p,r)=>qs(x)+' × 105 + (1 − '+qs(x)+') × 160 = '+r});
/* spiral: rounds that multiply by the product of the shares add to the first rise over one less that product */
nl('10·econ2.spiral',{cite:'the spiral technique',mk:()=>pick([{a:Q(4,5),b:Q(3,4)},{a:Q(1,2),b:Q(1,2)},{a:Q(2,3),b:Q(3,4)},{a:Q(4,5),b:Q(1,2)}]),
  say:(p,x,nm)=>'a jump in costs adds '+nm+' points to a price index; workers win back '+qs(p.a)+' of each price rise in wages and firms pass on '+qs(p.b)+' of each wage rise in prices; give the total rise in points once the rounds die out',
  f:(x,p)=>qpos(x)&&qlt(x,Q(200))?qd(x,qsub(Q(1),qm(p.a,p.b))):null,
  w:(x,p)=>{ const c=qm(p.a,p.b); return W_r10econ2(qd(x,qsub(Q(1),c)),[['only the first two rounds are counted',qm(x,qa(Q(1),c))],['one plus the product is put below',qd(x,qa(Q(1),c))],['the first rise is left out of the total',qd(qm(x,c),qsub(Q(1),c))],['the product is taken off the first rise',qm(x,qsub(Q(1),c))],['the first rise is divided by the product',qd(x,c)]]); },
  ln:(x,p,r)=>qs(x)+' ÷ (1 − '+qs(p.a)+' × '+qs(p.b)+') = '+r});
/* smoothed-rate: an old exchange rate brought to this year by home price factor over foreign price factor */
nl('10·econ2.smooth',{cite:'the smoothed-rate technique',mk:()=>pick([{y:'two years ago',h:'100 to 117',a:'100 to 104',k:Q(9,8)},{y:'last year',h:'108 to 117',a:'102 to 104',k:Q(17,16)}]),
  say:(p,x,nm)=>'a currency stood at '+nm+' crowns to the dollar '+p.y+'; since then its prices rose from '+p.h+' against '+p.a+' abroad; give that rate brought to this year',
  f:(x,p)=>qpos(x)&&qlt(x,Q(500))?qm(x,p.k):null,
  w:(x,p)=>W_r10econ2(qm(x,p.k),[['the old rate is used as it stood',x],['the factors are turned upside down',qd(x,p.k)],['only the home price factor is used',p.y==='two years ago'?qm(x,Q(117,100)):qm(x,Q(117,108))],['only the extra is given, not the whole rate',qm(x,qsub(p.k,Q(1)))],['the old rate is averaged with this year’s 50 without being brought forward',qd(qa(x,Q(50)),Q(2))]]),
  ln:(x,p,r)=>qs(x)+' × '+qs(p.k)+' = '+r});
sd('10·econ2.cases','10·econ2','index numbers, shares and rates',()=>pick([pick([104,110,120,130,150,240,300]),pick([Q(3,5),Q(1,2),Q(2,5),Q(4,5)]),pick([5,10,20,30]),pick([16,24,32,40,44,48]),pick([36,40,60,120])]));
//@st
const V_r10econ2=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!v||!(v.p>0)||!(v.q>=1)||v.p>99999||v.q>12||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
const F_r10econ2=a=>a.p/a.q, sub_r10econ2=(a,b)=>qa(a,qn(b));
const tax_r10econ2=I=>F_r10econ2(I)<=10000?Q(0):F_r10econ2(I)<=40000?qm(Q(1,5),sub_r10econ2(I,Q(10000))):qa(Q(6000),qm(Q(2,5),sub_r10econ2(I,Q(40000))));
/* restating: an amount paid for a thing when the index stood at I0 to today's money, × I1/I0 */
T('10·econ2.restate','10·econ2','dollars','dollars','the restating technique',
  q=>{ if(!(q.v.p>0)||!(q.v.q>=1)) return null; const m=pk([[200,240],[100,120],[150,200],[120,150],[80,100]].filter(([a,b])=>nice(qm(q.v,Q(b,a))))); return m?{a:m[0],b:m[1]}:null; },
  p=>'that is what a firm paid for a machine when the price index stood at '+p.a+'; it stands at '+p.b+' now, and a thing’s cost is brought to today by the index now over the index then: find its cost in today’s money, in dollars',
  (p,x)=>qm(x,Q(p.b,p.a)),
  (p,x)=>V_r10econ2(qm(x,Q(p.b,p.a)),[[qm(x,Q(p.a,p.b)),'the index then is put over the index now'],[x,'the cost is left as it was, as if it were money held'],[qa(x,Q(p.b-p.a)),'the points of rise are added to the cost']]));
/* restating: cash held across a rise from I0 to I1 loses the amount times the index factor less one */
T('10·econ2.cash','10·econ2','dollars','dollars','the restating technique',
  (q,c)=>{ if(!(q.v.p>0)||!(q.v.q>=1)) return null; const m=pk([[200,240],[100,110],[100,104],[120,150],[100,125]].filter(([a,b])=>nice(qm(q.v,Q(b-a,a))))); return m?{a:m[0],b:m[1]}:null; },
  p=>'that is cash a shop kept in the bank through a year while the price index rose from '+p.a+' to '+p.b+'; money stays the same amount but buys less, and holding it loses the amount times the index factor less one: find the loss, in dollars',
  (p,x)=>qm(x,Q(p.b-p.a,p.a)),
  (p,x)=>V_r10econ2(qm(x,Q(p.b-p.a,p.a)),[[qm(x,Q(p.b,p.a)),'the cash it would need now is given, not the loss'],[qm(x,Q(p.b-p.a,p.b)),'the rise is put over the index now, not then'],[qm(x,Q(p.b-p.a,100)),'the points of rise are read as a percent']]));
/* fixed-brackets: a yearly income to what is left after tax, in last year's money, once pay and prices rise by k and the lines stay */
T('10·econ2.brackets','10·econ2','dollars','dollars a year','the fixed-brackets technique',
  (q,c)=>{ if(!(q.v.p>0)||!(q.v.q>=1)||F_r10econ2(q.v)<9100||F_r10econ2(q.v)>60000) return null; const k=pk([Q(11,10),Q(6,5),Q(5,4)].filter(k=>{ const I=qm(q.v,k); return nice(qd(sub_r10econ2(I,tax_r10econ2(I)),k)); })); return k?{k}:null; },
  p=>'that is a year’s pay, taxed nothing on the first 10,000, 20% on the slice up to 40,000 and 40% above; prices rise '+Math.round((F_r10econ2(p.k)-1)*100)+'% and the pay rises with them, but the bracket lines stay where they are: find what is left after tax, in last year’s money, in dollars a year',
  (p,x)=>{ const I=qm(x,p.k); return qd(sub_r10econ2(I,tax_r10econ2(I)),p.k); },
  (p,x)=>{ const I=qm(x,p.k); return V_r10econ2(qd(sub_r10econ2(I,tax_r10econ2(I)),p.k),[[sub_r10econ2(x,tax_r10econ2(x)),'what was left before the rise is given, as if fixed lines changed nothing'],[sub_r10econ2(I,tax_r10econ2(I)),'what is left is not brought back to last year’s money'],[qd(sub_r10econ2(I,tax_r10econ2(x)),p.k),'last year’s tax is taken off the new pay'],[qm(sub_r10econ2(I,tax_r10econ2(I)),p.k),'what is left is multiplied by the price factor, not divided']]); },{par:1});
/* basket-wage: the weekly basket to each of two adults' weekly pay before tax: 2(G − 0.2(G − 250)) = basket − 30 */
T('10·econ2.gross','10·econ2','dollars a week','dollars a week','the basket-wage technique',
  (q,c)=>{ if(!(q.v.p>0)||!(q.v.q>=1)||F_r10econ2(q.v)<530||F_r10econ2(q.v)>5000) return null; const v=qm(qa(q.v,Q(-130)),Q(5,8)); return nice(v)?{}:null; },
  ()=>'that is the agreed weekly basket of a household of two working adults and one child; it receives 30 a week for the child, and each adult pays 20% on pay above 250 a week: find the pay before tax each adult needs, in dollars a week',
  (p,x)=>qm(qa(x,Q(-130)),Q(5,8)),
  (p,x)=>V_r10econ2(qm(qa(x,Q(-130)),Q(5,8)),[[qm(qa(x,Q(-30)),Q(5,8)),'the first 250 is taxed too'],[qm(qa(x,Q(-100)),Q(5,8)),'the 30 for the child is not taken off'],[qm(qa(x,Q(-30)),Q(1,2)),'tax is forgotten']]),{par:1});
/* basket-wage: weekly pay to the hourly wage, over 37.5 hours */
T('10·econ2.hourly','10·econ2','dollars a week','dollars an hour','the basket-wage technique',
  q=>q.v.p>0&&q.v.q>=1&&nice(qm(q.v,Q(2,75)))?{}:null,
  ()=>'that is the pay one adult needs before tax, working 37.5 hours a week: find the wage, in dollars an hour',
  (p,x)=>qm(x,Q(2,75)),
  (p,x)=>V_r10econ2(qm(x,Q(2,75)),[[qd(x,Q(40)),'a week is taken as 40 hours'],[qd(x,Q(75)),'the hours of both adults are used for one adult’s pay'],[qd(x,Q(5)),'the pay is shared over the five working days, not the hours']]));
//@src
S('10·econ2.s_van','10·econ2','dollars','a van bought years ago',()=>{ const n=pk([1500,6000,12000,24000,30000]), w=pk(WHO); return {v:Q(n),story:w+' finds the bill for a shop’s van at '+AT()+': it cost '+n.toLocaleString('en-US')+' dollars when bought.'}; });
S('10·econ2.s_basket','10·econ2','dollars a week','a household’s weekly basket',()=>{ const n=pk([690,770,850,930,950,1010]), w=pk(WHO); return {v:Q(n),story:w+' sits on a panel at '+AT()+' that agrees a weekly basket for a family with one child: '+n+' dollars a week.'}; });
S('10·econ2.s_pay','10·econ2','dollars','a year’s pay',()=>{ const n=pk([20000,30000,40000,50000]), w=pk(WHO); return {v:Q(n),story:w+' is paid '+n.toLocaleString('en-US')+' dollars over a year at '+AT()+'.'}; });
