/* 42·math7 How Do You Solve a Game? (mathematics, rung 42). Techniques: value, simplest-number, fixed-dot, mirror-grid, one-change,
   fork-chance, tremble.
   No amount with a unit on the page, so no stations and no sources: number links on the values the page works with.
   Numbers only from the page: a blue stick with a red one on top is {0 | 1} = 1/2, and two of them with one red stick are 0; {0 | 1/2}
   is 1/4; a cycle's average gain, (3 + 0 + 1)/3 = 4/3; the finger game's 3 − 5p at least 0 gives p at most 3/5; the forever-rule
   holds when δ is at least 1/2 for 3 a week against 5 once and 1 after; plans mixed at 1/2, 1/4, 1/4 give up at the second fork 2/3.
   No link: the tremble technique keeps or drops whole equilibria, with no count to carry. */
//@nl
const W_r42math7=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isInteger(v)?Q(v):null):v; if(!q||!(q.p>0)||!(q.q>=1)||q.q>12||q.p>999||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
/* value: n copies of {0 | 1} = 1/2 beside r lone red sticks, each −1 */
nl('42·math7.sticks',{cite:'the value technique',mk:()=>({r:pick([1,2,3])}),
  say:(p,x,nm)=>'a game of sticks is '+nm+' copies of a blue stick with a red one on top, each worth one half, played beside '+p.r+' lone red '+(p.r===1?'stick, worth −1':'sticks, each worth −1')+'; values add side by side: give the value of the whole',
  f:(x,p)=>{ const n=wh(x); return n!==null&&n>2*p.r&&n<=999?Q(n-2*p.r,2):null; },
  w:(x,p)=>{ const n=wh(x); return W_r42math7(Q(n-2*p.r,2),[['each copy is taken as a whole spare move for the blue player',n-p.r],['the red sticks are counted for the blue player',Q(n+2*p.r,2)],['the red sticks are left out',Q(n,2)],['each red stick is taken to cancel only half a move',Q(n-p.r,2)]]); },
  ln:(x,p,r)=>qs(x)+' · 1/2 − '+p.r+' = '+r});
/* simplest-number: {n | n + 1/k} for whole n and k a power of two is n + 1/(2k) */
nl('42·math7.simplest',{cite:'the simplest-number technique',mk:()=>({k:pick([1,2,4])}),
  say:(p,x,nm)=>'a built number has '+nm+', a whole number, as its only left option and that number plus '+qs(Q(1,p.k))+' as its only right option; give its value, the simplest number between them',
  f:(x,p)=>{ const n=wh(x); return n!==null&&n>=1&&n<=999?qa(x,Q(1,2*p.k)):null; },
  w:(x,p)=>W_r42math7(qa(x,Q(1,2*p.k)),[['the left option is taken as the value',x],['the right option is taken as the value',qa(x,Q(1,p.k))],['the next whole number is taken, as for a game with no right option',qa(x,Q(1))],['a quarter of the gap is added, not half',qa(x,Q(1,4*p.k))]]),
  ln:(x,p,r)=>'{'+qs(x)+' | '+qs(qa(x,Q(1,p.k)))+'} = '+r});
/* fixed-dot: the long-run average is the average gain round the cycle the counter settles into */
nl('42·math7.cycle',{cite:'the fixed-dot technique',mk:()=>({k:pick([2,3,4]),s:rint(1,6)}),
  say:(p,x,nm)=>'once both players keep fixed-dot plans, a counter settles into a cycle of '+p.k+' links; one link pays a gain of '+nm+' and the '+(p.k===2?'other pays ':'others pay ')+p.s+(p.k===2?'':' in all')+': give the long-run average gain',
  f:(x,p)=>x&&x.p>0?qd(qa(x,Q(p.s)),Q(p.k)):null,
  w:(x,p)=>W_r42math7(qd(qa(x,Q(p.s)),Q(p.k)),[['the gains are added and not divided by the links',qa(x,Q(p.s))],['the other links are left out',qd(x,Q(p.k))],['one link too many is counted round the cycle',qd(qa(x,Q(p.s)),Q(p.k+1))],['the first link is taken to decide the average',x]]),
  ln:(x,p,r)=>'('+qs(x)+' + '+p.s+') ÷ '+p.k+' = '+r});
/* mirror-grid: against one column, −c·p + b(1 − p) at least 0 gives p at most b/(b + c) */
nl('42·math7.mirror',{cite:'the mirror-grid technique',mk:()=>({c:pick([2,3,4,5])}),
  say:(p,x,nm)=>'in a game whose grid turns into its own negative, a mix puts chance p on one row and 1 − p on another, and against one column those rows pay −'+p.c+' and '+nm+'; give the largest p for which the mix earns at least 0 against that column',
  f:(x,p)=>{ const b=wh(x); if(b===null||b<1) return null; const r=Q(b,b+p.c); return r.q<=12?r:null; },
  w:(x,p)=>{ const b=wh(x); return W_r42math7(Q(b,b+p.c),[['the two rows are swapped',Q(p.c,b+p.c)],['the bound is read as the ratio of the two payments',Q(b,p.c)],['the value 0 is taken to mean an even mix',Q(1,2)],['the loss is left out of the bottom',Q(b,b+1)],['the bound is turned over',Q(b+p.c,b)]]); },
  ln:(x,p,r)=>'−'+p.c+'p + '+qs(x)+'(1 − p) ≥ 0: p ≤ '+qs(x)+'/('+qs(x)+' + '+p.c+') = '+r});
/* one-change: 3 a week kept, T for a lone cut then 1 a week: no gain when δ is at least (T − 3)/(T − 1) */
nl('42·math7.forever',{cite:'the one-change technique',mk:()=>({}),
  say:(p,x,nm)=>'two rivals each earn 3 a week while both stay high and 1 a week once either has cut, and a lone cut earns '+nm+' in its week; both follow the forever-rule, next week counting δ against this: give the least δ at which no single cut gains',
  f:x=>{ const T=wh(x); return T!==null&&T>=4&&T<=13?Q(T-3,T-1):null; },
  w:x=>{ const T=wh(x); return W_r42math7(Q(T-3,T-1),[['the weeks of 1 after the cut are left out',Q(T-3,T)],['the gain is divided by the 3 − 1 a week lost, not by T − 1',Q(T-3,2)],['the kept 3 is set over the cut’s earnings',Q(3,T)],['the lone cut is set against the 1 a week',Q(T-1,T)],['the 3 − 1 a week is put on top',Q(2,T-1)]]); },
  ln:(x,p,r)=>'3/(1 − δ) ≥ '+qs(x)+' + δ/(1 − δ): δ ≥ ('+qs(x)+' − 3)/('+qs(x)+' − 1) = '+r});
/* fork-chance: the chance of up at the second fork is the weight of in-and-up plans over the weight of in plans */
nl('42·math7.fork',{cite:'the fork-chance technique',mk:()=>({b:pick([1,2,3,4]),c:pick([1,2,3])}),
  say:(p,x,nm)=>'a player mixes whole plans by weights: (in, up) '+nm+', (in, down) '+p.b+' and (out, up) '+p.c+'; give the chance of up at the second fork, which only the plans going in reach',
  f:(x,p)=>{ const a=wh(x); if(a===null||a<1) return null; const r=Q(a,a+p.b); return r.q<=12?r:null; },
  w:(x,p)=>{ const a=wh(x); return W_r42math7(Q(a,a+p.b),[['the plans going out are counted below too',Q(a,a+p.b+p.c)],['all plans with up are counted, in or out',Q(a+p.c,a+p.b+p.c)],['the chance of down is given',Q(p.b,a+p.b)],['the chance of going in is given',Q(a+p.b,a+p.b+p.c)],['up is set over down, not over all the plans going in',Q(a,p.b)],['the chance of going out is given',Q(p.c,a+p.b+p.c)]]); },
  ln:(x,p,r)=>qs(x)+'/('+qs(x)+' + '+p.b+') = '+r});
sd('42·math7.counts','42·math7','copies, gains and weights',()=>pick([1,2,3,4,5,6,7,8,pick([9,10,12])]));
