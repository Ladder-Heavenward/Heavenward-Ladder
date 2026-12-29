/* 27·strc How Do Plies at Angles Share a Load? (structural, rung 27). Techniques: netting, turned-ply, stack, strength-surface,
   two-strength, cone.
   Numbers from the page: a thin pipe pulled pr/t round and pr/2t along; fibres at α carry cos²α along and sin²α round, so tan²α = 2,
   cos²α = 1/3 and σ_f t_f = 3pr/2; carbon ply Q₁₁, Q₂₂, Q₁₂, Q₆₆ = 141, 10, 3, 5 GPa, turned 45° giving (141 + 2(3 + 10) + 10)/4,
   about 44; the cone β = 6 sin φ/(3 − sin φ), 1.2 at 30°; a squeeze test at 30° fails at σ₁ = 3σ₃ (100 kPa to 300). The bottle's
   radius and wall, the glass ply and the soils given by the sine of their grip angle are made-up cases.
   No link: the stack sums need each ply's turned grid and heights together, more than one number in hand; the strength surfaces give a
   margin R through a square root or a quadratic root, which is not exact for the page's strengths. */
//@nl
const W_r27strc=(r,c)=>{ const o=[]; for(const [why,v] of c){ if(!v||!(v.p>0)||!(v.q>=1)||v.q>12||v.p>999||(r&&qe(v,r))||o.some(z=>qe(z[1],v))) continue; o.push([why,v]); } return o.slice(0,3); };
const G_r27strc=v=>v&&v.p>0&&v.q>=1&&v.q<=12&&v.p<=999?v:null;
/* netting: fibres balanced for a round pull r times the along pull have tan²α = r; the share of their pull carried along is cos²α = 1/(1 + r) */
nl('27·strc.share',{cite:'the netting technique',mk:()=>({}),
  say:(p,x,nm)=>'a wound pipe’s round pull is '+nm+' times its along pull, and its fibres are laid at the angle α to the axis that carries both with the fibres alone, so tan²α is that ratio; give cos²α, the share of the fibres’ pull carried along the pipe',
  f:x=>x.p>0?G_r27strc(qi(qa(Q(1),x))):null,
  w:x=>W_r27strc(qi(qa(Q(1),x)),[['sin²α, the share carried round, is given',qd(x,qa(Q(1),x))],['tan²α is turned over and taken as cos²α',qi(x)],['the fibres are taken to share the load evenly, as at 45°',Q(1,2)],['tan α is taken as the ratio, not tan²α',qi(qa(Q(1),qm(x,x)))]]),
  ln:(x,p,r)=>'cos²α = 1 ÷ (1 + tan²α) = 1 ÷ (1 + '+qs(x)+') = '+r});
/* turned-ply: the stiffness along x of a ply turned 45°, (Q₁₁ + 2(Q₁₂ + 2Q₆₆) + Q₂₂)/4 */
nl('27·strc.turn',{cite:'the turned-ply technique',mk:()=>pick([{a:3,b:10,c:5,n:'carbon'},{a:2,b:8,c:4,n:'glass'}]),
  say:(p,x,nm)=>'a '+p.n+' ply has Q₁₁ = '+nm+' GPa along its fibres, Q₂₂ = '+p.b+', Q₁₂ = '+p.a+' and Q₆₆ = '+p.c+' GPa, and is laid at 45° to the panel’s x direction; with Q̄₁₁ = Q₁₁c⁴ + 2(Q₁₂ + 2Q₆₆)s²c² + Q₂₂s⁴, give its stiffness along x in GPa',
  f:(x,p)=>{ const n=wh(x); return n&&n>p.b&&n<=400?G_r27strc(qd(qa(x,Q(2*(p.a+2*p.c)+p.b)),Q(4))):null; },
  w:(x,p)=>W_r27strc(qd(qa(x,Q(2*(p.a+2*p.c)+p.b)),Q(4)),[['the plain average of the stiffnesses along and across is taken',qd(qa(x,Q(p.b)),Q(2))],['the slide term is left out',qd(qa(x,Q(p.b)),Q(4))],['the 2 before Q₆₆ is left out',qd(qa(x,Q(2*(p.a+p.c)+p.b)),Q(4))],['c and s are taken as ½, not their squares',qd(qa(x,Q(2*(p.a+2*p.c)+p.b)),Q(2))]]),
  ln:(x,p,r)=>'c⁴ = s²c² = s⁴ = 1/4: ('+qs(x)+' + 2('+p.a+' + 2 × '+p.c+') + '+p.b+') ÷ 4 = '+r});
/* cone: the slope of the breaking cone fitted to a grip angle, β = 6 sin φ/(3 − sin φ) */
nl('27·strc.cone',{cite:'the cone technique',mk:()=>({}),
  say:(p,x,nm)=>'a soil with no grip at zero push has a grip line whose angle has sine '+nm+'; a breaking cone s = βp is fitted to it through squeeze tests: give β = 6 sin φ ÷ (3 − sin φ)',
  f:x=>x.p>0&&x.p<x.q?G_r27strc(qd(qm(Q(6),x),qsub(Q(3),x))):null,
  w:x=>W_r27strc(qd(qm(Q(6),x),qsub(Q(3),x)),[['the sine is added below, not taken away',qd(qm(Q(6),x),qa(Q(3),x))],['the circle’s ratio (1 + sin φ)/(1 − sin φ) is given',qd(qa(Q(1),x),qsub(Q(1),x))],['the 3 − sin φ below is left out',qm(Q(6),x)],['the 6 is taken as 3',qd(qm(Q(3),x),qsub(Q(3),x))]]),
  ln:(x,p,r)=>'β = 6 × '+qs(x)+' ÷ (3 − '+qs(x)+') = '+r});
sd('27·strc.inputs','27·strc','pull ratios, sines and stiffnesses',()=>pick([2,3,Q(1,2),Q(1,3),Q(3,5),Q(1,4),141,138,40,72,Q(1,2)]));
//@st
const S4_r27strc=v=>{ const f=qf(v); return f>=0.001&&f<100000&&Math.abs(Number(f.toPrecision(4))-f)<=1e-9*f; };
const V_r27strc=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!v||!(v.p>0)||!nice(v)||!S4_r27strc(v)||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
/* netting: a bottle's pressure to the pull in its fibres, σ_f = 3pr/(2t_f) */
T('27·strc.wind','27·strc','megapascals','megapascals','the netting technique',
  q=>{ const c=pk([[100,5],[150,5],[100,6],[80,4],[120,4],[60,3]].filter(([r,t])=>{ const v=qm(q.v,Q(3*r,2*t)); return nice(v)&&S4_r27strc(v)&&qf(v)<=4000; })); return c?{r:c[0],t:c[1]}:null; },
  p=>'that is the pressure in a gas bottle '+p.r+' mm in radius, wound from carbon fibre at about 54.7° to its axis with fibres '+p.t+' mm thick in all that carry the load alone; their thickness times their pull is 3pr/2, the round and along loads added: find the pull in the fibres in megapascals',
  (p,x)=>qm(x,Q(3*p.r,2*p.t)),
  (p,x)=>V_r27strc(qm(x,Q(3*p.r,2*p.t)),[[qm(x,Q(p.r,p.t)),'the metal wall’s pr/t, the round pull alone, is used'],[qm(x,Q(p.r,2*p.t)),'only the along pull pr/2t is carried'],[qm(x,Q(3*p.r,p.t)),'the 2 below is left out'],[qm(x,Q(2*p.r,3*p.t)),'the 3/2 is turned over']]));
/* cone: the side squeeze of a soil test to the top squeeze at failure, σ₁ = σ₃(1 + sin φ)/(1 − sin φ) */
T('27·strc.squeeze','27·strc','kilopascals','kilopascals','the cone technique',
  q=>{ const c=pk([[Q(1,2),'1/2, an angle of 30°'],[Q(1,3),'1/3'],[Q(3,5),'3/5']].filter(c=>{ const v=qm(q.v,qd(qa(Q(1),c[0]),qa(Q(1),qn(c[0])))); return nice(v)&&S4_r27strc(v)&&qf(v)<=50000; })); return c?{s:c[0],t:c[1]}:null; },
  p=>'that is the side squeeze held on a soil sample in a squeeze test; the soil has no grip at zero push and its grip line’s angle has sine '+p.t+', and the top squeeze is raised until the stress circle touches the line, at (1 + sin φ)/(1 − sin φ) times the side squeeze: find the top squeeze at failure in kilopascals',
  (p,x)=>qm(x,qd(qa(Q(1),p.s),qa(Q(1),qn(p.s)))),
  (p,x)=>V_r27strc(qm(x,qd(qa(Q(1),p.s),qa(Q(1),qn(p.s)))),[[qm(x,qd(qa(Q(1),qn(p.s)),qa(Q(1),p.s))),'the ratio is turned over'],[qm(x,qa(Q(1),p.s)),'the bottom 1 − sin φ is left out'],[qm(x,qd(qm(Q(6),p.s),qa(Q(3),qn(p.s)))),'the cone’s β is used as the ratio of the squeezes'],[x,'an equal squeeze is taken to break it']]));
//@src
S('27·strc.s_bottle','27·strc','megapascals','a gas bottle’s pressure',()=>{ const n=pk([20,25,30,35,40,70]), w=pk(WHO); return {v:Q(n),story:w+' fills a wound gas bottle at '+AT()+' to '+n+' megapascals.'}; });
S('27·strc.s_soil','27·strc','kilopascals','a soil squeeze test',()=>{ const n=pk([50,100,150,200,300]), w=pk(WHO); return {v:Q(n),story:w+' sets a soil sample in a squeeze test at '+AT()+' and holds its side squeeze at '+n+' kilopascals.'}; });
