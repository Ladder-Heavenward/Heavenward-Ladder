/* 23·cvl Why Does a Slope Slide? (civil engineering, rung 23). Techniques: arrows and grip (factor of safety tan φ/tan β), grain push
   (σ′ = σ − u), stress circle (centre ½(σ₁ + σ₃), radius ½(σ₁ − σ₃): the live web already holds 23·cvl.radius), touching the grip line
   (radius = centre × sin φ), factor of safety dry and soaked. Numbers only from the page: φ = 35° with tan 35° = 0.700, grain push share
   about 0.75 soaked halfway down, about 0.51 soaked to the surface; the circle at centre 140, radius 60. Water pushes, squeezes, block
   weights and the 30° soil (sin 30° = ½) are made-up cases.
   No link: tan φ/tan β is not exact for the page's angles (35° and 25°), and the 0.51 share is not exact. */
//@nl
const W_r23cvl=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isInteger(v)&&v>0?Q(v):null):v; if(!q||!(q.p>0)||!(q.q>=1)||q.p>999||q.q>12||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
/* touching the grip line: the circle reaches the line when its radius is the centre times sin φ */
nl('23·cvl.touch',{cite:'the stress-circle technique',mk:()=>({}),
  say:(p,x,nm)=>'a stress circle for a point in soil is centred at '+nm+' kPa, and the soil’s grip angle is 30°, so sin φ = 1/2; the soil fails when the circle touches the grip line, its radius then the centre times sin φ: give that radius in kPa',
  f:x=>qpos(x)&&x.p<=1998?qm(x,Q(1,2)):null,
  w:x=>W_r23cvl(qm(x,Q(1,2)),[['the radius is taken as the whole centre',x],['the centre is divided by sin φ, not multiplied',qm(x,Q(2))],['the half is taken twice, as if the radius were half a difference again',qm(x,Q(1,4))]]),
  ln:(x,p,r)=>'radius = centre × sin 30° = '+qs(x)+' × 1/2 = '+r});
/* factor of safety soaked: the grip falls with the grain push share, the pull does not */
nl('23·cvl.soak',{cite:'the grain-push technique',mk:()=>pick([{s:Q(3,4),n:'soaked halfway down, where the page’s table puts the grain push at about three quarters of the total push'},{s:Q(1,2),n:'soaked so that, in this case, the grain push is half the total push'},{s:Q(2,3),n:'soaked so that, in this case, the grain push is two thirds of the total push'}]),
  say:(p,x,nm)=>'a slope has a factor of safety of '+nm+' when dry; it is then '+p.n+'; only the grain push grips, so give the factor of safety soaked',
  f:(x,p)=>qpos(x)&&x.q<=4&&x.p<=40?qm(x,p.s):null,
  w:(x,p)=>W_r23cvl(qm(x,p.s),[['the water is taken to leave the factor as it was',x],['the factor is divided by the share, as if water added grip',qd(x,p.s)],['the water’s share is used, not the grain’s',qm(x,qsub(Q(1),p.s))]]),
  ln:(x,p,r)=>'F soaked = F dry × grain share = '+qs(x)+' × '+qs(p.s)+' = '+r});
sd('23·cvl.counts','23·cvl','factors of safety and circle centres',()=>pick([pick([Q(3,2),Q(2),Q(3),Q(4,3),Q(6,5),Q(5,4)]),pick([80,100,120,140,160,180,200])]));
//@st
const SI_r23cvl=v=>{ if(!v||!(v.p>0)||!(v.q>=1)) return false; for(const E of [9,6,3,0,-3,-6,-9]){ const k=1-E; let n=v.p, d=v.q; if(k>=0) n=n*Math.pow(10,k); else d=d*Math.pow(10,-k); if(n%d===0){ const t=n/d; if(t>=10&&t<10000) return true; } } return false; };
const OK_r23cvl=v=>!!v&&v.p>0&&v.q>=1&&nice(v)&&SI_r23cvl(v);
const V_r23cvl=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!OK_r23cvl(v)||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
const SB_r23cvl=(a,b)=>qa(a,qn(b));
/* grip: kilonewtons pressing in to kilonewtons of grip, times tan φ = 0.700 for the page's sand */
T('23·cvl.grip','23·cvl','kilonewtons','kilonewtons','the grip technique',
  q=>OK_r23cvl(qm(q.v,Q(7,10)))?{}:null,
  ()=>'that is the part of a soil block’s weight pressing in square to a dry slope; the sand’s grip angle is 35°, tan 35° = 0.700, and the slide it resists is the push across times tan φ: find that grip in kilonewtons',
  (p,x)=>qm(x,Q(7,10)),
  (p,x)=>V_r23cvl(qm(x,Q(7,10)),[[qd(x,Q(7,10)),'the push is divided by tan φ, not multiplied'],[x,'the whole push is taken as grip'],[qm(x,Q(3,10)),'one less tan φ is used, as if it were a share left over']]));
/* grain push: total push less the water's push, kilopascals to kilopascals */
T('23·cvl.grain','23·cvl','kilopascals','kilopascals','the grain-push technique',
  q=>{ const u=pk([10,20,30,40,50].filter(u=>qf(q.v)>u+5&&qf(q.v)<=900&&OK_r23cvl(SB_r23cvl(q.v,Q(u))))); return u?{u}:null; },
  p=>'that is the total push across a cut in wet soil, and the water in the pores pushes outward at '+p.u+' kilopascals; only the push of grain on grain grips, so find that grain push in kilopascals',
  (p,x)=>SB_r23cvl(x,Q(p.u)),
  (p,x)=>V_r23cvl(SB_r23cvl(x,Q(p.u)),[[qa(x,Q(p.u)),'the water’s push is added, as if water made the soil heavier'],[x,'the total push is taken to grip'],[Q(p.u),'the water’s push is taken as the grain push']]),{par:1});
/* stress circle: the largest squeeze to the circle's centre, with the smallest squeeze stated */
T('23·cvl.centre','23·cvl','kilopascals','kilopascals','the stress-circle technique',
  q=>{ const s=pk([20,40,60,80,100].filter(s=>qf(q.v)>s&&qf(q.v)<=900&&OK_r23cvl(qm(qa(q.v,Q(s)),Q(1,2))))); return s?{s}:null; },
  p=>'that is the largest squeeze at a point deep in the soil, and the smallest, square to it, is '+p.s+' kilopascals; every cut through the point lies on one circle centred at the average of the two: find that centre in kilopascals',
  (p,x)=>qm(qa(x,Q(p.s)),Q(1,2)),
  (p,x)=>V_r23cvl(qm(qa(x,Q(p.s)),Q(1,2)),[[qm(SB_r23cvl(x,Q(p.s)),Q(1,2)),'the radius, half the difference, is given instead'],[qa(x,Q(p.s)),'the sum is not halved'],[qm(x,Q(1,2)),'the smallest squeeze is left out']]),{par:1});
//@src
S('23·cvl.s_cell','23·cvl','kilopascals','a squeeze test in a cell',()=>{ const n=pk([80,100,120,140,160,200]), w=pk(WHO); return {v:Q(n),story:w+' squeezes a sample of soil in a sealed cell at '+AT()+' and reads the largest squeeze at failure: '+n+' kilopascals.'}; });
S('23·cvl.s_block','23·cvl','kilonewtons','a block of soil on a slope',()=>{ const n=pk([50,100,150,200,300,400]), w=pk(WHO); return {v:Q(n),story:w+' works out, at '+AT()+', the part of a soil block’s weight that presses square into a cutting: '+n+' kilonewtons.'}; });
