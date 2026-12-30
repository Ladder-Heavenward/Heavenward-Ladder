/* 43·math4 How Do You Compute With a Continued Fraction? (mathematics, rung 43). Techniques: turned-sum, ratio-of-sums,
   front-running, staircase-fit, rising-list.
   Numbers from the page: a sum c₀ + c₀c₁ + c₀c₁c₂ turned into the staircase c₀/(1 − c₁/(1 + c₁ − c₂/(1 + c₂))); the step rule
   S_c − S_(c+1) = x/(c(c + 1)) S_(c+2); the front-running ratios C_j = b_j + a_j/C_(j−1) and D_j = 1/(b_j + a_j D_(j−1)); the lens
   rule v = 10u/(u − 10), in centimetres, that the staircase fit through 15, 20, 30 cm gives exactly; the rising list a = ⌈1/u⌉,
   u ↦ au − 1 (4/5 gives 2, 2, 5). The lens rule is a real amount, so it is a station on centimetres with a source; the rest are
   number links. Every technique has a link; the reciprocal differences themselves come out below zero on the lens data, so the fit is
   linked through the rule it finds. */
//@nl
const W_r43math4=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isInteger(v)?Q(v):null):v; if(!q||!(q.p>0)||!(q.q>=1)||q.q>12||q.p>999||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
const CE_r43math4=u=>Math.ceil(u.q/u.p-1e-12), FL_r43math4=u=>Math.floor(u.q/u.p+1e-12);
const CS_r43math4=[[Q(1,2),Q(1,3)],[Q(1,3),Q(1,2)],[Q(1,2),Q(1,2)],[Q(2),Q(1,2)],[Q(1,3),Q(1,4)],[Q(1,4),Q(1,2)],[Q(2),Q(3)],[Q(3),Q(1,3)],[Q(1,2),Q(2)]];
/* turned-sum: the staircase's value is the sum's running total c₀(1 + c₁ + c₁c₂) */
nl('43·math4.turned',{cite:'the turned-sum technique',mk:()=>{ const c=pick(CS_r43math4); return {a:c[0],b:c[1]}; },
  say:(p,x,nm)=>'a sum c₀ + c₀c₁ + c₀c₁c₂ is turned into the staircase c₀/(1 − c₁/(1 + c₁ − c₂/(1 + c₂))), with c₀ = '+nm+', c₁ = '+qs(p.a)+' and c₂ = '+qs(p.b)+'; give the staircase’s value',
  f:(x,p)=>x&&x.p>0?qm(x,qa(Q(1),qa(p.a,qm(p.a,p.b)))):null,
  w:(x,p)=>W_r43math4(qm(x,qa(Q(1),qa(p.a,qm(p.a,p.b)))),[['the last step is dropped, keeping c₀(1 + c₁)',qm(x,qa(Q(1),p.a))],['the c’s are added, not their running products',qm(x,qa(Q(1),qa(p.a,p.b)))],['only the last term c₀c₁c₂ is kept',qm(x,qm(p.a,p.b))],['the c’s are multiplied into one factor',qm(x,qm(qa(Q(1),p.a),qa(Q(1),p.b)))]]),
  ln:(x,p,r)=>qs(x)+' · (1 + '+qs(p.a)+' + '+qs(p.a)+' · '+qs(p.b)+') = '+r});
/* ratio-of-sums: the step rule's k = x/(c(c + 1)) */
nl('43·math4.kstep',{cite:'the ratio-of-sums technique',mk:()=>({c:pick([Q(1,2),Q(1),Q(2),Q(3),Q(3,2)])}),
  say:(p,x,nm)=>'three neighbouring one-bottom sums obey S_c − S_(c+1) = k S_(c+2), with k = x/(c(c + 1)); for x = '+nm+' and c = '+qs(p.c)+', give k',
  f:(x,p)=>x&&x.p>0?qd(x,qm(p.c,qa(p.c,Q(1)))):null,
  w:(x,p)=>W_r43math4(qd(x,qm(p.c,qa(p.c,Q(1)))),[['c is squared, not multiplied by c + 1',qd(x,qm(p.c,p.c))],['the next pair, (c + 1)(c + 2), is used',qd(x,qm(qa(p.c,Q(1)),qa(p.c,Q(2))))],['x is multiplied by c(c + 1), not divided',qm(x,qm(p.c,qa(p.c,Q(1))))],['only c is divided out',qd(x,p.c)]]),
  ln:(x,p,r)=>qs(x)+' ÷ ('+qs(p.c)+' · '+qs(qa(p.c,Q(1)))+') = '+r});
/* front-running: C_j = b_j + a_j/C_(j−1) */
nl('43·math4.front',{cite:'the front-running technique',mk:()=>({b:pick([1,2,3,5]),a:pick([1,2,4,9])}),
  say:(p,x,nm)=>'a staircase run from the front keeps C_j = b_j + a_j/C_(j−1); with the C before it '+nm+', b_j = '+p.b+' and a_j = '+p.a+', give C_j',
  f:(x,p)=>x&&x.p>0?qa(Q(p.b),qd(Q(p.a),x)):null,
  w:(x,p)=>W_r43math4(qa(Q(p.b),qd(Q(p.a),x)),[['the top and the step are added before dividing',qd(Q(p.a+p.b),x)],['the top is multiplied by the C before, not divided',qa(Q(p.b),qm(Q(p.a),x))],['the D rule is used and turned over',qi(qa(Q(p.b),qm(Q(p.a),x)))],['the step b_j is left out',qd(Q(p.a),x)]]),
  ln:(x,p,r)=>p.b+' + '+p.a+' ÷ '+qs(x)+' = '+r});
/* front-running: D_j = 1/(b_j + a_j D_(j−1)) */
nl('43·math4.back',{cite:'the front-running technique',mk:()=>({b:pick([1,2,3]),a:pick([1,2,3])}),
  say:(p,x,nm)=>'a staircase run from the front keeps D_j = 1/(b_j + a_j D_(j−1)); with the D before it '+nm+', b_j = '+p.b+' and a_j = '+p.a+', give D_j',
  f:(x,p)=>x&&x.p>0?qi(qa(Q(p.b),qm(Q(p.a),x))):null,
  w:(x,p)=>W_r43math4(qi(qa(Q(p.b),qm(Q(p.a),x))),[['the sum is not turned over',qa(Q(p.b),qm(Q(p.a),x))],['the C rule is used instead',qa(Q(p.b),qd(Q(p.a),x))],['the D before is divided into a_j, as in the C rule, and then turned over',qi(qa(Q(p.b),qd(Q(p.a),x)))],['only b_j is turned over and the rest added',qa(Q(1,p.b),qm(Q(p.a),x))]]),
  ln:(x,p,r)=>'1 ÷ ('+p.b+' + '+p.a+' · '+qs(x)+') = '+r});
/* rising-list: the first entry a = ⌈1/u⌉ */
nl('43·math4.rise',{cite:'the rising-list technique',mk:()=>({}),
  say:(p,x,nm)=>'the rising list of a number u between 0 and 1 is found greedily, a = ⌈1/u⌉ and then u ↦ au − 1; for u = '+nm+', give the first entry a',
  f:x=>x&&x.p>0&&x.p<x.q?CE_r43math4(x):null,
  w:x=>{ const r=CE_r43math4(x); return W_r43math4(Q(r),[['1/u is rounded down, as the cousin with signs taking turns does',FL_r43math4(x)],['the bottom of u is taken as the entry',x.q],['one is added after rounding up',r+1],['the top of u is taken',x.p>1?x.p:null]]); },
  ln:(x,p,r)=>'1 ÷ '+qs(x)+' = '+qs(Q(x.q,x.p))+', rounded up: '+r});
/* rising-list: the next u = au − 1 */
nl('43·math4.next',{cite:'the rising-list technique',mk:()=>({}),
  say:(p,x,nm)=>'a rising-list step takes a = ⌈1/u⌉ and then u ↦ au − 1; for u = '+nm+', give the new u',
  f:x=>{ if(!(x&&x.p>1&&x.p<x.q)) return null; const r=qa(qm(Q(CE_r43math4(x)),x),Q(-1)); return r.p>0?r:null; },
  w:x=>{ const a=CE_r43math4(x); return W_r43math4(qa(qm(Q(a),x),Q(-1)),[['the 1 is not taken off',qm(Q(a),x)],['the unit fraction 1/a is taken away from u instead',qa(x,Q(-1,a))],['a is taken one too large',qa(qm(Q(a+1),x),Q(-1))],['u is turned over and a taken off',qa(Q(x.q,x.p),Q(-a))]]); },
  ln:(x,p,r)=>'a = '+CE_r43math4(x)+': '+CE_r43math4(x)+' · '+qs(x)+' − 1 = '+r});
sd('43·math4.values','43·math4','fractions and whole numbers',()=>pick([pick([Q(4,5),Q(3,5),Q(2,3),Q(3,4),Q(5,7),Q(2,5),Q(5,6),Q(7,12),Q(3,7),Q(5,8)]),pick([1,2,3,4,5,6,10,12])]));
//@st
const F_r43math4=a=>a.p/a.q;
/* shows as 1.0 to 999.9 with one decimal after the prefix */
const D_r43math4=v=>{ let f=F_r43math4(v); if(!isFinite(f)||f<=0) return false; while(f>=1000) f/=1000; return f>=1&&Math.abs(f*10-Math.round(f*10))<1e-9; };
/* staircase-fit: an object u centimetres from the lens to the image distance the fitted staircase gives, v = 10u/(u − 10) */
T('43·math4.lens','43·math4','centimetres','centimetres','the staircase-fit technique',
  (q,c)=>{ const u=F_r43math4(q.v); if(!(u>10&&u<=300)) return null; const v=qd(qm(Q(10),q.v),qa(q.v,Q(-10))); return nice(v)&&D_r43math4(v)?{}:null; },
  ()=>'that is how far an object stands from a lens, and the staircase fitted through the measured points 15, 20 and 30 cm gives the image distance exactly as v = 10u/(u − 10), blowing up at 10 cm where a polynomial would only wiggle: find the image distance in centimetres',
  (p,x)=>qd(qm(Q(10),x),qa(x,Q(-10))),
  (p,x)=>{ const r=qd(qm(Q(10),x),qa(x,Q(-10))), o=[]; [[qd(qm(Q(10),x),qa(x,Q(10))),'the sign in the bottom is flipped'],[qd(x,qa(x,Q(-10))),'the 10 on top is dropped'],[x,'the image is taken to stand as far away as the object, as it does at 20 cm only'],[qd(Q(100),qa(x,Q(-10))),'the rule is written as 10 + 100/(u − 10) and the 10 is forgotten'],[qa(x,Q(-10)),'10 is simply taken off the object distance']]
    .forEach(([v,why])=>{ if(v&&nice(v)&&D_r43math4(v)&&!(v.p===r.p&&v.q===r.q)&&!o.some(z=>z[0].p===v.p&&z[0].q===v.q)) o.push([v,why]); }); return o.slice(0,3); });
//@src
S('43·math4.s_lens','43·math4','centimetres','an object in front of a lens',()=>{ const n=pk([11,12,14,15,18,20,30,35,50,60,110]), w=pk(WHO); return {v:Q(n),story:w+' sets a candle in front of a lens at '+AT()+': '+n+' cm from it.'}; });
