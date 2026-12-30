/* 42·comp6 What Can the Links of a Network Reveal? (computing). Techniques: openness, swap-pass, inside-over-chance, busiest-link,
   block-pattern, settled-network, shared-neighbour, middle-network, correlation-tree. Numbers only from the page: openness
   (E − I)/(E + I), 4 − 10 over 14; 15 pairs inside a group of 6; gain D(a) + D(b) − 2c, 4 + 4 − 2 = 6; 13 links, 26 ends, a group with
   half the ends expected to hold a quarter of the links; 16 pairs across the link 4-5 between two groups of four; six links of four
   shares, three kept by the tree. No unit on the page: number links only.
   No link: block-pattern and settled-network sort people and signs, not amounts; shared-neighbour scores are one over a logarithm,
   not exact; middle-network builds strings, not counts. */
//@nl
const W_r42comp6=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isInteger(v)?Q(v):null):v; if(!q||!(q.p>0)||!(q.q>=1)||q.q>12||q.p>999||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
/* openness: (E − I)/(E + I), outside ties E, inside ties I */
nl('42·comp6.open',{cite:'the openness technique',mk:()=>({i:pick([1,2,3,4,5,6])}),
  say:(p,x,nm)=>'a group in a club has '+nm+' ties reaching outside it and '+p.i+(p.i===1?' tie':' ties')+' inside it; give its openness score',
  f:(x,p)=>{ const e=wh(x); if(e===null||e<=p.i) return null; const v=Q(e-p.i,e+p.i); return v.q<=12&&v.p<=999?v:null; },
  w:(x,p)=>{ const e=wh(x); return W_r42comp6(Q(e-p.i,e+p.i),[['the difference is divided by the outside ties alone',Q(e-p.i,e)],['the inside ties are not taken off',Q(e,e+p.i)],['the share inside is given',Q(p.i,e+p.i)],['the fraction is turned upside down',Q(e+p.i,e-p.i)]]); },
  ln:(x,p,r)=>'('+qs(x)+' − '+p.i+') ÷ ('+qs(x)+' + '+p.i+') = '+r});
/* openness: the pairs inside a group of g, against which the inside ties are read */
nl('42·comp6.pairs',{cite:'the openness technique',mk:()=>({}),
  say:(p,x,nm)=>'a group in a club has '+nm+' members; give how many pairs of them could be tied inside the group',
  f:x=>{ const g=wh(x); return g!==null&&g>=3&&g*(g-1)/2<=999?Q(g*(g-1)/2):null; },
  w:x=>{ const g=wh(x); return W_r42comp6(Q(g*(g-1)/2),[['each pair is counted twice, once from each end',g*(g-1)],['each member is paired with itself too',g*g],['each member is paired with itself and the pairs halved',g*(g+1)/2]]); },
  ln:(x,p,r)=>qs(x)+' × '+(wh(x)-1)+' ÷ 2 = '+r});
/* swap-pass: swapping a and b gains D(a) + D(b) − 2c(a, b) */
nl('42·comp6.gain',{cite:'the swap-pass technique',mk:()=>({d:pick([1,2,3,4,5]),c:pick([0,1,1,2])}),
  say:(p,x,nm)=>'two computers sit in two racks; one has '+nm+' more links across than inside, the other '+p.d+' more, and '+(p.c===0?'they are not linked to each other':p.c===1?'they are linked to each other once':'they are linked to each other twice')+'; give the gain in links across saved by swapping them',
  f:(x,p)=>{ const a=wh(x); if(a===null||a<1) return null; const v=a+p.d-2*p.c; return v>=1&&v<=999?Q(v):null; },
  w:(x,p)=>{ const a=wh(x), r=a+p.d-2*p.c; return W_r42comp6(Q(r),[[p.c?'their own link is taken to stop crossing':'the two are taken to be linked once',p.c?a+p.d:r-2],['their own link is counted once, not twice',a+p.d-p.c],['their own link is added, not taken off',a+p.d+2*p.c],['only the first computer’s difference is counted',a-2*p.c],['the two differences are multiplied',a*p.d-2*p.c]]); },
  ln:(x,p,r)=>'D(a) + D(b) − 2c = '+qs(x)+' + '+p.d+' − 2 × '+p.c+' = '+r});
/* inside-over-chance: a group holding a share 1/k of all the ends draws (1/k)² of the m links by chance */
nl('42·comp6.chance',{cite:'the inside-over-chance technique',mk:()=>({k:pick([2,3])}),
  say:(p,x,nm)=>'a network has '+nm+' links, and a group’s dots hold '+(p.k===2?'half':'a third')+' of all the links’ ends; give how many links chance would put inside the group if the ends were joined at random',
  f:(x,p)=>{ const m=wh(x); if(m===null||m<1||m>999) return null; const v=Q(m,p.k*p.k); return v.q<=12?v:null; },
  w:(x,p)=>{ const m=wh(x); return W_r42comp6(Q(m,p.k*p.k),[['the share is not squared',Q(m,p.k)],['the share is squared, then doubled for the two ends',Q(2*m,p.k*p.k)],['the share is taken of the ends, not the links',Q(2*m,p.k)],['the share itself is given, not the links',Q(1,p.k*p.k)]]); },
  ln:(x,p,r)=>qs(x)+' × (1/'+p.k+')² = '+r});
/* busiest-link: every pair across one link between two groups of a and b passes along it, a × b */
nl('42·comp6.across',{cite:'the busiest-link technique',mk:()=>({b:pick([2,3,4,5,6])}),
  say:(p,x,nm)=>'two groups of '+nm+' and '+p.b+' computers are joined by a single link; give how many pairs of computers have every shortest route between them pass along it',
  f:(x,p)=>{ const a=wh(x); return a!==null&&a>=2&&a*p.b<=999?Q(a*p.b):null; },
  w:(x,p)=>{ const a=wh(x); return W_r42comp6(Q(a*p.b),[['the group sizes are added',a+p.b],['every pair of computers is counted',(a+p.b)*(a+p.b-1)/2],['only the two ends of the link are counted',1],['each pair is counted from both ends',2*a*p.b]]); },
  ln:(x,p,r)=>qs(x)+' × '+p.b+' = '+r});
/* correlation-tree: of all the links between n series the tree keeps n − 1, dropping the rest */
nl('42·comp6.drop',{cite:'the correlation-tree technique',mk:()=>({}),
  say:(p,x,nm)=>'a year of daily changes is kept for '+nm+' shares, and every pair has a correlation turned into a distance; give how many of these pair links the cheapest spanning tree leaves out',
  f:x=>{ const n=wh(x); return n!==null&&n>=3&&(n-1)*(n-2)/2<=999?Q((n-1)*(n-2)/2):null; },
  w:x=>{ const n=wh(x); return W_r42comp6(Q((n-1)*(n-2)/2),[['the links kept are given',n-1],['every pair link is counted',n*(n-1)/2],['the pair links are counted twice',(n-1)*(n-2)],['the tree is taken to keep one link for each share',n*(n-1)/2-n]]); },
  ln:(x,p,r)=>qs(x)+' × '+(wh(x)-1)+' ÷ 2 − ('+qs(x)+' − 1) = '+r});
sd('42·comp6.counts','42·comp6','counts of ties, members, links and shares',()=>pick([pick([3,4,5,6,8,10]),pick([5,7,9,11,13,14,16]),pick([12,13,18,24,26,36])]));
