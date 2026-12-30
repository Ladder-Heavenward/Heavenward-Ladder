/* 42·math4 How Can a Determinant Count Trees and Tilings? (mathematics, rung 42). Techniques: struck-grid, sum-product, tour-count,
   path-grid, domino-grid, pairing-sum, sign-free, shrinking-rule, alternating-grid, freezing.
   No amount with a unit on the page, so no stations and no sources: number links on the counts the page works with.
   Numbers only from the page: n named dots with every link have n to the power n − 2 spanning trees; a ring of four with one path
   across (paths of 2, 2 and 1 links between two dots) has 8; closed tours number t · Π (d(v) − 1)!; the path grid 2, 1, 1, 2 gives
   3 pairs that never touch; a hallway two wide and three long has 3 tilings; with the middle line forbidden the rook counts are the
   choosing counts (42i3's wrong coats); alternating grids number 1, 2, 7, 42, 429; the stepped diamond has rows 2, 4, ..., 2n twice.
   No link: the sum-product technique lists the trees, and their number is the struck grid's; the pairing-sum and shrinking-rule
   techniques work on a whole grid of entries, not on one count carried in hand. */
//@nl
const W_r42math4=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isInteger(v)?Q(v):null):v; if(!q||!(q.p>0)||!(q.q>=1)||q.q>12||q.p>999||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
const F_r42math4=n=>{ let f=1; for(let i=2;i<=n;i++) f*=i; return f; };
const P_r42math4=(a,b)=>Math.pow(a,b);
const SUP_r42math4=n=>String(n).split('').map(d=>'⁰¹²³⁴⁵⁶⁷⁸⁹'[+d]).join('');
const FIB_r42math4=n=>{ let a=1,b=1; for(let i=2;i<=n;i++){ const c=a+b; a=b; b=c; } return b; }; /* FIB(n) = tilings of a 2 by n hallway: 1, 2, 3, 5, 8 ... */
const DER_r42math4=n=>{ let s=0; for(let k=0;k<=n;k++){ let c=1; for(let i=0;i<k;i++) c=c*(n-i)/(i+1); s+=(k%2?-1:1)*c*F_r42math4(n-k); } return s; };
const ASM_r42math4=[0,1,2,7,42,429];
/* struck-grid: n named dots with every link, struck grid nI − J with n − 1 rows, n to the power n − 2 trees */
nl('42·math4.trees',{cite:'the struck-grid technique',mk:()=>({}),
  say:(p,x,nm)=>'a graph has '+nm+' named dots with a link between every two; strike one row and the same column of its count-less-links grid and take the determinant of what is left: give the number of spanning trees',
  f:x=>{ const n=wh(x); return n!==null&&n>=3&&n<=5?Q(P_r42math4(n,n-2)):null; },
  w:x=>{ const n=wh(x); return W_r42math4(Q(P_r42math4(n,n-2)),[['the power is taken as n − 1, as if no row and column were struck',P_r42math4(n,n-1)],['the trees are counted as the orders of the other dots',F_r42math4(n-1)],['the links are counted, not the trees',n*(n-1)/2],['the grid is taken to stretch by n every time, n − 1 times',P_r42math4(n,n-1)+1]]); },
  ln:(x,p,r)=>'n'+'ⁿ⁻²'+' = '+qs(x)+SUP_r42math4(wh(x)-2)+' = '+r});
/* struck-grid: two dots joined by three paths of a, b, c links share no other dot; a tree breaks two of the paths, one link each */
nl('42·math4.theta',{cite:'the struck-grid technique',mk:()=>({a:pick([1,2,3]),b:pick([2,3,4])}),
  say:(p,x,nm)=>'two dots are joined by three paths that share no other dot, of '+nm+', '+p.a+' and '+p.b+' links; a spanning tree keeps one path whole and breaks each of the other two at one link, as the struck grid confirms: give the number of spanning trees',
  f:(x,p)=>{ const n=wh(x); if(n===null||n<1||(n===1&&p.a===1)||n>99) return null; return Q(n*p.a+p.a*p.b+p.b*n); },
  w:(x,p)=>{ const n=wh(x), r=n*p.a+p.a*p.b+p.b*n; return W_r42math4(Q(r),[['one link is taken from each of the three paths, which splits the graph',n*p.a*p.b],['one link is taken away anywhere, as for a single ring',n+p.a+p.b],['the graph itself, which holds two loops, is counted as a tree too',r+1],['only the path of '+p.b+' links is taken to stay whole',n*p.a]]); },
  ln:(x,p,r)=>qs(x)+' · '+p.a+' + '+p.a+' · '+p.b+' + '+p.b+' · '+qs(x)+' = '+r});
/* tour-count: closed tours = t · Π (d(v) − 1)!, with m dots of d arrows out each */
nl('42·math4.tours',{cite:'the tour-count technique',mk:()=>{ const d=pick([3,3,4]); return {d,m:d===3?pick([2,3,4]):pick([2,3])}; },
  say:(p,x,nm)=>'a one-way graph in one piece has '+p.m+' dots, each with '+p.d+' arrows out and '+p.d+' in, and '+nm+' trees into one chosen dot; give the closed tours of its arrows, not counting where they start',
  f:(x,p)=>{ const t=wh(x); if(t===null||t<1) return null; const r=t*P_r42math4(F_r42math4(p.d-1),p.m); return r<=999?Q(r):null; },
  w:(x,p)=>{ const t=wh(x), r=t*P_r42math4(F_r42math4(p.d-1),p.m); return W_r42math4(Q(r),[['the factorials are forgotten, as if each tree were one tour',t],['d(v)! is used in place of (d(v) − 1)!',t*P_r42math4(F_r42math4(p.d),p.m)],['the factorial is taken at one dot only',t*F_r42math4(p.d-1)],['the arrows out are multiplied, not their orders',t*P_r42math4(p.d-1,p.m)],['the chosen dot is left out of the product',t*P_r42math4(F_r42math4(p.d-1),p.m-1)],['the factorials are added over the dots, not multiplied',t*p.m*F_r42math4(p.d-1)],['the orders are added to the trees, not multiplied',t+P_r42math4(F_r42math4(p.d-1),p.m)]]); },
  ln:(x,p,r)=>qs(x)+' · ('+(p.d-1)+'!)'+SUP_r42math4(p.m)+' = '+r});
/* path-grid: the 2 by 2 grid of path counts, e11 e22 − e12 e21, counts the pairs that never touch */
nl('42·math4.pairs',{cite:'the path-grid technique',mk:()=>({b:pick([2,3,4,5,6]),c:pick([1,2,3]),d:pick([1,2])}),
  say:(p,x,nm)=>'two walks go only east or north on a flat grid of streets, with the starts and the ends in order along its edge; there are '+nm+' walks from the first start to the first end, '+p.b+' from the second start to the second end, and '+p.c+' and '+p.d+' crossing over from each start to the other end: give the pairs of walks that never touch',
  f:(x,p)=>{ const n=wh(x); if(n===null||n<1) return null; const r=n*p.b-p.c*p.d; return r>0&&r<=999?Q(r):null; },
  w:(x,p)=>{ const n=wh(x); return W_r42math4(Q(n*p.b-p.c*p.d),[['the touching pairs are kept: the crossed term is left off',n*p.b],['the signs are forgotten, so the crossed term is added',n*p.b+p.c*p.d],['only the crossed pairs are counted',p.c*p.d],['the counts are added, not multiplied',n+p.b-p.c-p.d]]); },
  ln:(x,p,r)=>'det = '+qs(x)+' · '+p.b+' − '+p.c+' · '+p.d+' = '+r});
/* domino-grid: a hallway two wide and n long */
nl('42·math4.hall',{cite:'the domino-grid technique',mk:()=>({}),
  say:(p,x,nm)=>'a hallway two squares wide and '+nm+' squares long is tiled with dominoes; the size of the determinant of its domino grid, 1 for neighbours side by side and i for one above the other, counts the tilings: give the number',
  f:x=>{ const n=wh(x); return n!==null&&n>=3&&n<=14?Q(FIB_r42math4(n)):null; },
  w:x=>{ const n=wh(x); return W_r42math4(Q(FIB_r42math4(n)),[['one tiling is counted for each square of the length',n],['the hallway is taken one square shorter',FIB_r42math4(n-1)],['each pair of squares is taken to be covered across or along freely',P_r42math4(2,n-1)],['the hallway is taken one square longer',FIB_r42math4(n+1)]]); },
  ln:(x,p,r)=>'2 × '+qs(x)+' hallway: |det| = '+r});
/* sign-free: middle line forbidden, r_k = C(n, k), placings Σ (−1)^k C(n, k)(n − k)! */
nl('42·math4.coats',{cite:'the sign-free technique',mk:()=>({}),
  say:(p,x,nm)=>'a grid of '+nm+' rows and as many columns has 1 everywhere but on its middle line, so the rook counts of the forbidden places are the choosing counts; the sign-free sum, Σ (−1)ᵏ r_k (n − k)!, counts the full placings: give it',
  f:x=>{ const n=wh(x); return n!==null&&n>=3&&n<=6?Q(DER_r42math4(n)):null; },
  w:x=>{ const n=wh(x), r=DER_r42math4(n); return W_r42math4(Q(r),[['the forbidden places are ignored',F_r42math4(n)],['each row is taken to pick any allowed column, repeats allowed',P_r42math4(n-1,n)],['the sign of the last term is turned',r-2*(n%2?-1:1)],['the sum is stopped after its third term',F_r42math4(n)/2]]); },
  ln:(x,p,r)=>{ const n=wh(x); const t=[]; for(let k=0;k<=n;k++){ let c=1; for(let i=0;i<k;i++) c=c*(n-i)/(i+1); t.push((k?(k%2?' − ':' + '):'')+(c*F_r42math4(n-k))); } return t.join('')+' = '+r; }});
/* alternating-grid: 1, 2, 7, 42, 429 */
nl('42·math4.asm',{cite:'the alternating-grid technique',mk:()=>({}),
  say:(p,x,nm)=>'the alternating grids of size '+nm+' are the grids of 0, 1 and −1 with every row and column adding to 1 and the entries that are not 0 alternating in sign along each; by the product of (3k + 1)!/(n + k)! for k from 0 to n − 1, give how many there are',
  f:x=>{ const n=wh(x); return n!==null&&n>=3&&n<=5?Q(ASM_r42math4[n]):null; },
  w:x=>{ const n=wh(x); return W_r42math4(Q(ASM_r42math4[n]),[['only the shuffle grids are counted',F_r42math4(n)],['the count for one size smaller is read',ASM_r42math4[n-1]],['each place of the grid is counted once',n*n],['each grid is taken to be any of two at each size',P_r42math4(2,n)]]); },
  ln:(x,p,r)=>'A for size '+qs(x)+' = '+r});
/* freezing: the stepped diamond of order n has 2(2 + 4 + ... + 2n) = 2n(n + 1) squares, so n(n + 1) dominoes */
nl('42·math4.diamond',{cite:'the freezing technique',mk:()=>({}),
  say:(p,x,nm)=>'a stepped diamond of order '+nm+' has rows of 2, 4, 6, … squares up to twice its order, then the same rows again in reverse; give how many dominoes every tiling of it uses',
  f:x=>{ const n=wh(x); return n!==null&&n>=2&&n<=30?Q(n*(n+1)):null; },
  w:x=>{ const n=wh(x); return W_r42math4(Q(n*(n+1)),[['the rows are counted once, not twice',n*(n+1)/2],['the squares are counted, not the dominoes',2*n*(n+1)],['the rows are taken as 1, 2, … , n squares long, twice',n*(n+1)/2+n],['the diamond is taken as a square of side n',n*n]]); },
  ln:(x,p,r)=>'2 · (2 + 4 + … + 2 · '+qs(x)+') ÷ 2 = '+qs(x)+' · '+(wh(x)+1)+' = '+r});
sd('42·math4.counts','42·math4','dots, lengths and sizes of grids',()=>pick([3,4,5,pick([6,7,8,10,12])]));
