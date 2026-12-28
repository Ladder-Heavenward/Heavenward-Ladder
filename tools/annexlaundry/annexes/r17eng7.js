/* 17·eng7 Why Does a Rocket Drop Its Stages? (design methods, rung 17). Techniques: log-budget, thin-slice, staging, spend-the-budget.
   Numbers only from the page: the mass ratio R is full over empty; the share left after the burn is 1/R; the payload share is
   (1/R − ε)/(1 − ε) for a dry share ε; stages' mass ratios multiply; a rider's adapter (0.1 t) counts against the payload.
   Ratios, dry shares, stage counts and rider sizes are cases chosen so the shares come out exact.
   No link: the speed a burn adds, u ln R, and the sealed reserve, m(1 − e^(−Δv/u)), are never rational for rational ratios. */
//@nl
const W3_r17eng7=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isInteger(v)&&v>0?Q(v):null):v; if(!q||!(q.p>0)||!(q.q>=1)||q.p>999||q.q>12||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
/* staging: k equal stages each of mass ratio r give the whole ratio rᵏ */
nl('17·eng7.stack',{cite:'the staging technique',mk:()=>({k:pick([2,3])}),
  say:(p,x,nm)=>'a rocket has '+p.k+' equal stages, each reaching a mass ratio of '+nm+', and each is dropped when empty; the stages’ speeds add, so give the mass ratio of the whole climb',
  f:(x,p)=>{ const n=wh(x); return n&&n>=2&&Math.pow(n,p.k)<=999?Q(Math.pow(n,p.k)):null; },
  w:(x,p)=>{ const n=wh(x); return W3_r17eng7(Q(Math.pow(n,p.k)),[['the stages’ mass ratios are added',n*p.k],['one stage too few is multiplied in',Math.pow(n,p.k-1)],['the stages are taken as one ratio plus the stage count',n+p.k],['the ratio is squared whatever the stage count',n*n]]); },
  ln:(x,p,r)=>qs(x)+' to the power '+p.k+' = '+r});
/* staging: a whole mass ratio split equally between k stages, each reaching its k-th root */
nl('17·eng7.split',{cite:'the staging technique',mk:()=>({k:pick([2,2,3])}),
  say:(p,x,nm)=>'a climb needs a whole mass ratio of '+nm+', split equally between '+p.k+' stages whose ratios multiply; give the mass ratio each stage must reach',
  f:(x,p)=>{ const n=wh(x); if(!(n>=4)||n>999) return null; const s=Math.round(Math.pow(n,1/p.k)); return s>=2&&Math.pow(s,p.k)===n?Q(s):null; },
  w:(x,p)=>{ const n=wh(x), s=Math.round(Math.pow(n,1/p.k)); return W3_r17eng7(Q(s),[['the whole ratio is shared out, as if ratios added',Q(n,p.k)],['each stage is given the whole ratio',n],['the ratio is shared out after one is taken off',Q(n-1,p.k)],['the square root is taken whatever the stage count',Number.isInteger(Math.sqrt(n))?Math.sqrt(n):null]]); },
  ln:(x,p,r)=>(p.k===2?'the square root':'the cube root')+' of '+qs(x)+' = '+r});
sd('17·eng7.ratios','17·eng7','mass ratios',()=>pick([2,3,4,5,6,8,9,10,16,25,27,36,64,100]));
//@st
const OK_r17eng7=(v,u)=>{ if(!v||!(v.p>0)||!(v.q>=1)||!Number.isInteger(v.p)||!nice(v)) return false; const B={grams:[-6,3],metres:[-9,3],newtons:[-6,9],joules:[-9,9],litres:[-3,0],volts:[-9,9],amps:[-9,9],ohms:[-3,9],seconds:[-9,0],pascals:[-3,9],watts:[-3,9]};
  const w0=String(u||'').split(' ')[0], T=BigInt(10);
  for(const [w,e] of [['giga',9],['mega',6],['kilo',3],['milli',-3],['micro',-6],['nano',-9],['',0]]){ if(!w0.startsWith(w)) continue; const b=w0.slice(w.length); if(!B[b]) continue; const [lo,hi]=B[b];
    for(const E of [-9,-6,-3,0,3,6,9]){ if(E<lo||E>hi) continue; const k=e-E+1; let n=BigInt(v.p), d=BigInt(v.q); if(k>=0) n*=T**BigInt(k); else d*=T**BigInt(-k); if(n%d!==BigInt(0)) continue; const t=n/d; if(t>=BigInt(10)&&t<BigInt(10000)) return true; } return false; }
  return qf(v)<=9999&&(v.q===1||qf(v)*v.q<=99999); };
const V_r17eng7=(r,u,c)=>{ const o=[]; for(const [v,why] of c){ if(!OK_r17eng7(v,u)||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
const G_r17eng7=(r,u,c)=>OK_r17eng7(r,u)&&V_r17eng7(r,u,c).length>=3;
const sub_r17eng7=(a,b)=>qa(a,qn(b));
/* log-budget: tonnes of an empty stage to the tonnes of propellant for a mass ratio R, empty times (R − 1) */
T('17·eng7.prop','17·eng7','tonnes','tonnes','the log-budget technique',
  q=>{ if(!(q.v.p>0)) return null; const R=pk([3,4,5,6,8,10].filter(R=>qf(q.v)*R<=2000&&G_r17eng7(qm(q.v,Q(R-1)),'tonnes',[[qm(q.v,Q(R)),''],[qd(q.v,Q(R)),''],[qm(q.v,Q(R+1)),''],[qm(q.v,Q(2*(R-1))),'']]))); return R?{R}:null; },
  p=>'that is the mass of a stage empty, tanks, engines and payload, and the speed asked needs a mass ratio, full over empty, of '+p.R+': find the propellant it must carry, in tonnes',
  (p,x)=>qm(x,Q(p.R-1)),
  (p,x)=>V_r17eng7(qm(x,Q(p.R-1)),'tonnes',[[qm(x,Q(p.R)),'the full mass is given, not the propellant'],[qd(x,Q(p.R)),'the ratio is taken as empty over full'],[qm(x,Q(p.R+1)),'the empty mass is added to the ratio, not taken from it'],[qm(x,Q(2*(p.R-1))),'the propellant is counted twice, as if doubling it doubled the speed']]));
/* log-budget: tonnes at launch to the tonnes left after the burn, the share 1/R */
T('17·eng7.left','17·eng7','tonnes','tonnes','the log-budget technique',
  (q,c)=>{ if(!(q.v.p>0)) return null; const R=pk([2,3,4,5,8,10].filter(R=>G_r17eng7(qd(q.v,Q(R)),'tonnes',[[qm(q.v,Q(R-1,R)),''],[qm(q.v,Q(R)),''],[qd(q.v,Q(R-1)),''],[qd(q.v,Q(2*R)),'']]))); return R?{R}:null; },
  p=>'that is a stage’s launch mass, and the burn reaches a mass ratio, full over empty, of '+p.R+', so it leaves only the share 1/'+p.R+' for tanks, engines and payload: find what is left after the burn, in tonnes',
  (p,x)=>qd(x,Q(p.R)),
  (p,x)=>V_r17eng7(qd(x,Q(p.R)),'tonnes',[[qm(x,Q(p.R-1,p.R)),'the propellant burned is given, not what is left'],[qm(x,Q(p.R)),'the ratio is multiplied in, not divided'],[qd(x,Q(p.R-1)),'the ratio is taken as propellant over empty'],[qd(x,Q(2*p.R)),'the share is halved again, as if the ratio were counted twice']]));
/* thin-slice: tonnes at launch to tonnes of payload, the share (1/R − ε)/(1 − ε) */
T('17·eng7.slice','17·eng7','tonnes','tonnes','the thin-slice technique',
  (q,c)=>{ if(!(q.v.p>0)) return null; const C=pk([[4,Q(1,10)],[5,Q(1,10)],[2,Q(1,5)],[3,Q(1,9)],[4,Q(1,7)],[2,Q(1,10)],[5,Q(1,9)]].filter(([R,e])=>{ const s=qd(sub_r17eng7(Q(1,R),e),sub_r17eng7(Q(1),e)); return qf(q.v)<=1000&&G_r17eng7(qm(q.v,s),'tonnes',[[qd(q.v,Q(R)),''],[qm(q.v,sub_r17eng7(Q(1,R),e)),''],[qm(q.v,e),''],[qm(q.v,qd(qa(Q(1,R),e),qa(Q(1),e))),'']]); })); return C?{R:C[0],e:C[1]}:null; },
  p=>'that is the launch mass of a one-stage rocket that must reach a mass ratio of '+p.R+' with a dry share, empty over empty plus propellant, of '+qs(p.e)+'; its payload share is (1/R − ε) ÷ (1 − ε): find the payload, in tonnes',
  (p,x)=>qm(x,qd(sub_r17eng7(Q(1,p.R),p.e),sub_r17eng7(Q(1),p.e))),
  (p,x)=>V_r17eng7(qm(x,qd(sub_r17eng7(Q(1,p.R),p.e),sub_r17eng7(Q(1),p.e))),'tonnes',[[qd(x,Q(p.R)),'the structure is forgotten, so all that is left after the burn is taken as payload'],[qm(x,sub_r17eng7(Q(1,p.R),p.e)),'the difference is not divided by 1 − ε'],[qm(x,p.e),'the dry share is taken as the payload share'],[qm(x,qd(qa(Q(1,p.R),p.e),qa(Q(1),p.e))),'the structure is added, not taken off']]));
/* spend-the-budget: tonnes a launcher can carry to the tonnes left unused by a main satellite and k riders with 0.1 t adapters */
T('17·eng7.spare','17·eng7','tonnes','tonnes','the spend-the-budget technique',
  (q,c)=>{ if(!(q.v.p>0)) return null; const C=pk([1,2,3,4,5,6,8,10,15,20].flatMap(m=>[1,2,3].flatMap(k=>[Q(3,10),Q(1,2)].map(r=>[m,k,r])))
      .filter(([m,k,r])=>{ const u=sub_r17eng7(sub_r17eng7(q.v,Q(m)),qm(Q(k),qa(r,Q(1,10)))); return qf(u)>0&&qf(q.v)<=100&&G_r17eng7(u,'tonnes',[[sub_r17eng7(sub_r17eng7(q.v,Q(m)),qm(Q(k),r)),''],[sub_r17eng7(q.v,qm(Q(k),qa(r,Q(1,10)))),''],[sub_r17eng7(sub_r17eng7(q.v,Q(m)),qa(qm(Q(k),r),Q(1,10))),'']]); })); return C?{m:C[0],k:C[1],r:C[2]}:null; },
  p=>'that is the payload a launcher can put into its orbit; it carries a main satellite of '+p.m+' t and '+p.k+(p.k===1?' rider':' riders')+' of '+qs(p.r)+' t, each held by an adapter of 0.1 t that counts against the same budget: find the payload left unused, in tonnes',
  (p,x)=>sub_r17eng7(sub_r17eng7(x,Q(p.m)),qm(Q(p.k),qa(p.r,Q(1,10)))),
  (p,x)=>V_r17eng7(sub_r17eng7(sub_r17eng7(x,Q(p.m)),qm(Q(p.k),qa(p.r,Q(1,10)))),'tonnes',[[sub_r17eng7(sub_r17eng7(x,Q(p.m)),qm(Q(p.k),p.r)),'the adapters are left out'],[sub_r17eng7(x,qm(Q(p.k),qa(p.r,Q(1,10)))),'the main satellite is left out'],[sub_r17eng7(sub_r17eng7(x,Q(p.m)),qa(qm(Q(p.k),p.r),Q(1,10))),'one adapter is counted for all the riders']]),{par:1});
//@src
S('17·eng7.s_empty','17·eng7','tonnes','an empty stage',()=>{ const n=pk([5,10,12,20,25]), w=pk(WHO); return {v:Q(n),story:w+' weighs an empty rocket stage, tanks and engines, at '+AT()+': '+n+' tonnes.'}; });
S('17·eng7.s_launch','17·eng7','tonnes','a stage on the pad',()=>{ const n=pk([40,60,90,100,120,200]), w=pk(WHO); return {v:Q(n),story:w+' reads a loaded rocket’s launch mass at '+AT()+': '+n+' tonnes.'}; });
S('17·eng7.s_room','17·eng7','tonnes','a launcher’s payload budget',()=>{ const n=pk([4,6,7,8,10,12]), w=pk(WHO); return {v:Q(n),story:w+' reads a launcher’s budget at '+AT()+': it can put '+n+' tonnes into its orbit.'}; });
