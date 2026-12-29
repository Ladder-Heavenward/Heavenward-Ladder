/* 21·nav20 How Far Can a Telescope See, and Through How Much Air? (navigation, rung 21). Techniques: eye-beam, patch, sky-scale,
   trail, air-count, zero-air, burst-count, near-burst. Numbers only from the page: power = focus ÷ eyepiece; eye beam = width ÷ power;
   lowest useful power = width ÷ 7 mm, the dark pupil; a star gains 5 log₁₀ of the width ratio in magnitudes; a patch's exposure goes
   as the focal ratio squared; the rule of 500 (seconds = 500 ÷ focus in mm), divided by cos δ off the sky's equator; dimming k times
   the air count sec z; magnitude above the air = reading − k × air count, k = 0.20 at a good site; six kinds of neutrino alike; a
   tank of the 1987 size counts about twelve times the distance ratio squared. Slants and turns from the equator are made-up cases
   with cosines from whole-number right triangles (and 60°), so the trig is exact; eyepieces and focal ratios are made-up cases.
   No link: the sky-scale technique's 206 265 seconds of arc in a radian never divides a focus distance exactly; the burst-count's
   4πr² carries π; the near-burst distance 10^((m − M + 5)/5) is exact only at whole steps of five magnitudes, which the page's
   −12.7, −15.7 and −17 never give. */
//@nl
const W3_r21nav20=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isInteger(v)?Q(v):null):v; if(!q||!(q.p>0)||!(q.q>=1)||q.q>12||q.p>999||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
const ok_r21nav20=v=>!!v&&v.p>0&&v.q>=1&&v.q<=12&&v.p<=999;
const pos_r21nav20=x=>!!x&&x.p>0&&x.q>=1;
/* eye-beam: power is the telescope's focus distance over the eyepiece's */
nl('21·nav20.power',{cite:'the eye-beam technique',mk:()=>({e:pick([10,20,25,40])}),
  say:(p,x,nm)=>'a telescope has a focus distance of '+nm+' mm and is used with a '+p.e+' mm eyepiece; give its power',
  f:(x,p)=>{ if(!pos_r21nav20(x)) return null; const r=qd(x,Q(p.e)); return ok_r21nav20(r)?r:null; },
  w:(x,p)=>W3_r21nav20(qd(x,Q(p.e)),[['the eyepiece is divided by the focus distance',qd(Q(p.e),x)],['the focus distance is taken as the power',x],['the two focus distances are multiplied',qm(x,Q(p.e))],['the eyepiece’s focus is taken off, not divided',qlt(Q(p.e),x)?qsub(x,Q(p.e)):null]]),
  ln:(x,p,r)=>qs(x)+' ÷ '+p.e+' = '+r});
/* eye-beam: the lowest useful power is the width over a 7 mm dark pupil */
nl('21·nav20.lowest',{cite:'the eye-beam technique',mk:()=>({}),
  say:(p,x,nm)=>'a telescope is '+nm+' mm wide and the eye’s dark-adapted pupil opens to 7 mm; give the lowest power worth using, below which the eye beam spills light on the iris',
  f:x=>{ if(!pos_r21nav20(x)) return null; const r=qd(x,Q(7)); return ok_r21nav20(r)?r:null; },
  w:x=>W3_r21nav20(qd(x,Q(7)),[['the pupil is divided by the width',qd(Q(7),x)],['the width is multiplied by the pupil',qm(x,Q(7))],['the pupil’s half width is used',qd(x,Q(7,2))]]),
  ln:(x,p,r)=>qs(x)+' ÷ 7 = '+r});
/* patch: a point of light gains 5 log₁₀ of the width ratio in magnitudes */
nl('21·nav20.gain',{cite:'the patch technique',mk:()=>({}),
  say:(p,x,nm)=>'one telescope is '+nm+' times as wide as another; give how many magnitudes fainter it shows a star, the light caught going as the width squared',
  f:x=>{ const n=wh(x); if(!(n>=10)) return null; let k=0, m=n; while(m%10===0){ m/=10; k++; } return m===1?Q(5*k):null; },
  w:x=>{ let k=0, m=wh(x); while(m%10===0){ m/=10; k++; } return W3_r21nav20(Q(5*k),[['the width is taken as the light caught, not its square',Q(5*k,2)],['the log of the ratio is given alone',Q(k)],['the ratio is squared twice over',Q(10*k)]]); },
  ln:(x,p,r)=>'5 log₁₀ '+qs(x)+' = '+r});
/* trail: the rule of 500, seconds = 500 ÷ focus in mm */
nl('21·nav20.rule',{cite:'the trail technique',mk:()=>({}),
  say:(p,x,nm)=>'a camera on a fixed stand has a lens of focus distance '+nm+' mm; give the longest exposure, in seconds, by the rule of 500 before the stars trail',
  f:x=>{ if(!pos_r21nav20(x)) return null; const r=qd(Q(500),x); return ok_r21nav20(r)?r:null; },
  w:x=>W3_r21nav20(qd(Q(500),x),[['the focus distance is divided by 500',qd(x,Q(500))],['the time is doubled, as for a star near the pole',qd(Q(1000),x)],['the time is cut to a tenth, as for sharp pixels, though the rule was asked',qd(Q(50),x)]]),
  ln:(x,p,r)=>'500 ÷ '+qs(x)+' = '+r});
/* air-count: dimming straight up times the air count sec z */
nl('21·nav20.slant',{cite:'the air-count technique',mk:()=>pick([{c:Q(1,2),s:null,cs:'1/2, 60° from straight up'},{c:Q(4,5),s:Q(3,5),cs:'4/5'},{c:Q(3,5),s:Q(4,5),cs:'3/5'}]),
  say:(p,x,nm)=>'the air dims a star overhead by '+nm+' magnitudes; give the dimming for a star whose light arrives at an angle from straight up whose cosine is '+p.cs+', the air taken as flat layers',
  f:(x,p)=>{ if(!pos_r21nav20(x)) return null; const r=qd(x,p.c); return ok_r21nav20(r)?r:null; },
  w:(x,p)=>W3_r21nav20(qd(x,p.c),[['the dimming is multiplied by the cosine',qm(x,p.c)],['the slant is taken to add no air',x],[p.s?qd(x,p.s):null,'the sine is used in place of the cosine'],['the air count is squared',qd(x,qm(p.c,p.c))]]),
  ln:(x,p,r)=>qs(x)+' × sec z = '+qs(x)+' ÷ '+qs(p.c)+' = '+r});
/* zero-air: magnitude above the air = reading − k × air count, k = 1/5 */
nl('21·nav20.zero',{cite:'the zero-air technique',mk:()=>pick([{X:Q(2)},{X:Q(5,4)},{X:Q(5,3)},{X:Q(1)},{X:Q(5,2)}]),
  say:(p,x,nm)=>'a star reads magnitude '+nm+' at an air count of '+qs(p.X)+' on a night whose dimming rate is 0.2 magnitudes for each air count; give its magnitude above the air',
  f:(x,p)=>{ if(!pos_r21nav20(x)) return null; const r=qsub(x,qm(Q(1,5),p.X)); return ok_r21nav20(r)?r:null; },
  w:(x,p)=>W3_r21nav20(qsub(x,qm(Q(1,5),p.X)),[['the rate is taken away once, not times the air count',qsub(x,Q(1,5))],['the air’s dimming is added, not taken away',qa(x,qm(Q(1,5),p.X))],['the air count itself is taken away',qsub(x,p.X)]]),
  ln:(x,p,r)=>qs(x)+' − 0.2 × '+qs(p.X)+' = '+r});
/* burst-count: a source sending six kinds alike is counted from one kind times six */
nl('21·nav20.kinds',{cite:'the burst-count technique',mk:()=>({}),
  say:(p,x,nm)=>'a burst from a dying star sent '+nm+' units of one kind of neutrino, and it sends six kinds in about the same numbers; give the units of all six',
  f:x=>{ if(!pos_r21nav20(x)) return null; const r=qm(x,Q(6)); return ok_r21nav20(r)?r:null; },
  w:x=>W3_r21nav20(qm(x,Q(6)),[['only the five other kinds are counted',qm(x,Q(5))],['the one kind is taken for the whole',x],['the kinds are counted as three, not six',qm(x,Q(3))]]),
  ln:(x,p,r)=>'6 × '+qs(x)+' = '+r});
/* near-burst: a tank of the 1987 size counts about 12 × (distance ratio)² */
nl('21·nav20.tank',{cite:'the near-burst technique',mk:()=>({}),
  say:(p,x,nm)=>'a burst like 1987’s goes off '+nm+' times nearer than that one, and a tank of the 1987 size counted about 12 neutrinos; give the count it would catch, counts that spread evenly growing as the distance ratio squared',
  f:x=>{ if(!pos_r21nav20(x)) return null; const r=qm(Q(12),qm(x,x)); return ok_r21nav20(r)?r:null; },
  w:x=>W3_r21nav20(qm(Q(12),qm(x,x)),[['the count is taken to grow as the distance ratio',qm(Q(12),x)],['the count is divided by the ratio squared, as if farther',qd(Q(12),qm(x,x))],['the 12 is left out',qm(x,x)]]),
  ln:(x,p,r)=>'12 × '+qs(x)+'² = '+r});
sd('21·nav20.counts','21·nav20','focus distances, widths and ratios',()=>pick([pick([100,200,500,1000]),pick([20,24,25,50,70,140,200]),pick([2,3,4,5,10,100])]));
//@st
const OK_r21nav20=(v,u)=>{ if(!v||!(v.p>0)||!(v.q>=1)||!Number.isInteger(v.p)) return false; const B={joules:[-9,9],watts:[-9,9],volts:[-9,9],amps:[-9,9],newtons:[-6,9],pascals:[-3,9],hertz:[0,9],ohms:[-3,9],metres:[-9,3],grams:[-6,3],seconds:[-9,0],litres:[-3,0]};
  const w0=String(u).split(' ')[0], T=BigInt(10);
  for(const [w,e] of [['giga',9],['mega',6],['kilo',3],['milli',-3],['micro',-6],['nano',-9],['',0]]){ if(!w0.startsWith(w)) continue; const b=w0.slice(w.length); if(!B[b]) continue; const [lo,hi]=B[b];
    for(const E of [-9,-6,-3,0,3,6,9]){ if(E<lo||E>hi) continue; const k=e-E+1; let n=BigInt(v.p), d=BigInt(v.q); if(k>=0) n*=T**BigInt(k); else d*=T**BigInt(-k); if(n%d!==BigInt(0)) continue; const t=n/d; if(t>=BigInt(10)&&t<BigInt(10000)) return true; } return false; }
  return v.q<=12&&v.p<=60000; };
const V_r21nav20=(r,u,c)=>{ const o=[]; for(const [v,why] of c){ if(!OK_r21nav20(v,u)||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
const F_r21nav20=a=>a.p/a.q;
/* pick a case whose right answer the walk can show and that leaves three distinct slips */
const P_r21nav20=(cs,g,w,u,q,lo,hi)=>pk(cs.filter(c=>{ const x=q.v; if(!(x.p>0)||F_r21nav20(x)<lo||F_r21nav20(x)>hi) return false; const r=g(c,x); return OK_r21nav20(r,u)&&V_r21nav20(r,u,w(c,x)).length===3; }))||null;
/* eye-beam: millimetres of mirror width to millimetres of eye beam, width ÷ power */
const bG_r21nav20=(p,x)=>qd(x,Q(p.P)), bW_r21nav20=(p,x)=>[[qd(Q(p.P),x),'the power is divided by the width'],[x,'the beam is taken as wide as the mirror'],[qd(x,Q(2*p.P)),'the beam’s half width is found'],[qm(x,Q(p.P,100)),'the width is multiplied by the power']];
T('21·nav20.beam','21·nav20','millimetres','millimetres','the eye-beam technique',
  q=>P_r21nav20([20,24,25,30,40,48,50,60].map(P=>({P})),bG_r21nav20,bW_r21nav20,'millimetres',q,40,500),
  p=>'that is the width of a telescope’s main mirror, used at a power of '+p.P+'; the narrow parallel beam that leaves the eyepiece is the width over the power: find the beam’s width in millimetres',
  bG_r21nav20,(p,x)=>V_r21nav20(bG_r21nav20(p,x),'millimetres',bW_r21nav20(p,x)));
/* patch: seconds of exposure on a glowing cloud at one focal ratio to seconds at another, × (N₂/N₁)² */
const eG_r21nav20=(p,x)=>qm(x,Q(p.b*p.b,p.a*p.a)), eW_r21nav20=(p,x)=>[[qm(x,Q(p.b,p.a)),'the ratio is not squared'],[qm(x,Q(p.a*p.a,p.b*p.b)),'the ratio is turned over'],[x,'the focal ratio is taken not to matter, as for a star']];
T('21·nav20.expo','21·nav20','seconds','seconds','the patch technique',
  q=>P_r21nav20([[6,4],[4,6],[8,4],[4,8],[5,10],[10,5],[6,3]].map(([a,b])=>({a,b})),eG_r21nav20,eW_r21nav20,'seconds',q,2,900),
  p=>'that is the exposure a faint glowing cloud needs at focal ratio '+p.a+'; light per area of the picture goes as one over the focal ratio squared, whatever the width: find the exposure at focal ratio '+p.b+', in seconds',
  eG_r21nav20,(p,x)=>V_r21nav20(eG_r21nav20(p,x),'seconds',eW_r21nav20(p,x)));
/* trail: seconds before an equator star trails to seconds for a star a turn δ from the equator, ÷ cos δ */
const tG_r21nav20=(p,x)=>qd(x,p.c), tW_r21nav20=(p,x)=>[[qm(x,p.c),'the time is multiplied by the cosine, as if the star moved faster'],[x,'every star is taken to trail alike'],[qd(x,qm(p.c,p.c)),'the cosine is divided out twice'],[p.s?qd(x,p.s):null,'the sine is used in place of the cosine']];
T('21·nav20.trail','21·nav20','seconds','seconds','the trail technique',
  q=>P_r21nav20([{c:Q(1,2),s:null,cs:'1/2, 60° from the equator'},{c:Q(4,5),s:Q(3,5),cs:'4/5'},{c:Q(3,5),s:Q(4,5),cs:'3/5'}],tG_r21nav20,tW_r21nav20,'seconds',q,1,120),
  p=>'that is the longest exposure a camera on a fixed stand may take before a star on the sky’s equator trails; a star a turn from the equator whose cosine is '+p.cs+' moves on a smaller circle, that cosine times the equator’s: find its longest exposure in seconds',
  tG_r21nav20,(p,x)=>V_r21nav20(tG_r21nav20(p,x),'seconds',tW_r21nav20(p,x)));
//@src
S('21·nav20.s_mirror','21·nav20','millimetres','a telescope’s mirror',()=>{ const n=pk([80,100,120,150,200,240]), w=pk(WHO); return {v:Q(n),story:w+' measures the main mirror of a telescope at '+AT()+': it is '+n+' mm wide.'}; });
S('21·nav20.s_expo','21·nav20','seconds','an exposure on the sky',()=>{ const n=pk([10,20,30,40,60,90]), w=pk(WHO); return {v:Q(n),story:w+' times an exposure of the night sky at '+AT()+': '+n+' seconds.'}; });
