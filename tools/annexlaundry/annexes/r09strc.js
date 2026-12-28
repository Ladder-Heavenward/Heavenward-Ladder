/* 9·strc Why Is Carbon Fibre Stiff One Way and Soft the Other? (structural, rung 9). Techniques: two-bounds (the one named technique;
   the along and across averages of footings 1 to 3 are its two bounds), and stiffness per weight (footing 5, which names no
   technique, so it is cited by the page's own words, "the stiffness-per-weight measure").
   The live web already has 9·strc.mix (percent to gigapascals, the upper bound), 9·strc.upper (number link) and a seed of shares;
   this file adds the lower bound, which the web lacked, and stiffness per weight.
   Numbers only from the page: fibre 6 or 4 GPa with glue 1 GPa (the standing question's case), share 0.6 giving 2 across;
   densities 1.6 (carbon layup), 2.5 (glass fibre), 1.2 (epoxy) tonnes a cubic metre; stiffnesses 139, 72, 8.6 (as 43/5) GPa.
   Carbon 230 with epoxy 3.5 is left out of the lower bound: its numbers never come out as a small fraction. */
//@nl
const W_r09strc=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isFinite(v)&&Number.isInteger(v)?Q(v):null):v; if(!q||!(q.p>0)||!(q.q>=1)||q.p>999||q.q>12||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
/* two-bounds: the lower bound, the softnesses averaged by share and turned back into a stiffness */
nl('9·strc.lower',{cite:'the two-bounds technique',mk:()=>pick([{a:6,b:1},{a:4,b:1},{a:3,b:1},{a:2,b:1}]),
  say:(p,x,nm)=>'a mix holds the share '+nm+' of a fibre of stiffness '+p.a+' gigapascals and the rest of a glue of stiffness '+p.b+'; give the lower bound on its stiffness, the share-weighted average of the softnesses turned back into a stiffness',
  f:(x,p)=>{ if(!qpos(x)||!qlt(x,Q(1))) return null; return qi(qa(qd(x,Q(p.a)),qd(qsub(Q(1),x),Q(p.b)))); },
  w:(x,p)=>W_r09strc(qi(qa(qd(x,Q(p.a)),qd(qsub(Q(1),x),Q(p.b)))),[['the stiffnesses are averaged by share, which gives the upper bound',qa(qm(x,Q(p.a)),qm(qsub(Q(1),x),Q(p.b)))],['the softnesses are added without their shares',Q(p.a*p.b,p.a+p.b)],['the averaged softness is not turned back into a stiffness',qa(qd(x,Q(p.a)),qd(qsub(Q(1),x),Q(p.b)))],['the plain average of the two stiffnesses is taken',Q(p.a+p.b,2)]]),
  ln:(x,p,r)=>'1 ÷ ('+qs(x)+'/'+p.a+' + (1 − '+qs(x)+')/'+p.b+') = '+r});
/* stiffness per weight: a material's stiffness over its density */
nl('9·strc.perwt',{cite:'the stiffness-per-weight measure',mk:()=>pick([{m:'a carbon layup',r:Q(8,5)},{m:'glass fibre',r:Q(5,2)},{m:'epoxy glue',r:Q(6,5)}]),
  say:(p,x,nm)=>'a strip of '+p.m+' has stiffness '+nm+' gigapascals and density '+qs(p.r)+' tonnes a cubic metre; give its stiffness per weight, stiffness over density',
  f:(x,p)=>qpos(x)&&qlt(x,Q(300))?qd(x,p.r):null,
  w:(x,p)=>W_r09strc(qd(x,p.r),[['the stiffness is multiplied by the density',qm(x,p.r)],['the density is put over the stiffness',qd(p.r,x)],['the density is left out, as if stiffer always meant better',x],['the density is taken off the stiffness, “per” read as less',qlt(p.r,x)?qsub(x,p.r):null]]),
  ln:(x,p,r)=>qs(x)+' ÷ '+qs(p.r)+' = '+r});
sd('9·strc.cases','9·strc','shares of fibre and stiffnesses',()=>pick([pick([Q(3,5),Q(1,2),Q(2,5),Q(1,5),Q(4,5)]),pick([8,16,24,72,139,200])]));
//@st
const V_r09strc=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!v||!(v.p>0)||!(v.q>=1)||v.p>99999||v.q>12||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
const F_r09strc=a=>a.p/a.q, lo_r09strc=(f,a,b)=>qd(Q(100*a*b),qa(qm(f,Q(b)),qm(qa(Q(100),qn(f)),Q(a))));
/* two-bounds: the share of fibre, in percent, to the lower bound on the mix's stiffness, across the fibres */
T('9·strc.across','9·strc','percent','gigapascals','the two-bounds technique',
  (q,c)=>{ if(!(q.v.p>0)||!(q.v.q>=1)||F_r09strc(q.v)>=100) return null; const m=pk([[6,1],[4,1]].filter(([a,b])=>nice(lo_r09strc(q.v,a,b)))); return m?{a:m[0],b:m[1]}:null; },
  p=>'that is the share of a mix, by cross-section, that is fibre of stiffness '+p.a+' gigapascals, the rest glue of stiffness '+p.b+'; pulled across the fibres, the softnesses, one over stiffness, add by share, and that gives the lower bound on any layup: find the across-stiffness in gigapascals',
  (p,x)=>lo_r09strc(x,p.a,p.b),
  (p,x)=>V_r09strc(lo_r09strc(x,p.a,p.b),[[qd(qa(qm(x,Q(p.a)),qm(qa(Q(100),qn(x)),Q(p.b))),Q(100)),'the stiffnesses are averaged by share, which is the along-stiffness'],[Q(p.a*p.b,p.a+p.b),'the softnesses are added without their shares'],[Q(p.a+p.b,2),'the plain average of the two stiffnesses is taken'],[qd(qa(qd(x,Q(p.a)),qd(qa(Q(100),qn(x)),Q(p.b))),Q(100)),'the averaged softness is not turned back into a stiffness']]));
//@src
S('9·strc.s_layup','9·strc','percent','the fibre in a layup',()=>{ const n=pk([20,40,50,60,80]), w=pk(WHO); return {v:Q(n),story:w+' cuts a test strip from a sheet of fibre and glue at '+AT()+': '+n+'% of its cross-section is fibre.'}; });
