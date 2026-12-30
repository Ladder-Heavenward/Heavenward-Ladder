/* 31·comp3 How Does a Network Learn a Shortcut? (computing, rung 31). Techniques: window, skip, teacher, twin, fixed-tangle.
   Numbers from the page: out = ⌊(n + 2p − k)/s⌋ + 1 (32, 3, 1, 1 gives 32; step 2 gives 16); k × k × colours × outputs weights plus one
   an output (3 · 3 · 3 · 16 + 16 = 448); r_ℓ = r_{ℓ−1} + (k − 1) × earlier steps (1 + 2 + 2 + 2 = 7; step 2 first, 1 + 2 + 4 + 4 = 11);
   twin costs d² for a like pair, max(0, m − d)² for an unlike pair (m = 1, d = 0.4 gives 0.36), and max(0, d(a,p) − d(a,u) + m).
   Grid sizes, windows, steps, margins and distances other than the page's are cases.
   No stations: the page's amounts are counts of dots, weights and layers, with no units. No link: the skip technique's slopes
   (0.8 to the 50th, 1 ± 0.02 to the 50th) and the fixed tangle's fading are not exact in a card; the teacher's softened shares
   need e to a fraction. */
//@nl
const W_r31comp3=(r,c)=>{ const o=[]; for(const [why,v] of c){ if(!v||!(v.p>0)||!(v.q>=1)||v.q>12||v.p>999||(r&&qe(v,r))||o.some(z=>qe(z[1],v))) continue; o.push([why,v]); } return o.slice(0,3); };
const G_r31comp3=v=>v&&v.p>0&&v.q>=1&&v.q<=12&&v.p<=999?v:null;
/* window: the output's width ⌊(n + 2p − k)/s⌋ + 1 */
const WN_r31comp3=[{k:3,b:1,s:1},{k:3,b:1,s:2},{k:5,b:2,s:1},{k:5,b:2,s:2},{k:3,b:0,s:1},{k:7,b:3,s:2},{k:3,b:0,s:2}];
nl('31·comp3.out',{cite:'the window technique',mk:()=>pick(WN_r31comp3),
  say:(p,x,nm)=>'a window '+p.k+' by '+p.k+' slides over a grid '+nm+' dots wide, '+(p.b?'with a border of '+p.b+' row'+(p.b===1?'':'s')+' of 0':'with no border')+' and a step of '+p.s+'; give how wide the output is',
  f:(x,p)=>{ const n=wh(x); return n&&n>=p.k&&n<=999?Q(Math.floor((n+2*p.b-p.k)/p.s)+1):null; },
  w:(x,p)=>{ const n=wh(x); if(!n) return []; const F=Math.floor; return W_r31comp3(Q(F((n+2*p.b-p.k)/p.s)+1),[['the border is left out',Q(F((n-p.k)/p.s)+1)],['the 1 for the first place is left off',Q(F((n+2*p.b-p.k)/p.s))],['the step is left out',Q(n+2*p.b-p.k+1)],['the border is put on one side only',Q(F((n+p.b-p.k)/p.s)+1)]]); },
  ln:(x,p,r)=>'⌊('+qs(x)+' + 2 · '+p.b+' − '+p.k+')/'+p.s+'⌋ + 1 = '+r});
/* window: k × k × colours in × outputs weights, plus one for each output */
nl('31·comp3.knobs',{cite:'the window technique',mk:()=>pick([{k:3,c:3},{k:3,c:1},{k:5,c:1},{k:5,c:3},{k:3,c:2}]),
  say:(p,x,nm)=>'a layer slides windows '+p.k+' by '+p.k+' over a picture with '+p.c+' colour'+(p.c===1?'':'s')+' and makes '+nm+' outputs; give how many knobs it holds, one more for each output',
  f:(x,p)=>{ const o=wh(x); return o&&o>=1?G_r31comp3(Q((p.k*p.k*p.c+1)*o)):null; },
  w:(x,p)=>{ const o=wh(x); return o?W_r31comp3(Q((p.k*p.k*p.c+1)*o),[['the one for each output is left out',Q(p.k*p.k*p.c*o)],['the colours are left out',Q((p.k*p.k+1)*o)],['the window’s side is not squared',Q((p.k*p.c+1)*o)],['one extra knob is added in all, not one for each output',Q(p.k*p.k*p.c*o+1)]]):[]; },
  ln:(x,p,r)=>p.k+' · '+p.k+' · '+p.c+' · '+qs(x)+' + '+qs(x)+' = '+r});
/* window: the view of layer L, each layer adding its window less one times the earlier steps; only the first layer may step 2 */
nl('31·comp3.view',{cite:'the window technique',mk:()=>pick([{k:3,s:1},{k:3,s:2},{k:5,s:1},{k:5,s:2}]),
  say:(p,x,nm)=>'a stack of '+nm+' layers slides windows '+p.k+' by '+p.k+', '+(p.s===1?'every layer with step 1':'the first layer with step 2 and the rest with step 1')+'; give how many dots wide the square is that one output of the last layer sees',
  f:(x,p)=>{ const L=wh(x); return L&&L>=1&&L<=60?G_r31comp3(Q(1+(p.k-1)+(L-1)*(p.k-1)*p.s)):null; },
  w:(x,p)=>{ const L=wh(x); return L?W_r31comp3(Q(1+(p.k-1)+(L-1)*(p.k-1)*p.s),[['the windows’ sides are added, not each less one',Q(L*p.k)],['the steps are left out',Q(1+L*(p.k-1))],['the first layer is widened by its own step too',Q(1+L*(p.k-1)*p.s)],['the 1 for the dot itself is left off',Q((p.k-1)+(L-1)*(p.k-1)*p.s)]]):[]; },
  ln:(x,p,r)=>'1 + '+(p.k-1)+' + ('+qs(x)+' − 1) · '+(p.k-1)+' · '+p.s+' = '+r});
/* twin: an unlike pair at distance d below the margin m costs (m − d)² */
nl('31·comp3.margin',{cite:'the twin technique',mk:()=>({m:pick([1,2,3,4,6,8])}),
  say:(p,x,nm)=>'twin machines place an unlike pair of photos '+nm+' apart, and the margin is '+p.m+'; give the cost of the pair, max(0, m − d)²',
  f:(x,p)=>x.p>0&&qlt(x,Q(p.m))?G_r31comp3(qm(qsub(Q(p.m),x),qsub(Q(p.m),x))):null,
  w:(x,p)=>W_r31comp3(qm(qsub(Q(p.m),x),qsub(Q(p.m),x)),[['the gap is not squared',qsub(Q(p.m),x)],['the like-pair cost d² is used',qm(x,x)],['the squares are taken apart, m² − d²',qsub(Q(p.m*p.m),qm(x,x))]]),
  ln:(x,p,r)=>'('+p.m+' − '+qs(x)+')² = '+r});
/* twin: the three-photo cost max(0, d(a,p) − d(a,u) + m) */
nl('31·comp3.three',{cite:'the twin technique',mk:()=>pick([{u:2,m:1},{u:3,m:1},{u:3,m:2},{u:4,m:2},{u:5,m:1}]),
  say:(p,x,nm)=>'twin machines place an anchor photo '+nm+' from a like photo and '+p.u+' from an unlike one, with margin '+p.m+'; give the three-photo cost, max(0, d(a,p) − d(a,u) + m)',
  f:(x,p)=>{ if(!(x.p>0)) return null; const r=qa(x,Q(p.m-p.u)); return r.p>0?G_r31comp3(r):null; },
  w:(x,p)=>W_r31comp3(qa(x,Q(p.m-p.u)),[['the margin is left out',qsub(x,Q(p.u))],['the two distances are swapped',qa(Q(p.u+p.m),qn(x))],['both distances are added',qa(x,Q(p.u+p.m))]]),
  ln:(x,p,r)=>qs(x)+' − '+p.u+' + '+p.m+' = '+r});
sd('31·comp3.vals','31·comp3','grid sizes, layer counts and distances',()=>pick([pick([8,16,28,32,64,100]),pick([2,3,4,5,6,10,16]),pick([Q(1,2),Q(1,4),Q(3,4),Q(2,5),Q(3,2)])]));
