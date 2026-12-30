/* 42·bio2 How Do You Find the Tree With the Fewest Changes? (biology, evolution). Techniques: set-passing, cost-table,
   root-outside, step, bound, nesting, split-drawing, grouping-column, best-supported, bracket, layer. No amount with a real unit
   that a station could carry (gene ages are in hundreds of millions of years, which no station leads out of), so number links on
   the page's counts: a place where every kind has its own letter needs one change fewer than the kinds on any tree; same-shape
   changes priced 1 and cross-shape 2; a tree with n ends has 2n − 3 links, n − 3 inside, so 2(n − 3) swap neighbours;
   1 · 3 · 5 · … trees (15 for five kinds); m traits make m(m − 1)/2 pairs of columns to check; two clashing splits weigh half the
   gaps between the pair sums (12 − 10 = 2, weight 1); a tree scores the product of its groupings' shares (0.85 × 0.55);
   a search seeing down to a share e^(−k) unstruck reaches back k/r. Shares and slopes in sentences are said as cases.
   No link: root-outside (it places the root and changes no count), grouping-column (its columns are read off whole trees, not
   from a number), bracket (its answer is a grade: both, one or neither). */
//@nl
const K3_r42bio2=(r,c)=>{ const o=[]; for(const [why,v] of c){ if(!v||!(v.p>0)||v.p>999||v.q>12||(r&&qe(v,r))||o.some(z=>qe(z[1],v))) continue; o.push([why,v]); } return o.slice(0,3); };
const OK_r42bio2=v=>v&&v.p>0&&v.p<=999&&v.q<=12?v:null;
const DF_r42bio2=n=>{ let r=1; for(let k=2*n-5;k>1;k-=2) r*=k; return r; };
/* set-passing: a place where every kind has its own letter: each inside dot's children share none, so n − 1 changes on any tree */
nl('42·bio2.alldiff',{cite:'the set-passing technique',mk:()=>({}),
  say:(p,x,nm)=>'at one place of a gene, each of '+nm+' kinds has a letter no other kind has; passing sets of letters up any tree with those ends, give the fewest changes that place needs',
  f:x=>{ const n=wh(x); return n&&n>=3&&n<=4?Q(n-1):null; },
  w:x=>{ const n=wh(x); return K3_r42bio2(Q(n-1),[['a change is counted at every end',Q(n)],['the top dot is left out of the count',Q(n-2)],['a change is counted on every link of the tree',Q(2*n-3)],['each change is counted on both links below its dot',Q(2*(n-1))]]); },
  ln:(x,p,r)=>'one change at each of the '+qs(x)+' − 1 inside dots: '+r});
/* cost-table: same-shape changes cost 1, cross-shape 2 */
nl('42·bio2.cost',{cite:'the cost-table technique',mk:()=>({k:pick([1,2,3])}),
  say:(p,x,nm)=>'the cheapest story for a place on a tree has '+nm+' same-shape changes, A to G or C to T, priced 1 each, and '+p.k+' cross-shape change'+(p.k===1?'':'s')+', priced 2 each; give its cost',
  f:(x,p)=>{ const n=wh(x); return n&&n>=1&&n<=900?Q(n+2*p.k):null; },
  w:(x,p)=>{ const n=wh(x); return K3_r42bio2(Q(n+2*p.k),[['every change is priced 1, as counting by sets does',Q(n+p.k)],['the two prices are swapped',Q(2*n+p.k)],['every change is priced 2',Q(2*(n+p.k))]]); },
  ln:(x,p,r)=>qs(x)+' · 1 + '+p.k+' · 2 = '+r});
/* step: a tree with n ends has n − 3 inside links, two swaps each */
nl('42·bio2.nbrs',{cite:'the step technique',mk:()=>({}),
  say:(p,x,nm)=>'a tree has '+nm+' named ends; give how many neighbouring trees it has by swapping the pieces round an inside link',
  f:x=>{ const n=wh(x); return n&&n>=4&&n<=400?Q(2*(n-3)):null; },
  w:x=>{ const n=wh(x); return K3_r42bio2(Q(2*(n-3)),[['every link is counted, not only the inside ones',Q(2*n-3)],['one swap is counted for each inside link',Q(n-3)],['two swaps are counted for every link',Q(2*(2*n-3))]]); },
  ln:(x,p,r)=>'2('+qs(x)+' − 3) = '+r});
/* bound: an end is grafted onto any of the 2n − 3 links of a tree with n ends */
nl('42·bio2.grafts',{cite:'the bound technique',mk:()=>({}),
  say:(p,x,nm)=>'a partial tree in the search has '+nm+' named ends; give how many ways the next end can be grafted onto it, one for each link',
  f:x=>{ const n=wh(x); return n&&n>=4&&n<=400?Q(2*n-3):null; },
  w:x=>{ const n=wh(x); return K3_r42bio2(Q(2*n-3),[['only the inside links are counted',Q(n-3)],['only the links to ends are counted',Q(n)],['the swap neighbours are counted instead',Q(2*(n-3))]]); },
  ln:(x,p,r)=>'2 · '+qs(x)+' − 3 = '+r});
/* bound: all trees with n named ends, 1 · 3 · 5 · … · (2n − 5) */
nl('42·bio2.all',{cite:'the bound technique',mk:()=>({}),
  say:(p,x,nm)=>'a search must, without a bound, cost every tree with '+nm+' named ends; give how many trees that is',
  f:x=>{ const n=wh(x); return n&&n>=4&&n<=7?Q(DF_r42bio2(n)):null; },
  w:x=>{ const n=wh(x); return K3_r42bio2(Q(DF_r42bio2(n)),[['one factor too many is taken',Q(DF_r42bio2(n+1))],['one factor too few is taken',Q(DF_r42bio2(n-1))],['only the last factor is taken',Q(2*n-5)],['the links are counted for the trees',Q(2*n-3)]]); },
  ln:(x,p,r)=>{ const n=wh(x), f=[]; for(let k=1;k<=2*n-5;k+=2) f.push(k); return f.join(' · ')+' = '+r; }});
/* nesting: every pair of m columns is checked */
nl('42·bio2.pairs',{cite:'the nesting technique',mk:()=>({}),
  say:(p,x,nm)=>'a table scores '+nm+' traits as present or absent in some kinds; before sorting, every pair of columns is checked for nesting; give how many pairs that is',
  f:x=>{ const m=wh(x); return m&&m>=3&&m<=31?Q(m*(m-1)/2):null; },
  w:x=>{ const m=wh(x); return K3_r42bio2(Q(m*(m-1)/2),[['each pair is counted twice, in both orders',Q(m*(m-1))],['each column is paired with itself too',Q(m*m)],['only neighbouring columns are checked, as after sorting',Q(m-1)]]); },
  ln:(x,p,r)=>qs(x)+' · ('+qs(x)+' − 1) ÷ 2 = '+r});
/* split-drawing: the weaker of two clashing splits weighs half the gap between the two largest pair sums */
nl('42·bio2.weight',{cite:'the split-drawing technique',mk:()=>({s:pick([6,8,10,12])}),
  say:(p,x,nm)=>'of the three ways to pair four kinds’ distances, the largest sum is '+nm+' and the next '+p.s+', so no tree fits; give the weight of the weaker of the two clashing splits, half the gap',
  f:(x,p)=>x&&x.p>0&&qlt(Q(p.s),x)?OK_r42bio2(qm(qsub(x,Q(p.s)),Q(1,2))):null,
  w:(x,p)=>K3_r42bio2(qm(qsub(x,Q(p.s)),Q(1,2)),[['the gap is not halved',qsub(x,Q(p.s))],['the two sums are added and halved',qm(qa(x,Q(p.s)),Q(1,2))],['the largest sum is halved alone',qm(x,Q(1,2))],['the next sum is halved alone',Q(p.s,2)],['the gap is quartered',qm(qsub(x,Q(p.s)),Q(1,4))]]),
  ln:(x,p,r)=>'('+qs(x)+' − '+p.s+') ÷ 2 = '+r});
/* best-supported: a tree scores the product of the shares of its groupings */
nl('42·bio2.score',{cite:'the best-supported technique',mk:()=>({s:pick([Q(1,2),Q(2,3),Q(3,4),Q(1,3)])}),
  say:(p,x,nm)=>'in a pile of trees, one grouping is held by a share '+nm+' of the pile and another by '+qs(p.s)+'; give the score of a tree holding both',
  f:(x,p)=>x&&x.p>0&&x.p<=x.q?OK_r42bio2(qm(x,p.s)):null,
  w:(x,p)=>K3_r42bio2(qm(x,p.s),[['the shares are added',qa(x,p.s)],['the shares are averaged',qm(qa(x,p.s),Q(1,2))],['only the larger share is kept',qlt(x,p.s)?p.s:x],['the product is halved',qm(qm(x,p.s),Q(1,2))]]),
  ln:(x,p,r)=>qs(x)+' × '+qs(p.s)+' = '+r});
/* layer: a search needs a share e^(−k) of places unstruck, so e^(−rt) ≥ e^(−k) gives t ≤ k/r */
nl('42·bio2.depth',{cite:'the layer technique',mk:()=>({k:pick([2,3])}),
  say:(p,x,nm)=>'a gene changes at '+nm+' changes a place for each hundred million years, counted along both lines; a search finds a match while at least a share e^(−'+p.k+') of places is never struck: give the furthest back it can see, in hundreds of millions of years',
  f:(x,p)=>x&&x.p>0?OK_r42bio2(qd(Q(p.k),x)):null,
  w:(x,p)=>K3_r42bio2(qd(Q(p.k),x),[['the rate is divided by the depth of the search',qd(x,Q(p.k))],['the rate and the depth are multiplied',qm(x,Q(p.k))],['the depth of the search is left out',qi(x)],['the rate is left out',Q(p.k)]]),
  ln:(x,p,r)=>'t = '+p.k+' ÷ '+qs(x)+' = '+r});
sd('42·bio2.counts','42·bio2','kinds, traits, changes, sums and shares',()=>pick([pick([3,4,5,6,7,10,20]),pick([5,6,9,12,14,16]),pick([Q(1,2),Q(3,4),Q(2,3),Q(1,10),1,2])]));
