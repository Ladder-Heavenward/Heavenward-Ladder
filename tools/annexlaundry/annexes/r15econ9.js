/* 15·econ9 How Well Did the Fund Really Do? (economics, rung 15). Techniques: unit, chaining, savers'-rate, fee, splitting,
   equal-money, path, rules, build-up. Numbers only from the page: holdings 10,400 + 600 less 200 owed over 1,000 units is 10.80;
   +20% then −10% chain to 1.2 × 0.9 = 1.08; a 2% yearly fee, then a fifth of the gain above a bar of 110 (125 before fees, 120 after);
   equal money at 10, 5 and 10 buys at 2pq/(p + q) a unit for two prices; payout 2 + earnings growth 5 + buyback 1 − drift 0.5 = 7.5;
   a worst fall from 1,000 to 500 is a half.
   Other prices, fees and returns are cases.
   No link: savers'-rate (needs the root of a quadratic, √47.32, no exact rational), splitting (its parts are products of percent points
   that leave the small fractions a link can carry) and path (its buys follow a table of targets, not one amount). */
//@nl
const W3_r15econ9=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isInteger(v)&&v>0?Q(v):null):v; if(!q||!(q.p>0)||q.p>999||q.q>12||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
/* chaining: a rise of x% then a fall of f%: growth factors multiply */
nl('15·econ9.chain',{cite:'the chaining technique',mk:()=>({f:pick([10,20,5,25])}),
  say:(p,x,nm)=>'a fund’s unit rises '+nm+'% in one year and falls '+p.f+'% the next; give its return over the two years, in percent',
  f:(x,p)=>{ if(!qpos(x)) return null; const r=qsub(qd(qm(qa(Q(100),x),Q(100-p.f)),Q(100)),Q(100)); return qpos(r)?r:null; },
  w:(x,p)=>W3_r15econ9(qsub(qd(qm(qa(Q(100),x),Q(100-p.f)),Q(100)),Q(100)),[['the two returns are added, not their factors multiplied',qsub(x,Q(p.f))],['the two returns are averaged',qd(qsub(x,Q(p.f)),Q(2))],['the fall is taken as a rise',qsub(qd(qm(qa(Q(100),x),Q(100+p.f)),Q(100)),Q(100))]]),
  ln:(x,p,r)=>'(100 + '+qs(x)+') × (100 − '+p.f+') ÷ 100 − 100 = '+r});
/* equal-money: equal money at two prices buys at money over units, 2pq/(p + q) */
nl('15·econ9.equal',{cite:'the equal-money technique',mk:()=>({q:pick([5,10,4,20,6,12])}),
  say:(p,x,nm)=>'a saver puts the same money into a fund twice, once when a unit costs '+nm+' dollars and once when it costs '+p.q+'; give the average cost of a unit, in dollars',
  f:(x,p)=>qpos(x)&&!qe(x,Q(p.q))?qd(qm(Q(2*p.q),x),qa(x,Q(p.q))):null,
  w:(x,p)=>W3_r15econ9(qd(qm(Q(2*p.q),x),qa(x,Q(p.q))),[['the average of the two prices is taken',qd(qa(x,Q(p.q)),Q(2))],['the lower price is taken',qlt(x,Q(p.q))?x:Q(p.q)],['the 2 is left out',qd(qm(Q(p.q),x),qa(x,Q(p.q)))]]),
  ln:(x,p,r)=>'2 × '+qs(x)+' × '+p.q+' ÷ ('+qs(x)+' + '+p.q+') = '+r});
/* rules: a rule's worst fall, the drop from a peak to a later low as a part of the peak */
nl('15·econ9.fall',{cite:'the rules technique',mk:()=>({L:pick([500,750,800,600,400,40,50,60,75,80,100,150])}),
  say:(p,x,nm)=>'a rule’s value climbs to a peak of '+nm+' dollars and later sinks to '+p.L+' dollars, its lowest after that peak; give its worst fall, as a part of the peak',
  f:(x,p)=>qlt(Q(p.L),x)?qd(qsub(x,Q(p.L)),x):null,
  w:(x,p)=>W3_r15econ9(qd(qsub(x,Q(p.L)),x),[['the drop is taken as a part of the low',qd(qsub(x,Q(p.L)),Q(p.L))],['the low as a part of the peak is given',qd(Q(p.L),x)],['the drop in dollars is given, not as a part of the peak',qsub(x,Q(p.L))]]),
  ln:(x,p,r)=>'('+qs(x)+' − '+p.L+') ÷ '+qs(x)+' = '+r});
/* build-up: the return ahead is about the payout, plus earnings growth, plus buybacks, plus the drift of the price paid for earnings */
nl('15·econ9.build',{cite:'the build-up technique',mk:()=>pick([{y:2,b:1,d:Q(-1,2)},{y:3,b:0,d:Q(-1)},{y:1,b:2,d:Q(-1,2)},{y:2,b:1,d:Q(1,2)}]),
  say:(p,x,nm)=>'a market’s companies pay out '+p.y+'% of the price a year, their earnings grow '+nm+'% a year, they buy back '+p.b+'% of their shares a year, and the price paid for a dollar of earnings drifts by '+qs(p.d)+'% a year; give the built-up return, in percent a year',
  f:(x,p)=>{ if(!qpos(x)) return null; const r=qa(qa(qa(x,Q(p.y)),Q(p.b)),p.d); return qpos(r)?r:null; },
  w:(x,p)=>W3_r15econ9(qa(qa(qa(x,Q(p.y)),Q(p.b)),p.d),[['the part paid out is left out',qa(qa(x,Q(p.b)),p.d)],['the drift is left out',qa(qa(x,Q(p.y)),Q(p.b))],['the buybacks are taken off, as if fewer shares meant less',qa(qsub(qa(x,Q(p.y)),Q(p.b)),p.d)],['only the growth of earnings is taken',x]]),
  ln:(x,p,r)=>p.y+' + '+qs(x)+' + '+p.b+' + ('+qs(p.d)+') = '+r});
sd('15·econ9.amounts','15·econ9','returns, prices and peaks',()=>pick([20,10,5,25,4,6,8,1000,1200,2000,3,15]));
//@st
const OK_r15econ9=v=>{ if(!v||!(v.p>0)||!(v.q>=1)||v.p/v.q<1||v.p/v.q>99999) return false; let t=v,k=0; while(t.q!==1&&k<4){ t=qm(t,Q(10)); k++; } return t.q===1&&String(t.p).replace(/0+$/,'').length<=4; };
const V3_r15econ9=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!OK_r15econ9(v)||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
const SUB_r15econ9=(a,b)=>qa(a,qn(b));
const LT_r15econ9=(a,b)=>a.p*b.q<b.p*a.q;
/* unit: what a fund holds to one unit's value, holdings less what it owes over the units */
T('15·econ9.unit','15·econ9','dollars','dollars','the unit technique',
  (q,c)=>{ const z=pk([[200,1000],[100,500],[500,1000],[200,200],[400,2000],[100,100]].filter(([B,N])=>qf(q.v)>B&&OK_r15econ9(qd(SUB_r15econ9(q.v,Q(B)),Q(N))))); return z?{B:z[0],N:z[1]}:null; },
  p=>'that is what a small fund holds in shares and cash; it owes '+p.B+' dollars in bills not yet paid and has issued '+p.N.toLocaleString('en-US')+' units: find the value of one unit, in dollars',
  (p,x)=>qd(SUB_r15econ9(x,Q(p.B)),Q(p.N)),
  (p,x)=>V3_r15econ9(qd(SUB_r15econ9(x,Q(p.B)),Q(p.N)),[[qd(x,Q(p.N)),'the bills owed are forgotten'],[qd(qa(x,Q(p.B)),Q(p.N)),'the bills are added instead of taken off'],[SUB_r15econ9(qd(x,Q(p.N)),Q(p.B)),'the whole of the bills is taken off each unit'],[qd(SUB_r15econ9(x,Q(2*p.B)),Q(p.N)),'the bills are taken off twice']]));
/* fee: a unit's value before fees to its value after: the yearly fee first, then a share of the gain above the bar */
T('15·econ9.fee','15·econ9','dollars','dollars','the fee technique',
  (q,c)=>{ const z=pk([[2,5,110],[2,5,100],[1,10,100],[2,5,105],[1,5,120]].filter(([a,s,b])=>{ const y=qm(q.v,Q(100-a,100)); return qf(q.v)<=2000&&LT_r15econ9(Q(b),y)&&OK_r15econ9(SUB_r15econ9(y,qd(SUB_r15econ9(y,Q(b)),Q(s)))); })); return z?{a:z[0],s:z[1],b:z[2]}:null; },
  p=>'that is a fund unit’s value at the year’s end before fees; the fund first takes '+p.a+'% of it, then a '+(p.s===5?'fifth':'tenth')+' of the gain above a bar of '+p.b+' dollars, the higher of its old peak and its floor rate: find the unit’s value after fees, in dollars',
  (p,x)=>{ const y=qm(x,Q(100-p.a,100)); return SUB_r15econ9(y,qd(SUB_r15econ9(y,Q(p.b)),Q(p.s))); },
  (p,x)=>{ const y=qm(x,Q(100-p.a,100)), r=SUB_r15econ9(y,qd(SUB_r15econ9(y,Q(p.b)),Q(p.s))); return V3_r15econ9(r,[[SUB_r15econ9(x,qd(SUB_r15econ9(x,Q(p.b)),Q(p.s))),'the yearly fee is forgotten'],[y,'the share of gain is forgotten'],[SUB_r15econ9(y,qd(SUB_r15econ9(x,Q(p.b)),Q(p.s))),'the share is charged on the gain before the yearly fee'],[qm(SUB_r15econ9(x,qd(SUB_r15econ9(x,Q(p.b)),Q(p.s))),Q(100-p.a,100)),'the share of gain is taken first and the yearly fee after']]); });
//@src
S('15·econ9.s_club','15·econ9','dollars','a savings club’s holdings',()=>{ const n=pk([5200,10200,11000,20500,40400]), w=pk(WHO); return {v:Q(n),story:w+' adds up a savings club’s shares and cash at '+AT()+': '+n.toLocaleString('en-US')+' dollars.'}; });
S('15·econ9.s_unit','15·econ9','dollars','a unit before fees',()=>{ const n=pk([125,150,175,200,250]), w=pk(WHO); return {v:Q(n),story:w+' sees at '+AT()+' that a unit of a fund stands at '+n+' dollars at the year’s end, before fees.'}; });
