/* 22·stat3 How Do You Judge a Batch by Testing a Few? (quality control, rung 22). Techniques: pass-curve, two-promise, two-step,
   packed-goods, count-scatter, speed-class. Numbers only from the page: λ = np (50 drawn, shares 1%, 2%, 5%, 8%); a two-step plan
   draws as many again when the first count is unclear (chance 0.379 on the page; other chances are cases); allowed shortfall 15 g on
   500 g, first line marked − shortfall, second line marked − twice it; 1.96 spreads keep 2.5% below a line; mean 100 atoms gives
   spread 10, a share of 10%, area ÷ 4 gives mean 25; speeds mean 3.0 GHz, spread 0.2 GHz. Other shortfalls and spreads are cases.
   No link: the two-promise technique searches plans by e to a power, never exact; the pass chance itself e^(−λ)(1 + λ) is not a
   fraction; the speed-class shares are read from the bell table, so the link stops at the spreads from the mean. */
//@nl
const W3_r22stat3=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isInteger(v)?Q(v):null):v; if(!q||!(q.p>0)||q.p>999||q.q>12||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
/* pass-curve: the expected bad count in a sample, λ = np */
nl('22·stat3.lam',{cite:'the pass-curve technique',mk:()=>({pc:pick([1,2,5,8])}),
  say:(p,x,nm)=>'a plan draws '+nm+' items at random from a large lot whose true share bad is '+p.pc+'%; give λ, the expected count of bad items in the sample, which the pass curve reads as a rare count',
  f:(x,p)=>{ const n=wh(x); return n&&n>=10&&n<=400?Q(n*p.pc,100):null; },
  w:(x,p)=>{ const n=wh(x); return W3_r22stat3(Q(n*p.pc,100),[['the percent is used as a whole share',n*p.pc],['the sample is left out, so λ is taken as the percent',p.pc],['the share is read as so many in a thousand',Q(n*p.pc,1000)],['the sample is taken twice over',Q(n*p.pc,50)]]); },
  ln:(x,p,r)=>'λ = np = '+qs(x)+' × '+p.pc+'/100 = '+r});
/* two-step: the average drawn, the first sample plus the second times the chance it is needed */
nl('22·stat3.avg',{cite:'the two-step technique',mk:()=>({c:pick([Q(3,8),Q(1,4),Q(1,3),Q(1,2),Q(2,5)])}),
  say:(p,x,nm)=>'a two-step plan draws '+nm+' items, and draws as many again when the first count is unclear, which happens with chance '+qs(p.c)+'; give the average drawn',
  f:(x,p)=>{ const n=wh(x); return n&&n>=2&&n<=400?qm(x,qa(Q(1),p.c)):null; },
  w:(x,p)=>W3_r22stat3(qm(x,qa(Q(1),p.c)),[['the second sample is counted every time',qm(x,Q(2))],['the first sample is left out',qm(x,p.c)],['the chance is added as if it were items',qa(x,p.c)]]),
  ln:(x,p,r)=>qs(x)+' + '+qs(x)+' × '+qs(p.c)+' = '+r});
/* speed-class: a class line in GHz to spreads from the mean, mean 3.0 and spread 0.2 */
nl('22·stat3.z',{cite:'the speed-class technique',mk:()=>({}),
  say:(p,x,nm)=>'chips’ top speeds are bell-shaped with mean 3.0 GHz and spread 0.2 GHz, and a class line sits at '+nm+' GHz; give how many spreads above the mean the line is',
  f:x=>qpos(x)&&qlt(Q(3),x)&&qlt(x,Q(4))?qm(qsub(x,Q(3)),Q(5)):null,
  w:x=>W3_r22stat3(qm(qsub(x,Q(3)),Q(5)),[['the mean is not taken away',qm(x,Q(5))],['the distance is not divided by the spread',qsub(x,Q(3))],['the distance is multiplied by the spread',qm(qsub(x,Q(3)),Q(1,5))]]),
  ln:(x,p,r)=>'('+qs(x)+' − 3) ÷ 0.2 = '+r});
sd('22·stat3.sizes','22·stat3','sample sizes and class lines',()=>pick([pick([50,100,134,200,25,40,60,80]),pick([Q(16,5),Q(17,5),Q(33,10),Q(18,5)])]));
//@st
const F4_r22stat3=v=>{ if(!v||!(v.p>0)) return false; for(let E=-9;E<=9;E+=3){ const k=1-E; let n=v.p, d=v.q; if(k>=0) n*=Math.pow(10,k); else d*=Math.pow(10,-k); if(!Number.isSafeInteger(n)||!Number.isSafeInteger(d)||n%d) continue; const t=n/d; if(t>=10&&t<10000) return true; } return false; };
const V3_r22stat3=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!v||!(v.p>0)||!nice(v)||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
const sub_r22stat3=(a,b)=>qa(a,qn(b));
const rt_r22stat3=v=>{ if(!v||v.q!==1||!(v.p>0)) return null; const r=Math.round(Math.sqrt(v.p)); return r*r===v.p?r:null; };
/* count-scatter: a mean count of atoms to its spread, the root of the mean */
T('22·stat3.spread','22·stat3','atoms','atoms','the count-scatter technique',
  (q,c)=>{ const r=rt_r22stat3(q.v); return r&&r>=2&&r<=300?{r}:null; },
  p=>'that is the mean count of foreign atoms scattered into a switch’s patch, each site holding one with a tiny chance apart from the others, so the count is a rare count whose variance equals its mean: find the spread of the count, in atoms',
  (p,x)=>Q(p.r),
  (p,x)=>V3_r22stat3(Q(p.r),[[x,'the variance is given, not its root'],[qd(x,Q(2)),'the spread is taken as half the mean'],[Q(2*p.r),'the spread is doubled for the two sides of the mean'],[qd(x,Q(10)),'a tenth of the mean is used for every patch']]));
/* count-scatter: a mean count of atoms to the scatter as a share of the mean, one over its root */
T('22·stat3.share','22·stat3','atoms','percent','the count-scatter technique',
  (q,c)=>{ const r=rt_r22stat3(q.v); return r&&r>=2&&r<=300&&nice(Q(100,r))?{r}:null; },
  p=>'that is the mean count of foreign atoms in a switch’s patch, a rare count whose spread is the root of its mean: find the scatter as a share of the mean, in percent',
  (p,x)=>Q(100,p.r),
  (p,x)=>V3_r22stat3(Q(100,p.r),[[Q(p.r),'the spread in atoms is given as the share'],[qd(Q(100),x),'one over the mean is taken, not one over its root'],[Q(50,p.r),'half the spread is taken, as for one side of the mean'],[Q(200,p.r),'the spread is doubled for the two sides of the mean']]));
/* count-scatter: a smaller square patch, its side cut to 1/k, holds 1/k² of the atoms */
T('22·stat3.shrink','22·stat3','atoms','atoms','the count-scatter technique',
  q=>{ if(q.v.q!==1) return null; const k=pk([2,3,4,5].filter(k=>q.v.p%(k*k)===0&&q.v.p>=4*k*k)); return k?{k}:null; },
  p=>'that is the mean count of foreign atoms in a switch’s square patch; a patch with its side cut to 1/'+p.k+' has 1/'+(p.k*p.k)+' of the area, and the atoms are scattered evenly: find the mean count in the smaller patch, in atoms',
  (p,x)=>qd(x,Q(p.k*p.k)),
  (p,x)=>V3_r22stat3(qd(x,Q(p.k*p.k)),[[qd(x,Q(p.k)),'the count is cut as the side, not as the area'],[qd(x,Q(p.k*p.k*p.k)),'the side is cubed'],[qm(x,Q(p.k*p.k)),'the smaller patch is taken to hold more']]));
/* packed-goods: the marked amount to the second line, marked less twice the allowed shortfall */
T('22·stat3.line2','22·stat3','grams','grams','the packed-goods technique',
  (q,c)=>{ if(qf(q.v)>2000) return null; const t=pk([5,9,10,15,20,30].filter(t=>20*t<=qf(q.v)&&F4_r22stat3(sub_r22stat3(q.v,Q(2*t))))); return t?{t}:null; },
  p=>'that is the amount marked on a pack with the small e beside it, and its allowed shortfall is '+p.t+' g; no pack may fall short by twice that: find the second line, the weight no pack may be below, in grams',
  (p,x)=>sub_r22stat3(x,Q(2*p.t)),
  (p,x)=>V3_r22stat3(sub_r22stat3(x,Q(2*p.t)),[[sub_r22stat3(x,Q(p.t)),'the first line, one shortfall below, is given'],[qa(x,Q(2*p.t)),'twice the shortfall is added, not taken off'],[sub_r22stat3(x,Q(4*p.t)),'the doubled shortfall is doubled again']]),{par:1});
/* packed-goods: the first line to the mean a filler must aim at, 1.96 spreads above it */
T('22·stat3.aim','22·stat3','grams','grams','the packed-goods technique',
  (q,c)=>{ if(qf(q.v)>2000) return null; const s=pk([5,10,15,20,25].filter(s=>10*s<=qf(q.v)&&F4_r22stat3(qa(q.v,Q(49*s,25))))); return s?{s}:null; },
  p=>'that is the first line of a packed-goods rule, and at most 2.5% of packs may fall below it; the filler’s spread is '+p.s+' g, and the bell table puts 2.5% beyond 1.96 spreads: find the mean the filler must aim at, in grams',
  (p,x)=>qa(x,Q(49*p.s,25)),
  (p,x)=>V3_r22stat3(qa(x,Q(49*p.s,25)),[[qa(x,Q(p.s)),'one spread is added, not 1.96'],[sub_r22stat3(x,Q(49*p.s,25)),'the spreads are taken off, aiming below the line'],[qa(x,Q(3*p.s)),'three spreads are added, as for a chart’s limits']]),{par:1});
//@src
S('22·stat3.s_patch','22·stat3','atoms','a switch’s patch',()=>{ const n=pk([25,64,100,144,400,900]), w=pk(WHO); return {v:Q(n),story:w+' reads from a chip design at '+AT()+' that a switch’s patch holds, on average, '+n+' foreign atoms.'}; });
S('22·stat3.s_bag','22·stat3','grams','a marked pack',()=>{ const n=pk([250,500,750,500]), w=pk(WHO); return {v:Q(n),story:w+' picks up a bag of flour marked with a small e at '+AT()+': '+n+' grams.'}; });
