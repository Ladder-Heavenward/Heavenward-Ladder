/* 14·econ6 What Changes When One Buyer or One Seller Holds the Market? (economics, rung 14). Techniques: lone-buyer, free-entry,
   falling-cost, many-brands, tipping, corner, excess-profit. Numbers only from the page: a sawmill paying 6 + 2L to hire L, each worker
   worth 30, so the outlay 6 + 4L gives 6 hired at 18 (many employers 12); pots costing 16 + q², least average 8 at q = 4; skill growing
   as h² in 10 hours, 25 each at the flat point, 50 each at the corners; sales 20q − q² at a cost of 4 a unit, a fifth of every sale taken
   moving output from 8 to 7.5. Other bases, slopes, fixed costs, hours and shares are cases.
   No link: falling-cost (the price is the lower root of a quadratic the case must be built for), many-brands (the tangency needs a fixed
   cost and line built together; the page's cheapest size is √8) and tipping (two crossings of x(1 − x) with a price, read as shares,
   not carried as an amount). */
//@nl
const W3_r14econ6=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isInteger(v)&&v>0?Q(v):null):v; if(!q||!(q.p>0)||q.p>999||q.q>12||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
/* free-entry: a cost of F + q² has least average cost 2√F, at q = √F; F is a whole square */
nl('14·econ6.entry',{cite:'the free-entry technique',mk:()=>({}),
  say:(p,x,nm)=>'each workshop’s cost is '+nm+' + q² hundred dollars a week for q hundred pots, and workshops open and close freely; give the price a pot settles at, the least average cost, in dollars',
  f:x=>{ const F=wh(x); if(!F||F<1||F>900) return null; const s=Math.round(Math.sqrt(F)); return s*s===F?Q(2*s):null; },
  w:x=>{ const F=wh(x), s=Math.round(Math.sqrt(F)); return W3_r14econ6(Q(2*s),[['the cheapest size is given, not the average cost there',s],['the average cost at one hundred pots is used',F+1],['the fixed cost is taken as the price',F],['the average is taken at half the cheapest size',qa(Q(s,2),Q(2*F,s))]]); },
  ln:(x,p,r)=>{ const s=Math.round(Math.sqrt(wh(x))); return qs(x)+' ÷ q = q at q = '+s+', average '+s+' + '+s+' = '+r; }});
/* corner: h² loaves from h hours and (H − h)² baskets from the rest; specialise and swap half, so each keeps H² ÷ 2 of each */
nl('14·econ6.corner',{cite:'the corner technique',mk:()=>({}),
  say:(p,x,nm)=>'two equally able learners each have '+nm+' hours a day, and h hours on one job make h² of it; each bakes all day or weaves all day and they swap half: give how many loaves each ends with',
  f:x=>{ const H=wh(x); return H&&H>=2&&H<=40&&H%2===0?Q(H*H/2):null; },
  w:x=>{ const H=wh(x); return W3_r14econ6(Q(H*H/2),[['the flat point, half the day on each, is used',Q(H*H,4)],['the whole day’s loaves are kept, with nothing swapped',H*H],['the hours are halved, not the loaves',Q(H,2)],['skill is taken not to grow, h loaves an hour',H]]); },
  ln:(x,p,r)=>qs(x)+'² ÷ 2 = '+r});
/* excess-profit: sales Aq − q², a cost of c a unit and a share s of every sale taken: (1 − s)(A − 2q) = c */
nl('14·econ6.tax',{cite:'the excess-profit technique',mk:()=>pick([{A:20,s:Q(1,5)},{A:24,s:Q(1,4)},{A:30,s:Q(1,2)},{A:16,s:Q(1,3)},{A:20,s:Q(1,2)},{A:40,s:Q(1,5)}]),
  say:(p,x,nm)=>'a quarry’s sales bring in '+p.A+'q − q² thousand dollars for q thousand tonnes, and each thousand tonnes costs '+nm+' thousand dollars; a tax takes '+qs(p.s)+' of every sale: give the best output after the tax, in thousand tonnes',
  f:(x,p)=>{ if(!qpos(x)) return null; const k=qd(x,qsub(Q(1),p.s)), q=qd(qsub(Q(p.A),k),Q(2)); return qpos(q)?q:null; },
  w:(x,p)=>W3_r14econ6(qd(qsub(Q(p.A),qd(x,qsub(Q(1),p.s))),Q(2)),[['the tax is taken to leave output still, as a tax on excess profit would',qd(qsub(Q(p.A),x),Q(2))],['the share is taken off the cost, not the sales',qd(qsub(Q(p.A),qm(x,qsub(Q(1),p.s))),Q(2))],['the share taken is used in place of the share kept',qd(qsub(Q(p.A),qd(x,p.s)),Q(2))]]),
  ln:(x,p,r)=>'(1 − '+qs(p.s)+')('+p.A+' − 2q) = '+qs(x)+', q = ('+p.A+' − '+qs(x)+' ÷ '+qs(qsub(Q(1),p.s))+') ÷ 2 = '+r});
sd('14·econ6.counts','14·econ6','fixed costs, hours and unit costs',()=>pick([pick([4,9,16,25,36,64,100]),pick([6,8,10,12,16]),pick([2,4,5,6,8])]));
//@st
const OK_r14econ6=v=>!!v&&v.p>0&&v.q>=1&&v.q<=12&&v.p<=60000;
const V3_r14econ6=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!OK_r14econ6(v)||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
const sub_r14econ6=(a,b)=>qa(a,qn(b));
const L_r14econ6=(p,x)=>qd(sub_r14econ6(x,Q(p.a)),Q(2*p.b));
const C_r14econ6=x=>{ const cs=[[6,2],[4,1],[10,2],[8,1],[6,1],[12,2],[2,1],[4,2]].filter(([a,b])=>{ const L=L_r14econ6({a,b},x); return L.p>0&&L.q===1&&L.p<=500; }); const k=cs.length?pk(cs):null; return k?{a:k[0],b:k[1]}:null; };
/* lone-buyer: the worth of one more worker an hour to the workers a lone employer hires, (v − a) ÷ 2b for a wage a + bL */
T('14·econ6.hire','14·econ6','dollars an hour','people','the lone-buyer technique',
  (q,c)=>C_r14econ6(q.v),
  p=>'that is what one more worker’s output is worth an hour to the only employer in a town, which must pay every worker '+p.a+' + '+(p.b===1?'':p.b)+'L dollars an hour to hire L; it hires where the outlay of one more, the slope of the whole wage bill, '+p.a+' + '+(2*p.b)+'L, meets the worth: find how many it hires',
  L_r14econ6,
  (p,x)=>V3_r14econ6(L_r14econ6(p,x),[[qd(sub_r14econ6(x,Q(p.a)),Q(p.b)),'the wage is set to the worth, as many employers would bid'],[qd(x,Q(2*p.b)),'the base pay is left out'],[qd(sub_r14econ6(x,Q(p.a)),Q(4*p.b)),'the slope of the wage bill is doubled twice']]));
/* lone-buyer: the worth of one more worker to the wage the lone employer pays, a + bL = (v + a) ÷ 2 */
T('14·econ6.wage','14·econ6','dollars an hour','dollars an hour','the lone-buyer technique',
  (q,c)=>C_r14econ6(q.v),
  p=>'that is what one more worker’s output is worth an hour to the only employer in a town, which must pay every worker '+p.a+' + '+(p.b===1?'':p.b)+'L dollars an hour to hire L and hires where the slope of the whole wage bill meets the worth: find the wage it pays, in dollars an hour',
  (p,x)=>qa(Q(p.a),qm(Q(p.b),L_r14econ6(p,x))),
  (p,x)=>V3_r14econ6(qa(Q(p.a),qm(Q(p.b),L_r14econ6(p,x))),[[x,'the worth is paid, as many employers would bid'],[qm(Q(p.b),L_r14econ6(p,x)),'the base pay is left out'],[qa(Q(p.a),qm(Q(2*p.b),L_r14econ6(p,x))),'the outlay of one more is given, not the wage'],[qa(Q(p.a),L_r14econ6(p,x)),'the workers hired are added to the base pay']]));
//@src
S('14·econ6.s_worth','14·econ6','dollars an hour','what a worker’s output is worth',()=>{ const n=pk([14,18,20,22,24,30,34]), w=pk(WHO); return {v:Q(n),story:w+' reckons at '+AT()+' that one more worker’s boards are worth '+n+' dollars an hour.'}; });
