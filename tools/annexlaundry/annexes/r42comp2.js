/* 42·comp2 How Few States Can a Word Machine Have? (computing, rung 42). Techniques: shared-ending, telling-word, blow-up, near-word,
   separating, reset, examples-alone, asking.
   Numbers from the page: the remainder machine for numerals in twos steps r → 2r + d by 6, and its six states merge to three; a
   guessing machine for "the n-th letter from the end is a" has n + 1 states and every choice-free one at least 2ⁿ; the near-word
   machine has (n + 1)(k + 1) states; lengths 100 and 112 differ by 12, a multiple of 1, 2, 3, 4, told apart by counting by 5; the dial
   of 4 positions needs (n − 1)² = 9 letters. Other moduli, word lengths and edit counts are cases, said as cases.
   No units on the page: number links only.
   No link: the shared-ending technique's node counts depend on the letters of a word list; the examples-alone technique proves no
   learner can settle and names no count; the asking technique's bound, at most n wrong guesses for n states, gives back the count
   it is handed. */
//@nl
const W_r42comp2=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isInteger(v)?Q(v):null):v; if(!q||!(q.p>0)||!(q.q>=1)||q.q>12||q.p>999||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
/* telling-word: the remainder machine for numerals in twos goes from state r on digit d to 2r + d, by the modulus */
nl('42·comp2.step',{cite:'the telling-word technique',mk:()=>({m:pick([5,6,7,9,10,12]),d:pick([0,1,1])}),
  say:(p,x,nm)=>'a machine reads a numeral in twos and keeps its remainder by '+p.m+'; it is in state '+nm+' and reads the digit '+p.d+': give its next state',
  f:(x,p)=>{ const r=wh(x); if(r===null||r<1||r>=p.m) return null; const s=(2*r+p.d)%p.m; return s>0?Q(s):null; },
  w:(x,p)=>{ const r=wh(x); return r===null?[]:W_r42comp2(Q((2*r+p.d)%p.m),[['the remainder is not taken',2*r+p.d],['the digit is added without doubling the state',(r+p.d)%p.m],['the state is doubled after the digit is added',(2*(r+p.d))%p.m],['the digit is read as a numeral in tens, times ten',(10*r+p.d)%p.m]]); },
  ln:(x,p,r)=>'2 · '+qs(x)+' + '+p.d+' = '+(2*wh(x)+p.d)+', by '+p.m+': '+r});
/* blow-up: for the n-th letter from the end, a guessing machine needs n + 1 states and a choice-free one 2ⁿ */
nl('42·comp2.blow',{cite:'the blow-up technique',mk:()=>({}),
  say:(p,x,nm)=>'a log is checked for the rule that the letter '+nm+' places from the end is an a; give the fewest states a choice-free machine for it can have',
  f:x=>{ const n=wh(x); return n!==null&&n>=1&&n<=9?Q(Math.pow(2,n)):null; },
  w:x=>{ const n=wh(x); return n===null?[]:W_r42comp2(Q(Math.pow(2,n)),[['the guessing machine’s count, guess then count, is given',n+1],['the places are squared, not two raised to them',n*n],['the places are doubled',2*n],['two to the power one more is taken, a state for each word and one to start',Math.pow(2,n+1)]]); },
  ln:(x,p,r)=>'2^'+qs(x)+' words of length '+qs(x)+' told apart in pairs: '+r});
/* near-word: the machine for every word within k edits of a word of n letters has (n + 1)(k + 1) states */
nl('42·comp2.near',{cite:'the near-word technique',mk:()=>({k:pick([1,1,2,3])}),
  say:(p,x,nm)=>'a phone builds a guessing machine for every word within '+p.k+' edit'+(p.k===1?'':'s')+' of a typed word of '+nm+' letters, a state for each count of letters used and edits spent; give how many states it has',
  f:(x,p)=>{ const n=wh(x); return n!==null&&n>=2&&(n+1)*(p.k+1)<=999?Q((n+1)*(p.k+1)):null; },
  w:(x,p)=>{ const n=wh(x); return n===null?[]:W_r42comp2(Q((n+1)*(p.k+1)),[['no letters used is not counted as a state',n*(p.k+1)],['no edits spent is not counted as a state',(n+1)*p.k],['both counts start at 1',n*p.k],['the counts are added, not paired',n+p.k+2]]); },
  ln:(x,p,r)=>'('+qs(x)+' + 1)('+p.k+' + 1) = '+r});
/* separating: two one-letter words whose lengths differ by d are told apart by counting the length by the least number that does not divide d */
nl('42·comp2.sep',{cite:'the separating technique',mk:()=>({}),
  say:(p,x,nm)=>'two words of one letter, both long, have lengths that differ by '+nm+'; give the fewest states of a machine that counts the length by a remainder and tells them apart',
  f:x=>{ const d=wh(x); if(d===null||d<2||d>999) return null; let m=2; while(d%m===0) m++; return Q(m); },
  w:x=>{ const d=wh(x); if(d===null||d<2||d>999) return []; let m=2; while(d%m===0) m++; let s=2; while(d%s!==0) s++; return W_r42comp2(Q(m),[['the least number that divides the difference is taken, so both lengths leave one remainder',s],['the last number that divides the difference is taken',m-1],['one state more than the difference is taken',d+1],['the difference itself is taken as the count',d]]); },
  ln:(x,p,r)=>{ const d=wh(x); if(d===null||d<2) return qs(x)+': count by '+r; let m=2; const ds=[]; while(d%m===0){ ds.push(m); m++; } return (ds.length?ds.join(', ')+' divide'+(ds.length===1?'s ':' ')+qs(x)+'; ':'')+r+' does not: count by '+r; }});
/* reset: the dial machine of n positions needs (n − 1)² letters to reset */
nl('42·comp2.reset',{cite:'the reset technique',mk:()=>({}),
  say:(p,x,nm)=>'a dial has '+nm+' positions, one button turning it one place round and another moving position 0 to position 1 only; give the length of its shortest resetting word',
  f:x=>{ const n=wh(x); return n!==null&&n>=3&&n<=32?Q((n-1)*(n-1)):null; },
  w:x=>{ const n=wh(x); return n===null?[]:W_r42comp2(Q((n-1)*(n-1)),[['the positions are squared',n*n],['one merge is taken for each position, with no turns between',n-1],['each merge is taken to need a full turn of n letters',(n-1)*n],['the bound on the pair-at-a-time word, about n³ ÷ 2, is given',n%2===0?n*n*n/2:null]]); },
  ln:(x,p,r)=>'('+qs(x)+' − 1)² = '+r});
sd('42·comp2.counts','42·comp2','states, places and length differences',()=>pick([pick([1,2,3,4,5]),pick([3,4,5,6,8]),pick([6,12,24,60,120,30,36])]));
