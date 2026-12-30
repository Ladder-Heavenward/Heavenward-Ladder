/* 29·nav5 How Is a Map Made From the Globe? (navigation). Techniques: slope-grid ellipse, cone-chart, plan-and-legs, equal-cube,
   square-world, tilted-photo. Numbers only from the page: A = (1, s; 0, 1) with s = −λ sin φ, AᵀA = (1, s; s, 1 + s²), det A = 1,
   its stretches t with t² − (2 + s²) t + 1 = 0; sin ω = (a − b)/(a + b); the area cone's n = (sin φ₁ + sin φ₂)/2, sin 30° = 1/2;
   six faces, every cell 4π over six times the cells; a point is laid flat at h / tan α (6000 m at 30°, 10.4 km).
   Made-up teaching cases: a point seen where tan α is 3/4, 1, 4/3, 3/2 or 2.
   No link: the plan-and-legs waypoints come from tan φ = tan φₘ cos(λ − λₘ), not exact; the square-world integral is not a
   step on a number. */
//@nl
/* slope-grid ellipse: the two stretches of AᵀA add to its diagonal, 1 + (1 + s²) */
nl('29·nav5.trace',{cite:'the slope-grid ellipse technique',mk:()=>({}),
  say:(p,x,nm)=>'a map’s grid from ground steps to map steps is A with first row 1, s and second row 0, 1, where s = '+nm+', so AᵀA has rows 1, s and s, 1 + s²; give the sum of the two stretches of AᵀA, the t’s of t² − (2 + s²) t + 1 = 0',
  f:x=>x.p>0&&x.p<=6*x.q?qa(Q(2),qm(x,x)):null,
  w:x=>{ const r=qa(Q(2),qm(x,x)), o=[]; [['s is not squared',qa(Q(2),x)],['only the lower corner 1 + s² is taken',qa(Q(1),qm(x,x))],['the product of the stretches, det AᵀA = 1, is given instead',Q(1)],['the two 1s are left out',qm(x,x)]].forEach(([why,v])=>{ if(v.p>0&&!qe(v,r)&&!o.some(z=>qe(z[1],v))) o.push([why,v]); }); return o.slice(0,3); },
  ln:(x,p,r)=>'1 + (1 + '+qs(x)+'²) = '+r});
/* slope-grid ellipse: on an area-keeping map b = 1/a, so sin ω = (a − b)/(a + b) = (a² − 1)/(a² + 1) */
nl('29·nav5.bend',{cite:'the slope-grid ellipse technique',mk:()=>({}),
  say:(p,x,nm)=>'a map keeps areas, so the half axes of its stretch ellipse multiply to 1, and the long half axis is '+nm+'; give sin ω = (a − b)/(a + b), ω the largest turn of a direction',
  f:x=>{ if(!(x.p>x.q)) return null; const b=qi(x); return qd(qsub(x,b),qa(x,b)); },
  w:x=>{ const b=qi(x), r=qd(qsub(x,b),qa(x,b)), o=[]; [['the difference is not divided by the sum',qsub(x,b)],['b is taken as 1, not 1/a',qd(qsub(x,Q(1)),qa(x,Q(1)))],['the fraction is turned upside down',qd(qa(x,b),qsub(x,b))],['the difference is put over the long axis only',qd(qsub(x,b),x)]].forEach(([why,v])=>{ if(v.p>0&&!qe(v,r)&&!o.some(z=>qe(z[1],v))) o.push([why,v]); }); return o.slice(0,3); },
  ln:(x,p,r)=>'b = 1 ÷ '+qs(x)+' = '+qs(qi(x))+'; ('+qs(x)+' − '+qs(qi(x))+') ÷ ('+qs(x)+' + '+qs(qi(x))+') = '+r});
/* cone-chart: the area cone true on two parallels has n = (sin φ₁ + sin φ₂)/2; one of them at 30° */
nl('29·nav5.cone',{cite:'the cone-chart technique',mk:()=>({}),
  say:(p,x,nm)=>'an area-keeping cone chart is made true on the parallel 30°, whose sine is 1/2, and on a second parallel whose sine is '+nm+'; give its n, the average of the two sines',
  f:x=>x.p>0&&x.p<=x.q?qd(qa(Q(1,2),x),Q(2)):null,
  w:x=>{ const r=qd(qa(Q(1,2),x),Q(2)), o=[]; [['the sum is not halved',qa(Q(1,2),x)],['the sines are multiplied',qm(Q(1,2),x)],['the 30° parallel is left out',qd(x,Q(2))],['the sine of 30° is taken as 1',qd(qa(Q(1),x),Q(2))]].forEach(([why,v])=>{ if(v.p>0&&!qe(v,r)&&!o.some(z=>qe(z[1],v))) o.push([why,v]); }); return o.slice(0,3); },
  ln:(x,p,r)=>'(1/2 + '+qs(x)+') ÷ 2 = '+r});
/* equal-cube: six square arrays of n × n cells */
nl('29·nav5.cells',{cite:'the equal-cube technique',mk:()=>({}),
  say:(p,x,nm)=>'a picture of the whole sky is kept on the six faces of a cube, each face a square array '+nm+' cells on a side, every cell covering the same sky; give how many cells share the 4π of the sky',
  f:x=>{ const n=wh(x); return n&&n>=2&&n<=12?Q(6*n*n):null; },
  w:x=>{ const n=wh(x); return [['one face only is counted',Q(n*n)],['the side is not squared',Q(6*n)],['the cube is taken to have four faces',Q(4*n*n)]]; },
  ln:(x,p,r)=>'6 × '+qs(x)+'² = '+r});
sd('29·nav5.vals','29·nav5','grid entries, half axes, sines and cells on a side',()=>pick([Q(1,2),Q(3,4),Q(1),Q(2),Q(3),Q(3,2),Q(4,5),Q(3,5),4,6,8,10,12]));
//@st
const D1_r29nav5=v=>{ if(!v||!(v.p>0)||v.q<1) return false; let f=v.p/v.q; if(!isFinite(f)) return false; while(f>=1000) f/=1000; while(f<1) f*=1000; return f>=1&&f<=999.9&&Math.abs(Math.round(f*10)-f*10)<1e-6; };
const V_r29nav5=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!D1_r29nav5(v)||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
/* tilted-photo: the aircraft's height to how far out a point is laid flat, h / tan α; tan α is a dealt case */
T('29·nav5.flat','29·nav5','metres','metres','the tilted-photo technique',
  q=>{ const t=pk([Q(3,4),Q(1),Q(4,3),Q(3,2),Q(2)].filter(t=>{ const v=qd(q.v,t); return qf(q.v)>=300&&qf(q.v)<=12000&&D1_r29nav5(v); })); return t?{t}:null; },
  p=>'that is the height of an aircraft above flat ground; a point in its tilted photo is seen below level at an angle α with tan α = '+qs(p.t)+', and is laid flat at the height over tan α from the spot below the aircraft: find that distance in metres',
  (p,x)=>qd(x,p.t),
  (p,x)=>V_r29nav5(qd(x,p.t),[[qm(x,p.t),'the height is multiplied by tan α'],[x,'the point is taken to lie as far out as the aircraft is high'],[qd(x,qa(p.t,Q(1))),'1 is added to tan α']]));
//@src
S('29·nav5.s_height','29·nav5','metres','a survey aircraft’s height',()=>{ const n=pk([1200,3000,3600,4500,6000,7200]), w=pk(WHO); return {v:Q(n),story:w+' flies a survey camera over flat ground near '+AT()+' at a height of '+n.toLocaleString('en-US')+' metres.'}; });
