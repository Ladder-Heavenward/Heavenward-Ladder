/* 42·math6 How Do You Pair Everyone Up Best? (mathematics, rung 42). Techniques: link-cover, totals, peeling, weakest-pair, bidding,
   fraction, random-fill.
   No amount with a unit on the page, so no stations and no sources: number links on the counts the page works with.
   Numbers only from the page: a line of 7 has a largest matching of 3 and a fewest link cover of 7 − 3 = 4; a share table peels in at
   most n squared rounds; a bid raises a price by the gap plus a small step (gap 3, plus a quarter); on a ring of five the least
   fraction colouring is five halves, and a half on every link is a fraction matching of 5/2; a random filling gives a false 0 with
   chance at most n/S.
   No link: the totals technique tests a whole list of row and column totals at once, and the weakest-pair technique reads a whole
   table of scores; neither turns one count into another. */
//@nl
const W_r42math6=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isInteger(v)?Q(v):null):v; if(!q||!(q.p>0)||!(q.q>=1)||q.q>12||q.p>999||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
/* link-cover: fewest links in a link cover = n − largest matching */
nl('42·math6.cover',{cite:'the link-cover technique',mk:()=>({v:pick([2,3,4,5,6])}),
  say:(p,x,nm)=>'a graph has '+nm+' dots, none without links, and its largest matching has '+p.v+' links; give the fewest links in a link cover, a set of links that together touch every dot',
  f:(x,p)=>{ const n=wh(x); return n!==null&&n>2*p.v&&n<=999?Q(n-p.v):null; },
  w:(x,p)=>{ const n=wh(x); return W_r42math6(Q(n-p.v),[['the link cover is taken to be as small as the matching',p.v],['only the unmatched dots are given a link',n-2*p.v],['one link is counted for every dot',n],['the matched dots are taken away, not the matching’s links',n-2*p.v+1]]); },
  ln:(x,p,r)=>'ρ = n − ν = '+qs(x)+' − '+p.v+' = '+r});
/* link-cover: a line of n dots matches half of them, rounded down, so the fewest link cover is n less that */
nl('42·math6.line',{cite:'the link-cover technique',mk:()=>({}),
  say:(p,x,nm)=>'a line of '+nm+' dots has a link between each dot and the next; its largest matching takes every other link: give the fewest links that together touch every dot',
  f:x=>{ const n=wh(x); return n!==null&&n>=3&&n<=999?Q(Math.ceil(n/2)):null; },
  w:x=>{ const n=wh(x); return W_r42math6(Q(Math.ceil(n/2)),[['the largest matching is taken as the cover',Math.floor(n/2)],['every link of the line is counted',n-1],['half the dots are taken, as if a link could be shared by halves',Q(n,2)],['one more link is added for the end dot, matched or not',Math.ceil(n/2)+1],['every dot is given a link of its own',n]]); },
  ln:(x,p,r)=>'ν = '+Math.floor(wh(x)/2)+', ρ = '+qs(x)+' − '+Math.floor(wh(x)/2)+' = '+r});
/* peeling: every round makes at least one more entry 0, so at most n squared rounds */
nl('42·math6.peel',{cite:'the peeling technique',mk:()=>({}),
  say:(p,x,nm)=>'a square share table with '+nm+' rows is peeled into rota tables, each round taking away the least entry on a pairing of positive entries and so making at least one more entry 0; give the bound on the rounds this gives',
  f:x=>{ const n=wh(x); return n!==null&&n>=2&&n<=31?Q(n*n):null; },
  w:x=>{ const n=wh(x); return W_r42math6(Q(n*n),[['one round is counted for each row',n],['one round is counted for each row and each column',2*n],['every rota table is counted',[1,1,2,6,24,120,720][n]],['the rows are taken as the entries',n*(n-1)],['one row and one column are taken as settled before peeling',(n-1)*(n-1)],['one round too few is counted, the last entry left over',n*n-1]]); },
  ln:(x,p,r)=>qs(x)+'² = '+r});
/* bidding: the price rises by the gap between the best and second best, plus the small step */
nl('42·math6.bid',{cite:'the bidding technique',mk:()=>({b:pick([1,2,3,4,5]),e:pick([Q(1,4),Q(1,2),Q(1,3)])}),
  say:(p,x,nm)=>'in a bidding round a free person finds the job worth most to them, score less price, at '+nm+', and the second best at '+p.b+'; with the small step ε = '+qs(p.e)+', give how much that job’s price rises',
  f:(x,p)=>x&&x.p>0&&qlt(Q(p.b),x)?qa(qsub(x,Q(p.b)),p.e):null,
  w:(x,p)=>W_r42math6(qa(qsub(x,Q(p.b)),p.e),[['the small step is forgotten',qsub(x,Q(p.b))],['the whole worth of the best job is taken as the gap',qa(x,p.e)],['the small step is taken off, not added',qsub(qsub(x,Q(p.b)),p.e)],['the second best’s worth is taken as the rise',qa(Q(p.b),p.e)]]),
  ln:(x,p,r)=>'('+qs(x)+' − '+p.b+') + '+qs(p.e)+' = '+r});
/* fraction: a ring of n dots, n odd, has largest apart set (n − 1)/2, so the least fraction colouring is n over that */
nl('42·math6.fcol',{cite:'the fraction technique',mk:()=>({}),
  say:(p,x,nm)=>'a ring of '+nm+' dots, an odd number, has a largest apart set of half of one less than that; give the least size of a fraction colouring, the dots over the largest apart set',
  f:x=>{ const n=wh(x); return n!==null&&n>=3&&n%2===1&&n<=25?Q(2*n,n-1):null; },
  w:x=>{ const n=wh(x); return W_r42math6(Q(2*n,n-1),[['the whole colours of an odd ring are given',3],['the ring is taken as two-sided',2],['the dots are divided by two',Q(n,2)],['the largest apart set is given, not the colouring',(n-1)/2]]); },
  ln:(x,p,r)=>qs(x)+' ÷ '+((wh(x)-1)/2)+' = '+r});
/* fraction: a half on every link of an odd ring is a fraction matching of n/2 */
nl('42·math6.fmatch',{cite:'the fraction technique',mk:()=>({}),
  say:(p,x,nm)=>'a ring of '+nm+' dots, an odd number, gets a weight of one half on every link, so the links at each dot weigh 1; give the size of this fraction matching',
  f:x=>{ const n=wh(x); return n!==null&&n>=3&&n%2===1&&n<=999?Q(n,2):null; },
  w:x=>{ const n=wh(x); return W_r42math6(Q(n,2),[['the largest whole matching is given',(n-1)/2],['each link is counted as weighing 1',n],['the half is taken at each end of every link and counted twice',Q(n,4)],['the matching is taken to grow to the next whole number',(n+1)/2]]); },
  ln:(x,p,r)=>qs(x)+' × 1/2 = '+r});
/* random-fill: chance of a false 0 at most n/S, so for at most 1 in k the set needs n times k numbers */
nl('42·math6.fill',{cite:'the random-fill technique',mk:()=>({k:pick([10,20,50,100])}),
  say:(p,x,nm)=>'a two-sided graph has '+nm+' dots on each side, and its letter grid is filled with numbers chosen at random from a set, so a false 0 has chance at most the degree over the set’s size; give the size the set needs for a chance of at most 1 in '+p.k,
  f:(x,p)=>{ const n=wh(x); return n!==null&&n>=2&&n*p.k<=999?Q(n*p.k):null; },
  w:(x,p)=>{ const n=wh(x); return W_r42math6(Q(n*p.k),[['the degree of the determinant is forgotten',p.k],['the letters of the grid are taken as the degree',n*n*p.k],['the degree is added, not multiplied',n+p.k],['both sides’ dots are counted in the degree',2*n*p.k],['the degree is taken as one less than the dots',(n-1)*p.k],['the chance is halved, not divided by the degree',Q(n*p.k,2)]]); },
  ln:(x,p,r)=>'S = n · '+p.k+' = '+qs(x)+' · '+p.k+' = '+r});
sd('42·math6.counts','42·math6','dots, rows and scores',()=>pick([3,5,7,9,pick([4,6,8,10,12,15])]));
