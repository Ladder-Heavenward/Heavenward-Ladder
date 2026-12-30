/* 30·bio7 How Do You Know a Species Is in Trouble? (biology, rung 30). Techniques: worst-test, background, viability,
   lasting-size, held-in-trust, last-find, sightings.
   Numbers from the page: losses seen over losses expected (12 over 0.1 is 120 times the background); a walk's width σ√t; drift
   shrinks the mix of forms by 1/(2N) a generation (50 breeders 1%, 500 a tenth of that); the surplus held in trust (70 − 40 = 30,
   then 58 − 40 = 18, a factor 0.6) falls by one factor per equal span; with n finds the chance that the end lies more than a share a
   of the range beyond the last find is (1 + a)^(−(n − 1)); a silence after n sightings, the last at t_n, has chance (t_n/T)^n, linked with T/t_n in hand.
   Spans, ranges, counts and chances other than the page's are made-up cases, chosen so that roots and powers come out exact.
   No link: the worst-test technique gives a category, not an amount; the viability chances are read from the bell and simulation. */
//@nl
const W_r30bio7=(r,c)=>{ const o=[]; for(const [why,v] of c){ if(!v||!(v.p>0)||!(v.q>=1)||v.q>12||v.p>999||(r&&qe(v,r))||o.some(z=>qe(z[1],v))) continue; o.push([why,v]); } return o.slice(0,3); };
const G_r30bio7=v=>v&&v.p>0&&v.q>=1&&v.q<=12&&v.p<=999?v:null;
const P_r30bio7=(b,n)=>{ let r=Q(1); for(let i=0;i<n;i++) r=qm(r,b); return r; };
const R_r30bio7=n=>{ const s=Math.round(Math.sqrt(n)); return s*s===n?s:null; };
/* background: losses seen over the losses the steady background expects */
nl('30·bio7.times',{cite:'the background technique',mk:()=>({e:pick([Q(1,10),Q(1,5),Q(1,4),Q(1,2),Q(2)])}),
  say:(p,x,nm)=>'a group of species, each with a steady chance of loss each year, expects '+qs(p.e)+' losses over a span by its background rate, and '+nm+' were lost; give how many times the background the losses seen are',
  f:(x,p)=>{ const n=wh(x); return n&&n>0?G_r30bio7(qd(x,p.e)):null; },
  w:(x,p)=>W_r30bio7(qd(x,p.e),[['the expected losses are multiplied, not divided',qm(x,p.e)],['the expected losses are taken off',qsub(x,p.e)],['the ratio is turned upside down',qd(p.e,x)]]),
  ln:(x,p,r)=>qs(x)+' ÷ '+qs(p.e)+' = '+r});
/* viability: the spread width of the log size after t years, σ√t */
nl('30·bio7.width',{cite:'the viability technique',mk:()=>({s:pick([Q(1,2),Q(1,3),Q(1,5),Q(1,10)])}),
  say:(p,x,nm)=>'a colony’s log size takes yearly steps of spread width '+qs(p.s)+'; give the spread width of its log size after '+nm+' years, by the root-n rule',
  f:(x,p)=>{ const t=wh(x), r=t&&t>0?R_r30bio7(t):null; return r?G_r30bio7(qm(p.s,Q(r))):null; },
  w:(x,p)=>{ const r=R_r30bio7(wh(x)); return W_r30bio7(qm(p.s,Q(r)),[['the years are not rooted',qm(p.s,x)],['the variance, σ²t, is given',qm(qm(p.s,p.s),x)],['the width is divided by the root',qd(p.s,Q(r))],['the width of a year is left out',Q(r)]]); },
  ln:(x,p,r)=>qs(p.s)+' · √'+qs(x)+' = '+r});
/* lasting-size: the first guess from drift, the mix lost a generation, 1/(2N), as a percent */
nl('30·bio7.drift',{cite:'the lasting-size technique',mk:()=>({}),
  say:(p,x,nm)=>'a breeding program keeps '+nm+' breeders that pass on their genes; give the share of the mix of gene forms lost to drift each generation, 1/(2N), as a percent',
  f:x=>{ const n=wh(x); return n&&n>0?G_r30bio7(Q(50,n)):null; },
  w:x=>{ const n=wh(x); return W_r30bio7(Q(50,n),[['the 2 is left off',Q(100,n)],['the 2 is put on top',Q(200,n)],['the share is not made a percent',Q(1,2*n)],['the share is halved twice',Q(25,n)]]); },
  ln:(x,p,r)=>'100/(2 · '+qs(x)+') = '+r});
/* held-in-trust: the share of the species held in trust still left */
nl('30·bio7.trust',{cite:'the held-in-trust technique',mk:()=>pick([{k:40,s:30},{k:30,s:20},{k:20,s:12},{k:50,s:24},{k:12,s:10},{k:40,s:36},{k:30,s:60}]),
  say:(p,x,nm)=>'patches cut long ago hold '+p.k+' species; a patch of the same size held '+(p.k+p.s)+' just after it was cut, '+p.s+' held in trust, and at a later survey '+nm+' of those '+p.s+' are still there; give the share of the species held in trust that remain',
  f:(x,p)=>{ const n=wh(x); return n&&n>0&&n<p.s?G_r30bio7(Q(n,p.s)):null; },
  w:(x,p)=>{ const n=wh(x); return W_r30bio7(Q(n,p.s),[['the species it can keep are counted in',Q(n+p.k,p.k+p.s)],['the share lost is given',Q(p.s-n,p.s)],['the surplus is set against the species kept',Q(n,p.k)]]); },
  ln:(x,p,r)=>qs(x)+'/'+p.s+' = '+r});
/* sightings: the chance of a silence as long as the one seen, (t_n/T)^n */
nl('30·bio7.sight',{cite:'the sightings technique',mk:()=>({n:pick([2,3])}),
  say:(p,x,nm)=>'a watch has seen a bird '+p.n+' times, the sightings spread evenly through the watch if it still lives; the watch has now run '+nm+' times as long as it had at the last sighting: give the chance of so long a silence if the bird still lives, (t_n/T)ⁿ',
  f:(x,p)=>x&&x.p>x.q?G_r30bio7(P_r30bio7(qi(x),p.n)):null,
  w:(x,p)=>W_r30bio7(P_r30bio7(qi(x),p.n),[['the power is left off',qi(x)],['one sighting fewer is counted, as for finds',P_r30bio7(qi(x),p.n-1)],['the chance of a sighting in the silence is given',qsub(Q(1),P_r30bio7(qi(x),p.n))],['the silence is set against the whole watch',P_r30bio7(qsub(Q(1),qi(x)),p.n)],['the ratio is not turned over',P_r30bio7(x,p.n)],['one sighting too many is counted',P_r30bio7(qi(x),p.n+1)]]),
  ln:(x,p,r)=>'(1/'+qs(x)+')'+(p.n===2?'²':'³')+' = '+r});
sd('30·bio7.counts','30·bio7','counts of losses, years, breeders and species',()=>pick([pick([1,2,3,6,12]),pick([4,9,16,25,36,49,64,100]),pick([5,10,25,50,100,250,500]),pick([2,3,Q(3,2),20,30,40,45,60])]));
//@st
const F_r30bio7=v=>v.p/v.q;
const SI_r30bio7=v=>{ if(!v||!(v.p>0)||!(v.q>=1)||F_r30bio7(v)>99999) return false; for(const E of [9,6,3,0,-3,-6,-9]){ const k=1-E; let n=v.p, d=v.q; if(k>=0) n=n*Math.pow(10,k); else d=d*Math.pow(10,-k); if(n%d===0){ const t=n/d; if(t>=10&&t<10000) return true; } } return false; };
const V_r30bio7=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!SI_r30bio7(v)||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
/* held-in-trust: the span between two surveys to the half-life of the surplus; the surplus fell to 1/2^k over the span */
const WT_r30bio7=(x,k)=>V_r30bio7(qd(x,Q(k)),[[x,'the span is read as the half-life'],[qm(x,Q(k)),'the span is multiplied by the halvings'],[qd(x,Q(Math.pow(2,k))),'the span is divided by the factor’s inverse, not by the halvings'],[qd(x,Q(k+1)),'one halving too many is counted']]);
T('30·bio7.half','30·bio7','years','years','the held-in-trust technique',
  q=>{ const v=F_r30bio7(q.v); if(v<=0||v>500) return null; const c=pk([[2,'a quarter'],[3,'an eighth'],[4,'a sixteenth']].filter(([k])=>SI_r30bio7(qd(q.v,Q(k)))&&WT_r30bio7(q.v,k).length===3)); return c?{k:c[0],w:c[1]}:null; },
  p=>'that is the span between two surveys of a cut habitat over which its surplus of species, those it holds above what it can keep, fell to '+p.w+' of its number; each such species has a steady chance of loss, so the surplus falls by one factor in every equal span: find the half-life of the surplus in years',
  (p,x)=>qd(x,Q(p.k)),
  (p,x)=>WT_r30bio7(x,p.k));
/* last-find: the range of the finds to how far beyond the last find the bound lies, a·R with (1 + a)^(n − 1) = 1/chance */
const WL_r30bio7=(x,c)=>V_r30bio7(qm(x,c.a),[[qm(x,qa(c.a,Q(1))),'the whole span above the lowest find is given, not the part beyond the last'],[qm(x,qa(qi(c.P),Q(-1))),'the power is left off, so 1 + a is set to one over the chance'],[qm(x,qm(c.a,Q(c.n-1))),'the share is counted once for every find after the first'],[qd(x,c.a),'the range is divided by the share']]);
T('30·bio7.last','30·bio7','metres','metres','the last-find technique',
  q=>{ const v=F_r30bio7(q.v); if(v<=0||v>300) return null; const c=pk([{n:3,P:Q(1,9),a:Q(2)},{n:3,P:Q(1,16),a:Q(3)},{n:3,P:Q(1,25),a:Q(4)},{n:4,P:Q(1,27),a:Q(2)},{n:5,P:Q(1,81),a:Q(2)},{n:3,P:Q(9,16),a:Q(1,3)},{n:4,P:Q(8,27),a:Q(1,2)}].filter(c=>SI_r30bio7(qm(q.v,c.a))&&WL_r30bio7(q.v,c).length===3)); return c?c:null; },
  p=>'that is how far the highest of '+p.n+' fossil finds of one species lies above the lowest, in layered rock, with the finds falling evenly at random through the species’ range; the chance that the true end lies beyond the last find by more than a share a of that range is (1 + a) to the power −'+(p.n-1)+', and setting it at '+qs(p.P)+' bounds the end: find how far above the last find the bound lies, in metres',
  (p,x)=>qm(x,p.a),
  (p,x)=>WL_r30bio7(x,p));
//@src
S('30·bio7.s_cliff','30·bio7','metres','fossil finds in a cliff',()=>{ const n=pk([6,8,10,12,15,20,24,30]), w=pk(WHO); return {v:Q(n),story:w+' logs the finds of a fossil sea snail in a cliff at '+AT()+': the highest lies '+n+' metres above the lowest.'}; });
S('30·bio7.s_survey','30·bio7','years','two surveys of a cut patch',()=>{ const n=pk([12,18,20,24,30,36,40]), w=pk(WHO); return {v:Q(n),story:w+' surveys the birds of a forest patch at '+AT()+' twice, '+n+' years apart.'}; });
