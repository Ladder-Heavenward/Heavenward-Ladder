/* 30·phys7 How Many Ways Can the Particles Be Arranged? (heat and thermodynamics, rung 30). Techniques: leftover-entropy, ratchet,
   one-bit, pair-correction, melting-rule, swelling, step-expansion. Numbers from the page: ice, 2N ends and a share 6/16 passing at each
   oxygen, so 4 × 6/16 = 3/2 ways a molecule; a ratchet's best share 1 − T_cold/T_warm; one bit from two equal halves; B = b − a/RT,
   nearest ideal at a/Rb; melting near a jiggle share of a tenth, the mean square in proportion to the warmth; swelling γC/KV_m, in
   proportion to the heat capacity. Jiggle shares 0.05, 0.08, 0.04 and 0.02 and the parts of a box are made-up cases.
   No link: the step-expansion gives (π²/2)(kT/μ), which carries π² and a ratio the page reads only as 0.026 over 7; and the entropy
   itself, k ln W, is a log that does not come out exact, so the leftover-entropy link stops at the ways per part. */
//@nl
const W_r30phys7=(r,c)=>{ const o=[]; for(const [why,v] of c){ if(!v||!(v.p>0)||!(v.q>=1)||v.q>12||v.p>999||(r&&qe(v,r))||o.some(z=>qe(z[1],v))) continue; o.push([why,v]); } return o.slice(0,3); };
/* leftover-entropy: ways per part = the choices of each part times the share of settings its local rule lets through */
nl('30·phys7.rule',{cite:'the leftover-entropy technique',mk:()=>pick([{s:Q(3,8),t:'6 of every 16'},{s:Q(1,2),t:'1 of every 2'},{s:Q(1,4),t:'1 of every 4'},{s:Q(2,3),t:'2 of every 3'},{s:Q(3,4),t:'3 of every 4'}]),
  say:(p,x,nm)=>'each part of a frozen solid can be set in '+nm+' ways of equal energy, and a local rule at each part lets through '+p.t+' settings; treating each rule as passing on its own, give the ways left for each part, all choices times the share that passes',
  f:(x,p)=>{ const n=wh(x); if(n===null||n<2||n>60) return null; const r=qm(x,p.s); return r.q<=12&&r.p<=999?r:null; },
  w:(x,p)=>W_r30phys7(qm(x,p.s),[['the rule is left out and every setting counted',x],['the choices are left out and only the share kept',p.s],['the share that fails the rule is used',qm(x,qsub(Q(1),p.s))],['the choices are divided by the share',qd(x,p.s)]]),
  ln:(x,p,r)=>'ways each part = '+qs(x)+' × '+qs(p.s)+' = '+r});
/* one-bit: a look that says which of n equal parts holds the molecule leaves log₂ n bits in memory */
nl('30·phys7.bits',{cite:'the one-bit technique',mk:()=>({}),
  say:(p,x,nm)=>'a box holding one molecule is split by thin walls into '+nm+' equal parts, and a look says which part holds it; give how many bits the memory then holds, the log to base 2 of the ways the look removed',
  f:x=>{ const n=wh(x); if(n===null||n<2||n>1024||(n&(n-1))!==0) return null; return Q(Math.round(Math.log2(n))); },
  w:x=>{ const n=wh(x); return W_r30phys7(Q(Math.round(Math.log2(n))),[['the parts are counted as bits',x],['each part but one is asked about in turn, a yes or no each',Q(n-1)],['the parts are halved once, as for a single wall',Q(n/2)]]); },
  ln:(x,p,r)=>'2 to the power '+r+' = '+qs(x)+', so the bits are '+r});
/* pair-correction: B ÷ b = 1 − T_even ÷ T, from B = b − a/RT and T_even = a/Rb */
nl('30·phys7.pair',{cite:'the pair-correction technique',mk:()=>({}),
  say:(p,x,nm)=>'a thin gas is at '+nm+' times its even temperature a/Rb, and its first correction is B = b − a/RT; give B as a share of b, the room the molecules take',
  f:x=>{ if(!x||!(x.p>0)||!qlt(Q(1),x)) return null; const r=qsub(Q(1),qi(x)); return r.q<=12&&r.p<=999?r:null; },
  w:x=>W_r30phys7(qsub(Q(1),qi(x)),[['the pull part is taken alone',qi(x)],['the pull is added, not taken away',qa(Q(1),qi(x))],['the pull is left out, so B is b at every warmth',Q(1)]]),
  ln:(x,p,r)=>'B ÷ b = 1 − 1/'+qs(x)+' = '+r});
/* swelling: the swelling per degree follows the heat capacity, so it scales by the same share */
nl('30·phys7.swell',{cite:'the swelling technique',mk:()=>pick([{s:Q(1,2)},{s:Q(1,4)},{s:Q(3,4)},{s:Q(1,3)}]),
  say:(p,x,nm)=>'a crystal swells by '+nm+' millionths of its volume a degree when warm; cooled until its heat capacity is '+qs(p.s)+' of the warm value, with the same squeeze ratio and stiffness, give its swelling then, in millionths a degree',
  f:(x,p)=>{ if(!x||!(x.p>0)) return null; const r=qm(x,p.s); return r.q<=12&&r.p<=999?r:null; },
  w:(x,p)=>W_r30phys7(qm(x,p.s),[['the swelling is taken as steady on cooling',x],['the swelling is divided by the share',qd(x,p.s)],['the share is squared',qm(x,qm(p.s,p.s))]]),
  ln:(x,p,r)=>'swelling ∝ heat capacity: '+qs(x)+' × '+qs(p.s)+' = '+r});
sd('30·phys7.counts','30·phys7','choices, parts and warmth ratios',()=>pick([pick([2,3,4,6,8,12]),pick([2,4,8,16,32,64]),pick([2,3,4,Q(3,2),Q(4,3),Q(5,4)]),pick([40,48,60,80,100])]));
//@st
const OK_r30phys7=v=>{ if(!v||!(v.p>0)||!(v.q>=1)||!nice(v)) return false; let f=v.p/v.q; if(!isFinite(f)) return false; while(f>=1000) f/=1000; while(f<1) f*=1000; return f>=1&&f<=999.9&&Math.abs(Math.round(f*10)-f*10)<1e-6; };
const V_r30phys7=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!OK_r30phys7(v)||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
const SUB_r30phys7=(a,b)=>qa(a,qn(b));
/* ratchet: the warm gas's warmth to the best share turned into lifting, 1 − T_cold/T_warm, in percent */
T('30·phys7.engine','30·phys7','kelvin','percent','the ratchet technique',
  (q,c)=>{ if(!(q.v.p>0)||q.v.q!==1||q.v.p>5000) return null; const t=pk([100,150,200,250,300,400,500].filter(t=>t<q.v.p&&(()=>{ const v=qm(SUB_r30phys7(Q(1),Q(t,q.v.p)),Q(100)); return OK_r30phys7(v)&&v.p/v.q>=1&&v.p/v.q<=99; })())); return t?{t}:null; },
  p=>'that is the warmth of the gas that knocks the vanes of a ratchet whose pawl sits in other gas at '+p.t+' kelvin; at balance it turns heat into lifting at no better than the share 1 − T_cold/T_warm: find that best share in percent',
  (p,x)=>qm(SUB_r30phys7(Q(1),qd(Q(p.t),x)),Q(100)),
  (p,x)=>V_r30phys7(qm(SUB_r30phys7(Q(1),qd(Q(p.t),x)),Q(100)),[[qm(qd(Q(p.t),x),Q(100)),'the cold over the warm is taken as the share'],[qm(qd(SUB_r30phys7(x,Q(p.t)),Q(p.t)),Q(100)),'the difference is put over the cold warmth'],[SUB_r30phys7(x,Q(p.t)),'the difference in kelvin is taken as the percent'],[Q(50),'the catch is taken to win half the time, whatever the warmths']]));
/* melting-rule: a warmth with jiggle share s to the rough melting point, where the share reaches a tenth: × (0.1/s)² */
T('30·phys7.melt','30·phys7','kelvin','kelvin','the melting-rule technique',
  (q,c)=>{ if(!(q.v.p>0)||qf(q.v)<100||qf(q.v)>2000) return null; const m=pk([[Q(1,20),'0.05'],[Q(2,25),'0.08'],[Q(1,25),'0.04'],[Q(1,50),'0.02']].filter(([s])=>{ const k=qd(Q(1,10),s), v=qm(q.v,qm(k,k)); return OK_r30phys7(v)&&qf(v)<=5000; })); return m?{s:m[0],t:m[1]}:null; },
  p=>'that is a warmth at which the atoms of a solid jiggle, root mean square, by a share '+p.t+' of their spacing; the mean square grows in proportion to the warmth, and the solid melts roughly when the share reaches a tenth: find the rough melting point in kelvin',
  (p,x)=>{ const k=qd(Q(1,10),p.s); return qm(x,qm(k,k)); },
  (p,x)=>{ const k=qd(Q(1,10),p.s); return V_r30phys7(qm(x,qm(k,k)),[[qm(x,k),'the jiggle share is taken to grow in proportion to the warmth, not its square'],[qd(x,qm(k,k)),'the ratio is turned over'],[qm(x,qd(Q(1),qm(p.s,p.s))),'the solid is taken to melt when the jiggle reaches the whole spacing'],[qm(x,qm(qm(k,k),k)),'the ratio is cubed']]); });
//@src
S('30·phys7.s_warm','30·phys7','kelvin','a gas warmth on a thermometer',()=>{ const n=pk([300,350,400,500,600,800]), w=pk(WHO); return {v:Q(n),story:w+' reads a gas thermometer at '+AT()+': '+n+' kelvin.'}; });
