/* 30·stat26 Why Should Each Group’s Estimate Lean Toward the Others? (statistics, rung 30). Techniques: peak-guess, ruler-belief,
   risk-curve, lending-strength. Numbers only from the page: a bell belief about a loaf near 500 g with spread 5², four readings of
   spread 10², average 490 g, so λ = 100/25 = 4 and the peak guess (1960 + 2000)/8 = 495 g; the ruler belief beta(½, ½) gives
   ½ over 11 for 0 of 10 seeds, flat gives 1 over 12; ten orchards, s² = 10², grand average 200 g, pull B = (p − 3)s² over the
   squared misses (7 × 100 over 2676), 230 to 222 and 175 to 182. Teaching cases: squared-miss totals that make B a simple
   fraction (2,800 for ten groups gives a quarter), and belief middles near the incoming weight.
   Stations: peak-guess (an average weight in grams to the peak guess in grams), lending-strength (a group's average weight to
   its leaned guess). Number links: ruler-belief (tries to the average after beta(½, ½)), lending-strength (groups to the pull).
   No link: risk-curve compares whole curves of p(1 − p)/10 and (10p(1 − p) + (1 − 2p)²)/144, whose values need denominators
   far past twelfths, and the level rule uses the root of 10; the chance of landing nearer is read from binomial sums the page
   rounds. */
//@nl
const W_r30stat26=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isInteger(v)?Q(v):null):v; if(!q||!(q.p>0)||q.q>12||q.p>999||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
/* ruler-belief: k successes in n tries from beta(½, ½): average after (k + ½) over (n + 1) */
nl('30·stat26.ruler',{cite:'the ruler-belief technique',mk:()=>({k:pick([0,0,1,2])}),
  say:(p,x,nm)=>'a share is guessed starting from the ruler belief beta(½, ½), and '+(p.k===0?'none':p.k===1?'one':'two')+' of '+nm+' tries succeed'+'; a beta(a, b) belief has average after (a + successes) over (a + b + tries): give that average after',
  f:(x,p)=>{ const n=wh(x); return n&&n>p.k&&n>=2&&n<=11?Q(2*p.k+1,2*n+2):null; },
  w:(x,p)=>{ const n=wh(x); return W_r30stat26(Q(2*p.k+1,2*n+2),[['the flat belief, beta(1, 1), is used',Q(p.k+1,n+2)],['the seen share is given, with no belief before',Q(p.k,n)],['the halves are added on top only',Q(2*p.k+1,2*n)],['the half is added to the bottom once, not twice',Q(2*p.k+1,2*n+1)]]); },
  ln:(x,p,r)=>'('+p.k+' + ½) ÷ (½ + ½ + '+qs(x)+') = '+r});
/* lending-strength: p groups of spread s² whose averages scatter by a total T: the pull B = (p − 3)s² over T */
nl('30·stat26.pull',{cite:'the lending-strength technique',mk:()=>pick([{s:100,t:1200},{s:100,t:800},{s:50,t:300},{s:25,t:200},{s:100,t:1000}]),
  say:(p,x,nm)=>'the averages of '+nm+' groups, each average of spread s² = '+p.s+', scatter about their grand average with squared misses totalling '+p.t.toLocaleString('en-US')+'; give the share that pulls each toward the grand average, (groups − 3) × s² over that total',
  f:(x,p)=>{ const n=wh(x); return n&&n>=4&&(n-3)*p.s<p.t?Q((n-3)*p.s,p.t):null; },
  w:(x,p)=>{ const n=wh(x); return W_r30stat26(Q((n-3)*p.s,p.t),[['the p − 1 of a scatter is used',(n-1)*p.s<p.t?Q((n-1)*p.s,p.t):null],['p − 2, the count for a pull toward a fixed point, is used',Q((n-2)*p.s,p.t)],['the share each group keeps is given, not the pull',Q(p.t-(n-3)*p.s,p.t)],['the total is put on top',Q(p.t,(n-3)*p.s)]]); },
  ln:(x,p,r)=>'('+qs(x)+' − 3) × '+p.s+' ÷ '+p.t+' = '+r});
sd('30·stat26.counts','30·stat26','tries and groups',()=>pick([pick([2,3,4,5]),pick([4,5,6,7,8,9,10]),pick([4,5,6,7])]));
//@st
const OK_r30stat26=v=>{ if(!v||!(v.p>0)||!nice(v)||!isFinite(v.p/v.q)) return false; for(const E of [9,6,3,0,-3,-6,-9]){ const k=1-E; let n=v.p, d=v.q; if(k>=0) n=n*Math.pow(10,k); else d=d*Math.pow(10,-k); if(n%d===0){ const t=n/d; if(t>=10&&t<10000) return true; } } return false; };
const V_r30stat26=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!v||!OK_r30stat26(v)||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
const PK_r30stat26=(s,t,n,m,x)=>{ const l=Q(s*s,t*t); return qd(qa(qm(x,Q(n)),qm(l,Q(m))),qa(Q(n),l)); };
/* peak-guess: the average of n readings of spread σ², a bell belief near m of spread τ²: (n x̄ + λm) over (n + λ), λ = σ²/τ² */
T('30·stat26.peak','30·stat26','grams','grams','the peak-guess technique',
  (q,c)=>{ const x=qf(q.v); if(!(x>=100&&x<=990)) return null; const b=Math.round(x/10)*10;
    const c2=pk([[10,5,4,10],[10,5,4,-10],[10,5,2,20],[10,10,3,-20],[6,3,2,10],[10,5,6,-10],[8,4,4,20],[6,2,3,-10],[10,10,4,10]].filter(([s,t,n,d])=>b+d>0&&OK_r30stat26(PK_r30stat26(s,t,n,b+d,q.v))));
    return c2?{s:c2[0],t:c2[1],n:c2[2],m:b+c2[3]}:null; },
  p=>'that is the average weight of '+p.n+' readings of one true weight, each reading of spread '+p.s+'²; a bell belief before puts the true weight near '+p.m+' grams with spread '+p.t+'², so the charge on straying from '+p.m+' is λ = '+(p.s*p.s)+'/'+(p.t*p.t)+', and the peak guess is ('+p.n+' × average + λ × '+p.m+') ÷ ('+p.n+' + λ): find the peak guess in grams',
  (p,x)=>PK_r30stat26(p.s,p.t,p.n,p.m,x),
  (p,x)=>V_r30stat26(PK_r30stat26(p.s,p.t,p.n,p.m,x),[[x,'the belief before is left out, the flat belief’s most likely setting'],[qd(qa(x,Q(p.m)),Q(2)),'the data and the belief are given equal weight'],[qd(qa(qm(Q(p.m),Q(p.n)),qm(Q(p.s*p.s,p.t*p.t),x)),qa(Q(p.n),Q(p.s*p.s,p.t*p.t))),'the weights are swapped, the count going to the belief’s middle'],[qd(qa(qm(x,Q(p.n)),qm(Q(p.t*p.t,p.s*p.s),Q(p.m))),qa(Q(p.n),Q(p.t*p.t,p.s*p.s))),'λ is taken upside down, the belief’s spread over the data’s']]));
/* lending-strength: a group's average x, grand average g, pull B: g + (1 − B)(x − g) */
const LN_r30stat26=(x,g,b)=>qa(Q(g),qm(qa(Q(1),qn(b)),qa(x,Q(-g))));
T('30·stat26.lean','30·stat26','grams','grams','the lending-strength technique',
  (q,c)=>{ const x=qf(q.v); if(!(x>=40&&x<=990)) return null; const b=Math.round(x/10)*10;
    const c2=pk([[10,100,2800,10],[10,100,2800,-20],[10,100,3500,10],[8,100,1000,-10],[6,100,900,20],[11,100,3200,-10],[7,25,400,10],[10,100,1400,-10],[9,100,1800,20]].filter(([n,s,t,d])=>{ const g=b+d; return g>0&&qf(q.v)!==g&&OK_r30stat26(LN_r30stat26(q.v,g,Q((n-3)*s,t))); }));
    return c2?{n:c2[0],s:c2[1],t:c2[2],g:b+c2[3]}:null; },
  p=>'that is one group’s average weight from a small sample, of spread s² = '+p.s+'; the averages of '+p.n+' such groups have a grand average of '+p.g+' grams and squared misses from it totalling '+p.t.toLocaleString('en-US')+', so the pull is B = (groups − 3) × s² over that total, and the guess after leaning is the grand average plus (1 − B) times the group’s miss from it: find that guess in grams',
  (p,x)=>LN_r30stat26(x,p.g,Q((p.n-3)*p.s,p.t)),
  (p,x)=>{ const B=Q((p.n-3)*p.s,p.t); return V_r30stat26(LN_r30stat26(x,p.g,B),[[qa(Q(p.g),qm(B,qa(x,Q(-p.g)))),'the pull share is kept, and the rest pulled'],[(p.n-1)*p.s<p.t?LN_r30stat26(x,p.g,Q((p.n-1)*p.s,p.t)):null,'the p − 1 of a scatter is used for p − 3'],[x,'the group’s own average is kept, as if it were best for it'],[Q(p.g),'the group is pulled all the way to the grand average']]); });
//@src
S('30·stat26.s_loaf','30·stat26','grams','the average of weighed loaves',()=>{ const n=pk([480,490,495,505,510,520]), w=pk(WHO); return {v:Q(n),story:w+' weighs a few loaves from a bakery at '+AT()+': their average is '+n+' grams.'}; });
S('30·stat26.s_orchard','30·stat26','grams','an orchard’s average apple',()=>{ const n=pk([175,180,220,230,240,190]), w=pk(WHO); return {v:Q(n),story:w+' weighs a small sample of apples from one orchard at '+AT()+': their average is '+n+' grams.'}; });
