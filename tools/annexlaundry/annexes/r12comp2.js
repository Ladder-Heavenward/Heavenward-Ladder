/* 12·comp2 Can Every Small Machine Be Written as a Pattern? (theory of computing, rung 12). Techniques: machine-to-pattern, wildcard,
   blow-up, whole-word, keyword-rule, choice-tree, clock-region. No amount with a unit on the page, so no stations and no sources:
   number links only, on the counts the page works with. Numbers only from the page: n letters leave n − 1 gaps, each cut or not, so
   2ⁿ⁻¹ ways to match (a+)+b; a filter that blocked 6 words, 5 of them innocent; a state machine needs a link from each state to every
   other; a clock compared with whole numbers up to c falls in 2c + 2 regions (62 for 30).
   No link: machine-to-pattern, wildcard and keyword-rule work on strings, not on amounts. */
//@nl
const W3_r12comp2=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isInteger(v)&&v>0?Q(v):null):v; if(!q||!(q.p>0)||q.p>999||q.q>12||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
/* blow-up: n letters of a and no b; every way to cut them into runs, 2ⁿ⁻¹, is tried before the matcher says no */
nl('12·comp2.splits',{cite:'the blow-up technique',mk:()=>({}),
  say:(p,x,nm)=>'a backtracking matcher checks the pattern (a+)+b against '+nm+' letters a and no b; give how many ways of cutting the letters into runs it tries before it says no',
  f:x=>{ const n=wh(x); return n&&n>=2&&n<=10?Q(Math.pow(2,n-1)):null; },
  w:x=>{ const n=wh(x); return W3_r12comp2(Q(Math.pow(2,n-1)),[['the letters are counted as the places to cut, not the gaps between them',Math.pow(2,n)],['only the gaps are counted, not the ways to cut them',n-1],['each gap is taken to add two ways, not double them',2*(n-1)],['the ways are taken to grow as the square of the letters',n*n]]); },
  ln:(x,p,r)=>qs(x)+' − 1 gaps, each cut or not: 2 to the power '+(wh(x)-1)+' = '+r});
/* whole-word: of the texts a filter blocks, the share that were innocent */
nl('12·comp2.false',{cite:'the whole-word technique',mk:()=>({k:pick([1,2,3])}),
  say:(p,x,nm)=>'a filter that looks for a string anywhere blocks '+nm+' words on a list of ordinary words, and '+p.k+' of them '+(p.k===1?'is':'are')+' the rude word it was meant to block; give the share of the blocks that were innocent',
  f:(x,p)=>{ const n=wh(x); return n&&n>p.k&&n<=12?Q(n-p.k,n):null; },
  w:(x,p)=>{ const n=wh(x); return W3_r12comp2(Q(n-p.k,n),[['the share meant to be blocked is given',Q(p.k,n)],['the count of innocent words is given, not their share',n-p.k],['the innocent are put over the meant, not over all the blocks',Q(n-p.k,p.k)]]); },
  ln:(x,p,r)=>'('+qs(x)+' − '+p.k+') ÷ '+qs(x)+' = '+r});
/* choice-tree: a state machine needs a link from each state to every other */
nl('12·comp2.links',{cite:'the choice-tree technique',mk:()=>({}),
  say:(p,x,nm)=>'a game character has '+nm+' behaviours, written as a state machine that needs a link from each state to every other; give the links it needs',
  f:x=>{ const n=wh(x); return n&&n>=2&&n<=30?Q(n*(n-1)):null; },
  w:x=>{ const n=wh(x); return W3_r12comp2(Q(n*(n-1)),[['each pair is given one link, not one each way',n*(n-1)/2],['a link is counted from each state to itself too',n*n],['each state is given one link on, as a tree adds one branch',n-1]]); },
  ln:(x,p,r)=>qs(x)+' × ('+qs(x)+' − 1) = '+r});
/* clock-region: a clock compared with whole numbers up to c falls in c + 1 whole values, c gaps between them and one beyond */
nl('12·comp2.regions',{cite:'the clock-region technique',mk:()=>({}),
  say:(p,x,nm)=>'a machine’s one clock is compared only with whole numbers, the largest of them '+nm+'; give how many regions its values fall in',
  f:x=>{ const n=wh(x); return n&&n>=1&&n<=400?Q(2*n+2):null; },
  w:x=>{ const n=wh(x); return W3_r12comp2(Q(2*n+2),[['only the whole values are counted',n+1],['the region beyond the largest number is left out',2*n+1],['the values from 0 to 1 are left out',2*n]]); },
  ln:(x,p,r)=>qs(x)+' + 1 whole values, '+qs(x)+' gaps and one beyond: 2 × '+qs(x)+' + 2 = '+r});
sd('12·comp2.counts','12·comp2','letters, words blocked, behaviours and clock limits',()=>pick([pick([3,4,5,6,8,10]),pick([5,6,8,10,12]),pick([10,20,30,60])]));
