/* 42·math8 How Does Chance Prove Something Exists? (mathematics, rung 42). Techniques: crossing-count, near-average, rising-together,
   few-neighbours, split-surprise.
   No amount with a unit on the page, so no stations and no sources: number links on the counts the page works with.
   Numbers only from the page: the flat ceiling of 3n − 6 links; 20 depots, 190 links, crossings at least m − 3n = 130; m³/64n² once
   m is at least 4n; one indicator for each group of three, each a triangle with chance p³; committees of 10 go wrong with chance
   2 · 2⁻¹⁰ = 1/512 and 4pd at most 1 allows d up to 128; a graph with m links has at most (2m) to the power 3/2, over 6, triangles.
   No link: the rising-together technique gives a floor under a chance of both events, and its chances (7/16 and 5/16 on the page)
   come in sixteenths, past what a number link may carry. */
//@nl
const W_r42math8=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isInteger(v)?Q(v):null):v; if(!q||!(q.p>0)||!(q.q>=1)||q.q>12||q.p>999||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
const C3_r42math8=n=>n*(n-1)*(n-2)/6;
/* crossing-count, the quick bound: every pair of n dots joined, m = n(n − 1)/2, crossings at least m − (3n − 6) */
nl('42·math8.quick',{cite:'the crossing-count technique',mk:()=>({}),
  say:(p,x,nm)=>'a graph has '+nm+' dots with a link between every two; take away one link at each crossing and what is left is flat, with at most 3n − 6 links: give the fewest crossings this quick bound allows',
  f:x=>{ const n=wh(x); return n!==null&&n>=5&&n<=48?Q(n*(n-1)/2-3*n+6):null; },
  w:x=>{ const n=wh(x), m=n*(n-1)/2; return W_r42math8(Q(m-3*n+6),[['every link is taken to cross',m],['the links are counted from both ends',2*m-3*n+6],['the flat ceiling itself is given',3*n-6],['the 6 is added to the ceiling, not taken off',m-3*n-6],['the 6 is dropped from the ceiling',m-3*n],['the links are counted twice and every one taken to cross',n*(n-1)]]); },
  ln:(x,p,r)=>{ const n=wh(x); return 'm = '+n*(n-1)/2+': '+n*(n-1)/2+' − (3 · '+n+' − 6) = '+r; }});
/* crossing-count: with m = 4kn links, m³/64n² = k³n */
nl('42·math8.cross',{cite:'the crossing-count technique',mk:()=>({k:pick([2,3])}),
  say:(p,x,nm)=>'a graph has '+nm+' dots and '+(4*p.k)+' times as many links as dots, so its links are at least four times its dots; deleting dots at random and averaging bounds its crossings below by m³/64n²: give the bound',
  f:(x,p)=>{ const n=wh(x); return n!==null&&n>=8*p.k+1&&p.k*p.k*p.k*n<=999?Q(p.k*p.k*p.k*n):null; },
  w:(x,p)=>{ const n=wh(x), k=p.k; return W_r42math8(Q(k*k*k*n),[['the quick bound m − 3n is used',(4*k-3)*n],['the links are squared, not cubed',k*k*n/4],['the links themselves are given',4*k*n],['the 64 is left as 16, as before the second term is taken off',4*k*k*k*n],['the cube is taken as a square',k*k*n],['the ratio of links to dots is not raised to any power',k*n]]); },
  ln:(x,p,r)=>'m = '+(4*p.k)+' · '+qs(x)+': ('+(4*p.k)+'n)³/64n² = '+(p.k*p.k*p.k)+' · '+qs(x)+' = '+r});
/* near-average: each pair friends with chance 1/2, so the average number of triangles is C(n, 3)/8 */
nl('42·math8.avg',{cite:'the near-average technique',mk:()=>({}),
  say:(p,x,nm)=>'a club of '+nm+' members has each pair friends with chance 1/2, every pair independent; with one indicator for each group of three, give the average number of triangles',
  f:x=>{ const n=wh(x); return n!==null&&n>=3&&n<=18?Q(C3_r42math8(n),8):null; },
  w:x=>{ const n=wh(x), c=C3_r42math8(n); return W_r42math8(Q(c,8),[['one friendship’s chance is used for the whole triangle',Q(c,2)],['two friendships are counted, not three',Q(c,4)],['ordered triples are counted',Q(n*(n-1)*(n-2),8)],['every group of three is taken to be a triangle',c]]); },
  ln:(x,p,r)=>'C('+qs(x)+', 3) · (1/2)³ = '+C3_r42math8(wh(x))+' ÷ 8 = '+r});
/* few-neighbours: committees of s with p = 2 · 2^(−s); 4pd at most 1 gives d at most 2^(s − 3) */
nl('42·math8.nbrs',{cite:'the few-neighbours technique',mk:()=>({}),
  say:(p,x,nm)=>'committees of '+nm+' pupils each get red or blue badges by fair coins, so a committee is all one colour with chance 2 over 2 to the power of its size; the few-neighbours technique needs 4pd at most 1: give the most other committees each may share pupils with',
  f:x=>{ const s=wh(x); return s!==null&&s>=4&&s<=12?Q(Math.pow(2,s-3)):null; },
  w:x=>{ const s=wh(x); return W_r42math8(Q(Math.pow(2,s-3)),[['only one colour is counted, so p is taken as 1 over 2 to the size',Math.pow(2,s-2)],['the 4 is forgotten',Math.pow(2,s-1)],['the 4 is applied twice',Math.pow(2,s-5)],['the committees are taken as the pupils',s],['the bound is taken strictly, one less',Math.pow(2,s-3)-1]]); },
  ln:(x,p,r)=>'4 · (2 ÷ 2 to the '+qs(x)+') · d ≤ 1: d ≤ 2 to the '+(wh(x)-3)+' = '+r});
/* split-surprise: a graph with m links has at most (2m) to the power 3/2, over 6, triangles; exact when 2m is a square */
nl('42·math8.tri',{cite:'the split-surprise technique',mk:()=>({}),
  say:(p,x,nm)=>'a network has '+nm+' friendships; the three pairs of a triangle cover each member twice, so the split-surprise technique bounds its triangles by (2m) to the power 3/2, over 6: give the bound',
  f:x=>{ const m=wh(x); if(m===null||m<2) return null; const j=Math.round(Math.sqrt(2*m)); return j*j===2*m&&j*j*j<=999*6?Q(j*j*j,6):null; },
  w:x=>{ const m=wh(x), j=Math.round(Math.sqrt(2*m)); return W_r42math8(Q(j*j*j,6),[['the 6 orders of a triangle’s members are forgotten',j*j*j],['the power 3/2 is taken as 1',Q(2*m,6)],['only 3 orders are divided out',Q(j*j*j,3)],['the 2 directions of a friendship are forgotten',Q(m*Math.sqrt(m),6)],['both the 6 and the 2 are divided out',Q(j*j*j,12)],['the power 3/2 is taken as 1 and the 6 forgotten',2*m]]); },
  ln:(x,p,r)=>{ const j=Math.round(Math.sqrt(2*wh(x))); return '(2 · '+qs(x)+')^(3/2) ÷ 6 = '+j+'³ ÷ 6 = '+r; }});
sd('42·math8.counts','42·math8','dots, members and friendships',()=>pick([5,6,8,10,12,pick([18,20,32,50,72])]));
