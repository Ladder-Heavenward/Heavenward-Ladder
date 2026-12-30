/* 38·logic Which Theories Can a Machine Decide? (logic, rung 38). Techniques: clearing, adding-only, small-world, forced-row,
   missing-rule, plane-rules, axiom-back.
   No amount with a unit on the page, so no stations and no sources: number links only, on the counts the page works with.
   Numbers only from the page: ¬(s < t) becomes s = t or t < s, so a run of denials spreads into an or of ands; a some x above each aᵢ
   and below each bⱼ clears to every aᵢ below every bⱼ; stamps worth 3 and 5, the counts of 3s tried over one period of 5; an every
   over a world of m members is m cases, the small world having at most as many members as somes; two rows for one key merge;
   x² + bx + c = 0 has a root exactly when b² − 4c ≥ 0. Postages, sizes and c are cases.
   No link: the missing-rule technique (a world where the rules hold and an identity fails) and the axiom-back technique (proving
   an axiom back from a result) work on proofs and worlds, not on amounts. */
//@nl
const W_r38logic=(r,c)=>{ const o=[]; for(const [why,v0] of c){ const v=typeof v0==='number'?(Number.isInteger(v0)?Q(v0):null):v0; if(!v||!(v.p>0)||v.q>12||v.p>999||(r&&qe(v,r))||o.some(z=>qe(z[1],v))) continue; o.push([why,v]); } return o.slice(0,3); };
/* clearing: an and of m denials of “before”, each two cases, spreads into 2ᵐ ands */
nl('38·logic.denial',{cite:'the clearing technique',mk:()=>({}),
  say:(p,x,nm)=>'a body is an and of '+nm+' denials of “before”, and each ¬(s < t) is swapped for s = t or t < s; spread into an or of ands, give how many ands it holds',
  f:x=>{ const n=wh(x); return n&&n>=2&&n<=9?Q(Math.pow(2,n)):null; },
  w:x=>{ const n=wh(x); return W_r38logic(Q(Math.pow(2,n)),[['the two cases of each denial are added, not multiplied',2*n],['the count is squared',n*n],['one and is counted for each case and one more for the whole',n+1]]); },
  ln:(x,p,r)=>'2 cases for each of '+qs(x)+': 2^'+qs(x)+' = '+r});
/* clearing: a some x above each of a terms and below each of b clears to every aᵢ below every bⱼ, a · b comparisons */
nl('38·logic.bounds',{cite:'the clearing technique',mk:()=>({b:pick([2,3,4,5])}),
  say:(p,x,nm)=>'in a dense order with no ends, an and says x is above each of '+nm+' terms and below each of '+p.b+' others; clearing the some x leaves “every lower term is below every upper one”: give how many comparisons that is',
  f:(x,p)=>{ const a=wh(x); return a&&a>=2&&a*p.b<=999?Q(a*p.b):null; },
  w:(x,p)=>{ const a=wh(x); return W_r38logic(Q(a*p.b),[['each term is compared with x alone',a+p.b],['only one upper term is used',a],['every pair of terms is compared, from either side',(a+p.b)*(a+p.b-1)/2]]); },
  ln:(x,p,r)=>qs(x)+' lower · '+p.b+' upper = '+r});
/* adding-only: try the counts of 3-stamps over one period of 5 for the first that leaves a multiple of 5 */
const K_r38logic=n=>{ for(let k=0;k<5;k++) if(3*k<=n&&(n-3*k)%5===0) return k; return null; };
nl('38·logic.stamps',{cite:'the adding-only technique',mk:()=>({}),
  say:(p,x,nm)=>'a postage of '+nm+' is to be made from stamps worth 3 and worth 5; trying the counts of 3s over one period of 5, from 0 to 4, give the fewest 3s that leave a multiple of 5',
  f:x=>{ const n=wh(x); if(!n||n<8||n>999) return null; const k=K_r38logic(n); return k&&n-3*k>=5?Q(k):null; },
  w:x=>{ const n=wh(x), k=K_r38logic(n); return W_r38logic(Q(k),[['the remainder by 5 is taken as the count of 3s',n%5],['the count of 5s is given',(n-3*k)/5],['the count is taken from the top of the period',5-k],['the remainder by 3 is taken',n%3]]); },
  ln:(x,p,r)=>qs(x)+' − 3 · '+r+' = '+(wh(x)-3*Number(r))+', a multiple of 5'});
/* small-world: an every over a world of m members is m cases, so k everys in a row are mᵏ */
nl('38·logic.cases',{cite:'the small-world technique',mk:()=>({k:pick([1,2,3])}),
  say:(p,x,nm)=>'a small world has '+nm+' members, and a statement’s body sits under '+p.k+' every'+(p.k===1?'':'s')+' in a row; give how many cases the search must try',
  f:(x,p)=>{ const m=wh(x); if(!m||m<2) return null; const r=Math.pow(m,p.k); return r<=999?Q(r):null; },
  w:(x,p)=>{ const m=wh(x); return W_r38logic(Q(Math.pow(m,p.k)),[['the everys are multiplied by the members, not raised',m*p.k],['the power is turned round',Math.pow(p.k,m)],['the members and the everys are added',m+p.k]]); },
  ln:(x,p,r)=>qs(x)+'^'+p.k+' = '+r});
/* forced-row: n rows for one key under a merge rule end as one, after n − 1 merges */
nl('38·logic.merges',{cite:'the forced-row technique',mk:()=>({}),
  say:(p,x,nm)=>'a table holds '+nm+' rows for one book, each with an unknown shelf, and the merge rule says a book stands on one shelf; give how many merges the rule forces before nothing changes',
  f:x=>{ const n=wh(x); return n&&n>=3&&n<=40?Q(n-1):null; },
  w:x=>{ const n=wh(x); return W_r38logic(Q(n-1),[['each row is counted as a merge',n],['every pair of rows is merged on its own',n*(n-1)/2],['one merge is taken to settle every row',1]]); },
  ln:(x,p,r)=>qs(x)+' rows to one: '+qs(x)+' − 1 = '+r});
/* plane-rules: a line meets a circle exactly when x² + bx + c = 0 has a root, b² − 4c ≥ 0 */
nl('38·logic.disc',{cite:'the plane-rules technique',mk:()=>({c:pick([1,2,3,4,5,6])}),
  say:(p,x,nm)=>'a circle meets a line where x² + '+nm+'x + '+p.c+' = 0; the some x clears to b² − 4c ≥ 0: give b² − 4c',
  f:(x,p)=>{ const b=wh(x); return b&&b*b-4*p.c>0&&b*b<=999?Q(b*b-4*p.c):null; },
  w:(x,p)=>{ const b=wh(x); return W_r38logic(Q(b*b-4*p.c),[['the 4 is left off',b*b-p.c],['4c is added, not taken off',b*b+4*p.c],['b is doubled, not squared',2*b-4*p.c]]); },
  ln:(x,p,r)=>qs(x)+'² − 4 · '+p.c+' = '+r+' ≥ 0: they meet'});
sd('38·logic.counts','38·logic','postages, sizes of worlds and rows',()=>pick([pick([8,9,11,13,14,17,19,22]),pick([2,3,4,5,6]),pick([3,4,5,6,7])]));
