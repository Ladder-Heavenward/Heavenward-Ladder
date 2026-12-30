/* 29·math2 How Do You Fill Space or a Dome With Faces? (mathematics, rung 29). Techniques: frequency, grid-fold, sweep,
   slide-filler, nearest-cell.
   No amount with a unit and an exact answer on the page (its dome's strut lengths, 1.743 m and so on, are rounded), so no
   stations and no sources: number links on the counts it works with.
   Numbers from the page: frequency n gives 20n² faces, 30n² struts and 10n² + 2 corners (n = 3: 180, 270, 92), not 20n faces;
   the grid fold (h, k) has T = h² + hk + k², not h² + k², and its swap 12 pentagons and 10(T − 1) hexagons ((1, 1): T = 3,
   20 hexagons); a ball of pentagons and hexagons, three at each corner, has V/2 + 2 faces, 12 of them pentagons; a sweep of n
   segments has n(n − 1) faces, not 2n, belts of 2(n − 1), and one slanted box for each three segments.
   No link: the slide-filler technique sorts solids into five kinds by their belts and centres, with no amount to work; the
   nearest-cell technique's planes and volume (2 for each seed) are worked once on the page, not from a varying amount. */
//@nl
const W_r29math2=(r,c)=>{ const o=[]; for(const [why,v] of c){ if(!v||!(v.p>0)||v.q!==1||v.p>999||(r&&qe(v,r))||o.some(z=>qe(z[1],v))) continue; o.push([why,v]); } return o.slice(0,3); };
/* frequency: 20n² faces, 30n² struts, 10n² + 2 corners */
nl('29·math2.freq',{cite:'the frequency technique',mk:()=>({g:pick(['faces','struts','corners'])}),
  say:(p,x,nm)=>'a dome cuts each edge of the twenty-faced solid into '+nm+' equal parts and each face into small triangles by lines parallel to its sides, pushed out onto the sphere; give the number of '+p.g+' of the whole sphere',
  f:(x,p)=>{ const n=wh(x); if(!(n>=2&&n<=7)) return null; const v=p.g==='faces'?20*n*n:p.g==='struts'?30*n*n:10*n*n+2; return v<=999?Q(v):null; },
  w:(x,p)=>{ const n=wh(x), F=20*n*n, E=30*n*n, V=10*n*n+2, r=p.g==='faces'?F:p.g==='struts'?E:V;
    const c=p.g==='faces'?[['each face is taken to hold n triangles, not n²',20*n],['the struts are given',E],['the corners are given',V]]
      :p.g==='struts'?[['each face is taken to hold n triangles, not n²',30*n],['each strut is counted on both its triangles',2*E],['the faces are given',F]]
      :[['the 2 of V − E + F is left out',10*n*n],['each face is taken to hold n triangles, not n²',10*n+2],['the faces are given',F]];
    return W_r29math2(Q(r),c.map(([w,v])=>[w,Q(v)])); },
  ln:(x,p,r)=>(p.g==='faces'?'20 · '+qs(x)+'²':p.g==='struts'?'30 · '+qs(x)+'²':'10 · '+qs(x)+'² + 2')+' = '+r});
/* grid-fold: T = h² + hk + k² small triangles a face */
nl('29·math2.fold',{cite:'the grid-fold technique',mk:()=>({k:pick([0,1,1,2,3])}),
  say:(p,x,nm)=>'a grid fold walks '+nm+' steps along a line of a triangular grid, turns 60° and walks '+p.k+' more; give T, the number of small triangles in each of its twenty faces',
  f:(x,p)=>{ const h=wh(x); if(!(h>=1&&h<=20)) return null; const T=h*h+h*p.k+p.k*p.k; return T>=2&&T<=999?Q(T):null; },
  w:(x,p)=>{ const h=wh(x), k=p.k; return W_r29math2(Q(h*h+h*k+k*k),[['the term hk from the 60° turn is left out',Q(h*h+k*k)],['the walk is taken as straight, (h + k)²',Q((h+k)*(h+k))],['the steps are added, not squared',Q(h+k)],['the turn is taken as 120°, so hk is taken off',h*h+k*k>h*k?Q(h*h-h*k+k*k):null]]); },
  ln:(x,p,r)=>qs(x)+'² + '+qs(x)+' · '+p.k+' + '+p.k+'² = '+r});
/* grid-fold: the swap of a fold with T has 12 pentagons and 10(T − 1) hexagons */
nl('29·math2.hex',{cite:'the grid-fold technique',mk:()=>({}),
  say:(p,x,nm)=>'a grid fold has '+nm+' small triangles in each of its twenty faces; give the number of hexagons of its swap',
  f:x=>{ const T=wh(x); return T&&T>=2&&T<=90?Q(10*(T-1)):null; },
  w:x=>{ const T=wh(x); return W_r29math2(Q(10*(T-1)),[['the twelve corners with five struts are counted as hexagons too',Q(10*T+2)],['the 1 is not taken off',Q(10*T)],['the swap’s corners are given, 20T',Q(20*T)],['the pentagons are taken from all the corners',Q(10*T-10>12?10*T-10-12:0)]]); },
  ln:(x,p,r)=>'10 · ('+qs(x)+' − 1) = '+r});
/* grid-fold: a closed ball of pentagons and hexagons, three at each corner, has V/2 + 2 faces, 12 of them pentagons */
nl('29·math2.pent',{cite:'the grid-fold technique',mk:()=>({}),
  say:(p,x,nm)=>'a closed ball is made of pentagons and hexagons, three faces at each of its '+nm+' corners; give the number of hexagons',
  f:x=>{ const V=wh(x); return V&&V%2===0&&V>=24&&V<=999?Q(V/2-10):null; },
  w:x=>{ const V=wh(x); return W_r29math2(Q(V/2-10),[['all the faces are given, pentagons with them',Q(V/2+2)],['the faces are taken as half the corners',Q(V/2)],['the edges are given, three at each corner shared by two',Q(3*V/2)],['the pentagons are taken from the corners, not the faces',Q(V-12)]]); },
  ln:(x,p,r)=>'F = '+qs(x)+'/2 + 2, less 12 pentagons = '+r});
/* sweep: n segments, no three in one plane, give n(n − 1) faces, belts of 2(n − 1), one slanted box for each three */
nl('29·math2.sweep',{cite:'the sweep technique',mk:()=>({g:pick(['faces','belt','boxes'])}),
  say:(p,x,nm)=>'a solid is swept by '+nm+' segments from one point, no three in one plane; give '+(p.g==='faces'?'its number of faces':p.g==='belt'?'the number of faces in one belt, the faces with an edge along one segment':'the number of slanted boxes it cuts into, one for each three segments'),
  f:(x,p)=>{ const n=wh(x); if(!(n>=3&&n<=20)||(p.g==='boxes'&&n<4)) return null; const v=p.g==='faces'?n*(n-1):p.g==='belt'?2*(n-1):n*(n-1)*(n-2)/6; return v<=999?Q(v):null; },
  w:(x,p)=>{ const n=wh(x), F=n*(n-1), B=2*(n-1), K=n*(n-1)*(n-2)/6;
    const c=p.g==='faces'?[['two faces are taken for each segment, not for each pair',2*n],['one face is taken for each pair',F/2],['the edges are given',2*F],['the corners are given',F+2]]
      :p.g==='belt'?[['the belt is taken as one face for each other segment',n-1],['the belt is taken as one face for each segment',n],['the belt is taken as two faces for every segment',2*n],['all the faces are given',F]]
      :[['the triples are counted in order',n*(n-1)*(n-2)],['the pairs are counted',F/2],['one box is taken for each segment',n]];
    const r=p.g==='faces'?F:p.g==='belt'?B:K; return W_r29math2(Q(r),c.map(([w,v])=>[w,Q(v)])); },
  ln:(x,p,r)=>{ const n=qs(x); return (p.g==='faces'?n+' · ('+n+' − 1)':p.g==='belt'?'2 · ('+n+' − 1)':n+' · ('+n+' − 1) · ('+n+' − 2) ÷ 6')+' = '+r; }});
sd('29·math2.counts','29·math2','frequencies, steps, corners and segments',()=>pick([Q(2),Q(3),Q(4),Q(5),Q(6),Q(1),Q(3),Q(7),Q(4),Q(32),Q(60),Q(80),Q(12),Q(9)]));
