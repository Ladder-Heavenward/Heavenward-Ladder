/* 5·chme21 In What Order Should the Columns Go? (chemical engineering, rung 5). Techniques: order-count, column-order,
   walled-column, heat-match, reacting-column. No amount with a real unit is carried through (the feeds are kmol per 100 kmol of
   feed, used only as weights in a load count), so number links on the counts, and one station for the walled column's steam.
   Numbers only from the page: n products need n − 1 simple columns; S₂ = 1, S₃ = 2, S₄ = 5, S₅ = 14, S₆ = 42 orders; feed per
   100 kmol propane 50, isobutane 15, normal butane 15, gasoline 20 (propane varies in the page's picture); the hard butane split
   counted four times; the order P | IBG, IB | G, I | B; a walled column often a quarter to a third less steam.
   No link: heat-match (two columns' temperatures and pressures; "two matched need about the steam of one" would hand back its input)
   and reacting-column (a condition on temperatures, nothing to count). */
//@nl
const W_r05chme21=(r,c)=>{ const o=[]; for(const [why,v] of c){ if(!v||!(v.p>0)||v.p>99999||v.q>999||(r&&qe(v,r))||o.some(z=>qe(z[1],v))) continue; o.push([why,v]); } return o.slice(0,3); };
const CAT_r05chme21=n=>{ const S=[0,1,1]; for(let k=3;k<=n;k++){ let s=0; for(let j=1;j<k;j++) s+=S[j]*S[k-j]; S.push(s); } return S[n]; };
/* order-count: a list of n products split by simple columns needs n − 1 columns */
nl('5·chme21.columns',{cite:'the order-count technique',mk:()=>({}),
  say:(p,x,nm)=>'a mixture of '+nm+' products is to be split by simple columns, each taking one feed and giving a top and a bottom product; give how many columns the train needs',
  f:x=>{ const n=wh(x); return n&&n>=3&&n<=200?Q(n-1):null; },
  w:x=>{ const n=wh(x); return W_r05chme21(Q(n-1),[['one column is counted for each product',Q(n)],['a column is counted for each product and one more for the feed',Q(n+1)],['each column is taken to make only one product, so two are counted for each cut',Q(2*(n-1))],['one column is taken to split the whole mixture',Q(1)]]); },
  ln:(x,p,r)=>'one fewer than the products: '+qs(x)+' − 1 = '+r});
/* order-count: the orders of a train for n products, S_n = sum over first cuts of S_k · S_(n−k) */
nl('5·chme21.orders',{cite:'the order-count technique',mk:()=>({}),
  say:(p,x,nm)=>'a mixture of '+nm+' products, listed from the one that boils most easily, is split by simple columns; give how many orders the train can take, choosing the first cut and multiplying the orders of the two pieces, then adding over every first cut',
  f:x=>{ const n=wh(x); return n&&n>=3&&n<=9?Q(CAT_r05chme21(n)):null; },
  w:x=>{ const n=wh(x), F=k=>k<=1?1:k*F(k-1); return W_r05chme21(Q(CAT_r05chme21(n)),[['the columns are counted, not the orders',Q(n-1)],['the orders of the two pieces are added, not multiplied',(()=>{ const A=[0,1,1]; for(let k=3;k<=n;k++){ let s=0; for(let j=1;j<k;j++) s+=A[j]+A[k-j]; A.push(s); } return Q(A[n]); })()],['every order of the columns is counted, as if any column could go first',Q(F(n-1))],['one order is counted for each product',Q(n)],['each column after the first is taken to have two choices',Q(Math.pow(2,n-2))],['the top-first order is taken as the only one',Q(1)]]); },
  ln:(x,p,r)=>{ const n=wh(x), S=[]; for(let k=1;k<n;k++) S.push(CAT_r05chme21(k)+' · '+CAT_r05chme21(n-k)); return 'S'+'₀₁₂₃₄₅₆₇₈₉'[n]+' = '+S.join(' + ')+' = '+r; }});
/* column-order: the load count of the order P | IBG, IB | G, I | B for a feed of 100 kmol holding p of propane, butanes 15 and 15 */
nl('5·chme21.load',{cite:'the column-order technique',mk:()=>({}),
  say:(p,x,nm)=>'a feed of 100 kmol holds '+nm+' kmol of propane, 15 of isobutane, 15 of normal butane and the rest gasoline; the order takes propane off first, then gasoline, then splits the butanes, the hard split whose feed is counted four times; give the order’s load count, the sum of the feeds to its columns',
  f:x=>{ const n=wh(x); return n&&n>=1&&n<=69?Q(320-n):null; },
  w:x=>{ const n=wh(x); return W_r05chme21(Q(320-n),[['the hard split’s feed is counted once',Q(230-n)],['the propane is not taken off before the second column',Q(320)],['the four times is put on the second column, not the butane split',Q(530-4*n)]]); },
  ln:(x,p,r)=>'100 + (100 − '+qs(x)+') + 4 · 30 = '+r});
sd('5·chme21.counts','5·chme21','products in a mixture and kilomoles of propane',()=>pick([pick([3,4,5,6]),pick([20,30,40,50,60])]));
//@st
/* walled-column: tonnes of steam a train of two columns burns to what one walled column burns, a quarter or a third less */
T('5·chme21.walled','5·chme21','tonnes','tonnes','the walled-column technique',
  (q,c)=>{ if(!(q.v.p>0)||qf(q.v)>50000) return null; const m=pk([[1,4,'a quarter'],[1,3,'a third']].filter(m=>nice(qm(q.v,Q(m[1]-m[0],m[1]))))); return m?{a:m[0],b:m[1],s:m[2]}:null; },
  p=>'that is the steam burned by a train of two columns splitting a light, a plentiful middle and a heavy product that are not hard to split; one walled column, with the middle product drawn off where it is richest and never remixed, burns '+p.s+' less: find its steam, in tonnes',
  (p,x)=>qm(x,Q(p.b-p.a,p.b)),
  (p,x)=>{ const r=qm(x,Q(p.b-p.a,p.b)), o=[]; [[qm(x,Q(p.a,p.b)),'the steam saved is given, not the steam burned'],[qd(x,Q(2)),'the walled column is taken to burn half, one column’s worth'],[qm(x,Q(p.b+p.a,p.b)),p.s+' is added, not taken off'],[x,'the wall is taken to save nothing']].forEach(([v,why])=>{ if(v.p>0&&!qe(v,r)&&!o.some(z=>qe(z[0],v))) o.push([v,why]); }); return o.slice(0,3); });
//@src
S('5·chme21.s_steam','5·chme21','tonnes','steam for a train of columns',()=>{ const n=pk([12,24,36,48,60,120]), w=pk(WHO); return {v:Q(n),story:w+' reads the steam a train of two distilling columns burns in a day at '+AT()+': '+n+' tonnes.'}; });
