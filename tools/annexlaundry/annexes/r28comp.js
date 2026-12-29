/* 28·comp How Does a Search Find the Bottom Without Slopes? (computing, rung 28). Techniques: golden-share, test-landscape,
   curve-following, fine-one-way.
   Numbers from the page: a dip bracket from 60 to 80 cm; tries at the thirds keep two thirds and need two new tries a step; the
   parabola step x = b − ½N/D through rides at 68, 72 and 76 cm taking 190, 182 and 186 seconds, next ride 72 + 2/3; the valley's
   stretches (largest about 1001.6, smallest about 0.4), the step kept below 2 over the larger stretch and the gap closing by
   (λ₁ − λ₂)/(λ₁ + λ₂) a step; the arch x³ − x + λ = 0, so the push holding height x is x − x³ (arches x³ − cx + λ = 0 with c = 4, 9, 16 are made-up cases); levels of 1, 3, 5, 9 points, a
   fine-one-way grid in two inputs adding the grids whose levels sum to L + 1 and taking away those summing to L (29 points for 2
   inputs against a full grid of 81). Other widths, stretches, heights and third ride times are made-up cases.
   No exact link for the golden share itself: its factor 0.618 is (√5 − 1)/2, not a fraction, so the bracket is shrunk here by thirds. */
//@nl
const W_r28comp=(r,c)=>{ const o=[]; for(const [why,v] of c){ if(!v||!(v.p>0)||!(v.q>=1)||v.q>12||v.p>999||(r&&qe(v,r))||o.some(z=>qe(z[1],v))) continue; o.push([why,v]); } return o.slice(0,3); };
const G_r28comp=v=>v&&v.p>0&&v.q>=1&&v.q<=12&&v.p<=999?v:null;
const P_r28comp=L=>L===1?1:Math.pow(2,L-1)+1;
const M_r28comp=L=>L===1?1:L===2?2:Math.pow(2,L-2);
/* golden-share, by thirds: each step drops a third of the bracket */
nl('28·comp.thirds',{cite:'the golden-share technique',mk:()=>({n:pick([1,2,3])}),
  say:(p,x,nm)=>'a dip bracket is '+nm+' cm wide, and each step tries the two points at its thirds and drops the third beyond the worse try; give the width after '+p.n+' step'+(p.n===1?'':'s')+', in cm',
  f:(x,p)=>x.p>0?G_r28comp(qm(x,qpow(Q(2,3),p.n))):null,
  w:(x,p)=>W_r28comp(qm(x,qpow(Q(2,3),p.n)),[['the third kept is taken, not the two thirds',qm(x,qpow(Q(1,3),p.n))],['a third of the first width is taken off at every step',p.n<3?qm(x,Q(3-p.n,3)):null],['the golden share is used for every step but read as a half',qm(x,qpow(Q(1,2),p.n))],['one step too few is counted',p.n>1?qm(x,qpow(Q(2,3),p.n-1)):null]]),
  ln:(x,p,r)=>qs(x)+' × (2/3)'+(p.n===1?'':p.n===2?'²':'³')+' = '+r});
/* golden-share: thirds cost two new tries a step, the golden share one */
nl('28·comp.tries',{cite:'the golden-share technique',mk:()=>({}),
  say:(p,x,nm)=>'a bracket is shrunk by '+nm+' steps of trying at the thirds; give how many new tries the steps cost, none of the old ones reused',
  f:x=>{ const n=wh(x); return n&&n>=1&&n<=99?Q(2*n):null; },
  w:x=>{ const n=wh(x); return n?W_r28comp(Q(2*n),[['one try a step is counted, as the golden share costs after the first',Q(n)],['the golden share’s count is used: two to start, then one a step',Q(n+1)],['three tries a step are counted, one at each third and one at the middle',Q(3*n)]]):[]; },
  ln:(x,p,r)=>'2 new tries × '+qs(x)+' steps = '+r});
/* golden-share, the parabola step: rides at 68, 72 and 76 cm taking 190, 182 and f seconds, x = b − ½N/D */
nl('28·comp.parab',{cite:'the golden-share technique',mk:()=>({}),
  say:(p,x,nm)=>'rides at saddle heights 68, 72 and 76 cm took 190 seconds, 182 seconds, and '+nm+' seconds more than 182; pass a parabola through the three and give the height of its lowest point, x = b − ½N/D, in cm',
  f:x=>{ const d=wh(x); return d&&d>=1&&d<=18?G_r28comp(qsub(Q(72),qd(Q(2*(d-8)),Q(d+8)))):null; },
  w:x=>{ const d=wh(x); return d?W_r28comp(qsub(Q(72),qd(Q(2*(d-8)),Q(d+8))),[['the ½ is left off',qsub(Q(72),qd(Q(4*(d-8)),Q(d+8)))],['the sign of N/D is flipped',qa(Q(72),qd(Q(2*(d-8)),Q(d+8)))],['the lowest of the three tries is taken as the bottom',Q(72)]]):[]; },
  ln:(x,p,r)=>{ const d=wh(x), m=v=>String(v).replace('-','−'); return 'N = 16 · ('+m(-d)+') − 16 · (−8) = '+m(128-16*d)+', D = 4 · ('+m(-d)+') − 4 · 8 = '+m(-4*d-32)+', x = 72 − ½ · ('+m(128-16*d)+') ÷ ('+m(-4*d-32)+') = '+r; }});
/* test-landscape: the best steady step closes the gap along a valley by (λ₁ − λ₂)/(λ₁ + λ₂) a step */
nl('28·comp.factor',{cite:'the test-landscape technique',mk:()=>({k:pick([1,2,4])}),
  say:(p,x,nm)=>'at the bottom of a valley the grid of second slopes stretches '+nm+' times one way and '+(p.k===1?'once':p.k+' times')+' the other; give the factor by which the best fixed step closes the gap each step, the difference of the stretches over their sum',
  f:(x,p)=>qlt(Q(p.k),x)?G_r28comp(qd(qsub(x,Q(p.k)),qa(x,Q(p.k)))):null,
  w:(x,p)=>W_r28comp(qd(qsub(x,Q(p.k)),qa(x,Q(p.k))),[['the ratio of the small stretch to the large is taken',qd(Q(p.k),x)],['the difference is shared over the larger stretch, not the sum',qd(qsub(x,Q(p.k)),x)],['the largest safe step, 2 over the larger stretch, is given',qd(Q(2),x)]]),
  ln:(x,p,r)=>'('+qs(x)+' − '+p.k+') ÷ ('+qs(x)+' + '+p.k+') = '+r});
/* test-landscape: a fixed step must stay below 2 over the larger stretch */
nl('28·comp.step',{cite:'the test-landscape technique',mk:()=>({}),
  say:(p,x,nm)=>'the larger stretch of a landscape’s grid of second slopes is '+nm+'; give the size a downhill walker’s fixed step must stay below, or the walk runs away',
  f:x=>x.p>0?G_r28comp(qd(Q(2),x)):null,
  w:x=>W_r28comp(qd(Q(2),x),[['the 2 is left out',qd(Q(1),x)],['the stretch is multiplied by 2, not divided into it',qm(Q(2),x)],['the stretch is halved',qd(x,Q(2))]]),
  ln:(x,p,r)=>'2 ÷ '+qs(x)+' = '+r});
/* curve-following: on the arch x³ − x + λ = 0 the push that holds the middle at height x is x − x³ */
nl('28·comp.push',{cite:'the curve-following technique',mk:()=>({c:pick([1,4,9,16])}),
  say:(p,x,nm)=>'the middle of a pressed card arch and the push λ obey x³ − '+(p.c===1?'':p.c)+'x + λ = 0; give the push that holds the middle at height '+nm+', on the rising part of the curve below the fold',
  f:(x,p)=>x.p>0&&qlt(qm(Q(3),qm(x,x)),Q(p.c))?G_r28comp(qsub(qm(Q(p.c),x),qpow(x,3))):null,
  w:(x,p)=>W_r28comp(qsub(qm(Q(p.c),x),qpow(x,3)),[['the height is squared, not cubed',qlt(qm(x,x),qm(Q(p.c),x))?qsub(qm(Q(p.c),x),qm(x,x)):null],['the cube alone is given',qpow(x,3)],['the slope of F in x, 3x² − '+p.c+', is given in its size',qsub(Q(p.c),qm(Q(3),qm(x,x)))],['the term in x is given alone',qm(Q(p.c),x)]]),
  ln:(x,p,r)=>'λ = '+(p.c===1?'':p.c+' · ')+qs(x)+' − ('+qs(x)+')³ = '+r});
/* fine-one-way: a level of points along one input, 1 at level 1 then 3, 5, 9, each holding the last */
nl('28·comp.level',{cite:'the fine-one-way technique',mk:()=>({}),
  say:(p,x,nm)=>'levels of points along one input hold 1 middle point at level 1, then 3, 5, 9 points, each level holding the last and adding a point between each pair; give the points at level '+nm,
  f:x=>{ const L=wh(x); return L&&L>=2&&L<=9?Q(P_r28comp(L)):null; },
  w:x=>{ const L=wh(x); return L?W_r28comp(Q(P_r28comp(L)),[['the level is doubled less one',Q(2*L-1)],['the end points are left out',Q(Math.pow(2,L-1)-1)],['the points are doubled at each level, from 1',Q(Math.pow(2,L-1))],['the level after is given',Q(P_r28comp(L+1))]]):[]; },
  ln:(x,p,r)=>'2^('+qs(x)+' − 1) + 1 = '+r});
/* fine-one-way: points in two inputs at level L, each pair of levels adding its new points while the levels sum to at most L + 1 */
nl('28·comp.sparse',{cite:'the fine-one-way technique',mk:()=>({}),
  say:(p,x,nm)=>'a grid in two inputs is made fine one way at a time: the grids whose levels sum to '+nm+' + 1 are added and those summing to '+nm+' taken away, with levels of 1, 3, 5, 9 points; give how many points it uses',
  f:x=>{ const L=wh(x); if(!L||L<2||L>7) return null; let s=0; for(let i=1;i<=L;i++) for(let j=1;i+j<=L+1;j++) s+=M_r28comp(i)*M_r28comp(j); return G_r28comp(Q(s)); },
  w:x=>{ const L=wh(x); if(!L) return []; let s=0, d=0; for(let i=1;i<=L;i++) for(let j=1;i+j<=L+1;j++) s+=M_r28comp(i)*M_r28comp(j); for(let i=1;i<=L;i++) d+=P_r28comp(i)*P_r28comp(L+1-i);
    return W_r28comp(Q(s),[['the full grid at the finest level is counted',Q(P_r28comp(L)*P_r28comp(L))],['the added grids are counted point by point, shared points again and again',Q(d)],['only the two lines of finest points through the middle are counted',Q(2*P_r28comp(L)-1)]]); },
  ln:(x,p,r)=>'new points 1, 2, 2, 4, … a level; adding the products for every pair of levels summing to at most '+qs(x)+' + 1 gives '+r});
sd('28·comp.counts','28·comp','widths, steps, levels and stretches',()=>pick([Q(20),Q(18),Q(27),Q(3),Q(4),Q(5),Q(186),Q(190),Q(9),Q(1,2),Q(1,3),Q(2,3),Q(10)]));
//@st
const SI_r28comp=v=>{ if(!v||!(v.p>0)||!(v.q>=1)) return false; for(const E of [9,6,3,0,-3,-6,-9]){ const k=1-E; let n=v.p, d=v.q; if(k>=0) n=n*Math.pow(10,k); else d=d*Math.pow(10,-k); if(n%d===0){ const t=n/d; if(t>=10&&t<10000) return true; } } return false; };
const OK_r28comp=v=>!!v&&v.p>0&&v.q>=1&&nice(v)&&SI_r28comp(v)&&v.p/v.q<=99999;
const V_r28comp=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!OK_r28comp(v)||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
/* golden-share, by thirds: centimetres of bracket to centimetres after n steps, × (2/3)ⁿ */
const WT_r28comp=(p,x)=>{ const k=p.n===1?Q(2,3):Q(4,9); return V_r28comp(qm(x,k),[[qm(x,p.n===1?Q(1,3):Q(1,9)),'the third kept is taken, not the two thirds'],[qm(x,p.n===1?Q(1,2):Q(1,4)),'the bracket is taken to halve each step'],[p.n===1?qm(x,Q(4,9)):qm(x,Q(1,3)),p.n===1?'two steps are counted, not one':'a third of the first width is taken off each step'],[qm(x,Q(2,3)),'only one step is counted']]); };
T('28·comp.bracket','28·comp','centimetres','centimetres','the golden-share technique',
  q=>{ if(!(q.v.p>0)) return null; const n=pk([1,2].filter(n=>OK_r28comp(qm(q.v,n===1?Q(2,3):Q(4,9)))&&WT_r28comp({n},q.v).length===3)); return n?{n}:null; },
  p=>'that is the width of a dip bracket inside which a ride time falls and then rises; each step tries the two heights at the thirds and drops the third beyond the slower try: find the width after '+(p.n===1?'one step':'two steps')+', in centimetres',
  (p,x)=>qm(x,p.n===1?Q(2,3):Q(4,9)),
  (p,x)=>WT_r28comp(p,x));
//@src
S('28·comp.s_bracket','28·comp','centimetres','a bracket of saddle heights',()=>{ const n=pk([9,18,27,36,45,90]), w=pk(WHO); return {v:Q(n),story:w+' knows the best saddle height for a hill near '+AT()+' lies in a bracket '+n+' cm wide.'}; });
