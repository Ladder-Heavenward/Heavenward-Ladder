/* 24·math3 How Does a Simple Map Turn Wild? (mathematics, rung 24). Techniques: forcing-order, narrow-channel, landing-knob, twin,
   counter, bottleneck. Numbers only from the page: the order …, 16, 8, 4, 2, 1 at its end (4 forces only 2 and 1); calm stretches
   about π/√(aε) steps, growing like 1/√ε; Mike's count y = μ(½ − x); the twin h(θ) = sin²(πθ/2), carrying the tent's 2/3 to 3/4;
   1 Ω beside x Ω gives x/(1 + x), t steps x/(1 + tx), half a step 2x/(2 + x). Other resistors are made-up cases said in the sentence.
   No link: the landing-knob technique finds a knob (3.6786) by halving, no exact value; the bottleneck's period 2π/√(ω² − 1) carries π,
   and its growth like 1/√ε is the narrow channel's link over again. */
//@nl
const P_r24math3=v=>{ const s=qs(v); return /[\/−-]/.test(s)?'('+s+')':s; };
const W_r24math3=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isInteger(v)&&v>0?Q(v):null):v; if(!q||!(q.p>0)||!(q.q>=1)||q.p>999||q.q>12||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
/* forcing-order: a cycle of length 2ᵏ forces exactly the lengths 2ᵏ, …, 4, 2, 1 */
nl('24·math3.force',{cite:'the forcing-order technique',mk:()=>({}),
  say:(p,x,nm)=>'a continuous map of an interval into itself has a cycle of length '+nm+', a power of 2; the forcing order ends …, 16, 8, 4, 2, 1: give how many cycle lengths it is sure to have, counting its own',
  f:x=>{ const n=wh(x); if(!n||n<1||n>512||(n&(n-1))!==0) return null; let k=0; while((1<<k)<n) k++; return Q(k+1); },
  w:x=>{ const n=wh(x); let k=0; while((1<<k)<n) k++; return W_r24math3(Q(k+1),[['every length up to it is taken to be forced',n],['its own length is not counted',k],['the order is read the other way, so 3, 5, 7, … are counted too',n+1]]); },
  ln:(x,p,r)=>{ const n=wh(x); const a=[]; for(let m=n;m>=1;m/=2) a.push(m); return a.join(', ')+': '+r+' lengths'; }});
/* narrow-channel: a calm stretch lasts about π/√(aε) steps, so shrinking the gap by x lengthens it by √x */
nl('24·math3.channel',{cite:'the narrow-channel technique',mk:()=>({}),
  say:(p,x,nm)=>'just before a fold of a map, runs creep through the narrow channel in about π/√(aε) steps; the knob is moved so the gap ε is divided by '+nm+': give how many times as long a calm stretch lasts',
  f:x=>{ const n=wh(x); if(!n||n<4||n>900) return null; const s=Math.round(Math.sqrt(n)); return s*s===n?Q(s):null; },
  w:x=>{ const n=wh(x), s=Math.round(Math.sqrt(n)); return W_r24math3(Q(s),[['the stretch is taken to grow with 1/ε',n],['the root is taken the wrong way up, so the stretch shortens',Q(1,s)],['the stretch is taken to grow with half of 1/ε',Q(n,2)]]); },
  ln:(x,p,r)=>'√'+qs(x)+' = '+r});
/* twin: h(θ) = sin²(πθ/2) carries the tent's points to the logistic rule's at 4 */
nl('24·math3.twin',{cite:'the twin technique',mk:()=>({}),
  say:(p,x,nm)=>'the change of units h(θ) = sin²(πθ/2) makes the tent rule and the logistic rule at 4 twins; give the logistic point that the tent’s point θ = '+nm+' sixths is carried to',
  f:x=>{ const m=[[Q(2),Q(1,4)],[Q(3),Q(1,2)],[Q(4),Q(3,4)]].find(a=>x&&qe(a[0],x)); return m?m[1]:null; },
  w:x=>{ const m=[[Q(2),Q(1,4),Q(3,4)],[Q(3),Q(1,2),Q(1)],[Q(4),Q(3,4),Q(3,4)]].find(a=>qe(a[0],x)); if(!m) return []; const th=qd(x,Q(6)); return W_r24math3(m[1],[['the change of units is skipped',th],['the sine is taken of π times θ, not half of it',m[2]],['the cosine is used, not the sine',qa(Q(1),qn(m[1]))],['θ is squared, the sine forgotten',qm(th,th)]]); },
  ln:(x,p,r)=>'θ = '+qs(qd(x,Q(6)))+': sin²(π · '+P_r24math3(qd(x,Q(6)))+'/2) = '+r});
/* twin: Mike's units y = μ(½ − x) */
nl('24·math3.units',{cite:'the twin technique',mk:()=>({m:pick([Q(2),Q(3),Q(4),Q(7,2)])}),
  say:(p,x,nm)=>'a colony is counted as a share x of its ceiling under the rule x ↦ '+qs(p.m)+'x(1 − x), and in the shifted, scaled count y = μ(½ − x) the rule becomes y ↦ y² + c; give y for x = '+nm,
  f:(x,p)=>x&&x.p>0&&qlt(x,Q(1,2))?qm(p.m,qa(Q(1,2),qn(x))):null,
  w:(x,p)=>W_r24math3(qm(p.m,qa(Q(1,2),qn(x))),[['the shift is forgotten',qm(p.m,x)],['the scale is forgotten',qa(Q(1,2),qn(x))],['only the half is scaled',qa(qd(p.m,Q(2)),qn(x))]]),
  ln:(x,p,r)=>qs(p.m)+' × (½ − '+qs(x)+') = '+r});
/* counter: with α = 1/x, x ↦ x/(1 + x) is a plain step, so t steps give x/(1 + tx) */
nl('24·math3.steps',{cite:'the counter technique',mk:()=>({t:pick([Q(1,2),Q(2),Q(3),Q(1,3)])}),
  say:(p,x,nm)=>'the map x ↦ x/(1 + x) becomes adding 1 when counted in α = 1/x, so t steps of it are x/(1 + tx); give '+qs(p.t)+(qe(p.t,Q(1,2))?' of a step':qe(p.t,Q(1,3))?' of a step':' steps')+' from x = '+nm,
  f:(x,p)=>x&&x.p>0?qd(x,qa(Q(1),qm(p.t,x))):null,
  w:(x,p)=>W_r24math3(qd(x,qa(Q(1),qm(p.t,x))),[['one whole step is taken',qd(x,qa(Q(1),x))],['t is added to 1, not to 1/x',qd(x,qa(Q(1),p.t))],['t is added to x itself, not its counter',qa(x,p.t)]]),
  ln:(x,p,r)=>P_r24math3(x)+'/(1 + '+P_r24math3(p.t)+' · '+P_r24math3(x)+') = '+r});
sd('24·math3.points','24·math3','points, cycle lengths and gaps',()=>pick([Q(1,3),Q(1,2),Q(2,3),Q(1,3),Q(2,3),Q(1,4),Q(1),Q(2),Q(3),Q(4),Q(8),Q(16),Q(9),Q(25)]));
//@st
const SI_r24math3=v=>{ if(!v||!(v.p>0)||!(v.q>=1)) return false; for(const E of [9,6,3,0,-3,-6,-9]){ const k=1-E; let n=v.p, d=v.q; if(k>=0) n=n*Math.pow(10,k); else d=d*Math.pow(10,-k); if(n%d===0){ const t=n/d; if(t>=10&&t<10000) return true; } } return false; };
const OK_r24math3=v=>!!v&&v.p>0&&v.q>=1&&nice(v)&&SI_r24math3(v);
const V_r24math3=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!OK_r24math3(v)||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
/* counter: n resistors of R ohms stood beside x ohms are n steps of adding 1/R to the counter 1/x */
T('24·math3.beside','24·math3','ohms','ohms','the counter technique',
  (q,c)=>{ const o=pk([[1,1],[1,2],[2,1],[3,1],[1,3],[2,2]].filter(([k,n])=>{ const R=qm(q.v,Q(k)); return qf(q.v)>=1&&qf(q.v)<=20000&&qf(R)<=60000&&OK_r24math3(R)&&OK_r24math3(qm(q.v,Q(k,k+n))); })); return o?{k:o[0],n:o[1],R:qm(q.v,Q(o[0]))}:null; },
  p=>'that is the resistance of a resistor; '+(p.n===1?'one resistor':p.n+' resistors')+' of '+qs(p.R)+' ohms '+(p.n===1?'is':'are')+' stood beside it, and counting in 1 over the resistance each adds 1 over '+qs(p.R)+', so '+(p.n===1?'it is one step':'they are '+p.n+' steps')+' of the counter: find the resistance of the whole, in ohms',
  (p,x)=>qm(x,Q(p.k,p.k+p.n)),
  (p,x)=>V_r24math3(qm(x,Q(p.k,p.k+p.n)),[[qa(x,qm(p.R,Q(p.n))),'the resistances are added, as in a row'],[qm(x,Q(p.k,p.k+1)),'only one of the resistors beside it is counted'],[qd(p.R,Q(p.n+1)),'the first resistor is taken to match the others'],[qd(p.R,Q(p.n)),'the first resistor is left out']]));
//@src
S('24·math3.s_res','24·math3','ohms','a resistor on the bench',()=>{ const n=pk([6,12,20,30,60,100,120,300,600]), w=pk(WHO); return {v:Q(n),story:w+' picks a resistor off the bench at '+AT()+': '+n+' ohms.'}; });
