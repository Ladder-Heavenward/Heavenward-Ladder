/* 43·math11 What Hides in Counting Partitions? (mathematics, rung 43). Techniques: sea, two-apart, fifth-place, q-count,
   clock-pieces.
   Nothing with a unit, so number links only, on the page's counts: the powers k(3k − 1)/2 kept in the product of every 1 − qⁿ
   (1, 2, 5, 7, 12, …) and the split counts their recurrence gives; 9 split five ways two apart; p(5n + 4) and p(7n + 5) divided by
   5 and 7 (5, 30, 135, 490; 7, 77, 490, 2436); the cube's powers k(k + 1)/2; the orders of 4 books by inversions 1, 3, 5, 6, 5, 3, 1;
   the q-count 1 + q + ⋯ + q^(k − 1); 35 flat pieces of dimension 2 in four bits over the clock of 2.
   Every technique has a link. */
//@nl
const W_r43math11=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isInteger(v)?Q(v):null):v; if(!q||!(q.p>0)||!(q.q>=1)||q.q>12||q.p>999||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
/* split counts p(0..40) by the recurrence of the sea technique */
const PT_r43math11=(()=>{ const p=[1]; for(let n=1;n<=40;n++){ let s=0; for(let k=1;;k++){ const a=k*(3*k-1)/2, b=k*(3*k+1)/2; if(a>n) break; const sg=k%2?1:-1; s+=sg*p[n-a]; if(b<=n) s+=sg*p[n-b]; } p.push(s); } return p; })();
/* splittings of n with parts two apart (gap g = 2) or all different (g = 1), and two apart with no part 1 (min 2) */
const A_r43math11=(n,g,mn)=>{ const go=(left,max)=>{ if(left===0) return 1; let c=0; for(let a=Math.min(left,max);a>=mn;a--) c+=go(left-a,a-g); return c; }; return go(n,n); };
const QB_r43math11=(n,k,q)=>{ let a=1,b=1; for(let i=0;i<k;i++){ a*=Math.pow(q,n-i)-1; b*=Math.pow(q,k-i)-1; } return a/b; };
const C_r43math11=(n,k)=>{ let r=1; for(let i=0;i<k;i++) r=r*(n-i)/(i+1); return r; };
/* sea: the product of every 1 − qⁿ keeps only the powers k(3k − 1)/2, k any whole number */
nl('43·math11.pent',{cite:'the sea technique',mk:()=>({s:pick([1,-1])}),
  say:(p,x,nm)=>'the product of every 1 − qⁿ keeps only the powers k(3k − 1)/2, k running over every whole number, below zero too; give the power for k = '+(p.s>0?'':'minus ')+nm,
  f:(x,p)=>{ const k=wh(x); if(k===null||k<1||k>25) return null; return Q(p.s>0?k*(3*k-1)/2:k*(3*k+1)/2); },
  w:(x,p)=>{ const k=wh(x), r=p.s>0?k*(3*k-1)/2:k*(3*k+1)/2; return W_r43math11(Q(r),[['the powers are taken as the squares k²',k*k],['the sign of k is ignored',p.s>0?k*(3*k+1)/2:k*(3*k-1)/2],['the half is forgotten',2*r],['the triangle number k(k + 1)/2 is taken',k*(k+1)/2]]); },
  ln:(x,p,r)=>(p.s>0?qs(x)+' · (3 · '+qs(x)+' − 1) ÷ 2':'(−'+qs(x)+') · (3 · (−'+qs(x)+') − 1) ÷ 2')+' = '+r});
/* sea: the split counts by the recurrence p(n) = p(n − 1) + p(n − 2) − p(n − 5) − p(n − 7) + ⋯ */
nl('43·math11.split',{cite:'the sea technique',mk:()=>({}),
  say:(p,x,nm)=>'the split counts obey p(n) = p(n − 1) + p(n − 2) − p(n − 5) − p(n − 7) + ⋯, from the product of every 1 − qⁿ, with p(0) = 1; give the number of ways to split '+nm+' into parts',
  f:x=>{ const n=wh(x); return n!==null&&n>=2&&n<=21?Q(PT_r43math11[n]):null; },
  w:x=>{ const n=wh(x); return W_r43math11(Q(PT_r43math11[n]),[['only the first two terms of the recurrence are kept',PT_r43math11[n-1]+PT_r43math11[n-2]],['the split count of one less is given',PT_r43math11[n-1]],['orders of the parts are counted too',n<=10?Math.pow(2,n-1):null],['only splittings into different parts are counted',A_r43math11(n,1,1)]]); },
  ln:(x,p,r)=>'p('+qs(x)+') from the recurrence = '+r});
/* two-apart: splittings whose parts are each at least two more than the next */
nl('43·math11.apart',{cite:'the two-apart technique',mk:()=>({m:pick([1,1,2])}),
  say:(p,x,nm)=>'a splitting is two apart when each part is at least two more than the next; give how many splittings of '+nm+' are two apart'+(p.m===2?', with no part 1':''),
  f:(x,p)=>{ const n=wh(x); if(n===null||n<3||n>40) return null; const r=A_r43math11(n,2,p.m); return r>0?Q(r):null; },
  w:(x,p)=>{ const n=wh(x); return W_r43math11(Q(A_r43math11(n,2,p.m)),[['the parts are only asked to differ',A_r43math11(n,1,p.m)],[p.m===2?'part 1 is let in':'part 1 is left out',A_r43math11(n,2,p.m===2?1:2)],['every splitting is counted',PT_r43math11[n]]]); },
  ln:(x,p,r)=>'splittings of '+qs(x)+' two apart'+(p.m===2?', no part 1':'')+' = '+r});
/* fifth-place: five divides p(5n + 4) and seven divides p(7n + 5); give the count over the prime */
nl('43·math11.fifth',{cite:'the fifth-place technique',mk:()=>pick([{m:5,a:4},{m:7,a:5}]),
  say:(p,x,nm)=>p.m+' divides the split count p('+p.m+'n + '+p.a+') for every n; for n = '+nm+', give that split count divided by '+p.m,
  f:(x,p)=>{ const n=wh(x); if(n===null||n<1) return null; const i=p.m*n+p.a; return i<=40?Q(PT_r43math11[i]/p.m):null; },
  w:(x,p)=>{ const n=wh(x), i=p.m*n+p.a; return W_r43math11(Q(PT_r43math11[i]/p.m),[['the count is not divided',PT_r43math11[i]],['the place is given, not the count',i],['the place is read as '+p.m+'n',PT_r43math11[p.m*n]%p.m===0?PT_r43math11[p.m*n]/p.m:null],['the count at the next place is divided',PT_r43math11[i+1]%p.m===0?PT_r43math11[i+1]/p.m:null]]); },
  ln:(x,p,r)=>'p('+(p.m*wh(x)+p.a)+') = '+PT_r43math11[p.m*wh(x)+p.a]+', ÷ '+p.m+' = '+r});
/* fifth-place: the cube of the product keeps only the triangle powers k(k + 1)/2, coefficient (−1)ᵏ(2k + 1) */
nl('43·math11.cube',{cite:'the fifth-place technique',mk:()=>({}),
  say:(p,x,nm)=>'the product of every 1 − qⁿ, cubed, is the sum of (−1)ᵏ(2k + 1) q^(k(k + 1)/2); give the power of q in the term for k = '+nm,
  f:x=>{ const k=wh(x); return k!==null&&k>=1&&k<=43?Q(k*(k+1)/2):null; },
  w:x=>{ const k=wh(x); return W_r43math11(Q(k*(k+1)/2),[['the coefficient’s size 2k + 1 is given',2*k+1],['the first power’s k(3k − 1)/2 is used',k*(3*k-1)/2],['the half is forgotten',k*(k+1)],['k(k − 1)/2 is taken',k*(k-1)/2]]); },
  ln:(x,p,r)=>qs(x)+' · '+(wh(x)+1)+' ÷ 2 = '+r});
/* q-count: orders of n things with exactly 1 or 2 pairs the wrong way round, coefficients of the q-count factorial */
nl('43·math11.inv',{cite:'the q-count technique',mk:()=>({j:pick([1,2])}),
  say:(p,x,nm)=>'of the orders of '+nm+' books, give how many have exactly '+(p.j===1?'one pair':'two pairs')+' standing the wrong way round, read off the product of the q-counts of 1 to '+nm,
  f:(x,p)=>{ const n=wh(x); if(n===null||n<3||n>40) return null; return Q(p.j===1?n-1:(n-2)*(n+1)/2); },
  w:(x,p)=>{ const n=wh(x), r=p.j===1?n-1:(n-2)*(n+1)/2; return W_r43math11(Q(r),[['the books are counted, not the gaps between neighbours',n],['the pairs of books are counted',n*(n-1)/2],[p.j===1?'two swaps are counted':'only neighbouring swaps are counted',p.j===1?(n-2)*(n+1)/2:n-1],['the pairs of neighbour swaps are counted without the overlaps',p.j===2?(n-1)*(n-2)/2:null]]); },
  ln:(x,p,r)=>(p.j===1?qs(x)+' − 1':'('+qs(x)+' − 2)('+qs(x)+' + 1) ÷ 2')+' = '+r});
/* q-count: the q-count of k, 1 + q + ⋯ + q^(k − 1), read at a whole q */
nl('43·math11.qcount',{cite:'the q-count technique',mk:()=>({q:pick([2,3])}),
  say:(p,x,nm)=>'the q-count of k is 1 + q + ⋯ + q^(k − 1); give the q-count of '+nm+' at q = '+p.q,
  f:(x,p)=>{ const k=wh(x); if(k===null||k<2) return null; const r=(Math.pow(p.q,k)-1)/(p.q-1); return r<=999?Q(r):null; },
  w:(x,p)=>{ const k=wh(x); return W_r43math11(Q((Math.pow(p.q,k)-1)/(p.q-1)),[['the q-count of k is taken as kq',k*p.q],['the top power q^k is given',Math.pow(p.q,k)],['the 1 is left out of the sum',(Math.pow(p.q,k)-1)/(p.q-1)-1],['the plain count k is given',k]]); },
  ln:(x,p,r)=>'('+p.q+'^'+qs(x)+' − 1) ÷ ('+p.q+' − 1) = '+r});
/* clock-pieces: flat pieces of dimension k in lists of n hours over the clock of q: the q-count shuffle number at q */
nl('43·math11.pieces',{cite:'the clock-pieces technique',mk:()=>pick([{k:1,q:2},{k:2,q:2},{k:1,q:3},{k:2,q:3},{k:2,q:2}]),
  say:(p,x,nm)=>'in the space of lists of '+nm+' hours over the clock of '+p.q+', give how many flat pieces of dimension '+p.k+' there are',
  f:(x,p)=>{ const n=wh(x); if(n===null||n<=p.k||n>12) return null; const r=QB_r43math11(n,p.k,p.q); return r<=999?Q(r):null; },
  w:(x,p)=>{ const n=wh(x), num=p.k===1?Math.pow(p.q,n)-1:(Math.pow(p.q,n)-1)*(Math.pow(p.q,n)-p.q); return W_r43math11(Q(QB_r43math11(n,p.k,p.q)),[['the plain count, at q = 1, is given',C_r43math11(n,p.k)],['the free '+(p.k===1?'vectors':'pairs')+' are not divided by those inside each piece',num],['every list is counted',Math.pow(p.q,n)],['the top power q^(k(n − k)) alone is given',Math.pow(p.q,p.k*(n-p.k))]]); },
  ln:(x,p,r)=>(p.k===1?'('+p.q+'^'+qs(x)+' − 1) ÷ ('+p.q+' − 1)':'('+p.q+'^'+qs(x)+' − 1)('+p.q+'^'+qs(x)+' − '+p.q+') ÷ (('+p.q+'² − 1)('+p.q+'² − '+p.q+'))')+' = '+r});
sd('43·math11.counts','43·math11','places, numbers to split, books and dimensions',()=>pick([pick([1,2,3,4,5,6]),pick([7,8,9,10,12,15]),pick([4,5,6,8])]));
