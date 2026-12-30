/* 42·logi3 Which Few Nodes Can Reach a Whole Network? (supply chains: centres and reaching sets). Techniques: centre,
   farthest-first, reach, ends-up, kinds-of-reach. Numbers only from the page: a tree of ten shops whose longest paths have five
   roads, reach 3, centre {C, D} after two rounds of peeling; seven towns at kilometre marks 0 to 22, three stores, 35 ways to choose
   three of seven, farthest first 6 against a best of 5, d ≤ 2r; eight towns, no dot with more than 5 reached, ⌈8/5⌉ = 2;
   n/(Δ + 1) ≤ fewest ≤ n/2; linked reach 10 − 5 = 5; separate reaching sets ≤ 1 + 1 = 2. Other counts are made-up cases.
   No link: the ends-up technique picks dots on a drawn tree, and its count depends on the tree, not on one number. */
//@nl
const W_r42logi3=(r,c)=>{ const o=[]; for(const [why,v0] of c){ const v=v0==null?null:typeof v0==='number'?(Number.isInteger(v0)?Q(v0):null):v0; if(!v||!(v.p>0)||v.q<1||v.q>12||v.p>999||(r&&qe(v,r))||o.some(z=>qe(z[1],v))) continue; o.push([why,v]); } return o.slice(0,3); };
const B_r42logi3=(n,k)=>{ let c=1; for(let i=0;i<k;i++) c=c*(n-i)/(i+1); return Math.round(c); };
/* centre: a tree whose longest path has L roads has reach ⌈L/2⌉, its centre the middle of that path */
const L_r42logi3_reach=L=>[['the longest path itself is given',L],['the rounds of peeling are counted, not the farthest trip from the centre',Math.floor(L/2)],['half the longest path is left as a share',Q(L,2)],['the path is counted in dots, not roads',Math.ceil((L+1)/2)]];
nl('42·logi3.reach',{cite:'the centre technique',mk:()=>({}),
  say:(p,x,nm)=>'the longest paths of a tree have '+nm+' links each; give the reach of the tree, the farthest trip from a dot of its centre',
  f:x=>{ const L=wh(x); if(L===null||L<2||L>400) return null; const r=Q(Math.ceil(L/2)); return W_r42logi3(r,L_r42logi3_reach(L)).length===3?r:null; },
  w:x=>{ const L=wh(x); return L===null?[]:W_r42logi3(Q(Math.ceil(L/2)),L_r42logi3_reach(L)); },
  ln:(x,p,r)=>'reach = ⌈'+qs(x)+' ÷ 2⌉ = '+r});
/* farthest-first: trying every way to choose k depots among n towns, the count the rule avoids */
const L_r42logi3_ways=(n,k)=>[['the order of choosing is counted too',B_r42logi3(n,k)*[1,1,2,6,24][k]],['each depot is taken to have n choices on its own',n*k],['the first depot is taken as fixed',B_r42logi3(n-1,k-1)],['one depot fewer is chosen',B_r42logi3(n,k-1)]];
nl('42·logi3.ways',{cite:'the farthest-first technique',mk:()=>({k:pick([2,3,4])}),
  say:(p,x,nm)=>'a plan puts '+p.k+' depots among '+nm+' towns, at most one a town; give how many choices of towns there are to try, the count farthest first avoids',
  f:(x,p)=>{ const n=wh(x); if(n===null||n<p.k+2) return null; const r=Q(B_r42logi3(n,p.k)); return r.p<=999&&W_r42logi3(r,L_r42logi3_ways(n,p.k)).length===3?r:null; },
  w:(x,p)=>{ const n=wh(x); return n===null?[]:W_r42logi3(Q(B_r42logi3(n,p.k)),L_r42logi3_ways(n,p.k)); },
  ln:(x,p,r)=>'choose '+p.k+' of '+qs(x)+' = '+r});
/* reach: the floor n/(Δ + 1), rounded up */
const L_r42logi3_floor=(n,d)=>[['the dot itself is not counted among those it reaches',Math.ceil(n/d)],['the floor is rounded down',Math.floor(n/(d+1))],['the floor is left as a share',Q(n,d+1)],['the ceiling n ÷ 2 is given instead',Math.floor(n/2)]];
nl('42·logi3.floor',{cite:'the reach technique',mk:()=>({d:pick([2,3,4,5,6,7])}),
  say:(p,x,nm)=>'a graph has '+nm+' dots and no dot with more than '+p.d+' links; give the fewest dots any reaching set could have by the floor, a chosen dot reaching itself and its neighbours',
  f:(x,p)=>{ const n=wh(x); if(n===null||n<=p.d+1||n>400) return null; const r=Q(Math.ceil(n/(p.d+1))); return W_r42logi3(r,L_r42logi3_floor(n,p.d)).length===3?r:null; },
  w:(x,p)=>{ const n=wh(x); return n===null?[]:W_r42logi3(Q(Math.ceil(n/(p.d+1))),L_r42logi3_floor(n,p.d)); },
  ln:(x,p,r)=>'⌈'+qs(x)+' ÷ ('+p.d+' + 1)⌉ = '+r});
/* reach: the ceiling, one side of a spanning tree, at most ⌊n/2⌋ dots */
const L_r42logi3_ceil=n=>[['half is rounded up',Math.ceil(n/2)],['the links of the spanning tree are halved, not its dots',Math.floor((n-1)/2)],['every dot but one is chosen',n-1],['half the dots is left as a share',Q(n,2)],['every dot is chosen',n]];
nl('42·logi3.ceil',{cite:'the reach technique',mk:()=>({}),
  say:(p,x,nm)=>'a graph of '+nm+' dots has no lone dot; give the most dots its fewest reaching set can need, taking the smaller side of a spanning tree',
  f:x=>{ const n=wh(x); if(n===null||n<3||n>999) return null; const r=Q(Math.floor(n/2)); return W_r42logi3(r,L_r42logi3_ceil(n)).length===3?r:null; },
  w:x=>{ const n=wh(x); return n===null?[]:W_r42logi3(Q(Math.floor(n/2)),L_r42logi3_ceil(n)); },
  ln:(x,p,r)=>'⌊'+qs(x)+' ÷ 2⌋ = '+r});
/* kinds-of-reach: linked reach of a tree, its dots less its ends */
const L_r42logi3_linked=(n,k)=>[['the ends are chosen instead',k],['every dot is chosen',n],['one end is kept to start the chain',n-k+1],['the ends and their neighbours are both left out',n-2*k]];
nl('42·logi3.linked',{cite:'the kinds-of-reach technique',mk:()=>({k:pick([2,3,4,5,6])}),
  say:(p,x,nm)=>'a network of '+nm+' dots is a tree with '+p.k+' ends, so it is its own spanning tree; give the fewest dots of a linked reach, the chosen dots forming one piece',
  f:(x,p)=>{ const n=wh(x); if(n===null||n<p.k+2||n>999) return null; const r=Q(n-p.k); return W_r42logi3(r,L_r42logi3_linked(n,p.k)).length===3?r:null; },
  w:(x,p)=>{ const n=wh(x); return n===null?[]:W_r42logi3(Q(n-p.k),L_r42logi3_linked(n,p.k)); },
  ln:(x,p,r)=>qs(x)+' − '+p.k+' = '+r});
sd('42·logi3.counts','42·logi3','path lengths and counts of towns and dots',()=>pick([pick([3,4,5,6,7,8,9]),pick([7,8,10,12,15,20,24,30])]));
//@st
const OK_r42logi3=v=>!!v&&v.q>=1&&v.p>0&&Number.isFinite(v.p)&&(10*v.p)%v.q===0&&v.p>=v.q&&10*v.p<=9999*v.q;
const V_r42logi3=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!OK_r42logi3(v)||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
/* farthest-first: the longest trip of a farthest-first plan to the least the best plan's longest trip can be, d/2 */
const L_r42logi3_half=(x,k)=>[[qm(x,Q(2)),'the twice is put the wrong way round'],[x,'farthest first is taken to be the best'],[qd(x,Q(k)),'the trip is shared among the depots']];
T('42·logi3.half','42·logi3','kilometres','kilometres','the farthest-first technique',
  (q,c)=>{ const k=pk([3,4,5].filter(k=>{ const r=qd(q.v,Q(2)); return OK_r42logi3(r)&&V_r42logi3(r,L_r42logi3_half(q.v,k)).length===3; })); return k?{k}:null; },
  p=>'that is the longest trip from a town to its nearest depot when '+p.k+' depots are placed farthest first; no plan with '+p.k+' depots can have a longest trip under half of it: find the least the best plan’s longest trip can be, in kilometres',
  (p,x)=>qd(x,Q(2)),
  (p,x)=>V_r42logi3(qd(x,Q(2)),L_r42logi3_half(x,p.k)));
//@src
S('42·logi3.s_trip','42·logi3','kilometres','a farthest-first plan',()=>{ const n=pk([6,8,12,15,18,24,30,45]), w=pk(WHO); return {v:Q(n),story:w+' places depots along a valley road at '+AT()+', each next one in the town farthest from those chosen; the longest trip from a town to its nearest depot is '+n+' kilometres.'}; });
