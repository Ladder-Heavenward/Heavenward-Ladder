/* 24·logi2 Which Loop Decides a Contest or a Spread? (logistics, rung 24). Techniques: contest, spread, next-curve, pattern, push.
   Numbers only from the page: x′ = ay − m₁x, y′ = bx − m₂y, escalating exactly when ab > m₁m₂ (trims 0.3, roots −0.3 ± 0.4, growth 0.1);
   spread F′ = (p + qF)(1 − F), sales peaking at the share (q − p)/(2q), at M(p + q)²/(4q) a year; next-curve gain rP(1 − P/K) (old
   0.1 × 19 × 0.05, new 0.2 × 5 × 0.975, ceilings 20 and 200); halving both spends once delays the climb by one doubling time.
   Other rates, shares and markets are made-up cases said in the sentence; markets are kept under 100,000 people.
   No link: the pattern technique reads the sign of a loop from its count of minus links, a plus or a minus, not an amount;
   fitting p and q from two years of sales needs two data points at once, which a chain of one number cannot hand in. */
//@nl
const P_r24logi2=v=>{ const s=qs(v); return /[\/−-]/.test(s)?'('+s+')':s; };
const W_r24logi2=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isInteger(v)&&v>0?Q(v):null):v; if(!q||!(q.p>0)||!(q.q>=1)||q.p>999||q.q>12||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
/* contest: equal raising rates a = b and equal trims m give roots −m ± a, so the contest grows at a − m when a > m */
nl('24·logi2.contest',{cite:'the contest technique',mk:()=>({m:pick([Q(1,10),Q(1,5),Q(1,4),Q(3,10)])}),
  say:(p,x,nm)=>'two sides each raise their weekly effort at '+nm+' a week times the other’s effort and each trims its own at '+qs(p.m)+' a week times its own; the trial equation’s roots are minus the trim plus or minus the raising rate: give the larger root, the rate a week at which the contest grows',
  f:(x,p)=>x&&x.q<=60&&x.p<=60&&qlt(p.m,x)?qa(x,qn(p.m)):null,
  w:(x,p)=>W_r24logi2(qa(x,qn(p.m)),[['the two products are compared and their gap taken as the rate',qa(qm(x,x),qn(qm(p.m,p.m)))],['the trim is added, not taken off',qa(x,p.m)],['both trims are taken off one raising rate',qa(x,qn(qm(p.m,Q(2))))],['the raising rate alone is taken as the growth',x]]),
  ln:(x,p,r)=>'roots −'+qs(p.m)+' ± '+qs(x)+'; larger = '+qs(x)+' − '+qs(p.m)+' = '+r});
/* spread: sales peak when the share bought is (q − p)/(2q); with q = k·p that is (k − 1)/(2k) */
nl('24·logi2.peakshare',{cite:'the spread technique',mk:()=>({}),
  say:(p,x,nm)=>'a new product spreads with its word-of-mouth share q equal to '+nm+' times its advert share p; sales peak when the share who have bought is (q − p)/(2q): give that share',
  f:x=>{ const k=wh(x); return k&&k>=2&&k<=60?Q(k-1,2*k):null; },
  w:x=>{ const k=wh(x); return W_r24logi2(Q(k-1,2*k),[['sales are taken to peak when half have bought',Q(1,2)],['the 2 below is forgotten',Q(k-1,k)],['p is added to q, not taken off',Q(k+1,2*k)],['the ratio is turned over',Q(1,2*k)]]); },
  ln:(x,p,r)=>'(q − p)/(2q) = ('+qs(x)+' − 1)/(2 · '+qs(x)+') = '+r});
/* next-curve: gain per unit of effort, r P (1 − P/K), from the share of the ceiling reached */
nl('24·logi2.gain',{cite:'the next-curve technique',mk:()=>pick([{r:Q(1,5),K:200},{r:Q(1,10),K:20},{r:Q(1,5),K:20},{r:Q(1,10),K:200}]),
  say:(p,x,nm)=>'a technology’s performance climbs a logistic S against effort at rate '+qs(p.r)+' toward a ceiling of '+p.K+', and it stands at a share '+nm+' of that ceiling; give its gain in performance per unit of effort, the rate times the performance times one less the share',
  f:(x,p)=>x&&x.p>0&&x.p<x.q?qm(qm(p.r,Q(p.K)),qm(x,qa(Q(1),qn(x)))):null,
  w:(x,p)=>W_r24logi2(qm(qm(p.r,Q(p.K)),qm(x,qa(Q(1),qn(x)))),[['the share left to the ceiling is forgotten',qm(qm(p.r,Q(p.K)),x)],['the ceiling is left out, the share used as the performance',qm(p.r,qm(x,qa(Q(1),qn(x))))],['the performance itself is left out',qm(qm(p.r,Q(p.K)),qa(Q(1),qn(x)))]]),
  ln:(x,p,r)=>P_r24logi2(p.r)+' × '+p.K+' × '+P_r24logi2(x)+' × (1 − '+P_r24logi2(x)+') = '+r});
sd('24·logi2.rates','24·logi2','raising rates, ratios and shares',()=>pick([Q(1,2),Q(2,5),Q(3,5),Q(1,3),Q(1,4),Q(3,4),Q(1,10),Q(2),Q(3),Q(4),Q(5),Q(6)]));
//@st
const SI_r24logi2=v=>{ if(!v||!(v.p>0)||!(v.q>=1)) return false; for(const E of [9,6,3,0,-3,-6,-9]){ const k=1-E; let n=v.p, d=v.q; if(k>=0) n=n*Math.pow(10,k); else d=d*Math.pow(10,-k); if(n%d===0){ const t=n/d; if(t>=10&&t<10000) return true; } } return false; };
const OK_r24logi2=v=>!!v&&v.p>0&&v.q>=1&&nice(v)&&SI_r24logi2(v);
const V_r24logi2=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!OK_r24logi2(v)||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
/* push: a one-off cut of both efforts to 1/2ᵏ delays the climb by k doubling times */
T('24·logi2.delay','24·logi2','weeks','weeks','the push technique',
  q=>{ const k=pk([1,2,3,4].filter(k=>qf(q.v)<=200&&OK_r24logi2(qm(q.v,Q(k))))); return k?{k}:null; },
  p=>'that is how long an escalating contest between two sides takes to double; both sides agree to cut their efforts once to '+['a half','a quarter','an eighth','a sixteenth'][p.k-1]+' of what they are, leaving every rate as it was, so the contest keeps its growing part and must only climb back: find how many weeks the cut delays the climb',
  (p,x)=>qm(x,Q(p.k)),
  (p,x)=>V_r24logi2(qm(x,Q(p.k)),[[qm(x,Q(Math.pow(2,p.k))),'the cut is taken as that many doubling times, not its log'],[qd(x,Q(Math.pow(2,p.k))),'the doubling time is cut with the efforts'],[qm(x,Q(p.k+1)),'one more doubling is counted for the cut itself'],[x,'any cut is taken to buy one doubling time']]));
/* spread: a market of M people to the peak year's sales, M (p + q)² / (4q) */
T('24·logi2.peak','24·logi2','people','people','the spread technique',
  q=>{ if(q.v.q!==1||q.v.p<1000||q.v.p>99999) return null; const c=pk([[Q(1,10),Q(1,2)],[Q(1,5),Q(4,5)],[Q(1,10),Q(9,10)],[Q(1,10),Q(2,5)],[Q(1,20),Q(9,20)]].filter(([a,b])=>{ const v=qm(q.v,qd(qm(qa(a,b),qa(a,b)),qm(Q(4),b))); return v.q===1&&OK_r24logi2(v); })); return c?{a:c[0],b:c[1]}:null; },
  p=>'that is the size of a market a new product spreads through; a share '+qs(p.a)+' of those yet to buy buy from adverts each year, and word of mouth adds '+qs(p.b)+' times the share who have bought, so yearly sales peak at the market times (p + q)² over 4q: find the peak year’s buyers',
  (p,x)=>qm(x,qd(qm(qa(p.a,p.b),qa(p.a,p.b)),qm(Q(4),p.b))),
  (p,x)=>{ const r=qm(x,qd(qm(qa(p.a,p.b),qa(p.a,p.b)),qm(Q(4),p.b))); return V_r24logi2(r,[[qm(x,qd(p.b,Q(4))),'the advert share is left out, as in the plain logistic'],[qm(x,qd(qa(p.b,qn(p.a)),qm(Q(2),p.b))),'the share bought at the peak is given instead of the year’s sales'],[qm(x,qd(qm(qa(p.a,p.b),qa(p.a,p.b)),qm(Q(2),p.b))),'2q is put below instead of 4q'],[qd(x,Q(2)),'sales are taken to peak with half the market buying in one year']]); });
//@src
S('24·logi2.s_double','24·logi2','weeks','an advert contest',()=>{ const n=pk([4,5,6,7,8,10,12]), w=pk(WHO); return {v:Q(n),story:w+' watches two shops at '+AT()+' raise their advert spending in answer to each other: the contest doubles every '+n+' weeks.'}; });
S('24·logi2.s_market','24·logi2','people','a market for a new gadget',()=>{ const n=pk([16000,20000,32000,36000,40000,64000,80000]), w=pk(WHO); return {v:Q(n),story:w+' plans the launch of a kitchen gadget at '+AT()+' into a market of '+n.toLocaleString('en-US')+' people.'}; });
