/* 49·comp6 Can Sound Changes Be Put in Order? (theory of computing, rung 49). Techniques: two-setting, vowel-setting, chain,
   time-order, trigger-table, unwritten-kin, ranked-rule. No amount with a unit on the page, so no stations and no sources: number
   links on the page's counts. Numbers only from the page: a long vowel shortens third from the end (se-re-ni-ty); six spellings of old
   Greek said as one i; every proposed order of the rewrites is run over a word list (three changes in 3! orders); in a chain only the
   order where each step above runs first keeps every vowel apart; an echo vowel copied into a cluster (hipres to hiperes).
   No link: two-setting and trigger-table sort words and rewrite sounds, and ranked-rule compares rows as a dictionary does, choosing
   an output rather than giving an amount. */
//@nl
const W_r49comp6=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isInteger(v)?Q(v):null):v; if(!q||!(q.p>0)||q.q>12||q.p>999||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
const F_r49comp6=n=>{ let f=1; for(let i=2;i<=n;i++) f*=i; return f; };
/* vowel-setting: in a word of n syllables the vowel third from the end is syllable n − 2 from the start */
nl('49·comp6.third',{cite:'the vowel-setting technique',mk:()=>({}),
  say:(p,x,nm)=>'a word has '+nm+' syllables, and a long vowel shortens when it stands third from the end; give which syllable that is, counted from the start',
  f:x=>{ const n=wh(x); return n!==null&&n>=4&&n<=12?Q(n-2):null; },
  w:x=>{ const n=wh(x); return W_r49comp6(Q(n-2),[['third from the start is taken',3],['three are taken off the count',n-3],['the last but one is taken',n-1],['the vowel is taken to shorten in the first syllable',1]]); },
  ln:(x,p,r)=>qs(x)+' − 3 + 1 = '+r});
/* vowel-setting: a merger of n spelled vowels into one sound loses n − 1 contrasts that the spelling keeps */
nl('49·comp6.merge',{cite:'the vowel-setting technique',mk:()=>({}),
  say:(p,x,nm)=>'a spelling fixed before a merger writes '+nm+' vowels in different ways, and speech now says them all as one; give how many contrasts the spelling keeps that speech has lost',
  f:x=>{ const n=wh(x); return n!==null&&n>=3&&n<=12?Q(n-1):null; },
  w:x=>{ const n=wh(x); return W_r49comp6(Q(n-1),[['every spelled vowel is counted as lost',n],['the one sound left is counted as the loss',1],['the pairs of spellings are counted',n*(n-1)/2],['the one sound left is counted with the spellings',n+1]]); },
  ln:(x,p,r)=>qs(x)+' ways fall to 1: '+qs(x)+' − 1 = '+r});
/* time-order: every proposed order of n changes is run over the word list, n! orders */
nl('49·comp6.orders',{cite:'the time-order technique',mk:()=>({}),
  say:(p,x,nm)=>'a word list is to be run through '+nm+' sound changes in every proposed order, so that the orders the words rule out can be struck; give how many orders there are to run',
  f:x=>{ const n=wh(x); return n!==null&&n>=3&&n<=6?Q(F_r49comp6(n)):null; },
  w:x=>{ const n=wh(x); return W_r49comp6(Q(F_r49comp6(n)),[['the changes are taken in pairs, each pair one way',n*(n-1)/2],['the count is squared',n*n],['each change is taken as run or not',Math.pow(2,n)],['the first change is taken as fixed',F_r49comp6(n-1)],['each change is taken to go first once',n],['the order the words keep is left out',F_r49comp6(n)-1]]); },
  ln:(x,p,r)=>qs(x)+'! = '+r});
/* chain: of the n! orders of n chain steps, only one keeps every vowel apart; the rest are ruled out */
nl('49·comp6.chain',{cite:'the chain technique',mk:()=>({}),
  say:(p,x,nm)=>'a chain of '+nm+' vowel steps, each landing where the next one started, keeps every vowel apart only when each step runs before the step that lands on its start; give how many orders of the steps merge two vowels',
  f:x=>{ const n=wh(x); return n!==null&&n>=2&&n<=6?Q(F_r49comp6(n)-1):null; },
  w:x=>{ const n=wh(x); return W_r49comp6(Q(F_r49comp6(n)-1),[['all the orders are counted, the right one too',F_r49comp6(n)],['only the order exactly backward is counted as merging',1],['the steps are counted, not the orders',n],['one order a step is taken to go wrong',n-1],['the steps are counted in pairs',n*(n-1)/2]]); },
  ln:(x,p,r)=>qs(x)+'! − 1 = '+r});
/* unwritten-kin: an echo vowel copied into each cluster lengthens the word by one sound a cluster */
nl('49·comp6.echo',{cite:'the unwritten-kin technique',mk:()=>({c:pick([1,2,3])}),
  say:(p,x,nm)=>'a stem has '+nm+' sounds and '+p.c+(p.c===1?' cluster':' clusters')+' of a stop or hiss before r, w or n, and the vowel after each cluster is copied into it; give how many sounds are said',
  f:(x,p)=>{ const n=wh(x); return n!==null&&n>=2*p.c+1&&n<=40?Q(n+p.c):null; },
  w:(x,p)=>{ const n=wh(x); return W_r49comp6(Q(n+p.c),[['the copy is taken to replace a sound, not add one',n],['the vowel is copied both sides of each cluster',n+2*p.c],['one vowel is taken to serve every cluster',n+1],['each cluster is taken to lose a sound',n-p.c]]); },
  ln:(x,p,r)=>qs(x)+' + '+p.c+' = '+r});
sd('49·comp6.counts','49·comp6','counts of sounds, syllables and changes',()=>pick([pick([2,3,4,5,6]),pick([4,5,6,7,8]),pick([6,9,12,20])]));
