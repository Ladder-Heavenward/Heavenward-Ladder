/* 42·math2 How Are Special Graphs Built and Recognised? (graphs). Techniques: link-graph, side-and-flip, product, symmetry,
   outward-tree, shared-friend, stretch-count, umbrella. No amount with a unit on the page, so no stations and no sources: number
   links on the counts the page works with. Numbers only from the page: a road {u, w} meets d(u) − 1 + d(w) − 1 others; links at
   a pair d + d′ (side-step), d d′ (both-step), (d + 1)(d′ + 1) − 1 (king-step); distances add (side-step) or take the larger
   (king-step); the cube 8 × 3! = 48, each corner kept by 48 / 8 = 6; 1 + d + d(d − 1) + … dots, 10 for degree 3 within two;
   triangles sharing one dot; lockers in three rows of three, counts (9, 4, 1, 2), stretches 4, 1, −2 with f = g = 4;
   five safe pairs per two signals on the pentagon.
   No link: the side-and-flip technique asks whether four dots carry a path of three links, a yes or no, not a count. */
//@nl
const W_r42math2=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isInteger(v)?Q(v):null):v; if(!q||!(q.p>0)||!(q.q>=1)||q.q>12||q.p>999||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
const Z_r42math2=(r,c)=>r&&r.p>0&&r.q>=1&&r.q<=12&&r.p<=999&&W_r42math2(r,c).length===3?r:null;
/* link-graph: a road with junctions of d(u) and d(w) roads meets d(u) − 1 + d(w) − 1 other roads */
const C_r42math2lg=(a,b)=>[['the road itself is counted at both ends',a+b],['the road itself is counted at one end',a+b-1],['the roads at the two ends are multiplied',a*b],['only the roads at one end are counted',a-1]];
nl('42·math2.meets',{cite:'the link-graph technique',mk:()=>({b:pick([2,3,4,5,6])}),
  say:(p,x,nm)=>'a road runs between a junction of '+nm+' roads and a junction of '+p.b+' roads, counting itself at each; give how many other roads it meets, the links at its dot in the link graph',
  f:(x,p)=>{ const a=wh(x); return a!==null&&a>=2&&a<=300?Z_r42math2(Q(a+p.b-2),C_r42math2lg(a,p.b)):null; },
  w:(x,p)=>W_r42math2(Q(wh(x)+p.b-2),C_r42math2lg(wh(x),p.b)),
  ln:(x,p,r)=>'('+qs(x)+' − 1) + ('+p.b+' − 1) = '+r});
/* product: links at a pair (u, u′) from the factors, by the rule for joining pairs */
const R_r42math2={side:(a,b)=>a+b,both:(a,b)=>a*b,king:(a,b)=>(a+1)*(b+1)-1};
const N_r42math2={side:'side-step',both:'both-step',king:'king-step'};
nl('42·math2.links',{cite:'the product technique',mk:()=>({r:pick(['side','both','king']),b:pick([2,3,4,7])}),
  say:(p,x,nm)=>'in a '+N_r42math2[p.r]+' product of two graphs, a dot u has '+nm+' links in the first and u′ has '+p.b+' in the second; give how many links the pair (u, u′) has',
  f:(x,p)=>{ const a=wh(x); return a!==null&&a>=1&&a<=200?Z_r42math2(Q(R_r42math2[p.r](a,p.b)),Object.keys(R_r42math2).filter(k=>k!==p.r).map(k=>['the '+N_r42math2[k]+' rule is used',R_r42math2[k](a,p.b)]).concat([['the links are taken as the larger of the two',Math.max(a,p.b)]])):null; },
  w:(x,p)=>{ const a=wh(x); return W_r42math2(Q(R_r42math2[p.r](a,p.b)),Object.keys(R_r42math2).filter(k=>k!==p.r).map(k=>['the '+N_r42math2[k]+' rule is used',R_r42math2[k](a,p.b)]).concat([['the links are taken as the larger of the two',Math.max(a,p.b)]])); },
  ln:(x,p,r)=>p.r==='side'?'d + d′ = '+qs(x)+' + '+p.b+' = '+r:p.r==='both'?'d · d′ = '+qs(x)+' · '+p.b+' = '+r:'(d + 1)(d′ + 1) − 1 = ('+qs(x)+' + 1)('+p.b+' + 1) − 1 = '+r});
/* product: distances add under the side-step, take the larger under the king-step */
nl('42·math2.dist',{cite:'the product technique',mk:()=>({r:pick(['side','king']),b:pick([1,2,3,4,5,6,7])}),
  say:(p,x,nm)=>'in a '+N_r42math2[p.r]+' product two pairs lie '+nm+' links apart in the first places and '+p.b+' in the second; give their distance in the product',
  f:(x,p)=>{ const a=wh(x); if(a===null||a<1||a>300||a===p.b) return null; const r=p.r==='side'?a+p.b:Math.max(a,p.b); return Z_r42math2(Q(r),[['the '+(p.r==='side'?'king-step':'side-step')+' rule is used',p.r==='side'?Math.max(a,p.b):a+p.b],['the smaller distance is taken',Math.min(a,p.b)],['the distances are multiplied',a*p.b],['the difference of the distances is taken',Math.abs(a-p.b)]]); },
  w:(x,p)=>{ const a=wh(x); return W_r42math2(Q(p.r==='side'?a+p.b:Math.max(a,p.b)),[['the '+(p.r==='side'?'king-step':'side-step')+' rule is used',p.r==='side'?Math.max(a,p.b):a+p.b],['the smaller distance is taken',Math.min(a,p.b)],['the distances are multiplied',a*p.b],['the difference of the distances is taken',Math.abs(a-p.b)]]); },
  ln:(x,p,r)=>p.r==='side'?'side-steps add: '+qs(x)+' + '+p.b+' = '+r:'king-steps take the larger of '+qs(x)+' and '+p.b+': '+r});
/* symmetry: place one dot anywhere, then its d neighbours in any order, the rest forced: n · d! */
const F_r42math2=[1,1,2,6,24];
const C_r42math2sy=(n,d)=>[['the neighbours are taken to have one way each',n],['the neighbours are counted, not their orders',n*d],['the first dot is taken to stay put',F_r42math2[d]],['every shuffle of the dots is counted',n<=6?[1,1,2,6,24,120,720][n]:null]];
nl('42·math2.place',{cite:'the symmetry technique',mk:()=>({d:pick([2,3])}),
  say:(p,x,nm)=>'a graph of '+nm+' dots sends any dot to any dot, each dot has '+p.d+' links, and once one dot and its neighbours are placed every other dot is forced; give how many symmetries it has',
  f:(x,p)=>{ const n=wh(x); return n!==null&&n>=p.d+2&&n<=150?Z_r42math2(Q(n*F_r42math2[p.d]),C_r42math2sy(n,p.d)):null; },
  w:(x,p)=>W_r42math2(Q(wh(x)*F_r42math2[p.d]),C_r42math2sy(wh(x),p.d)),
  ln:(x,p,r)=>qs(x)+' × '+p.d+'! = '+qs(x)+' × '+F_r42math2[p.d]+' = '+r});
/* outward-tree: at most 1 + d + d(d − 1) + … + d(d − 1)^(k − 1) dots within k links, d links at each */
const O_r42math2=(d,k)=>{ let s=1,t=d; for(let i=0;i<k;i++){ s+=t; t*=(d-1); } return s; };
const C_r42math2ot=(d,k)=>{ let s=1,t=d; for(let i=0;i<k;i++){ s+=t; t*=d; } return [['each dot is taken to branch d ways at every level, the link back counted',s],['the starting dot is left out',O_r42math2(d,k)-1],['only the last level is counted',d*Math.pow(d-1,k-1)],['the bound for one hop fewer is used',k>1?O_r42math2(d,k-1):null],['each level is taken to add d dots',1+d*k]]; };
nl('42·math2.reach',{cite:'the outward-tree technique',mk:()=>({k:pick([2,2,3])}),
  say:(p,x,nm)=>'computers each have '+nm+' sockets, so at most that many cables, and any message must reach any computer in at most '+p.k+' hops; give the most computers the network can hold',
  f:(x,p)=>{ const d=wh(x); return d!==null&&d>=3&&d<=31?Z_r42math2(Q(O_r42math2(d,p.k)),C_r42math2ot(d,p.k)):null; },
  w:(x,p)=>W_r42math2(Q(O_r42math2(wh(x),p.k)),C_r42math2ot(wh(x),p.k)),
  ln:(x,p,r)=>{ const d=wh(x); return p.k===2?'1 + '+d+' + '+d+' · '+(d-1)+' = '+r:'1 + '+d+' + '+d+' · '+(d-1)+' + '+d+' · '+(d-1)+'² = '+r; }});
/* shared-friend: every two dots share exactly one friend only in triangles sharing one dot: t triangles have 2t + 1 dots */
const C_r42math2sf=t=>[['the corners of the triangles are counted without sharing the leader',3*t],['the leader is left out',2*t],['the links are counted, not the dots',3*t+1],['each triangle is taken to add one dot',t+1]];
nl('42·math2.camp',{cite:'the shared-friend technique',mk:()=>({}),
  say:(p,x,nm)=>'at a camp every two campers have exactly one friend in common, so the friendship graph is triangles all sharing one leader; it has '+nm+' triangles: give how many people are at the camp',
  f:x=>{ const t=wh(x); return t!==null&&t>=2&&t<=400?Z_r42math2(Q(2*t+1),C_r42math2sf(t)):null; },
  w:x=>W_r42math2(Q(2*wh(x)+1),C_r42math2sf(wh(x))),
  ln:(x,p,r)=>'the leader and two campers a triangle: 1 + 2 · '+qs(x)+' = '+r});
/* stretch-count: m rows of m lockers joined along rows and columns, counts (m², 2(m − 1), m − 2, 2); the stretch −2 appears (m − 1)² times */
const C_r42math2st=m=>[['how often the other stretch appears is given',2*(m-1)],['every dot is counted',m*m],['the dots less one are given, both stretches together',m*m-1],['the rows less one are given, not squared',m-1]];
nl('42·math2.lockers',{cite:'the stretch-count technique',mk:()=>({}),
  say:(p,x,nm)=>'lockers stand in '+nm+' rows of as many, two joined when they share a row or a column; besides the stretch for the links at each dot, its links grid has two other stretches, two fewer than the rows and −2; give how often −2 appears',
  f:x=>{ const m=wh(x); return m!==null&&m>=3&&m<=31?Z_r42math2(Q((m-1)*(m-1)),C_r42math2st(m)):null; },
  w:x=>W_r42math2(Q((wh(x)-1)*(wh(x)-1)),C_r42math2st(wh(x))),
  ln:(x,p,r)=>{ const m=wh(x); return 'f + g = '+(m*m-1)+', '+(2*(m-1))+' + '+(m-2)+'f − 2g = 0: g = ('+m+' − 1)² = '+r; }});
/* umbrella: on the pentagon two signals carry five safe pairs, so n signals taken two at a time, an odd last one alone with its two safe symbols, carry 5^⌊n/2⌋, times 2 when n is odd */
const U_r42math2=n=>Math.pow(5,Math.floor(n/2))*(n%2?2:1);
const C_r42math2um=n=>[['two safe symbols a signal are taken',Math.pow(2,n)],['five safe symbols a signal are taken',Math.pow(5,n)],['five safe messages are added for each pair, not multiplied',5*Math.floor(n/2)+(n%2?2:0)],['the last signal is taken to carry five on its own',n%2?Math.pow(5,Math.floor(n/2)+1):null],['the signals are paired one time too many',Math.pow(5,Math.floor(n/2)+1)*(n%2?2:1)]];
nl('42·math2.safe',{cite:'the umbrella technique',mk:()=>({}),
  say:(p,x,nm)=>'five lamp colours in a ring can each be mistaken only for a neighbour, and two signals in a row carry five pairs no two of which can be mistaken; give how many safe messages of '+nm+' signals this builds, taking the signals two at a time and any last one alone with its two safe colours',
  f:x=>{ const n=wh(x); return n!==null&&n>=1&&n<=8?Z_r42math2(Q(U_r42math2(n)),C_r42math2um(n)):null; },
  w:x=>W_r42math2(Q(U_r42math2(wh(x))),C_r42math2um(wh(x))),
  ln:(x,p,r)=>{ const n=wh(x); return '5^'+Math.floor(n/2)+(n%2?' × 2':'')+' = '+r; }});
sd('42·math2.counts','42·math2','counts of roads, sockets, rows and signals',()=>pick([1,2,3,4,5,6,7,8,10,12]));
