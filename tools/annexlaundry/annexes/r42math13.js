/* 42·math13 When Does Taking the Best Next Step Win? (combinatorics). Techniques: exchange, greed-exchange, two-books, tree-split,
   diminishing-returns. No amount with a unit on the page, so no stations and no sources: number links on the counts the page
   works with. Numbers only from the page: a loop-free set of k links on n dots leaves n − k pieces; a shortest swap path through
   two links of the set swaps in three (Mike, Terry, Jean); k spanning trees on n towns need k(n − 1) roads, six roads on four
   towns hold two; after one greedy pick the gap is at most (1 − 1/k) of the gap.
   No link: the greed-exchange technique says whether greed is right for every choice of values, a yes or no about a family of
   sets, not a count; its failing-pair values (1 plus a little) are not one exact amount. */
//@nl
const W_r42math13=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isInteger(v)?Q(v):null):v; if(!q||!(q.p>0)||!(q.q>=1)||q.q>12||q.p>999||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
const Z_r42math13=(r,c)=>r&&r.p>0&&r.q>=1&&r.q<=12&&r.p<=999&&W_r42math13(r,c).length===3?r:null;
/* exchange: a loop-free set of k links on n dots splits the dots into n − k pieces */
const C_r42math13ex=(n,k)=>[['the links are counted, not the pieces',k],['one piece too few is counted, as if the links closed a loop',n-k-1],['the links are added to the dots',n+k],['each link is taken to make a piece of its own',k+1]];
nl('42·math13.pieces',{cite:'the exchange technique',mk:()=>({k:pick([1,2,3,4,5])}),
  say:(p,x,nm)=>'water pipes may be laid between '+nm+' farms, and a set of '+p.k+' '+(p.k===1?'pipe':'pipes')+' closes no loop; give how many pieces the farms fall into',
  f:(x,p)=>{ const n=wh(x); return n!==null&&n>p.k+1&&n<=300?Z_r42math13(Q(n-p.k),C_r42math13ex(n,p.k)):null; },
  w:(x,p)=>W_r42math13(Q(wh(x)-p.k),C_r42math13ex(wh(x),p.k)),
  ln:(x,p,r)=>'n − k = '+qs(x)+' − '+p.k+' = '+r});
/* two-books: a shortest swap path from a start to an end alternates outside and inside links, so it swaps in one more than it swaps out */
const C_r42math13tb=j=>[['the links already in the set are counted, not those swapped in',j],['every link along the path is counted',2*j+1],['the path is taken to add only its start',1],['the set is taken to grow by two links for each it passes',2*j]];
nl('42·math13.swap',{cite:'the two-books technique',mk:()=>({}),
  say:(p,x,nm)=>'a shortest path of swaps runs from a start to an end through '+nm+' links already in the set; give how many links along it are swapped in',
  f:x=>{ const j=wh(x); return j!==null&&j>=2&&j<=200?Z_r42math13(Q(j+1),C_r42math13tb(j)):null; },
  w:x=>W_r42math13(Q(wh(x)+1),C_r42math13tb(wh(x))),
  ln:(x,p,r)=>'outside links = inside links + 1 = '+qs(x)+' + 1 = '+r});
/* tree-split: k spanning trees on n towns, no road shared, need k(n − 1) roads */
const C_r42math13ts=(n,k)=>[['each tree is taken to have as many roads as towns',k*n],['one tree is counted',n-1],['every pair of towns is counted',n*(n-1)/2],['the trees are taken to have one road fewer each than towns less one',k*(n-2)]];
nl('42·math13.roads',{cite:'the tree-split technique',mk:()=>({k:pick([2,3,4])}),
  say:(p,x,nm)=>'the roads among '+nm+' towns are to hold '+p.k+' networks, each reaching every town with no loop and no road shared; give the fewest roads that takes',
  f:(x,p)=>{ const n=wh(x); return n!==null&&n>=3&&n<=200?Z_r42math13(Q(p.k*(n-1)),C_r42math13ts(n,p.k)):null; },
  w:(x,p)=>W_r42math13(Q(p.k*(wh(x)-1)),C_r42math13ts(wh(x),p.k)),
  ln:(x,p,r)=>'k(n − 1) = '+p.k+' · ('+qs(x)+' − 1) = '+r});
/* tree-split: a road between every pair of n towns, n(n − 1)/2 roads, holds at most the whole part of n/2 separate trees */
const C_r42math13mo=n=>[['the roads are divided by the towns, not by one fewer than the towns',Math.floor((n-1)/2)],['the roads are counted, not the trees',n*(n-1)/2],['one tree a town is taken',n],['the roads of one tree are counted',n-1]];
nl('42·math13.most',{cite:'the tree-split technique',mk:()=>({}),
  say:(p,x,nm)=>'a road joins every pair of '+nm+' towns; each network reaching every town with no loop needs one road fewer than towns, so give the most such networks, sharing no road, that the count of roads allows',
  f:x=>{ const n=wh(x); return n!==null&&n>=4&&n<=44?Z_r42math13(Q(Math.floor(n/2)),C_r42math13mo(n)):null; },
  w:x=>W_r42math13(Q(Math.floor(wh(x)/2)),C_r42math13mo(wh(x))),
  ln:(x,p,r)=>{ const n=wh(x); return n+' · '+(n-1)+' ÷ 2 roads ÷ '+(n-1)+' a tree = '+n+'/2, whole part '+r; }});
/* diminishing-returns: one greedy pick of k leaves at most (1 − 1/k) of the gap to the best */
const C_r42math13dr=(x,k)=>[['the share gained is taken as the gap left',qm(x,Q(1,k))],['one field is taken off per pick',x.q===1&&x.p>1?Q(x.p-1):null],['the share left after all '+k+' picks is used after one',k===2?qm(x,Q(1,4)):k===3?qm(x,Q(8,27)):null],['the gap is taken to close by half each pick',qm(x,Q(1,2))]];
nl('42·math13.gap',{cite:'the diminishing-returns technique',mk:()=>({k:pick([2,3,4,5,6])}),
  say:(p,x,nm)=>'a score that never falls and gives diminishing returns stands '+nm+' below the best score with '+p.k+' members; give the most the gap can be after one more greedy pick',
  f:(x,p)=>x&&x.p>0&&x.p<=600?Z_r42math13(qm(x,Q(p.k-1,p.k)),C_r42math13dr(x,p.k)):null,
  w:(x,p)=>W_r42math13(qm(x,Q(p.k-1,p.k)),C_r42math13dr(x,p.k)),
  ln:(x,p,r)=>'(1 − 1/'+p.k+') · '+qs(x)+' = '+r});
sd('42·math13.counts','42·math13','counts of farms, towns, links and gaps',()=>pick([2,3,4,5,6,7,8,9,10,12,16,20,30]));
