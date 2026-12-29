/* 21·meas4 How Do You See and Measure an Atom? (measuring instruments, rung 21). Techniques: tunnel-tip, bending-strip,
   electron-blur, turned-beam, known-crystal. Numbers only from the page: the current falls about tenfold for each 0.1 nm of gap; the
   light lever 3D/L, 3 × 30 / 0.125 = 720, 0.1 nm gives 72 nm; k = k_B T over the mean square bend; λ = h/√(2meV), as one over √V;
   the best blur 0.66 C^¼ λ^¾; 2d sin θ = nλ, Δd/d ≈ −cot θ Δθ; graphite repeats every 0.246 nm, 10 repeats read 2.70 for 2.46.
   Other falls, bends, strips, voltages, lenses, angles and readings are cases.
   No link of its own for the fall length ℓ = 0.1/ln 10 (never exact), for reading a widening back from a fall (it needs a fall by an
   exact power of ten, which a chain almost never hands in), for the spring constant itself (k_B T = 4.04 × 10⁻²¹ is rounded),
   nor for the electron’s wavelength (√(2meV) is not exact). */
//@nl
const W3_r21meas4=(r,c)=>{ const o=[]; for(const [why,v] of c){ if(!v||!sm(v)||!(v.p>0)||(r&&qe(v,r))||o.some(z=>qe(z[1],v))) continue; o.push([why,v]); } return o.slice(0,3); };
const R_r21meas4=v=>v&&sm(v)&&v.p>0?v:null;
/* bending-strip: a strip of the same warmth trembling n times as far has a spring constant n² times smaller */
nl('21·meas4.stiff',{cite:'the bending-strip technique',mk:()=>({n:pick([2,3,4,5])}),
  say:(p,x,nm)=>'a strip with spring constant '+nm+' hundredths of a newton a metre trembles by some root-mean-square bend at room warmth; a second strip at the same warmth trembles '+p.n+' times as far: give its spring constant, in hundredths of a newton a metre',
  f:(x,p)=>qpos(x)?R_r21meas4(qd(x,Q(p.n*p.n))):null,
  w:(x,p)=>W3_r21meas4(qd(x,Q(p.n*p.n)),[['the bend is not squared',qd(x,Q(p.n))],['a strip that trembles more is taken as stiffer',qm(x,Q(p.n*p.n))],['the warmth alone is taken to set the stiffness',x]]),
  ln:(x,p,r)=>'k = k_B T ÷ ⟨z²⟩: '+qs(x)+' ÷ '+p.n+'² = '+r});
/* electron-blur: the wavelength goes as one over the root of the voltage */
nl('21·meas4.volt',{cite:'the electron-blur technique',mk:()=>({n:pick([2,3,4,10])}),
  say:(p,x,nm)=>'electrons sped through some voltage have a wavelength of '+nm+' picometres, light’s speed left aside; the voltage is made '+(p.n*p.n)+' times as large: give the new wavelength, in picometres',
  f:(x,p)=>qpos(x)?R_r21meas4(qd(x,Q(p.n))):null,
  w:(x,p)=>W3_r21meas4(qd(x,Q(p.n)),[['the wavelength is divided by the voltage’s rise, not its root',qd(x,Q(p.n*p.n))],['the wavelength is taken to grow with the voltage',qm(x,Q(p.n))],['the voltage is taken not to change the wavelength',x]]),
  ln:(x,p,r)=>qs(x)+' ÷ √'+(p.n*p.n)+' = '+r});
/* electron-blur: the best blur goes as C to the quarter power times λ to the three-quarters */
nl('21·meas4.blur',{cite:'the electron-blur technique',mk:()=>pick([['the lens’s edge-blur length C is made 16 times smaller',16,2],['the lens’s edge-blur length C is made 81 times smaller',81,3],['the wavelength is made 16 times shorter',16,8],['the wavelength is made 81 times shorter',81,27]]),
  say:(p,x,nm)=>'an electron microscope’s best blur, with the cone of rays set to balance the two blurs, is '+nm+' hundredths of a nanometre; '+p[0]+': give the new best blur, in hundredths of a nanometre',
  f:(x,p)=>qpos(x)?R_r21meas4(qd(x,Q(p[2]))):null,
  w:(x,p)=>W3_r21meas4(qd(x,Q(p[2])),[['the blur is taken to shrink in proportion',qd(x,Q(p[1]))],['the square root is taken',qd(x,Q(Math.round(Math.sqrt(p[1]))))],['the powers of C and λ are swapped',qd(x,Q(p[2]===2?8:p[2]===3?27:p[2]===8?2:3))]]),
  ln:(x,p,r)=>qs(x)+' ÷ '+p[2]+' = '+r});
/* turned-beam: the relative error of a spacing is cot θ times the angle error */
nl('21·meas4.precise',{cite:'the turned-beam technique',mk:()=>pick([[Q(3,4),'3/4'],[Q(4,3),'4/3'],[Q(5,12),'5/12'],[Q(12,5),'12/5']]),
  say:(p,x,nm)=>'a diffractometer reads a peak’s glancing angle to within '+nm+' millionths of a radian, at an angle whose tangent is '+p[1]+'; give the spacing’s relative error, in millionths',
  f:(x,p)=>qpos(x)?R_r21meas4(qd(x,p[0])):null,
  w:(x,p)=>W3_r21meas4(qd(x,p[0]),[['the tangent is used, not the cotangent',qm(x,p[0])],['the angle’s error is taken as the spacing’s',x],['the cosine is used for the cotangent',qm(x,qe(p[0],Q(3,4))?Q(4,5):qe(p[0],Q(4,3))?Q(3,5):qe(p[0],Q(5,12))?Q(12,13):Q(5,13))]]),
  ln:(x,p,r)=>'cot θ × Δθ = '+qs(x)+' ÷ '+p[1]+' = '+r});
/* tunnel-tip: a gap widened by k tenths of a nanometre cuts the current by 10ᵏ */
nl('21·meas4.fall',{cite:'the tunnel-tip technique',mk:()=>({k:pick([1,1,2])}),
  say:(p,x,nm)=>'a tunnelling tip passes '+nm+' picoamperes across its gap, and the current falls about tenfold for each 0.1 nm the gap widens; the gap widens by '+(p.k/10)+' nm: give the new current, in picoamperes',
  f:(x,p)=>qpos(x)?R_r21meas4(qd(x,Q(Math.pow(10,p.k)))):null,
  w:(x,p)=>W3_r21meas4(qd(x,Q(Math.pow(10,p.k))),[['the current is taken to halve as the gap grows',qd(x,Q(2*p.k))],['the fall is taken once only, whatever the widening',p.k>1?qd(x,Q(10)):null],['a tenth of the current is taken off for each 0.1 nm, not cut tenfold',qm(x,Q(10-p.k,10))],['the current is multiplied, not divided',qm(x,Q(Math.pow(10,p.k)))]]),
  ln:(x,p,r)=>qs(x)+' ÷ 10'+(p.k===1?'':'²')+' = '+r});
sd('21·meas4.counts','21·meas4','falls, constants, wavelengths and blurs',()=>pick([pick([10,100,1000]),pick([10,20,40,80]),pick([4,8,12,24,36]),pick([24,48,54,81,96]),pick([60,120,175,240])]));
//@st
const OK_r21meas4=(v,u)=>{ if(!v||!(v.p>0)||!(v.q>=1)||!Number.isInteger(v.p)) return false; if(v.q<=12&&v.p<=60000) return true; const B={joules:[-9,9],watts:[-9,9],volts:[-9,9],amps:[-9,9],newtons:[-6,9],pascals:[-3,9],hertz:[0,9],ohms:[-3,9],metres:[-9,3],grams:[-6,3],seconds:[-9,0],litres:[-3,0]};
  const m=/^([a-z-]+)/.exec(String(u)), T=BigInt(10); if(m) for(const [w,e] of [['giga',9],['mega',6],['kilo',3],['',0],['milli',-3],['micro',-6],['nano',-9]]){ if(!m[1].startsWith(w)) continue; const b=m[1].slice(w.length); if(!B[b]) continue; const [lo,hi]=B[b];
    for(const E of [-9,-6,-3,0,3,6,9]){ if(E<lo||E>hi) continue; const k=e-E+1; let n=BigInt(v.p), d=BigInt(v.q); if(k>=0) n*=T**BigInt(k); else d*=T**BigInt(-k); if(n%d!==BigInt(0)) continue; const t=n/d; if(t>=BigInt(10)&&t<BigInt(10000)) return true; } return false; }
  return false; };
const V_r21meas4=(r,u,c)=>{ const o=[]; for(const [v,why] of c){ if(!OK_r21meas4(v,u)||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
const P_r21meas4=(q,cs,F,W,u)=>{ if(!q||!q.v||!(q.v.p>0)||!(q.v.q>=1)) return null; const ok=cs.filter(p=>OK_r21meas4(F(p,q.v),u)&&W(p,q.v).length>=3); return ok.length?pk(ok):null; };
const QF_r21meas4=v=>v.p/v.q;
/* bending-strip: a strip's bend to the spot's move on the split cell, 3D/L times the bend */
const F_r21meas4_spot=(p,x)=>qm(x,Q(3000*p.D,p.L)),
  W_r21meas4_spot=(p,x)=>V_r21meas4(F_r21meas4_spot(p,x),'nanometres',[[x,'the spot is taken to move as far as the strip bends'],[qm(x,Q(3000*p.D,2*p.L)),'the mirror’s doubling of the beam’s turn is forgotten'],[qm(x,Q(2000*p.D,p.L)),'the end’s turn is taken as the bend over the length, not 3/2 of it']]);
T('21·meas4.spot','21·meas4','nanometres','nanometres','the bending-strip technique',
  q=>q&&q.v&&QF_r21meas4(q.v)<=100?P_r21meas4(q,[[30,125],[20,100],[30,200],[25,125],[15,100],[24,120]].map(([D,L])=>({D,L})),F_r21meas4_spot,W_r21meas4_spot,'nanometres'):null,
  p=>'that is how far the tip end of a silicon strip '+p.L+' µm long bends over a bump; a laser off the strip’s end lands on a split light cell '+p.D+' mm away, and the spot moves 3D/L times the bend: find the spot’s move in nanometres',
  F_r21meas4_spot,W_r21meas4_spot);
/* turned-beam: an X-ray wave to the spacing of the planes, nλ over 2 sin θ */
const F_r21meas4_space=(p,x)=>qm(x,qd(Q(p.n),qm(Q(2),p.s))),
  W_r21meas4_space=(p,x)=>V_r21meas4(F_r21meas4_space(p,x),'nanometres',[[qm(x,qd(Q(p.n),p.s)),'the 2 is left out'],[qm(x,qd(qm(Q(2),p.s),Q(p.n))),'the rule is turned upside down'],[p.c?qm(x,qd(Q(p.n),qm(Q(2),p.c))):null,'the cosine is used for the sine'],[p.n>1?qd(x,qm(Q(2),p.s)):null,'the order of the peak is left out']]);
T('21·meas4.space','21·meas4','nanometres','nanometres','the turned-beam technique',
  q=>q&&q.v&&QF_r21meas4(q.v)<=100?P_r21meas4(q,[[Q(1,2),null,1,'30°'],[Q(3,5),Q(4,5),1,'an angle whose sine is 3/5'],[Q(4,5),Q(3,5),1,'an angle whose sine is 4/5'],[Q(1,2),null,2,'30°'],[Q(3,5),Q(4,5),2,'an angle whose sine is 3/5']].map(([s,c,n,a])=>({s,c,n,a})),F_r21meas4_space,W_r21meas4_space,'nanometres'):null,
  p=>'that is the wave of the X rays in a diffractometer, and a '+(p.n===1?'first':'second')+'-order peak stands at a glancing angle of '+p.a+', where 2d sin θ = '+(p.n===1?'':p.n)+'λ: find the spacing of the planes in nanometres',
  F_r21meas4_space,W_r21meas4_space);
/* known-crystal: a sideways reading by a scanner to the true length, times true over read for ten graphite repeats */
const F_r21meas4_known=(p,x)=>qm(x,p.f),
  W_r21meas4_known=(p,x)=>V_r21meas4(F_r21meas4_known(p,x),'nanometres',[[qd(x,p.f),'the factor is turned upside down'],[x,'the scanner’s own scale is trusted'],[qm(x,qm(p.f,Q(10))),'one repeat’s true length is set against ten read']]);
T('21·meas4.known','21·meas4','nanometres','nanometres','the known-crystal technique',
  q=>q&&q.v&&QF_r21meas4(q.v)<=1000?P_r21meas4(q,[[Q(10,11),'2.706'],[Q(6,5),'2.05'],[Q(4,5),'3.075'],[Q(5,4),'1.968'],[Q(5,6),'2.952']].map(([f,L])=>({f,L})),F_r21meas4_known,W_r21meas4_known,'nanometres'):null,
  p=>'that is a sideways length read by a scanning tip, whose ten repeats of flaked graphite, truly 2.46 nm, read '+p.L+' nm by its own scale: find the true length in nanometres',
  F_r21meas4_known,W_r21meas4_known);
//@src
S('21·meas4.s_bend','21·meas4','nanometres','a strip bent by a bump',()=>{ const n=pk([[Q(1,10),'0.1'],[Q(1,5),'0.2'],[Q(1,2),'0.5'],[Q(1),'1'],[Q(2),'2']]), w=pk(WHO); return {v:n[0],story:w+' runs a soft strip’s tip over a plastic film at '+AT()+': a bump bends it '+n[1]+' nm.'}; });
S('21·meas4.s_read','21·meas4','nanometres','a scanner’s reading',()=>{ const n=pk([11,22,33,44,55]), w=pk(WHO); return {v:Q(n),story:w+' reads the width of a pattern on a scanning-tip map at '+AT()+': '+n+' nm by the scanner’s own scale.'}; });
