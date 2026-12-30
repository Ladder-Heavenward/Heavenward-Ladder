/* 47·math How Do Characters Count Symmetric Things? (mathematics). Techniques: building-up, unchanged-count, type, turn-blind,
   top-weight, shape-polynomial, box-adding. No amount with a unit on the page, so no stations and no sources: number links only, on
   the counts the page works with. Numbers only from the page: a built-up representation has dimension (|G|/|H|) dim ψ (6/3 = 2); the
   square’s eight symmetries leave 1, 1, 2, 2, 3 polynomials unchanged at degrees 0, 2, 4, 6, 8, one maker of degree 2 and one of
   degree 4; equal heights hold equal areas on a ball, heights running from −1 to 1; a top (p, q) gives (p + 1)(q + 1)(p + q + 2)/2
   members (3, 8, 10, 27); a row of k boxes gives every term of degree k, a column 47b1’s eₖ; s₁ multiplied k times in three letters
   gives 3ᵏ (9 = 6 + 3, 27 = 10 + 8 + 8 + 1).
   No link: the type technique gives 1, 0 or −1 for each piece, and its check sums type times dimension over all the pieces of a
   group, a table and not one number in hand; the turn-blind spread of turns of space has density (1 − cos α)/π and a mean angle
   π/2 + 2/π, not exact. */
//@nl
const W_r47math=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isInteger(v)?Q(v):null):v; if(!q||!(q.p>0)||q.q>12||q.p>999||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
const C_r47math=(n,k)=>{ if(k<0||k>n) return 0; let c=1; for(let i=1;i<=k;i++) c=c*(n-k+i)/i; return Math.round(c); };
/* building-up: one copy of ψ's space for each copy xH, so (|G|/|H|) dim ψ */
nl('47·math.up',{cite:'the building-up technique',mk:()=>({h:pick([2,3,4,6]),d:pick([1,1,2,3])}),
  say:(p,x,nm)=>'a group of '+nm+' members has a part-group of '+p.h+' members, and a representation of the part-group of dimension '+p.d+' is built up to the whole group; give the dimension of the built-up representation',
  f:(x,p)=>{ const g=wh(x); return g&&g>p.h&&g%p.h===0&&g/p.h*p.d<=999?Q(g/p.h*p.d):null; },
  w:(x,p)=>{ const g=wh(x); return W_r47math(Q(g/p.h*p.d),[['the dimension is taken to stay as it was',p.d],['the part-group’s size is not divided out',g*p.d],['the dimension of ψ is left out',g/p.h],['the part-group’s size is taken as the number of copies',p.h*p.d]]); },
  ln:(x,p,r)=>'('+qs(x)+' ÷ '+p.h+') · '+p.d+' = '+r});
/* unchanged-count: the square's symmetries leave 1/((1 − t²)(1 − t⁴)): at degree d, d/4 rounded down, plus 1 */
nl('47·math.tile',{cite:'the unchanged-count technique',mk:()=>({}),
  say:(p,x,nm)=>'the eight symmetries of a square act on polynomials in x and y, and the average of 1/det(I − tg) over them is 1/((1 − t²)(1 − t⁴)); give how many polynomials of degree '+nm+' every symmetry leaves unchanged, with no tie among them',
  f:x=>{ const d=wh(x); return d&&d>=2&&d%2===0&&d<=200?Q(Math.floor(d/4)+1):null; },
  w:x=>{ const d=wh(x), r=Math.floor(d/4)+1; return W_r47math(Q(r),[['every term of that degree is counted',d+1],['only the products of x² + y² are counted, one maker forgotten',1],['the terms with both powers even are counted',d/2+1],['the 1 for the plain power of x² + y² is left off',r-1]]); },
  ln:(x,p,r)=>'(x² + y²)ᵃ(x²y²)ᵇ with 2a + 4b = '+qs(x)+': '+r});
/* turn-blind: on a ball of radius 1 equal heights hold equal areas, so k of n bands of equal height hold k/n of the chance */
nl('47·math.band',{cite:'the turn-blind technique',mk:()=>({k:pick([1,1,2,3])}),
  say:(p,x,nm)=>'a ball of radius 1 is cut by flat planes into '+nm+' bands of equal height, heights running from −1 to 1, and a seed falls by the turn-blind spread; give the chance it falls in the top '+(p.k===1?'band':p.k+' bands'),
  f:(x,p)=>{ const n=wh(x); return n&&n>p.k&&n<=12?Q(p.k,n):null; },
  w:(x,p)=>{ const n=wh(x); return W_r47math(Q(p.k,n),[['the chance outside those bands is given',Q(n-p.k,n)],['the bands near the pole are taken as thinner in area, so the share is halved',Q(p.k,2*n)],['the bands are counted, not shared',p.k],['the planes are counted instead of the bands',Q(p.k,n-1)]]); },
  ln:(x,p,r)=>'equal heights, equal areas: '+p.k+' of '+qs(x)+' = '+r});
/* top-weight: a top (p, q) gives (p + 1)(q + 1)(p + q + 2)/2 members */
nl('47·math.size',{cite:'the top-weight technique',mk:()=>({q:pick([0,1,2])}),
  say:(p,x,nm)=>'a whole piece of the length-keeping grids of three letters has top weight (p, q) with p = '+nm+' and q = '+p.q+'; give how many members its picture holds, weights counted as often as they appear',
  f:(x,p)=>{ const a=wh(x); if(!a||a<1||a>40) return null; const v=(a+1)*(p.q+1)*(a+p.q+2)/2; return v<=999?Q(v):null; },
  w:(x,p)=>{ const a=wh(x); return W_r47math(Q((a+1)*(p.q+1)*(a+p.q+2)/2),[['the halving is forgotten',(a+1)*(p.q+1)*(a+p.q+2)],['the factor p + q + 2 is left out',(a+1)*(p.q+1)],['the top is read without the ones added',a*p.q*(a+p.q)/2]]); },
  ln:(x,p,r)=>'('+qs(x)+' + 1)('+p.q+' + 1)('+qs(x)+' + '+p.q+' + 2) ÷ 2 = '+r});
/* shape-polynomial: repeat fillings of a row of k boxes, or a column of k, with numbers 1 to n */
nl('47·math.fill',{cite:'the shape-polynomial technique',mk:()=>({n:pick([2,3,4,5]),col:pick([0,1])}),
  say:(p,x,nm)=>'a shape of one '+(p.col?'column':'row')+' of '+nm+' boxes is filled with numbers from 1 to '+p.n+', never falling along a row and always rising down a column; give how many repeat fillings it has, the terms of its shape polynomial',
  f:(x,p)=>{ const k=wh(x); if(!k||k<2) return null; if(p.col) return k<p.n?Q(C_r47math(p.n,k)):null; const v=C_r47math(p.n+k-1,k); return v<=999?Q(v):null; },
  w:(x,p)=>{ const k=wh(x), r=p.col?C_r47math(p.n,k):C_r47math(p.n+k-1,k); return W_r47math(Q(r),[['the boxes are filled freely, order counted',Math.pow(p.n,k)],[p.col?'the column is filled as a row, repeats allowed':'the row is filled as a column, no repeats',p.col?C_r47math(p.n+k-1,k):C_r47math(p.n,k)],['one number a box is taken',p.n*k],['the boxes are counted',k]]); },
  ln:(x,p,r)=>p.col?'choose '+qs(x)+' of '+p.n+' = '+r:'choose '+qs(x)+' of '+qs(x)+' + '+(p.n-1)+' = '+r});
/* box-adding: s₁ multiplied k times in n letters adds one box at a time, the pieces' sizes summing to nᵏ */
nl('47·math.boxes',{cite:'the box-adding technique',mk:()=>({n:pick([2,3,3,4])}),
  say:(p,x,nm)=>'a product of '+nm+' factors, each s₁, the sum of '+p.n+' letters, is split into shape polynomials, each factor adding one box to every shape in every way that leaves a shape; give the total of the pieces’ sizes in '+p.n+' letters',
  f:(x,p)=>{ const k=wh(x); return k&&k>=2&&Math.pow(p.n,k)<=999?Q(Math.pow(p.n,k)):null; },
  w:(x,p)=>{ const k=wh(x); return W_r47math(Q(Math.pow(p.n,k)),[['the letters are multiplied by the factors',p.n*k],['the power is turned round',Math.pow(k,p.n)],['one factor too few is counted',Math.pow(p.n,k-1)]]); },
  ln:(x,p,r)=>p.n+' to the power '+qs(x)+' = '+r});
sd('47·math.counts','47·math','group sizes, degrees and box counts',()=>pick([pick([2,3,4,5,6]),pick([6,8,12,24]),pick([Q(1,2),Q(2,3),Q(1)])]));
