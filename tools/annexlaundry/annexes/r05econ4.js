/* 5·econ4 Which Unit Did You Sell? (economics, rung 5). Techniques: named-unit, first-or-last, average, card, lower-figure, cost-base,
   carry-over. Money on the page has no unit; dollars is the web's unit for it, and bags is the web's unit for bags of goods.
   Numbers only from the page: bicycles bought for 80, 120 and 150; 10 bags at 4 then 10 at 6; 10 at 4 and 30 at 6 average 5.5;
   a card 100 + 200 − 160; phones bought at 200 now fetching 170; a workshop bought for 150, a roof 30, allowances 20, sold for 210,
   tax at 20%; a swap at 210 carrying the cost base 160. All techniques linked. */
//@nl
const W_r05econ4=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isInteger(v)&&v>0?Q(v):null):v; if(!q||!(q.p>0)||q.p>999||q.q>12||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
/* card: a count-back finds sales from the count alone, start plus bought less counted */
nl('5·econ4.countback',{cite:'the card technique',mk:()=>pick([{s:100,b:200},{s:50,b:150},{s:40,b:80}]),
  say:(p,x,nm)=>'a shop began with '+p.s+' pens and bought '+p.b+' more, and a count finds '+nm+' on the shelves; give the pens a count-back takes as sold',
  f:(x,p)=>{ const n=wh(x); return n!==null&&n>=1&&n<p.s+p.b?Q(p.s+p.b-n):null; },
  w:(x,p)=>{ const n=wh(x); return W_r05econ4(Q(p.s+p.b-n),[['what was bought is forgotten',p.s-n],['the count is added, not taken away',p.s+p.b+n],['the count is taken as the sales',n],['only what was bought is counted',p.b-n],['the start is counted twice',2*p.s+p.b-n]]); },
  ln:(x,p,r)=>p.s+' + '+p.b+' − '+qs(x)+' = '+r});
sd('5·econ4.counts','5·econ4','pens counted on the shelves',()=>pick([132,140,100,60,20]));
//@st
const V_r05econ4=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!v||!(v.p>0)||v.p>99999||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
const sub_r05econ4=(a,b)=>qa(a,qn(b));
const FL_r05econ4=(n,a,b)=>n<=10?a*n:10*a+b*(n-10);
/* first-or-last: bags sold out of 10 at 4 then 10 at 6 to the cost of the bags sold */
T('5·econ4.order','5·econ4','bags','dollars','the first-or-last technique',
  (q,c)=>{ if(q.v.q!==1||q.v.p<1||q.v.p>19) return null; return {r:pk(['first','last'])}; },
  p=>'those are bags of cement sold out of a yard that bought 10 bags at 4 dollars each in spring and then 10 at 6 dollars each in summer; under the '+p.r+'-in rule the sold bags come from the '+(p.r==='first'?'oldest':'newest')+' purchases first: find the cost of the bags sold, in dollars',
  (p,x)=>Q(p.r==='first'?FL_r05econ4(x.p,4,6):FL_r05econ4(x.p,6,4)),
  (p,x)=>{ const n=x.p, f=FL_r05econ4(n,4,6), l=FL_r05econ4(n,6,4), r=p.r==='first'?f:l; return V_r05econ4(Q(r),[[Q(p.r==='first'?l:f),'the other rule is used, the '+(p.r==='first'?'newest':'oldest')+' bags sold first'],[Q(100-r),'the cost of the bags left is given, not of the bags sold'],[Q(5*n),'every bag is costed at the average'],[Q(p.r==='first'?6*n:4*n),'every bag is costed at the '+(p.r==='first'?'summer':'spring')+' price']]); });
/* average: bags sold to their cost at the average, total cost over total count */
T('5·econ4.avg','5·econ4','bags','dollars','the average technique',
  q=>{ const c=pk([[10,10],[10,30]].filter(c=>q.v.q===1&&q.v.p>=1&&q.v.p<=c[0]+c[1]&&nice(qm(q.v,Q(40+6*c[1],10+c[1]))))); return c?{a:c[0],b:c[1],k:Q(40+6*c[1],10+c[1])}:null; },
  p=>'those are bags sold out of a yard that bought '+p.a+' bags at 4 dollars each and '+p.b+' at 6 dollars each, every bag costed at the average, total cost over total count: find the cost of the bags sold, in dollars',
  (p,x)=>qm(x,p.k),
  (p,x)=>V_r05econ4(qm(x,p.k),[[qm(x,Q(5)),'the two prices are averaged, not the bags'],[qm(x,Q(4)),'every bag is costed at the spring price'],[qm(x,Q(6)),'every bag is costed at the summer price'],[qm(x,Q(10)),'the two prices are added']]));
/* named-unit: a sale price to its profit, less the cost of the very unit sold */
T('5·econ4.named','5·econ4','dollars','dollars','the named-unit technique',
  (q,c)=>{ const u=pk([[80,120,150],[120,80,150],[150,80,120]].filter(u=>qf(q.v)>u[0]+10)); return u?{c:u[0],o:u[1],t:u[2]}:null; },
  p=>'that is the price a used bicycle sells for; the seller bought three bicycles, each with its own frame number, for '+[80,120,150].join(', ').replace(/, (\d+)$/,' and $1')+' dollars, and the one sold cost '+p.c+': find the profit on the sale, in dollars',
  (p,x)=>sub_r05econ4(x,Q(p.c)),
  (p,x)=>V_r05econ4(sub_r05econ4(x,Q(p.c)),[[sub_r05econ4(x,Q(p.o)),'another bicycle’s cost is used'],[sub_r05econ4(x,Q(p.t)),'another bicycle’s cost is used'],[x,'the price is taken as the profit'],[sub_r05econ4(x,Q(350)),'all three costs are taken off']]),{par:1});
/* lower-figure: the cost of stock to the drop written down when its price falls below cost */
T('5·econ4.down','5·econ4','dollars','dollars','the lower-figure technique',
  q=>nice(qm(q.v,Q(3,20)))?{}:null,
  ()=>'that is the cost of phones bought at 200 dollars each, which now sell for 170 dollars each; stock is valued at the lower of its cost and what it can fetch: find the drop to count as a cost this period, in dollars',
  (p,x)=>qm(x,Q(3,20)),
  (p,x)=>V_r05econ4(qm(x,Q(3,20)),[[qm(x,Q(17,20)),'the new value is given, not the drop'],[x,'the whole cost is written off'],[qm(x,Q(3,17)),'the drop is taken as a share of the new price, not of the cost']]));
/* cost-base: the price paid for an asset to its cost base, plus an improvement, less allowances for wear */
T('5·econ4.base','5·econ4','dollars','dollars','the cost-base technique',
  (q,c)=>{ const m=pk([[30,20],[40,25],[20,30]].filter(m=>qf(q.v)>m[1])); return m?{i:m[0],a:m[1]}:null; },
  p=>'that is what a workshop cost; '+p.i+' dollars were spent on a new roof that adds to what the building is, and '+p.a+' dollars of allowances for wear have been claimed: find its cost base, in dollars',
  (p,x)=>qa(x,Q(p.i-p.a)),
  (p,x)=>V_r05econ4(qa(x,Q(p.i-p.a)),[[qa(x,Q(p.i+p.a)),'the allowances are added, not taken away'],[qa(x,Q(p.i)),'the allowances are forgotten'],[sub_r05econ4(x,Q(p.a)),'the roof is treated as a repair'],[x,'the price paid is taken as the cost base']]),{par:1});
/* cost-base: a gain to the tax on it at 20% */
T('5·econ4.tax','5·econ4','dollars','dollars','the cost-base technique',
  q=>nice(qd(q.v,Q(5)))?{}:null,
  ()=>'that is the gain on selling a workshop, the price less its cost base, taxed at a rate of 20%: find the tax, in dollars',
  (p,x)=>qd(x,Q(5)),
  (p,x)=>V_r05econ4(qd(x,Q(5)),[[qm(x,Q(4,5)),'what is kept after tax is given'],[x,'the whole gain is taken as tax'],[qd(x,Q(20)),'20% is read as one twentieth']]));
/* carry-over: a later sale price to the gain then counted, from the cost base carried through a swap */
T('5·econ4.carry','5·econ4','dollars','dollars','the carry-over technique',
  (q,c)=>{ const m=pk([[160,210],[120,180],[200,260]].filter(m=>qf(q.v)>m[1])); return m?{b:m[0],w:m[1]}:null; },
  p=>'that is the price a workshop sells for; it came in a swap, worth '+p.w+' dollars then, for an alike workshop with a cost base of '+p.b+' dollars, and the gain on the swap was put off: find the gain counted on this sale, in dollars',
  (p,x)=>sub_r05econ4(x,Q(p.b)),
  (p,x)=>V_r05econ4(sub_r05econ4(x,Q(p.b)),[[sub_r05econ4(x,Q(p.w)),'the swap’s value is taken as the new cost base, so the put-off gain is lost'],[sub_r05econ4(x,Q(2*p.w-p.b)),'the put-off gain is taken off again'],[Q(p.w-p.b),'only the put-off gain is counted']]),{par:1});
//@src
S('5·econ4.s_bags','5·econ4','bags','cement sold from a yard',()=>{ const n=pk([2,5,8,10,12,15,18]), w=pk(WHO); return {v:Q(n),story:w+' sells cement from a builders’ yard at '+AT()+': '+n+' bag'+(n===1?'':'s')+' today.'}; });
S('5·econ4.s_yard','5·econ4','bags','a morning’s trade at a yard',()=>{ const n=pk([3,4,6,9,11,14,16]), w=pk(WHO); return {v:Q(n),story:w+' counts the bags of cement that left a builders’ yard at '+AT()+' this morning: '+n+'.'}; });
