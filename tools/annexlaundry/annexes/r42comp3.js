/* 42·comp3 How Does a Search Tree Keep Its Balance? (computing, rung 42). Techniques: turn, heap-in-order, balance-rule, join-only,
   rank-and-select, order-label, path-tree, finger.
   Numbers from the page: n ≥ 2ʰ − 1 keys for h outside links on every path, depth at most 2h ≤ 2 log₂(n + 1); the heap-in-order pass
   costs about 2n steps; each side at least a quarter, so a level down leaves at most three quarters; a wide-node tree with a to b
   children needs b ≥ 2a − 1; a join costs about the difference of the heights; the k-th smallest goes right seeking k − s − 1;
   a new label at the middle (a + b)/2; about (log₂ n)² label moves; at most log₂ n light links, so log₂ n + 1 pieces of heavy
   paths. Other sizes and labels are cases, said as cases.
   No units on the page: number links only.
   No link: the finger technique's cost is a fixed amount on average and the log of the smaller piece, with no count to work. */
//@nl
const W_r42comp3=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isInteger(v)?Q(v):null):v; if(!q||!(q.p>0)||!(q.q>=1)||q.q>12||q.p>999||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
const lg_r42comp3=n=>{ let k=0; while(Math.pow(2,k)<n) k++; return Math.pow(2,k)===n?k:null; };
/* turn: n + 1 = 2ʰ keys, so a coloured tree's depth is at most 2 log₂(n + 1) */
nl('42·comp3.depth',{cite:'the turn technique',mk:()=>({}),
  say:(p,x,nm)=>'a search tree coloured as the drawing of a wide-node tree holds '+nm+' keys, with no two inside links in a row; give the most its depth can be, 2 log₂ of one more than the keys',
  f:x=>{ const n=wh(x); if(n===null||n<3) return null; const h=lg_r42comp3(n+1); return h?Q(2*h):null; },
  w:x=>{ const n=wh(x); if(n===null) return []; const h=lg_r42comp3(n+1); return h?W_r42comp3(Q(2*h),[['the outside links alone are counted',h],['the keys are halved, as if depth went as the size',n<=999?Math.floor(n/2):null],['an inside link is put between every two outside ones and one more',2*h+1],['the depth is taken as the log of the keys squared',h*h]]):[]; },
  ln:(x,p,r)=>'2 log₂('+qs(x)+' + 1) = 2 · '+lg_r42comp3(wh(x)+1)+' = '+r});
/* turn: a tree with h outside links on every path holds at least 2ʰ − 1 keys */
nl('42·comp3.keys',{cite:'the turn technique',mk:()=>({}),
  say:(p,x,nm)=>'every path of a coloured search tree from the top to an empty place has '+nm+' outside links; give the fewest keys it can hold',
  f:x=>{ const h=wh(x); return h!==null&&h>=1&&h<=9?Q(Math.pow(2,h)-1):null; },
  w:x=>{ const h=wh(x); return h===null?[]:W_r42comp3(Q(Math.pow(2,h)-1),[['the empty places are counted, not the keys',Math.pow(2,h)],['each wide node is taken to have four children',Math.pow(4,h)-1],['one key a level is taken',h],['the inside links are counted as well',Math.pow(2,2*h)-1]]); },
  ln:(x,p,r)=>'2^'+qs(x)+' − 1 = '+r});
/* heap-in-order: each value goes on the pile once and comes off at most once, about 2n steps */
nl('42·comp3.pass',{cite:'the heap-in-order technique',mk:()=>({}),
  say:(p,x,nm)=>'a list of '+nm+' values is built into the tree that is a heap on values and in order on places, in one pass with a pile; give the most pile moves the pass makes, each value going on once and off at most once',
  f:x=>{ const n=wh(x); return n!==null&&n>=2&&n<=499?Q(2*n):null; },
  w:x=>{ const n=wh(x); return n===null?[]:W_r42comp3(Q(2*n),[['each value is taken to take off every value before it',n*(n-1)/2],['only the moves on are counted',n],['the last value is taken to empty the pile again',3*n]]); },
  ln:(x,p,r)=>qs(x)+' on + '+qs(x)+' off = '+r});
/* balance-rule: each side holds at least a quarter, so one level down leaves at most three quarters of the keys */
nl('42·comp3.share',{cite:'the balance-rule technique',mk:()=>({}),
  say:(p,x,nm)=>'a node of a tree balanced by size holds '+nm+' keys below it, and each side holds at least a quarter of them; give the most keys its larger side can hold',
  f:x=>x.p>0&&x.q===1&&x.p>=4&&x.p<=999?qm(x,Q(3,4)):null,
  w:x=>W_r42comp3(qm(x,Q(3,4)),[['the least share, a quarter, is given',qm(x,Q(1,4))],['half is given, as if the sides had to be equal',qm(x,Q(1,2))],['the node is taken off before the quarter is set aside',qm(qsub(x,Q(1)),Q(1,4))]]),
  ln:(x,p,r)=>'1 − ¼ = ¾: ¾ · '+qs(x)+' = '+r});
/* balance-rule: a wide node of b + 1 children must split into two of at least a, so b ≥ 2a − 1 */
nl('42·comp3.wide',{cite:'the balance-rule technique',mk:()=>({}),
  say:(p,x,nm)=>'a wide-node tree must give every node at least '+nm+' children; give the least the most children a node may have can be, so that an overfull node splits into two that keep the rule',
  f:x=>{ const a=wh(x); return a!==null&&a>=2&&a<=400?Q(2*a-1):null; },
  w:x=>{ const a=wh(x); return a===null?[]:W_r42comp3(Q(2*a-1),[['twice the least is taken, the bound that makes splits rare',2*a],['one more than the least is taken',a+1],['the overfull node is taken to have b children, not b + 1',2*a+1]]); },
  ln:(x,p,r)=>'b + 1 ≥ 2 · '+qs(x)+', so b ≥ '+r});
/* join-only: a join walks down the taller tree's edge, costing about the difference of the heights */
nl('42·comp3.join',{cite:'the join-only technique',mk:()=>({h:pick([2,3,4,5,6])}),
  say:(p,x,nm)=>'a balanced tree of height '+nm+' is joined round a middle key with one of height '+p.h+'; give about how many levels the join walks down the taller one’s edge',
  f:(x,p)=>{ const H=wh(x); return H!==null&&H>p.h&&H<=500?Q(H-p.h):null; },
  w:(x,p)=>{ const H=wh(x); return H===null?[]:W_r42comp3(Q(H-p.h),[['the heights are added, as for a key added one at a time',H+p.h],['the whole taller tree is walked',H],['the shorter tree’s height is given',p.h]]); },
  ln:(x,p,r)=>qs(x)+' − '+p.h+' = '+r});
/* rank-and-select: seeking the k-th with s keys on the left, go right seeking the (k − s − 1)-th */
nl('42·comp3.select',{cite:'the rank-and-select technique',mk:()=>({s:pick([3,5,7,10,12,15,20])}),
  say:(p,x,nm)=>'a search for the '+nm+'-th smallest key is at a node whose left side holds '+p.s+' keys, so it goes right; give the place it seeks there',
  f:(x,p)=>{ const k=wh(x); return k!==null&&k>p.s+1&&k<=999?Q(k-p.s-1):null; },
  w:(x,p)=>{ const k=wh(x); return k===null?[]:W_r42comp3(Q(k-p.s-1),[['the node itself is not taken off',k-p.s],['the left side is not taken off',k-1],['the place is kept as it was',k]]); },
  ln:(x,p,r)=>qs(x)+' − '+p.s+' − 1 = '+r});
/* order-label: a new item between labels a and b takes their middle, (a + b) ÷ 2 */
nl('42·comp3.mid',{cite:'the order-label technique',mk:()=>({g:pick([2,4,6,8,10,16])}),
  say:(p,x,nm)=>'a new line goes between a line labelled '+nm+' and the next line, whose label is '+p.g+' more; give the new line’s label, the middle of the two',
  f:(x,p)=>{ const a=wh(x); return a!==null&&a>=1&&a<=900?Q(a+p.g/2):null; },
  w:(x,p)=>{ const a=wh(x); return a===null?[]:W_r42comp3(Q(a+p.g/2),[['half the gap alone is given',p.g/2],['the upper label is given',a+p.g],['the lower label is halved',qd(Q(a),Q(2))],['the lower label and the gap are added and not halved',a+p.g+1]]); },
  ln:(x,p,r)=>'('+qs(x)+' + '+qs(x)+' + '+p.g+') ÷ 2 = '+r});
/* order-label: about (log₂ n)² label moves an item on average */
nl('42·comp3.moves',{cite:'the order-label technique',mk:()=>({}),
  say:(p,x,nm)=>'an outline keeps '+nm+' lines with number labels, spreading only the smallest crowded range round a new line; give about how many label moves a line costs on average, the square of log₂ of the lines',
  f:x=>{ const n=wh(x); if(n===null||n<4) return null; const k=lg_r42comp3(n); return k?Q(k*k):null; },
  w:x=>{ const n=wh(x); if(n===null) return []; const k=lg_r42comp3(n); return k?W_r42comp3(Q(k*k),[['log₂ of the lines is not squared',k],['the whole list is relabelled each time',n<=999?n:null],['the levels are doubled, not squared',2*k],['one level too many is counted',(k+1)*(k+1)]]):[]; },
  ln:(x,p,r)=>'log₂ '+qs(x)+' = '+lg_r42comp3(wh(x))+': '+lg_r42comp3(wh(x))+'² = '+r});
/* path-tree: at most log₂ n light links on a route, so at most log₂ n + 1 pieces of heavy paths */
nl('42·comp3.pieces',{cite:'the path-tree technique',mk:()=>({}),
  say:(p,x,nm)=>'a fixed tree of '+nm+' nodes is cut into heavy paths, a link heavy when the node below holds more than half of its parent’s nodes; give the most pieces of heavy paths a route to the root can cross',
  f:x=>{ const n=wh(x); if(n===null||n<2) return null; const k=lg_r42comp3(n); return k?Q(k+1):null; },
  w:x=>{ const n=wh(x); if(n===null) return []; const k=lg_r42comp3(n); return k?W_r42comp3(Q(k+1),[['the light links are counted, not the pieces',k],['half the nodes are taken as the route',n/2],['the light links and pieces are both counted',2*k+1]]):[]; },
  ln:(x,p,r)=>'log₂ '+qs(x)+' + 1 = '+lg_r42comp3(wh(x))+' + 1 = '+r});
sd('42·comp3.counts','42·comp3','keys, heights and labels',()=>pick([pick([7,15,31,63,127,255]),pick([8,16,32,64,128]),pick([2,3,4,5]),pick([10,20,30,40,50])]));
