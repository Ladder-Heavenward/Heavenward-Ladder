/* 33·econ Can Option Prices Be Solved Like Heat Spreading? (economics, rung 33). Techniques: bell-price, forward-reading,
   closed-slopes, swap-right, closed-firm, price-grid, path-payoff, pulled-rate, price-width, wobble-strip, fixed-share.
   Numbers only from the page: widths 20% and 30% linked at one half give σ² = 0.04 + 0.09 − 0.06 = 0.07; grid ticks
   a = σ²Δτ/Δx² (Δx = 0.2 over 4 ticks a = 0.25, Δx = 0.1 over 10 ticks a = 0.4); a pulled rate with a = 0.5 and σ = 2 points
   heads to a spread σ²/(2a); a firm with assets 100 owing 80 has shares 25.41 and lenders 74.59; the best fixed share
   (μ − r)/(γσ²), μ = 7%, r = 3%, σ = 20% gives 1, γ = 2 gives 0.5, γ = 4 gives 0.25. Other widths, links and sizes are cases.
   No link: bell-price, forward-reading, closed-slopes, path-payoff and price-width (every number goes through Φ or e, not exact);
   wobble-strip (its weights 1/K² have denominators far past twelfths, and the fair amount is a sum of option prices read off
   a market). Prices are in plain money units, so the money links are number links; percent carries the fixed-share station. */
//@nl
const W_r33econ=(r,c)=>{ const o=[]; for(const [why,v] of c){ if(!v||!(v.p>0)||!(v.q>=1)||v.q>12||v.p>999||(r&&qe(v,r))||o.some(z=>qe(z[1],v))) continue; o.push([why,v]); } return o.slice(0,3); };
const OK_r33econ=v=>!!v&&v.p>0&&v.q>=1&&v.q<=12&&v.p<=999;
/* swap-right: the spread of the ratio of two shares, σ² = σA² + σB² − 2ρσAσB, in hundredths (widths in percent) */
const SW_r33econ=(x,b,r)=>qd(qsub(qa(qm(x,x),Q(b*b)),qm(qm(Q(2),r),qm(x,Q(b)))),Q(100));
nl('33·econ.ratio',{cite:'the swap-right technique',mk:()=>({b:pick([10,20,30,40]),r:pick([Q(0),Q(1,4),Q(1,2),Q(3,4)])}),
  say:(p,x,nm)=>'one share has a width of '+nm+' percent a year and another '+p.b+' percent, their logs linked at '+qs(p.r)+'; counting in shares of the second, the right to swap is a right on their ratio: give the ratio’s spread σ² a year, in hundredths',
  f:(x,p)=>{ if(!(x.p>0)) return null; const r=SW_r33econ(x,p.b,p.r); return OK_r33econ(r)?r:null; },
  w:(x,p)=>W_r33econ(SW_r33econ(x,p.b,p.r),[['the cross term is left out',qd(qa(qm(x,x),Q(p.b*p.b)),Q(100))],['the cross term is added, not taken off',qd(qa(qa(qm(x,x),Q(p.b*p.b)),qm(qm(Q(2),p.r),qm(x,Q(p.b)))),Q(100))],['the link is left out of the cross term',qd(qsub(qa(qm(x,x),Q(p.b*p.b)),qm(Q(2*p.b),x)),Q(100))],['the widths are added, not their squares',qd(qa(x,Q(p.b)),Q(1))]]),
  ln:(x,p,r)=>'σ² = ('+qs(x)+'² + '+p.b+'² − 2 · '+qs(p.r)+' · '+qs(x)+' · '+p.b+') ÷ 100 = '+r});
/* price-grid: the tick's a = σ²Δτ/Δx², σ = 20%, a year cut into n ticks */
nl('33·econ.tick',{cite:'the price-grid technique',mk:()=>pick([{dx:'0.2',k:Q(1)},{dx:'0.1',k:Q(4)},{dx:'0.05',k:Q(16)}]),
  say:(p,x,nm)=>'a price grid in the log price has spacing Δx = '+p.dx+' and steps a share of width 20% a year back over one year in '+nm+' ticks; give the tick’s a = σ²Δτ ÷ Δx²',
  f:(x,p)=>{ const n=wh(x); if(!(n>1)) return null; const r=qd(p.k,Q(n)); return OK_r33econ(r)?r:null; },
  w:(x,p)=>{ const n=wh(x); if(!(n>0)) return []; const a=qd(p.k,Q(n)); return W_r33econ(a,[['the width is not squared',qm(a,Q(5))],['the side weight a/2 is given for a',qd(a,Q(2))],['the ticks are taken as Δτ, not one over them',qm(p.k,Q(n))],['the middle weight 1 − a is given',qlt(a,Q(1))?qsub(Q(1),a):null]]); },
  ln:(x,p,r)=>'a = 0.04 · (1/'+qs(x)+') ÷ '+p.dx+'² = '+r});
/* pulled-rate: the long-run spread of a rate pulled back at speed a, σ²/(2a), in square rate points */
nl('33·econ.pull',{cite:'the pulled-rate technique',mk:()=>({a:pick([Q(1,2),Q(1),Q(2),Q(1,4)])}),
  say:(p,x,nm)=>'a short rate is pulled toward its middle at speed a = '+qs(p.a)+' a year and wanders with a width σ of '+nm+', in rate points; give its long-run spread, σ² ÷ 2a, in square rate points',
  f:(x,p)=>{ if(!(x.p>0)) return null; const r=qd(qm(x,x),qm(Q(2),p.a)); return OK_r33econ(r)?r:null; },
  w:(x,p)=>W_r33econ(qd(qm(x,x),qm(Q(2),p.a)),[['the width is not squared',qd(x,qm(Q(2),p.a))],['the 2 is left out',qd(qm(x,x),p.a)],['the pull multiplies instead of dividing',qm(qm(x,x),qm(Q(2),p.a))],['the spread is taken to grow without end, as with no pull, and the width squared is given for one year',qm(x,x)]]),
  ln:(x,p,r)=>'σ² ÷ 2a = '+qs(x)+'² ÷ (2 · '+qs(p.a)+') = '+r});
/* closed-firm: the lenders hold the assets less the shares */
nl('33·econ.lend',{cite:'the closed-firm technique',mk:()=>pick([{v:100,d:80},{v:120,d:100},{v:150,d:120},{v:200,d:150},{v:100,d:90}]),
  say:(p,x,nm)=>'a firm has assets worth '+p.v+' and owes '+p.d+' due in a year, and the bell price gives its shares, a right to buy the assets at '+p.d+', as '+nm+'; give what the lenders hold',
  f:(x,p)=>{ if(!(x.p>0)) return null; const r=qsub(Q(p.v),x); return r.p>0&&qlt(r,Q(p.d))&&OK_r33econ(r)?r:null; },
  w:(x,p)=>W_r33econ(qsub(Q(p.v),x),[['the lenders are taken to get all they are owed',Q(p.d)],['the shares are taken from what is owed, not from the assets',qsub(Q(p.d),x)],['the shares are added to the assets',qa(Q(p.v),x)],['the shares are read as the lenders’ part',x]]),
  ln:(x,p,r)=>'lenders = assets − shares = '+p.v+' − '+qs(x)+' = '+r});
sd('33·econ.seed','33·econ','widths, ticks, rate points and share prices',()=>pick([pick([10,20,25,30,40]),pick([1,2,4,5,8,10,16]),pick([1,2,3,4,6]),pick([10,20,25,30,40,50,60])]));
//@st
const SI_r33econ=v=>{ if(!v||!(v.p>0)||!(v.q>=1)||!isFinite(v.p/v.q)) return false; for(const E of [9,6,3,0,-3,-6,-9]){ const k=1-E; let n=v.p, d=v.q; if(k>=0) n=n*Math.pow(10,k); else d=d*Math.pow(10,-k); if(!isFinite(n)||!isFinite(d)) continue; if(n%d===0){ const t=n/d; if(t>=10&&t<10000) return true; } } return false; };
const OKS_r33econ=v=>!!v&&v.p>0&&v.q>=1&&nice(v)&&v.p/v.q<=99999&&SI_r33econ(v);
const V_r33econ=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!OKS_r33econ(v)||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
/* fixed-share: the excess return μ − r in percent to the best share of the pot in percent, (μ − r)/(γσ²) */
const FS_r33econ=(x,c)=>{ const r=qm(x,Q(10000,c.s*c.s*c.g)); return [r,V_r33econ(r,[[qm(x,Q(100,c.s*c.g)),'the width is not squared'],[qm(x,Q(10000,c.s*c.s)),'the bend γ is left out'],[qm(x,Q(20000,c.s*c.s*c.g)),'the slope of ½γw²σ² is taken as ½γwσ², so the share comes out doubled'],[qm(x,Q(10000*c.g,c.s*c.s)),'the bend multiplies instead of dividing']])]; };
T('33·econ.hold','33·econ','percent','percent','the fixed-share technique',
  q=>{ if(qf(q.v)>20) return null; const c=pk([{s:20,g:1},{s:20,g:2},{s:20,g:4},{s:40,g:1},{s:50,g:2},{s:25,g:2}].filter(c=>{ const [r,w]=FS_r33econ(q.v,c); return OKS_r33econ(r)&&qf(r)<=400&&w.length===3; })); return c?c:null; },
  p=>'that is how much a wandering share is expected to beat the bank by each year; its width is '+p.s+'% a year, and a pot whose worth bends with γ = '+p.g+' keeps the fixed share (μ − r)/(γσ²) of itself in the share: find that share of the pot, in percent',
  (p,x)=>FS_r33econ(x,p)[0],
  (p,x)=>FS_r33econ(x,p)[1]);
//@src
S('33·econ.s_beat','33·econ','percent','how far a share beats the bank',()=>{ const n=pk([1,2,3,4,5,6,8]), w=pk(WHO); return {v:Q(n),story:w+' reads a forecast at '+AT()+': a share is expected to beat the bank by '+n+' percent a year.'}; });
