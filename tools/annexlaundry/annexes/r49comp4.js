/* 49·comp4 How Does a Machine Line up Two Languages? (machine learning, rung 49). Techniques: length-pairing, word-link, three-ways,
   shared-runs, fixed-passage. No amount with a unit on the page, so no stations and no sources: number links on the page's counts.
   Numbers only from the page: about nine pairings in ten one to one; every chance 1/3 at the start for three French words;
   n(n − 1) rewrite rule sets against 2n through the claim (n = 10: 90 against 20); runs of one to four words in a six-word output
   (6, 5, 4, 3 runs); a run counted no more times than in the reference ("the the the" scores 2/3).
   No link: the length gap is scaled by a square root and the bell's chance is not exact; the fourth root of the product of shares and
   the length factor e^(1 − r/c) are not exact; fixed-passage reads sound matches, not amounts. */
//@nl
const W_r49comp4=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isInteger(v)?Q(v):null):v; if(!q||!(q.p>0)||q.q>12||q.p>999||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
/* length-pairing: about nine pairings in ten are one to one */
nl('49·comp4.ones',{cite:'the length-pairing technique',mk:()=>({}),
  say:(p,x,nm)=>'two texts pair up in '+nm+' pairings, and about nine pairings in ten are one sentence to one; give about how many are one to one',
  f:x=>{ const n=wh(x); return n!==null&&n>=10&&n%10===0&&n<=999?Q(9*n/10):null; },
  w:x=>{ const n=wh(x); return W_r49comp4(Q(9*n/10),[['the pairings that are not one to one are counted',n/10],['every pairing is taken as one to one',n],['the one-to-two share, about one in eleven, is used',n%11===0?n/11:null],['nine in ten is taken off the count',n-9],['one in ten is taken off twice',8*n/10]]); },
  ln:(x,p,r)=>'9/10 × '+qs(x)+' = '+r});
/* word-link: every word of one language starts equally likely to translate every word of the other */
nl('49·comp4.start',{cite:'the word-link technique',mk:()=>({}),
  say:(p,x,nm)=>'the paired sentences hold '+nm+' different words of the second language, and guess and refit starts with every one of them equally likely to translate each word of the first; give that starting chance',
  f:x=>{ const n=wh(x); return n!==null&&n>=2&&n<=12?Q(1,n):null; },
  w:x=>{ const n=wh(x); return W_r49comp4(Q(1,n),[['each pair of words is taken as even, a half',Q(1,2)],['the count of words is given, not the chance',n],['one word is left out of the share',n>2?Q(1,n-1):null],['every word is given the whole chance',1],['a word with no partner is counted as one more choice',Q(1,n+1)]]); },
  ln:(x,p,r)=>'1 ÷ '+qs(x)+' = '+r});
/* three-ways: rewriting trees needs one rule set per ordered pair of languages, n(n − 1) */
nl('49·comp4.rules',{cite:'the three-ways technique',mk:()=>({}),
  say:(p,x,nm)=>'a translator among '+nm+' languages rewrites trees, with one set of rewrite rules for each ordered pair of languages; give how many rule sets it needs',
  f:x=>{ const n=wh(x); return n!==null&&n>=3&&n*(n-1)<=999?Q(n*(n-1)):null; },
  w:x=>{ const n=wh(x); return W_r49comp4(Q(n*(n-1)),[['each language is taken in and out of a claim',2*n],['a language is paired with itself too',n*n],['each pair is counted once, not each way',n*(n-1)/2],['one rule set a language is counted',n],['the claim’s sets are added on as well',n*(n-1)+2*n]]); },
  ln:(x,p,r)=>qs(x)+' × ('+qs(x)+' − 1) = '+r});
/* three-ways: going through the claim saves n(n − 1) − 2n = n(n − 3) rule sets */
nl('49·comp4.saved',{cite:'the three-ways technique',mk:()=>({}),
  say:(p,x,nm)=>'among '+nm+' languages, rewriting trees takes a rule set for each ordered pair, and going through a claim takes one set in and one out for each language; give how many sets the claim saves',
  f:x=>{ const n=wh(x); return n!==null&&n>=4&&n*(n-1)<=999?Q(n*(n-3)):null; },
  w:x=>{ const n=wh(x); return W_r49comp4(Q(n*(n-3)),[['the claim’s sets are given, not the saving',2*n],['the pair sets are given, not the saving',n*(n-1)],['the claim is taken to need one set a language',n*(n-2)],['each pair is counted once, not each way',n*(n-1)/2-2*n],['the claim’s sets are added, not taken off',n*(n-1)+2*n],['one set a language is taken off',n*(n-1)-n]]); },
  ln:(x,p,r)=>qs(x)+' × ('+qs(x)+' − 1) − 2 × '+qs(x)+' = '+r});
/* shared-runs: an output of c words has c − k + 1 runs of k words */
nl('49·comp4.runs',{cite:'the shared-runs technique',mk:()=>({k:pick([2,3,4])}),
  say:(p,x,nm)=>'a machine’s output is '+nm+' words long; give how many runs of '+p.k+' words side by side it holds, the runs that are checked against a person’s version',
  f:(x,p)=>{ const n=wh(x); return n!==null&&n>p.k&&n<=999?Q(n-p.k+1):null; },
  w:(x,p)=>{ const n=wh(x); return W_r49comp4(Q(n-p.k+1),[['every word is taken to start a run',n],['the words are cut into runs that do not overlap',n%p.k===0?n/p.k:null],['the run’s length is taken off with no 1 added back',n-p.k],['one run too many is counted',n-p.k+2],['one word is taken off whatever the run’s length',n-1]]); },
  ln:(x,p,r)=>qs(x)+' − '+p.k+' + 1 = '+r});
/* shared-runs: a word repeated n times, held m times by the person's version, counts m times only */
nl('49·comp4.clip',{cite:'the shared-runs technique',mk:()=>({m:pick([1,2,3])}),
  say:(p,x,nm)=>'an output is one word said '+nm+' times over, and the person’s version holds that word '+p.m+(p.m===1?' time':' times')+'; give the output’s share for single words, each run counted no more times than in the person’s version',
  f:(x,p)=>{ const n=wh(x); return n!==null&&n>p.m&&n<=12?Q(p.m,n):null; },
  w:(x,p)=>{ const n=wh(x); return W_r49comp4(Q(p.m,n),[['the count is not limited, so every word is taken as shared',1],['the word is counted once only',Q(1,n)],['the share is turned over',Q(n,p.m)],['the words over the limit are given as the share',Q(n-p.m,n)]]); },
  ln:(x,p,r)=>p.m+' of '+qs(x)+' counted: '+p.m+' ÷ '+qs(x)+' = '+r});
sd('49·comp4.counts','49·comp4','counts of pairings, words and languages',()=>pick([pick([3,4,5,6,7,8,10]),pick([10,20,30,40,50,100]),pick([6,9,12,20])]));
