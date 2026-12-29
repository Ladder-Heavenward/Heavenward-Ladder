/* 24·chem What Holds Steady in the Middle of a Reaction? (chemistry, rung 24). Techniques: struck-energy, loose-pair, both-ways,
   steady-tip, passing, two-block, growth-ceiling, half-lit. Numbers only from the page: k/k∞ = [M]/([M] + k∞/k₁), half at the half-way
   pressure and one eleventh at a tenth of it; 1/k = 2500 + 5/[M] seconds; k_obs = kK[L]/(1 + K[L]) with k = 20, K = 5 (4.0, 10, 16.7)
   and K = 2; V_r = V_fK_p/(K_eqK_s) (100 × 0.11/(4.4 × 0.05) = 50); four times the starter doubles the pace and halves ν; ν = p/(1 − p);
   1/n̄ = 5.0 + 0.3[S]/[M] in ten-thousandths; F₁ = (r₁f₁² + f₁f₂)/(r₁f₁² + 2f₁f₂ + r₂f₂²) and the mix it copies (1 − r₂)/(2 − r₁ − r₂);
   half the particles lit, the chain length going as the particles over the entry rate. Other ratios and amounts are made-up cases.
   No station: the page's amounts are rate constants, levels in moles a litre and ratios, which number links carry (moles a litre is
   nearly an island at this height). No link: the growth ceiling T_c = q/(R ln(A_dp/(A_p[M]))) needs a log that is not exact. */
//@nl
const U_r24chem=v=>typeof v==='number'?Q(v):v;
const W_r24chem=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isInteger(v)?Q(v):null):v; if(!q||!(q.q>=1)||!(q.p>0)||q.p>999||q.q>12||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
const P_r24chem=x=>!!x&&x.p>0&&x.q>=1;
const SQ_r24chem=a=>{ if(!a||a.p<0) return null; const s=Math.round(Math.sqrt(a.p)), t=Math.round(Math.sqrt(a.q)); return s*s===a.p&&t*t===a.q?Q(s,t):null; };
/* struck-energy: the measured constant as a share of its high-pressure value, at [M] a multiple x of the half-way pressure */
nl('24·chem.falloff',{cite:'the struck-energy technique',mk:()=>({}),
  say:(p,x,nm)=>'a gas that changes on its own after strikes energise it is held at '+nm+' times its half-way pressure, k∞/k₁; give its measured rate constant as a share of the high-pressure value k∞',
  f:x=>P_r24chem(x)&&x.p<=50*x.q?qd(x,qa(x,Q(1))):null,
  w:x=>W_r24chem(qd(x,qa(x,Q(1))),[['the low-pressure rule, in proportion to the pressure, is used everywhere',qm(x,Q(1,2))],['the share is turned over, 1/(1 + x)',qi(qa(x,Q(1)))],['the high-pressure value is taken at every pressure',Q(1)],['the pressure multiple itself is given',x]]),
  ln:(x,p,r)=>'k/k∞ = x/(1 + x) = '+qs(x)+' ÷ (1 + '+qs(x)+') = '+r});
/* struck-energy: one over the measured constant, 2.5 + 5/[M] thousand seconds with [M] in millimoles a litre */
nl('24·chem.recip',{cite:'the struck-energy technique',mk:()=>({}),
  say:(p,x,nm)=>'a gas with k∞ = 4.0 × 10⁻⁴ a second and k₁ = 0.2 L/(mol s) is held at '+nm+' millimoles a litre; give one over its measured rate constant, 1/k∞ + 1/(k₁[M]), in thousands of seconds',
  f:x=>P_r24chem(x)&&x.p<=100*x.q?qa(Q(5,2),qd(Q(5),x)):null,
  w:x=>W_r24chem(qa(Q(5,2),qd(Q(5),x)),[['the low-pressure term is left out',Q(5,2)],['the high-pressure term is left out',qd(Q(5),x)],['the pressure is put on top of the low-pressure term',qa(Q(5,2),qd(x,Q(5)))]]),
  ln:(x,p,r)=>'2.5 + 5 ÷ '+qs(x)+' = '+r});
/* loose-pair: the observed constant kK[L]/(1 + K[L]) */
nl('24·chem.pair',{cite:'the loose-pair technique',mk:()=>pick([{k:20,K:5},{k:20,K:2},{k:10,K:4},{k:12,K:1}]),
  say:(p,x,nm)=>'a metal ion pairs loosely with a partner at '+nm+' moles a litre in a fast balance K = '+p.K+' a mole a litre, and the pair swaps at '+p.k+' a second; give the observed rate constant a second',
  f:(x,p)=>P_r24chem(x)&&x.p<=20*x.q?qd(qm(Q(p.k*p.K),x),qa(Q(1),qm(U_r24chem(p.K),x))):null,
  w:(x,p)=>W_r24chem(qd(qm(Q(p.k*p.K),x),qa(Q(1),qm(U_r24chem(p.K),x))),[['the levelling is left out, kK[L]',qm(Q(p.k*p.K),x)],['the ceiling k is given at every level',U_r24chem(p.k)],['the balance is left off the top, k[L]/(1 + K[L])',qd(qm(U_r24chem(p.k),x),qa(Q(1),qm(U_r24chem(p.K),x)))]]),
  ln:(x,p,r)=>p.k+' × '+p.K+' × '+qs(x)+' ÷ (1 + '+p.K+' × '+qs(x)+') = '+r});
/* both-ways: the top speed back, V_r = V_f K_p/(K_eq K_s) */
nl('24·chem.back',{cite:'the both-ways technique',mk:()=>pick([{s:Q(1,20),pp:Q(11,100),e:Q(22,5)},{s:Q(1,10),pp:Q(1,5),e:Q(4)},{s:Q(1,5),pp:Q(1,10),e:Q(1,4)},{s:Q(1,10),pp:Q(3,10),e:Q(2)}]),
  say:(p,x,nm)=>'an enzyme that runs both ways has top speed '+nm+' forward, half-way levels K_s = '+qs(p.s)+' and K_p = '+qs(p.pp)+', and the balance ratio is '+qs(p.e)+'; give its top speed back',
  f:(x,p)=>P_r24chem(x)?qd(qm(x,p.pp),qm(p.e,p.s)):null,
  w:(x,p)=>W_r24chem(qd(qm(x,p.pp),qm(p.e,p.s)),[['the half-way levels are swapped',qd(qm(x,p.s),qm(p.e,p.pp))],['the half-way levels are left out',qd(x,p.e)],['the balance ratio is put on top',qd(qm(x,qm(p.pp,p.e)),p.s)]]),
  ln:(x,p,r)=>'V_r = V_fK_p/(K_eqK_s) = '+qs(x)+' × '+qs(p.pp)+' ÷ ('+qs(p.e)+' × '+qs(p.s)+') = '+r});
/* steady-tip: the pace when the starter is multiplied by m², going as the root of the starter */
nl('24·chem.pace',{cite:'the steady-tip technique',mk:()=>({m:pick([Q(4),Q(9),Q(1,4),Q(16)])}),
  say:(p,x,nm)=>'a batch of growing chains, tips made by a starter and ending in pairs, runs at '+nm+' units of pace; the starter is multiplied by '+qs(p.m)+': give the new pace',
  f:(x,p)=>P_r24chem(x)?qm(x,SQ_r24chem(p.m)):null,
  w:(x,p)=>W_r24chem(qm(x,SQ_r24chem(p.m)),[['the pace is taken to go as the starter',qm(x,p.m)],['the pace is taken to fall as the root, as the chain length does',qd(x,SQ_r24chem(p.m))],['the pace is taken to stay',x]]),
  ln:(x,p,r)=>qs(x)+' × √'+qs(p.m)+' = '+r});
/* steady-tip: blocks per chain started from the chance p a tip goes on, ν = p/(1 − p) */
nl('24·chem.nu',{cite:'the steady-tip technique',mk:()=>({}),
  say:(p,x,nm)=>'each growing tip adds another block with chance '+nm+' rather than ending; give the blocks added per chain started, p/(1 − p)',
  f:x=>P_r24chem(x)&&qlt(x,Q(1))?qd(x,qsub(Q(1),x)):null,
  w:x=>W_r24chem(qd(x,qsub(Q(1),x)),[['the near form 1/(1 − p) is given',qi(qsub(Q(1),x))],['the chance of ending is put on top',qd(qsub(Q(1),x),x)],['the chance itself is given',x]]),
  ln:(x,p,r)=>qs(x)+' ÷ (1 − '+qs(x)+') = '+r});
/* passing: one over the length in ten-thousandths, 5 + 0.3 [S]/[M] */
nl('24·chem.pass',{cite:'the passing technique',mk:()=>({c:pick([Q(3,10),Q(1,2),Q(1,5)])}),
  say:(p,x,nm)=>'a block is diluted with a solvent to '+nm+' parts of solvent a part of block; with no solvent one over the chains’ average length is 5 ten-thousandths, and the solvent adds '+qs(p.c)+' ten-thousandths a part: give one over the length, in ten-thousandths',
  f:(x,p)=>P_r24chem(x)&&x.p<=60*x.q?qa(Q(5),qm(p.c,x)):null,
  w:(x,p)=>W_r24chem(qa(Q(5),qm(p.c,x)),[['the solvent is taken to change nothing',Q(5)],['the value with no solvent is left out',qm(p.c,x)],['the ratio is added without its slope',qa(Q(5),x)]]),
  ln:(x,p,r)=>'5 + '+qs(p.c)+' × '+qs(x)+' = '+r});
/* two-block: the share of block 1 in the chain, F₁ = (r₁f₁² + f₁f₂)/(r₁f₁² + 2f₁f₂ + r₂f₂²) */
nl('24·chem.copoly',{cite:'the two-block technique',mk:()=>pick([{a:Q(1,2),b:Q(1,2)},{a:Q(1),b:Q(1)},{a:Q(2),b:Q(1,2)},{a:Q(0),b:Q(0)},{a:Q(1,2),b:Q(1)}]),
  say:(p,x,nm)=>'two blocks are mixed with block 1 making '+nm+' of the mix, and the own-kind ratios are r₁ = '+qs(p.a)+' and r₂ = '+qs(p.b)+'; give block 1’s share of the chain grown',
  f:(x,p)=>{ if(!P_r24chem(x)||!qlt(x,Q(1))) return null; const y=qsub(Q(1),x), t=qa(qm(p.a,qm(x,x)),qm(x,y)); return qd(t,qa(t,qa(qm(x,y),qm(p.b,qm(y,y))))); },
  w:(x,p)=>{ const y=qsub(Q(1),x), t=qa(qm(p.a,qm(x,x)),qm(x,y)), a2=qm(p.a,qm(x,x)), b2=qm(p.b,qm(y,y)); return W_r24chem(qd(t,qa(t,qa(qm(x,y),b2))),[['the chain is taken to copy the mix',x],['the cross terms are left out',a2.p>0?qd(a2,qa(a2,b2)):null],['the 2 below is left out',qd(t,qa(a2,qa(qm(x,y),b2)))],['the ratios are swapped',qd(qa(qm(p.b,qm(x,x)),qm(x,y)),qa(qa(qm(p.b,qm(x,x)),qm(x,y)),qa(qm(x,y),qm(p.a,qm(y,y)))))]]); },
  ln:(x,p,r)=>{ const y=qs(qsub(Q(1),x)), a=qs(p.a)+' × '+qs(x)+'²', m=qs(x)+' × '+y; return '('+a+' + '+m+') ÷ ('+a+' + 2 × '+m+' + '+qs(p.b)+' × '+y+'²) = '+r; }});
/* two-block: the mix the chain copies, (1 − r₂)/(2 − r₁ − r₂) */
nl('24·chem.copies',{cite:'the two-block technique',mk:()=>({b:pick([Q(1,2),Q(1,4),Q(1,3),Q(0)])}),
  say:(p,x,nm)=>'two blocks have own-kind ratios r₁ = '+nm+' and r₂ = '+qs(p.b)+', both below 1; give the share of block 1 in the one mix the chain copies',
  f:(x,p)=>P_r24chem(x)&&qlt(x,Q(1))?qd(qsub(Q(1),p.b),qsub(qsub(Q(2),x),p.b)):null,
  w:(x,p)=>W_r24chem(qd(qsub(Q(1),p.b),qsub(qsub(Q(2),x),p.b)),[['the ratios are swapped, giving block 2’s share',qd(qsub(Q(1),x),qsub(qsub(Q(2),x),p.b))],['the 2 below is taken as 1',qsub(Q(1),qa(x,p.b)).p>0?qd(qsub(Q(1),p.b),qsub(qsub(Q(1),x),p.b)):null],['the mix is taken to be half and half whatever the ratios',Q(1,2)]]),
  ln:(x,p,r)=>'(1 − '+qs(p.b)+') ÷ (2 − '+qs(x)+' − '+qs(p.b)+') = '+r});
/* half-lit: chain length when the particles are multiplied by m at the same entry rate */
nl('24·chem.longer',{cite:'the half-lit technique',mk:()=>({m:pick([2,3,4])}),
  say:(p,x,nm)=>'a milky mix grows chains '+nm+' thousand blocks long; more soap makes '+p.m+' times as many particles, the starter and its entry rate unchanged: give the new chain length in thousands of blocks',
  f:(x,p)=>P_r24chem(x)?qm(x,U_r24chem(p.m)):null,
  w:(x,p)=>W_r24chem(qm(x,U_r24chem(p.m)),[['speed is taken to cost length, as with tips that meet freely',qd(x,U_r24chem(p.m))],['the length is taken to stay',x],['the half lit are counted twice',qm(x,Q(2*p.m))]]),
  ln:(x,p,r)=>qs(x)+' × '+p.m+' = '+r});
/* half-lit: particles growing at any moment, half of them */
nl('24·chem.lit',{cite:'the half-lit technique',mk:()=>({}),
  say:(p,x,nm)=>'a milky mix holds '+nm+' thousand billion tiny particles a litre, each holding one growing tip or none, and a second tip entering ends the first at once; give how many thousand billion are growing at any moment',
  f:x=>{ const n=wh(x); return n&&n>=2&&n%2===0?Q(n/2):null; },
  w:x=>W_r24chem(Q(x.p/2),[['every particle is taken to be growing',x],['a quarter is taken, as if two tips were needed',Q(x.p/4)],['the particles with no tip are counted twice',Q(3*x.p/2)]]),
  ln:(x,p,r)=>qs(x)+' ÷ 2 = '+r});
sd('24·chem.counts','24·chem','pressures, levels and shares',()=>pick([pick([Q(1,10),1,2,4,9]),pick([Q(1,5),Q(1,20),1,Q(1,2)]),pick([Q(1,2),Q(1,3),Q(1,4),Q(2,3),Q(3,4),Q(1,5),Q(2,5)]),pick([100,50,20,8,6])]));
