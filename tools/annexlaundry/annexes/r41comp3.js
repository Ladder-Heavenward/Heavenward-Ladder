/* 41·comp3 What Can No Program Ever Decide? (theory of computing). Techniques: one-instruction, four-sign, fixing, matching, ladder.
   No amount with a unit on the page, so no stations and no sources: number links on the counts the page works with. Numbers only
   from the page: an add is three take-away-and-jump instructions, a copy empties the cell first (one more); (R)λR on a run of ones;
   the box a/baa, ab/aa, bba/bb with its match 3, 2, 3, 1; f₀(n) = n + 1, f₁(n) = 2n, f₂(n) = n · 2ⁿ.
   No link: the fixing technique turns a program and a value into a program's code, a construction and not an amount. */
//@nl
const W_r41comp3=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isInteger(v)?Q(v):null):v; if(!q||!(q.p>0)||q.q>12||q.p>999||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
/* one-instruction: an add of one cell into another is three take-away-and-jump instructions */
nl('41·comp3.adds',{cite:'the one-instruction technique',mk:()=>({}),
  say:(p,x,nm)=>'a program of a machine with many kinds of instruction does '+nm+' adds of one cell into another; give how many take-away-and-jump instructions they become, with one cell kept at zero',
  f:x=>{ const n=wh(x); return n!==null&&n>=1&&3*n<=999?Q(3*n):null; },
  w:x=>{ const n=wh(x); return W_r41comp3(Q(3*n),[['each add is taken as one instruction',n],['each add is taken as a copy, emptying the cell first',4*n],['the step that puts the zero cell back is left out',2*n],['one more is counted for the zero cell',3*n+1]]); },
  ln:(x,p,r)=>'three to an add: 3 × '+qs(x)+' = '+r});
/* one-instruction: a copy empties the cell by taking it from itself, then adds (four); an add is three */
nl('41·comp3.copies',{cite:'the one-instruction technique',mk:()=>({a:pick([1,2,3,4,5])}),
  say:(p,x,nm)=>'a program makes '+nm+' copies of one cell into another and '+p.a+(p.a===1?' add':' adds')+'; a copy empties its cell by taking it from itself and then adds, and an add is three take-away-and-jump instructions: give how many instructions they take',
  f:(x,p)=>{ const n=wh(x); return n!==null&&n>=1&&4*n+3*p.a<=999?Q(4*n+3*p.a):null; },
  w:(x,p)=>{ const n=wh(x); return W_r41comp3(Q(4*n+3*p.a),[['the emptying step of each copy is left out',3*n+3*p.a],['the adds are left out',4*n],['each copy and each add is taken as one instruction',n+p.a],['the copies are taken as three and the adds as four',3*n+4*p.a]]); },
  ln:(x,p,r)=>'4 × '+qs(x)+' + 3 × '+p.a+' = '+r});
/* four-sign: (R)λR on a run of n ones carries out n steps right in the loop, then λ and R */
nl('41·comp3.signs',{cite:'the four-sign technique',mk:()=>({}),
  say:(p,x,nm)=>'the program (R)λR adds one to a number written as '+nm+' ones, the head starting on the first 1; give how many of the signs R and λ it carries out before it ends',
  f:x=>{ const n=wh(x); return n!==null&&n>=1&&n<=900?Q(n+2):null; },
  w:x=>{ const n=wh(x); return W_r41comp3(Q(n+2),[['the ones left on the tape are counted, not the signs carried out',n+1],['only the steps in the loop are counted',n],['the brackets are counted as signs too',n+4],['the loop is taken to step past the blank once more',n+3]]); },
  ln:(x,p,r)=>qs(x)+' steps right in the loop, then λ and R: '+qs(x)+' + 2 = '+r});
/* matching: in the box a/baa, ab/aa, bba/bb the first kind puts the top 2 behind and the third kind 1 ahead */
nl('41·comp3.balance',{cite:'the matching technique',mk:()=>({}),
  say:(p,x,nm)=>'from the box with kinds a over baa, ab over aa and bba over bb, a row uses '+nm+' tiles of the first kind; give how many of the third kind it needs for top and bottom to be the same length',
  f:x=>{ const n=wh(x); return n!==null&&n>=1&&n<=400?Q(2*n):null; },
  w:x=>{ const n=wh(x); return W_r41comp3(Q(2*n),[['one of the third kind is taken to match one of the first',n],['the third kind is taken to gain 2 and the first to lose 1',n%2===0?n/2:null],['the bottom letters of the first kind are counted, not the gap',3*n],['one more third-kind tile is added to close the row',2*n+1]]); },
  ln:(x,p,r)=>'each first-kind tile puts the top 3 − 1 = 2 behind, each third-kind 3 − 2 = 1 ahead: 2 × '+qs(x)+' = '+r});
/* matching: the length of the matched string for a row of n first-kind, 2n third-kind and k second-kind tiles */
nl('41·comp3.spell',{cite:'the matching technique',mk:()=>({k:pick([1,2,3])}),
  say:(p,x,nm)=>'from the box a over baa, ab over aa and bba over bb, a matching row uses '+nm+' tiles of the first kind, twice as many of the third and '+p.k+' of the second; give the length of the string top and bottom both spell',
  f:(x,p)=>{ const n=wh(x); return n!==null&&n>=1&&7*n+2*p.k<=999?Q(7*n+2*p.k):null; },
  w:(x,p)=>{ const n=wh(x); return W_r41comp3(Q(7*n+2*p.k),[['the second kind is left out',7*n],['top and bottom lengths are added',14*n+4*p.k],['the third kind is counted as many as the first',4*n+2*p.k],['the bottoms of the third kind are counted with 3 letters',9*n+2*p.k]]); },
  ln:(x,p,r)=>'top: '+qs(x)+' × 1 + '+p.k+' × 2 + 2 × '+qs(x)+' × 3 = '+r});
/* ladder: f₂(n) = n · 2ⁿ */
nl('41·comp3.f2',{cite:'the ladder technique',mk:()=>({}),
  say:(p,x,nm)=>'on the ladder of faster functions f₁ doubles and f₂ runs f₁ n times starting at n; give f₂ of '+nm,
  f:x=>{ const n=wh(x); return n!==null&&n>=1&&n<=7?Q(n*Math.pow(2,n)):null; },
  w:x=>{ const n=wh(x); return W_r41comp3(Q(n*Math.pow(2,n)),[['f₁ is run once',2*n],['the n in front is dropped',Math.pow(2,n)],['f₁ is run one time too few',n*Math.pow(2,n-1)],['the power and the base are swapped',n*n*n]]); },
  ln:(x,p,r)=>'f₂('+qs(x)+') = '+qs(x)+' · 2^'+qs(x)+' = '+r});
/* ladder: f₁ run k times on n doubles k times */
nl('41·comp3.runs',{cite:'the ladder technique',mk:()=>({k:pick([2,3,4])}),
  say:(p,x,nm)=>'on the ladder of faster functions f₁ doubles; give f₁ run '+p.k+' times in a row, starting at '+nm,
  f:(x,p)=>{ const n=wh(x); return n!==null&&n>=1&&n*Math.pow(2,p.k)<=999?Q(n*Math.pow(2,p.k)):null; },
  w:(x,p)=>{ const n=wh(x); return W_r41comp3(Q(n*Math.pow(2,p.k)),[['the doublings are added, not repeated',n*2*p.k],['one doubling is lost',n*Math.pow(2,p.k-1)],['f₀ is run instead, adding one each time',n+p.k],['the start is squared each time',p.k===2?n*n*n*n:null]]); },
  ln:(x,p,r)=>qs(x)+' · 2^'+p.k+' = '+r});
sd('41·comp3.counts','41·comp3','counts of adds, ones and tiles',()=>pick([1,2,3,4,5,6,7,8,10,12]));
