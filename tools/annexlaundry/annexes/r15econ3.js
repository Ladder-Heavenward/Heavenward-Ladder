/* 15·econ3 Why Would Two Borrowers Swap Their Payments? (economics, rung 15). Techniques: rate-for-later, swap, shared-gain,
   changing-sum, asset-swap, funding, carry. Numbers only from the page: worth now of 1 due in one, two and three years 0.96, 0.92, 0.87,
   the floating row on one worth one less the last of them; fixed gaps 1.5% and floating gaps 0.7%, a gain of 0.8%; an index return of
   8% against the reference 4% plus 0.5%, $35,000 on $1,000,000; a day's payment of a tenth of the gap; wheat at $200 a tonne, money at 5%,
   storage $6 a tonne, an in-hand worth of $4. Other rates, gaps and shares are made-up cases.
   No link: rate-for-later and changing-sum need two or more worths now at once (and 1.05²/1.04 is not a short fraction); the swap's
   fair fixed rate, 0.13 over 2.75, is not a fraction the walk can show, so only its floating row is linked. */
//@nl
const W_r15econ3=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isInteger(v)&&v>0?Q(v):null):v; if(!q||!(q.p>0)||!(q.q>=1)||q.p>999||q.q>12||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
/* shared-gain: the gain to share is the difference of the two gaps */
nl('15·econ3.gain',{cite:'the shared-gain technique',mk:()=>pick([{g:Q(7,10),s:'0.7'},{g:Q(1,2),s:'0.5'},{g:Q(3,10),s:'0.3'},{g:Q(1,4),s:'0.25'}]),
  say:(p,x,nm)=>'a safe borrower’s fixed rate is '+nm+' percentage points below a less safe one’s, and its floating margin '+p.s+' points below; each borrows where it is relatively cheaper and they swap: give the gain to share, in points',
  f:(x,p)=>qpos(x)&&qlt(p.g,x)&&qlt(x,Q(10))?qa(x,qn(p.g)):null,
  w:(x,p)=>W_r15econ3(qa(x,qn(p.g)),[['the two gaps are added',qa(x,p.g)],['the safe borrower is taken to gain nothing, being cheaper at both, so the fixed gap alone is counted',x],['half the difference is given, as if the gain were only one side’s',qd(qa(x,qn(p.g)),Q(2))]]),
  ln:(x,p,r)=>qs(x)+' − '+p.s+' = '+r});
sd('15·econ3.gaps','15·econ3','gaps in fixed rates',()=>pick([Q(3,2),1,2,Q(5,4),Q(6,5),Q(9,10)]));
//@st
const SIB_r15econ3={joules:[-9,9],watts:[-9,9],volts:[-9,9],amps:[-9,9],newtons:[-6,9],pascals:[-3,9],hertz:[0,9],ohms:[-3,9],'watt-hours':[0,9],metres:[-9,3],grams:[-6,3],seconds:[-9,0],litres:[-3,0]};
/* an amount the walk can write: SI units as 1.0 to 999.9 with a front part, other units nice (q ≤ 12, p ≤ 60,000) */
const OK_r15econ3=(v,u)=>{ if(!v||!(v.p>0)||!(v.q>=1)||!Number.isInteger(v.p)||!Number.isInteger(v.q)) return false; const w0=String(u).split(' ')[0], T=BigInt(10);
  for(const [w,e] of [['giga',9],['mega',6],['kilo',3],['milli',-3],['micro',-6],['nano',-9],['',0]]){ if(!w0.startsWith(w)) continue; const b=w0.slice(w.length); if(!SIB_r15econ3[b]) continue; const [lo,hi]=SIB_r15econ3[b];
    for(const E of [-9,-6,-3,0,3,6,9]){ if(E<lo||E>hi) continue; const k=e-E+1; let n=BigInt(v.p), d=BigInt(v.q); if(k>=0) n*=T**BigInt(k); else d*=T**BigInt(-k); if(n%d!==BigInt(0)) continue; const t=n/d; if(t>=BigInt(10)&&t<BigInt(10000)) return true; } return false; }
  return v.q<=12&&v.p<=60000; };
const V_r15econ3=(r,u,c)=>{ const o=[]; for(const [v,why] of c){ if(!OK_r15econ3(v,u)||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
const C_r15econ3=(cases,F,W,u,q)=>{ if(!q||!q.v||!(q.v.p>0)||!(q.v.q>=1)) return null; const cs=cases.filter(p=>{ try{ return OK_r15econ3(F(p,q.v),u)&&W(p,q.v).length===3; }catch(e){ return false; } }); if(!cs.length) return null; const cw=cs.filter(p=>F(p,q.v).q===1); return pk(cw.length?cw:cs); }; /* whole answers first, so the walk can go on from them */
/* swap: a sum owed to the worth now of the floating row, sum × (1 − worth now of one at the last date): a collapsing sum */
const F_r15econ3_float=(p,x)=>qm(x,qa(Q(1),qn(p.v))),
  W_r15econ3_float=(p,x)=>V_r15econ3(F_r15econ3_float(p,x),'dollars',[[qm(x,p.v),'the worth now of one at the last date is given, not one less it'],[qm(x,Q(p.n*4,100)),'the first year’s rate, 4%, is taken for every year'],[qm(x,qm(Q(p.n),qa(Q(1),qn(p.v)))),'one less the last worth now is counted again for every year'],[qd(qm(x,qa(Q(1),qn(p.v))),Q(p.n)),'the row is shared out over the years']]);
T('15·econ3.float','15·econ3','dollars','dollars','the swap technique',
  q=>C_r15econ3([[3,Q(87,100),'0.96, 0.92 and 0.87'],[2,Q(23,25),'0.96 and 0.92']].map(([n,v,s])=>({n,v,s})),F_r15econ3_float,W_r15econ3_float,'dollars',q),
  p=>'that is the sum a swap runs on for '+p.n+' years, its floating side paying each year’s one-year rate on it; the worth now of 1 due in each year is '+p.s+', and each floating payment, locked by a rate for later, collapses in the sum to one less the last worth now: find what the floating row is worth today, in dollars',
  F_r15econ3_float,W_r15econ3_float);
/* asset-swap: the sum to what the holder of the whole-return leg receives net, sum × (return − reference − margin) */
const F_r15econ3_asset=(p,x)=>qm(x,Q(p.e,1000)),
  W_r15econ3_asset=(p,x)=>V_r15econ3(F_r15econ3_asset(p,x),'dollars',[[qm(x,Q(p.e-p.d,1000)),'the dividends are left out of the return'],[qm(x,Q(p.e+p.m,1000)),'the margin is left out'],[qm(x,Q(p.R,1000)),'the whole return is taken as received, the reference rate and margin not paid'],[qm(x,Q(p.e,100)),'the percent is read as tenths']]);
T('15·econ3.asset','15·econ3','dollars','dollars','the asset-swap technique',
  q=>C_r15econ3([{R:80,d:20,f:40,m:5},{R:60,d:10,f:40,m:10},{R:100,d:30,f:50,m:10},{R:70,d:20,f:30,m:5}].map(o=>Object.assign(o,{e:o.R-o.f-o.m})),F_r15econ3_asset,W_r15econ3_asset,'dollars',q),
  p=>'that is the sum a swap runs on for a year: one side gets an index’s whole return, a price rise of '+((p.R-p.d)/10)+'% plus dividends of '+(p.d/10)+'%, and pays the reference rate of '+(p.f/10)+'% plus a margin of '+(p.m/10)+'%: find what the whole-return side receives, net, in dollars',
  F_r15econ3_asset,W_r15econ3_asset);
/* funding: the gap between a never-ending contract and its asset to the day's payment, a fixed share of the gap */
const F_r15econ3_fund=(p,x)=>qd(x,Q(p.k)),
  W_r15econ3_fund=(p,x)=>V_r15econ3(F_r15econ3_fund(p,x),'dollars',[[qm(x,Q(p.k)),'the gap is multiplied by '+p.k+', not divided'],[x,'the whole gap is paid each day'],[qd(qm(x,Q(365)),Q(p.k)),'the payment is counted for a year, not a day'],[qd(x,Q(100*p.k)),'the share is read as a percent']]);
T('15·econ3.fund','15·econ3','dollars','dollars','the funding technique',
  q=>C_r15econ3([10,20,8,5].map(k=>({k})),F_r15econ3_fund,W_r15econ3_fund,'dollars',q),
  p=>'that is how far a never-ending contract on gold trades above gold, an ounce each; every day the holders who gain when it rises pay those who gain when it falls one '+({10:'tenth',20:'twentieth',8:'eighth',5:'fifth'})[p.k]+' of the gap: find the day’s payment on one ounce, in dollars',
  F_r15econ3_fund,W_r15econ3_fund);
/* carry: today's price to the price for delivery in a year, price × (1 + rate) + storage − in-hand worth */
const F_r15econ3_carry=(p,x)=>qa(qm(x,Q(100+p.r,100)),Q(p.s-p.h)),
  W_r15econ3_carry=(p,x)=>V_r15econ3(F_r15econ3_carry(p,x),'dollars',[[qa(qm(x,Q(100+p.r,100)),Q(p.s+p.h)),'the in-hand worth is added, not taken off'],[qa(x,Q(p.s-p.h)),'the interest on the price is left out'],[qa(qm(qa(x,Q(p.s)),Q(100+p.r,100)),Q(-p.h)),'the storage is grown at the rate too'],[qm(x,Q(100+p.r,100)),'the storage and the in-hand worth are left out']]);
T('15·econ3.carry','15·econ3','dollars','dollars','the carry technique',
  q=>qf(q.v)>=20&&qf(q.v)<=5000?C_r15econ3([[5,6,4],[5,6,2],[4,8,4],[10,5,3]].map(([r,s,h])=>({r,s,h})),F_r15econ3_carry,W_r15econ3_carry,'dollars',q):null,
  p=>'that is the price of a tonne of grain today; money earns '+p.r+'% a year, storing a tonne for a year costs $'+p.s+', and grain in hand is worth $'+p.h+' a tonne a year: find the price for delivery in a year, in dollars',
  F_r15econ3_carry,W_r15econ3_carry,{par:1});
//@src
S('15·econ3.s_sum','15·econ3','dollars','the sum a swap runs on',()=>{ const n=pk([1000,2000,5000,10000,20000,50000]), w=pk(WHO); return {v:Q(n),story:w+'’s firm at '+AT()+' owes $'+n.toLocaleString('en-US')+' at a floating rate.'}; });
S('15·econ3.s_wheat','15·econ3','dollars','wheat today',()=>{ const n=pk([180,200,220,240,300]), w=pk(WHO); return {v:Q(n),story:w+' prices wheat at a grain store at '+AT()+': $'+n+' a tonne today.'}; });
