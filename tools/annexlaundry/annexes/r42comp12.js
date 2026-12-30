/* 42·comp12 How Do You Breed Programs and Networks? (computing, rung 42). Techniques: branch-swap, genome-reading, fit-and-length,
   shared-neighbour, birth-stamp, shared-ring.
   Numbers from the page: a swap trades one subtree for another, so a child's size is the parent's less the branch taken out plus the
   branch put in; a grammar of four choices picked by the remainder on division by 4 (8 → e + e, 5 → e × e, 2 → x); misses 4 and 0,
   nodes 3 and 5, cost 1 or 3 a node (3x scores 7 at cost 1, x × x + 1 scores 15 at cost 3); parents ABCDEF and BDCAEF share 2 links
   and give 10 links in all, lists summing to 20; splitting a link switches it off and adds a node and two links; a ring of 8000 cells
   stepped by s reaches 8000 / gcd(s, 8000) cells (step 4: 2000). Other sizes, rings and costs are cases, said as cases.
   No units on the page: number links only. All techniques linked. */
//@nl
const W_r42comp12=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isInteger(v)?Q(v):null):v; if(!q||!(q.p>0)||!(q.q>=1)||q.q>12||q.p>999||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
const gcd_r42comp12=(a,b)=>b?gcd_r42comp12(b,a%b):a;
/* branch-swap: a child keeps its parent's tree less the branch swapped out, plus the branch swapped in */
nl('42·comp12.size',{cite:'the branch-swap technique',mk:()=>pick([{s:2,t:5},{s:3,t:1},{s:4,t:7},{s:5,t:2},{s:1,t:6},{s:6,t:3}]),
  say:(p,x,nm)=>'a program tree of '+nm+' nodes swaps a branch of '+p.s+' node'+(p.s===1?'':'s')+' for a branch of '+p.t+' node'+(p.t===1?'':'s')+' from the other parent; give the child’s size in nodes',
  f:(x,p)=>{ const n=wh(x); return n!==null&&n>p.s&&n<=900?Q(n-p.s+p.t):null; },
  w:(x,p)=>{ const n=wh(x); return n===null?[]:W_r42comp12(Q(n-p.s+p.t),[['the size is taken to stay as it was, as when two strings are cut at one gap',n],['the branch taken out is not taken off',n+p.t],['the branch put in is not counted',n-p.s],['the two branches are swapped the wrong way',n+p.s-p.t]]); },
  ln:(x,p,r)=>qs(x)+' − '+p.s+' + '+p.t+' = '+r});
/* genome-reading: each whole number picks the choice its remainder on division by the count of choices names, the first choice for 0 */
nl('42·comp12.read',{cite:'the genome-reading technique',mk:()=>({c:pick([3,4,4,5,6])}),
  say:(p,x,nm)=>'a grammar has '+p.c+' choices for its placeholder, numbered 1 to '+p.c+', and a gene reading '+nm+' picks the one whose place is its remainder on division by '+p.c+', remainder 0 picking choice 1; give the number of the choice it picks',
  f:(x,p)=>{ const n=wh(x); return n!==null&&n>=1&&n<=999?Q(n%p.c+1):null; },
  w:(x,p)=>{ const n=wh(x); return n===null?[]:W_r42comp12(Q(n%p.c+1),[['the remainder itself is taken as the choice’s number',n%p.c],['the whole part of the division is used, not the remainder',Math.floor(n/p.c)+1],['the remainder is taken on division by one more than the choices',n%(p.c+1)+1],['the remainder is counted from the end of the list',p.c-n%p.c]]); },
  ln:(x,p,r)=>qs(x)+' = '+Math.floor(wh(x)/p.c)+' · '+p.c+' + '+(wh(x)%p.c)+': choice '+r});
/* fit-and-length: score = squared misses + cost a node × nodes */
nl('42·comp12.score',{cite:'the fit-and-length technique',mk:()=>pick([{n:3,c:1},{n:5,c:1},{n:3,c:3},{n:5,c:3},{n:7,c:2},{n:1,c:2}]),
  say:(p,x,nm)=>'a formula tree of '+p.n+' node'+(p.n===1?'':'s')+' leaves squared misses summing to '+nm+' on the readings, and each node costs '+p.c+'; give its score, the lower the better',
  f:(x,p)=>x.p>0&&x.q<=12&&x.p<=900?qa(x,Q(p.n*p.c)):null,
  w:(x,p)=>W_r42comp12(qa(x,Q(p.n*p.c)),[['the length is left out, as if the least miss were best',x],['each node is charged 1, not '+p.c,p.c===1?null:qa(x,Q(p.n))],['the cost is taken once, not for each node',qa(x,Q(p.c))],['the misses are also multiplied by the cost',qm(qa(x,Q(p.n)),Q(p.c))]]),
  ln:(x,p,r)=>qs(x)+' + '+p.c+' · '+p.n+' = '+r});
/* shared-neighbour: two rounds of n towns have n links each; s of them shared, so 2n − s links in the lists, each listed from both ends */
nl('42·comp12.links',{cite:'the shared-neighbour technique',mk:()=>({s:pick([1,2,2,3,4])}),
  say:(p,x,nm)=>'two parent rounds pass through the same '+nm+' towns, read as loops, and '+p.s+' of their links are in both; give how many different links the neighbour lists hold',
  f:(x,p)=>{ const n=wh(x); return n!==null&&n>=Math.max(4,p.s+1)&&n<=200?Q(2*n-p.s):null; },
  w:(x,p)=>{ const n=wh(x); return n===null?[]:W_r42comp12(Q(2*n-p.s),[['the shared links are counted twice',2*n],['one parent’s links are counted',n],['each link is counted from both its ends, as the lists’ lengths add up',4*n-2*p.s],['a round is read as a line, not a loop',2*(n-1)-p.s]]); },
  ln:(x,p,r)=>'2 · '+qs(x)+' − '+p.s+' = '+r});
/* birth-stamp: a node split switches one link off and adds two new link genes */
nl('42·comp12.split',{cite:'the birth-stamp technique',mk:()=>({k:pick([1,2,3])}),
  say:(p,x,nm)=>'a network is a list of '+nm+' link genes, and '+(p.k===1?'one link is':p.k+' links are')+' split through a new node, the old link switched off and kept; give how many link genes the list holds then',
  f:(x,p)=>{ const n=wh(x); return n!==null&&n>=p.k&&n<=900?Q(n+2*p.k):null; },
  w:(x,p)=>{ const n=wh(x); return n===null?[]:W_r42comp12(Q(n+2*p.k),[['the switched-off link is taken out of the list',n+p.k],['the new node is counted as a gene too',n+3*p.k],['one new link is counted for each split',n+p.k+1],['the splits are taken to add one link in all',n+2]]); },
  ln:(x,p,r)=>qs(x)+' + 2 · '+p.k+' = '+r});
/* shared-ring: a program stepping by s round a ring of m cells reaches m / gcd(s, m) of them before it repeats */
nl('42·comp12.ring',{cite:'the shared-ring technique',mk:()=>({m:pick([8000,8000,120,360,240,100])}),
  say:(p,x,nm)=>'a memory is a ring of '+p.m.toLocaleString('en-US')+' cells, and a program stamps every '+nm+' cells, going round and round; give how many different cells it reaches before it repeats',
  f:(x,p)=>{ const s=wh(x); if(s===null||s<2||s>=p.m) return null; const r=p.m/gcd_r42comp12(s,p.m); return r<=999?Q(r):null; },
  w:(x,p)=>{ const s=wh(x); if(s===null) return []; const g=gcd_r42comp12(s,p.m); return W_r42comp12(Q(p.m/g),[['the shared factor is given, not the cells',g],['the ring is divided by the step, not by the shared factor',Q(p.m,s)],['the cells it misses between stamps are counted',p.m/g*(g-1)],['every cell is taken to be reached',p.m<=999?p.m:null]]); },
  ln:(x,p,r)=>'gcd('+qs(x)+', '+p.m+') = '+gcd_r42comp12(wh(x),p.m)+': '+p.m+' ÷ '+gcd_r42comp12(wh(x),p.m)+' = '+r});
sd('42·comp12.counts','42·comp12','tree sizes, genes, steps and towns',()=>pick([pick([9,12,15,20,25]),pick([40,64,80,100,200]),pick([6,7,8,10]),pick([7,8,5,2,6])]));
