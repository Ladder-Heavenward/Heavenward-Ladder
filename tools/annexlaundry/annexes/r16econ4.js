/* 16·econ4 Who Gains and Who Loses Under the Demand Curve? (economics, rung 16). Techniques: band, charge-or-cap, patent-length,
   cash, swing. Numbers only from the page: islanders buy q thousand sacks at 20 − q dollars, a floor of 9 and a ceiling of 11 (a harvest
   of 14 has the store buy 3); worth 8 − q/2 and a guessed cost 2 + q, a charge of 6, a true cost 4 + q (the works cuts 2), slopes ½ and
   1 with losses 1/3 and 4/3 for misses of 2/3 and 4/3, the ratio of losses (B/C)²; paint at 2 dollars a tin, q = 12 − p, best price
   7, profit 25 and a triangle of 12.5 a year; cash m = 0.4 − 2i, at i = 0.1 a loss of 0.01 of a year's income; spending worth
   c − c²/400, 100 against 90 or 110 (75 against 74.75). Other floors, harvests, slopes, misses, charges, gaps, rates and swings are
   made-up cases. Every technique linked; the patent's shortest length (counting at 1.1 a year) and the swing's steady equivalent
   (a square root) are left to the page. */
//@nl
const W_r16econ4=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isInteger(v)&&v>0?Q(v):null):v; if(!q||!(q.p>0)||!(q.q>=1)||q.p>999||q.q>12||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
/* band: at the floor F buyers take 20 − F; the store buys the rest of a big harvest */
nl('16·econ4.band',{cite:'the band technique',mk:()=>({F:pick([9,8,10,7])}),
  say:(p,x,nm)=>'islanders buy q thousand sacks of grain at 20 − q dollars a sack, and a band store buys at a floor of '+p.F+' dollars whatever buyers will not take there; this year’s harvest is '+nm+' thousand sacks: give the thousand sacks the store buys',
  f:(x,p)=>{ const n=wh(x); return n&&n>20-p.F&&n<=60?Q(n-(20-p.F)):null; },
  w:(x,p)=>{ const n=wh(x); return W_r16econ4(Q(n-(20-p.F)),[['the floor price is taken off the harvest as if it were sacks',n-p.F],['what buyers take at the floor is given',20-p.F],['the store is taken to buy the whole harvest',n],['the ceiling, 2 dollars above the floor, is used',n-(18-p.F)]]); },
  ln:(x,p,r)=>'buyers take 20 − '+p.F+' = '+(20-p.F)+'; the store buys '+qs(x)+' − '+(20-p.F)+' = '+r});
/* charge-or-cap: the charge's lost gain over the cap's is (B/C)², B the worth line's fall a tonne, C the cost line's rise */
nl('16·econ4.ratio',{cite:'the charge-or-cap technique',mk:()=>({C:pick([Q(1),Q(2),Q(1,2),Q(3)])}),
  say:(p,x,nm)=>'the worth to a town of cutting smoke falls by '+nm+' dollars a tonne for each tonne cut, and the cost of cutting rises by '+qs(p.C)+' dollar'+(qlt(Q(1),p.C)?'s':'')+' a tonne for each; the cost turns out misjudged: give the gain a charge loses, as a share of what a cap loses',
  f:(x,p)=>qpos(x)&&!qe(x,p.C)&&qlt(x,Q(13))?qm(qd(x,p.C),qd(x,p.C)):null,
  w:(x,p)=>W_r16econ4(qm(qd(x,p.C),qd(x,p.C)),[['the slopes’ ratio is not squared',qd(x,p.C)],['the ratio is turned over',qm(qd(p.C,x),qd(p.C,x))],['the ratio is turned over and not squared',qd(p.C,x)]]),
  ln:(x,p,r)=>'(B/C)² = ('+qs(x)+' ÷ '+qs(p.C)+')² = '+r});
/* charge-or-cap: a miss of m tonnes from the best cut loses ½(B + C)m² */
nl('16·econ4.miss',{cite:'the charge-or-cap technique',mk:()=>pick([{B:Q(1,2),C:Q(1)},{B:Q(1),C:Q(1)},{B:Q(1),C:Q(2)},{B:Q(2),C:Q(1)},{B:Q(1,2),C:Q(3,2)}]),
  say:(p,x,nm)=>'the worth of cutting smoke falls by '+qs(p.B)+' dollar'+(qlt(Q(1),p.B)?'s':'')+' a tonne for each tonne cut and the cost of cutting rises by '+qs(p.C)+' dollar'+(qlt(Q(1),p.C)?'s':'')+' a tonne for each; a rule misses the best cut by '+nm+' tonnes: give the gain lost, the area between the two lines over the miss, in dollars',
  f:(x,p)=>qpos(x)&&qlt(x,Q(20))?qm(qm(qa(p.B,p.C),Q(1,2)),qm(x,x)):null,
  w:(x,p)=>W_r16econ4(qm(qm(qa(p.B,p.C),Q(1,2)),qm(x,x)),[['the triangle is not halved',qm(qa(p.B,p.C),qm(x,x))],['the miss is not squared',qm(qm(qa(p.B,p.C),Q(1,2)),x)],['only the cost line’s slope is used',qm(qm(p.C,Q(1,2)),qm(x,x))],['only the worth line’s slope is used',qm(qm(p.B,Q(1,2)),qm(x,x))]]),
  ln:(x,p,r)=>'½ × ('+qs(p.B)+' + '+qs(p.C)+') × '+qs(x)+'² = '+r});
/* patent-length: a lone seller facing q = A − p with cost c sells (A − c)/2 at a margin of (A − c)/2 */
nl('16·econ4.patent',{cite:'the patent-length technique',mk:()=>({}),
  say:(p,x,nm)=>'buyers take q = A − p thousand tins of a patented paint a year at price p, and the most any buyer pays, A, is '+nm+' dollars above the cost of making a tin; give the yearly profit, in thousand dollars, of the patent holder at its best price',
  f:x=>qpos(x)&&qlt(x,Q(60))?qm(qm(x,x),Q(1,4)):null,
  w:x=>W_r16econ4(qm(qm(x,x),Q(1,4)),[['the whole gap is taken as both margin and tins sold',qm(x,x)],['the margin alone is given, not times the tins sold',qm(x,Q(1,2))],['the triangle lost to buyers is given instead',qm(qm(x,x),Q(1,8))],['the gain at the cost price, the whole triangle, is given',qm(qm(x,x),Q(1,2))]]),
  ln:(x,p,r)=>'best margin = tins = '+qs(x)+' ÷ 2: profit = ('+qs(x)+' ÷ 2)² = '+r});
/* cash: with m = 0.4 − 2i, a rate of n hundredths gives up 2n hundredths of cash; the triangle is n² ten-thousandths */
nl('16·econ4.cash',{cite:'the cash technique',mk:()=>({}),
  say:(p,x,nm)=>'households hold cash worth 0.4 − 2i of a year’s income at a bank rate i, and the rate is '+nm+' hundredths; give the gain lost to costly cash, in ten-thousandths of a year’s income',
  f:x=>{ const n=wh(x); return n&&n>0&&n<20?Q(n*n):null; },
  w:x=>{ const n=wh(x); return W_r16econ4(Q(n*n),[['the triangle is not halved',2*n*n],['the rectangle of interest on the cash still held is counted as lost',n*(40-2*n)],['the rectangle is counted with the triangle',n*(40-n)]]); },
  ln:(x,p,r)=>'cash given up = 2 × '+qs(x)+' hundredths; ½ × 2 × '+qs(x)+' × '+qs(x)+' = '+r});
/* swing: worth c − c²/400, spending 100 − s or 100 + s; the average worth falls by s²/400 */
nl('16·econ4.swing',{cite:'the swing technique',mk:()=>({}),
  say:(p,x,nm)=>'a week’s spending c is worth c − c²/400 to a household, and instead of a steady 100 dollars it spends 100 − '+nm+' or 100 + '+nm+', each as likely; give how far its average worth falls below the steady worth',
  f:x=>qpos(x)&&qlt(x,Q(100))?qd(qm(x,x),Q(400)):null,
  w:x=>W_r16econ4(qd(qm(x,x),Q(400)),[['the two years are not averaged',qd(qm(x,x),Q(200))],['the average is halved again',qd(qm(x,x),Q(800))],['the bad year’s fall alone is given',qa(qd(x,Q(2)),qd(qm(x,x),Q(400)))],['the good year’s gain alone is given',qa(qd(x,Q(2)),qn(qd(qm(x,x),Q(400))))]]),
  ln:(x,p,r)=>'fall = '+qs(x)+'² ÷ 400 = '+r});
sd('16·econ4.counts','16·econ4','harvests, rates, swings and gaps',()=>pick([pick([14,12,15,16,18]),pick([10,5,8,4]),pick([10,20,30,40]),Q(1,2)]));
//@st
const F_r16econ4=a=>a.p/a.q;
const NC_r16econ4=v=>!!v&&v.p>0&&v.q>=1&&v.q<=12&&v.p<=60000&&v.p/v.q<=9999;
const V_r16econ4=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!v||!(v.p>0)||!(v.q>=1)||qe(v,r)||!NC_r16econ4(v)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
const SB_r16econ4=(a,b)=>qa(a,Q(-b.p,b.q));
/* charge-or-cap: dollars of charge on each tonne of smoke left to the tonnes a works cuts, where its cost a + q reaches the charge */
T('16·econ4.charge','16·econ4','dollars','tonnes','the charge-or-cap technique',
  (q,c)=>{ if(F_r16econ4(q.v)>40) return null; const a=pk([2,4,1,3].filter(a=>F_r16econ4(q.v)>a+0.5&&NC_r16econ4(SB_r16econ4(q.v,Q(a))))); return a?{a}:null; },
  p=>'that is a town’s charge on each tonne of smoke a works leaves, and cutting the q-th tonne costs the works '+p.a+' + q dollars, so it cuts until that cost reaches the charge: find the tonnes it cuts',
  (p,x)=>SB_r16econ4(x,Q(p.a)),
  (p,x)=>V_r16econ4(SB_r16econ4(x,Q(p.a)),[[x,'the charge is read as tonnes'],[qa(x,Q(p.a)),'the cost’s fixed part is added, not taken off'],[qd(SB_r16econ4(x,Q(p.a)),Q(2)),'the cost line is taken to rise by 2 a tonne']]));
//@src
S('16·econ4.s_charge','16·econ4','dollars','a charge on smoke',()=>{ const n=pk([6,5,8,10,7]), w=pk(WHO); return {v:Q(n),story:w+' reads a town’s new rule at '+AT()+': a works pays a charge on each tonne of smoke it leaves, '+n+' dollars.'}; });
