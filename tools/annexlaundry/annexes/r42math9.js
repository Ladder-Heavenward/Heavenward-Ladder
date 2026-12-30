/* 42·math9 How Few Colours Will Do? (mathematics, rung 42). Techniques: link-colouring, first-fit, gap-labelling, list, pointing,
   shrink-and-remove, faces-to-flow, cut-evenness.
   No amount with a unit on the page, so no stations and no sources: number links on the counts the page works with.
   Numbers only from the page: 8 pupils play every pair once in 7 rounds of 4 games; first fit never needs more than Δ + 1 colours; a
   gap labelling by first fit has span at most Δ² + 2Δ; a row of four takes k(k − 1)³ colourings and a ring of n takes
   (k − 1) to the n plus (−1) to the n times (k − 1), 18 for a ring of four with three paints; three links at every dot, one of each
   colour.
   No link: the list technique and the pointing technique decide whether a colouring exists, with no count to carry; the
   faces-to-flow technique turns colours into numbers on borders one by one. */
//@nl
const W_r42math9=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isInteger(v)?Q(v):null):v; if(!q||!(q.p>0)||!(q.q>=1)||q.q>12||q.p>999||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
const RING_r42math9=(k,n)=>Math.pow(k-1,n)+(n%2?-1:1)*(k-1);
/* link-colouring: every pair joined; n − 1 rounds for even n (Δ colours), n for odd n (one more) */
nl('42·math9.rounds',{cite:'the link-colouring technique',mk:()=>({}),
  say:(p,x,nm)=>'a round robin among '+nm+' players is a link colouring of the graph with every pair joined, each colour a round in which nobody plays twice; give the fewest rounds',
  f:x=>{ const n=wh(x); return n!==null&&n>=3&&n<=999?Q(n%2?n:n-1):null; },
  w:x=>{ const n=wh(x); return W_r42math9(Q(n%2?n:n-1),[[n%2?'the busiest dot’s links are taken as enough, as on a two-sided graph':'one round is counted for each player',n%2?n-1:n],['the games in one round are counted',Math.floor(n/2)],['every game is given a round of its own',n*(n-1)/2],['one round too many is counted for a spare',n%2?n+1:n+1]]); },
  ln:(x,p,r)=>qs(x)+(wh(x)%2?' is odd: Δ + 1 = ':' is even: Δ = ')+r});
/* first-fit: at most Δ earlier neighbours, so never more than Δ + 1 colours */
nl('42·math9.ff',{cite:'the first-fit technique',mk:()=>({}),
  say:(p,x,nm)=>'first fit colours a graph whose busiest dot has '+nm+' links, giving each dot in turn the least colour its earlier neighbours do not use; give the most colours it can need, whatever the order',
  f:x=>{ const d=wh(x); return d!==null&&d>=1&&d<=998?Q(d+1):null; },
  w:x=>{ const d=wh(x); return W_r42math9(Q(d+1),[['the dot itself is forgotten',d],['each neighbour is taken to rule out two colours',2*d+1],['every dot two links away is counted too',d*d+1],['the colours are taken as one for each link at the dot, twice over',2*d],['one spare colour too many is kept',d+2]]); },
  ln:(x,p,r)=>'Δ + 1 = '+qs(x)+' + 1 = '+r});
/* gap-labelling: each neighbour rules out three numbers and each dot two away one, span at most Δ² + 2Δ */
nl('42·math9.gap',{cite:'the gap-labelling technique',mk:()=>({}),
  say:(p,x,nm)=>'first fit gives a gap labelling of a graph whose busiest dot has '+nm+' links; each labelled neighbour rules out at most three numbers and each labelled dot two links away one: give the bound on the span',
  f:x=>{ const d=wh(x); return d!==null&&d>=2&&d<=30?Q(d*d+2*d):null; },
  w:x=>{ const d=wh(x); return W_r42math9(Q(d*d+2*d),[['the lower bound Δ + 1 is given',d+1],['only the neighbours are counted',3*d],['the dots two away are counted as Δ for each neighbour',d*d+3*d],['each neighbour is taken to rule out only two numbers',d*d+d]]); },
  ln:(x,p,r)=>'Δ² + 2Δ = '+qs(x)+'² + 2 · '+qs(x)+' = '+r});
/* shrink-and-remove: a ring of n dots has (k − 1)^n + (−1)^n (k − 1) colourings from k colours */
nl('42·math9.ring',{cite:'the shrink-and-remove technique',mk:()=>({n:pick([3,4,5,6])}),
  say:(p,x,nm)=>'a ring of '+p.n+' dots, each joined to the two beside it, is coloured from '+nm+' colours with joined dots different; by removing one link and shrinking it, give the number of colourings',
  f:(x,p)=>{ const k=wh(x); if(k===null||k<2) return null; const r=RING_r42math9(k,p.n); return r>0&&r<=999?Q(r):null; },
  w:(x,p)=>{ const k=wh(x); return W_r42math9(Q(RING_r42math9(k,p.n)),[['the row count is given, the ring not closed',k*Math.pow(k-1,p.n-1)],['the shrunk count is added, not taken away',k*Math.pow(k-1,p.n-1)+RING_r42math9(k,p.n-1)],['the sign of the correction is turned',Math.pow(k-1,p.n)-(p.n%2?-1:1)*(k-1)],['joined dots are allowed the same colour',Math.pow(k,p.n)],['the correction is forgotten',Math.pow(k-1,p.n)]]); },
  ln:(x,p,r)=>'('+qs(x)+' − 1)'+'⁰¹²³⁴⁵⁶⁷⁸⁹'[p.n]+' '+(p.n%2?'−':'+')+' ('+qs(x)+' − 1) = '+r});
/* shrink-and-remove: a tree of n dots, removing links down to none, has k(k − 1)^(n − 1) colourings */
nl('42·math9.tree',{cite:'the shrink-and-remove technique',mk:()=>({n:pick([3,4,5])}),
  say:(p,x,nm)=>'a tree of '+p.n+' dots is coloured from '+nm+' colours with joined dots different; any colour for one dot, then any but its neighbour’s for each next one: give the number of colourings',
  f:(x,p)=>{ const k=wh(x); if(k===null||k<2) return null; const r=k*Math.pow(k-1,p.n-1); return r<=999?Q(r):null; },
  w:(x,p)=>{ const k=wh(x); return W_r42math9(Q(k*Math.pow(k-1,p.n-1)),[['joined dots are allowed the same colour',Math.pow(k,p.n)],['the first dot is also barred a colour',Math.pow(k-1,p.n)],['each dot is taken to avoid all the earlier ones',k*(k-1)*(k-2)*(p.n>3?k-3:1)],['the links are counted in place of the dots',k*Math.pow(k-1,p.n-2)],['one dot too many is counted',k*Math.pow(k-1,p.n)],['the first dot’s free choice is forgotten',Math.pow(k,p.n-1)]]); },
  ln:(x,p,r)=>qs(x)+' · ('+qs(x)+' − 1)'+'⁰¹²³⁴⁵⁶⁷⁸⁹'[p.n-1]+' = '+r});
/* cut-evenness: with S all the dots, each colour covers every dot once by links inside, two dots each: n/2 links a colour */
nl('42·math9.cubic',{cite:'the cut-evenness technique',mk:()=>({}),
  say:(p,x,nm)=>'a graph with three links at every dot has '+nm+' dots, and its links are coloured in three colours, every dot having one of each; each colour covers every dot once, a link covering two: give how many links carry one colour',
  f:x=>{ const n=wh(x); return n!==null&&n>=4&&n%2===0&&n<=999?Q(n/2):null; },
  w:x=>{ const n=wh(x); return W_r42math9(Q(n/2),[['all the links are counted',3*n/2],['one link is counted for each dot',n],['the dots are shared out over the three colours',Q(n,3)],['the links are counted from both ends',3*n]]); },
  ln:(x,p,r)=>qs(x)+' ÷ 2 = '+r});
sd('42·math9.counts','42·math9','players, links at a dot and colours',()=>pick([3,4,5,6,8,10,pick([7,12,16,20])]));
