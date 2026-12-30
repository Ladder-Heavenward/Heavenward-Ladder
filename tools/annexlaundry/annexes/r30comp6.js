/* 30·comp6 How Does a Site Guess What You’ll Like Next? (computing, rung 30). Techniques: film-likeness, damping, path, seeded-rank,
   expert-count, walk-vector.
   No amount with a unit on the page (ratings, visits and links are counts), so no stations and no sources: number links only.
   Numbers only from the page: each fake adds 25 to A · C (5 × 5); a rating predicted as the likeness-weighted average (0.93 and 0.39);
   from the click grid the basket chance is 0.15 from home, 0.125 from search and 0.25 from an item; experts on one host count once and
   a page needs two; walk weights 1/p back, 1 beside and 1/q outward, scaled to add to 1 (½, 1, 2, 2 give 1/11, 2/11, 4/11, 4/11).
   No link: the seeded rank is a settled list found by rounds, with no amount to work by hand. Likeness weights in tenths are made-up
   cases. */
//@nl
const W_r30comp6=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isInteger(v)?Q(v):null):v; if(!q||!(q.p>0)||q.q>12||q.p>999||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
/* damping: each planted profile rating both films 5 adds 25 to their dot product */
nl('30·comp6.fake',{cite:'the damping technique',mk:()=>({k:pick([1,2,3,4])}),
  say:(p,x,nm)=>'two films’ rating columns have dot product '+nm+', and '+p.k+' planted '+(p.k===1?'profile rates':'profiles each rate')+' both films 5 and nothing else; give the dot product with '+(p.k===1?'it':'them')+' added',
  f:(x,p)=>{ const n=wh(x); return n&&n>=1&&n+25*p.k<=999?Q(n+25*p.k):null; },
  w:(x,p)=>{ const n=wh(x); return W_r30comp6(Q(n+25*p.k),[['each fake is taken to add 5, one rating',n+5*p.k],['each fake is taken to add 10, the two ratings summed',n+10*p.k],['the fakes are counted as one, as damping would',n+25],['each fake is taken to add 50',n+50*p.k]]); },
  ln:(x,p,r)=>qs(x)+' + '+p.k+' × 5 × 5 = '+r});
/* film-likeness: a predicted rating is the likeness-weighted average of the visitor's other ratings */
nl('30·comp6.predict',{cite:'the film-likeness technique',mk:()=>{ const c=pick([[9,3],[8,4],[6,3],[9,6],[8,2],[6,6]]); return {a:c[0],b:c[1],r:pick([1,2,3,4,5])}; },
  say:(p,x,nm)=>'a visitor rated one film '+nm+' and another '+p.r+'; their likenesses to a film not yet seen are '+qs(Q(p.a,10))+' and '+qs(Q(p.b,10))+': give the predicted rating of the unseen film',
  f:(x,p)=>{ const n=wh(x); return n&&n>=1&&n<=5&&n!==p.r?Q(p.a*n+p.b*p.r,p.a+p.b):null; },
  w:(x,p)=>{ const n=wh(x); return W_r30comp6(Q(p.a*n+p.b*p.r,p.a+p.b),[['the ratings are averaged without weights',Q(n+p.r,2)],['the weights are swapped',Q(p.b*n+p.a*p.r,p.a+p.b)],['the rating of the more alike film is copied',p.a>=p.b?n:p.r],['the weighted sum is not divided by the likenesses',Q(p.a*n+p.b*p.r,10)]]); },
  ln:(x,p,r)=>'('+qs(Q(p.a,10))+' · '+qs(x)+' + '+qs(Q(p.b,10))+' · '+p.r+') ÷ ('+qs(Q(p.a,10))+' + '+qs(Q(p.b,10))+') = '+r});
/* path: visits to a page times its chance of ending in the basket, solved from the click grid */
nl('30·comp6.buy',{cite:'the path technique',mk:()=>pick([{pg:'home',b:Q(3,20),one:Q(3,50),w1:'the commonest path alone, 0.06, is counted'},{pg:'search',b:Q(1,8),one:Q(1,10),w1:'the item’s step straight to the basket, 0.5 × 0.2, is counted alone'},{pg:'item',b:Q(1,4),one:Q(1,5),w1:'only the item’s step straight to the basket, 0.2, is counted'}]),
  say:(p,x,nm)=>'a shop’s click grid, solved page by page, gives a visit at its '+p.pg+' page a chance of '+qs(p.b)+' of ending in the basket, and a day’s log shows '+nm+' visits there; give how many of them can be expected to end in the basket',
  f:(x,p)=>{ const n=wh(x); return n&&n>=20&&n<=999?qm(x,p.b):null; },
  w:(x,p)=>W_r30comp6(qm(x,p.b),[[p.w1,qm(x,p.one)],['the leave chance is used for the basket',qm(x,qa(Q(1),qn(p.b)))],['the visits are divided by the chance',null],['half the visits are taken to buy',qm(x,Q(1,2))]]),
  ln:(x,p,r)=>qs(x)+' × '+qs(p.b)+' = '+r});
/* expert-count: experts that share a host count once */
nl('30·comp6.experts',{cite:'the expert-count technique',mk:()=>({k:pick([2,3,4,5])}),
  say:(p,x,nm)=>'a page on a topic is linked by '+nm+' expert pages, spread over hosts that hold '+p.k+' of them each; give the page’s score',
  f:(x,p)=>{ const n=wh(x); return n&&n%p.k===0&&n/p.k>=2&&n<=999?Q(n/p.k):null; },
  w:(x,p)=>{ const n=wh(x); return W_r30comp6(Q(n/p.k),[['every expert is counted',n],['the experts on one host are given',p.k],['one expert from each host is left out',n-n/p.k],['the hosts are counted twice over',2*n/p.k]]); },
  ln:(x,p,r)=>qs(x)+' ÷ '+p.k+' = '+r});
/* walk-vector: weights 1/p back, 1 beside, 1/q outward, scaled to add to 1; the share of one outward step */
nl('30·comp6.walk',{cite:'the walk-vector technique',mk:()=>pick([{P:Q(2),Qw:Q(1,2)},{P:Q(1),Qw:Q(1)},{P:Q(2),Qw:Q(1)},{P:Q(1),Qw:Q(1,2)},{P:Q(1,2),Qw:Q(2)}]),
  say:(p,x,nm)=>'a biased walk came to a node from one neighbour, and the node has one other neighbour beside that one and '+nm+' farther out; with return weight p = '+qs(p.P)+' and outward weight q = '+qs(p.Qw)+', give the chance of one particular outward step',
  f:(x,p)=>{ const n=wh(x); if(!n||n<1||n>9) return null; const o=qi(p.Qw), tot=qa(qa(qi(p.P),Q(1)),qm(Q(n),o)), r=qd(o,tot); return r.q<=12?r:null; },
  w:(x,p)=>{ const n=wh(x), o=qi(p.Qw), tot=qa(qa(qi(p.P),Q(1)),qm(Q(n),o)); return W_r30comp6(qd(o,tot),[['the weights are ignored, every neighbour taken alike',Q(1,n+2)],['the weight is not scaled to add to 1',o],['all the outward steps are taken together',qd(qm(Q(n),o),tot)],['p and q are used as weights, not turned over',qd(p.Qw,qa(qa(p.P,Q(1)),qm(Q(n),p.Qw)))]]); },
  ln:(x,p,r)=>'1/q ÷ (1/p + 1 + '+qs(x)+' · 1/q) = '+qs(qi(p.Qw))+' ÷ ('+qs(qi(p.P))+' + 1 + '+qs(x)+' · '+qs(qi(p.Qw))+') = '+r});
sd('30·comp6.counts','30·comp6','counts of ratings, visits and experts',()=>pick([pick([1,2,3,4,5]),pick([17,41,20,40,60]),pick([2,4,6,8,12]),pick([40,80,100,200,400,800])]));
