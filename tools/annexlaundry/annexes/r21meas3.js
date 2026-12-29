/* 21·meas3 How Do You Give an Odd Shape One Number? (measuring instruments, rung 21). Techniques: dot-count, winding, even-handed,
   same-ball, own-ball, spin-reach. Numbers only from the page: dots 2 mm apart at 1 to 25,000, one dot 50 × 50 = 2500 m², dots on the
   shore half; 46 steps of 5 mm against 120 mm straight; ab = 2(a + b), (a − 2)(b − 2) = 4, xyz = 4(x + y + z); 26.5 mg of stone at
   2.65 mg a cubic millimetre; sinking speed as width squared, a quarter as fast is half as wide; own-ball radius as n to the minus one
   third, eight times as crowded half the radius; k² = w²/3 for a rod about its end; five beads at 0 to 4, k² = 2 about the middle.
   Other spacings, scales, counts, steps, sides, masses, speeds, crowdings and lengths are cases.
   No link of its own for the same-ball width or the roundness (cube roots of 6V/π and 4.836 hold π), nor for the own-ball radius itself
   (the cube root of 3/4πn holds π). */
//@nl
const W3_r21meas3=(r,c)=>{ const o=[]; for(const [why,v] of c){ if(!v||!sm(v)||!(v.p>0)||(r&&qe(v,r))||o.some(z=>qe(z[1],v))) continue; o.push([why,v]); } return o.slice(0,3); };
const R_r21meas3=v=>v&&sm(v)&&v.p>0?v:null;
const RT_r21meas3=(n,k)=>{ if(!Number.isInteger(n)||n<=0) return null; const r=Math.round(Math.pow(n,1/k)); return Math.pow(r,k)===n?r:null; };
const QRT_r21meas3=(v,k)=>{ if(!v||v.p<=0) return null; const a=RT_r21meas3(v.p,k), b=RT_r21meas3(v.q,k); return a!==null&&b!==null?Q(a,b):null; };
/* winding: the length stepped along a path over the straight distance between its ends */
nl('21·meas3.wind',{cite:'the winding technique',mk:()=>pick([[5,120],[5,100],[10,120],[2,40],[4,60],[5,60],[3,90]]),
  say:(p,x,nm)=>'dividers set '+p[0]+' mm apart take '+nm+' steps along a river on a map, and the straight line between its ends is '+p[1]+' mm; give its winding ratio',
  f:(x,p)=>{ const n=wh(x); if(!(n>0)) return null; const r=Q(n*p[0],p[1]); return qlt(r,Q(1))?null:R_r21meas3(r); },
  w:(x,p)=>W3_r21meas3(Q(x.p*p[0],p[1]),[['the steps are counted but not multiplied by their length',qd(x,Q(p[1]))],['the ratio is turned upside down',Q(p[1],x.p*p[0])],['the straight line is taken off, not divided into',Q(x.p*p[0]-p[1])],['the step is divided in, not multiplied',Q(x.p,p[0]*p[1])]]),
  ln:(x,p,r)=>qs(x)+' × '+p[0]+' ÷ '+p[1]+' = '+r});
/* even-handed: a rectangle with one side a has edge equal to area when the other side is 2a/(a − 2) */
nl('21·meas3.rect',{cite:'the even-handed technique',mk:()=>({}),
  say:(p,x,nm)=>'a rectangle has one side '+nm+' units long; give the other side that makes its edge length and its area the same number',
  f:x=>qpos(x)&&qlt(Q(2),x)?R_r21meas3(qd(qm(Q(2),x),qsub(x,Q(2)))):null,
  w:x=>W3_r21meas3(qd(qm(Q(2),x),qsub(x,Q(2))),[['the edge is taken as a + b, not twice it',qlt(Q(1),x)?qd(x,qsub(x,Q(1))):null],['the 2 is not taken off the given side',qa(Q(2),qd(Q(4),x))],['the 2 is added in the bottom, not taken off',qd(qm(Q(2),x),qa(x,Q(2)))]]),
  ln:(x,p,r)=>'ab = 2(a + b) ⇒ b = 2a ÷ (a − 2) = 2 × '+qs(x)+' ÷ ('+qs(x)+' − 2) = '+r});
/* even-handed: a triangle with circle-touch lengths y and z needs x = 4(y + z)/(yz − 4) */
nl('21·meas3.tri',{cite:'the even-handed technique',mk:()=>({z:pick([1,2,3,4,6])}),
  say:(p,x,nm)=>'a triangle’s inside circle touches its sides '+nm+' and '+p.z+' units from two corners; give the third corner’s length to its touch points that makes the edge equal the area',
  f:(x,p)=>qpos(x)&&qlt(Q(4),qm(x,Q(p.z)))?R_r21meas3(qd(qm(Q(4),qa(x,Q(p.z))),qsub(qm(x,Q(p.z)),Q(4)))):null,
  w:(x,p)=>W3_r21meas3(qd(qm(Q(4),qa(x,Q(p.z))),qsub(qm(x,Q(p.z)),Q(4))),[['the 4 is not taken off the product',qd(qm(Q(4),qa(x,Q(p.z))),qm(x,Q(p.z)))],['the 4 on top is left out',qd(qa(x,Q(p.z)),qsub(qm(x,Q(p.z)),Q(4)))],['the 4 is added to the product',qd(qm(Q(4),qa(x,Q(p.z))),qa(qm(x,Q(p.z)),Q(4)))]]),
  ln:(x,p,r)=>'x = 4(y + z) ÷ (yz − 4) = 4 × '+qs(qa(x,Q(p.z)))+' ÷ '+qs(qsub(qm(x,Q(p.z)),Q(4)))+' = '+r});
/* even-handed: in a unit k times shorter, the area grows by k² while the edge grows by k */
nl('21·meas3.unit',{cite:'the even-handed technique',mk:()=>({k:pick([2,3,4,10])}),
  say:(p,x,nm)=>'a shape’s edge and its area are both '+nm+' in one unit; give its area measured in a unit '+p.k+' times shorter',
  f:(x,p)=>qpos(x)?R_r21meas3(qm(x,Q(p.k*p.k))):null,
  w:(x,p)=>W3_r21meas3(qm(x,Q(p.k*p.k)),[['the area is scaled like a length',qm(x,Q(p.k))],['edge equal to area is taken to hold in any unit',x],['the area is scaled down, not up',qd(x,Q(p.k*p.k))]]),
  ln:(x,p,r)=>qs(x)+' × '+p.k+'² = '+r});
/* same-ball: fine grains sink at speeds as width squared, so the width share is the root of the speed share */
nl('21·meas3.sink',{cite:'the same-ball technique',mk:()=>({}),
  say:(p,x,nm)=>'a fine grain sinks at '+nm+' of the speed of a test ball of the same stuff in the same liquid; give its sinking width as a share of the test ball’s',
  f:x=>qpos(x)?R_r21meas3(QRT_r21meas3(x,2)):null,
  w:x=>W3_r21meas3(QRT_r21meas3(x,2),[['the width share is taken as the speed share',x],['the speed share is squared, not rooted',qm(x,x)],['the share is turned upside down',qi(QRT_r21meas3(x,2)||Q(1))]]),
  ln:(x,p,r)=>'√'+qs(x)+' = '+r});
/* own-ball: n times as crowded makes the own-ball radius 1/∛n times as large */
nl('21·meas3.crowd',{cite:'the own-ball technique',mk:()=>({n:pick([8,27,64,Q(1,8),Q(1,27)])}),
  say:(p,x,nm)=>'the particles of a gas each have an own-ball radius of '+nm+' nanometres; the gas is crowded '+qs(Q(p.n))+' times as closely: give the new own-ball radius, in nanometres',
  f:(x,p)=>qpos(x)?R_r21meas3(qd(x,QRT_r21meas3(Q(p.n),3))):null,
  w:(x,p)=>W3_r21meas3(qd(x,QRT_r21meas3(Q(p.n),3)),[['the radius is taken to shrink as the crowding',qd(x,Q(p.n))],['the square root is taken, not the cube root',QRT_r21meas3(Q(p.n),2)?qd(x,QRT_r21meas3(Q(p.n),2)):null],['the radius is taken to grow with the crowding',qm(x,QRT_r21meas3(Q(p.n),3))],['the radius is halved, as if neighbours sat that far apart',qd(qd(x,QRT_r21meas3(Q(p.n),3)),Q(2))]]),
  ln:(x,p,r)=>qs(x)+' ÷ ∛'+qs(Q(p.n))+' = '+r});
/* spin-reach: n equal beads 1 apart in a row have k² = (n² − 1)/12 about their balance point */
nl('21·meas3.beads',{cite:'the spin-reach technique',mk:()=>({}),
  say:(p,x,nm)=>'equal beads, '+nm+' of them, are set 1 apart in a row; give the square of their spin reach about the balance point',
  f:x=>{ const n=wh(x); return n>=2&&n<=40?R_r21meas3(Q(n*n-1,12)):null; },
  w:x=>{ const n=wh(x); return W3_r21meas3(Q(n*n-1,12),[['the spin is taken about an end bead, not the balance point',Q((n-1)*(2*n-1),6)],['the farthest bead’s square is used for all',Q((n-1)*(n-1),4)],['the sum is not divided by the count',Q(n*(n*n-1),12)]]); },
  ln:(x,p,r)=>'k² = ('+qs(x)+'² − 1) ÷ 12 = '+r});
/* spin-reach: a thin rod about one end has k² = w²/3 */
nl('21·meas3.rod',{cite:'the spin-reach technique',mk:()=>({}),
  say:(p,x,nm)=>'a thin rod '+nm+' m long swings about one end; give the square of its spin reach, in square metres',
  f:x=>qpos(x)?R_r21meas3(qd(qm(x,x),Q(3))):null,
  w:x=>W3_r21meas3(qd(qm(x,x),Q(3)),[['the reach is taken as half the length',qd(qm(x,x),Q(4))],['the length is not squared',qd(x,Q(3))],['the rod is taken about its middle',qd(qm(x,x),Q(12))]]),
  ln:(x,p,r)=>'k² = '+qs(x)+'² ÷ 3 = '+r});
sd('21·meas3.counts','21·meas3','steps, sides, shares and counts',()=>pick([pick([24,30,40,46,48]),pick([3,4,5,6,10]),pick([Q(1,4),Q(1,9),Q(4,9),Q(9,16)]),pick([3,5,7,9])]));
//@st
const OK_r21meas3=(v,u)=>{ if(!v||!(v.p>0)||!(v.q>=1)||!Number.isInteger(v.p)) return false; if(v.q<=12&&v.p<=60000) return true; const B={joules:[-9,9],watts:[-9,9],volts:[-9,9],amps:[-9,9],newtons:[-6,9],pascals:[-3,9],hertz:[0,9],ohms:[-3,9],metres:[-9,3],grams:[-6,3],seconds:[-9,0],litres:[-3,0]};
  const m=/^([a-z-]+)/.exec(String(u)), T=BigInt(10); if(m) for(const [w,e] of [['giga',9],['mega',6],['kilo',3],['',0],['milli',-3],['micro',-6],['nano',-9]]){ if(!m[1].startsWith(w)) continue; const b=m[1].slice(w.length); if(!B[b]) continue; const [lo,hi]=B[b];
    for(const E of [-9,-6,-3,0,3,6,9]){ if(E<lo||E>hi) continue; const k=e-E+1; let n=BigInt(v.p), d=BigInt(v.q); if(k>=0) n*=T**BigInt(k); else d*=T**BigInt(-k); if(n%d!==BigInt(0)) continue; const t=n/d; if(t>=BigInt(10)&&t<BigInt(10000)) return true; } return false; }
  return v.q<=12&&v.p<=60000; };
const V_r21meas3=(r,u,c)=>{ const o=[]; for(const [v,why] of c){ if(!OK_r21meas3(v,u)||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
const P_r21meas3=(q,cs,F,W,u)=>{ if(!q||!q.v||!(q.v.p>0)||!(q.v.q>=1)) return null; const ok=cs.filter(p=>OK_r21meas3(F(p,q.v),u)&&W(p,q.v).length>=3); return ok.length?pk(ok):null; };
const QF_r21meas3=v=>v.p/v.q;
/* dot-count: a dot sheet's spacing on the map to a dot's share of the ground, (spacing × scale)² */
const F_r21meas3_share=(p,x)=>{ const s=qm(x,Q(p.N,1000)); return qm(s,s); },
  W_r21meas3_share=(p,x)=>V_r21meas3(F_r21meas3_share(p,x),'square metres',[[qm(x,Q(p.N,1000)),'the spacing times the scale is not squared'],[qm(qm(x,Q(p.N,100)),qm(x,Q(p.N,100))),'millimetres are turned into metres by a hundred, not a thousand'],[qd(F_r21meas3_share(p,x),Q(4)),'each dot’s square is taken as half the spacing wide']]);
T('21·meas3.share','21·meas3','millimetres','square metres','the dot-count technique',
  (q,c)=>q&&q.v&&QF_r21meas3(q.v)<=20?P_r21meas3(q,[25000,10000,50000,5000,2500,20000].map(N=>({N})),F_r21meas3_share,W_r21meas3_share,'square metres'):null,
  p=>'that is the spacing of dots on a clear sheet laid over a map drawn at 1 to '+p.N.toLocaleString('en-US')+'; each dot stands for the square of ground centred on it: find a dot’s share in square metres',
  F_r21meas3_share,W_r21meas3_share);
/* dot-count: a dot's share to the area of a lake, dots inside plus half the dots on the shore */
const F_r21meas3_area=(p,x)=>qm(x,Q(2*p.n+p.e,2)),
  W_r21meas3_area=(p,x)=>V_r21meas3(F_r21meas3_area(p,x),'square metres',[[qm(x,Q(p.n+p.e)),'the dots on the shore are counted whole'],[qm(x,Q(p.n)),'the dots on the shore are left out'],[qm(x,Q(p.n+2*p.e)),'the dots on the shore are counted twice']]);
T('21·meas3.area','21·meas3','square metres','square metres','the dot-count technique',
  q=>q&&q.v&&QF_r21meas3(q.v)<=10000?P_r21meas3(q,[[10,4],[14,6],[20,8],[30,10],[11,2],[16,8],[40,12]].map(([n,e])=>({n,e})),F_r21meas3_area,W_r21meas3_area,'square metres'):null,
  p=>'that is one dot’s share of the ground on a dot sheet laid over a lake, with '+p.n+' dots inside the shore and '+p.e+' on the shore line: find the lake’s area in square metres',
  F_r21meas3_area,W_r21meas3_area);
/* same-ball: a grain's mass to its volume, mass over the stone's density of 2.65 grams a cubic centimetre */
const F_r21meas3_vol=(p,x)=>qd(x,p.k),
  W_r21meas3_vol=(p,x)=>V_r21meas3(F_r21meas3_vol(p,x),'millilitres',[[qm(x,p.k),'the mass is multiplied by the density'],[qd(x,qd(p.k,Q(10))),'the density is read ten times too small'],[qd(x,qm(p.k,Q(10))),'the density is read ten times too large']]);
T('21·meas3.vol','21·meas3','grams','millilitres','the same-ball technique',
  q=>q&&q.v&&QF_r21meas3(q.v)<=10000?P_r21meas3(q,[Q(53,20),Q(53,20),Q(5,2),Q(3),Q(12,5),Q(2)].map(k=>({k})),F_r21meas3_vol,W_r21meas3_vol,'millilitres'):null,
  p=>'that is the mass of a lump of crushed stone of density '+qs(p.k)+' grams a cubic centimetre, to be matched by a ball of the same volume; a cubic centimetre is a millilitre: find its volume in millilitres',
  F_r21meas3_vol,W_r21meas3_vol);
//@src
S('21·meas3.s_dots','21·meas3','millimetres','a dot sheet',()=>{ const n=pk([1,2,2,4,5]), w=pk(WHO); return {v:Q(n),story:w+' lays a clear dot sheet over a map at '+AT()+': its dots are '+n+' mm apart.'}; });
S('21·meas3.s_lump','21·meas3','grams','a lump of crushed stone',()=>{ const n=pk([[Q(53),'53'],[Q(106),'106'],[Q(265),'265'],[Q(60),'60']]), w=pk(WHO); return {v:n[0],story:w+' weighs a lump of crushed stone at '+AT()+': '+n[1]+' grams.'}; });
