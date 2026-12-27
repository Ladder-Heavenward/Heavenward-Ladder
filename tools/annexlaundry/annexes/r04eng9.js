/* 4·eng9 How Can One Cord Allow Only k of n? (engineering, rung 4: whole numbers only). Techniques: shared-budget, group-budget,
   trunk, allowance, climbing. No amount with a unit the web carries (keys, shares, trunks and houses are counts; the prepaid
   telephone's units are the phone's own count, not the web's units), so no stations and no sources: number links on the counts the
   page works with. Numbers only from the page: a cord of 3 shares over 7 keys, 35 full choices; a chair from 4 (4 ways) and three
   helpers from 6 (20 ways), 4 · 20 = 80 ballots; 10 houses, 3 trunks, a fourth call busy; an allowance of 20 units, calls of 6, 5,
   7 and 2, a warning at 3 or fewer. Shares of 2 and the other group sizes are made-up cases.
   No link: the climbing technique (the chance every trunk is busy, data cut to fit) names later maths with no count to work. */
//@nl
const W3_r04eng9=(r,c)=>{ const o=[]; for(const [why,v] of c){ if(!(Number.isInteger(v)&&v>0&&v<=999)||(r&&v===r)||o.some(z=>z[1].p===v)) continue; o.push([why,Q(v)]); } return o.slice(0,3); };
const C_r04eng9=(n,k)=>{ let r=1; for(let i=0;i<k;i++) r=r*(n-i)/(i+1); return Math.round(r); };
/* shared-budget: a cord with slack for k keys lets any k of n down at once; the full choices are n choose k */
nl('4·eng9.cord',{cite:'the shared-budget technique',mk:()=>({k:pick([2,3,3])}),
  say:(p,x,nm)=>'a voting machine has '+nm+' keys and one cord behind them with slack for '+p.k+' loops, so the cord is tight once '+p.k+' keys are down; give how many full choices of '+p.k+' keys it allows',
  f:(x,p)=>{ const n=wh(x); if(n===null||n<p.k+2||n>(p.k===2?45:19)) return null; const r=C_r04eng9(n,p.k); return r<=999?Q(r):null; },
  w:(x,p)=>{ const n=wh(x), o=p.k===2?n*(n-1):n*(n-1)*(n-2); return W3_r04eng9(C_r04eng9(n,p.k),[['the keys are counted in the order they are pressed',o],['the keys are multiplied by the shares',n*p.k],['the keys and the shares are added',n+p.k],['every set of keys is counted, the blocked ones too',Math.pow(2,n)],['one more key is taken as allowed',C_r04eng9(n,p.k+1)]]); },
  ln:(x,p,r)=>p.k===2?'choose 2 of '+qs(x)+': '+qs(x)+' · '+(wh(x)-1)+' ÷ 2 = '+r:'choose 3 of '+qs(x)+': '+qs(x)+' · '+(wh(x)-1)+' · '+(wh(x)-2)+' ÷ 6 = '+r});
/* group-budget: each group has its own budget, so the full ballots multiply the groups' counts */
nl('4·eng9.ballot',{cite:'the group-budget technique',mk:()=>({c:pick([2,3,4,4,5])}),
  say:(p,x,nm)=>'a ballot fills two posts, each with its own budget: one chair from '+p.c+' names, and a set of helpers that can be picked in '+nm+' ways; give the full ballots',
  f:(x,p)=>{ const n=wh(x); return n!==null&&n>=3&&n!==p.c&&n*p.c<=999?Q(n*p.c):null; },
  w:(x,p)=>{ const n=wh(x); return W3_r04eng9(n*p.c,[['the two posts’ counts are added',n+p.c],['the chair is forgotten',n],['the helpers are forgotten',p.c],['one chair is taken to fit only one set of helpers, and one more is added for the chair',n+1]]); },
  ln:(x,p,r)=>'stages multiply: '+p.c+' · '+qs(x)+' = '+r});
/* trunk: with t trunks, at most t callers are served at once, the rest find every trunk busy */
nl('4·eng9.busy',{cite:'the trunk technique',mk:()=>({t:pick([2,3,3,4,5])}),
  say:(p,x,nm)=>'a street’s houses share '+p.t+' trunks to the exchange, and '+nm+' callers lift their telephones at once; give how many find every trunk busy',
  f:(x,p)=>{ const n=wh(x); return n!==null&&n>p.t+1&&n!==2*p.t&&n<=60?Q(n-p.t):null; },
  w:(x,p)=>{ const n=wh(x); return W3_r04eng9(n-p.t,[['the callers who are served are counted',p.t],['every caller is taken to find a trunk busy',n],['the last free trunk is taken as busy too',n-p.t+1],['one more caller is served than there are trunks',n-p.t-1]]); },
  ln:(x,p,r)=>qs(x)+' callers, '+p.t+' trunks: '+qs(x)+' − '+p.t+' = '+r});
/* allowance: each use is counted down from a stored allowance and does not come back */
nl('4·eng9.left',{cite:'the allowance technique',mk:()=>({c:pick([2,5,6,7])}),
  say:(p,x,nm)=>'a prepaid telephone has an allowance of '+nm+' units, and a call of '+p.c+' units is made; give the units left',
  f:(x,p)=>{ const n=wh(x); return n!==null&&n>p.c&&n-p.c!==p.c&&n<=200?Q(n-p.c):null; },
  w:(x,p)=>{ const n=wh(x); return W3_r04eng9(n-p.c,[['the units of the call are given back when it ends, as a trunk would be',n],['the call is added to the allowance',n+p.c],['the units of the call are given',p.c],['one unit too many is taken off',n-p.c-1]]); },
  ln:(x,p,r)=>qs(x)+' − '+p.c+' = '+r});
sd('4·eng9.counts','4·eng9','keys, callers and units',()=>pick([5,6,7,8,9,10,12,14,20]));
