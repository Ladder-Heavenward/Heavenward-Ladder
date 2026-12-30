/* 42·math11 How Many Ways Can You Bracket, Park or Fill? (counting). Techniques: non-crossing, flip-frame, turning-count,
   siding-count, loop-parking, fall-and-zigzag, hook, bumping, corner-stack. No amount with a unit on the page, so no stations and no
   sources: number links on the counts the page works with. Numbers only from the page: Cₙ 1, 1, 2, 5, 14, 42; four guests split 15
   ways, 14 not crossing; the hexagon's flip graph 14 dots, 21 links, n − 1 flips at each; trees with k branches number
   C(kn, n) ÷ ((k − 1)n + 1), 3 for k = 3, n = 2; 5 of 6 and 14 of 24 rows pass one siding; (n + 1)ⁿ⁻¹ parking lists, three cars 16;
   falls 1, 11, 11, 1 for n = 4; zigzags 1, 1, 1, 2, 5, 16, 61; hooks of front 3, back 2 give 5; a 1 × 1 × c box holds c + 1 stacks.
   No link: the bumping technique matches shuffles with pairs of fillings; the count it gives, n! as a sum of squares over shapes,
   needs every shape's filling count at once, not one count in hand. */
//@nl
const W_r42math11=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isInteger(v)?Q(v):null):v; if(!q||!(q.p>0)||!(q.q>=1)||q.q>12||q.p>999||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
const Z_r42math11=(r,c)=>r&&r.p>0&&r.q>=1&&r.q<=12&&r.p<=999&&W_r42math11(r,c).length===3?r:null;
const B_r42math11=(n,k)=>{ if(k<0||k>n) return 0; let v=1; for(let i=1;i<=k;i++) v=v*(n-k+i)/i; return Math.round(v); };
const CN_r42math11=[1,1,2,5,14,42,132,429,1430], BL_r42math11=[1,1,2,5,15,52,203,877], FA_r42math11=[1,1,2,6,24,120,720,5040,40320,362880,3628800];
/* non-crossing: splittings of n points round a circle whose ribbons do not cross, the bracket counts Cₙ */
const C_r42math11nc=n=>[['every splitting is counted, crossing or not',BL_r42math11[n]],['the doubled binomial is not divided by n + 1',B_r42math11(2*n,n)],['the count for one guest more is read',CN_r42math11[n+1]],['the count for one guest fewer is read',CN_r42math11[n-1]]];
nl('42·math11.circle',{cite:'the non-crossing technique',mk:()=>({}),
  say:(p,x,nm)=>'guests numbered 1 to '+nm+' round a table are split into groups whose ribbons across the table never cross; give how many such splittings there are',
  f:x=>{ const n=wh(x); return n!==null&&n>=3&&n<=7?Z_r42math11(Q(CN_r42math11[n]),C_r42math11nc(n)):null; },
  w:x=>W_r42math11(Q(CN_r42math11[wh(x)]),C_r42math11nc(wh(x))),
  ln:(x,p,r)=>'N_'+qs(x)+' = C_'+qs(x)+', by the building rule Σ Nᵢ N₍ₙ₋₁₋ᵢ₎ = '+r});
/* flip-frame: cuttings of a polygon of n + 2 corners, Cₙ dots with n − 1 flips at each, so Cₙ(n − 1)/2 links */
const C_r42math11fl=c=>{ const n=c-2, V=CN_r42math11[n]; return [['n flips are counted at each, not n − 1',V*n/2],['the dots are counted, not the links',V],['each link is counted from both its ends',V*(n-1)],['the diagonals are counted',c*(c-3)/2]]; };
nl('42·math11.flips',{cite:'the flip-frame technique',mk:()=>({}),
  say:(p,x,nm)=>'the cuttings of a polygon of '+nm+' corners into triangles are joined when one cut is swapped for the other diagonal of its four-sided piece; give how many links the flip graph has',
  f:x=>{ const c=wh(x); if(c===null||c<5||c>8) return null; const n=c-2; return Z_r42math11(Q(CN_r42math11[n]*(n-1)/2),C_r42math11fl(c)); },
  w:x=>{ const n=wh(x)-2; return W_r42math11(Q(CN_r42math11[n]*(n-1)/2),C_r42math11fl(wh(x))); },
  ln:(x,p,r)=>{ const n=wh(x)-2; return 'C_'+n+' · '+(n-1)+' ÷ 2 = '+CN_r42math11[n]+' · '+(n-1)+' ÷ 2 = '+r; }});
/* turning-count: trees with n inside dots of k branches each, C(kn, n) ÷ ((k − 1)n + 1) */
const T_r42math11=(n,k)=>B_r42math11(k*n,n)/((k-1)*n+1);
const C_r42math11tc=(n,k)=>[['the binomial is divided by n + 1, as for two branches',Q(B_r42math11(k*n,n),n+1)],['the binomial is not divided at all',B_r42math11(k*n,n)],['every turning of every code is counted',B_r42math11(k*n+1,n)],['the bracket count is used whatever the branches',CN_r42math11[n]]];
nl('42·math11.branches',{cite:'the turning-count technique',mk:()=>({k:pick([3,4])}),
  say:(p,x,nm)=>'a phone tree has '+nm+' callers, and each caller calls exactly '+p.k+' people; give how many shapes the tree can have',
  f:(x,p)=>{ const n=wh(x); if(n===null||n<2||n>6) return null; return Z_r42math11(Q(T_r42math11(n,p.k)),C_r42math11tc(n,p.k)); },
  w:(x,p)=>W_r42math11(Q(T_r42math11(wh(x),p.k)),C_r42math11tc(wh(x),p.k)),
  ln:(x,p,r)=>{ const n=wh(x); return 'C('+(p.k*n)+', '+n+') ÷ '+((p.k-1)*n+1)+' = '+B_r42math11(p.k*n,n)+' ÷ '+((p.k-1)*n+1)+' = '+r; }});
/* siding-count: of the n! rows, Cₙ pass one siding into order; the rest stick */
const C_r42math11sd=n=>[['the rows that pass are given',CN_r42math11[n]],['every row is counted',FA_r42math11[n]],['only the rows with the largest wagon first are taken to stick',FA_r42math11[n-1]],['the rows that pass are counted for one wagon fewer',FA_r42math11[n]-CN_r42math11[n-1]]];
nl('42·math11.stuck',{cite:'the siding-count technique',mk:()=>({}),
  say:(p,x,nm)=>'a row of '+nm+' wagons, numbered from the lowest, arrives in every possible order at one dead-end siding; give how many orders stick, holding three wagons that stand middle, highest, lowest',
  f:x=>{ const n=wh(x); return n!==null&&n>=4&&n<=6?Z_r42math11(Q(FA_r42math11[n]-CN_r42math11[n]),C_r42math11sd(n)):null; },
  w:x=>W_r42math11(Q(FA_r42math11[wh(x)]-CN_r42math11[wh(x)]),C_r42math11sd(wh(x))),
  ln:(x,p,r)=>{ const n=wh(x); return n+'! − C_'+n+' = '+FA_r42math11[n]+' − '+CN_r42math11[n]+' = '+r; }});
/* loop-parking: (n + 1)ⁿ⁻¹ lists of favourites park n cars on n spaces */
const C_r42math11pk=n=>[['every list on the loop is counted',Math.pow(n+1,n)],['every list of favourites on the street is counted',Math.pow(n,n)],['the orders of the cars are counted',FA_r42math11[n]],['one turning too many is kept',Math.pow(n+1,n-1)*2]];
nl('42·math11.parking',{cite:'the loop-parking technique',mk:()=>({}),
  say:(p,x,nm)=>'a one-way street has '+nm+' spaces and as many cars arrive, each driving to its favourite space and taking the first free one from there on; give how many lists of favourites park every car',
  f:x=>{ const n=wh(x); return n!==null&&n>=2&&n<=4?Z_r42math11(Q(Math.pow(n+1,n-1)),C_r42math11pk(n)):null; },
  w:x=>W_r42math11(Q(Math.pow(wh(x)+1,wh(x)-1)),C_r42math11pk(wh(x))),
  ln:(x,p,r)=>{ const n=wh(x); return '('+n+' + 1)^'+n+' ÷ ('+n+' + 1) = '+(n+1)+'^'+(n-1)+' = '+r; }});
/* fall-and-zigzag: shuffles of 1 to n with one fall, A(n, 1) = 2A(n − 1, 1) + (n − 1) */
const A1_r42math11=n=>Math.pow(2,n)-n-1;
const C_r42math11fa=n=>[['card n is put only at the end or in a fall',2*A1_r42math11(n-1)],['the shuffle with no fall is counted too',Math.pow(2,n)-n],['the start and the rises are counted as n places, not n − 1',2*A1_r42math11(n-1)+n],['the end-or-fall places are counted once',A1_r42math11(n-1)+n-1]];
nl('42·math11.falls',{cite:'the fall-and-zigzag technique',mk:()=>({}),
  say:(p,x,nm)=>'the cards 1 to '+nm+' are dealt in a row; give how many shuffles have exactly one fall, a place where a card is followed by a smaller one',
  f:x=>{ const n=wh(x); return n!==null&&n>=4&&n<=9?Z_r42math11(Q(A1_r42math11(n)),C_r42math11fa(n)):null; },
  w:x=>W_r42math11(Q(A1_r42math11(wh(x))),C_r42math11fa(wh(x))),
  ln:(x,p,r)=>{ const n=wh(x); return 'A('+n+', 1) = 2 · '+A1_r42math11(n-1)+' + ('+n+' − 1) = '+r; }});
/* fall-and-zigzag: zigzag shuffles that start up, Eₙ */
const E_r42math11=[1,1,1,2,5,16,61,272];
const C_r42math11zz=n=>[['the zigzags starting down are counted too',2*E_r42math11[n]],['the count for one card fewer is read',E_r42math11[n-1]],['the bracket count is used',CN_r42math11[n-1]],['the count for one card more is read',E_r42math11[n+1]]];
nl('42·math11.zigzag',{cite:'the fall-and-zigzag technique',mk:()=>({}),
  say:(p,x,nm)=>'the cards 1 to '+nm+' are dealt in a row that goes up, down, up, down, and so on, starting up; give how many such zigzag shuffles there are',
  f:x=>{ const n=wh(x); return n!==null&&n>=4&&n<=7?Z_r42math11(Q(E_r42math11[n]),C_r42math11zz(n)):null; },
  w:x=>W_r42math11(Q(E_r42math11[wh(x)]),C_r42math11zz(wh(x))),
  ln:(x,p,r)=>{ const n=wh(x); return '2E_'+n+' = Σ C('+(n-1)+', k) E_k E_('+(n-1)+'−k), so E_'+n+' = '+r; }});
/* hook: fillings of a front row of a and a back row of b, (a + b)! over the hook lengths */
const HK_r42math11=(a,b)=>{ const h=[]; for(let j=1;j<=a;j++) h.push(a-j+1+(j<=b?1:0)); for(let j=1;j<=b;j++) h.push(b-j+1); return h; };
const HF_r42math11=(a,b)=>Q(FA_r42math11[a+b],HK_r42math11(a,b).reduce((s,t)=>s*t,1));
const C_r42math11hk=(a,b)=>[['the hooks are taken as the row lengths',Q(FA_r42math11[a+b],a*b)],['every choice of who sits in front is counted',B_r42math11(a+b,b)],['the back row’s boxes are left out of the hooks',Q(FA_r42math11[a+b],FA_r42math11[a])],['the bracket count is used whatever the rows',CN_r42math11[a]]];
nl('42·math11.hooks',{cite:'the hook technique',mk:()=>({b:pick([1,2,3])}),
  say:(p,x,nm)=>'people arriving one at a time fill a front row of '+nm+' seats and a back row of '+p.b+', a seat taken only when the seat to its left is, and a back seat only when the seat in front is; give how many orders of filling there are',
  f:(x,p)=>{ const a=wh(x); if(a===null||a<p.b||a+p.b>10||a<2) return null; return Z_r42math11(HF_r42math11(a,p.b),C_r42math11hk(a,p.b)); },
  w:(x,p)=>W_r42math11(HF_r42math11(wh(x),p.b),C_r42math11hk(wh(x),p.b)),
  ln:(x,p,r)=>{ const a=wh(x); return (a+p.b)+'! ÷ ('+HK_r42math11(a,p.b).join(' · ')+') = '+r; }});
/* corner-stack: stacks in a 1 by b by c box, the product over its cells, C(b + c, b) */
const C_r42math11cs=(c,b)=>[['each column is taken as free, (c + 1)^b',Math.pow(c+1,b)],['the empty stack is left out',B_r42math11(b+c,b)-1],['one column’s heights are given',c+1],['the columns’ heights are added',b*(c+1)]];
nl('42·math11.stacks',{cite:'the corner-stack technique',mk:()=>({b:pick([2,3])}),
  say:(p,x,nm)=>'toy cubes are stacked in the corner of a box 1 cell by '+p.b+' cells by '+nm+' cubes high, each column no higher than the columns between it and the walls; give how many stacks fit, counting the empty one',
  f:(x,p)=>{ const c=wh(x); if(c===null||c<2||c>40) return null; return Z_r42math11(Q(B_r42math11(p.b+c,p.b)),C_r42math11cs(c,p.b)); },
  w:(x,p)=>W_r42math11(Q(B_r42math11(p.b+wh(x),p.b)),C_r42math11cs(wh(x),p.b)),
  ln:(x,p,r)=>{ const c=wh(x); return 'C('+(c+p.b)+', '+p.b+') = '+r; }});
sd('42·math11.counts','42·math11','counts of guests, cards, cars and corners',()=>pick([pick([2,3,4]),pick([4,5,6,7]),pick([5,6,7,8,9])]));
