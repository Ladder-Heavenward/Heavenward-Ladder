/* 30·bio6 How Do Populations Drift Apart? (biology, rung 30). Techniques: split-share, migrant-balance, cline, share-angle,
   long-run-rest.
   Numbers from the page: F = Var(p)/(p̄q̄) = 1 − H_S/H_T, H_S = 2p̄q̄ − 2 Var(p); F* ≈ 1/(1 + 4Nm), Nm the migrants a generation;
   cline width as σ/√s with the factor in front taken as 1 (σ 20 m, s 0.04, width 100 m); the dot product of two share vectors is
   the chance that a copy from each matches; a matched habit pays 4 or 3, a mismatched one 0 or 2, tipping at p = 3/5; leaving a
   rest needing k errors comes at a rate like ε^k, so the long-run share is β/(α + β). Other shares, sizes, pays and widths are cases.
   No link: the patch share m/s and the identity I = x·y/√(|x|²|y|²) with its −ln I carry roots and logs that come out exact only by
   accident; the dot product is linked instead. */
//@nl
const W_r30bio6=(r,c)=>{ const o=[]; for(const [why,v] of c){ if(!v||!(v.p>0)||!(v.q>=1)||v.q>12||v.p>999||(r&&qe(v,r))||o.some(z=>qe(z[1],v))) continue; o.push([why,v]); } return o.slice(0,3); };
const G_r30bio6=v=>v&&v.p>0&&v.q>=1&&v.q<=12&&v.p<=999?v:null;
const B_r30bio6=x=>x&&x.p>0&&x.p<x.q;
const PQ_r30bio6=b=>qm(b,qa(Q(1),qn(b)));
/* split-share: F = Var(p)/(p̄q̄) */
nl('30·bio6.split',{cite:'the split-share technique',mk:()=>({b:pick([Q(1,2),Q(1,3)])}),
  say:(p,x,nm)=>'groups of one kind have an average share '+qs(p.b)+' of one form, and the spread of their shares, Var(p), is '+nm+'; give the split share F = Var(p)/(p̄q̄)',
  f:(x,p)=>{ if(!(x&&x.p>0)) return null; const r=qd(x,PQ_r30bio6(p.b)); return r.p<r.q?G_r30bio6(r):null; },
  w:(x,p)=>{ const r=qd(x,PQ_r30bio6(p.b)); return W_r30bio6(r,[['H_S/H_T is given, the 1 − left off',qa(Q(1),qn(r))],['q̄ is left out of the bottom',qd(x,p.b)],['the shortfall of mixed kinds, twice the spread, is given',qm(Q(2),x)],['the spread is taken off 1',qa(Q(1),qn(x))],['the spread is divided by H_T, 2p̄q̄',qd(x,qm(Q(2),PQ_r30bio6(p.b)))]]); },
  ln:(x,p,r)=>'F = '+qs(x)+' ÷ ('+qs(p.b)+' · '+qs(qa(Q(1),qn(p.b)))+') = '+r});
/* split-share: H_S = 2p̄q̄ − 2 Var(p), mixed kinds inside groups at rest */
nl('30·bio6.pool',{cite:'the split-share technique',mk:()=>({b:pick([Q(1,2),Q(1,3)])}),
  say:(p,x,nm)=>'groups at rest have an average share '+qs(p.b)+' of one form, and the spread of their shares is '+nm+'; give H_S, the average share of mixed kinds inside the groups',
  f:(x,p)=>{ if(!(x&&x.p>0)) return null; const r=qsub(qm(Q(2),PQ_r30bio6(p.b)),qm(Q(2),x)); return r.p>0?G_r30bio6(r):null; },
  w:(x,p)=>{ const h=qm(Q(2),PQ_r30bio6(p.b)); return W_r30bio6(qsub(h,qm(Q(2),x)),[['the pooled share H_T is given, the shortfall forgotten',h],['the shortfall is taken as the spread, not twice it',qsub(h,x)],['the shortfall is added',qa(h,qm(Q(2),x))]]); },
  ln:(x,p,r)=>'H_S = 2 · '+qs(p.b)+' · '+qs(qa(Q(1),qn(p.b)))+' − 2 · '+qs(x)+' = '+r});
/* migrant-balance: F* ≈ 1/(1 + 4Nm) */
nl('30·bio6.migr',{cite:'the migrant-balance technique',mk:()=>({}),
  say:(p,x,nm)=>'ponds of one size drift apart, and into each come '+nm+' breeders a generation that hatched elsewhere, from the ponds as a whole; give the split share they rest near',
  f:x=>x&&x.p>0?G_r30bio6(qi(qa(Q(1),qm(Q(4),x)))):null,
  w:x=>W_r30bio6(qi(qa(Q(1),qm(Q(4),x))),[['the 4 is left off',qi(qa(Q(1),x))],['the 1 is left off',qi(qm(Q(4),x))],['the share made by the migrants, 4Nm/(1 + 4Nm), is given',qd(qm(Q(4),x),qa(Q(1),qm(Q(4),x)))],['the 4 is taken as 2, one line leaving',qi(qa(Q(1),qm(Q(2),x)))]]),
  ln:(x,p,r)=>'F* = 1/(1 + 4 · '+qs(x)+') = '+r});
/* migrant-balance: the count Nm from the breeders N and the share m */
nl('30·bio6.count',{cite:'the migrant-balance technique',mk:()=>({m:pick([Q(1,100),Q(1,50),Q(1,20),Q(1,10)])}),
  say:(p,x,nm)=>'a pond has '+nm+' breeders, and each generation a share '+qs(p.m)+' of them hatched elsewhere; give the migrants a generation, Nm, the count that sets the split share',
  f:(x,p)=>{ const n=wh(x); return n&&n>0?G_r30bio6(qm(x,p.m)):null; },
  w:(x,p)=>W_r30bio6(qm(x,p.m),[['the breeders that stayed are counted',qm(x,qa(Q(1),qn(p.m)))],['the 4 of 1 + 4Nm is folded in',qm(Q(4),qm(x,p.m))],['each migrant is counted for both its copies',qm(Q(2),qm(x,p.m))],['the share alone is taken as the count',p.m]]),
  ln:(x,p,r)=>'Nm = '+qs(x)+' · '+qs(p.m)+' = '+r});
/* share-angle: the chance that two copies match, a dot product of share vectors over two forms */
nl('30·bio6.match',{cite:'the share-angle technique',mk:()=>({a:pick([null,Q(1,2),Q(1,3),Q(2,3),Q(1,4),Q(3,4)])}),
  say:(p,x,nm)=>p.a?'at a marker with two forms, one island has share '+qs(p.a)+' of the first form and another has share '+nm+'; give the chance that a copy drawn from each island is the same form, the dot product of the two share vectors'
    :'at a marker with two forms, an island has share '+nm+' of the first form; give the chance that two copies drawn from that island are the same form, the squared length of its share vector',
  f:(x,p)=>{ if(!B_r30bio6(x)) return null; const a=p.a||x; return G_r30bio6(qa(qm(a,x),qm(qa(Q(1),qn(a)),qa(Q(1),qn(x))))); },
  w:(x,p)=>{ const a=p.a||x, y=qa(Q(1),qn(a)), z=qa(Q(1),qn(x)), r=qa(qm(a,x),qm(y,z)); return W_r30bio6(r,[['only the first form is matched',qm(a,x)],['only the second form is matched',qm(y,z)],['the chance that the two differ is given',qa(Q(1),qn(r))],['the shares are added, not multiplied',qa(a,x)],['the chance of a mixed pair, 2pq, is given',qm(Q(2),qm(x,z))]]); },
  ln:(x,p,r)=>{ const a=p.a||x; return qs(a)+' · '+qs(x)+' + '+qs(qa(Q(1),qn(a)))+' · '+qs(qa(Q(1),qn(x)))+' = '+r; }});
/* long-run-rest: the mix at which two habits pay the same, b/(a − c + b) */
nl('30·bio6.tip',{cite:'the long-run-rest technique',mk:()=>pick([{b:3,c:2},{b:2,c:1},{b:3,c:1},{b:4,c:2},{b:2,c:0}]),
  say:(p,x,nm)=>'one habit pays '+nm+' when matched and 0 against the other; the other pays '+p.b+' when matched and '+p.c+' against the first; give the share p on the first habit above which it is the better reply',
  f:(x,p)=>{ const a=wh(x); return a&&a>p.c&&a<=60?G_r30bio6(Q(p.b,a-p.c+p.b)):null; },
  w:(x,p)=>{ const a=wh(x); return W_r30bio6(Q(p.b,a-p.c+p.b),[['the mismatched pay is left out',Q(p.b,a+p.b)],['the pays are swapped, giving the share on the other habit',Q(a-p.c,a-p.c+p.b)],['the habits are taken to tie at half',Q(1,2)],['the mismatched pay is added, not taken off',Q(p.b,a+p.c+p.b)]]); },
  ln:(x,p,r)=>qs(x)+'p = '+p.c+'p + '+p.b+'(1 − p) ⇒ p = '+p.b+'/('+qs(x)+' − '+p.c+' + '+p.b+') = '+r});
/* long-run-rest: share of the long run in the rest that needs fewer errors to leave, ε^(k+d)/(ε^k + ε^(k+d)) = 1/(1 + (1/ε)^d) */
nl('30·bio6.rest',{cite:'the long-run-rest technique',mk:()=>pick([{k:5,d:2},{k:3,d:1},{k:4,d:1},{k:4,d:2},{k:2,d:3}]),
  say:(p,x,nm)=>'members copy wrong at a small chance ε, one over '+nm+'; a group leaves one rest when '+p.k+' errors come at once and the other when '+(p.k+p.d)+' do, each at a rate like ε to that power; give the share of the long run spent in the rest that needs fewer errors to leave',
  f:(x,p)=>{ const e=wh(x); return e&&e>=2&&e<=12?G_r30bio6(Q(1,Math.pow(e,p.d)+1)):null; },
  w:(x,p)=>{ const e=wh(x), u=Math.pow(e,p.d); return W_r30bio6(Q(1,u+1),[['the share of the other rest is given',Q(u,u+1)],['the ratio of the two leaving rates is taken as the share',Q(1,u)],['the two rests are taken to share the time evenly',Q(1,2)],['the rest that pays more is taken to win',Q(e,e+1)]]); },
  ln:(x,p,r)=>'ε^'+(p.k+p.d)+'/(ε^'+p.k+' + ε^'+(p.k+p.d)+') = 1/(1 + '+qs(x)+(p.d===1?'':p.d===2?'²':'³')+') = '+r});
sd('30·bio6.shares','30·bio6','spreads, shares, counts and pays',()=>pick([pick([Q(1,12),Q(1,18),Q(1,24),Q(1,36),Q(1,48)]),pick([Q(1,4),Q(1,2),Q(1),Q(2),Q(5,4)]),pick([Q(1,2),Q(1,3),Q(2,3),Q(3,4)]),pick([2,3,4,5,50,100,200,500])]));
//@st
const F_r30bio6=v=>v.p/v.q;
const SI_r30bio6=v=>{ if(!v||!(v.p>0)||!(v.q>=1)||F_r30bio6(v)>99999) return false; for(const E of [9,6,3,0,-3,-6,-9]){ const k=1-E; let n=v.p, d=v.q; if(k>=0) n=n*Math.pow(10,k); else d=d*Math.pow(10,-k); if(n%d===0){ const t=n/d; if(t>=10&&t<10000) return true; } } return false; };
const V_r30bio6=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!SI_r30bio6(v)||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
/* cline: the spread width σ of a generation's travel to the width of the zone, σ/√s; s = 1/k² */
const WW_r30bio6=(x,k,s)=>V_r30bio6(qm(x,Q(k)),[[qd(x,s),'the root is forgotten: the width is taken as σ/s'],[qd(x,Q(k)),'the root of s is multiplied in, not divided'],[x,'selection is taken to leave the width at one generation’s travel'],[qm(x,Q(k*k*k)),'the width is taken to go as one over s to the power three halves']]);
T('30·bio6.width','30·bio6','metres','metres','the cline technique',
  q=>{ const v=F_r30bio6(q.v); if(v<=0||v>200) return null; const c=pk([[10,'0.01',Q(1,100)],[5,'0.04',Q(1,25)],[2,'0.25',Q(1,4)]].filter(([k,t,s])=>SI_r30bio6(qm(q.v,Q(k)))&&WW_r30bio6(q.v,k,s).length===3)); return c?{k:c[0],t:c[1],s:c[2]}:null; },
  p=>'that is how far a young snail settles from its parents, the spread width of a generation’s travel, and where wood meets field the wrong form is selected against at s = '+p.t+' a generation; the zone’s width grows as σ/√s, the factor in front taken as 1: find the width in metres',
  (p,x)=>qm(x,Q(p.k)),
  (p,x)=>WW_r30bio6(x,p.k,p.s));
//@src
S('30·bio6.s_snail','30·bio6','metres','how far young snails settle',()=>{ const n=pk([10,15,20,25,30,40]), w=pk(WHO); return {v:Q(n),story:w+' marks young snails at '+AT()+' and finds they settle, on average, about '+n+' metres from their parents.'}; });
