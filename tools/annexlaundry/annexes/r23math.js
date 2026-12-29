/* 23·math How Can One Table Turn a List Into Another? (mathematics, rung 23). Techniques: truth-bracket, forward-difference,
   falling-power, choosing-transform, box-count, divisor-sign, bag-transform, product-slopes, chain-slopes, storing-triangle,
   inside-out, lowered-power. No amount with a unit on the page, so no stations and no sources: number links only, on the counts the
   page itself works with. Numbers only from the page: revisions over n days, Σ(n − k + 1); square layers 0, 1, 5, 14, 30, 55,
   k(k + 1)(2k + 1)/6; triangular layers n(n + 1)(n + 2)/6 (n = 4 gives 20); coats with none right D₄ = 9; box counts n = 4: 1, 7, 6, 1,
   row sums 1, 2, 5, 15; lowest-terms count of 12 is 4; stamps 1, 1, 3, 3, 6 (one design of 1, two of 2); the n-th slope of x²eˣ at 0 is
   C(n, 2)·2; terms of the chain's slopes are the row sums of box counts (15 at n = 4); slab paths store 1/(1 − x − x²); calling-tree
   shapes (1/n)C(2n − 2, n − 1): 1, 1, 2, 5, 14; sum of k³ below n is (n(n − 1)/2)².
   All techniques linked. */
//@nl
const W_r23math=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isInteger(v)&&v>0?Q(v):null):v; if(!q||!(q.p>0)||!(q.q>=1)||q.p>999||q.q>12||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
const C_r23math=(n,k)=>{ if(k<0||k>n) return 0; let r=1; for(let i=1;i<=k;i++) r=r*(n-k+i)/i; return Math.round(r); };
const F_r23math=n=>{ let r=1; for(let i=2;i<=n;i++) r*=i; return r; };
const S2_r23math=n=>{ const row=[[1]]; for(let i=1;i<=n;i++){ const p=row[i-1], r=[0]; for(let k=1;k<=i;k++) r[k]=(p[k-1]||0)+k*(p[k]||0); row.push(r); } return row; };
const BELL_r23math=n=>S2_r23math(n)[n].reduce((a,b)=>a+b,0);
/* truth-bracket: one bracket [1 ≤ k ≤ j ≤ n], sums swapped, word k revised n − k + 1 times; added up that is n(n + 1)/2 */
nl('23·math.revise',{cite:'the truth-bracket technique',mk:()=>({}),
  say:(p,x,nm)=>'a course runs for '+nm+' days, and each day j one new word is learned and then every word k from 1 to j is revised; swap the two sums by writing the limits as one truth bracket, so word k is revised on days k to the last: give the total of revisions',
  f:x=>{ const n=wh(x); return n&&n>=2&&n<=40?Q(n*(n+1)/2):null; },
  w:x=>{ const n=wh(x); return W_r23math(Q(n*(n+1)/2),[['every word is taken as revised every day',n*n],['word k is taken as revised on days k + 1 to the last, one day short',n*(n-1)/2],['only the last day’s revisions are counted',n],['the days are counted twice over',n*(n+1)]]); },
  ln:(x,p,r)=>'Σ over k of ('+qs(x)+' − k + 1) = '+qs(x)+' · '+(wh(x)+1)+' ÷ 2 = '+r});
/* forward-difference: square layers, left edge 0, 1, 3, 2, so u_k = k + 3C(k, 2) + 2C(k, 3) = k(k + 1)(2k + 1)/6 */
nl('23·math.stack',{cite:'the forward-difference technique',mk:()=>({}),
  say:(p,x,nm)=>'oranges are stacked in square layers, one on top, then four, nine and so on; the difference table of the totals has left edge 0, 1, 3, 2, so the total for k layers is k + 3·C(k, 2) + 2·C(k, 3): give the total for '+nm+' layers',
  f:x=>{ const k=wh(x); return k&&k>=2&&k<=13?Q(k*(k+1)*(2*k+1)/6):null; },
  w:x=>{ const k=wh(x); return W_r23math(Q(k*(k+1)*(2*k+1)/6),[['only the bottom layer is counted',k*k],['the edge is read one row short, k + 3·C(k, 2)',k+3*C_r23math(k,2)],['the layers are taken as triangles, not squares',k*(k+1)/2],['the choosing numbers are left out, k + 3k + 2k',6*k]]); },
  ln:(x,p,r)=>{ const k=wh(x); return qs(x)+' + 3 · '+C_r23math(k,2)+' + 2 · '+C_r23math(k,3)+' = '+r; }});
/* falling-power: n triangular layers, the sum of (j + 1) to the falling 2 over 2, collapses to (n + 2) to the falling 3 over 6 */
nl('23·math.tins',{cite:'the falling-power technique',mk:()=>({}),
  say:(p,x,nm)=>'tins are stacked in triangular layers, layer j holding (j + 1) to the falling 2, over 2; the sum of a falling power collapses, so the total for n layers is (n + 2) to the falling 3, over 6: give the total for '+nm+' layers',
  f:x=>{ const n=wh(x); return n&&n>=2&&n<=16?Q(n*(n+1)*(n+2)/6):null; },
  w:x=>{ const n=wh(x); return W_r23math(Q(n*(n+1)*(n+2)/6),[['the collapse is taken one layer too far, as if the sum ran to n + 1',(n+1)*(n+2)*(n+3)/6],['the collapse is stopped one layer short',(n-1)*n*(n+1)/6],['the falling 3 is divided by 2, as the layer was, not by 6',n*(n+1)*(n+2)/2],['only the last layer is counted',n*(n+1)/2]]); },
  ln:(x,p,r)=>{ const n=wh(x); return '('+(n+2)+' · '+(n+1)+' · '+n+') ÷ 6 = '+r; }});
/* choosing-transform: the returns with none right, Dₙ = Σ(−1)ⁿ⁻ᵏ C(n, k) k! */
nl('23·math.coats',{cite:'the choosing-transform technique',mk:()=>({}),
  say:(p,x,nm)=>'coats of '+nm+' guests come back at random; the n! returns are sorted by how many guests get a wrong coat, and the choosing table is undone with signs that alternate, Dₙ = Σ(−1)ⁿ⁻ᵏ C(n, k) k!: give the returns in which no guest gets their own coat',
  f:x=>{ const n=wh(x); if(!n||n<2||n>6) return null; let s=0; for(let k=0;k<=n;k++) s+=((n-k)%2?-1:1)*C_r23math(n,k)*F_r23math(k); return Q(s); },
  w:x=>{ const n=wh(x); let s=0, t=0; for(let k=0;k<=n;k++){ s+=((n-k)%2?-1:1)*C_r23math(n,k)*F_r23math(k); t+=C_r23math(n,k)*F_r23math(k); } return W_r23math(Q(s),[['the table is undone with the same table, no signs',t],['only the returns with one guest right are taken off',F_r23math(n)-n],['the returns for one guest fewer are given',(()=>{ let u=0; for(let k=0;k<n;k++) u+=((n-1-k)%2?-1:1)*C_r23math(n-1,k)*F_r23math(k); return u; })()],['every return but the all-right one is counted',F_r23math(n)-1]]); },
  ln:(x,p,r)=>{ const n=wh(x); const ts=[]; for(let k=n;k>=0;k--) ts.push(C_r23math(n,k)*F_r23math(k)); return ts.map((t,i)=>(i?(i%2?' − ':' + '):'')+t).join('')+' = '+r; }});
/* box-count: ways to split n different books into 2 alike boxes, none empty, S(n, 2), by the row step */
nl('23·math.boxes',{cite:'the box-count technique',mk:()=>({k:pick([2,2,3])}),
  say:(p,x,nm)=>'some different books, '+nm+' of them, are packed into '+p.k+' boxes that look alike, none left empty; by the row step S(n, k) = S(n − 1, k − 1) + k·S(n − 1, k): give the box count',
  f:(x,p)=>{ const n=wh(x); if(!n||n<=p.k||n>10) return null; const v=S2_r23math(n)[n][p.k]; return v<=999?Q(v):null; },
  w:(x,p)=>{ const n=wh(x), T=S2_r23math(n); return W_r23math(Q(T[n][p.k]),[['the boxes are taken as different, so each split is counted '+p.k+'! times',T[n][p.k]*F_r23math(p.k)],['the row step is used without the k, S(n − 1, k − 1) + S(n − 1, k)',T[n-1][p.k-1]+T[n-1][p.k]],['the row above is read',T[n-1][p.k]],['the whole row is added, every number of boxes',BELL_r23math(n)]]); },
  ln:(x,p,r)=>{ const n=wh(x), T=S2_r23math(n); return 'S('+n+', '+p.k+') = S('+(n-1)+', '+(p.k-1)+') + '+p.k+' · S('+(n-1)+', '+p.k+') = '+T[n-1][p.k-1]+' + '+p.k+' · '+T[n-1][p.k]+' = '+r; }});
/* divisor-sign: the lowest-terms count of n, by the divisor signs: n times Π(1 − 1/p) */
nl('23·math.lowest',{cite:'the divisor-sign technique',mk:()=>({}),
  say:(p,x,nm)=>'a cake is cut into '+nm+' equal slices and each share k/n is written in lowest terms; undo the sum over divisors with the divisor signs, Σ μ(n/d)·d over the divisors d: give the lowest-terms count, how many shares keep that full number of slices as their bottom',
  f:x=>{ const n=wh(x); if(!n||n<3||n>300) return null; let m=n, r=n; for(let q=2;q*q<=m;q++) if(m%q===0){ while(m%q===0) m/=q; r=r/q*(q-1); } if(m>1) r=r/m*(m-1); return Q(r); },
  w:x=>{ const n=wh(x); let m=n, r=n, ps=[]; for(let q=2;q*q<=m;q++) if(m%q===0){ ps.push(q); while(m%q===0) m/=q; r=r/q*(q-1); } if(m>1){ ps.push(m); r=r/m*(m-1); } let dv=0; for(let d=1;d<=n;d++) if(n%d===0) dv++;
    return W_r23math(Q(r),[['every share below a whole is counted',n-1],['only the multiples of the primes themselves are taken off, with no sign to add back',n-ps.reduce((a,q)=>a+n/q,0)],['the divisors are counted instead',dv],['half the shares are taken',n%2?null:n/2]]); },
  ln:(x,p,r)=>{ const n=wh(x), t=[]; for(let d=1;d<=n;d++) if(n%d===0){ let m=n/d, mu=1, ok=true; for(let q=2;q<=m;q++) if(m%q===0){ m/=q; if(m%q===0){ ok=false; break; } mu=-mu; } if(ok) t.push([mu,d]); } return t.map(([mu,d],i)=>(mu<0?(i?' − ':'−'):(i?' + ':''))+d).join('')+' = '+r; }});
/* bag-transform: one design of value 1, two of value 2, as many as wanted: bags of postage n */
nl('23·math.stamps',{cite:'the bag-transform technique',mk:()=>({}),
  say:(p,x,nm)=>'stamps of value 1 come in one design and of value 2 in two designs, as many of each as wanted, so the storing function is 1/(1 − x) times 1/(1 − x²)²: give the ways to make a postage of '+nm+', the order not mattering',
  f:x=>{ const n=wh(x); if(!n||n<2||n>60) return null; const m=Math.floor(n/2); return Q((m+1)*(m+2)/2); },
  w:x=>{ const n=wh(x), m=Math.floor(n/2); return W_r23math(Q((m+1)*(m+2)/2),[['the value-2 stamps are taken in one design only',m+1],['the order of stamps is taken to matter for the two designs, a factor 2 for each',(m+1)*(m+1)],['the doubled kinds are taken to double the bags, as a fixed table would',2*(m+1)],['every postage is taken as made one way per stamp value',n+1]]); },
  ln:(x,p,r)=>{ const n=wh(x), m=Math.floor(n/2); return 'up to '+m+' value-2 stamps, j of them in j + 1 ways: 1 + 2 + … + '+(m+1)+' = '+r; }});
/* product-slopes: the n-th slope of x²eˣ at 0 is C(n, 2)·2 = n(n − 1) */
nl('23·math.leib',{cite:'the product-slopes technique',mk:()=>({}),
  say:(p,x,nm)=>'the slope of x² times eˣ is taken '+nm+' times over; by the product-slopes technique only the term with the second slope of x² lives at 0, C(n, 2) · 2 · e⁰: give that slope at 0',
  f:x=>{ const n=wh(x); return n&&n>=3&&n<=31?Q(n*(n-1)):null; },
  w:x=>{ const n=wh(x); return W_r23math(Q(n*(n-1)),[['the second slope of x², 2, is left out',n*(n-1)/2],['the choosing number is left out, as if the slopes went to one factor only',2],['the choosing number of row n is read as n, not C(n, 2)',2*n],['the slopes are taken as n²',n*n]]); },
  ln:(x,p,r)=>'C('+qs(x)+', 2) · 2 = '+qs(x)+' · '+(wh(x)-1)+' = '+r});
/* chain-slopes: the n-th slope of a chain has one term for each split of n labelled slopes into groups: the row sums of box counts */
nl('23·math.chain',{cite:'the chain-slopes technique',mk:()=>({}),
  say:(p,x,nm)=>'the slope of a chain f(g(x)) is taken '+nm+' times over; each term comes from one way to split the labelled slopes into groups: give the number of terms, before any are gathered',
  f:x=>{ const n=wh(x); return n&&n>=2&&n<=7?Q(BELL_r23math(n)):null; },
  w:x=>{ const n=wh(x); return W_r23math(Q(BELL_r23math(n)),[['the slopes are taken in order, so each term is a way to cut a row of them',Math.pow(2,n-1)],['every order of the slopes is counted',F_r23math(n)],['the row above is added up',BELL_r23math(n-1)],['only the splits into two groups are counted',Math.pow(2,n-1)-1]]); },
  ln:(x,p,r)=>{ const n=wh(x); return 'row '+n+' of the box counts: '+S2_r23math(n)[n].slice(1).join(' + ')+' = '+r; }});
/* storing-triangle: slab paths of length n, row sums of the triangle with g = 1/(1 − x), f = x²/(1 − x): stored by 1/(1 − x − x²) */
nl('23·math.slabs',{cite:'the storing-triangle technique',mk:()=>({}),
  say:(p,x,nm)=>'a path '+nm+' units long is laid with square slabs of length 1 and long slabs of length 2; the triangle sorting the layouts by long slabs has columns g·fᵏ with g = 1/(1 − x) and f = x²/(1 − x), so the row sums are stored by g/(1 − f) = 1/(1 − x − x²): give the number of layouts',
  f:x=>{ const n=wh(x); if(!n||n<2||n>14) return null; let a=1, b=1; for(let i=1;i<n;i++){ const c=a+b; a=b; b=c; } return Q(b); },
  w:x=>{ const n=wh(x); let a=1, b=1; for(let i=1;i<n;i++){ const c=a+b; a=b; b=c; } return W_r23math(Q(b),[['the count for a path one unit shorter is read',a],['every unit is taken to be a free choice of slab',Math.pow(2,n-1)],['the two counts before are added once more, a step too far',a+b],['the columns are counted, not the layouts',Math.floor(n/2)+1]]); },
  ln:(x,p,r)=>{ const n=wh(x), L=[1,1]; for(let i=2;i<=n;i++) L.push(L[i-1]+L[i-2]); return '1, 1, 2, 3, … each the two before added; length '+n+': '+L[n-2]+' + '+L[n-1]+' = '+r; }});
/* inside-out: calling-tree shapes with n people, (1/n)·C(2n − 2, n − 1) */
nl('23·math.trees',{cite:'the inside-out technique',mk:()=>({}),
  say:(p,x,nm)=>'a calling tree has '+nm+' people, each ringing some others in a set order; its storing function obeys T = x/(1 − T), so the inside-out technique gives (1/n)·C(2n − 2, n − 1): give the number of tree shapes',
  f:x=>{ const n=wh(x); return n&&n>=2&&n<=8?Q(C_r23math(2*n-2,n-1)/n):null; },
  w:x=>{ const n=wh(x); return W_r23math(Q(C_r23math(2*n-2,n-1)/n),[['the 1/n is left off',C_r23math(2*n-2,n-1)],['the count for one more person is read',C_r23math(2*n,n)/(n+1)],['the count for one person fewer is read',C_r23math(2*n-4,n-2)/(n-1)],['the coefficient of tⁿ is taken instead of tⁿ⁻¹',C_r23math(2*n-1,n)/n]]); },
  ln:(x,p,r)=>{ const n=wh(x); return '(1/'+n+') · C('+(2*n-2)+', '+(n-1)+') = '+C_r23math(2*n-2,n-1)+' ÷ '+n+' = '+r; }});
/* lowered-power: the sum of k³ for k below n is (n⁴ − 2n³ + n²)/4 = (n(n − 1)/2)² */
nl('23·math.cubes',{cite:'the lowered-power technique',mk:()=>({}),
  say:(p,x,nm)=>'cubes of sides 0, 1, 2 and so on, up to one less than '+nm+', are stacked; lowering (n + B)⁴ − B⁴ over 4, with B₁ = −½, B₂ = ⅙, B₃ = 0, gives the sum of k³ below n: give the total volume',
  f:x=>{ const n=wh(x); return n&&n>=3&&n<=8?Q(Math.pow(n*(n-1)/2,2)):null; },
  w:x=>{ const n=wh(x); return W_r23math(Q(Math.pow(n*(n-1)/2,2)),[['the sum is taken up to n, not below it',Math.pow(n*(n+1)/2,2)],['B² is lowered to B₁ squared, ¼ for ⅙',(Math.pow(n,4)-2*Math.pow(n,3)+3*Math.pow(n,2)/2)/4],['the sides are added, not their cubes',n*(n-1)/2],['the last cube is left out as well',Math.pow((n-1)*(n-2)/2,2)]]); },
  ln:(x,p,r)=>{ const n=wh(x); return '('+n+' · '+(n-1)+' ÷ 2)² = '+(n*(n-1)/2)+'² = '+r; }});
sd('23·math.counts','23·math','counts of days, layers, guests and books',()=>pick([pick([3,4,5,6]),pick([2,3,4,5,6,7,8]),pick([6,8,9,10,12,15,18,20,24,30]),pick([4,5,6,7,8,10,12])]));
