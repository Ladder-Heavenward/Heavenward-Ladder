/* 41·comp8 What Tricks Can One Pair of Qubits Play? (theory of computing). Techniques: two-bit, kick-back, read-last, packed-pair,
   likely-string, penalty-square, slow-slide. No amount with a real unit on the page (chances, bits and grids), so no stations and
   no sources: number links on the counts the page works with. Numbers only from the page: one qubit posted carries two bits with a
   pair shared ahead, one without; one run of the sealed gate in place of two; a plain bit with shared coins right three times in four;
   N = 2ⁿ strings for n qubits; the likely-string score N × avg − 1; the exactly-one penalty gives 1, 0, 1, 4 for 0 to 3 letters set;
   a letter for each region and each of three colours; time as one over the smallest gap squared, gap² = 4(s² + (1 − s)²).
   The other counts are made-up teaching cases.
   No link: read-last moves a reading past gates and leaves every chance as it was, so it gives back what it is handed. */
//@nl
const W_r41comp8=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isInteger(v)?Q(v):null):v; if(!q||!(q.p>0)||q.q>12||q.p>999||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
const OK_r41comp8=v=>!!v&&v.p>0&&v.q>=1&&v.q<=12&&v.p<=999;
/* two-bit: each qubit posted, with its partner of a pair shared ahead, carries two bits */
nl('41·comp8.dense',{cite:'the two-bit technique',mk:()=>({}),
  say:(p,x,nm)=>'a sender holds one qubit of each of '+nm+' pairs shared ahead in Φ, sets each with nothing, the sign gate, the flip gate or both, and posts them all; give how many bits reach the receiver',
  f:x=>{ const n=wh(x); return n!==null&&n>=1&&n<=400?Q(2*n):null; },
  w:x=>{ const n=wh(x); return n===null?[]:W_r41comp8(Q(2*n),[['each qubit is taken to carry one bit, as with nothing shared',n],['the four states are taken as four bits',4*n],['the half sent ahead is counted as carrying a bit of its own',3*n]]); },
  ln:(x,p,r)=>'two bits a posted qubit: 2 × '+qs(x)+' = '+r});
/* kick-back: one run a rule instead of two */
nl('41·comp8.kick',{cite:'the kick-back technique',mk:()=>({}),
  say:(p,x,nm)=>'checking each of some sealed rules for whether f(0) = f(1) by asking about 0 and about 1 takes '+nm+' runs in all; give how many runs the same checks take with the second qubit in the minus state',
  f:x=>{ const n=wh(x); return n!==null&&n>=2&&n%2===0&&n<=999?Q(n/2):null; },
  w:x=>{ const n=wh(x); return n===null?[]:W_r41comp8(Q(n/2),[['the kicked-back sign is taken to save nothing',n],['each rule is taken to need no run at all past the first',1],['the runs are halved twice, as if each run checked two rules',n%4===0?n/4:null],['one run is saved in all, not one a rule',n-1]]); },
  ln:(x,p,r)=>'one run a rule in place of two: '+qs(x)+' ÷ 2 = '+r});
/* packed-pair: the plain rival, one of the two bits sent at random by shared coins, is right three times in four */
nl('41·comp8.plain',{cite:'the packed-pair technique',mk:()=>({}),
  say:(p,x,nm)=>'a sender packs two bits into one plain bit, '+nm+' times, sending one of the two at random by coins shared with the receiver, who then asks for either bit; give how many of the bits asked for are read right on average',
  f:x=>{ const n=wh(x); return n!==null&&n>=4&&n%4===0&&n<=999?Q(3*n/4):null; },
  w:x=>{ const n=wh(x); return n===null?[]:W_r41comp8(Q(3*n/4),[['every bit asked for is taken as a coin toss',n/2],['the bit sent is taken to be the one asked for every time',n],['the photon’s share, about 0.85, is rounded to seven in eight',n%8===0?7*n/8:null],['the bit not sent is taken as always wrong',n/4]]); },
  ln:(x,p,r)=>'right with chance ½ · 1 + ½ · ½ = ¾: '+qs(x)+' × ¾ = '+r});
/* likely-string: n qubits give N = 2ⁿ output strings, each with even chance 1/N in a scrambled machine */
nl('41·comp8.strings',{cite:'the likely-string technique',mk:()=>({}),
  say:(p,x,nm)=>'a random circuit on '+nm+' qubits is scored by its outputs, strings of one bit a qubit; give how many strings N there are, the scrambled machine landing on each with chance one over N',
  f:x=>{ const n=wh(x); return n!==null&&n>=2&&n<=9?Q(Math.pow(2,n)):null; },
  w:x=>{ const n=wh(x); return n===null?[]:W_r41comp8(Q(Math.pow(2,n)),[['the qubits are doubled, not two raised to their number',2*n],['the number of qubits is squared',n*n],['one bit is forgotten',Math.pow(2,n-1)],['two outputs a qubit are added',2*n+1]]); },
  ln:(x,p,r)=>'N = 2 to the power '+qs(x)+' = '+r});
/* likely-string: the score N × avg − 1, with the average given as so many times the even chance 1/N */
nl('41·comp8.score',{cite:'the likely-string technique',mk:()=>({}),
  say:(p,x,nm)=>'a machine’s strings, on a random circuit of many qubits, average an ideal chance '+nm+' times the even chance one over N; give its likely-string score',
  f:x=>{ if(!x||!(x.p>x.q)) return null; const v=qa(x,Q(-1)); return OK_r41comp8(v)?v:null; },
  w:x=>W_r41comp8(qa(x,Q(-1)),[['the 1 is not taken off',x],['the 1 is added instead of taken off',qa(x,Q(1))],['N × avg − 1 is divided by NΣp², about 2, instead of by NΣp² − 1, about 1',qm(qa(x,Q(-1)),Q(1,2))],['the scrambled machine’s 1 is taken off twice',qa(x,Q(-2))]]),
  ln:(x,p,r)=>'score = N × avg − 1 = '+qs(x)+' − 1 = '+r});
/* penalty-square: the exactly-one penalty (x₁ + ⋯ + x_k − 1)² with j letters set is (j − 1)² */
nl('41·comp8.penalty',{cite:'the penalty-square technique',mk:()=>({}),
  say:(p,x,nm)=>'an exactly-one rule is written as the square of (the sum of its yes-or-no letters − 1), and '+nm+' of the letters are set to 1; give the penalty before its weight',
  f:x=>{ const n=wh(x); return n!==null&&n>=2&&n<=30?Q((n-1)*(n-1)):null; },
  w:x=>{ const n=wh(x); return n===null?[]:W_r41comp8(Q((n-1)*(n-1)),[['the square is left off',n-1],['the 1 is taken off after squaring',n*n-1],['the 1 is added inside the square',(n+1)*(n+1)],['the square is doubled',2*(n-1)]]); },
  ln:(x,p,r)=>'('+qs(x)+' − 1)² = '+r});
/* penalty-square: a map in three colours takes one letter for each region and each colour */
nl('41·comp8.colours',{cite:'the penalty-square technique',mk:()=>({}),
  say:(p,x,nm)=>'a map of '+nm+' regions is to be coloured with three colours as a square-and-pair puzzle; give how many yes-or-no letters it takes',
  f:x=>{ const n=wh(x); return n!==null&&n>=2&&n<=300?Q(3*n):null; },
  w:x=>{ const n=wh(x); return n===null?[]:W_r41comp8(Q(3*n),[['one letter a region is taken, holding the colour',n],['the colours are added to the regions',n+3],['a letter is taken for every pair of a region and a colour pair',9*n]]); },
  ln:(x,p,r)=>'a letter for each region and colour: '+qs(x)+' × 3 = '+r});
/* slow-slide: the time grows as one over the smallest gap squared */
nl('41·comp8.slide',{cite:'the slow-slide technique',mk:()=>({k:pick([2,3,4,Q(1,2)])}),
  say:(p,x,nm)=>'a slow slide needs '+nm+' units of time to keep its state lowest; a harder puzzle’s smallest gap is '+(typeof p.k==='number'?p.k+' times smaller':'twice as large')+'; give the time it needs',
  f:(x,p)=>{ if(!x||!(x.p>0)) return null; const k=Q(p.k), v=qd(x,qm(qd(Q(1),k),qd(Q(1),k))); return OK_r41comp8(v)?v:null; },
  w:(x,p)=>{ const k=Q(p.k), r=qd(x,qm(qd(Q(1),k),qd(Q(1),k))); return W_r41comp8(r,[['the time is taken to grow as one over the gap, not its square',qm(x,k)],['the time is taken to grow with the gap squared',qd(x,qm(k,k))],['the gap is cubed',qm(x,qm(k,qm(k,k)))]]); },
  ln:(x,p,r)=>'time ∝ 1/gap²: '+qs(x)+(typeof p.k==='number'?' × '+p.k+'²':' ÷ 2²')+' = '+r});
/* slow-slide: the gap squared between the two stretches of H(s) for the one-letter puzzle is 4(s² + (1 − s)²) */
nl('41·comp8.gap',{cite:'the slow-slide technique',mk:()=>({}),
  say:(p,x,nm)=>'the grid H(s) = (1 − s)H₀ + sH₁ of the page’s one-letter slide is taken at s = '+nm+', between 0 and 1; give the gap between its two stretches, squared',
  f:x=>{ if(!x||!(x.p>0)||!(x.p<x.q)) return null; const t=qa(Q(1),qn(x)), v=qm(Q(4),qa(qm(x,x),qm(t,t))); return OK_r41comp8(v)?v:null; },
  w:x=>{ const t=qa(Q(1),qn(x)), r=qm(Q(4),qa(qm(x,x),qm(t,t))); return W_r41comp8(r,[['the 4 from the gap’s 2 is left unsquared',qm(Q(2),qa(qm(x,x),qm(t,t)))],['the 4 is left off',qa(qm(x,x),qm(t,t))],['(1 − s)² is taken as 1 − s²',qm(Q(4),qa(qm(x,x),qa(Q(1),qn(qm(x,x)))))],['s and 1 − s are added before squaring',Q(4)]]); },
  ln:(x,p,r)=>'gap² = 4(s² + (1 − s)²) = 4('+qs(qm(x,x))+' + '+qs(qm(qa(Q(1),qn(x)),qa(Q(1),qn(x))))+') = '+r});
sd('41·comp8.counts','41·comp8','qubits, letters, runs and grid settings',()=>pick([pick([2,3,4,5,6,8,9]),pick([4,8,12,16,20,24,40]),pick([Q(1,2),Q(1,3),Q(1,4),Q(2,3),Q(3,2),Q(5,4),Q(7,4)])]));
