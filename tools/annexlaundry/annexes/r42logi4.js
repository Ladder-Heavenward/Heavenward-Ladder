/* 42·logi4 How Can One Cut in a Network Make a Choice? (routing: cuts as choices). Techniques: closed-set, two-label, pair-tree,
   merge-cut, cycle-breaker. No amount with a unit on the page (the pays and costs carry no currency, darkness is out of 10,
   capacities are bare), so no stations and no sources: number links only. Numbers only from the page: pays 23 in all, smallest
   cut 16, profit 23 − 16 = 7; darkness 9, 4, 8 out of 10, ink costs 10 less the darkness, a pair that differs 3, all ink
   1 + 6 + 2 = 9; five offices, ten pairs, four flow runs; any ranking or its reverse points at most half the arrows back.
   Other totals and counts are made-up cases.
   No link: the merge-cut technique merges dots round by round and its record depends on the drawn network, not one number;
   the cycle-breaker's smallest set has no fast method and its floor counts cycles on a drawing. */
//@nl
const W_r42logi4=(r,c)=>{ const o=[]; for(const [why,v0] of c){ const v=v0==null?null:typeof v0==='number'?(Number.isInteger(v0)?Q(v0):null):v0; if(!v||!(v.p>0)||v.q<1||v.q>12||v.p>999||(r&&qe(v,r))||o.some(z=>qe(z[1],v))) continue; o.push([why,v]); } return o.slice(0,3); };
/* closed-set: the best profit, all positive weights less the smallest cut */
const L_r42logi4_profit=(n,c)=>[['the smallest cut is taken as the profit',c],['the whole pay is taken as the profit',n],['the cut is added to the pay',n+c],['the cut is taken off twice, once for jobs left and once for tools',n-2*c]];
nl('42·logi4.profit',{cite:'the closed-set technique',mk:()=>({c:pick([5,8,10,12,16,20,25])}),
  say:(p,x,nm)=>'the jobs on offer pay '+nm+' in all, each needs its tools, and the network of jobs and tools has a smallest cut of '+p.c+'; give the best profit',
  f:(x,p)=>{ const n=wh(x); if(n===null||n<=p.c||n>999) return null; const r=Q(n-p.c); return W_r42logi4(r,L_r42logi4_profit(n,p.c)).length===3?r:null; },
  w:(x,p)=>{ const n=wh(x); return n===null?[]:W_r42logi4(Q(n-p.c),L_r42logi4_profit(n,p.c)); },
  ln:(x,p,r)=>'profit = '+qs(x)+' − '+p.c+' = '+r});
/* two-label: the label cost of labelling a row of k points all ink, each paying 10 less its darkness */
const L_r42logi4_ink=(k,d)=>[['the cost as paper is given, the darkness itself',d],['a pair cost of 3 is paid for every pair, though no labels differ',10*k-d+3*(k-1)],['10 is taken off once for the whole row',10-d],['the darkness is added to 10 for each point',10*k+d]];
nl('42·logi4.ink',{cite:'the two-label technique',mk:()=>({k:pick([2,3,4,5,6])}),
  say:(p,x,nm)=>'a row of '+p.k+' points of a scan has darkness adding to '+nm+', each point out of 10; labelled all ink, each point pays 10 less its darkness and no pair of neighbours differs; give the label cost',
  f:(x,p)=>{ const d=wh(x); if(d===null||d<1||d>=10*p.k) return null; const r=Q(10*p.k-d); return W_r42logi4(r,L_r42logi4_ink(p.k,d)).length===3?r:null; },
  w:(x,p)=>{ const d=wh(x); return d===null?[]:W_r42logi4(Q(10*p.k-d),L_r42logi4_ink(p.k,d)); },
  ln:(x,p,r)=>'10 × '+p.k+' − '+qs(x)+' = '+r});
/* pair-tree: n − 1 flow runs build the tree, so (n − 1)(n − 2)/2 of the pairs' runs are saved */
const L_r42logi4_saved=n=>[['every pair’s run is counted, none saved',n*(n-1)/2],['the tree’s own runs are given',n-1],['the pairs are counted both ways',n*(n-1)-(n-1)],['one run is taken for every office',n*(n-1)/2-n]];
nl('42·logi4.saved',{cite:'the pair-tree technique',mk:()=>({}),
  say:(p,x,nm)=>'a network of cables joins '+nm+' offices, and the smallest cut of every pair is wanted; give how many flow runs the pair tree saves against one run a pair',
  f:x=>{ const n=wh(x); if(n===null||n<4||n>45) return null; const r=Q((n-1)*(n-2)/2); return W_r42logi4(r,L_r42logi4_saved(n)).length===3?r:null; },
  w:x=>{ const n=wh(x); return n===null?[]:W_r42logi4(Q((n-1)*(n-2)/2),L_r42logi4_saved(n)); },
  ln:(x,p,r)=>qs(x)+' · ('+qs(x)+' − 1) ÷ 2 − ('+qs(x)+' − 1) = '+r});
/* cycle-breaker: a ranking or its reverse points at most half the arrows back */
const L_r42logi4_back=m=>[['half is rounded up',Math.ceil(m/2)],['one more than half is allowed, to break the last cycle',Math.floor(m/2)+1],['every arrow is taken to point back',m],['half is left as a share',Q(m,2)],['every arrow but one is taken to point back',m-1]];
nl('42·logi4.back',{cite:'the cycle-breaker technique',mk:()=>({}),
  say:(p,x,nm)=>'a one-way graph of tastings has '+nm+' arrows, and a ranking or its reverse points at most half of them backwards; give the most backward arrows the better of the two can have',
  f:x=>{ const m=wh(x); if(m===null||m<3||m>999) return null; const r=Q(Math.floor(m/2)); return W_r42logi4(r,L_r42logi4_back(m)).length===3?r:null; },
  w:x=>{ const m=wh(x); return m===null?[]:W_r42logi4(Q(Math.floor(m/2)),L_r42logi4_back(m)); },
  ln:(x,p,r)=>'⌊'+qs(x)+' ÷ 2⌋ = '+r});
sd('42·logi4.counts','42·logi4','pays, darkness totals and counts of offices and arrows',()=>pick([pick([5,6,7,8,10,12]),pick([15,18,20,23,25,30,40])]));
