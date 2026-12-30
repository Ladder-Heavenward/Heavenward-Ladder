/* 33·chem How Do Bands and Boundaries Form in a Mixture? (chemistry, rung 33). Techniques: drift-spread, ring, smooth-step,
   kept-amount, size-list, grow-scatter.
   Numbers from the page: bands at 10, 11.5, 13.2, 15.2 mm, each 1.15 times the last, x_{n+1} = (1 + p)x_n; the front at about
   1 mm per √min, so a band's time goes as the square of its place; a round grain shrinks as R² = R₀² − 2ε²t; wiggles grow at
   σ = k² − ε²k⁴ near an even mix; a size list falling by e per Gτ = 100 μm with τ = 30 min (G ≈ 3.3 μm a minute), the mass
   peaking at 3Gτ = 300 μm; an edge running at σ√(2 ln R). Ratios, steepness costs, stays and seed throws other than the page's
   are cases, and ln R is given as a case where it makes the root exact.
   No link: the drift-spread technique's speeds rest on kT/e = 0.0257 V and its voltages on logs that do not come out exact. */
//@nl
const G_r33chem=v=>v&&v.p>0&&v.q>=1&&v.q<=12&&v.p<=999?v:null;
const W_r33chem=(r,c)=>{ const o=[]; for(const [why,v] of c){ if(!G_r33chem(v)||(r&&qe(v,r))||o.some(z=>qe(z[1],v))) continue; o.push([why,v]); } return o.slice(0,3); };
/* ring: a band at place k·x appears k² times as late, spreading setting the only length */
nl('33·chem.when',{cite:'the ring technique',mk:()=>({k:pick([Q(5,4),Q(3,2),Q(2),Q(4,3)])}),
  say:(p,x,nm)=>'in a tube of gel a band of solid appeared '+nm+' minutes after the ammonia was poured on; give the minutes until the band '+qs(p.k)+' times as far from the top appears',
  f:(x,p)=>x.p>0?G_r33chem(qm(x,qm(p.k,p.k))):null,
  w:(x,p)=>W_r33chem(qm(x,qm(p.k,p.k)),[['the time is taken to grow in step with the place',qm(x,p.k)],['the time is taken to grow as the root of the place',qd(x,p.k)],['the ratio is added on, as if the bands were evenly spaced in time',qa(x,p.k)]]),
  ln:(x,p,r)=>'t goes as x²: '+qs(x)+' × ('+qs(p.k)+')² = '+r});
/* smooth-step: a round grain of radius R₀ is gone after R₀²/(2ε²) */
nl('33·chem.gone',{cite:'the smooth-step technique',mk:()=>({e:pick([Q(1),Q(2),Q(1,2),Q(4),Q(3)])}),
  say:(p,x,nm)=>'a round grain of radius '+nm+' μm sits inside a larger one, and its boundary moves in at ε²/R with ε² = '+qs(p.e)+' μm² an hour, so R² = R₀² − 2ε²t; give the hours until it is gone',
  f:(x,p)=>x.p>0?G_r33chem(qd(qm(x,x),qm(p.e,Q(2)))):null,
  w:(x,p)=>W_r33chem(qd(qm(x,x),qm(p.e,Q(2))),[['the 2 is left off',qd(qm(x,x),p.e)],['the radius is not squared, as if it shrank at a steady speed',qd(x,qm(p.e,Q(2)))],['the 2 is put on top',qd(qm(qm(x,x),Q(2)),p.e)]]),
  ln:(x,p,r)=>'t = R₀²/(2ε²) = '+qs(x)+'² ÷ (2 × '+qs(p.e)+') = '+r});
/* kept-amount: the growth rate of a wiggle of number k near an even mix, σ = k² − ε²k⁴ */
nl('33·chem.wiggle',{cite:'the kept-amount technique',mk:()=>({e:pick([Q(1,4),Q(1,9),Q(1,16),Q(1,2),Q(1,8)])}),
  say:(p,x,nm)=>'an even mix of two glasses sits on the hill between the wells, its steepness cost ε² = '+qs(p.e)+', and a wiggle of number k = '+nm+' is tried; give its growth rate σ = k² − ε²k⁴',
  f:(x,p)=>{ if(!(x.p>0)) return null; const k2=qm(x,x), s=qsub(k2,qm(p.e,qm(k2,k2))); return G_r33chem(s); },
  w:(x,p)=>{ const k2=qm(x,x), s=qsub(k2,qm(p.e,qm(k2,k2))); return W_r33chem(s,[['the steepness cost is left out',k2],['the steepness cost is added, not taken off',qa(k2,qm(p.e,qm(k2,k2)))],['the powers are halved, k − ε²k²',qsub(x,qm(p.e,k2))],['the flow is left out, as if the field slid downhill on its own: k² taken as 1 − ε²k²',qsub(Q(1),qm(p.e,k2))]]); },
  ln:(x,p,r)=>'σ = k² − ε²k⁴ = '+qs(qm(x,x))+' − '+qs(p.e)+' × '+qs(qm(qm(x,x),qm(x,x)))+' = '+r});
/* kept-amount: the fastest wiggle grows at σ = 1/(4ε²), at k² = 1/(2ε²) */
nl('33·chem.fastest',{cite:'the kept-amount technique',mk:()=>({}),
  say:(p,x,nm)=>'an even mix unmixes by flow down its pull, wiggles growing at σ = k² − ε²k⁴, with steepness cost ε² = '+nm+'; give the growth rate of the fastest wiggle',
  f:x=>x.p>0?G_r33chem(qd(Q(1),qm(x,Q(4)))):null,
  w:x=>W_r33chem(qd(Q(1),qm(x,Q(4))),[['the best k², 1/(2ε²), is given, not the rate',qd(Q(1),qm(x,Q(2)))],['the 4 is put on top',qd(Q(4),x)],['the cost is not turned over',qm(x,Q(1,4))]]),
  ln:(x,p,r)=>'best k² = 1/(2ε²): σ = 1/(4ε²) = 1 ÷ (4 × '+qs(x)+') = '+r});
/* size-list: the growth rate G from the width Gτ over which ln n falls by 1 and the stay τ */
nl('33·chem.grow',{cite:'the size-list technique',mk:()=>({t:pick([30,20,10,60,15])}),
  say:(p,x,nm)=>'in a steadily stirred tank where crystals stay '+p.t+' minutes on average, the log of the count per unit of width falls by 1 for every '+nm+' μm of width; give the growth rate in μm a minute',
  f:(x,p)=>x.p>0?G_r33chem(qd(x,Q(p.t))):null,
  w:(x,p)=>W_r33chem(qd(x,Q(p.t)),[['the width is multiplied by the stay',qm(x,Q(p.t))],['the stay is divided by the width',qd(Q(p.t),x)],['the width where the mass peaks, 3Gτ, is used for Gτ',qd(x,Q(3*p.t))]]),
  ln:(x,p,r)=>'G = Gτ ÷ τ = '+qs(x)+' ÷ '+p.t+' = '+r});
/* grow-scatter: the edge's speed σ√(2 ln R) for a bell throw */
nl('33·chem.pace',{cite:'the grow-scatter technique',mk:()=>pick([{L:Q(2),r:2},{L:Q(1,2),r:1},{L:Q(9,2),r:3},{L:Q(8),r:4}]),
  say:(p,x,nm)=>'each year every plant leaves R seedlings, with ln R = '+qs(p.L)+', and throws its seeds in a bell of spread '+nm+' m; give the steady speed of the patch’s edge, σ√(2 ln R), in metres a year',
  f:(x,p)=>x.p>0?G_r33chem(qm(x,Q(p.r))):null,
  w:(x,p)=>W_r33chem(qm(x,Q(p.r)),[['the root is not taken',qm(x,qm(Q(2),p.L))],['the 2 under the root is left out, σ ln R',qm(x,p.L)],['the spread alone is taken as the speed',x],['the root is taken of ln R alone and then doubled',qm(x,Q(2*p.r))]]),
  ln:(x,p,r)=>'c = σ√(2 ln R) = '+qs(x)+' × √'+qs(qm(Q(2),p.L))+' = '+r});
sd('33·chem.sizes','33·chem','band times, grain radii, wiggle numbers and spreads',()=>pick([pick([Q(100),Q(60),Q(4),Q(2),Q(1),Q(10)]),pick([Q(1),Q(2),Q(1,2),Q(3)]),pick([Q(100),Q(60),Q(120),Q(90)])]));
//@st
const SI_r33chem=v=>{ if(!v||!(v.p>0)||!(v.q>=1)||!isFinite(v.p/v.q)) return false; for(const E of [9,6,3,0,-3,-6,-9]){ const k=1-E; let n=v.p, d=v.q; if(k>=0) n=n*Math.pow(10,k); else d=d*Math.pow(10,-k); if(n%d===0){ const t=n/d; if(t>=10&&t<10000) return true; } } return false; };
const OK_r33chem=v=>!!v&&v.p>0&&v.q>=1&&nice(v)&&SI_r33chem(v);
const V_r33chem=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!OK_r33chem(v)||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
/* ring: a band's distance from the top to the next band's, (1 + p) times as far */
const NW_r33chem=(x,k)=>V_r33chem(qm(x,k),[[qd(x,k),'the ratio is divided, putting the next band nearer the top'],[qm(x,qsub_r33chem(k,Q(1))),'only the gap is given, not the distance'],[qm(x,qm(k,k)),'the ratio is used twice, skipping a band'],[qm(x,Q(2)),'the bands are taken as evenly spaced, each gap as long as the first band’s distance']]);
const qsub_r33chem=(a,b)=>qa(a,qm(b,Q(-1)));
T('33·chem.ring','33·chem','millimetres','millimetres','the ring technique',
  q=>{ if(!(q.v.p>0)||qf(q.v)>200) return null; const k=pk([Q(5,4),Q(6,5),Q(3,2),Q(4,3)].filter(k=>OK_r33chem(qm(q.v,k))&&NW_r33chem(q.v,k).length===3)); return k?{k}:null; },
  p=>'that is how far a band of solid stands below the top of a gel, rings forming behind a spreading front past a threshold of over-fullness, so the gap to the next band is a fixed share '+qs(qsub_r33chem(p.k,Q(1)))+' of the distance: find the next band’s distance from the top in millimetres',
  (p,x)=>qm(x,p.k),
  (p,x)=>NW_r33chem(x,p.k));
const MW_r33chem=x=>V_r33chem(qm(x,Q(3)),[[x,'most of the mass is taken to sit where most of the crystals are counted'],[qm(x,Q(2)),'the mass is taken to go as the square of the width'],[qd(x,Q(3)),'the 3 is divided, not multiplied'],[qm(x,Q(4)),'the power of the width is taken one too high']]);
/* size-list: Gτ, the width over which ln n falls by 1, to the width where the mass peaks, 3Gτ */
T('33·chem.mass','33·chem','micrometres','micrometres','the size-list technique',
  q=>{ const v=qm(q.v,Q(3)); return q.v.p>0&&OK_r33chem(v)&&qf(v)<=3000&&MW_r33chem(q.v).length===3?{}:null; },
  ()=>'that is the width over which the log of the crystal count per unit of width falls by 1 in a steadily stirred tank, Gτ; the mass at width L goes as L³e^(−L/(Gτ)), whose slope is zero at three times Gτ: find the width holding the most mass in micrometres',
  (p,x)=>qm(x,Q(3)),
  (p,x)=>MW_r33chem(x));
//@src
S('33·chem.s_band','33·chem','millimetres','a band in a gel tube',()=>{ const n=pk([8,10,12,16,20,24]), w=pk(WHO); return {v:Q(n),story:w+' pours ammonia onto a gel of magnesium chloride at '+AT()+': days later the first white band stands '+n+' mm below the top.'}; });
S('33·chem.s_sieve','33·chem','micrometres','crystals sieved from a tank',()=>{ const n=pk([50,80,100,120,150]), w=pk(WHO); return {v:Q(n),story:w+' sieves crystals from a stirred tank at '+AT()+': the log of the count falls by 1 every '+n+' micrometres of width.'}; });
