/* 42·eng6 Why Feed Every Load by More Than One Path? (engineering: design methods). Techniques: cut-count, overflow, route-around,
   one-loss. Numbers only from the page: a tree on n dots has n − 1 links (6 − 1 = 5 pipes), a ring closes it with one more
   (5 + 1 = 6); an overflow route adds the least room on its legs (10 + min(6, 4) + min(3, 5) = 17); a grid of 4 by 4 blocks has
   4 × 3 + 4 × 3 = 24 links, a tree 15, so 9 spare; five houses of 20 units on a ring draw 100 through the one section left.
   The page's loads are in made-up "units", so there is no amount with a real unit: number links only, on the counts the page
   works with. No link: the cut count of a place is read off a drawing (one in a tree, two in a ring, two at a grid's corner),
   not worked from a number in hand. */
//@nl
const W_r42eng6=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isInteger(v)?Q(v):null):v; if(!q||!(q.p>0)||q.q>12||q.p>999||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
const N_r42eng6=(x,lo,hi)=>{ const n=x?wh(x):null; return n!==null&&n>=lo&&n<=hi?n:null; };
/* cut-count: the fewest links that join n places, a tree */
nl('42·eng6.tree',{cite:'the cut-count technique',mk:()=>({}),
  say:(p,x,nm)=>'a network must join '+nm+' places, a source among them, with the fewest links, so it is laid as a tree; give how many links it has',
  f:x=>{ const n=N_r42eng6(x,3,999); return n===null?null:Q(n-1); },
  w:x=>{ const n=wh(x); return W_r42eng6(Q(n-1),[['a link is counted for every place, which closes a cycle',n],['every pair of places is joined',n*(n-1)/2],['the source and one end are both left out',n-2]]); },
  ln:(x,p,r)=>'a tree on '+qs(x)+' places: '+qs(x)+' − 1 = '+r});
/* cut-count: a ring closes the tree with one more link */
nl('42·eng6.ring',{cite:'the cut-count technique',mk:()=>({}),
  say:(p,x,nm)=>'a source feeds '+nm+' sheds through a tree of pipes, one pipe for each shed; one more pipe from the last shed back to the source closes a ring; give the pipes in the ring',
  f:x=>{ const n=N_r42eng6(x,2,998); return n===null?null:Q(n+1); },
  w:x=>{ const n=wh(x); return W_r42eng6(Q(n+1),[['the closing pipe is forgotten',n],['each shed is given two pipes of its own',2*n],['a closing pipe is added at both ends',n+2]]); },
  ln:(x,p,r)=>'ring = '+qs(x)+' + 1 = '+r});
/* overflow: a direct path plus an overflow route that adds its least room */
nl('42·eng6.over',{cite:'the overflow technique',mk:()=>pick([{a:6,b:4},{a:3,b:5},{a:2,b:7},{a:8,b:5},{a:4,b:9}]),
  say:(p,x,nm)=>'two exchanges are joined directly by '+nm+' lines, and an overflow route through a third exchange has '+p.a+' spare lines on its first leg and '+p.b+' on its second; give the most calls at once between the two',
  f:(x,p)=>{ const n=N_r42eng6(x,1,900); return n===null?null:Q(n+Math.min(p.a,p.b)); },
  w:(x,p)=>{ const n=wh(x); return W_r42eng6(Q(n+Math.min(p.a,p.b)),[['the leg with more room is taken',n+Math.max(p.a,p.b)],['both legs are added, as if a call used only one',n+p.a+p.b],['the overflow route is left out',n]]); },
  ln:(x,p,r)=>qs(x)+' + min('+p.a+', '+p.b+') = '+r});
/* route-around: links of an n by n grid of blocks */
nl('42·eng6.grid',{cite:'the route-around technique',mk:()=>({}),
  say:(p,x,nm)=>'a wafer holds a square grid of blocks, '+nm+' to a side, each block linked to its neighbours along rows and columns; give how many links there are',
  f:x=>{ const n=N_r42eng6(x,2,22); return n===null?null:Q(2*n*(n-1)); },
  w:x=>{ const n=wh(x); return W_r42eng6(Q(2*n*(n-1)),[['each link is counted from both its blocks',4*n*(n-1)],['only the rows are counted',n*(n-1)],['four links are given to every block',4*n*n],['each row is taken to hold as many links as blocks',2*n*n]]); },
  ln:(x,p,r)=>'rows and columns: 2 × '+qs(x)+' × ('+qs(x)+' − 1) = '+r});
/* route-around: spare links of the grid beyond a tree */
nl('42·eng6.spare',{cite:'the route-around technique',mk:()=>({}),
  say:(p,x,nm)=>'a square grid of blocks, '+nm+' to a side, is linked along rows and columns, and a tree joining every block would need one link fewer than the blocks; give how many spare links the grid has',
  f:x=>{ const n=N_r42eng6(x,2,32); return n===null?null:Q((n-1)*(n-1)); },
  w:x=>{ const n=wh(x); return W_r42eng6(Q((n-1)*(n-1)),[['all the grid’s links are counted',2*n*(n-1)],['the tree’s links are given',n*n-1],['the tree is taken to need one link per block',2*n*(n-1)-n*n]]); },
  ln:(x,p,r)=>'2 × '+qs(x)+' × ('+qs(x)+' − 1) − ('+qs(x)+'² − 1) = '+r});
/* one-loss: the whole load through the one section left beside the supply */
nl('42·eng6.load',{cite:'the one-loss technique',mk:()=>({d:pick([10,20,25,30])}),
  say:(p,x,nm)=>'a ring of cable feeds '+nm+' houses from one supply point, each house drawing '+p.d+' units; the first section on one side fails; give the load on the first section on the other side',
  f:(x,p)=>{ const n=N_r42eng6(x,2,99); return n===null||n*p.d>999?null:Q(n*p.d); },
  w:(x,p)=>{ const n=wh(x); return W_r42eng6(Q(n*p.d),[['half the load is taken, as when fed from both sides',n*p.d/2],['one house’s draw is taken',p.d],['the house beside the break is left out',(n-1)*p.d]]); },
  ln:(x,p,r)=>qs(x)+' × '+p.d+' = '+r});
sd('42·eng6.counts','42·eng6','counts of places, lines, blocks and houses',()=>pick([pick([3,4,5,6,8,10]),pick([4,5,6,8]),pick([10,12,15,20,24])]));
