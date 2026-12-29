/* 24·strc2 How Do Long Thin Members Bend, Buckle and Lean? (structural, rung 24). Techniques: equal-stress, level-ends, own-weight,
   working-stiffness, deep-bow, flattening, spring-bed, shear-sag, soft-spring, leaning.
   Numbers only from the page: the scale length σ/(ρg) (2 MPa over 26 kN a cubic metre); level ends when a² = L²/12; the tallest rod
   (7.84EI/q)^(1/3), growing as the radius to the 2/3; σ = σ_Eσ_y/(σ_E + σ_y); the deep-bow load above the bowing load by about A²/8;
   the sink Pβ/(2k) under a wheel; the shear share 1.2(E/G)(h/L)²; a built-in lean magnified by 1/(1 − Wh/K).
   Weights a cubic metre other than the page's, top stresses, bed stiffnesses (with EI = 4k, so β = 1/2 a metre), end angles, ratios
   and shares are made-up cases.
   No link: flattening's top at κ ≈ 0.49t/r² and soft-spring's tanh curve give no exact values; the tower's turning stiffness holds π. */
//@nl
const W_r24strc2=(r,c)=>{ const o=[]; for(const [why,v] of c){ if(!v||!(v.p>0)||!(v.q>=1)||v.q>12||v.p>999||(r&&qe(v,r))||o.some(z=>qe(z[1],v))) continue; o.push([why,v]); } return o.slice(0,3); };
const OK_r24strc2=v=>!!v&&v.p>0&&v.q>=1&&v.q<=12&&v.p<=999;
/* level-ends: the half-spacing a of the supports from a² = L²/12 */
nl('24·strc2.level',{cite:'the level-ends technique',mk:()=>({}),
  say:(p,x,nm)=>'a uniform bar '+nm+' units long rests on two supports placed alike either side of its middle, and its end faces stand upright when the half-spacing a has a² = L²/12; give a²',
  f:x=>{ if(!(x.p>0)) return null; const r=qd(qm(x,x),Q(12)); return OK_r24strc2(r)?r:null; },
  w:x=>W_r24strc2(qd(qm(x,x),Q(12)),[['the supports are put at the quarter points',qd(qm(x,x),Q(16))],['the length is not squared',qd(x,Q(12))],['the hanging part’s area L³/48 is used without the support’s',qd(qm(x,x),Q(48))],['the whole spacing is squared, not the half',qd(qm(x,x),Q(3))]]),
  ln:(x,p,r)=>'a² = '+qs(x)+'²/12 = '+r});
/* shear-sag: the shear sag as a percent of the bending sag, 120(E/G)(h/L)² */
nl('24·strc2.shear',{cite:'the shear-sag technique',mk:()=>pick([{h:2},{h:4},{h:5},{h:10}]),
  say:(p,x,nm)=>'a beam on two supports with a load at mid-span is 1/'+p.h+' as deep as its span, and its stiffness over its sliding stiffness, E/G, is '+nm+'; the shear sag is 1.2(E/G)(h/L)² of the bending sag: give it as a percent',
  f:(x,p)=>{ if(!(x.p>0)) return null; const r=qd(qm(x,Q(120)),Q(p.h*p.h)); return OK_r24strc2(r)?r:null; },
  w:(x,p)=>W_r24strc2(qd(qm(x,Q(120)),Q(p.h*p.h)),[['the depth over span is not squared',qd(qm(x,Q(120)),Q(p.h))],['E/G is turned over',qd(Q(120),qm(x,Q(p.h*p.h)))],['the 1.2 is left off',qd(qm(x,Q(100)),Q(p.h*p.h))],['the share is left as a share, not a percent',qd(qm(x,Q(6,5)),Q(p.h*p.h))]]),
  ln:(x,p,r)=>'120 · '+qs(x)+' · (1/'+p.h+')² = '+r});
/* leaning: Wh is 1/n of K, so a built-in lean is magnified by 1/(1 − 1/n) = n/(n − 1) */
nl('24·strc2.lean',{cite:'the leaning technique',mk:()=>({}),
  say:(p,x,nm)=>'a tower on soft ground has its weight times the height of its balance point at 1 part in '+nm+' of the ground’s turning stiffness; give by how many times a lean built into it is magnified',
  f:x=>{ const n=wh(x); return n&&n>=2&&n<=12?Q(n,n-1):null; },
  w:x=>{ const n=wh(x); return n?W_r24strc2(Q(n,n-1),[['the share is added once, 1 + Wh/K',Q(n+1,n)],['the sign is turned, 1/(1 + Wh/K)',Q(n,n+1)],['the share is turned over',Q(n)],['the lean is taken not to grow',Q(1)]]):[]; },
  ln:(x,p,r)=>'1/(1 − 1/'+qs(x)+') = '+r});
sd('24·strc2.counts','24·strc2','lengths, stiffness ratios and parts',()=>pick([2,3,4,5,6,8,10,12,16]));
//@st
const SI_r24strc2=v=>{ if(!v||!(v.p>0)||!(v.q>=1)) return false; for(const E of [9,6,3,0,-3,-6,-9]){ const k=1-E; let n=v.p, d=v.q; if(k>=0) n=n*Math.pow(10,k); else d=d*Math.pow(10,-k); if(n%d===0){ const t=n/d; if(t>=10&&t<10000) return true; } } return false; };
const OKs_r24strc2=v=>!!v&&v.p>0&&v.q>=1&&nice(v)&&SI_r24strc2(v);
const V_r24strc2=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!OKs_r24strc2(v)||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
/* equal-stress: megapascals allowed to the scale length σ/(ρg) in metres */
T('24·strc2.scale','24·strc2','megapascals','metres','the equal-stress technique',
  q=>{ const g=pk([20,25,40,50,80].filter(g=>qf(q.v)<=20&&OKs_r24strc2(qm(q.v,Q(1000,g))))); return g?{g}:null; },
  p=>'that is the stress a tower’s material is safe to, and the material weighs '+p.g+' kilonewtons a cubic metre; a tower pressed to that stress at every level grows its cross section by the factor e for each scale length σ/(ρg): find the scale length in metres',
  (p,x)=>qm(x,Q(1000,p.g)),
  (p,x)=>V_r24strc2(qm(x,Q(1000,p.g)),[[qd(x,Q(p.g)),'the megapascals are not turned into kilopascals'],[qm(x,Q(1000000,p.g)),'the megapascals are turned into pascals while the weight stays in kilonewtons'],[qm(x,Q(500,p.g)),'the length is halved']]));
/* own-weight: metres of the tallest rod to the tallest of the same steel k times the radius, k^(2/3) */
T('24·strc2.tall','24·strc2','metres','metres','the own-weight technique',
  q=>{ const o=pk([[Q(8),Q(4),Q(2)],[Q(27),Q(9),Q(3)],[Q(1,8),Q(1,4),Q(1,2)]].filter(([k,f])=>OKs_r24strc2(qm(q.v,f)))); return o?{k:o[0],f:o[1],c:o[2]}:null; },
  p=>'that is the tallest a solid round steel rod clamped at its foot can stand under its own weight, and L³ grows with EI/q, so the height grows as the radius to the power 2/3; a rod of the same steel has '+qs(p.k)+(p.k.p<p.k.q?' of':' times')+' the radius: find its tallest height in metres',
  (p,x)=>qm(x,p.f),
  (p,x)=>V_r24strc2(qm(x,p.f),[[qm(x,p.k),'the height is taken to grow as the radius'],[qm(x,p.c),'the cube root is taken but not squared'],[qm(x,qm(p.f,p.f)),'the radius is taken to the 4/3']]));
/* working-stiffness: the bowing stress at full stiffness to the stress where the metal gives, σ_Eσ_y/(σ_E + σ_y) */
T('24·strc2.tangent','24·strc2','megapascals','megapascals','the working-stiffness technique',
  (q,c)=>{ const y=pk([50,100,150,200,250,300,400,500,600,800].filter(y=>qf(q.v)<=2000&&OKs_r24strc2(qd(qm(q.v,Q(y)),qa(q.v,Q(y)))))); return y?{y}:null; },
  p=>'that is a post’s bowing stress π²E/λ² worked with the full stiffness; its metal’s stretch curve has a slope falling in a straight line from E to 0 as the stress rises to '+p.y+' megapascals, so it bows at σ_Eσ_y/(σ_E + σ_y): find that stress in megapascals',
  (p,x)=>qd(qm(x,Q(p.y)),qa(x,Q(p.y))),
  (p,x)=>V_r24strc2(qd(qm(x,Q(p.y)),qa(x,Q(p.y))),[[x,'the full stiffness is used'],[Q(p.y),'the top stress is taken as the bowing stress'],[qd(qa(x,Q(p.y)),Q(2)),'the two stresses are averaged'],[qd(qm(x,Q(p.y)),qa(x,Q(2*p.y))),'the top stress is counted twice below']]));
/* deep-bow: the bowing load to the load at end angle A, about (1 + A²/8) times */
T('24·strc2.deep','24·strc2','kilonewtons','kilonewtons','the deep-bow technique',
  q=>{ const o=pk([['one radian',Q(9,8),Q(17,16),Q(1,8)],['half a radian',Q(33,32),Q(65,64),Q(1,32)]].filter(([w,f])=>OKs_r24strc2(qm(q.v,f)))); return o?{w:o[0],f:o[1],h:o[2],s:o[3]}:null; },
  p=>'that is the load at which a thin strip first bows; pressed further, it bends far, to an end angle of '+p.w+', and a wide swing runs slow, so the load needed rises above the bowing load by about a share A²/8: find that load in kilonewtons',
  (p,x)=>qm(x,p.f),
  (p,x)=>V_r24strc2(qm(x,p.f),[[qm(x,p.h),'the share A²/16 of the length is used, not the load’s'],[qm(x,p.s),'only the rise is given'],[qm(x,qm(p.f,p.f)),'the share is counted twice over'],[x,'the load is taken not to rise']]));
/* spring-bed: kilonewtons on a wheel to millimetres of sink under it, Pβ/(2k) with β = 1/2 a metre */
T('24·strc2.bed','24·strc2','kilonewtons','millimetres','the spring-bed technique',
  q=>{ const k=pk([10,20,25,50].filter(k=>OKs_r24strc2(qd(q.v,Q(4*k))))); return k?{k}:null; },
  p=>'that is a wheel’s load on a long rail on a springy bed of stiffness '+p.k+' MN a metre for each metre, with EI = '+(4*p.k)+' MN m², so β = (k/4EI) to the power 1/4 = 1/2 a metre; the rail sinks Pβ/(2k) under the wheel: find the sink in millimetres',
  (p,x)=>qd(x,Q(4*p.k)),
  (p,x)=>V_r24strc2(qd(x,Q(4*p.k)),[[qd(x,Q(2*p.k)),'β is left out, or the load is not shared between the two sides'],[qd(x,Q(p.k)),'the spread length 1/β = 2 m is used for β'],[qd(x,Q(8*p.k)),'β is squared']]));
//@src
S('24·strc2.s_stone','24·strc2','megapascals','stone for a tower',()=>{ const n=pk([1,2,3,4,5]), w=pk(WHO); return {v:Q(n),story:w+' tests a stone for a tower at '+AT()+': it is safe to a pressure of '+n+' megapascal'+(n===1?'':'s')+'.'}; });
S('24·strc2.s_wheel','24·strc2','kilonewtons','a wheel on a rail',()=>{ const n=pk([50,80,100,120,200]), w=pk(WHO); return {v:Q(n),story:w+' weighs a wagon’s wheel load at '+AT()+': '+n+' kilonewtons on the rail.'}; });
S('24·strc2.s_alu','24·strc2','megapascals','a slender aluminium post',()=>{ const n=pk([150,200,300,600]), w=pk(WHO); return {v:Q(n),story:w+' works out at '+AT()+' the bowing stress π²E/λ² of a slender aluminium post with the full stiffness: '+n+' megapascals.'}; });
