/* 31·stat15 How Do You Fit a Model You Can Only Simulate? (statistics, rung 31). Techniques: peak-bell, nearest-easy, keep-if-close,
   shrinking-step, two-nudge, expected-gain, spread-share. Numbers only from the page: ten seeds, seven sprouted, −g″(0.7) = 7/0.49 + 3/0.09;
   knobs with correlation 0.8 and spread 1, stand-in spread 0.36; P(kept) = 1/11, 1/101, within 3 about 7/101; target 28 seconds,
   x₂ = 10 + 0.5 × 6, x₃ = 13 + 0.25 × (−3); c = 2, y₊ − y₋ = 2.4, ĝ = 2.4/4; belief average 6, spread 4, one firing at 8,
   m = 6 + (k/4)(8 − 6); Y = X₁ + 2X₂ + X₁X₃, spread 1 + 4 + 1, own shares 1/6, 4/6. Other counts, settings and co-spreads are made-up cases.
   No station: the page's amounts with units (shot times in seconds, green times, kiln temperatures) are settings fed to a model, and each
   technique hands back a plain setting, slope, share or score. The expected gain itself needs the bell's running total Φ, never exact,
   so the expected-gain link stops at the updated average. */
//@nl
const W3_r31stat15=(r,c)=>{ const o=[]; for(const [why,v] of c){ if(!v||!(v.p>0)||!sm(v)||(r&&qe(v,r))||o.some(z=>qe(z[1],v))) continue; o.push([why,v]); } return o.slice(0,3); };
/* peak-bell: the bend of the log belief at its peak, k/θ̂² + (n − k)/(1 − θ̂)², which comes to n³/(k(n − k)) */
nl('31·stat15.bend',{cite:'the peak-bell technique',mk:()=>({n:pick([4,6,8,10,12])}),
  say:(p,x,nm)=>p.n+' seeds are tested with an even belief before about the sprouting share, and '+nm+' sprout; the log belief after peaks at the share that sprouted: give minus its second slope there, k over the peak squared plus n − k over one less the peak, squared',
  f:(x,p)=>{ const k=wh(x); return k&&k>=1&&k<p.n?Q(p.n*p.n*p.n,k*(p.n-k)):null; },
  w:(x,p)=>{ const k=wh(x); if(!k) return []; const n=p.n; return W3_r31stat15(Q(n*n*n,k*(n-k)),[['the part for the seeds that failed is left out',Q(n*n,k)],['the part for the seeds that sprouted is left out',Q(n*n,n-k)],['the bell’s spread, one over the bend, is given',Q(k*(n-k),n*n*n)],['the peak shares are not squared below',Q(2*n)]]); },
  ln:(x,p,r)=>'−g″ = '+p.n+'³ ÷ ('+qs(x)+' × ('+p.n+' − '+qs(x)+')) = '+r});
/* nearest-easy: an independent stand-in for two leaning knobs of spread 1 takes each knob's spread given the other, 1 − ρ² */
nl('31·stat15.easy',{cite:'the nearest-easy technique',mk:()=>({}),
  say:(p,x,nm)=>'a belief after has two knobs, each of spread 1, with correlation '+nm+'; the nearest stand-in of independent bells gives each knob one over its own entry of the curvature grid: give that spread',
  f:x=>qpos(x)&&qlt(x,Q(1))?qsub(Q(1),qm(x,x)):null,
  w:x=>W3_r31stat15(qsub(Q(1),qm(x,x)),[['each knob’s spread alone is taken, the lean ignored',Q(1)],['the curvature grid’s entry is given, not turned over',qd(Q(1),qsub(Q(1),qm(x,x)))],['the correlation is not squared',qsub(Q(1),x)]]),
  ln:(x,p,r)=>'1 ÷ (1/(1 − '+qs(x)+'²)) = 1 − '+qs(x)+'² = '+r});
/* keep-if-close: with an even belief before, every count of n is alike, so a count within t either way is kept with chance (2t + 1)/(n + 1) */
nl('31·stat15.keep',{cite:'the keep-if-close technique',mk:()=>({t:pick([0,1,2])}),
  say:(p,x,nm)=>'a sprouting share is drawn from an even belief, '+nm+' seeds are run on the computer, and the draw is kept when the count that sprouts is '+(p.t===0?'exactly the real count':'within '+p.t+' either way of the real count')+', which sits well inside the range; every count is alike under an even belief: give the chance a draw is kept',
  f:(x,p)=>{ const n=wh(x); return n&&n>=2*p.t+2&&n<=11?Q(2*p.t+1,n+1):null; },
  w:(x,p)=>{ const n=wh(x); return n?W3_r31stat15(Q(2*p.t+1,n+1),[['the counts are taken as running from 1 to n, n of them, not n + 1',Q(2*p.t+1,n)],['the tolerance is taken on one side only',p.t?Q(p.t+1,n+1):null],['the tolerance is forgotten',p.t?Q(1,n+1):null],['the exact count is left out of the window',p.t?Q(2*p.t,n+1):null],['the chance of a miss is given',Q(n-2*p.t,n+1)]]):[]; },
  ln:(x,p,r)=>'('+(2*p.t)+' + 1) ÷ ('+qs(x)+' + 1) = '+r});
/* shrinking-step: x_{n+1} = x_n + (a/n)(Y_n − target), the grinder made coarser when the shot is slow */
nl('31·stat15.step',{cite:'the shrinking-step technique',mk:()=>pick([{x:10,a:Q(1,2),n:1},{x:13,a:Q(1,2),n:2},{x:12,a:Q(1,2),n:3},{x:12,a:Q(1),n:4},{x:14,a:Q(1),n:2},{x:11,a:Q(1,2),n:4}]),
  say:(p,x,nm)=>'a grinder at setting '+p.x+' pours shot number '+p.n+' in '+nm+' seconds against a target of 28; the setting is moved by '+qs(p.a)+' ÷ '+p.n+' times the miss, coarser when slow: give the new setting',
  f:(x,p)=>{ const r=qa(Q(p.x),qm(qd(p.a,Q(p.n)),qsub(x,Q(28)))); return qpos(x)&&qpos(r)?r:null; },
  w:(x,p)=>{ const m=qsub(x,Q(28)); return W3_r31stat15(qa(Q(p.x),qm(qd(p.a,Q(p.n)),m)),[['a fixed step is used, a times the miss, not shrunk by the shot number',qa(Q(p.x),qm(p.a,m))],['the setting is moved the wrong way',qsub(Q(p.x),qm(qd(p.a,Q(p.n)),m))],['the shot time itself is used, not its miss',qa(Q(p.x),qm(qd(p.a,Q(p.n)),x))]]); },
  ln:(x,p,r)=>p.x+' + ('+qs(p.a)+' ÷ '+p.n+') × ('+qs(x)+' − 28) = '+r});
/* two-nudge: every knob nudged by c with random signs; the slope for a knob nudged up is (y₊ − y₋)/(2c) */
nl('31·stat15.nudge',{cite:'the two-nudge technique',mk:()=>({c:pick([1,2,3,5]),m:pick([40,45,48,50])}),
  say:(p,x,nm)=>'three green times are nudged at once by '+p.c+' seconds with random signs, and a light nudged up (sign +1) is looked at; the simulator gives an average wait of '+nm+' at the plus nudge and '+p.m+' at the minus nudge: give the estimated slope for that light',
  f:(x,p)=>{ const d=qsub(x,Q(p.m)); return qpos(d)?qd(d,Q(2*p.c)):null; },
  w:(x,p)=>{ const d=qsub(x,Q(p.m)); return W3_r31stat15(qd(d,Q(2*p.c)),[['the difference is divided by the nudge c, not 2c',qd(d,Q(p.c))],['the difference is not divided at all',d],['the difference is divided by the three lights as well',qd(d,Q(6*p.c))]]); },
  ln:(x,p,r)=>'('+qs(x)+' − '+p.m+') ÷ (2 × '+p.c+') = '+r});
/* expected-gain: the bell belief at a new temperature given one firing, average 6 + (k/4)(score − 6) */
nl('31·stat15.update',{cite:'the expected-gain technique',mk:()=>({k:pick([1,2,3])}),
  say:(p,x,nm)=>'a bell belief about gloss scores has average 6 and spread 4 at every kiln temperature, and co-spread '+p.k+' between the tried temperature and a new one; a firing at the tried one scores '+nm+': give the average belief at the new temperature, 6 plus co-spread over spread times the gap',
  f:(x,p)=>{ const r=qa(Q(6),qm(Q(p.k,4),qsub(x,Q(6)))); return qpos(x)&&qpos(r)?r:null; },
  w:(x,p)=>{ const g=qsub(x,Q(6)); return W3_r31stat15(qa(Q(6),qm(Q(p.k,4),g)),[['the firing’s score is taken for the new temperature',x],['the co-spread is not divided by the spread',qa(Q(6),qm(Q(p.k),g))],['the score itself is scaled, not its gap from the average',qa(Q(6),qm(Q(p.k,4),x))],['the belief is left at its average',Q(6)]]); },
  ln:(x,p,r)=>'6 + '+p.k+'/4 × ('+qs(x)+' − 6) = '+r});
/* spread-share: Y = aX₁ + bX₂ + cX₁X₃ with ±1 inputs; X₁'s own share a²/(a² + b² + c²) */
nl('31·stat15.share',{cite:'the spread-share technique',mk:()=>pick([{b:2,c:1},{b:1,c:1},{b:2,c:2},{b:3,c:1},{b:1,c:2}]),
  say:(p,x,nm)=>'a model’s output is Y = '+nm+' × rain + '+p.b+' × sun + '+p.c+' × rain × soil, each input −1 or +1 with even chance, independently; give rain’s own share of the output’s spread',
  f:(x,p)=>{ if(!qpos(x)) return null; const a2=qm(x,x); return qd(a2,qa(a2,Q(p.b*p.b+p.c*p.c))); },
  w:(x,p)=>{ const a2=qm(x,x), V=qa(a2,Q(p.b*p.b+p.c*p.c)); return W3_r31stat15(qd(a2,V),[['the numbers are not squared',qd(x,qa(x,Q(p.b+p.c)))],['the total share is given, the rain-times-soil part added',qd(qa(a2,Q(p.c*p.c)),V)],['the rain-times-soil part is left out of the whole spread',qd(a2,qa(a2,Q(p.b*p.b)))]]); },
  ln:(x,p,r)=>qs(x)+'² ÷ ('+qs(x)+'² + '+p.b+'² + '+p.c+'²) = '+r});
sd('31·stat15.counts','31·stat15','counts, times, scores and correlations',()=>pick([pick([1,2,3,5,7,9]),pick([25,30,32,34]),pick([52,51,50,47]),pick([Q(4,5),Q(3,5),Q(1,2),Q(2,3)]),pick([7,8,9,10])]));
