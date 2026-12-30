/* 41·phys3 How Far Apart Are Two Quantum States? (physics, quantum). Techniques: look-distance, half-flip, three-times,
   quantum-move, picture. No amount with a real unit on the page, so number links only, on the numbers the page works with:
   best chance ½(1 + D), F = 1 − D² for single states (D = 1/2 gives 3/4), both worked in percent, Werner share w (in percent) with negative stretch (1 − 3w)/4,
   K = C₁₂ + C₂₃ − C₁₃ with C₁₃ = 2c² − 1 by the double angle (c = 1/2 gives 3/2), the payoff table (3, 3 for q against q; 1, 1 for keep
   against keep), a chain of n qubits holding n · 2 · χ² numbers (50 · 2 · 4 = 400) against 2ⁿ written out.
   All techniques linked. */
//@nl
const K3_r41phys3=(r,c)=>{ const o=[]; for(const [why,v] of c){ if(!v||!(v.p>0)||v.p>999||v.q>12||(r&&qe(v,r))||o.some(z=>qe(z[1],v))) continue; o.push([why,v]); } return o.slice(0,3); };
const OK_r41phys3=v=>v&&v.p>0&&v.p<=999&&v.q<=12?v:null;
const RT_r41phys3=v=>{ if(!v||!(v.p>0)) return null; const a=Math.round(Math.sqrt(v.p)), b=Math.round(Math.sqrt(v.q)); return a*a===v.p&&b*b===v.q?Q(a,b):null; };
const FR_r41phys3=x=>x&&x.p>0&&x.p<x.q; /* a share strictly between 0 and 1 */
/* look-distance: the best chance of naming which of two equally likely states was sent, ½(1 + D) */
nl('41·phys3.best',{cite:'the look-distance technique',mk:()=>({}),
  say:(p,x,nm)=>'two states, each sent with chance one half, are a look distance of '+nm+' percent apart; give the best chance of naming correctly which was sent, from one measurement, in percent',
  f:x=>{ const d=wh(x); return d&&d>=1&&d<=100?Q(100+d,2):null; },
  w:x=>{ const d=wh(x); return K3_r41phys3(Q(100+d,2),[['the chance of naming wrongly is given',Q(100-d,2)],['the look distance is taken as the chance itself',Q(d)],['the sum is not halved',Q(100+d)],['the states are taken as no better than a guess',Q(50)]]); },
  ln:(x,p,r)=>'best chance = ½(100 + D) = ½(100 + '+qs(x)+') = '+r});
nl('41·phys3.dist',{cite:'the look-distance technique',mk:()=>({}),
  say:(p,x,nm)=>'two single states are a look distance of '+nm+' percent apart, and for single states D = √(1 − F) exactly; give their likeness F = |⟨ψ, φ⟩|² in percent',
  f:x=>{ const d=wh(x); return d&&d>=5&&d<=95&&d%5===0?Q(10000-d*d,100):null; },
  w:x=>{ const d=wh(x); return K3_r41phys3(Q(10000-d*d,100),[['the square is left off',Q(100-d)],['the distance squared is given as the likeness',Q(d*d,100)],['the bound 1 − √F ≤ D is used as if met, F = (1 − D)²',Q((100-d)*(100-d),100)],['the likeness is taken as the distance',Q(d)]]); },
  ln:(x,p,r)=>'F = 1 − D² = 100 − '+qs(x)+'²/100 = '+r});
nl('41·phys3.flip',{cite:'the half-flip technique',mk:()=>({}),
  say:(p,x,nm)=>'a source sends pairs Φ of which '+nm+' percent arrive whole and the rest as the even mix of all four states; give the size of the one negative stretch of its half-flip, (3w − 1)/4, the amount of entanglement, in percent',
  f:x=>{ const w=wh(x); return w&&w>=34&&w<=100?Q(3*w-100,4):null; },
  w:x=>{ const w=wh(x); return K3_r41phys3(Q(3*w-100,4),[['one of the three positive stretches, (1 + w)/4, is read',Q(100+w,4)],['the 4 below is left off',Q(3*w-100)],['the sign of the 1 is turned',Q(3*w+100,4)],['the 1 is left out',Q(3*w,4)]]); },
  ln:(x,p,r)=>'(3w − 1)/4 = (3 · '+qs(x)+' − 100)/4 = '+r});
nl('41·phys3.three',{cite:'the three-times technique',mk:()=>({}),
  say:(p,x,nm)=>'a qubit turned at a steady rate has product average '+nm+' between neighbouring reading times; the far pair is turned twice as far, so by the double angle its average is 2c² − 1: give K = C₁₂ + C₂₃ − C₁₃',
  f:x=>FR_r41phys3(x)?OK_r41phys3(qa(Q(1),qm(qm(Q(2),x),qsub(Q(1),x)))):null,
  w:x=>{ const r=qa(Q(1),qm(qm(Q(2),x),qsub(Q(1),x))), c2=qsub(qm(Q(2),qm(x,x)),Q(1)); return K3_r41phys3(r,[['the far pair’s average is added, not taken away',qa(qm(Q(2),x),c2)],['the far pair’s average is taken as c², not 2c² − 1',qsub(qm(Q(2),x),qm(x,x))],['only one neighbouring pair is counted',qsub(x,c2)],['the bound 1 is given as the value',Q(1)]]); },
  ln:(x,p,r)=>'K = 2c − (2c² − 1) = 2 · '+qs(x)+' − (2 · ('+qs(x)+')² − 1) = '+r});
/* quantum-move: both playing q earn 3 each a day where the old stuck pair (keep, keep) paid 1 */
nl('41·phys3.move',{cite:'the quantum-move technique',mk:()=>({}),
  say:(p,x,nm)=>'two players of the van game play the quantum move q against each other for '+nm+' days, each earning 3 a day, where the old stuck pair, both keeping, paid each 1 a day; give how much more one player earns',
  f:x=>{ const n=wh(x); return n&&n>0&&n<=400?Q(2*n):null; },
  w:x=>{ const n=wh(x); return K3_r41phys3(Q(2*n),[['the old stuck pair’s pay is not taken off',Q(3*n)],['both players’ gains are added',Q(4*n)],['both players’ whole earnings at q are added',Q(6*n)]]); },
  ln:(x,p,r)=>'(3 − 1) · '+qs(x)+' = '+r});
/* picture: a chain of n boxes, each with a free wire of size 2 and two joined wires of size χ, holds n · 2 · χ² numbers */
nl('41·phys3.chain',{cite:'the picture technique',mk:()=>({c:pick([2,3,4])}),
  say:(p,x,nm)=>'the state of a row of '+nm+' qubits is cut into a chain of boxes, one per qubit, each with a free wire of size 2 and two joined wires of size χ = '+p.c+'; give how many numbers the chain holds',
  f:(x,p)=>{ const n=wh(x); return n&&n>=2&&n*2*p.c*p.c<=999?Q(n*2*p.c*p.c):null; },
  w:(x,p)=>{ const n=wh(x), c=p.c; return K3_r41phys3(Q(n*2*c*c),[['the two joined wires are counted as one of size 2χ',Q(n*2*c)],['the free wire is left out',Q(n*c*c)],['the free wire is taken as size χ too',Q(n*c*c*c)],['each box is taken to have four wires',Q(n*4*c*c)],['the sizes of the three wires are added, not multiplied',Q(n*(2+2*c))]]); },
  ln:(x,p,r)=>qs(x)+' · 2 · '+p.c+'² = '+r});
/* picture: written out, a row of n qubits needs 2ⁿ numbers */
nl('41·phys3.full',{cite:'the picture technique',mk:()=>({}),
  say:(p,x,nm)=>'the state of a row of '+nm+' qubits is written out in full, one number for each row of readings; give how many numbers that takes',
  f:x=>{ const n=wh(x); return n&&n>=3&&n<=9?Q(Math.pow(2,n)):null; },
  w:x=>{ const n=wh(x), r=Math.pow(2,n); return K3_r41phys3(Q(r),[['two numbers are taken for each qubit',Q(2*n)],['the count is squared, not two raised to it',Q(n*n)],['one qubit too few is counted',Q(r/2)],['one qubit too many is counted',Q(2*r)]]); },
  ln:(x,p,r)=>'2^'+qs(x)+' = '+r});
sd('41·phys3.counts','41·phys3','look distances, likenesses, shares and counts of qubits',()=>pick([pick([Q(1,3),Q(1,4),Q(3,4),Q(1,2)]),pick([50,60,75,84,91,96]),pick([3,4,5,6,8,10,20,50])]));
