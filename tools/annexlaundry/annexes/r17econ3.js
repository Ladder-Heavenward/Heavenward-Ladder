/* 17·econ3 How Much Cash Should You Keep in Hand? (economics, rung 17). Techniques: square-root, cube-root, peak, runaway.
   Numbers only from the page: drawing size √(2bY/i), 3 dollars a trip, 24,000 a year, 5 in a hundred; the cash held on average C/2;
   spending doubled raises it by √2, so held cash goes as the square root of spending; keep-back ∛(2cσ²/i), growing with σ to the
   power two thirds and falling with the cube root of i; the share of periods short at most σ²/M²; m = 0.2e^(−2π), the take πm
   greatest at π = 1/a; half again each month for a year. Other spendings, costs, rates, spreads and factors are made-up cases.
   No link: the peak take m₀/(ae) and a steady yearly rate from a monthly factor, 12 ln 1.5, are not exact. */
//@nl
const W_r17econ3=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isInteger(v)&&v>0?Q(v):null):v; if(!q||!(q.p>0)||!(q.q>=1)||q.p>999||q.q>12||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
/* square-root: cash held goes as the square root of spending */
nl('17·econ3.scale',{cite:'the square-root technique',mk:()=>pick([{f:Q(4),r:Q(2),s:'four times'},{f:Q(9),r:Q(3),s:'nine times'},{f:Q(1,4),r:Q(1,2),s:'a quarter of'},{f:Q(16),r:Q(4),s:'sixteen times'}]),
  say:(p,x,nm)=>'a household that spends steadily draws '+nm+' dollars each trip to the bank at the best drawing size; its spending becomes '+p.s+' what it was, the trip cost and interest the same: give the new drawing size, in dollars',
  f:(x,p)=>qpos(x)?qm(x,p.r):null,
  w:(x,p)=>W_r17econ3(qm(x,p.r),[['the cash is taken to grow as the spending',qm(x,p.f)],['the root is put the wrong way up',qd(x,p.r)],['the drawing size is taken to stay the same',x]]),
  ln:(x,p,r)=>qs(x)+' × √'+qs(p.f)+' = '+r});
/* cube-root: the keep-back goes as the spread to the power two thirds, and falls with the cube root of the interest rate */
nl('17·econ3.keep',{cite:'the cube-root technique',mk:()=>pick([{f:8,s:'spread',r:Q(4)},{f:27,s:'spread',r:Q(9)},{f:8,s:'interest rate',r:Q(1,2)},{f:27,s:'interest rate',r:Q(1,3)}]),
  say:(p,x,nm)=>'a stall keeps back '+nm+' dollars against outflows that come at random, the cash that makes the bound on running short plus the interest lost least; then the '+p.s+' becomes '+p.f+' times as large: give the new keep-back, in dollars',
  f:(x,p)=>qpos(x)?qm(x,p.r):null,
  w:(x,p)=>W_r17econ3(qm(x,p.r),p.s==='spread'?[['the keep-back is taken to grow as the spread',qm(x,Q(p.f))],['the power one third is used, not two thirds',qm(x,Q(p.f===8?2:3))],['the spread is squared and not rooted',qm(x,Q(p.f*p.f))]]
    :[['the keep-back is divided by the whole factor',qd(x,Q(p.f))],['the cube root is taken but the keep-back raised',qm(x,Q(p.f===8?2:3))],['the power two thirds is used, as for the spread',qd(x,Q(p.f===8?4:9))]]),
  ln:(x,p,r)=>p.s==='spread'?qs(x)+' × '+p.f+'^(2/3) = '+r:qs(x)+' ÷ ∛'+p.f+' = '+r});
/* cube-root: the share of periods short is at most σ²/M², from the far-from-the-mean bound */
nl('17·econ3.bound',{cite:'the cube-root technique',mk:()=>({}),
  say:(p,x,nm)=>'a stall keeps back '+nm+' times the spread of its weekly outflows, which average 0; give the most the far-from-the-mean bound lets the share of weeks short be',
  f:x=>qpos(x)&&qlt(Q(1),x)&&x.p<=31?qd(Q(1),qm(x,x)):null,
  w:x=>W_r17econ3(qd(Q(1),qm(x,x)),[['the ratio is not squared',qd(Q(1),x)],['the share not short is given',qsub(Q(1),qd(Q(1),qm(x,x)))],['the ratio is cubed, as in the keep-back',qd(Q(1),qm(x,qm(x,x)))]]),
  ln:(x,p,r)=>'σ²/M² = 1 ÷ '+qs(x)+'² = '+r});
/* peak: held cash m₀e^(−aπ) makes the take πm greatest at π = 1/a */
nl('17·econ3.peak',{cite:'the peak technique',mk:()=>({}),
  say:(p,x,nm)=>'the cash people hold falls by the same factor for each step of inflation, as m₀ times e to the minus '+nm+' times the yearly rate; give the rate at which the take from printing is greatest, in hundredths a year',
  f:x=>qpos(x)&&qlt(x,Q(21))?qd(Q(100),x):null,
  w:x=>W_r17econ3(qd(Q(100),x),[['the factor is taken as the rate',qm(x,Q(100))],['the rate is halved',qd(Q(50),x)],['the rate is doubled',qd(Q(200),x)]]),
  ln:(x,p,r)=>'π = 1/a = 1 ÷ '+qs(x)+' = '+r+' hundredths'});
/* runaway: prices multiplied by the same factor each month, over a few months */
nl('17·econ3.months',{cite:'the runaway technique',mk:()=>({n:pick([2,3])}),
  say:(p,x,nm)=>'prices are multiplied by '+nm+' each month; give the factor they are multiplied by over '+p.n+' months',
  f:(x,p)=>qpos(x)&&qlt(Q(1),x)&&qlt(x,Q(11))?qpow(x,p.n):null,
  w:(x,p)=>W_r17econ3(qpow(x,p.n),[['the monthly rises are added, not multiplied',qa(Q(1),qm(qsub(x,Q(1)),Q(p.n)))],['the factor is multiplied by the months',qm(x,Q(p.n))],['the rise is given, not the factor',qsub(qpow(x,p.n),Q(1))]]),
  ln:(x,p,r)=>qs(x)+'^'+p.n+' = '+r});
sd('17·econ3.counts','17·econ3','cash, ratios and factors',()=>pick([pick([200,400,500,600,1000,1200]),pick([2,3,4,5]),pick([Q(3,2),Q(5,4),2,3])]));
//@st
const SI_r17econ3=v=>{ if(!v||!(v.p>0)||!(v.q>=1)) return false; for(const E of [9,6,3,0,-3,-6,-9]){ const k=1-E; let n=v.p, d=v.q; if(k>=0) n=n*Math.pow(10,k); else d=d*Math.pow(10,-k); if(n%d===0){ const t=n/d; if(t>=10&&t<10000) return true; } } return false; };
const OK_r17econ3=v=>!!v&&v.p>0&&v.q>=1&&nice(v)&&SI_r17econ3(v);
const V_r17econ3=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!OK_r17econ3(v)||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
const RT_r17econ3=v=>{ if(!v||!(v.p>0)) return null; const a=Math.round(Math.sqrt(v.p)), b=Math.round(Math.sqrt(v.q)); return a*a===v.p&&b*b===v.q?Q(a,b):null; };
const I_r17econ3=[[Q(1,20),'5'],[Q(1,25),'4'],[Q(1,50),'2'],[Q(1,10),'10'],[Q(1,100),'1'],[Q(1,40),'2.5']];
/* square-root: dollars of steady yearly spending to the drawing size, √(2bY/i) */
T('17·econ3.draw','17·econ3','dollars','dollars','the square-root technique',
  (q,c)=>{ if(qf(q.v)>200000) return null; const cs=[]; [1,2,3,4,5,8,10].forEach(b=>I_r17econ3.forEach(([i,s])=>{ const r=RT_r17econ3(qd(qm(Q(2*b),q.v),i)); if(r&&OK_r17econ3(r)&&qf(r)<qf(q.v)) cs.push({b,i,s,r}); })); return cs.length?pk(cs):null; },
  p=>'that is a year’s steady spending in cash, drawn from an account paying '+p.s+' in a hundred a year, each trip to draw costing '+p.b+' dollar'+(p.b===1?'':'s')+'; the drawing size that keeps the year’s cost least is the square root of 2 times the trip cost times the spending over the interest rate: find it in dollars',
  (p,x)=>RT_r17econ3(qd(qm(Q(2*p.b),x),p.i)),
  (p,x)=>V_r17econ3(p.r,[[qd(p.r,Q(2)),'the average cash held is given, not the drawing size'],[qm(p.r,p.i),'the interest rate is multiplied in, not divided'],[qd(p.r,Q(p.b)),'the trip cost is put under the line'],[qd(p.r,Q(10)),'the rate is used as '+p.s+', not as hundredths']]));
/* square-root: dollars drawn each trip to the interest lost a year on the cash held, the rate on half the draw */
T('17·econ3.lost','17·econ3','dollars','dollars a year','the square-root technique',
  q=>{ const i=pk(I_r17econ3.filter(([i])=>OK_r17econ3(qm(q.v,qd(i,Q(2)))))); return i?{i:i[0],s:i[1]}:null; },
  p=>'that is the cash drawn on each trip, spent steadily down to nothing before the next, so half of it is held on average; it could earn '+p.s+' in a hundred a year in the bank: find the interest lost a year, in dollars',
  (p,x)=>qm(x,qd(p.i,Q(2))),
  (p,x)=>V_r17econ3(qm(x,qd(p.i,Q(2))),[[qm(x,p.i),'the whole draw is taken as held'],[qd(x,Q(2)),'the interest rate is left out'],[qm(x,qd(qm(p.i,Q(100)),Q(2))),'the rate is used as '+p.s+', not as hundredths']]));
//@src
S('17·econ3.s_spend','17·econ3','dollars','a year’s spending in cash',()=>{ const n=pk([10000,12500,18000,20000,24000,25000,40000,50000]), w=pk(WHO); return {v:Q(n),story:w+' spends steadily in cash at '+AT()+', paid '+n.toLocaleString('en-US')+' dollars a year.'}; });
S('17·econ3.s_draw','17·econ3','dollars','cash drawn on a trip',()=>{ const n=pk([200,400,500,800,1000,2000]), w=pk(WHO); return {v:Q(n),story:w+' draws '+n.toLocaleString('en-US')+' dollars in cash on each trip to the bank at '+AT()+'.'}; });
