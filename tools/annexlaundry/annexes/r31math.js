/* 31·math How Do Mirrors Build Solids in Many Dimensions? (mathematics, rung 31). Techniques: three-families, mirror-group,
   root-list, rearrangement, four-space, zigzag-and-piece, remove-a-dot.
   No amount with a unit on the page, so no stations and no sources: number links on the counts the page works with. Numbers only
   from the page: the 5-cube’s 80 edges, C(n, k)·2ⁿ⁻ᵏ; the cross’s C(n, k + 1)·2ᵏ⁺¹; the corner-pyramid’s C(n + 1, k + 1); two
   mirrors at π/5 show 10 coins; det = ¾ − cos²(π/m); n(n + 1), 2n² and 2n(n − 1) arrows; zigzag count = arrows over dimension
   (18 ÷ 3 = 6); 720 over the factorials of the repeats (30, 60, 60, 30); the double prism’s pq + p + q 2-faces; the double
   pyramid’s 2F cells; 48 pieces of 1/6 make 8; 51,840 ÷ 1,920 = 27 corners, 27 × 16 ÷ 2 = 216 neighbours. */
//@nl
const W_r31math=(r,c)=>{ const o=[]; for(const [why,v] of c){ if(!v||!(v.p>0)||!(v.q>=1)||v.q>12||v.p>999||(r&&qe(v,r))||o.some(z=>qe(z[1],v))) continue; o.push([why,v]); } return o.slice(0,3); };
const C_r31math=(n,k)=>{ if(k<0||k>n) return 0; let r=1; for(let i=1;i<=k;i++) r=r*(n-k+i)/i; return Math.round(r); };
const FA_r31math=n=>{ let r=1; for(let i=2;i<=n;i++) r*=i; return r; };
/* three-families: the n-cube has n·2ⁿ⁻¹ edges */
nl('31·math.cubeedges',{cite:'the three-families technique',mk:()=>({}),
  say:(p,x,nm)=>'the cube of '+nm+'-space has its corners at the lists (±1, …, ±1), and an edge lets one entry run while the rest keep their signs; give how many edges it has',
  f:x=>{ const n=wh(x); return n&&n>=2&&n<=7?Q(n*Math.pow(2,n-1)):null; },
  w:x=>{ const n=wh(x); return n?W_r31math(Q(n*Math.pow(2,n-1)),[['the corners are counted',Q(Math.pow(2,n))],['each edge is counted from both its ends',Q(n*Math.pow(2,n))],['the squares are counted, two entries running',Q(C_r31math(n,2)*Math.pow(2,n-2))],['the running entry is also given a sign',Q(n*Math.pow(2,n-1)*2+1)]]):[]; },
  ln:(x,p,r)=>'C('+qs(x)+', 1) · 2^('+qs(x)+' − 1) = '+r});
/* three-families: the n-cross has C(n, 2)·4 edges, any two corners that are not ±eⱼ together */
nl('31·math.crossedges',{cite:'the three-families technique',mk:()=>({}),
  say:(p,x,nm)=>'the cross of '+nm+'-space has its corners at ±e₁, …, ±eₙ, and a set of its corners is a face exactly when it never holds both eⱼ and −eⱼ; give how many edges it has',
  f:x=>{ const n=wh(x); return n&&n>=2&&n<=20?Q(2*n*(n-1)):null; },
  w:x=>{ const n=wh(x); return n?W_r31math(Q(2*n*(n-1)),[['the signs are forgotten',Q(C_r31math(n,2))],['pairs holding both eⱼ and −eⱼ are counted too',Q(C_r31math(2*n,2))],['the signs are counted once, not for each corner',Q(2*C_r31math(n,2))]]):[]; },
  ln:(x,p,r)=>'C('+qs(x)+', 2) · 2² = '+r});
/* three-families: the n-corner-pyramid has C(n + 1, k + 1) faces of dimension k */
nl('31·math.pyramid',{cite:'the three-families technique',mk:()=>pick([{k:1,w:'edges'},{k:2,w:'2-faces'}]),
  say:(p,x,nm)=>'the corner-pyramid of '+nm+'-space has n + 1 corners, and every set of its corners is a face; give how many '+p.w+' it has',
  f:(x,p)=>{ const n=wh(x); if(!(n>=p.k+1)||n>12) return null; const r=Q(C_r31math(n+1,p.k+1)); return r.p<=999?r:null; },
  w:(x,p)=>{ const n=wh(x); return n?W_r31math(Q(C_r31math(n+1,p.k+1)),[['n corners are used, not n + 1',Q(C_r31math(n,p.k+1))],['the dimension is used for the number of corners in a face',Q(C_r31math(n+1,p.k))],['ordered choices are counted',Q(C_r31math(n+1,p.k+1)*FA_r31math(p.k+1))]]):[]; },
  ln:(x,p,r)=>'C('+qs(x)+' + 1, '+(p.k+1)+') = '+r});
/* mirror-group: mirrors at a 1/m of a straight angle make m turns and m flips */
nl('31·math.coins',{cite:'the mirror-group technique',mk:()=>({}),
  say:(p,x,nm)=>'two mirrors are hinged and opened to 1/'+nm+' of a straight angle with a coin between them; two flips make a turn by twice the angle between the mirrors: give how many coins are seen, the real one among them',
  f:x=>{ const m=wh(x); return m&&m>=2&&m<=60?Q(2*m):null; },
  w:x=>{ const m=wh(x); return m?W_r31math(Q(2*m),[['only the turns are counted',Q(m)],['the real coin is left out',Q(2*m-1)],['the turn is taken as the angle itself, not twice it',Q(4*m)]]):[]; },
  ln:(x,p,r)=>qs(x)+' turns + '+qs(x)+' flips = '+r});
/* mirror-group: the chain with 3 and m has cosine-grid determinant ¾ − cos²(π/m) */
nl('31·math.det',{cite:'the mirror-group technique',mk:()=>({}),
  say:(p,x,nm)=>'three mirrors form a chain whose first pair meets at π/3 and second at π/'+nm+', the ends at right angles; give the determinant of the chart’s cosine grid, ¾ − cos²(π/m)',
  f:x=>{ const m=wh(x); return m===2?Q(3,4):m===3?Q(1,2):m===4?Q(1,4):null; },
  w:x=>{ const m=wh(x), c=m===2?Q(0):m===3?Q(1,4):Q(1,2); return m?W_r31math(qsub(Q(3,4),c),[['the cosine is not squared',m===3?Q(1,4):null],['the squared cosine is added',qa(Q(3,4),c)],['the squared cosine itself is given',c],['1 is used in place of ¾',qsub(Q(1),c)]]):[]; },
  ln:(x,p,r)=>'¾ − cos²(π/'+qs(x)+') = '+r});
/* root-list: n(n + 1) arrows for A, 2n² for B, 2n(n − 1) for D */
nl('31·math.arrows',{cite:'the root-list technique',mk:()=>pick([{t:'A'},{t:'B'},{t:'D'}]),
  say:(p,x,nm)=>'a root list has the arrow chart '+p.t+' with '+nm+' dots, one for each base arrow; give how many arrows the list holds',
  f:(x,p)=>{ const n=wh(x); if(!(n>=(p.t==='D'?4:2))||n>20) return null; const r=Q(p.t==='A'?n*(n+1):p.t==='B'?2*n*n:2*n*(n-1)); return r.p<=999?r:null; },
  w:(x,p)=>{ const n=wh(x); if(!n) return []; const r=Q(p.t==='A'?n*(n+1):p.t==='B'?2*n*n:2*n*(n-1)); return W_r31math(r,[['only the positive arrows are counted',Q(r.p/2)],['the rule for A is used',Q(n*(n+1))],['the rule for B is used',Q(2*n*n)],['the rule for D is used',Q(2*n*(n-1))],['only the base arrows and their negatives are counted',Q(2*n)]]); },
  ln:(x,p,r)=>(p.t==='A'?qs(x)+' · ('+qs(x)+' + 1)':p.t==='B'?'2 · '+qs(x)+'²':'2 · '+qs(x)+' · ('+qs(x)+' − 1)')+' = '+r});
/* zigzag-and-piece: the zigzag count is the number of arrows over the dimension */
nl('31·math.zigzag',{cite:'the zigzag-and-piece technique',mk:()=>({d:pick([2,3,4,5,6])}),
  say:(p,x,nm)=>'a root list in '+p.d+' dimensions has '+nm+' arrows; give the zigzag count h of its regular solid, the edges of the rim zigzag',
  f:(x,p)=>{ const n=wh(x); return n&&n%p.d===0&&n/p.d>=2?Q(n/p.d):null; },
  w:(x,p)=>{ const n=wh(x); return n?W_r31math(Q(n/p.d),[['only the positive arrows are divided',Q(n,2*p.d)],['the arrows are taken as the count',Q(n)],['the dimension is taken off, not divided into',Q(n-p.d)]]):[]; },
  ln:(x,p,r)=>'h = '+qs(x)+' ÷ '+p.d+' = '+r});
/* zigzag-and-piece: the volume is the number of moves times one corner piece's */
nl('31·math.piece',{cite:'the zigzag-and-piece technique',mk:()=>pick([{v:Q(1,6)},{v:Q(1,2)},{v:Q(1,24)}]),
  say:(p,x,nm)=>'a solid’s mirrors cut it into one corner piece for each of its '+nm+' moves, and one piece has volume '+qs(p.v)+'; give the solid’s volume',
  f:(x,p)=>{ const n=wh(x); if(!(n>0)) return null; const r=qm(x,p.v); return r.q<=12&&r.p<=999?r:null; },
  w:(x,p)=>W_r31math(qm(x,p.v),[['the moves are taken as the volume',x],['the moves are divided by the piece',qd(x,p.v)],['the piece is taken as the volume',p.v]]),
  ln:(x,p,r)=>qs(x)+' × '+qs(p.v)+' = '+r});
/* rearrangement: a list of six places with z zeros, one 2 and 1s in the rest has 720/(z!(5 − z)!) rearrangements */
nl('31·math.rearr',{cite:'the rearrangement technique',mk:()=>({}),
  say:(p,x,nm)=>'a base list of six places holds '+nm+' zeros, one 2 and 1s in the rest; give how many corners the cut solid has, the different rearrangements of the list',
  f:x=>{ const z=wh(x); return z&&z>=1&&z<=4?Q(720/(FA_r31math(z)*FA_r31math(5-z))):null; },
  w:x=>{ const z=wh(x); return z?W_r31math(Q(720/(FA_r31math(z)*FA_r31math(5-z))),[['every shuffle is counted, repeats and all',Q(720)],['only the zeros’ repeats are divided out',Q(720/FA_r31math(z))],['only the ones’ repeats are divided out',Q(720/FA_r31math(5-z))]]):[]; },
  ln:(x,p,r)=>{ const z=wh(x); return '720 ÷ ('+z+'! · '+(5-z)+'!) = '+r; }});
/* four-space: the double prism of a p-gon and a q-gon has pq + p + q 2-faces */
nl('31·math.dprism',{cite:'the four-space technique',mk:()=>({q:pick([3,4,5,6])}),
  say:(p,x,nm)=>'a solid of 4-space is the double prism of a regular polygon with '+nm+' sides and a regular polygon with '+p.q+' sides, in square planes; give how many 2-faces it has',
  f:(x,p)=>{ const n=wh(x); return n&&n>=3&&n<=60?Q(n*p.q+n+p.q):null; },
  w:(x,p)=>{ const n=wh(x); return n?W_r31math(Q(n*p.q+n+p.q),[['only the squares are counted',Q(n*p.q)],['the edges are counted',Q(2*n*p.q)],['the cells are counted',Q(n+p.q)]]):[]; },
  ln:(x,p,r)=>qs(x)+' · '+p.q+' + '+qs(x)+' + '+p.q+' = '+r});
/* four-space: a double pyramid raised over a solid with F faces has 2F cells */
nl('31·math.raise',{cite:'the four-space technique',mk:()=>({}),
  say:(p,x,nm)=>'a solid of 3-space with '+nm+' faces is raised into 4-space as a double pyramid, one new corner on each side; give how many cells it has',
  f:x=>{ const n=wh(x); return n&&n>=4&&n<=400?Q(2*n):null; },
  w:x=>{ const n=wh(x); return n?W_r31math(Q(2*n),[['a prism’s count is used',Q(n+2)],['a single pyramid’s count is used',Q(n+1)],['the faces are taken as the cells',Q(n)]]):[]; },
  ln:(x,p,r)=>'2 · '+qs(x)+' = '+r});
/* remove-a-dot: corners = the group's size over the size of the group of the chart with the ringed dot removed */
nl('31·math.corners',{cite:'the remove-a-dot technique',mk:()=>({s:pick([6,12,24,48])}),
  say:(p,x,nm)=>'a mirror group has '+nm+' moves, an end dot of its chart is ringed, and the chart with that dot removed has a group of '+p.s+' moves; give how many corners the solid has',
  f:(x,p)=>{ const n=wh(x); return n&&n%p.s===0&&n/p.s>=2?Q(n/p.s):null; },
  w:(x,p)=>{ const n=wh(x); return n?W_r31math(Q(n/p.s),[['the group’s size is taken as the corners',Q(n)],['only the removed dot’s flip, 2, is divided out',Q(n/2)],['the smaller group is taken off, not divided into',Q(n-p.s)]]):[]; },
  ln:(x,p,r)=>qs(x)+' ÷ '+p.s+' = '+r});
/* remove-a-dot: corners times neighbours, each edge counted from both ends, over 2 */
nl('31·math.edges',{cite:'the remove-a-dot technique',mk:()=>({k:pick([3,4,5,6,16])}),
  say:(p,x,nm)=>'a solid has '+nm+' corners, and every corner has '+p.k+' neighbours, the corners of the smaller chart’s solid; give how many edges it has',
  f:(x,p)=>{ const n=wh(x); return n&&n>=4&&(n*p.k)%2===0&&n*p.k/2<=999?Q(n*p.k/2):null; },
  w:(x,p)=>{ const n=wh(x); return n?W_r31math(Q(n*p.k/2),[['each edge is counted from both its ends',Q(n*p.k)],['the neighbours are added, not multiplied',Q(n+p.k)],['each corner’s neighbours are taken as the edges',Q(p.k)]]):[]; },
  ln:(x,p,r)=>qs(x)+' × '+p.k+' ÷ 2 = '+r});
sd('31·math.dims','31·math','dimensions, dots and zeros',()=>pick([2,3,4,5,6,7]));
sd('31·math.sizes','31·math','group sizes, arrow counts and corner counts',()=>pick([pick([48,72,96,120,144,240,384,720]),pick([12,18,24,30,32,72]),pick([8,10,16,27,32])]));
