/* 16·space2 What Does Launch Do to a Spacecraft? (spacecraft, rung 16). Techniques: steady-push, own-rate, shaker, sound, acoustic,
   venting, seepage, particle. Numbers only from the page: push in g = thrust over the rocket's weight (1.4 at 500 t, 4.8 at 150 t),
   cone load = mass × n × g (1000 kg × 4.8 × 9.8); own rate ∝ √(k/m); sound of 200 Pa on a panel of 4 m² and 8 kg against a box
   of 100 kg with a face of 1 m², a = p A ÷ m; an unvented lid takes Δp × A (10⁵ Pa × 0.09 m²); a material may lose 1% of its mass and 0.1% may
   condense; flips = rate a bit × bits × days (10⁻⁷ × 10⁹); cells sized for the power left at the end of life.
   Other masses, g levels, lids, panels, samples, memories and end-of-life shares are made-up cases; g is taken as 9.8.
   No link: the shaker and acoustic techniques order runs and set levels band by band; their numbers (twice the power for twice
   as long) are qualification rules, not steps worked on an amount. */
//@nl
const W_r16space2=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isInteger(v)&&v>0?Q(v):null):v; if(!q||!(q.p>0)||!(q.q>=1)||q.p>999||q.q>12||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
const RT_r16space2=n=>{ const r=Math.round(Math.sqrt(n)); return r*r===n?r:null; };
/* steady-push: the same thrust over a lighter rocket, push in g over the share of mass left */
nl('16·space2.burnout',{cite:'the steady-push technique',mk:()=>({f:pick([Q(3,10),Q(1,3),Q(1,4),Q(2,5),Q(1,2)])}),
  say:(p,x,nm)=>'a payload feels a push of '+nm+' g at lift-off, and near burn-out the rocket weighs '+qs(p.f)+' of its lift-off mass while its engines give the same thrust; give the push felt near burn-out, in g',
  f:(x,p)=>qpos(x)&&qlt(x,Q(4))&&qlt(Q(1),x)?qd(x,p.f):null,
  w:(x,p)=>W_r16space2(qd(x,p.f),[['the share of mass left is multiplied in, as if the push fell',qm(x,p.f)],['the push is taken to stay as at lift-off',x],['one g of gravity is taken off, though gravity pulls rocket and payload alike',qsub(qd(x,p.f),Q(1))],['the mass burnt is used, not the mass left',qd(x,qsub(Q(1),p.f))],['the mass ratio is added to the push, not multiplied',qa(x,qsub(qd(Q(1),p.f),Q(1)))]]),
  ln:(x,p,r)=>qs(x)+' ÷ '+qs(p.f)+' = '+r});
/* own-rate: to raise the own rate by a factor, the stiffness must rise by its square */
nl('16·space2.stiffer',{cite:'the own-rate technique',mk:()=>({}),
  say:(p,x,nm)=>'a craft on its cone must ring '+nm+' times as fast to clear the rocket’s floor, its mass kept the same; its own rate grows as the square root of stiffness over mass: give how many times stiffer the cone must be',
  f:x=>qpos(x)&&qlt(Q(1),x)&&qlt(x,Q(6))?qm(x,x):null,
  w:x=>W_r16space2(qm(x,x),[['the stiffness is raised by the factor itself',x],['the factor is doubled, not squared',qm(x,Q(2))],['the square root of the factor is taken',x.q===1&&RT_r16space2(x.p)?Q(RT_r16space2(x.p)):null],['the stiffness is raised by the cube',qm(x,qm(x,x))],['the factor is added to its square',qa(x,qm(x,x))]]),
  ln:(x,p,r)=>'k ∝ f²: '+qs(x)+'² = '+r});
/* own-rate: a craft made n times as heavy on the same cone rings at one over √n of the rate */
nl('16·space2.heavier',{cite:'the own-rate technique',mk:()=>({}),
  say:(p,x,nm)=>'a craft on the same cone is made '+nm+' times as heavy; its own rate goes as the square root of stiffness over mass: give the share of its old rate it now rings at',
  f:x=>{ const n=wh(x); if(!n||n<4||n>144) return null; const r=RT_r16space2(n); return r?Q(1,r):null; },
  w:x=>{ const n=wh(x), r=RT_r16space2(n); return W_r16space2(Q(1,r),[['the rate is taken to fall as the mass',n<=12?Q(1,n):null],['the share lost is given, not the share kept',Q(r-1,r)],['the mass is put above the stiffness, so the rate rises with its square root',r],['the cone is taken to stiffen with the mass, so the rate stays',1]]); },
  ln:(x,p,r)=>'f ∝ 1/√m: 1/√'+qs(x)+' = '+r});
/* particle: flips = rate a bit × bits × days, one in ten million a bit a day */
nl('16·space2.flips',{cite:'the particle technique',mk:()=>({d:pick([1,2,3])}),
  say:(p,x,nm)=>'a craft’s memory holds '+nm+' gigabits, each bit flipped by a fast particle at a rate of one in ten million a day; give how many flips to expect over '+(p.d===1?'one day':p.d+' days'),
  f:(x,p)=>{ const n=wh(x); return n&&n>=1&&100*n*p.d<=999?Q(100*n*p.d):null; },
  w:(x,p)=>{ const n=wh(x); return W_r16space2(Q(100*n*p.d),[['the days are left out',p.d>1?100*n:null],['the rate is read as one in a hundred million',10*n*p.d],['a gigabit is taken as a million bits',Q(n*p.d,10)],['the days are added, not multiplied',100*n+p.d]]); },
  ln:(x,p,r)=>'10⁻⁷ × '+qs(x)+' × 10⁹ × '+p.d+' = '+r});
/* particle: power to fit so the cells still give what is needed at the end of life */
nl('16·space2.endlife',{cite:'the particle technique',mk:()=>({f:pick([Q(3,4),Q(4,5),Q(2,3),Q(3,5)])}),
  say:(p,x,nm)=>'a satellite needs '+nm+' kilowatts from its solar cells at the end of its life, and by then the particles will have left '+qs(p.f)+' of the cells’ first power; give the power to fit at launch, in kilowatts',
  f:(x,p)=>{ const n=wh(x); return n&&n<=30?qd(x,p.f):null; },
  w:(x,p)=>W_r16space2(qd(x,p.f),[['the share left is multiplied in, sizing for the start of life',qm(x,p.f)],['the share lost is added on top',qm(x,qa(Q(1),qsub(Q(1),p.f)))],['the share lost is used instead of the share left',qd(x,qsub(Q(1),p.f))],['the share left is put in twice',qd(x,qm(p.f,p.f))]]),
  ln:(x,p,r)=>qs(x)+' ÷ '+qs(p.f)+' = '+r});
sd('16·space2.counts','16·space2','g levels, rate factors and gigabits',()=>pick([pick([Q(7,5),Q(3,2),Q(6,5),Q(2)]),pick([2,3,4,9,16]),pick([1,2,3,4])]));
//@st
const T0_r16space2=T;
const F_r16space2=a=>a.p/a.q;
const SI_r16space2=v=>{ if(!v||!(v.p>0)||!(v.q>=1)) return false; for(const E of [9,6,3,0,-3,-6,-9]){ const k=1-E; let n=v.p, d=v.q; if(k>=0) n=n*Math.pow(10,k); else d=d*Math.pow(10,-k); if(n%d===0){ const t=n/d; if(t>=10&&t<10000) return true; } } return false; };
const OK_r16space2=v=>!!v&&v.p>0&&v.q>=1&&nice(v)&&SI_r16space2(v);
const V_r16space2=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!OK_r16space2(v)||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
const D_r16space2=v=>{ for(let k=0;k<=4;k++){ const n=v.p*Math.pow(10,k); if(n%v.q===0) return (v.p/v.q).toFixed(k); } return qs(v); };
{ /* stations dealt only when three slips survive */
const T=(id,step,i,o,cite,mk,say,f,w,ex)=>T0_r16space2(id,step,i,o,cite,mk.length>1?(q,c)=>{ const p=mk(q,c); return p&&w(p,q.v).length>=3?p:null; }:q=>{ const p=mk(q); return p&&w(p,q.v).length>=3?p:null; },say,f,w,ex);
/* steady-push: kilograms of payload to kilonewtons on its cone, m × n × 9.8 */
T('16·space2.cone','16·space2','kilograms','kilonewtons','the steady-push technique',
  q=>{ if(F_r16space2(q.v)<50||F_r16space2(q.v)>20000) return null; const n=pk([Q(24,5),Q(5),Q(4),Q(6),Q(3),Q(9,2),Q(5,2)].filter(n=>OK_r16space2(qm(q.v,qm(n,Q(49,5000)))))); return n?{n}:null; },
  p=>'that is the mass of a satellite riding on a rocket whose thrust over its whole weight is '+D_r16space2(p.n)+' near burn-out; the satellite is pressed onto its cone with its mass times that push in g times 9.8: find the cone’s load in kilonewtons',
  (p,x)=>qm(x,qm(p.n,Q(49,5000))),
  (p,x)=>V_r16space2(qm(x,qm(p.n,Q(49,5000))),[[qm(x,qm(p.n,Q(1,1000))),'the 9.8 is left out'],[qm(x,Q(49,5000)),'only the satellite’s weight is counted'],[qm(x,qm(qa(p.n,Q(1)),Q(49,5000))),'gravity is added on top of the push, though it pulls rocket and satellite alike'],[qm(x,qm(p.n,Q(49,5))),'the newtons are written as kilonewtons']]));
/* sound: kilograms of a part to how hard launch noise shakes it, the swinging pressure times its face over its mass */
T('16·space2.shake','16·space2','kilograms','metres a second each second','the sound technique',
  (q,c)=>{ if(F_r16space2(q.v)<0.5||F_r16space2(q.v)>5000) return null; const k=pk([[200,4],[200,1],[200,2],[150,4],[100,2],[200,8],[150,1],[100,1]].filter(([pa,A])=>{ const v=qd(Q(pa*A),q.v); return OK_r16space2(v)&&F_r16space2(v)<=500; })); return k?{pa:k[0],A:k[1]}:null; },
  p=>'that is the mass of a part on a craft with a face of '+p.A+' m² open to launch noise, which swings the air’s pressure '+p.pa+' pascals above and below its mean inside the fairing; the push is the pressure times the area: find how hard the part shakes, in metres a second each second',
  (p,x)=>qd(Q(p.pa*p.A),x),
  (p,x)=>V_r16space2(qd(Q(p.pa*p.A),x),[[qd(Q(p.pa),x),'the area is left out'],[qd(Q(p.pa*p.A*p.A),x),'the area is put in twice'],[qd(Q(p.pa*p.A),qm(x,Q(1000))),'the pascals are taken as kilopascals the wrong way'],[qd(Q(p.pa),qm(x,Q(p.A))),'the mass is multiplied by the area, as if it were the mass per area']]));
/* venting: kilopascals of difference to kilonewtons on an unvented lid, Δp × area of a square lid */
T('16·space2.lid','16·space2','kilopascals','kilonewtons','the venting technique',
  q=>{ if(F_r16space2(q.v)<5||F_r16space2(q.v)>200) return null; const s=pk([30,20,50,40,60,25].filter(s=>OK_r16space2(qm(q.v,Q(s*s,10000))))); return s?{s}:null; },
  p=>'that is the pressure of the air sealed in a box on a craft once the fairing’s air has gone, with nothing pressing back; the box has a square lid '+p.s+' cm on a side, and the lid is pressed out with the difference times its area: find the push in kilonewtons',
  (p,x)=>qm(x,Q(p.s*p.s,10000)),
  (p,x)=>V_r16space2(qm(x,Q(p.s*p.s,10000)),[[qm(x,Q(p.s,100)),'the side is not squared'],[qm(x,Q(4*p.s,100)),'the lid’s edge all round is used for its area'],[qm(x,Q(p.s*p.s,100)),'the centimetres squared are taken as hundredths of a square metre'],[qm(x,Q(p.s*p.s,20000)),'the push is shared with the box’s floor']]));
/* seepage: grams of a sample to the most milligrams it may lose in a day of hot vacuum, 1% */
T('16·space2.seep','16·space2','grams','milligrams','the seepage technique',
  q=>{ if(F_r16space2(q.v)<0.5||F_r16space2(q.v)>100) return null; const v=qm(q.v,Q(10)); return OK_r16space2(v)?{}:null; },
  ()=>'that is the mass of a small sample of a glue or paint held a day in vacuum at 125 degrees; to go on the approved list it may lose at most 1 percent of its mass, and at most 0.1 percent may condense on a cool plate: find the most it may lose, in milligrams',
  (p,x)=>qm(x,Q(10)),
  (p,x)=>V_r16space2(qm(x,Q(10)),[[x,'the 0.1 percent that may condense is used instead'],[qm(x,Q(100)),'1 percent is taken as a tenth'],[qd(x,Q(100)),'the loss is left in grams'],[qm(x,Q(11)),'the two limits are added']]));
}
//@src
S('16·space2.s_sat','16·space2','kilograms','a satellite on its cone',()=>{ const n=pk([1000,500,1500,2000,250,800]), w=pk(WHO); return {v:Q(n),story:w+' weighs a satellite before it is bolted to its rocket at '+AT()+': '+n.toLocaleString('en-US')+' kilograms.'}; });
S('16·space2.s_box','16·space2','kilopascals','air sealed in a box at the pad',()=>{ const n=pk([100,95,90,85]), w=pk(WHO); return {v:Q(n),story:w+' seals an electronics box at the launch pad at '+AT()+', its air at '+n+' kilopascals.'}; });
