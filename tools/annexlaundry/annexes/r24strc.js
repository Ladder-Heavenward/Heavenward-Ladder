/* 24·strc Why Does a Thin Post Snap Sideways? (structural, rung 24). Techniques: bow, length-and-ends, tube-section, crush-or-bow,
   crack-length, design-load. Live already: bow (24·strc.bow), crack-length (24·strc.crack, .tough) and the source 24·strc.glass.
   Added here: the ends (both clamped four times the pinned load, one clamped and one free a quarter, a brace halfway four times), the
   plank's two ways (I = bh³/12, so the wide way carries (b/h)² times), and the crossover length L ≈ 44r of a solid steel rod.
   Numbers only from the page; post loads and rod radii are made-up cases.
   No link: design-load's length factors 0.65 and 2.1 and margin 1.7 give denominators past twelfths on almost any load. */
//@nl
const W_r24strc=(r,c)=>{ const o=[]; for(const [why,v] of c){ if(!v||!(v.p>0)||!(v.q>=1)||v.q>12||v.p>999||(r&&qe(v,r))||o.some(z=>qe(z[1],v))) continue; o.push([why,v]); } return o.slice(0,3); };
/* tube-section: a plank b/h times as wide as thick carries (b/h)² times the load stood the wide way */
nl('24·strc.plank',{cite:'the tube-section technique',mk:()=>({}),
  say:(p,x,nm)=>'a plank used as a post is '+nm+' times as wide as it is thick, and I = bh³/12 about each middle line; give how many times the bowing load it carries when held so it must bow the wide way',
  f:x=>{ if(!(x.p>0)||!(x.p>x.q)) return null; const r=qm(x,x); return r.q<=12&&r.p<=999?r:null; },
  w:x=>W_r24strc(qm(x,x),[['the width is not squared',x],['the thickness is cubed, so the ratio is cubed',qm(x,qm(x,x))],['the ratio is doubled, not squared',qm(x,Q(2))],['the plank is taken to bow the wide way anyway',Q(1)]]),
  ln:(x,p,r)=>'I_wide ÷ I_thin = (b/h)² = '+qs(x)+'² = '+r});
sd('24·strc.ratios','24·strc','width over thickness',()=>pick([2,3,4,5,6,Q(3,2),Q(5,2)]));
//@st
const SI_r24strc=v=>{ if(!v||!(v.p>0)||!(v.q>=1)) return false; for(const E of [9,6,3,0,-3,-6,-9]){ const k=1-E; let n=v.p, d=v.q; if(k>=0) n=n*Math.pow(10,k); else d=d*Math.pow(10,-k); if(n%d===0){ const t=n/d; if(t>=10&&t<10000) return true; } } return false; };
const OK_r24strc=v=>!!v&&v.p>0&&v.q>=1&&nice(v)&&SI_r24strc(v);
const V_r24strc=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!OK_r24strc(v)||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
/* length-and-ends: the pinned bowing load to the load with the ends changed, by the square of the length that bows */
T('24·strc.ends','24·strc','kilonewtons','kilonewtons','the length-and-ends technique',
  q=>{ const o=pk([['both ends clamped, so the half wave spans half the length',Q(4)],['braced sideways halfway up, so the length that can bow is halved',Q(4)],['clamped at the foot and free at the top, so the wave spans twice the length',Q(1,4)]].filter(([w,k])=>OK_r24strc(qm(q.v,k)))); return o?{w:o[0],k:o[1]}:null; },
  p=>'that is the load that just bows a post free to turn at both ends; the same post is now '+p.w+', and the bowing load goes as one over the square of the length that bows: find the new bowing load in kilonewtons',
  (p,x)=>qm(x,p.k),
  (p,x)=>V_r24strc(qm(x,p.k),[[qm(x,qe(p.k,Q(4))?Q(2):Q(1,2)),'the length is counted once, not squared'],[qd(x,p.k),'the change is used the wrong way round'],[qm(x,qm(p.k,p.k)),'the length is taken to the fourth power'],[x,'the ends are taken not to matter']]));
/* crush-or-bow: millimetres of radius of a solid steel rod to the crossover length, about 44 r */
T('24·strc.cross','24·strc','millimetres','millimetres','the crush-or-bow technique',
  q=>qf(q.v)<=200&&OK_r24strc(qm(q.v,Q(44)))?{}:null,
  ()=>'that is the radius of a solid round steel rod pinned at both ends; with E/σ about 800 the length at which it bows and crushes at once is π(r/2)√800, about 44 times the radius: find that length in millimetres',
  (p,x)=>qm(x,Q(44)),
  (p,x)=>V_r24strc(qm(x,Q(44)),[[qm(x,Q(22)),'the 22 diameters are counted as radii'],[qm(x,Q(88)),'the radius is taken as the half of I/A, doubling the length'],[qm(x,Q(800)),'the root of E/σ is not taken'],[qm(x,Q(28)),'π/2 is left off, keeping only √800']]));
//@src
S('24·strc.s_post','24·strc','kilonewtons','a pinned post’s bowing load',()=>{ const n=pk([100,120,200,250,440]), w=pk(WHO); return {v:Q(n),story:w+' presses a long steel post, pinned at both ends, on a test frame at '+AT()+': it bows at '+n+' kilonewtons.'}; });
S('24·strc.s_rod','24·strc','millimetres','a solid steel rod',()=>{ const n=pk([5,10,12,20,25]), w=pk(WHO); return {v:Q(n),story:w+' measures a solid round steel rod at '+AT()+': its radius is '+n+' millimetres.'}; });
