/* 15·econ6 What Sets the Rent on a Piece of Land? (economics, rung 15). Techniques: rent-over-rate, comparison, free-month,
   coming-back, top-bid, pull, region, land-tax, shared-cost, rent-gap, feedback. Numbers only from the page: net rent 30,000 at a
   rent rate of 6% gives 500,000, and the rent rate is the rate wanted (8%) less the rent's growth (2%); own cash earns c + (c − r) L/E
   (6% + 1% × 3 = 9%); wear 10 years into a life of 50 takes 10/50 of the new cost; wheat 300 − 20d against grazing 120 − 5d crosses at
   12 miles; pulls of people over distance squared, 90,000 and 10,000 people 40 miles apart meet 10 miles from the smaller; a region's
   share over the nation's (10% over 2%: 5); a land tax of 2,000 at 5% takes 40,000 off the price; the rent gap 0.5y − 4 thousand a
   year against a rebuild of 200 thousand at 5% pays from year 28; a first fall that sets off falls 6/10 as big comes to 1/(1 − 0.6).
   Other rents, rates and sizes are cases.
   No link: free-month and coming-back (each needs sixty months or twenty years of discounting, no exact small case), shared-cost (its
   finding, total rent equals the shared cost, moves no amount). */
//@nl
const W3_r15econ6=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isInteger(v)&&v>0?Q(v):null):v; if(!q||!(q.p>0)||q.p>999||q.q>12||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
/* pull: two towns, the larger k times the people of the smaller (k a square), D miles apart; equal pull D/(1 + √k) from the smaller */
nl('15·econ6.pull',{cite:'the pull technique',mk:()=>pick([{k:Q(4),s:Q(2)},{k:Q(9),s:Q(3)},{k:Q(16),s:Q(4)},{k:Q(25),s:Q(5)},{k:Q(9,4),s:Q(3,2)}]),
  say:(p,x,nm)=>'a town’s pull is its people over the square of the distance to it; one town has '+qs(p.k)+' times the people of another, and they are '+nm+' miles apart; give how many miles from the smaller town the two pulls are equal',
  f:(x,p)=>qpos(x)?qd(x,qa(Q(1),p.s)):null,
  w:(x,p)=>W3_r15econ6(qd(x,qa(Q(1),p.s)),[['the line is taken to be halfway',qd(x,Q(2))],['the square is forgotten, so the people are used as they are',qd(x,qa(Q(1),p.k))],['the distance from the larger town is given',qd(qm(x,p.s),qa(Q(1),p.s))]]),
  ln:(x,p,r)=>'(D − x)/x = √'+qs(p.k)+' = '+qs(p.s)+', so x = '+qs(x)+' ÷ (1 + '+qs(p.s)+') = '+r});
/* top-bid: wheat bids a − 20d an acre, grazing 120 − 5d; wheat gives way where the two are equal */
nl('15·econ6.ring',{cite:'the top-bid technique',mk:()=>({}),
  say:(p,x,nm)=>'around a market town wheat bids '+nm+' − 20d dollars an acre and grazing 120 − 5d, d the miles out; give the miles at which wheat gives way to grazing',
  f:x=>qlt(Q(120),x)?qd(qsub(x,Q(120)),Q(15)):null,
  w:x=>W3_r15econ6(qd(qsub(x,Q(120)),Q(15)),[['the miles where wheat’s bid reaches nothing are given',qd(x,Q(20))],['the slopes are added instead of taken one from the other',qd(qsub(x,Q(120)),Q(25))],['the intercepts are added instead of taken one from the other',qd(qa(x,Q(120)),Q(15))]]),
  ln:(x,p,r)=>qs(x)+' − 20d = 120 − 5d: d = ('+qs(x)+' − 120) ÷ 15 = '+r});
/* region: the region's share of jobs in a trade over the nation's share */
nl('15·econ6.region',{cite:'the region technique',mk:()=>({n:pick([2,4,5,10])}),
  say:(p,x,nm)=>'in a valley '+nm+'% of jobs are on farms, and in the whole nation '+p.n+'% are; give how many times the nation’s share of farm work the valley does',
  f:(x,p)=>qpos(x)?qd(x,Q(p.n)):null,
  w:(x,p)=>W3_r15econ6(qd(x,Q(p.n)),[['the shares are taken one from the other',qsub(x,Q(p.n))],['the ratio is turned over',qd(Q(p.n),x)],['the shares are multiplied',qm(x,Q(p.n))]]),
  ln:(x,p,r)=>qs(x)+' ÷ '+p.n+' = '+r});
/* rent-gap: rebuilding pays once the gap 0.5y − 4 thousand a year, counted forever at 5%, passes the rebuild cost */
nl('15·econ6.gap',{cite:'the rent-gap technique',mk:()=>({}),
  say:(p,x,nm)=>'a plot’s rent gap is 0.5y − 4 thousand dollars a year, y years after building, and clearing and building again costs '+nm+' thousand dollars at a rate of 5%; give the year from which rebuilding pays',
  f:x=>qpos(x)?qa(qd(x,Q(10)),Q(8)):null,
  w:x=>W3_r15econ6(qa(qd(x,Q(10)),Q(8)),[['the gap’s start of −4 is left out',qd(x,Q(10))],['the gap is set against the cost for one year only',qa(qm(x,Q(2)),Q(8))],['the −4 is taken with the wrong sign',qsub(qd(x,Q(10)),Q(8))]]),
  ln:(x,p,r)=>'(0.5y − 4) ÷ 0.05 = '+qs(x)+': y = '+qs(x)+' ÷ 10 + 8 = '+r});
/* feedback: each change sets off a further one a fixed share of the last, so the total is the first over one less the share */
nl('15·econ6.feedback',{cite:'the feedback technique',mk:()=>({s:pick([Q(3,5),Q(1,2),Q(2,3),Q(3,4)])}),
  say:(p,x,nm)=>'a street’s rents first fall by '+nm+' thousand dollars, and each round of neglect sets off a further fall '+qs(p.s)+' the size of the last; give the whole fall, in thousands of dollars',
  f:(x,p)=>qpos(x)?qd(x,qsub(Q(1),p.s)):null,
  w:(x,p)=>W3_r15econ6(qd(x,qsub(Q(1),p.s)),[['only the first further round is added',qm(x,qa(Q(1),p.s))],['the first fall is divided by the share',qd(x,p.s)],['the first fall is left out of the total',qd(qm(x,p.s),qsub(Q(1),p.s))]]),
  ln:(x,p,r)=>qs(x)+' ÷ (1 − '+qs(p.s)+') = '+r});
sd('15·econ6.sizes','15·econ6','sizes, bids and costs',()=>pick([4,9,16,25,Q(9,4),36,150,180,210,240,300,100,200,1,2,3,10]));
//@st
const OK_r15econ6=v=>{ if(!v||!(v.p>0)||!(v.q>=1)||v.p/v.q<1||v.p/v.q>99999) return false; let t=v,k=0; while(t.q!==1&&k<4){ t=qm(t,Q(10)); k++; } return t.q===1&&String(t.p).replace(/0+$/,'').length<=4; };
const V3_r15econ6=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!OK_r15econ6(v)||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
/* rent-over-rate: a building's net rent to its price, net rent over (rate wanted − growth) */
T('15·econ6.price','15·econ6','dollars a year','dollars','the rent-over-rate technique',
  q=>{ const z=pk([[8,2],[10,4],[7,2],[9,4],[6,1],[8,3],[10,5]].filter(([i,g])=>OK_r15econ6(qm(q.v,Q(100,i-g))))); return z?{i:z[0],g:z[1]}:null; },
  p=>'that is a building’s net rent, after repairs, insurance, tax and empty months, and it is expected to grow '+p.g+'% a year while a buyer wants '+p.i+'% a year: find the building’s price in dollars',
  (p,x)=>qm(x,Q(100,p.i-p.g)),
  (p,x)=>V3_r15econ6(qm(x,Q(100,p.i-p.g)),[[qm(x,Q(100,p.i)),'the growth in the rent is left out'],[qm(x,Q(100,p.i+p.g)),'the growth is added to the rate instead of taken off'],[qm(x,Q(p.i-p.g,100)),'the rent is multiplied by the rent rate'],[qm(x,Q(100,p.g)),'the rent is divided by its growth alone']]));
/* land-tax: a yearly land tax to the fall in the land's price, the tax over the rate */
T('15·econ6.landtax','15·econ6','dollars a year','dollars','the land-tax technique',
  q=>{ const r=pk([4,5,8,10].filter(r=>OK_r15econ6(qm(q.v,Q(100,r))))); return r?{r}:null; },
  p=>'that is a yearly tax on a field, the same whatever is grown on it, and buyers of land use a rate of '+p.r+'% a year: find how far the field’s price falls, in dollars',
  (p,x)=>qm(x,Q(100,p.r)),
  (p,x)=>V3_r15econ6(qm(x,Q(100,p.r)),[[x,'only one year’s tax is taken off the price'],[qm(x,Q(10)),'ten years of tax are counted, as if it ended'],[qm(x,Q(p.r,100)),'the tax is multiplied by the rate'],[qm(x,Q(50,p.r)),'half the tax is taken to pass to the tenant']]));
/* rent-over-rate: the rent rate to what the owner's own cash earns when part of the price is borrowed */
T('15·econ6.gear','15·econ6','percent','percent','the rent-over-rate technique',
  (q,c)=>{ if(qf(q.v)>20) return null; const z=pk([[5,3],[4,2],[5,1],[3,3],[4,1],[8,1]].filter(([r,k])=>OK_r15econ6(qa(q.v,qm(qa(q.v,Q(-r)),Q(k)))))); return z?{r:z[0],k:z[1]}:null; },
  p=>'that is a building’s rent rate, its net rent over its price, and the owner borrows '+(p.k===1?'':p.k+' times ')+'as much as their own cash at '+p.r+'% a year, paying only the interest: find what the owner’s own cash earns, in percent',
  (p,x)=>qa(x,qm(qa(x,Q(-p.r)),Q(p.k))),
  (p,x)=>V3_r15econ6(qa(x,qm(qa(x,Q(-p.r)),Q(p.k))),[[x,'the loan is taken to change nothing'],[qm(qa(x,Q(-p.r)),Q(p.k)),'the rent rate itself is left off'],[qa(x,Q(p.r*p.k)),'the loan’s rate is added instead of its gap below the rent rate'],[qm(x,Q(p.k+1)),'the rent rate is taken on the loan with nothing paid for it']]));
/* comparison: the cost of building new to the wear so far, a steady share for the years used of its life */
T('15·econ6.wear','15·econ6','dollars','dollars','the comparison technique',
  q=>{ const z=pk([[10,50],[5,40],[20,50],[15,60],[8,40],[6,30]].filter(([a,l])=>OK_r15econ6(qm(q.v,Q(a,l))))); return z?{a:z[0],l:z[1]}:null; },
  p=>'that is what a builder would charge to build a house new, and the house is '+p.a+' years into a life of '+p.l+', its wear a steady amount each year: find the wear so far, in dollars',
  (p,x)=>qm(x,Q(p.a,p.l)),
  (p,x)=>V3_r15econ6(qm(x,Q(p.a,p.l)),[[qm(x,Q(p.l-p.a,p.l)),'what is left of the building is given, not its wear'],[x,'the whole cost is taken as worn'],[qm(x,Q(p.a,100)),'the years are read as a percent'],[qd(x,Q(p.a)),'the cost is divided by the age, not shared over the life']]));
//@src
S('15·econ6.s_tax','15·econ6','dollars a year','a tax on a field',()=>{ const n=pk([500,1000,2000,2500,4000]), w=pk(WHO); return {v:Q(n),story:w+' reads at '+AT()+' that the county now taxes each field '+n.toLocaleString('en-US')+' dollars a year, whatever is grown on it.'}; });
S('15·econ6.s_rent','15·econ6','dollars a year','a building’s net rent',()=>{ const n=pk([12000,18000,24000,30000,36000]), w=pk(WHO); return {v:Q(n),story:w+' works out a block of flats at '+AT()+': after its costs it brings '+n.toLocaleString('en-US')+' dollars a year in net rent.'}; });
S('15·econ6.s_rate','15·econ6','percent','a building’s rent rate',()=>{ const n=pk([6,7,8,9,10]), w=pk(WHO); return {v:Q(n),story:w+' finds that buildings like one for sale at '+AT()+' sell where their net rent is '+n+'% of the price.'}; });
