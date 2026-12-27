/* 2·bio3 How Do You Find Which Part Does the Job? (genetics and DNA, rung 2: whole numbers only). Techniques: take-away, filter,
   swap, rescue, stamp, knock-out, hybrid-selection, two-half, blot, entry-order. No amount with a unit on the page, so no
   stations and no sources: number links only, on the counts the page works with (four candidates in the broth, a grid of two
   kinds of plant by two gardens, spots on stamped copies).
   No link: filter, hybrid-selection and two-half work on ifs and ands; rescue and knock-out sort into classes and common members
   whose number cannot be had from a count alone; blot reads a fixed grid of five rows; entry-order fixes an order round a ring;
   counting every pair of lines waits for rung 4's counting. */
//@nl
/* take-away: every candidate but the carrier is taken away in turn, and its loss leaves the effect standing */
nl('2·bio3.away',{cite:'the take-away technique',mk:()=>({}),
  say:(p,x,nm)=>'a broth holds '+nm+' kinds of molecule that could carry an effect, and one of them does; each kind is destroyed in a fresh portion of its own; give how many portions still show the effect',
  f:x=>{ const n=wh(x); return n&&n>=3&&n<=20?Q(n-1):null; },
  w:x=>[['the carrier’s own portion is counted with them',x],['only the carrier’s portion is counted',Q(1)],['an untouched portion is counted as well',Q(x.p+1)]],
  ln:(x,p,r)=>'every portion but the carrier’s: '+qs(x)+' − 1 = '+r});
/* swap: each kind of plant in each garden, the cells of a product grid (2i8) */
nl('2·bio3.swap',{cite:'the swap technique',mk:()=>({k:pick([2,3,4])}),
  say:(p,x,nm)=>'pieces of '+nm+' kinds of a plant, each kind split so its pieces share one inheritance, are grown so that every kind is in each of '+p.k+' gardens; give how many plantings the grid holds',
  f:(x,p)=>{ const n=wh(x); if(!n||n<2||n>12) return null; const r=n*p.k, v=[n+p.k,n,n*n]; return v.includes(r)||new Set(v).size<3?null:Q(r); },
  w:(x,p)=>[['the kinds and the gardens are added',Q(x.p+p.k)],['each kind is grown in one garden only',x],['a garden is counted for every kind of plant',Q(x.p*x.p)]],
  ln:(x,p,r)=>'kinds × gardens = '+qs(x)+' × '+p.k+' = '+r});
/* stamp: spots on the full copy less spots on the lacking copy are the mutants */
nl('2·bio3.stamp',{cite:'the stamp technique',mk:()=>({k:pick([1,2,3,4,5,6,8])}),
  say:(p,x,nm)=>'one pad stamps a dish onto a full copy, where colonies grow at '+nm+' spots, and onto a copy lacking one food, where '+p.k+' of those spots grow; give how many spots hold mutants that cannot make that food',
  f:(x,p)=>{ const n=wh(x); return n&&n>p.k&&n<=60&&n-p.k!==p.k?Q(n-p.k):null; },
  w:(x,p)=>[['the spots on the lacking copy are counted',Q(p.k)],['every spot on the full copy is counted',x],['the spots on the two copies are added',Q(x.p+p.k)]],
  ln:(x,p,r)=>'f less l: '+qs(x)+' − '+p.k+' = '+r});
sd('2·bio3.counts','2·bio3','candidates, kinds and spots',()=>pick([3,4,4,5,6,8,10,12,20]));
