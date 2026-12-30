/* 30·econ3 How Does an Insurer Know It Will Not Run Dry? (economics, rung 30). Techniques: year-total, safety-exponent,
   trust-weight, class-chain, wear-chain, spreading-test, tail-weight.
   Numbers only from the page: claims as rare arrivals, 2 a year, sizes 1, 2, 3 with chances 0.5, 0.3, 0.2 (E X = 1.7, E X² = 3.5);
   E S = λ E X, Var S = λ E X² (7); premiums 20% above the average claims (1.2 × 3.4 = 4.08); exponential claims of average μ give
   R = θ/((1 + θ)μ); z = n/(n + k), k the wobble within over the spread between (36/4 = 9); a premium z x̄ + (1 − z)m; a stay that ends
   each year with chance 0.2 lasts 5 years, state 5 after 20; a fire with chance 0.8% and the tail average at 1%, 0.8/1 of the loss
   (80 of 100); weights rising toward the worst. Other claim tables, records, scales and loss lists are made-up cases, chosen so the
   answers come out exact.
   No link: the safety exponent of a claim table is found by trial and its bound e^(−Ru) is not exact, so the link takes the
   exponential-claims form; the year-total recursion starts from e^(−λ); the exponential charge takes a log of a sum of exponentials. */
//@nl
const W_r30econ3=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isInteger(v)?Q(v):null):v; if(!q||!(q.p>0)||!(q.q>=1)||q.q>12||q.p>999||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
const G_r30econ3=v=>v&&v.p>0&&v.q>=1&&v.q<=12&&v.p<=999?v:null;
/* year-total: Var S = λ E X² for a rare-arrival count */
const CT_r30econ3=[{s:'1, 2 or 3 thousand with chances 0.5, 0.3 and 0.2',m:Q(17,10),m2:Q(7,2)},{s:'1 or 2 thousand, each with chance one half',m:Q(3,2),m2:Q(5,2)},
  {s:'1 thousand with chance three quarters or 3 thousand with chance one quarter',m:Q(3,2),m2:Q(3)},{s:'2 or 4 thousand, each with chance one half',m:Q(3),m2:Q(10)}];
nl('30·econ3.var',{cite:'the year-total technique',mk:()=>pick(CT_r30econ3),
  say:(p,x,nm)=>'claims arrive as rare arrivals, '+nm+' a year on average, and each is '+p.s+', independent of the count; give the spread of the year’s total, in thousands squared',
  f:(x,p)=>qpos(x)&&qlt(x,Q(21))?G_r30econ3(qm(x,p.m2)):null,
  w:(x,p)=>W_r30econ3(qm(x,p.m2),[['only the sizes’ own spread is counted, the count’s spread left out',qm(x,qsub(p.m2,qm(p.m,p.m)))],['the average size is squared, not the squares averaged',qm(x,qm(p.m,p.m))],['the average size is used, not its square',qm(x,p.m)]]),
  ln:(x,p,r)=>'λ E X² = '+qs(x)+' × '+qs(p.m2)+' = '+r});
/* safety-exponent: claims of exponential size with average μ and a loading θ give R = θ/((1 + θ)μ) */
nl('30·econ3.expo',{cite:'the safety-exponent technique',mk:()=>({t:pick([Q(1,5),Q(1,4),Q(1,2),Q(1)])}),
  say:(p,x,nm)=>'claims of exponential size average '+nm+' thousand, and premiums carry a loading of '+qs(p.t)+' above the average claims; give the safety exponent R, per thousand',
  f:(x,p)=>qpos(x)?G_r30econ3(qd(p.t,qm(qa(Q(1),p.t),x))):null,
  w:(x,p)=>W_r30econ3(qd(p.t,qm(qa(Q(1),p.t),x)),[['the 1 + θ is left out',qd(p.t,x)],['the average claim is left out',qd(p.t,qa(Q(1),p.t))],['the average claim multiplies',qd(qm(p.t,x),qa(Q(1),p.t))]]),
  ln:(x,p,r)=>qs(p.t)+' ÷ ((1 + '+qs(p.t)+') × '+qs(x)+') = '+r});
/* trust-weight: z = n/(n + k) */
nl('30·econ3.weight',{cite:'the trust-weight technique',mk:()=>({k:pick([2,3,4,6,8,9])}),
  say:(p,x,nm)=>'a client’s record runs '+nm+' years, and the wobble within over the spread between is '+p.k+'; give the weight on its own average',
  f:(x,p)=>{ const n=wh(x); return n&&n>=2?G_r30econ3(Q(n,n+p.k)):null; },
  w:(x,p)=>{ const n=wh(x); return W_r30econ3(Q(n,n+p.k),[['the book’s weight is given',Q(p.k,n+p.k)],['the years are divided by k alone',Q(n,p.k)],['one year is taken as the record',Q(1,1+p.k)]]); },
  ln:(x,p,r)=>qs(x)+' ÷ ('+qs(x)+' + '+p.k+') = '+r});
/* trust-weight: the premium z x̄ + (1 − z) m */
nl('30·econ3.premium',{cite:'the trust-weight technique',mk:()=>pick([{n:4,k:8,m:10},{n:3,k:9,m:10},{n:6,k:6,m:12},{n:2,k:6,m:8},{n:4,k:4,m:9},{n:6,k:3,m:12}]),
  say:(p,x,nm)=>'a client has claimed '+nm+' thousand a year on average over '+p.n+' years; the whole book averages '+p.m+', and the wobble within over the spread between is '+p.k+': give its premium in thousands',
  f:(x,p)=>{ if(!qpos(x)) return null; const z=Q(p.n,p.n+p.k); return G_r30econ3(qa(qm(z,x),qm(qsub(Q(1),z),Q(p.m)))); },
  w:(x,p)=>{ const z=Q(p.n,p.n+p.k); return W_r30econ3(qa(qm(z,x),qm(qsub(Q(1),z),Q(p.m))),[['its own average is charged',x],['the book’s average is charged',p.m],['the weights are swapped',qa(qm(qsub(Q(1),z),x),qm(z,Q(p.m)))],['the two are given equal weight',qm(qa(x,Q(p.m)),Q(1,2))]]); },
  ln:(x,p,r)=>'z = '+p.n+'/('+p.n+' + '+p.k+') = '+qs(Q(p.n,p.n+p.k))+': '+qs(Q(p.n,p.n+p.k))+' × '+qs(x)+' + '+qs(qsub(Q(1),Q(p.n,p.n+p.k)))+' × '+p.m+' = '+r});
/* class-chain: two classes, a claim sends a driver to the base, a clean year to the top; settled average c·base + (1 − c)·top */
nl('30·econ3.classes',{cite:'the class-chain technique',mk:()=>({c:pick([Q(1,10),Q(1,5),Q(1,4)]),t:pick([50,55,60])}),
  say:(p,x,nm)=>'a scale has two classes: a year with a claim puts a driver in the base class at '+nm+' a year, a year without puts the driver in the top class at '+p.t+'; a claim year comes with chance '+qs(p.c)+': give the settled average premium',
  f:(x,p)=>{ const n=wh(x); return n&&n>p.t?G_r30econ3(qa(qm(p.c,x),qm(qsub(Q(1),p.c),Q(p.t)))):null; },
  w:(x,p)=>W_r30econ3(qa(qm(p.c,x),qm(qsub(Q(1),p.c),Q(p.t))),[['the new driver’s premium is used',x],['the top class’s premium is used',p.t],['the classes are weighted equally',qm(qa(x,Q(p.t)),Q(1,2))],['the claim chance is put on the top class',qa(qm(qsub(Q(1),p.c),x),qm(p.c,Q(p.t)))]]),
  ln:(x,p,r)=>qs(p.c)+' × '+qs(x)+' + '+qs(qsub(Q(1),p.c))+' × '+p.t+' = '+r});
/* wear-chain: a stay that ends each year with chance 1/m lasts m years; the worst of k states comes after (k − 1)m years */
nl('30·econ3.wear',{cite:'the wear-chain technique',mk:()=>({m:pick([4,5,10])}),
  say:(p,x,nm)=>'an asset’s condition states run from 1, new, to '+nm+', the worst; each year it drops one state with chance 1/'+p.m+' and otherwise stays put: give the years, on average, until it reaches the worst state',
  f:(x,p)=>{ const n=wh(x); return n&&n>=3&&n<=12?Q((n-1)*p.m):null; },
  w:(x,p)=>{ const n=wh(x); return W_r30econ3(Q((n-1)*p.m),[['the worst state is counted as a stay too',n*p.m],['the chance is used, not its one-over',Q(n-1,p.m)],['one stay is taken for the whole way',p.m]]); },
  ln:(x,p,r)=>'('+qs(x)+' − 1) × '+p.m+' = '+r});
/* tail-weight: three equally likely losses 0, a and x; weights 1, 2, 3 over 6, rising toward the worst */
nl('30·econ3.rising',{cite:'the tail-weight technique',mk:()=>({a:pick([1,2,3,4,6])}),
  say:(p,x,nm)=>'a book’s loss next year is 0, '+p.a+' or '+nm+', each with chance a third; give the rising-weight charge with weights 1, 2 and 3 over 6, rising toward the worst',
  f:(x,p)=>qpos(x)&&qlt(Q(p.a),x)?G_r30econ3(qm(qa(Q(2*p.a),qm(Q(3),x)),Q(1,6))):null,
  w:(x,p)=>W_r30econ3(qm(qa(Q(2*p.a),qm(Q(3),x)),Q(1,6)),[['the plain average is taken',qm(qa(Q(p.a),x),Q(1,3))],['the worst outcome alone is taken',x],['the weights fall toward the worst',qm(qa(Q(2*p.a),x),Q(1,6))]]),
  ln:(x,p,r)=>'(1 × 0 + 2 × '+p.a+' + 3 × '+qs(x)+') ÷ 6 = '+r});
sd('30·econ3.counts','30·econ3','claim rates, record years and losses',()=>pick([pick([1,2,3,4,6,8,12]),pick([Q(1,2),Q(3,2),Q(5,2)]),pick([5,9,10,16,20]),pick([70,80,100])]));
//@st
const ok_r30econ3=v=>{ if(!v||!(v.p>0)||!(v.q>=1)) return false; let f=v.p/v.q; while(f>=999.95) f/=1000; while(f<1) f*=1000; return Math.abs(Math.round(f*10)-f*10)<1e-6; };
const V_r30econ3=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!ok_r30econ3(v)||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
/* year-total: one claim's average size to the year's average total, λ claims a year */
const WT_r30econ3=(x,l)=>V_r30econ3(qm(x,l),[[x,'the count of claims is left out'],[qd(x,l),'the size is divided by the count'],[qm(x,qm(l,l)),'the count is squared, as in the spread']]);
T('30·econ3.total','30·econ3','dollars','dollars','the year-total technique',
  q=>{ const l=pk([Q(2),Q(3),Q(1,2),Q(5,2),Q(4)].filter(l=>{ const v=qm(q.v,l); return ok_r30econ3(v)&&nice(v)&&WT_r30econ3(q.v,l).length===3; })); return l?{l}:null; },
  p=>'that is the average size of one claim on a small insurer’s book; claims arrive as rare arrivals, '+qs(p.l)+' a year on average, independent of their sizes: find the year’s average total claims in dollars',
  (p,x)=>qm(x,p.l),
  (p,x)=>WT_r30econ3(x,p.l));
/* safety-exponent: the year's average claims to the premium with a loading θ */
const LD_r30econ3=[['20%',Q(1,5)],['10%',Q(1,10)],['25%',Q(1,4)],['50%',Q(1,2)]];
const WL_r30econ3=(x,t)=>V_r30econ3(qm(x,qa(Q(1),t)),[[qm(x,t),'only the loading is charged'],[x,'no loading is charged'],[qd(x,qa(Q(1),t)),'the loading is taken off']]);
T('30·econ3.loading','30·econ3','dollars','dollars','the safety-exponent technique',
  q=>{ const t=pk(LD_r30econ3.filter(t=>{ const v=qm(q.v,qa(Q(1),t[1])); return ok_r30econ3(v)&&nice(v)&&WL_r30econ3(q.v,t[1]).length===3; })); return t?{s:t[0],t:t[1]}:null; },
  p=>'that is a mutual’s average claims in a year; it charges '+p.s+' above the average claims, so that a safety exponent exists and the chance of ever running dry is bounded: find the year’s premiums in dollars',
  (p,x)=>qm(x,qa(Q(1),p.t)),
  (p,x)=>WL_r30econ3(x,p.t));
/* spreading-test: the loss if one risk strikes to its tail average at 1%, the striking share of the worst 1% times the loss */
const TA_r30econ3=[['0.8%',Q(4,5)],['0.5%',Q(1,2)],['0.2%',Q(1,5)],['0.6%',Q(3,5)]];
const WA_r30econ3=(x,s)=>V_r30econ3(qm(x,s),[[x,'the whole worst 1% is taken to burn'],[qm(x,qm(s,Q(1,100))),'the plain average loss is given'],[qm(x,qsub_r30econ3(Q(1),s)),'the cases that do not burn are weighted with the loss']]);
const qsub_r30econ3=(a,b)=>qa(a,qn(b));
T('30·econ3.tail','30·econ3','dollars','dollars','the spreading-test technique',
  q=>{ const s=pk(TA_r30econ3.filter(s=>{ const v=qm(q.v,s[1]); return ok_r30econ3(v)&&nice(v)&&WA_r30econ3(q.v,s[1]).length===3; })); return s?{s:s[0],k:s[1]}:null; },
  p=>'that is what a warehouse fire costs, and the warehouse burns in a year with chance '+p.s+'; the tail average at 1% is the average loss over the worst 1% of years, counting the years that burn and as many that do not as fill it: find the tail average in dollars',
  (p,x)=>qm(x,p.k),
  (p,x)=>WA_r30econ3(x,p.k));
//@src
S('30·econ3.s_claim','30·econ3','dollars','a claim on a small book',()=>{ const n=pk([500,1000,1500,2000,2500,3000,5000,10000]), w=pk(WHO); return {v:Q(n),story:w+' looks over the claims on a small insurer’s book at '+AT()+': a claim averages '+n.toLocaleString('en-US')+' dollars.'}; });
