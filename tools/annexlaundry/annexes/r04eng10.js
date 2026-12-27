/* 4·eng10 How Many Copies Does It Take to Blame One? (design methods, rung 4: whole numbers only). Techniques: one-copy, two-copy,
   odd-one, meant-and-done. No amount with a real unit on the page (the gauge readings in marks are made up), so no stations and no
   sources: number links on the counts the page works with. Numbers only from the page: three gauges, at most one failed, 1 + 3 = 4
   cases; to name f failed copies the sound ones must outnumber them, n = f + f + 1 (3 copies name 1, 5 name 2); 12 steps commanded,
   9 pulses counted, 3 slipped.
   No link: the one-copy technique (2 states, 1 reading) and the two-copy technique (4 − 1 = 3 cases, a difference leaving 2 open)
   work on fixed counts for one or two copies, with nothing to carry in; their case count for n copies is the odd-one link below. */
//@nl
const W_r04eng10=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isInteger(v)&&v>=0?Q(v):null):v; if(!q||q.q!==1||q.p>999||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
/* odd-one: n independent copies, at most one failed: all sound, or one of the n failed */
nl('4·eng10.cases',{cite:'the odd-one technique',mk:()=>({}),
  say:(p,x,nm)=>'a set of '+nm+' independent gauges is read side by side, each sound or failed, with at most one failed at a time; give how many cases are left to tell apart',
  f:x=>{ const n=wh(x); return n&&n>=2&&n<=40?Q(n+1):null; },
  w:x=>{ const n=wh(x); return W_r04eng10(Q(n+1),[['every mix of sound and failed is counted, though at most one fails',n<=9?Math.pow(2,n):null],['the case with all sound is left out',n],['each gauge is counted twice, once sound and once failed',2*n],['a case is taken off for all failed, as with two gauges',n-1]]); },
  ln:(x,p,r)=>'all sound: 1 case; one failed: '+qs(x)+' cases; 1 + '+qs(x)+' = '+r});
/* odd-one: to name f failed copies, at least f + f + 1 copies */
nl('4·eng10.need',{cite:'the odd-one technique',mk:()=>({}),
  say:(p,x,nm)=>'a set of independent copies must still name the failed ones when the count of failed copies is '+nm+'; the failed ones may agree on one wrong value, so the sound ones must outnumber them: give the fewest copies needed',
  f:x=>{ const n=wh(x); return n&&n>=1&&n<=60?Q(2*n+1):null; },
  w:x=>{ const n=wh(x); return W_r04eng10(Q(2*n+1),[['the sound copies are taken to need only to match the failed ones, not outnumber them',2*n],['one sound copy is taken to outvote all the failed ones',n+1],['two sound copies are added for each failed one',3*n],['only the failed copies are counted',n],['the voter is counted as one more copy',2*n+2]]); },
  ln:(x,p,r)=>'copies = f + f + 1 = '+qs(x)+' + '+qs(x)+' + 1 = '+r});
/* odd-one: n copies name at most the f with f + f + 1 at most n */
nl('4·eng10.name',{cite:'the odd-one technique',mk:()=>({}),
  say:(p,x,nm)=>'a voter compares '+nm+' independent copies, and the sound ones must outnumber the failed; give the most failed copies it can name at once',
  f:x=>{ const n=wh(x); return n&&n>=3&&n<=99?Q(Math.floor((n-1)/2)):null; },
  w:x=>{ const n=wh(x); return W_r04eng10(Q(Math.floor((n-1)/2)),[['half the copies, rounded up, are taken as able to fail, though then the sound ones do not outnumber them',Math.ceil(n/2)],['all but one copy are taken as able to fail',n-1],['the copies are taken to name none, as a pair names none',0],['every copy is taken as able to be named',n]]); },
  ln:(x,p,r)=>{ const f=Math.floor((wh(x)-1)/2); return 'f + f + 1 at most '+qs(x)+': '+f+' + '+f+' + 1 = '+(2*f+1)+', so f = '+r; }});
/* meant-and-done: steps commanded against pulses counted */
nl('4·eng10.slip',{cite:'the meant-and-done technique',mk:()=>({c:pick([6,8,9,10,12,15,20,30])}),
  say:(p,x,nm)=>'a paper drive is commanded '+nm+' steps, and a sensor turned by the paper counts '+p.c+' pulses, one for each step the paper really moved; give how many steps slipped',
  f:(x,p)=>{ const n=wh(x); return n&&n>p.c&&n<=999?Q(n-p.c):null; },
  w:(x,p)=>{ const n=wh(x); return W_r04eng10(Q(n-p.c),[['the pulses are added to the steps commanded',n+p.c],['the pulses counted are given, not the slip',p.c],['the steps commanded are given, as if the count were not looked at',n]]); },
  ln:(x,p,r)=>'slipped = commanded − counted = '+qs(x)+' − '+p.c+' = '+r});
sd('4·eng10.copies','4·eng10','counts of copies and steps',()=>pick([pick([1,2,3,4,5,7]),pick([12,15,16,20,24,40])]));
