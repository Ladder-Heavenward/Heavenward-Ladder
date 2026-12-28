/* 15·econ2 What Is a Bond Worth, and What Rate Does It Pay? (economics, rung 15). Techniques: bond-price, rate-to-end, quote,
   rate-for-a-date, take-apart, tax-match, output-linked, schedule-match, pledge. Numbers only from the page: a $50 coupon paid each year;
   interest so far as the coupon times the share of the period passed (30-day months, 360-day years); a bond that never comes due worth
   its coupon over the rate; tax of 35% or 20% and a city bond at 3.0%; output growth −1% (one in four), 2% (one half), 4% (one in four)
   with a coupon 2 points above it; a hold-back of 2% carrying 50 times one's own money. Other rates and shares are made-up cases.
   No link: bond-price and rate-to-end need powers of 1.04 and the like, whose prices run past what the walk can show exactly, and
   rate-to-end is found by halving to an approximation; rate-for-a-date needs square and cube roots; schedule-match gives counts of
   bonds like 94.34 that are not exact. */
//@nl
const W_r15econ2=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isInteger(v)&&v>0?Q(v):null):v; if(!q||!(q.p>0)||!(q.q>=1)||q.p>999||q.q>12||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
/* output-linked: a coupon of k points over the economy's growth, priced by the chance-weighted growth, 7/4 points */
nl('15·econ2.linked',{cite:'the output-linked technique',mk:()=>({}),
  say:(p,x,nm)=>'a one-year bond’s coupon, in percent, is '+nm+' points plus the growth of the country’s output, which falls 1% with chance one in four, grows 2% with chance one half and grows 4% with chance one in four; give the chance-weighted coupon, in percent',
  f:x=>qpos(x)&&qlt(x,Q(20))?qa(x,Q(7,4)):null,
  w:x=>W_r15econ2(qa(x,Q(7,4)),[['the middle case is taken as the only one',qa(x,Q(2))],['the three cases are averaged without their chances',qa(x,Q(5,3))],['the growth is left out',x],['the worst case is taken',qlt(Q(1),x)?qa(x,Q(-1)):null]]),
  ln:(x,p,r)=>'¼('+qs(x)+' − 1) + ½('+qs(x)+' + 2) + ¼('+qs(x)+' + 4) = '+r});
sd('15·econ2.points','15·econ2','points over growth',()=>pick([1,2,3,Q(1,2),Q(3,2),Q(5,2)]));
//@st
const SIB_r15econ2={joules:[-9,9],watts:[-9,9],volts:[-9,9],amps:[-9,9],newtons:[-6,9],pascals:[-3,9],hertz:[0,9],ohms:[-3,9],'watt-hours':[0,9],metres:[-9,3],grams:[-6,3],seconds:[-9,0],litres:[-3,0]};
/* an amount the walk can write: SI units as 1.0 to 999.9 with a front part, other units nice (q ≤ 12, p ≤ 60,000) */
const OK_r15econ2=(v,u)=>{ if(!v||!(v.p>0)||!(v.q>=1)||!Number.isInteger(v.p)||!Number.isInteger(v.q)) return false; const w0=String(u).split(' ')[0], T=BigInt(10);
  for(const [w,e] of [['giga',9],['mega',6],['kilo',3],['milli',-3],['micro',-6],['nano',-9],['',0]]){ if(!w0.startsWith(w)) continue; const b=w0.slice(w.length); if(!SIB_r15econ2[b]) continue; const [lo,hi]=SIB_r15econ2[b];
    for(const E of [-9,-6,-3,0,3,6,9]){ if(E<lo||E>hi) continue; const k=e-E+1; let n=BigInt(v.p), d=BigInt(v.q); if(k>=0) n*=T**BigInt(k); else d*=T**BigInt(-k); if(n%d!==BigInt(0)) continue; const t=n/d; if(t>=BigInt(10)&&t<BigInt(10000)) return true; } return false; }
  return v.q<=12&&v.p<=60000; };
const V_r15econ2=(r,u,c)=>{ const o=[]; for(const [v,why] of c){ if(!OK_r15econ2(v,u)||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
const C_r15econ2=(cases,F,W,u,q)=>{ if(!q||!q.v||!(q.v.p>0)||!(q.v.q>=1)) return null; const cs=cases.filter(p=>{ try{ return OK_r15econ2(F(p,q.v),u)&&W(p,q.v).length===3; }catch(e){ return false; } }); if(!cs.length) return null; const cw=cs.filter(p=>F(p,q.v).q===1); return pk(cw.length?cw:cs); }; /* whole answers first, so the walk can go on from them */
/* take-apart: a bond that never comes due is its coupon a year over the rate */
const F_r15econ2_perp=(p,x)=>qd(x,Q(p.r,100)),
  W_r15econ2_perp=(p,x)=>V_r15econ2(F_r15econ2_perp(p,x),'dollars',[[qm(x,Q(p.r,100)),'the coupon is multiplied by the rate'],[qd(x,Q(p.r)),'the rate’s percent is taken as a whole number'],[qa(qd(x,Q(p.r,100)),x),'a coupon is counted today as well'],[qm(x,Q(p.r)),'the coupon is multiplied by the percent']]);
T('15·econ2.perp','15·econ2','dollars a year','dollars','the take-apart technique',
  q=>C_r15econ2([4,5,8,10,2].map(r=>({r})),F_r15econ2_perp,W_r15econ2_perp,'dollars',q),
  p=>'that is the coupon of a bond that never comes due, paid at the end of each year for ever, and money elsewhere earns '+p.r+'% a year; summed as an endless run, it is worth its coupon over the rate: find what it is worth today, in dollars',
  F_r15econ2_perp,W_r15econ2_perp);
/* quote: interest so far, the coupon times the share of the year passed, months of 30 days and years of 360 */
const F_r15econ2_acc=(p,x)=>qm(x,Q(p.m,12)),
  W_r15econ2_acc=(p,x)=>V_r15econ2(F_r15econ2_acc(p,x),'dollars',[[qm(x,Q(12-p.m,12)),'the part of the year still to come is used'],[x,'the whole next coupon is taken as owed to the seller'],[qm(x,Q(p.m,10)),'the months are taken as tenths of a year'],[qm(x,Q(p.m*30,365)),'real days in a year of 365 are mixed with months of 30 days']]);
T('15·econ2.acc','15·econ2','dollars','dollars','the quote technique',
  q=>C_r15econ2([1,2,3,4,6,8,9,10].map(m=>({m})),F_r15econ2_acc,W_r15econ2_acc,'dollars',q),
  p=>'that is the yearly coupon of a bond sold '+p.m+' month'+(p.m===1?'':'s')+' after its last coupon date; the seller is owed the coupon times the share of the year passed, counted in months of 30 days and a year of 360: find that interest so far, in dollars',
  F_r15econ2_acc,W_r15econ2_acc);
/* tax-match: a tax-free rate to the taxed rate that leaves as much, rate ÷ (1 − tax) */
const F_r15econ2_tax=(p,x)=>qd(x,Q(100-p.t,100)),
  W_r15econ2_tax=(p,x)=>V_r15econ2(F_r15econ2_tax(p,x),'percent',[[qm(x,Q(100-p.t,100)),'the tax is taken off the tax-free rate'],[qm(x,Q(100+p.t,100)),'the tax is added on as a share'],[qd(x,Q(p.t,100)),'the rate is divided by the tax rate, not by one less it'],[qa(x,Q(p.t)),'the tax’s percent is added to the rate']]);
T('15·econ2.tax','15·econ2','percent','percent','the tax-match technique',
  q=>qf(q.v)<=20?C_r15econ2([20,25,40,50,35].map(t=>({t})),F_r15econ2_tax,W_r15econ2_tax,'percent',q):null,
  p=>'that is the yearly rate a city bond pays free of tax, to a buyer who pays tax of '+p.t+'% on the interest from other bonds: find the taxed rate that would leave as much after tax, in percent',
  F_r15econ2_tax,W_r15econ2_tax);
/* pledge: one's own money to the most bond it can carry, one over the hold-back, an endless ratio sum */
const F_r15econ2_pledge=(p,x)=>qd(x,Q(p.h,100)),
  W_r15econ2_pledge=(p,x)=>V_r15econ2(F_r15econ2_pledge(p,x),'dollars',[[qd(x,Q(100-p.h,100)),'one round of pledging is counted, not the endless sum'],[qm(x,Q(p.h,100)),'the money is multiplied by the hold-back'],[qd(x,Q(p.h)),'the hold-back’s percent is taken as a whole number'],[qa(x,qm(x,Q(100-p.h,100))),'only two rounds are added']]);
T('15·econ2.pledge','15·econ2','dollars','dollars','the pledge technique',
  q=>C_r15econ2([2,4,5,10,20].map(h=>({h})),F_r15econ2_pledge,W_r15econ2_pledge,'dollars',q),
  p=>'that is one’s own money to buy bonds with; each bond bought is pledged for a loan of all but a hold-back of '+p.h+'% of its worth, and the loan buys more bond, pledged again, round after round: find the most bond it can carry, in dollars',
  F_r15econ2_pledge,W_r15econ2_pledge);
//@src
S('15·econ2.s_coupon','15·econ2','dollars a year','a bond’s coupon',()=>{ const n=pk([20,40,50,60,80,100]), w=pk(WHO); return {v:Q(n),story:w+' looks at a bond on offer at '+AT()+' that pays a coupon of $'+n+' a year.'}; });
S('15·econ2.s_rate','15·econ2','percent','a city bond’s rate',()=>{ const n=pk([2,3,4,5,6]), w=pk(WHO); return {v:Q(n),story:w+' is offered a bond from the city at '+AT()+' that pays '+n+'% a year, free of tax.'}; });
