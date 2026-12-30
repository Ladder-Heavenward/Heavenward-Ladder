/* 30·stat22 When Should You Stop and Take What You Have? (statistics, rung 30). Techniques: one-more-step, working-back, belief.
   Numbers only from the page: a die whose 1 wipes a pile t and whose 2 to 6 add 20 in all over six faces, so one more roll
   changes the pile by (20 − t)/6 on average; offers in random order, offer i best so far with chance 1/i and, taken, best of all
   with chance i/n; going on from offer n − 2 when every later best-so-far offer is taken: (n − 2)/n · (1/(n − 2) + 1/(n − 1))
   (four offers: 5/12); a press wears with chance 0.2 a week, and a check finds a flaw with chance 0.5 when worn and 0.1 when good.
   Dice points, offers and beliefs are plain numbers, so number links only. No link: the belief technique's plan lines
   (75.6 − 15.8b against 62.0) and the cut-off 0.86 come in rounded decimals. */
//@nl
const W_r30stat22=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isInteger(v)?Q(v):null):v; if(!q||!(q.p>0)||q.q>12||q.p>999||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
/* one-more-step: with a pile of t, one more roll changes it by (20 − t)/6 on average */
nl('30·stat22.roll',{cite:'the one-more-step technique',mk:()=>({}),
  say:(p,x,nm)=>'in a dice game each roll of 2 to 6 adds to a pile and a roll of 1 wipes it; the pile stands at '+nm+': give the average change one more roll makes to it',
  f:x=>{ const t=wh(x); return t&&t>=1&&t<20?Q(20-t,6):null; },
  w:x=>{ const t=wh(x); return W_r30stat22(Q(20-t,6),[['the 1 is left out of the faces, so the gains are shared over five',Q(20-t,5)],['the loss on a 1 is forgotten',Q(20,6)],['the pile is counted as a gain on a 1, not a loss',Q(20+t,6)],['the six faces are not shared out',20-t]]); },
  ln:(x,p,r)=>'(2 + 3 + 4 + 5 + 6 − '+qs(x)+') ÷ 6 = (20 − '+qs(x)+') ÷ 6 = '+r});
/* working-back: a best-so-far offer i, taken, is the best of all n with chance i/n */
nl('30·stat22.take',{cite:'the working-back technique',mk:()=>({i:pick([1,2,3,4])}),
  say:(p,x,nm)=>'offers come one at a time in random order, '+nm+' of them, each to be taken or let go at once; offer '+p.i+' is the best so far: give the chance it is the best of all if taken',
  f:(x,p)=>{ const n=wh(x); return n&&n>p.i&&n<=12?Q(p.i,n):null; },
  w:(x,p)=>{ const n=wh(x); return W_r30stat22(Q(p.i,n),[['the chance it is best so far, 1/i, is given',Q(1,p.i)],['every offer is taken as equally likely the best',Q(1,n)],['the chance a later offer beats it is given',Q(n-p.i,n)]]); },
  ln:(x,p,r)=>'i/n = '+p.i+'/'+qs(x)+' = '+r});
/* working-back: letting go the offer two before the last, then taking any later best so far: (n − 2)/n · (1/(n − 2) + 1/(n − 1)) */
nl('30·stat22.goon',{cite:'the working-back technique',mk:()=>({}),
  say:(p,x,nm)=>'offers come one at a time in random order, '+nm+' of them, and only the best of all is wanted; work back from the end and give the chance of the best when the offer two before the last is let go and any later offer that is best so far is taken',
  f:x=>{ const n=wh(x); return n&&n>=3&&n<=12?Q(2*n-3,n*(n-1)):null; },
  w:x=>{ const n=wh(x); return W_r30stat22(Q(2*n-3,n*(n-1)),[['only the last offer is counted',Q(1,n)],['the chance of stopping at the offer let go is given',Q(n-2,n)],['each later offer is taken as the best with chance 1/n and both are added',Q(2,n)],['the sum is not scaled by (n − 2)/n',qa(Q(1,n-2),Q(1,n-1))],['each of the last two is taken as best with chance 1/(n − 1)',Q(2,n-1)]]); },
  ln:(x,p,r)=>{ const n=wh(x); return 'W = '+(n-2)+'/'+n+' · (1/'+(n-2)+' + 1/'+(n-1)+') = '+r; }});
/* belief: a week of wear moves a belief b of wear to b + 0.2(1 − b) */
nl('30·stat22.wear',{cite:'the belief technique',mk:()=>({}),
  say:(p,x,nm)=>'a press wears with chance 0.2 a week and stays worn until repaired; the chance it is worn stands at '+nm+': give that chance after one more week, before any check',
  f:x=>qpos(x)&&qlt(x,Q(1))?qa(Q(1,5),qm(x,Q(4,5))):null,
  w:x=>W_r30stat22(qa(Q(1,5),qm(x,Q(4,5))),[['the wear chance is added to the whole belief',qlt(x,Q(4,5))?qa(x,Q(1,5)):null],['the belief is scaled by 0.8 and the new wear left out',qm(x,Q(4,5))],['the belief is reset to one week’s wear',Q(1,5)],['the wear is left out',x]]),
  ln:(x,p,r)=>qs(x)+' + 0.2 × (1 − '+qs(x)+') = '+r});
/* belief: a flawed part moves a belief b of wear to 0.5b over 0.5b + 0.1(1 − b) */
nl('30·stat22.flaw',{cite:'the belief technique',mk:()=>({}),
  say:(p,x,nm)=>'a worn press makes a checked part flawed with chance 0.5 and a good one with chance 0.1; the chance it is worn stands at '+nm+' and the check finds a flaw: give the chance it is worn now',
  f:x=>qpos(x)&&qlt(x,Q(1))?qd(qm(x,Q(5)),qa(qm(x,Q(4)),Q(1))):null,
  w:x=>W_r30stat22(qd(qm(x,Q(5)),qa(qm(x,Q(4)),Q(1))),[['the update is not scaled to total 1',qm(x,Q(1,2))],['the two flaw chances are swapped',qd(x,qsub(Q(5),qm(x,Q(4))))],['the flaw chance of a worn press is taken as the belief',Q(1,2)],['one flaw is taken to make it surely worn',Q(1)]]),
  ln:(x,p,r)=>'0.5 × '+qs(x)+' ÷ (0.5 × '+qs(x)+' + 0.1 × (1 − '+qs(x)+')) = '+r});
sd('30·stat22.counts','30·stat22','piles, offers and beliefs',()=>pick([pick([2,5,8,11,14,17]),pick([3,4,5,6,8,10,12]),pick([Q(1,5),Q(1,4),Q(1,3),Q(1,2),Q(2,5),Q(3,5)])]));
