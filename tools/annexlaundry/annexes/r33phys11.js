/* 33·phys11 How Do You Map the Space Around a Black Hole? (relativity, rung 33). Techniques: rain, last-circle, whole-map,
   squeezed-map, split-horizon, heavy-star. Numbers only from the page: ten suns give r_s = 29.5 km (2.95 km a sun; 1.4 suns 4.1 km);
   the rain flow β = √(r_s/r); the last steady circle 6GM/c² = 3r_s, light’s ring 3GM/c² = (3/2)r_s; horizons r± = ½(r_s ± √(r_s² − 4a²)),
   merging at a = r_s/2; the swept region reaches r_s at the equator; no fluid ball stands inside (9/8)r_s.
   Spin lengths of 3/10, 2/5 and 1/2 of r_s are made-up cases chosen so the root comes out exact.
   No link: whole-map (r* and the stretched labels need logs and exponentials of r/r_s that are not exact), squeezed-map (inverse
   tangents and a table of yes and no, nothing to count), the 5.7% and 29% energy shares (roots that are not exact). */
//@nl
const W_r33phys11=(r,c)=>{ const o=[]; for(const [why,v] of c){ if(!v||!(v.p>0)||!(v.q>=1)||v.q>12||v.p>999||(r&&qe(v,r))||o.some(z=>qe(z[1],v))) continue; o.push([why,v]); } return o.slice(0,3); };
const RT_r33phys11=n=>{ if(!(n>=0)||!Number.isInteger(n)) return null; const s=Math.round(Math.sqrt(n)); return s*s===n?s:null; };
const SQ_r33phys11=x=>{ if(!x||!(x.p>0)) return null; const a=RT_r33phys11(x.p), b=RT_r33phys11(x.q); return a&&b?Q(a,b):null; };
/* rain: space flows in at β = √(r_s/r) of the speed of light, r given in r_s */
nl('33·phys11.flow',{cite:'the rain technique',mk:()=>({}),
  say:(p,x,nm)=>'a place outside a black hole lies '+nm+' times r_s from its centre; on the rain clocks’ slices space flows inward there at β = √(r_s/r) of the speed of light: give β',
  f:x=>{ if(!(x.p>0)||x.p<=x.q) return null; const s=SQ_r33phys11(x); return s?qi(s):null; },
  w:x=>{ const s=SQ_r33phys11(x); if(!s) return []; return W_r33phys11(qi(s),[['the root is left off',qi(x)],['the time part 1 − r_s/r is given',qa(Q(1),qn(qi(x)))],['the root is taken of r/r_s, not of r_s/r',s],['the flow is halved, as if light ran at half its speed',qi(qm(s,Q(2)))]]); },
  ln:(x,p,r)=>'β = √(1/'+qs(x)+') = '+r});
/* split-horizon: the outer horizon as a share of r_s, for a spin length that is a share s of r_s */
nl('33·phys11.split',{cite:'the split-horizon technique',mk:()=>pick([{a:Q(3,10),r:Q(4,5)},{a:Q(2,5),r:Q(3,5)}]),
  say:(p,x,nm)=>'a spinning hole has r_s = '+nm+' km and a spin length a = '+qs(p.a)+' of r_s; its horizons are where r² − r_s r + a² = 0: give the outer one, r₊, in km',
  f:(x,p)=>x.p>0?qm(x,qm(Q(1,2),qa(Q(1),p.r))):null,
  w:(x,p)=>W_r33phys11(qm(x,qm(Q(1,2),qa(Q(1),p.r))),[['the inner horizon r₋ is given',qm(x,qm(Q(1,2),qa(Q(1),qn(p.r))))],['the outer horizon is taken at r_s, as for a hole that does not spin',x],['the half is left off',qm(x,qa(Q(1),p.r))],['the swept region’s edge at the equator is given',x]]),
  ln:(x,p,r)=>'r₊ = ½('+qs(x)+' + √('+qs(x)+'² − 4·('+qs(p.a)+'·'+qs(x)+')²)) = ½ · '+qs(x)+' · (1 + '+qs(p.r)+') = '+r});
sd('33·phys11.seed','33·phys11','places and sizes, in r_s or km',()=>pick([pick([4,9,16,25,36,Q(9,4),Q(25,4),Q(16,9),Q(49,4)]),pick([5,10,20,30,40,60])]));
//@st
const OK_r33phys11=v=>{ if(!v||!(v.p>0)||!(v.q>=1)||!Number.isInteger(v.p)||!Number.isInteger(v.q)) return false; const T=BigInt(10);
  for(const E of [-12,-9,-6,-3,0,3,6,9,12]){ const k=1-E; let n=BigInt(v.p), d=BigInt(v.q); if(k>=0) n*=T**BigInt(k); else d*=T**BigInt(-k); if(n%d!==BigInt(0)) continue; const t=n/d; if(t>=BigInt(10)&&t<BigInt(10000)) return true; } return false; };
const V_r33phys11=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!OK_r33phys11(v)||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
/* rain / last-circle footing: suns of mass to kilometres of r_s, 2.95 km a sun */
const RW_r33phys11=x=>V_r33phys11(qm(x,Q(59,20)),[[qm(x,Q(59,40)),'GM/c², half of r_s, is given'],[qm(x,Q(59,10)),'r_s is doubled, as if it were 2·(2GM/c²)'],[qm(x,Q(59,200)),'the kilometres for one sun are read as 0.295'],[qd(x,Q(59,20)),'the mass is divided by the kilometres a sun']]);
T('33·phys11.rs','33·phys11','suns','kilometres','the rain technique',
  q=>OK_r33phys11(qm(q.v,Q(59,20)))&&RW_r33phys11(q.v).length===3?{}:null,
  ()=>'that is the mass of a black hole in suns; its horizon of the star ruler, r_s = 2GM/c², is 2.95 km for each sun (29.5 km for ten): find r_s in kilometres',
  (p,x)=>qm(x,Q(59,20)),
  (p,x)=>RW_r33phys11(x));
/* last-circle: kilometres of r_s to the last steady circle (3r_s) or light’s ring (3r_s/2) */
const CC_r33phys11=[[Q(3),'the last steady circle gas can ride','light’s ring, at 3GM/c²',Q(3,2)],[Q(3,2),'the ring where light can circle','gas’s last steady circle, at 6GM/c²',Q(3)]];
const CW_r33phys11=(x,c)=>V_r33phys11(qm(x,c[0]),[[qm(x,c[3]),c[2]+', is given'],[x,'the circle is taken at r_s itself'],[qm(x,qm(c[0],Q(2))),'r_s is taken as GM/c², so the radius is doubled'],[qm(x,Q(27,10)),'the edge of the dark disc, about 2.6 r_s, is given']]);
T('33·phys11.circle','33·phys11','kilometres','kilometres','the last-circle technique',
  q=>{ const c=pk(CC_r33phys11.filter(c=>OK_r33phys11(qm(q.v,c[0]))&&CW_r33phys11(q.v,c).length===3)); return c?{c}:null; },
  p=>'that is r_s of a black hole that does not spin; the energy curve of the kept e and ℓ loses its dip at 6GM/c² = 3r_s, and light’s curve peaks at 3GM/c² = (3/2)r_s: find the radius of '+p.c[1]+', in kilometres',
  (p,x)=>qm(x,p.c[0]),
  (p,x)=>CW_r33phys11(x,p.c));
/* split-horizon: kilometres of r_s to the outer horizon of a spinning hole */
const SC_r33phys11=[[Q(3,10),Q(9,10),Q(1,10)],[Q(2,5),Q(4,5),Q(1,5)]];
const SW_r33phys11=(x,c)=>V_r33phys11(qm(x,c[1]),[[qm(x,c[2]),'the inner horizon r₋ is given'],[x,'the outer horizon is taken at r_s, the swept region’s edge at the equator'],[qm(x,qm(c[1],Q(2))),'the half in front of the bracket is left off'],[qm(x,c[0]),'the spin length a is given']]);
T('33·phys11.outer','33·phys11','kilometres','kilometres','the split-horizon technique',
  q=>{ const c=pk(SC_r33phys11.filter(c=>OK_r33phys11(qm(q.v,c[1]))&&SW_r33phys11(q.v,c).length===3)); return c?{c}:null; },
  p=>'that is r_s of a spinning hole whose spin length a = J/(Mc) is '+qs(p.c[0])+' of r_s'+'; its horizons are the roots of r² − r_s r + a² = 0: find the outer horizon r₊ in kilometres',
  (p,x)=>qm(x,p.c[1]),
  (p,x)=>SW_r33phys11(x,p.c));
/* heavy-star: kilometres of r_s to the smallest radius a fluid ball can stand at, (9/8)r_s */
const BW_r33phys11=x=>V_r33phys11(qm(x,Q(9,8)),[[qm(x,Q(8,9)),'the share 8/9 is used the wrong way up'],[x,'a ball is taken to stand down to r_s itself'],[qm(x,Q(3)),'the last steady circle is taken as the bound'],[qm(x,Q(9,4)),'r_s is taken as GM/c², so the bound is doubled']]);
T('33·phys11.buch','33·phys11','kilometres','kilometres','the heavy-star technique',
  q=>OK_r33phys11(qm(q.v,Q(9,8)))&&BW_r33phys11(q.v).length===3?{}:null,
  ()=>'that is r_s of a star; a fluid ball whose density does not grow outward needs endless pressure at its centre once 3√(1 − r_s/R) = 1, that is R = (9/8)r_s: find the smallest radius at which it can stand, in kilometres',
  (p,x)=>qm(x,Q(9,8)),
  (p,x)=>BW_r33phys11(x));
//@src
S('33·phys11.s_hole','33·phys11','suns','a black hole’s mass',()=>{ const n=pk([2,4,6,8,10,20,40]), w=pk(WHO); return {v:Q(n),story:w+' reads at '+AT()+' that a black hole pulling on a star beside it holds '+n+' suns.'}; });
