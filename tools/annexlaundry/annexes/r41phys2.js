/* 41·phys2 How Does a Quantum State Leak Into Its Surroundings? (quantum). Techniques: noisy-step, turn-and-forget, loss-law,
   random-string, two-lifetime. Numbers only from the page: the leak keeps the lower state, lowers with share γ, shrinks the
   across readings by √(1 − γ) and slides z to γ + (1 − γ)z; the even shrink multiplies the arrow by 1 − p; three filters at 0°, 60°,
   120° each with weight two thirds, chance ⅔ cos² of the angle; T₁ about 100 μs, T₂ = 2T₁ with loss alone, 1/T₂ = 1/(2T₁) + κ with
   blur; error per gate r = (1 − p)(d − 1)/d, p ≈ 0.996 giving about 0.002; short and long kaon lifetimes about 570 apart.
   The blur times, leak shares and other lifetimes are made-up teaching cases.
   No link: the two-lifetime chance ¼(e^(−Γ_S t) + e^(−Γ_L t) − 2e^(−(Γ_S + Γ_L)t/2) cos Δm t) is exact at no time but t = 0;
   e^(−t/T₁) likewise, so the loss law's falls are left to the T₂ stations. */
//@nl
const W_r41phys2=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isInteger(v)?Q(v):null):v; if(!q||!(q.p>0)||q.q>12||q.p>999||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
/* noisy-step: a leak of share γ keeps 1 − γ of the qubits in the upper state; the across readings shrink by √(1 − γ) instead */
nl('41·phys2.leak',{cite:'the noisy-step technique',mk:()=>pick([{g:Q(3,4),s:Q(1,2)},{g:Q(5,9),s:Q(2,3)},{g:Q(8,9),s:Q(1,3)},{g:Q(7,16),s:Q(3,4)}]),
  say:(p,x,nm)=>'a batch of '+nm+' qubits is made in the upper state, and each goes through a leak to the lower state with share γ = '+qs(p.g)+'; give how many are still in the upper state, on average',
  f:(x,p)=>{ const n=wh(x); if(n===null||n<1) return null; const v=qm(x,qa(Q(1),qn(p.g))); return v.q===1&&v.p<=999?v:null; },
  w:(x,p)=>W_r41phys2(qm(x,qa(Q(1),qn(p.g))),[['the share γ that leaked is given',qm(x,p.g)],['the across shrink √(1 − γ) is used for the upper share',qm(x,p.s)],['the leak is taken to touch only half the batch',qm(x,qa(Q(1),qn(qm(p.g,Q(1,2)))))],['the batch is taken to be untouched, since the step keeps the middle sum',x]]),
  ln:(x,p,r)=>qs(x)+' × (1 − '+qs(p.g)+') = '+r});
/* noisy-step: an even shrink with p multiplies the arrow by 1 − p, so k steps by (1 − p)ᵏ; the arrow given in hundredths */
nl('41·phys2.shrink',{cite:'the noisy-step technique',mk:()=>pick([{sh:Q(1,2),k:2},{sh:Q(1,2),k:1},{sh:Q(1,4),k:2},{sh:Q(1,3),k:2},{sh:Q(1,5),k:1},{sh:Q(1,10),k:2},{sh:Q(1,4),k:1}]),
  say:(p,x,nm)=>'a qubit’s arrow is '+nm+' hundredths long and goes through '+(p.k===1?'one even shrink':p.k+' even shrinks in turn')+', each mixing in the middle ½I with share p = '+qs(p.sh)+'; give its length after, in hundredths',
  f:(x,p)=>{ const n=wh(x); if(n===null||n<1||n>100) return null; let v=x; for(let i=0;i<p.k;i++) v=qm(v,qa(Q(1),qn(p.sh))); return v.q===1&&v.p>=1?v:null; },
  w:(x,p)=>{ const one=qa(Q(1),qn(p.sh)); let r=x; for(let i=0;i<p.k;i++) r=qm(r,one); return W_r41phys2(r,[['the arrow is multiplied by p, not by 1 − p',qm(x,p.k===1?p.sh:qm(p.sh,p.sh))],['the shrink is taken once only',qm(x,one)],['the share is taken off once for each step, not multiplied',qm(x,qa(Q(1),qn(qm(p.sh,Q(p.k)))))],['the arrow is left whole, since an even shrink keeps the middle sum',x],['the ½ of the middle ½I is put on the share too',(()=>{ let v=x; for(let i=0;i<p.k;i++) v=qm(v,qa(Q(1),qn(qm(p.sh,Q(1,2))))); return v; })()]]); },
  ln:(x,p,r)=>qs(x)+' × (1 − '+qs(p.sh)+')'+(p.k===1?'':'^'+p.k)+' = '+r});
/* turn-and-forget: three filters at 0°, 60° and 120° with weight two thirds; outcome k has chance ⅔ cos² of the angle to its filter */
nl('41·phys2.trine',{cite:'the turn-and-forget technique',mk:()=>pick([{d:30,c:Q(3,4)},{d:45,c:Q(1,2)},{d:60,c:Q(1,4)}]),
  say:(p,x,nm)=>'each of '+nm+' photons is set '+p.d+'° from the first of three filters at 0°, 60° and 120°, each kept with weight two thirds, in a three-outcome reading; give how many give the first outcome, on average',
  f:(x,p)=>{ const n=wh(x); if(n===null||n<3) return null; const v=qm(x,qm(p.c,Q(2,3))); return v.q===1&&v.p<=999?v:null; },
  w:(x,p)=>W_r41phys2(qm(x,qm(p.c,Q(2,3))),[['the weight two thirds is left out',qm(x,p.c)],['the chance of passing a plain filter is taken off one',qm(x,qm(qa(Q(1),qn(p.c)),Q(2,3)))],['the weight is taken as one third, for three outcomes',qm(x,qm(p.c,Q(1,3)))],['the outcomes are taken as equally likely',qm(x,Q(1,3))],['the weight two thirds is squared along with the cos',qm(x,qm(p.c,Q(4,9)))]]),
  ln:(x,p,r)=>qs(x)+' × ⅔ cos²('+p.d+'°) = '+qs(x)+' × '+qs(qm(p.c,Q(2,3)))+' = '+r});
/* random-string: error per gate r = (1 − p)(d − 1)/d, with the arrow's loss a gate 1 − p given in thousandths */
nl('41·phys2.pergate',{cite:'the random-string technique',mk:()=>pick([{d:2,w:'one qubit'},{d:2,w:'one qubit'},{d:4,w:'two qubits'}]),
  say:(p,x,nm)=>'random strings of gates on '+p.w+', '+p.d+' dimensions, fall as pᵐ with 1 − p = '+nm+' thousandths; give the error per gate in thousandths',
  f:(x,p)=>{ const n=wh(x); if(n===null||n<1||n>999) return null; const v=qm(x,Q(p.d-1,p.d)); return v.q<=4?v:null; },
  w:(x,p)=>W_r41phys2(qm(x,Q(p.d-1,p.d)),[['1 − p is taken as the error itself',x],['the factor (d − 1)/d is turned over',qm(x,Q(p.d,p.d-1))],['the factor for the other number of dimensions is used',qm(x,p.d===2?Q(3,4):Q(1,2))],['the fall over a string of two gates is used',qm(x,Q(2))]]),
  ln:(x,p,r)=>'r = (1 − p)(d − 1)/d = '+qs(x)+' × '+(p.d-1)+'/'+p.d+' = '+r});
sd('41·phys2.counts','41·phys2','qubits in a batch, arrow lengths and losses a gate',()=>pick([pick([12,16,36,48,72,81,100,144]),pick([20,40,60,80,90,100]),pick([2,4,6,8,10])]));
//@st
const OK_r41phys2=v=>{ if(!v||!(v.p>0)||!(v.q>=1)||!Number.isFinite(v.p)||!nice(v)||v.p/v.q>99999) return false; const T=BigInt(10);
  for(let E=-12;E<=12;E+=3){ const k=1-E; let n=BigInt(v.p), d=BigInt(v.q); if(k>=0) n*=T**BigInt(k); else d*=T**BigInt(-k); if(n%d!==BigInt(0)) continue; const t=n/d; if(t>=BigInt(10)&&t<BigInt(10000)) return true; } return false; };
const V_r41phys2=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!OK_r41phys2(v)||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
/* loss-law: with loss alone, the blend's step lives twice the upper state's lifetime, T₂ = 2T₁ */
T('41·phys2.t2','41·phys2','microseconds','microseconds','the loss-law technique',
  q=>{ const r=qm(q.v,Q(2)); return OK_r41phys2(r)&&V_r41phys2(r,[[q.v,''],[qm(q.v,Q(1,2)),''],[qm(q.v,Q(3)),''],[qm(q.v,Q(4)),'']]).length===3?{}:null; },
  ()=>'that is the lifetime T₁ of a qubit’s upper state, which leaks into surroundings with no memory and suffers no blur; the steady step of an even blend falls as e^(−Γt/2): find its lifetime T₂ in microseconds',
  (p,x)=>qm(x,Q(2)),
  (p,x)=>V_r41phys2(qm(x,Q(2)),[[x,'the step is taken to fall as fast as the upper share'],[qm(x,Q(1,2)),'the half in e^(−Γt/2) is put on the lifetime the wrong way'],[qm(x,Q(3)),'T₂ is taken as 3T₁'],[qm(x,Q(4)),'the half is squared']]));
/* loss-law: with blur κ = 1/B as well, 1/T₂ = 1/(2T₁) + 1/B */
T('41·phys2.blur','41·phys2','microseconds','microseconds','the loss-law technique',
  (q,c)=>{ const b=pk([20,30,40,50,60,100,120,150,200,300,400,600].filter(b=>{ const r=qd(Q(1),qa(qd(Q(1),qm(q.v,Q(2))),Q(1,b))); return OK_r41phys2(r)&&V_r41phys2(r,[[qm(q.v,Q(2)),''],[qd(Q(1),qa(qd(Q(1),q.v),Q(1,b))),''],[qa(qm(q.v,Q(2)),Q(b)),''],[Q(b),'']]).length===3; })); return b?{b}:null; },
  p=>'that is the lifetime T₁ of a qubit’s upper state, and stray fields also blur its blend’s step at a rate κ of one over '+p.b+' microseconds; the rates add, 1/T₂ = 1/(2T₁) + κ: find T₂ in microseconds',
  (p,x)=>qd(Q(1),qa(qd(Q(1),qm(x,Q(2))),Q(1,p.b))),
  (p,x)=>V_r41phys2(qd(Q(1),qa(qd(Q(1),qm(x,Q(2))),Q(1,p.b))),[[qm(x,Q(2)),'the blur is left out'],[qd(Q(1),qa(qd(Q(1),x),Q(1,p.b))),'the 2 on T₁ is forgotten'],[qa(qm(x,Q(2)),Q(p.b)),'the lifetimes are added, not the rates'],[Q(p.b),'only the blur is counted']]));
/* two-lifetime: the long-lived mixture lives k times the short (for neutral kaons, about 570) */
T('41·phys2.long','41·phys2','nanoseconds','nanoseconds','the two-lifetime technique',
  (q,c)=>{ const k=pk([570,570,10,100,20].filter(k=>{ const r=qm(q.v,Q(k)); return OK_r41phys2(r)&&V_r41phys2(r,[[qd(q.v,Q(k)),''],[qm(q.v,Q(2*k)),''],[qm(q.v,Q(k,2)),'']]).length===3; })); return k?{k}:null; },
  p=>'that is the lifetime of the short-lived mixture of a two-state particle'+(p.k===570?' such as the neutral kaon, whose long-lived mixture lives about 570 times longer':', made up for the case, whose long-lived mixture lives '+p.k+' times longer')+': find the long lifetime in nanoseconds',
  (p,x)=>qm(x,Q(p.k)),
  (p,x)=>V_r41phys2(qm(x,Q(p.k)),[[qd(x,Q(p.k)),'the short lifetime is divided by the ratio'],[qm(x,Q(2*p.k)),'the size’s fall, at half the rate, is used for the lifetime'],[qm(x,Q(p.k,2)),'the ratio is halved, as if only half the beam fell apart fast']]));
//@src
S('41·phys2.s_t1','41·phys2','microseconds','a qubit’s lifetime',()=>{ const n=pk([50,60,80,100,120,150,200]), w=pk(WHO); return {v:Q(n),story:w+' times how long a superconducting qubit’s upper state lasts at '+AT()+': '+n+' microseconds.'}; });
S('41·phys2.s_short','41·phys2','nanoseconds','a short lifetime',()=>{ const n=pk([Q(1,10),Q(1,5),Q(1,2),Q(1)]), w=pk(WHO); return {v:n,story:w+' reads a made-up two-state particle’s short lifetime off a decay curve at '+AT()+': '+qs(n)+' nanoseconds.'}; });
