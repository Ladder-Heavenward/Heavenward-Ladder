/* 9·chme3 How Is a Catalyst Kept, Recycled and Renewed? (chemical engineering, rung 9). Techniques: two-layer, flash-return,
   held-enzyme, pacing, burn-off, moving-bed, blown-powder. Numbers only from the page: rhodium one part in a thousand million of the
   product (2, 3 and 5 parts are cases); about 42% of the sugar leaves as fructose; activity halves about every 100 days, refill at an
   eighth (three halvings); coke 10% of the catalyst (5% and 15% are cases), C 12 burns with O₂ 32, oxygen at 0.4 t an hour (0.2 and 0.5
   are cases); powder 6 times the oil (5 and 8 are cases), picking up 0.8% coke.
   No link: the flash-return and moving-bed techniques give no amount on the page (a loop and an order of zones). */
//@nl
const W_r09chme3=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?Q(v):v; if(!q||!(q.p>0)||q.p>999||q.q>12||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
/* pacing: halvings of an enzyme column's activity before it is refilled, from its days on line, 100 days a halving */
nl('9·chme3.halvings',{cite:'the pacing technique',mk:()=>({}),
  say:(p,x,nm)=>'a held-enzyme column’s activity halves every 100 days; give the share of its fresh activity left after '+nm+' spells of 100 days on line',
  f:x=>{ const n=wh(x); return n&&n>=1&&n<=3?Q(1,Math.pow(2,n)):null; },
  w:x=>{ const n=wh(x); return W_r09chme3(Q(1,Math.pow(2,n)),[['the activity is taken not to fall',Q(1)],['one halving too many is counted',Q(1,Math.pow(2,n+1))],['one halving too few is counted',n>1?Q(1,Math.pow(2,n-1)):null],['the number of halvings is doubled, not two raised to it',Q(1,2*n)],['the share lost is given, not the share left',Q(Math.pow(2,n)-1,Math.pow(2,n))],['the share is turned upside down',Q(Math.pow(2,n))]]); },
  ln:(x,p,r)=>'(1/2)^'+qs(x)+' = '+r});
/* pacing: a column's flow, cut in proportion to its activity after n halvings */
nl('9·chme3.pace',{cite:'the pacing technique',mk:()=>({n:pick([1,2,3])}),
  say:(p,x,nm)=>'a fresh held-enzyme column takes '+nm+' cubic metres of syrup an hour, and its activity has since halved '+(p.n===1?'once':p.n===2?'twice':'three times')+'; give the flow that keeps the product on grade, in cubic metres an hour',
  f:(x,p)=>qpos(x)&&x.p<=120*x.q?qd(x,Q(Math.pow(2,p.n))):null,
  w:(x,p)=>W_r09chme3(qd(x,Q(Math.pow(2,p.n))),[['the flow is held fixed as the enzyme tires',x],['the flow is raised, not cut',qm(x,Q(Math.pow(2,p.n)))],['the flow is cut by a half for each halving taken off, not halved again',p.n===1?null:qm(x,Q(2-p.n,2))],['the flow is divided by the halvings, not by two raised to them',qd(x,Q(2*p.n))],['one halving too many is counted',qd(x,Q(Math.pow(2,p.n+1)))],['the share lost is used, not the share left',qm(x,Q(Math.pow(2,p.n)-1,Math.pow(2,p.n)))],['the flow is divided by one more than the halvings',qd(x,Q(p.n+1))]]),
  ln:(x,p,r)=>qs(x)+' × (1/2)^'+p.n+' = '+r});
sd('9·chme3.flows','9·chme3','flows and hundreds of days',()=>pick([pick([1,2,3]),pick([8,16,24,40,48,80])]));
//@st
const V_r09chme3=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!v||!(v.p>0)||v.p/v.q>99999||v.q>999||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
const N_r09chme3=v=>v.q<=12&&v.p<=99999;
/* two-layer: tonnes of product to milligrams of rhodium lost, k parts in a thousand million; a tonne is a thousand million milligrams */
T('9·chme3.loss','9·chme3','tonnes','milligrams','the two-layer technique',
  q=>{ if(!(q.v.p>0)) return null; const k=pk([2,3,5].filter(k=>N_r09chme3(qm(q.v,Q(k)))&&q.v.p/q.v.q*k<=99999)); return k?{k}:null; },
  p=>'that is the oily product floating off a two-layer reactor, and it carries out '+p.k+' parts of rhodium in every thousand million parts; a tonne is a thousand million milligrams: find the rhodium lost, in milligrams',
  (p,x)=>qm(x,Q(p.k)),
  (p,x)=>V_r09chme3(qm(x,Q(p.k)),[[qd(x,Q(p.k)),'the product is divided by the parts'],[x,'one part in a thousand million is used, not '+p.k],[qm(x,Q(p.k*1000)),'a tonne is taken as a million milligrams'],[qm(x,Q(p.k,1000)),'a tonne is taken as a thousand million grams, and the grams read as milligrams'],[qa(x,Q(p.k)),'the parts are added to the tonnes']]));
/* held-enzyme: tonnes of sugar through the bed to tonnes of fructose, about 42% */
T('9·chme3.fructose','9·chme3','tonnes','tonnes','the held-enzyme technique',
  q=>q.v.p>0&&N_r09chme3(qm(q.v,Q(21,50)))&&q.v.p/q.v.q<=50000?{}:null,
  ()=>'that is the glucose syrup’s sugar passed down a bed of held enzyme, and about 42% of the sugar comes out as fructose: find the fructose, in tonnes',
  (p,x)=>qm(x,Q(21,50)),
  (p,x)=>V_r09chme3(qm(x,Q(21,50)),[[qm(x,Q(29,50)),'the sugar left as glucose is given'],[qm(x,Q(1,2)),'the most it could reach, about half, is taken as what it reaches'],[qm(x,Q(11,20)),'the 55% of the drinks syrup is used'],[qm(x,Q(9,10)),'the 90% of the sorted syrup is used']]));
/* burn-off: tonnes of catalyst to tonnes of coke on it, counted as carbon */
T('9·chme3.coke','9·chme3','tonnes','tonnes','the burn-off technique',
  q=>{ if(!(q.v.p>0)) return null; const s=pk([5,10,15].filter(s=>N_r09chme3(qm(q.v,Q(s,100)))&&q.v.p/q.v.q<=5000)); return s?{s}:null; },
  p=>'that is the platinum catalyst standing in a reformer’s reactors, and after a year coke makes up '+p.s+'% of its weight, counted as carbon: find the coke to burn off, in tonnes',
  (p,x)=>qm(x,Q(p.s,100)),
  (p,x)=>V_r09chme3(qm(x,Q(p.s,100)),[[qm(x,Q(100-p.s,100)),'the clean catalyst is given, not the coke'],[qm(x,Q(p.s,10)),'the percent is read as parts in ten'],[qd(x,Q(p.s,100)),'the catalyst is divided by the share'],[qm(x,Q(p.s*32,1200)),'the oxygen to burn it is given, not the coke']]));
/* burn-off: tonnes of coke to tonnes of oxygen to burn it, C 12 to O₂ 32 */
T('9·chme3.oxygen','9·chme3','tonnes','tonnes','the burn-off technique',
  q=>q.v.p>0&&N_r09chme3(qm(q.v,Q(8,3)))&&q.v.p/q.v.q<=5000?{}:null,
  ()=>'that is the coke on a catalyst bed, counted as carbon, and each 12 tonnes of carbon burn with 32 tonnes of oxygen to carbon dioxide: find the oxygen needed, in tonnes',
  (p,x)=>qm(x,Q(8,3)),
  (p,x)=>V_r09chme3(qm(x,Q(8,3)),[[qm(x,Q(3,8)),'the 32 over 12 is turned upside down'],[qm(x,Q(4,3)),'one oxygen atom, 16, is used, not the molecule’s 32'],[qm(x,Q(11,3)),'the carbon dioxide made, 44, is given'],[x,'a tonne of oxygen is taken for each tonne of coke']]));
/* burn-off: tonnes of oxygen to the hours of the burn, at the oxygen the thin gas can carry each hour */
T('9·chme3.hours','9·chme3','tonnes','hours','the burn-off technique',
  q=>{ if(!(q.v.p>0)) return null; const r=pk([Q(1,5),Q(2,5),Q(1,2)].filter(r=>N_r09chme3(qd(q.v,r))&&qf(qd(q.v,r))<=999)); return r?{r}:null; },
  p=>'that is the oxygen needed to burn the coke off a catalyst bed, and the thin gas, under one part in a hundred oxygen so the front stays cool, carries '+qs(p.r)+' tonne of it an hour: find the hours of the burn',
  (p,x)=>qd(x,p.r),
  (p,x)=>V_r09chme3(qd(x,p.r),[[qm(x,p.r),'the oxygen is multiplied by the rate'],[qd(p.r,x),'the rate is divided by the oxygen'],[qd(x,Q(1,100)),'the one part in a hundred is taken as the rate'],[qd(qm(x,Q(3,8)),p.r),'the oxygen is turned back into coke first'],[qd(x,qm(p.r,Q(2))),'the rate is counted twice']]));
/* blown-powder: kilograms of oil a second to kilograms of coke burned a second, powder r times the oil picking up 0.8% coke */
T('9·chme3.burn','9·chme3','kilograms a second','kilograms a second','the blown-powder technique',
  q=>{ if(!(q.v.p>0)) return null; const r=pk([5,6,8].filter(r=>N_r09chme3(qm(q.v,Q(r*8,1000)))&&qf(q.v)<=5000)); return r?{r}:null; },
  p=>'that is the heavy oil fed to a cracker, and the catalyst powder is blown round at '+p.r+' times the oil, each kilogram of powder picking up 0.8% of its weight as coke, which is burned off: find the coke burned, in kilograms a second',
  (p,x)=>qm(x,Q(p.r*8,1000)),
  (p,x)=>V_r09chme3(qm(x,Q(p.r*8,1000)),[[qm(x,Q(8,1000)),'the coke is taken as 0.8% of the oil, not of the powder'],[qm(x,Q(p.r*8,100)),'0.8% is read as 8 in 100'],[qm(x,Q(p.r)),'the powder rate is given, not the coke'],[qd(qm(x,Q(8,1000)),Q(p.r)),'the share of coke is divided by the powder rate']]));
//@src
S('9·chme3.s_cat','9·chme3','tonnes','catalyst in a reformer',()=>{ const n=pk([20,40,60,80,100]), w=pk(WHO); return {v:Q(n),story:w+' reads the catalyst loaded in a reformer’s reactors at '+AT()+': '+n+' tonnes.'}; });
S('9·chme3.s_oil','9·chme3','kilograms a second','oil fed to a cracker',()=>{ const n=pk([25,50,75,100,125]), w=pk(WHO); return {v:Q(n),story:w+' reads the heavy oil fed to a cracker at '+AT()+': '+n+' kilograms a second.'}; });
