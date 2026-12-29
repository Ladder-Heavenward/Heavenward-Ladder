/* 23·cvl2 How Hard Does Soil Push on a Wall? (civil engineering, rung 23). Techniques: give-way, hardest-wedge, wall, bearing, held-cut,
   spreading, counted-cells, slices, sliding-block, blow-count, vane, driving. Numbers only from the page: φ = 30°, K_a = 1/3, K_p = 3;
   the hardest wedge at 45° + φ/2; toe pressure V/B(1 + 6e/B), e = B/6 doubling it; sand 18 kN a cubic metre, N_q = 22.5; strip hold
   twice width times length times grain push times grip ratio; spread one across for two down, Q/((B + z)(L + z)); 200 cells, each a
   two hundredth of q; blow counts scaled to 60 per cent and by √(100/σ′); the cone factor 15; a drop hammer’s 25 mm in R = Wh/(s + c).
   Strip sizes, the grip ratio 1/2, hammer shares, grain pushes 25 and 400 kPa, cone depths and sets are made-up cases.
   No link: the slices technique sums a table of slices, not one amount; the sliding block runs on 9.81 m/s², whose slips come in
   hundredths beyond twelfths; the vane's π D²(H/2 + D/6), the nail's π and the sheet wall's cube root of 1/9 are not exact. */
//@nl
const W_r23cvl2=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isInteger(v)&&v>0?Q(v):null):v; if(!q||!(q.p>0)||!(q.q>=1)||q.p>999||q.q>12||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
/* hardest-wedge: the cut that pushes hardest on a smooth upright wall lies at 45° + φ/2 to the level */
nl('23·cvl2.wedge',{cite:'the hardest-wedge technique',mk:()=>({}),
  say:(p,x,nm)=>'dry soil with a grip angle of '+nm+' degrees stands behind a smooth upright wall under level ground; give the angle to the level, in degrees, of the flat cut whose wedge pushes hardest',
  f:x=>{ const n=wh(x); return n&&n>=20&&n<=44?qa(Q(45),Q(n,2)):null; },
  w:x=>W_r23cvl2(qa(Q(45),qm(x,Q(1,2))),[['the half is taken off, the cut for soil pushed into',qsub(Q(45),qm(x,Q(1,2)))],['the whole grip angle is added',qa(Q(45),x)],['the cut is put square to the grip line',qsub(Q(90),x)]]),
  ln:(x,p,r)=>'θ = 45° + φ/2 = 45 + '+qs(x)+'/2 = '+r});
/* wall: the pressure at the toe of a base of width B whose push lands e from the middle */
nl('23·cvl2.toe',{cite:'the wall technique',mk:()=>pick([{B:Q(3,2),e:Q(1,4),k:Q(1)},{B:Q(2),e:Q(1,6),k:Q(1,2)},{B:Q(3),e:Q(1,4),k:Q(1,2)},{B:Q(2),e:Q(1,3),k:Q(1)},{B:Q(3),e:Q(1,2),k:Q(1)}]),
  say:(p,x,nm)=>'a wall presses down '+nm+' kN for each metre of its length on a base '+qs(p.B)+' m wide, and its push lands '+qs(p.e)+' m from the middle of the base, toward the toe; the pressure under it is V/B × (1 ± 6e/B): give the pressure at the toe in kPa',
  f:(x,p)=>qpos(x)?qm(qd(x,p.B),qa(Q(1),p.k)):null,
  w:(x,p)=>W_r23cvl2(qm(qd(x,p.B),qa(Q(1),p.k)),[['the pressure is taken as even, V/B',qd(x,p.B)],['the heel’s sign is used at the toe',qm(qd(x,p.B),qsub(Q(1),p.k))],['the 6 is left out of 6e/B',qm(qd(x,p.B),qa(Q(1),qd(p.e,p.B)))]]),
  ln:(x,p,r)=>'q = '+qs(x)+'/'+qs(p.B)+' × (1 + 6 × '+qs(p.e)+'/'+qs(p.B)+') = '+r});
/* blow-count: a count scaled to the standard hammer share of 60 per cent */
nl('23·cvl2.n60',{cite:'the blow-count technique',mk:()=>({E:pick([45,50,72,75,90])}),
  say:(p,x,nm)=>'a blow count is '+nm+' blows for the 300 mm after seating, with a hammer that passes '+p.E+' per cent of its fall to the rods; give the count scaled to the standard 60 per cent',
  f:(x,p)=>{ const n=wh(x); return n&&n>=2&&n<=80?Q(n*p.E,60):null; },
  w:(x,p)=>W_r23cvl2(qm(x,Q(p.E,60)),[['the share is put the wrong way up',qm(x,Q(60,p.E))],['the count is compared raw',x],['the count is scaled to 100 per cent, not 60',qm(x,Q(p.E,100))]]),
  ln:(x,p,r)=>'N₆₀ = '+qs(x)+' × '+p.E+'/60 = '+r});
/* blow-count: the depth scaling by the square root of 100 kPa over the grain push there */
nl('23·cvl2.n160',{cite:'the blow-count technique',mk:()=>pick([{s:25,k:Q(2)},{s:400,k:Q(1,2)}]),
  say:(p,x,nm)=>'a blow count already scaled to the standard hammer is '+nm+', taken where the grain push is '+p.s+' kPa; scale it by the square root of 100 kPa over that grain push: give the scaled count',
  f:(x,p)=>qpos(x)?qm(x,p.k):null,
  w:(x,p)=>W_r23cvl2(qm(x,p.k),[['the square root is left out',qm(x,Q(100,p.s))],['the ratio is put the wrong way up',qd(x,p.k)],['the count is left unscaled for depth',x]]),
  ln:(x,p,r)=>qs(x)+' × √(100/'+p.s+') = '+qs(x)+' × '+qs(p.k)+' = '+r});
sd('23·cvl2.counts','23·cvl2','blow counts, grip angles and wall weights',()=>pick([pick([8,10,12,15,20,24,30,40]),pick([24,26,28,30,32,34,36,40]),pick([60,90,108,120,150,180])]));
//@st
const SI_r23cvl2=v=>{ if(!v||!(v.p>0)||!(v.q>=1)) return false; for(const E of [9,6,3,0,-3,-6,-9]){ const k=1-E; let n=v.p, d=v.q; if(k>=0) n=n*Math.pow(10,k); else d=d*Math.pow(10,-k); if(n%d===0){ const t=n/d; if(t>=10&&t<10000) return true; } } return false; };
const OK_r23cvl2=v=>!!v&&v.p>0&&v.q>=1&&nice(v)&&SI_r23cvl2(v);
const V_r23cvl2=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!OK_r23cvl2(v)||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
const SB_r23cvl2=(a,b)=>qa(a,qn(b));
/* give-way: the downward grain push to the sideways push, K_a = 1/3 when the wall gives a little, K_p = 3 when pushed into the soil */
T('23·cvl2.giveway','23·cvl2','kilopascals','kilopascals','the give-way technique',
  (q,c)=>{ const m=pk([[Q(1,3),'the wall gives a little, so the soil is let go','give-way factor K_a = (1 − sin φ)/(1 + sin φ) = 1/3'],[Q(3),'the wall is pushed into the soil','push-back factor K_p = (1 + sin φ)/(1 − sin φ) = 3']].filter(m=>OK_r23cvl2(qm(q.v,m[0])))); return m?{k:m[0],how:m[1],fac:m[2]}:null; },
  p=>'that is the downward grain push at a depth behind a wall, in dry sand with a grip angle of 30°; '+p.how+', and the '+p.fac+': find the sideways push there in kilopascals',
  (p,x)=>qm(x,p.k),
  (p,x)=>V_r23cvl2(qm(x,p.k),[[qd(x,p.k),'the factor is put the wrong way up'],[x,'the sideways push is taken equal to the downward push'],[qm(x,Q(1,2)),'the wall at rest, 1 − sin φ, is used']]));
/* bearing: the depth of a footing in sand to the soil-beside part of what it can bear, γ D N_q = 18 × 22.5 a metre */
T('23·cvl2.beside','23·cvl2','metres','kilopascals','the bearing technique',
  q=>qf(q.v)>=1/4&&qf(q.v)<=3&&OK_r23cvl2(qm(q.v,Q(405)))?{}:null,
  ()=>'that is how deep a long footing sits in dry sand weighing 18 kN a cubic metre, grip angle 30°, for which the table gives N_q = 22.5; the weight of soil beside it to its depth, times N_q, is one part of the pressure it can bear: find that part in kilopascals',
  (p,x)=>qm(x,Q(405)),
  (p,x)=>V_r23cvl2(qm(x,Q(405)),[[qm(x,Q(18)),'the factor N_q is left out'],[qm(x,Q(405,2)),'the half from the width term is put in this term too'],[qm(x,Q(135)),'the allowed third is taken already']]));
/* held-cut: the grain push on a flat strip to its hold, twice its width times its length beyond the slip times the grip ratio 1/2 */
T('23·cvl2.strip','23·cvl2','kilopascals','kilonewtons','the held-cut technique',
  q=>{ const L=pk([2,3,4,5,6].filter(L=>OK_r23cvl2(qm(q.v,Q(L,10))))); return L?{L}:null; },
  p=>'that is the downward grain push on a flat strip laid in soil built up in layers; the strip is 0.1 m wide and reaches '+p.L+' m beyond the slip surface, grips on both faces, and the grip ratio of strip on soil is 1/2 in this case: find its hold in kilonewtons',
  (p,x)=>qm(x,Q(p.L,10)),
  (p,x)=>V_r23cvl2(qm(x,Q(p.L,10)),[[qm(x,Q(p.L,20)),'only one face is counted'],[qm(x,Q(p.L,5)),'the grip ratio is left out'],[qm(x,Q(1,10)),'the length beyond the slip is left out']]));
/* spreading: a square footing's load to the push it adds at depth z, Q/((B + z)²) by one across for two down */
T('23·cvl2.spread','23·cvl2','kilonewtons','kilopascals','the spreading technique',
  q=>{ const c=pk([[1,1],[1,2],[2,1],[2,2],[2,4],[1,3],[2,3],[3,3]].filter(([B,z])=>qf(q.v)<=5000&&OK_r23cvl2(qd(q.v,Q((B+z)*(B+z)))))); return c?{B:c[0],z:c[1]}:null; },
  p=>'that is the load on a square footing '+p.B+' m by '+p.B+' m; spread one across for every two down, on each side, it covers a square of side B + z at depth z: find the push it adds '+p.z+' m down, in kilopascals',
  (p,x)=>qd(x,Q((p.B+p.z)*(p.B+p.z))),
  (p,x)=>V_r23cvl2(qd(x,Q((p.B+p.z)*(p.B+p.z))),[[qd(x,Q(p.B*p.B)),'the load is not spread: the footing’s own pressure'],[qd(x,Q((p.B+2*p.z)*(p.B+2*p.z))),'the spread is taken as one across for one down'],[qd(x,Q(p.B+p.z)),'the side is not squared']]));
/* counted-cells: a footing's pressure to the push under a point, cells covered times a two hundredth */
T('23·cvl2.cells','23·cvl2','kilopascals','kilopascals','the counted-cells technique',
  q=>{ const n=pk([10,20,24,30,40,46,50,60,80].filter(n=>OK_r23cvl2(qm(q.v,Q(n,200))))); return n?{n}:null; },
  p=>'that is the pressure under a footing drawn on a chart of 200 equal cells, to a scale on which the depth wanted is the chart’s unit; it covers '+p.n+' cells over the point, and each cell adds a two hundredth of the pressure: find the push there in kilopascals',
  (p,x)=>qm(x,Q(p.n,200)),
  (p,x)=>V_r23cvl2(qm(x,Q(p.n,200)),[[qm(x,Q(p.n,100)),'each cell is taken as a hundredth'],[qm(x,Q(200-p.n,200)),'the cells left uncovered are counted'],[qm(x,Q(p.n,20)),'each cell is taken as a tenth, the share of a ring']]));
/* blow-count: a cone's resistance in clay to its stickiness, (q_c − σ_v)/15 */
T('23·cvl2.cone','23·cvl2','kilopascals','kilopascals','the blow-count technique',
  q=>{ const s=pk([50,100,150,200].filter(s=>qf(q.v)>s+100&&qf(q.v)<=6000&&OK_r23cvl2(qd(SB_r23cvl2(q.v,Q(s)),Q(15))))); return s?{s}:null; },
  p=>'that is the steady resistance of a cone pushed into clay, where the total downward push of the soil above is '+p.s+' kilopascals; take that push off and divide by the cone factor, 15: find the clay’s stickiness in kilopascals',
  (p,x)=>qd(SB_r23cvl2(x,Q(p.s)),Q(15)),
  (p,x)=>V_r23cvl2(qd(SB_r23cvl2(x,Q(p.s)),Q(15)),[[qd(x,Q(15)),'the push of the soil above is not taken off'],[SB_r23cvl2(x,Q(p.s)),'the cone factor is left out'],[qd(qa(x,Q(p.s)),Q(15)),'the push of the soil above is added']]),{par:1});
/* driving: a blow's energy to the pile's resistance, R = Wh/(s + c), c = 25 mm for a drop hammer */
T('23·cvl2.drive','23·cvl2','kilojoules','kilonewtons','the driving technique',
  q=>{ const s=pk([5,10,15,25].filter(s=>OK_r23cvl2(qd(qm(q.v,Q(1000)),Q(s+25))))); return s?{s}:null; },
  p=>'that is the energy one blow of a drop hammer brings a pile, its weight times its fall; each blow near the end drives the pile '+p.s+' mm, and the formula adds 25 mm to the set for energy lost: find the pile’s resistance in kilonewtons',
  (p,x)=>qd(qm(x,Q(1000)),Q(p.s+25)),
  (p,x)=>V_r23cvl2(qd(qm(x,Q(1000)),Q(p.s+25)),[[qd(qm(x,Q(1000)),Q(p.s)),'the length for lost energy is left out'],[qd(qm(x,Q(1000)),Q(6*(p.s+25))),'the safe load, a sixth, is given'],[qd(x,Q(p.s+25)),'the set is left in millimetres']]));
//@src
S('23·cvl2.s_footing','23·cvl2','kilonewtons','a square footing’s load',()=>{ const n=pk([400,800,900,1600,1800,3600]), w=pk(WHO); return {v:Q(n),story:w+' sums the load a square footing carries at '+AT()+': '+n.toLocaleString('en-US')+' kilonewtons.'}; });
S('23·cvl2.s_cone','23·cvl2','kilopascals','a cone test',()=>{ const n=pk([800,1200,1550,2000,2600]), w=pk(WHO); return {v:Q(n),story:w+' pushes a cone steadily into clay at '+AT()+' and reads its resistance: '+n.toLocaleString('en-US')+' kilopascals.'}; });
S('23·cvl2.s_hammer','23·cvl2','kilojoules','a drop hammer’s blow',()=>{ const n=pk([15,20,30,45,60]), w=pk(WHO); return {v:Q(n),story:w+' works out the energy of one blow of a drop hammer driving piles at '+AT()+': '+n+' kilojoules.'}; });
