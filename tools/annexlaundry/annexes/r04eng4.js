/* 4·eng4 Why Is a Good Secret One Choice Among Very Many? (engineering, rung 4: whole numbers, powers as the page uses them).
   Techniques: key-count, judged-together, changeable-key, climbing. No amount with a unit on the page (key counts are counts of
   settings), so no stations and no sources: number links on the counts the page works with. Numbers only from the page: sliders of
   4 depths (4 to the 8), rings of the digits 0 to 9 (one more ring multiplies by 10), buttons in or out (2 to the 10), one part at a
   time 2 · 10 = 20. Number links stay at or below 999, so the counts are kept small.
   No link: the changeable-key technique (a new secret is a new setting, not a new machine) names a cost, not a count; the climbing
   technique names later maths and has no number. */
//@nl
const W3_r04eng4=(r,c)=>{ const o=[]; for(const [why,v] of c){ if(!(Number.isInteger(v)&&v>0&&v<=999)||(r&&v===r)||o.some(z=>z[1].p===v)) continue; o.push([why,Q(v)]); } return o.slice(0,3); };
/* key-count: n parts with k choices each, judged together, give k to the n settings */
nl('4·eng4.count',{cite:'the key-count technique',mk:()=>({k:pick([2,2,4,10])}),
  say:(p,x,nm)=>'a secret is made of '+nm+' parts, each with its own '+p.k+' choices, and every choice on one part goes with every choice on the others; give the key count, the number of settings',
  f:(x,p)=>{ const n=wh(x); if(n===null||n<2||n>9) return null; const r=Math.pow(p.k,n); return r<=999&&W3_r04eng4(r,[['',p.k*n],['',Math.pow(n,p.k)],['',p.k+n],['',Math.pow(p.k,n-1)],['',Math.pow(p.k,n+1)]]).length===3?Q(r):null; },
  w:(x,p)=>{ const n=wh(x); return W3_r04eng4(Math.pow(p.k,n),[['the parts are multiplied by the choices, as in 8 · 4 for 4 to the 8',p.k*n],['the power is turned round, the choices taken to the power of the parts',Math.pow(n,p.k)],['the parts and the choices are added',p.k+n],['one part is left out of the product',Math.pow(p.k,n-1)],['one part is counted twice',Math.pow(p.k,n+1)]]); },
  ln:(x,p,r)=>p.k+' multiplied '+qs(x)+' times = '+p.k+' to the '+qs(x)+' = '+r});
/* key-count: one more part with k choices multiplies the key count by k */
nl('4·eng4.more',{cite:'the key-count technique',mk:()=>({k:pick([2,4,10,10])}),
  say:(p,x,nm)=>'a lock has a key count of '+nm+' settings, and one more part with '+p.k+' choices is added, judged together with the rest; give the new key count',
  f:(x,p)=>{ const n=wh(x); return n!==null&&n>=3&&n*p.k<=999?Q(n*p.k):null; },
  w:(x,p)=>{ const n=wh(x); return W3_r04eng4(n*p.k,[['the new part is taken to add its '+p.k+' choices to the count',n+p.k],['the new part’s choices are counted one short',n*(p.k-1)],['the new part is taken to add one setting',n+1],['the count is squared',n*n]]); },
  ln:(x,p,r)=>qs(x)+' · '+p.k+' = '+r});
/* judged-together: parts that answer one at a time are settled one after another, so their choices add */
nl('4·eng4.apart',{cite:'the judged-together technique',mk:()=>({k:pick([2,2,4,10])}),
  say:(p,x,nm)=>'a badly made lock has '+nm+' parts of '+p.k+' choices each, and it answers for each part alone, so the parts can be settled one after another; give the most tries a stranger needs',
  f:(x,p)=>{ const n=wh(x); return n!==null&&n>=3&&n<=9&&n!==p.k?Q(n*p.k):null; },
  w:(x,p)=>{ const n=wh(x); return W3_r04eng4(n*p.k,[['the parts are taken as judged together, so the choices multiply',Math.pow(p.k,n)],['the parts and the choices are added',n+p.k],['one try is counted for each part',n],['only one part is counted',p.k],['each part’s choices are counted twice',2*n*p.k]]); },
  ln:(x,p,r)=>'one part at a time, piles add: '+qs(x)+' · '+p.k+' = '+r});
sd('4·eng4.counts','4·eng4','parts and key counts',()=>pick([3,4,5,6,8,10,20,24,50,64,100]));
