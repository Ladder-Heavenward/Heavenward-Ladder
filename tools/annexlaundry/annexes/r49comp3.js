/* 49·comp3 How Does a Machine Label Every Word in a Sentence? (machine learning, rung 49). Techniques: stem-cutting, kind-tagging,
   fix-up, whole-labelling, overlap, seed-growing, head. No amount with a unit on the page, so no stations and no sources: number links
   on the page's counts. Numbers only from the page: k kinds and n words give kⁿ rows, the table about n · k · k pairs; a rule that
   fixes 120 and breaks 4 gains 116; chance as e to the score, e^7.5/e^5.0 = e^2.5; shared words taken as a share of the entry;
   n words take n shifts and n − 1 hangings.
   No link: stem-cutting rewrites spellings, not amounts; seed-growing ranks clues by the log of a ratio of counts, which is not exact. */
//@nl
const W_r49comp3=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isInteger(v)?Q(v):null):v; if(!q||!(q.p>0)||q.q>12||q.p>999||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
/* kind-tagging: k kinds on n words make kⁿ rows */
nl('49·comp3.rows',{cite:'the kind-tagging technique',mk:()=>({k:pick([2,3,4,5])}),
  say:(p,x,nm)=>'a tagger gives each word of a sentence one of '+p.k+' kinds, and the sentence has '+nm+' words; give how many rows of kinds there are to choose from',
  f:(x,p)=>{ const n=wh(x); return n!==null&&n>=2&&Math.pow(p.k,n)<=999?Q(Math.pow(p.k,n)):null; },
  w:(x,p)=>{ const n=wh(x); return W_r49comp3(Q(Math.pow(p.k,n)),[['the kinds are multiplied by the words',p.k*n],['the power is turned round',Math.pow(n,p.k)],['the table’s pairs are counted instead',n*p.k*p.k],['one word is left out of the power',Math.pow(p.k,n-1)],['the words are added to the kinds',n+p.k],['one row a kind is counted',p.k]]); },
  ln:(x,p,r)=>p.k+' to the power '+qs(x)+' = '+r});
/* kind-tagging: the table looks at about n · k · k pairs */
nl('49·comp3.pairs',{cite:'the kind-tagging technique',mk:()=>({k:pick([2,3,4,5,6])}),
  say:(p,x,nm)=>'a table finds the best row of kinds for a sentence of '+nm+' words with '+p.k+' kinds, weighing at each word every kind after every kind; give how many pairs of kinds it looks at',
  f:(x,p)=>{ const n=wh(x); return n!==null&&n>=2&&n*p.k*p.k<=999?Q(n*p.k*p.k):null; },
  w:(x,p)=>{ const n=wh(x); return W_r49comp3(Q(n*p.k*p.k),[['every row is counted instead',Math.pow(p.k,n)<=999?Math.pow(p.k,n):null],['each kind is weighed once at each word',n*p.k],['the kinds are squared and added to the words',n+p.k*p.k],['the words are squared, not the kinds',n*n*p.k],['the pairs are counted at one word only',p.k*p.k]]); },
  ln:(x,p,r)=>qs(x)+' × '+p.k+' × '+p.k+' = '+r});
/* fix-up: a rule's worth is the errors it fixes less the errors it makes */
nl('49·comp3.net',{cite:'the fix-up technique',mk:()=>({b:pick([1,2,3,4,5,6,9])}),
  say:(p,x,nm)=>'a fix-up rule tried on a tagged text fixes '+nm+' errors and makes '+p.b+' new '+(p.b===1?'one':'ones')+'; give the errors it removes net',
  f:(x,p)=>{ const n=wh(x); return n!==null&&n>p.b&&n<=999?Q(n-p.b):null; },
  w:(x,p)=>{ const n=wh(x); return W_r49comp3(Q(n-p.b),[['the errors made are added',n+p.b],['the errors made are ignored',n],['the errors made are taken off twice',n-2*p.b],['the errors made are counted, not the gain',p.b]]); },
  ln:(x,p,r)=>qs(x)+' − '+p.b+' = '+r});
/* whole-labelling: chance goes as e to the score, so two labellings' chances stand in the ratio e to the difference */
nl('49·comp3.power',{cite:'the whole-labelling technique',mk:()=>({s:pick([Q(1),Q(2),Q(5,2),Q(3),Q(9,2),Q(5)])}),
  say:(p,x,nm)=>'one labelling of a sentence scores '+nm+' and another '+qs(p.s)+', each the sum of its feature weights, and a labelling’s chance goes as e to its score; give the power of e that is the ratio of the first’s chance to the second’s',
  f:(x,p)=>x&&qlt(p.s,x)?qa(x,qn(p.s)):null,
  w:(x,p)=>W_r49comp3(qa(x,qn(p.s)),[['the scores are divided, not taken apart',qd(x,p.s)],['the scores are added, as for one labelling',qa(x,p.s)],['the first score alone is taken as the power',x],['the second score alone is taken as the power',p.s],['the scores are multiplied, as if dividing powers multiplied them',qm(x,p.s)]]),
  ln:(x,p,r)=>{ const b=v=>v.q===1?qs(v):'('+qs(v)+')'; return 'e^'+b(x)+' ÷ e^'+b(p.s)+' = e^('+qs(x)+' − '+qs(p.s)+'), power '+r; }});
/* overlap: shared words count as a share of the entry */
nl('49·comp3.overlap',{cite:'the overlap technique',mk:()=>({s:pick([1,2,3])}),
  say:(p,x,nm)=>'a dictionary entry for one sense has '+nm+' words once the small words are dropped, and '+p.s+' of them '+(p.s===1?'turns':'turn')+' up around the word in the sentence; give the overlap as a share of the entry',
  f:(x,p)=>{ const n=wh(x); if(n===null||n<=p.s||n>99) return null; const r=Q(p.s,n); return r.q<=12?r:null; },
  w:(x,p)=>{ const n=wh(x); return W_r49comp3(Q(p.s,n),[['the bare count of shared words is given',p.s],['the share is turned over',Q(n,p.s)],['the words not shared are set as the share',Q(n-p.s,n)],['the words not shared are counted',n-p.s],['the shared words are set over those not shared',Q(p.s,n-p.s)]]); },
  ln:(x,p,r)=>p.s+' ÷ '+qs(x)+' = '+r});
/* head: a sentence of n words takes n shifts and n − 1 hangings */
nl('49·comp3.moves',{cite:'the head technique',mk:()=>({}),
  say:(p,x,nm)=>'a pile with three moves, shift and two kinds of hang, builds the head links of a sentence of '+nm+' words; give how many moves it makes in all',
  f:x=>{ const n=wh(x); return n!==null&&n>=2&&2*n-1<=999?Q(2*n-1):null; },
  w:x=>{ const n=wh(x); return W_r49comp3(Q(2*n-1),[['only the shifts are counted',n],['the main verb is given a hanging too',2*n],['only the hangings are counted',n-1],['each word is taken to need a shift and both hangs',3*n]]); },
  ln:(x,p,r)=>qs(x)+' shifts + '+qs(x)+' − 1 hangings = '+r});
sd('49·comp3.counts','49·comp3','counts of words, errors and scores',()=>pick([pick([2,3,4,5,6,7,8,10,12]),pick([7,8,10,11,12,80,120]),pick([Q(7,2),Q(15,2),Q(6),Q(4)])]));
