/* 31·econ6 How Much Risk Is in a Share, and Is It Paid For? (economics, rung 31). Techniques: market-slope, pricing-line,
   scoring, unborrowing, two-pass, floor, blending, hedge-ratio, close-enough.
   Numbers only from the page: S_xy = 27 over S_xx = 18 gives β = 1.5; 100 shares need 201 numbers, not 5050; safe rate 3%, market
   8%, so β = 1.5 pays 10.5%; A with extra 6 and β 1.2 sits 0 above the line, B with extra 4 and β 0.5 sits 1.5 above; β_L =
   β_U(1 + (1 − t)B/E) with t = 0.25; floor 0 with average 8 and width 10 is 0.8 widths; the market’s guess 7% blended halfway
   with a view of 9% gives 8%; h = ρσ_S/σ_F with ρ = 0.9; a hedge passes when its ratio lies between 0.8 and 1.25. Other slopes,
   widths, borrowings, correlations and returns are cases (correlations 3/5 and 4/5 keep the width left exact).
   No link: two-pass (its width divides by the root of the number of periods); the floor technique’s down width and worst fall
   (roots and long decimals); active-pick weights (α over own spread comes out in fiftieths). */
//@nl
const W_r31econ6=(r,c)=>{ const o=[]; for(const [why,v] of c){ if(!v||!(v.p>0)||!(v.q>=1)||v.q>12||v.p>999||(r&&qe(v,r))||o.some(z=>qe(z[1],v))) continue; o.push([why,v]); } return o.slice(0,3); };
const OK_r31econ6=v=>!!v&&v.p>0&&v.q>=1&&v.q<=12&&v.p<=999;
/* market-slope: β = S_xy / S_xx */
nl('31·econ6.beta',{cite:'the market-slope technique',mk:()=>({s:pick([8,9,10,12,18])}),
  say:(p,x,nm)=>'a share’s monthly returns set against the market’s give deviations multiplied S_xy = '+nm+' and the market’s S_xx = '+p.s+'; give the share’s market slope',
  f:(x,p)=>{ if(!(x.p>0)) return null; const r=qd(x,Q(p.s)); return OK_r31econ6(r)?r:null; },
  w:(x,p)=>W_r31econ6(qd(x,Q(p.s)),[['the slope is turned upside down',qd(Q(p.s),x)],['the co-spread is taken as the slope',x],['the market’s spread is halved',qd(x,Q(p.s,2))]]),
  ln:(x,p,r)=>'β = S_xy ÷ S_xx = '+qs(x)+' ÷ '+p.s+' = '+r});
/* market-slope: n shares need n slopes, n own spreads and the market's spread */
nl('31·econ6.count',{cite:'the market-slope technique',mk:()=>({}),
  say:(p,x,nm)=>'a fund follows '+nm+' shares, each own wobble taken as independent of every other, so every co-spread is two slopes times the market’s spread; give how many numbers it must estimate',
  f:x=>{ const n=wh(x); return n&&n>=2&&n<=400?Q(2*n+1):null; },
  w:x=>{ const n=wh(x); return n?W_r31econ6(Q(2*n+1),[['the whole table of co-spreads is counted',Q(n*(n+1)/2)],['the market’s spread is forgotten',Q(2*n)],['only the slopes are counted',Q(n)],['every pair is counted both ways',Q(n*n)]]):[]; },
  ln:(x,p,r)=>qs(x)+' slopes + '+qs(x)+' own spreads + 1 = '+r});
/* pricing-line: fair return = safe rate + β × (market − safe) */
nl('31·econ6.fair',{cite:'the pricing-line technique',mk:()=>pick([{f:3,m:8},{f:2,m:6},{f:4,m:10},{f:3,m:7}]),
  say:(p,x,nm)=>'a share has market slope '+nm+'; the safe rate is '+p.f+'% and the market is expected to pay '+p.m+'%: give the share’s fair return in percent',
  f:(x,p)=>{ if(!(x.p>0)) return null; const r=qa(Q(p.f),qm(x,Q(p.m-p.f))); return OK_r31econ6(r)?r:null; },
  w:(x,p)=>W_r31econ6(qa(Q(p.f),qm(x,Q(p.m-p.f))),[['the safe rate is left off',qm(x,Q(p.m-p.f))],['the market’s whole return is used, not its extra',qa(Q(p.f),qm(x,Q(p.m)))],['the slope is left out',Q(p.m)]]),
  ln:(x,p,r)=>p.f+' + '+qs(x)+' × ('+p.m+' − '+p.f+') = '+r});
/* scoring: α = extra return − β × the market's extra return */
nl('31·econ6.alpha',{cite:'the scoring technique',mk:()=>({b:pick([Q(1,2),Q(6,5),Q(1),Q(3,2)]),m:pick([5,4,6])}),
  say:(p,x,nm)=>'a fund’s return above the safe rate was '+nm+' percent, its market slope is '+qs(p.b)+' and the market’s return above the safe rate was '+p.m+'%; give its α, the gap above the pricing line, in percent',
  f:(x,p)=>{ if(!(x.p>0)) return null; const r=qsub(x,qm(p.b,Q(p.m))); return OK_r31econ6(r)?r:null; },
  w:(x,p)=>W_r31econ6(qsub(x,qm(p.b,Q(p.m))),[['the extra return per unit of β is given',qd(x,p.b)],['the slope is left out',qsub(x,Q(p.m))],['the pricing line’s own height is given',qm(p.b,Q(p.m))]]),
  ln:(x,p,r)=>qs(x)+' − '+qs(p.b)+' × '+p.m+' = '+r});
/* unborrowing: take a similar firm's borrowing out, β_U = β_L / (1 + (1 − t)B/E) */
const UB_r31econ6=[{t:Q(1,4),d:Q(2,3)},{t:Q(1,4),d:Q(4,3)},{t:Q(1,2),d:Q(1)},{t:Q(1,4),d:Q(1)},{t:Q(1,2),d:Q(2)}];
const UF_r31econ6=p=>qa(Q(1),qm(qsub(Q(1),p.t),p.d));
nl('31·econ6.unlev',{cite:'the unborrowing technique',mk:()=>pick(UB_r31econ6),
  say:(p,x,nm)=>'a similar firm’s shares have market slope '+nm+'; it borrows '+qs(p.d)+' of its owners’ value and pays tax at '+qs(p.t)+': give the market slope of its business without the borrowing',
  f:(x,p)=>{ if(!(x.p>0)) return null; const r=qd(x,UF_r31econ6(p)); return OK_r31econ6(r)?r:null; },
  w:(x,p)=>W_r31econ6(qd(x,UF_r31econ6(p)),[['the tax is left out',qd(x,qa(Q(1),p.d))],['the slope is multiplied, as if putting borrowing in',qm(x,UF_r31econ6(p))],['the tax rate is used, not one less it',qd(x,qa(Q(1),qm(p.t,p.d)))]]),
  ln:(x,p,r)=>qs(x)+' ÷ (1 + (1 − '+qs(p.t)+') · '+qs(p.d)+') = '+r});
nl('31·econ6.relev',{cite:'the unborrowing technique',mk:()=>pick(UB_r31econ6),
  say:(p,x,nm)=>'a business has market slope '+nm+' without borrowing; your firm borrows '+qs(p.d)+' of its owners’ value and pays tax at '+qs(p.t)+': give the market slope of its owners’ shares',
  f:(x,p)=>{ if(!(x.p>0)) return null; const r=qm(x,UF_r31econ6(p)); return OK_r31econ6(r)?r:null; },
  w:(x,p)=>W_r31econ6(qm(x,UF_r31econ6(p)),[['the tax is left out',qm(x,qa(Q(1),p.d))],['the slope is divided, as if taking borrowing out',qd(x,UF_r31econ6(p))],['the tax rate is used, not one less it',qm(x,qa(Q(1),qm(p.t,p.d)))]]),
  ln:(x,p,r)=>qs(x)+' · (1 + (1 − '+qs(p.t)+') · '+qs(p.d)+') = '+r});
/* hedge-ratio: hedges per unit, ρσ_S/σ_F, and the width left, σ_S√(1 − ρ²) */
nl('31·econ6.hedge',{cite:'the hedge-ratio technique',mk:()=>({r:pick([Q(9,10),Q(4,5),Q(3,5),Q(1,2)])}),
  say:(p,x,nm)=>'the monthly changes of a price to be hedged have a width '+nm+' times that of the futures price used to hedge it, and the two have correlation '+qs(p.r)+'; give the best number of hedges for each unit',
  f:(x,p)=>{ if(!(x.p>0)||x.p>4*x.q||4*x.p<x.q) return null; const r=qm(x,p.r); return OK_r31econ6(r)?r:null; },
  w:(x,p)=>W_r31econ6(qm(x,p.r),[['the correlation is left out',x],['the widths are left out',p.r],['the width ratio is turned upside down',qd(p.r,x)],['one hedge for each unit is taken',Q(1)]]),
  ln:(x,p,r)=>'h = ρ σ_S/σ_F = '+qs(p.r)+' × '+qs(x)+' = '+r});
nl('31·econ6.left',{cite:'the hedge-ratio technique',mk:()=>pick([{r:Q(3,5),s:Q(4,5)},{r:Q(4,5),s:Q(3,5)}]),
  say:(p,x,nm)=>'a price to be hedged has width '+nm+', and the best hedge has correlation '+qs(p.r)+' with it; give the width left once the best number of hedges is held',
  f:(x,p)=>{ if(!(x.p>0)) return null; const r=qm(x,p.s); return OK_r31econ6(r)?r:null; },
  w:(x,p)=>W_r31econ6(qm(x,p.s),[['one less the correlation is used',qm(x,qsub(Q(1),p.r))],['the root of one less the squared correlation is not taken',qm(x,qsub(Q(1),qm(p.r,p.r)))],['the correlation itself is used',qm(x,p.r)]]),
  ln:(x,p,r)=>qs(x)+' · √(1 − ('+qs(p.r)+')²) = '+r});
/* close-enough: the change in the hedge over the change in what it covers */
nl('31·econ6.ratio',{cite:'the close-enough technique',mk:()=>({g:pick([90,110,120,80,100])}),
  say:(p,x,nm)=>'a covered item’s value fell by '+nm+' while its hedge gained '+p.g+'; give the ratio of the two changes, ignoring sign, that the test sets between 0.8 and 1.25',
  f:(x,p)=>{ const n=wh(x); if(!(n>0)||3*n<p.g||n>3*p.g) return null; const r=qd(Q(p.g),x); return OK_r31econ6(r)?r:null; },
  w:(x,p)=>W_r31econ6(qd(Q(p.g),x),[['the ratio is turned upside down',qd(x,Q(p.g))],['the changes are subtracted',qsub(x,Q(p.g)).p>0?qsub(x,Q(p.g)):qsub(Q(p.g),x)],['the item’s change is counted twice, once as a gain',qd(Q(p.g),qm(x,Q(2)))]]),
  ln:(x,p,r)=>p.g+' ÷ '+qs(x)+' = '+r});
/* blending: the blended return moves from the market's guess toward the view by the share of doubt */
nl('31·econ6.blend',{cite:'the blending technique',mk:()=>pick([{m:7,k:Q(1,2),d:'the same doubt as'},{m:5,k:Q(1,3),d:'twice the doubt of'},{m:6,k:Q(2,3),d:'half the doubt of'},{m:10,k:Q(1,2),d:'the same doubt as'}]),
  say:(p,x,nm)=>'the market’s own weights imply a return of '+p.m+'% for a holding, and a view of '+nm+' percent comes with '+p.d+' that guess; give the blended return in percent, each guess weighted by one over its doubt',
  f:(x,p)=>{ if(!(x.p>0)) return null; const r=qa(Q(p.m),qm(p.k,qsub(x,Q(p.m)))); return OK_r31econ6(r)?r:null; },
  w:(x,p)=>W_r31econ6(qa(Q(p.m),qm(p.k,qsub(x,Q(p.m)))),[['the view is taken whole',x],['the market’s guess is kept unchanged',Q(p.m)],['the weights are swapped',qa(Q(p.m),qm(qsub(Q(1),p.k),qsub(x,Q(p.m))))],['the two are added, not averaged',qa(x,Q(p.m))]]),
  ln:(x,p,r)=>p.m+' + '+qs(p.k)+' · ('+qs(x)+' − '+p.m+') = '+r});
/* floor: how many widths the average stands above the floor */
nl('31·econ6.floor',{cite:'the floor technique',mk:()=>pick([{f:0,w:10},{f:0,w:5},{f:2,w:4},{f:1,w:6}]),
  say:(p,x,nm)=>'a fund’s returns are bell-shaped, with average '+nm+' percent and width '+p.w+'%, and its holder fears falling below '+p.f+'%; give how many widths the average stands above that floor',
  f:(x,p)=>{ if(!(x.p>0)) return null; const r=qd(qsub(x,Q(p.f)),Q(p.w)); return OK_r31econ6(r)?r:null; },
  w:(x,p)=>W_r31econ6(qd(qsub(x,Q(p.f)),Q(p.w)),[['the width is put over the gap',qd(Q(p.w),qsub(x,Q(p.f)))],['the floor is left out',qd(x,Q(p.w))],['the floor is added, not taken off',qd(qa(x,Q(p.f)),Q(p.w))],['the gap is taken over the squared width',qd(qsub(x,Q(p.f)),Q(p.w*p.w))]]),
  ln:(x,p,r)=>'('+qs(x)+' − '+p.f+') ÷ '+p.w+' = '+r});
sd('31·econ6.seed','31·econ6','returns, slopes, counts and widths',()=>pick([pick([4,6,8,9,10,12,15]),pick([Q(3,2),Q(6,5),Q(1,2),Q(2),Q(1)]),pick([27,36,54,90,100,120]),pick([3,5,10,20,50,100])]));
//@st
const SI_r31econ6=v=>{ if(!v||!(v.p>0)||!(v.q>=1)) return false; for(const E of [9,6,3,0,-3,-6,-9]){ const k=1-E; let n=v.p, d=v.q; if(k>=0) n=n*Math.pow(10,k); else d=d*Math.pow(10,-k); if(n%d===0){ const t=n/d; if(t>=10&&t<10000) return true; } } return false; };
const OKS_r31econ6=v=>!!v&&v.p>0&&v.q>=1&&nice(v)&&SI_r31econ6(v);
const V_r31econ6=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!OKS_r31econ6(v)||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
const SUB_r31econ6=(a,b)=>qa(a,qm(b,Q(-1)));
/* pricing-line: the market's expected return to a share's fair return, safe rate + β × (market − safe) */
const FR_r31econ6=(x,f,b)=>qa(Q(f),qm(b,SUB_r31econ6(x,Q(f))));
const FW_r31econ6=(x,f,b)=>V_r31econ6(FR_r31econ6(x,f,b),[[qa(Q(f),qm(b,x)),'the market’s whole return is used, not its extra'],[qm(b,x),'the market’s return is scaled by β and the safe rate forgotten'],[x,'the share is taken to pay what the market pays']]);
T('31·econ6.fairly','31·econ6','percent','percent','the pricing-line technique',
  (q,c)=>{ if(qf(q.v)>30) return null; const k=pk([[3,Q(3,2)],[3,Q(1,2)],[2,Q(6,5)],[2,Q(2)],[3,Q(4,5)]].filter(([f,b])=>qf(q.v)>f&&OKS_r31econ6(FR_r31econ6(q.v,f,b))&&FW_r31econ6(q.v,f,b).length===3)); return k?{f:k[0],b:k[1]}:null; },
  p=>'that is the return the whole market is expected to pay in a year; the safe rate is '+p.f+'%, and a share has market slope '+qs(p.b)+', so its fair return is the safe rate plus its slope times the market’s extra return: find that fair return in percent',
  (p,x)=>FR_r31econ6(x,p.f,p.b),
  (p,x)=>FW_r31econ6(x,p.f,p.b));
//@src
S('31·econ6.s_market','31·econ6','percent','the market’s expected return',()=>{ const n=pk([6,7,8,9,10,11]), w=pk(WHO); return {v:Q(n),story:w+' reads a forecast at '+AT()+': the market as a whole is expected to return '+n+'% this year.'}; });
