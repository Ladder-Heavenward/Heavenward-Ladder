/* 30·eng4 How Do Odds Fix a Message and Make a Key? (design methods, rung 30). Techniques: most-likely-word, nearest-word,
   fair-draw, climbing.
   No amount with a unit on the page, so no stations and no sources: number links only, on the chances and counts the page works
   with. Numbers only from the page: each step in the gap multiplies the arrival chance by p/(1 − p) (0.1 gives 1/9); words kept
   2t + 1 apart mend t slips, words 2 apart only show one; a fair-drawn key of 8 bits is one of 2⁸ = 256; weighted products turned
   around give the chance each word was sent. Made-up cases: the second word's weighted product in the turn-around link.
   No link: the climbing technique only names where the move goes next (cycles, finite fields) and has nothing to count. */
//@nl
const W_r30eng4=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isInteger(v)?Q(v):null):v; if(!q||!(q.p>0)||!(q.q>=1)||q.q>12||q.p>999||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
const R_r30eng4=r=>r&&r.p>0&&r.q>=1&&r.q<=12&&r.p<=999?r:null;
/* nearest-word: one more step in the gap multiplies the arrival chance by p/(1 − p) */
nl('30·eng4.step',{cite:'the nearest-word technique',mk:()=>({}),
  say:(p,x,nm)=>'every place of a word slips with the same chance, '+nm+', a 0 to a 1 as often as a 1 to a 0; give the factor by which each step in the gap multiplies a valid word’s arrival chance',
  f:x=>qpos(x)&&qlt(x,Q(1,2))?R_r30eng4(qd(x,qsub(Q(1),x))):null,
  w:x=>W_r30eng4(qd(x,qsub(Q(1),x)),[['the slip chance itself is taken',x],['the factor is turned upside down',qd(qsub(Q(1),x),x)],['the chance of no slip is taken',qsub(Q(1),x)]]),
  ln:(x,p,r)=>'p/(1 − p) = '+qs(x)+'/'+qs(qsub(Q(1),x))+' = '+r});
/* nearest-word: words kept d apart mend (d − 1)/2 slips, rounded down */
nl('30·eng4.mend',{cite:'the nearest-word technique',mk:()=>({}),
  say:(p,x,nm)=>'the valid words of a code are kept at least '+nm+' places apart and every place slips with the same small chance; give how many slips the nearest valid word always mends',
  f:x=>{ const n=wh(x); return n&&n>=3&&n<=999?Q(Math.floor((n-1)/2)):null; },
  w:x=>{ const n=wh(x); return W_r30eng4(Q(Math.floor((n-1)/2)),[['every slip short of the gap is taken as mended',n-1],['half the gap is taken, rounded up',Math.ceil(n/2)],['one slip a step of the gap is taken',n],['the slips shown are counted, not those mended',n-1>Math.floor((n-1)/2)?n-1:null]]); },
  ln:(x,p,r)=>'('+qs(x)+' − 1)/2, rounded down = '+r});
/* nearest-word: to mend t slips keep the words 2t + 1 apart */
nl('30·eng4.apart',{cite:'the nearest-word technique',mk:()=>({}),
  say:(p,x,nm)=>'a code must mend any '+nm+' slips in a word by picking the nearest valid word; give the least gap its valid words must keep',
  f:x=>{ const n=wh(x); return n&&n>=1&&2*n+1<=999?Q(2*n+1):null; },
  w:x=>{ const n=wh(x); return W_r30eng4(Q(2*n+1),[['the words are kept 2t apart, which only shows the last slip',2*n],['one more place than the slips is taken',n+1],['two more are added, as if each end needed one',2*n+2]]); },
  ln:(x,p,r)=>'2 · '+qs(x)+' + 1 = '+r});
/* fair-draw: a key of n independent fair bits is one of 2ⁿ */
nl('30·eng4.keys',{cite:'the fair-draw technique',mk:()=>({}),
  say:(p,x,nm)=>'a key of '+nm+' bits is fair-drawn, every bit a 0 or a 1 with even chance and each independent of the last; give how many keys are equally likely',
  f:x=>{ const n=wh(x); return n&&n>=2&&n<=9?Q(Math.pow(2,n)):null; },
  w:x=>{ const n=wh(x); return W_r30eng4(Q(Math.pow(2,n)),[['the bits are doubled, not two raised to their number',2*n],['the bits are squared',n*n],['one bit is left out of the power',Math.pow(2,n-1)]]); },
  ln:(x,p,r)=>'2^'+qs(x)+' = '+r});
/* most-likely-word: turning the odds around, the weighted products shared out over their sum */
nl('30·eng4.turn',{cite:'the most-likely-word technique',mk:()=>({b:pick([1,2,3,5])}),
  say:(p,x,nm)=>'a reading could have come from one of two valid words, whose arrival chances weighted by use are '+nm+' and '+p.b+' in ten thousand; give the chance the first word was sent',
  f:(x,p)=>{ const n=wh(x); return n&&n>=1&&n+p.b<=12?Q(n,n+p.b):null; },
  w:(x,p)=>{ const n=wh(x); return W_r30eng4(Q(n,n+p.b),[['the odds are given, not the chance',Q(n,p.b)],['the second word’s chance is given',Q(p.b,n+p.b)],['the weighted product is left as it is, out of ten thousand',Q(n,10000)],['the first word’s share is taken as a half, since there are two words',Q(1,2)]]); },
  ln:(x,p,r)=>qs(x)+'/('+qs(x)+' + '+p.b+') = '+r});
sd('30·eng4.counts','30·eng4','slip chances, gaps, slips and bits',()=>pick([pick([Q(1,10),Q(1,5),Q(1,4),Q(1,3),Q(1,6),Q(1,8)]),pick([3,5,7,9,11]),pick([1,2,3,4]),pick([4,5,6,7,8])]));
