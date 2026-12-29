/* 26·elec9 How Does an Antenna Aim Without Moving? (electrical engineering, rung 26). Techniques: row-sum, turn-step, sum-difference,
   direction-and-silence, pulse-pair.
   Numbers from the page: eight aerials half a wavelength apart, ψ = 2πd sin θ/λ, size |sin(Nψ/2)/sin(ψ/2)|, first silence at
   ψ = 2π/N, sin θ = 1/4 for N = 8; copy beams at sin θ = sin θ₀ + mλ/d, none for any aim when d ≤ λ/2 (0.5 − 1.25 = −0.75 at
   d = 0.8λ, aim 30°); ψ = 60° at half a wavelength gives sin θ = 1/3; v = λ/(4πT) × the angle of R₁.
   No link: the sum-difference ratio is a tangent and its angles are arctangents; the silence weights and Joy’s 1.74 are sines of
   angles that are not exact; the spread σ needs a root of a log. */
//@nl
const W_r26elec9=(r,c)=>{ const o=[]; for(const [why,v] of c){ if(!v||!(v.p>0)||!(v.q>=1)||v.q>12||v.p>999||(r&&qe(v,r))||o.some(z=>qe(z[1],v))) continue; o.push([why,v]); } return o.slice(0,3); };
const G_r26elec9=v=>v&&v.p>0&&v.q>=1&&v.q<=12&&v.p<=999?v:null;
/* row-sum: N elements half a wavelength apart fall silent first at ψ = 2π/N, where sin θ = 2/N */
nl('26·elec9.null',{cite:'the row-sum technique',mk:()=>({}),
  say:(p,x,nm)=>'a row of '+nm+' elements half a wavelength apart is fed in step, so ψ = π sin θ, and it first falls silent at ψ = 2π/N: give the sine of that first silent direction',
  f:x=>{ const n=wh(x); return n&&n>=3&&n<=24?Q(2,n):null; },
  w:x=>{ const n=wh(x); return W_r26elec9(Q(2,n),[['the silence is put at ψ = π/N, half a turn shared out',Q(1,n)],['ψ is taken as 2π sin θ, as for a spacing of a whole wavelength',Q(1,n)],['the first silence is taken at ψ = 4π/N, the second',Q(4,n)],['the share is put upside down',Q(n,2)]]); },
  ln:(x,p,r)=>'π sin θ = 2π/'+qs(x)+': sin θ = 2/'+qs(x)+' = '+r});
/* turn-step: at half a wavelength a neighbour turn ψ, in degrees, says sin θ = ψ/180 */
nl('26·elec9.aim',{cite:'the turn-step technique',mk:()=>({}),
  say:(p,x,nm)=>'a row of receivers half a wavelength apart reads a turn of '+nm+' degrees between neighbours, and ψ = 2πd sin θ/λ: give the sine of the direction the wave came from',
  f:x=>x.p>0&&x.p<=180*x.q?G_r26elec9(qd(x,Q(180))):null,
  w:x=>W_r26elec9(qd(x,Q(180)),[['the spacing is taken as a whole wavelength, so 360 is used',qd(x,Q(360))],['the half wavelength is put on top, so 90 is used',qd(x,Q(90))],['the share is put upside down',qd(Q(180),x)]]),
  ln:(x,p,r)=>'sin θ = ψλ/(2πd) = '+qs(x)+'° ÷ 180° = '+r});
/* turn-step: no copy beam for an aim of sine s if sin θ₀ − λ/d stays below −1, d < λ/(1 + s) */
nl('26·elec9.space',{cite:'the turn-step technique',mk:()=>({}),
  say:(p,x,nm)=>'a row is aimed at a direction whose sine is '+nm+', and its copy beams sit at sin θ₀ + mλ/d; give the largest spacing, in wavelengths, that keeps the copy beam m = −1 beyond −1',
  f:x=>x.p>0&&x.p<=x.q?G_r26elec9(qd(Q(1),qa(Q(1),x))):null,
  w:x=>W_r26elec9(qd(Q(1),qa(Q(1),x)),[['the copy beam is only kept off −1 from the aim, so the spacing is one over the sine',qd(Q(1),x)],['half a wavelength is given whatever the aim',Q(1,2)],['the sine is taken away, not added',x.p<x.q?qd(Q(1),qsub(Q(1),x)):null],['the whole wavelength is given, as for an aim straight ahead with copy beams allowed at the edge',Q(1)],['the half-wavelength rule is put on top of the aim rule',qd(Q(1),qm(Q(2),qa(Q(1),x)))],['1 + s is given, the spacing put the wrong way up',qa(Q(1),x)]]),
  ln:(x,p,r)=>qs(x)+' − λ/d ≤ −1: d/λ ≤ 1/(1 + '+qs(x)+') = '+r});
sd('26·elec9.rows','26·elec9','element counts, turns and sines',()=>pick([pick([4,5,6,8,10,12,16]),pick([30,45,60,90,120,135,150]),pick([Q(1,2),Q(1,3),Q(1,4),Q(2,3),Q(3,4),Q(1)])]));
//@st
const SI_r26elec9=v=>{ if(!v||!(v.p>0)||!(v.q>=1)) return false; for(const E of [9,6,3,0,-3,-6,-9]){ const k=1-E; let n=v.p, d=v.q; if(k>=0) n=n*Math.pow(10,k); else d=d*Math.pow(10,-k); if(n%d===0){ const t=n/d; if(t>=10&&t<10000) return true; } } return false; };
const OK_r26elec9=v=>!!v&&v.p>0&&v.q>=1&&nice(v)&&SI_r26elec9(v);
const V_r26elec9=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!OK_r26elec9(v)||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
const F_r26elec9=v=>v.p/v.q;
/* pulse-pair: the angle of the mean product, in degrees, to the mean speed λ/(4πT) × angle = λ·angle/(720T) */
const PP_r26elec9=[['7.2 cm','1 ms',Q(1,10)],['3.6 cm','0.5 ms',Q(1,10)],['10.8 cm','1 ms',Q(3,20)],['5.4 cm','0.5 ms',Q(3,20)],['14.4 cm','1 ms',Q(1,5)]];
const WP_r26elec9=(x,k)=>V_r26elec9(qm(x,k),[[qm(x,qm(k,Q(2))),'λ/(2πT) is used, the path out and back counted once'],[qm(x,qm(k,Q(1,2))),'the path out and back is counted twice, λ/(8πT)'],[qm(qm(x,k),Q(4)),'the 4 is left out of λ/(4πT)']]);
T('26·elec9.speed','26·elec9','degrees of angle','metres a second','the pulse-pair technique',
  q=>{ const v=F_r26elec9(q.v); if(v<1||v>180) return null; const c=pk(PP_r26elec9.filter(c=>OK_r26elec9(qm(q.v,c[2]))&&WP_r26elec9(q.v,c[2]).length===3)); return c?{c}:null; },
  p=>'that is the angle of the mean of each echo times the flip of the one before, from a weather radar of wavelength '+p.c[0]+' sending a pulse every '+p.c[1]+'; the mean speed along the beam is λ/(4πT) times that angle in radians: find it in metres a second',
  (p,x)=>qm(x,p.c[2]),
  (p,x)=>WP_r26elec9(x,p.c[2]));
/* turn-step: the wavelength to the widest spacing with no copy beam, λ/(1 + sin of the furthest aim) */
const SP_r26elec9=[['any aim at all, out to the side',Q(1,2),'1'],['aims up to 30° off straight ahead',Q(2,3),'1/2']];
const WS_r26elec9=(x,c)=>V_r26elec9(qm(x,c[1]),[[x,'a whole wavelength is taken, as if copy beams only mattered straight ahead'],[qm(x,Q(1,4)),'a quarter wavelength is taken, half the half'],[c[2]==='1'?qm(x,Q(2,3)):qm(x,Q(1,2)),c[2]==='1'?'the aim is taken only to 30°':'the any-aim rule of half a wavelength is used']]);
T('26·elec9.gap','26·elec9','centimetres','centimetres','the turn-step technique',
  q=>{ const v=F_r26elec9(q.v); if(v<1||v>300) return null; const c=pk(SP_r26elec9.filter(c=>OK_r26elec9(qm(q.v,c[1]))&&WS_r26elec9(q.v,c).length===3)); return c?{c}:null; },
  p=>'that is the wavelength a row of aerials works at, to be aimed by turn steps over '+p.c[0]+'; copy beams sit at sin θ₀ − λ/d, and must stay beyond −1, so d is at most λ/(1 + sin θ₀), with sin θ₀ = '+p.c[2]+': find the widest spacing in centimetres',
  (p,x)=>qm(x,p.c[1]),
  (p,x)=>WS_r26elec9(x,p.c));
//@src
S('26·elec9.s_angle','26·elec9','degrees of angle','the turn of a radar’s summed arrow',()=>{ const n=pk([20,30,40,45,60,72,90,120]), w=pk(WHO); return {v:Q(n),story:w+' reads the angle of the summed pulse-pair arrow for one patch of rain at '+AT()+': '+n+' degrees.'}; });
S('26·elec9.s_wave','26·elec9','centimetres','a mast’s wavelength',()=>{ const n=pk([6,12,15,30,36]), w=pk(WHO); return {v:Q(n),story:w+' looks up the wavelength a phone mast’s column of aerials works at, at '+AT()+': '+n+' cm.'}; });
