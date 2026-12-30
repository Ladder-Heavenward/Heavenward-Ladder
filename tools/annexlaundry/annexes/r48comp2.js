/* 48·comp2 How Can Programs Be Calculated Like Algebra? (computing, rung 48). Techniques: fold-fusion, unfold, rest, calculating,
   least-answer, four-register, arrows-into.
   Numbers from the page: (1000 ·) after sum is fold((a, z) ↦ 1000a + z, 0), kilograms to grams in one walk; digits(472) = [2, 7, 4],
   13 in twos is [1, 0, 1, 1], one item per step until the seed is 0; tails of a list of n items are n + 1 lists; insert(3, [1, 2, 5, 8])
   takes three steps; every run of n days, about n²/2 runs and n³/6 summing steps, against n for the scan; while x ≠ 0, x ← x − 2 ends
   from even x ≥ 0, and wₖ is defined on 0, 2, …, 2k − 2.
   No station: the page's one amount with a unit is fold-fusion's kilograms to grams, and the walk shows 8,000 grams as 8 kilograms,
   so that step reads as doing nothing; the rest are counts, taken as number links.
   No link: fold-fusion, as above; the four-register technique runs a feeding term step by step, and the arrows-into technique builds categories; neither
   hands over a count the page works with. */
//@nl
const W_r48comp2=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isInteger(v)?Q(v):null):v; if(!q||!(q.p>0)||!(q.q>=1)||q.q>12||q.p>999||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
const PW_r48comp2=x=>{ const n=wh(x); return n!==null&&n>0?n:null; };
/* unfold: digits in tens, last first, one item a step until the seed is 0 */
nl('48·comp2.digits',{cite:'the unfold technique',mk:()=>({}),
  say:(p,x,nm)=>'an unfold starts from the seed '+nm+', stops when the seed is 0, and otherwise gives the seed’s last digit in tens and keeps the rest as the next seed; give how many items the list it builds has',
  f:x=>{ const n=PW_r48comp2(x); return n&&n<=99999?Q(String(n).length):null; },
  w:x=>{ const n=PW_r48comp2(x), d=String(n).length; return W_r48comp2(Q(d),[['the stop at 0 is counted as an item',d+1],['the last digit is given, not the number of items',n%10],['the first step’s next seed is given',Math.floor(n/10)],['one item is dropped, as if the first digit were the seed left',d-1]]); },
  ln:(x,p,r)=>'digits of '+qs(x)+', one a step until 0: '+r});
/* unfold: digits in twos, n ↦ (n mod 2, n div 2) */
nl('48·comp2.twos',{cite:'the unfold technique',mk:()=>({}),
  say:(p,x,nm)=>'an unfold starts from the seed '+nm+', stops when the seed is 0, and otherwise gives the seed mod 2 and keeps the seed div 2 as the next seed; give how many digits in twos it hands out',
  f:x=>{ const n=PW_r48comp2(x); return n&&n<=99999?Q(n.toString(2).length):null; },
  w:x=>{ const n=PW_r48comp2(x), b=n.toString(2).length; return W_r48comp2(Q(b),[['the digits in tens are counted instead',String(n).length],['the stop at 0 is counted as a digit',b+1],['only the 1s are counted',n.toString(2).split('1').length-1],['the seed is halved once and given',Math.floor(n/2)]]); },
  ln:(x,p,r)=>qs(x)+' in twos is '+PW_r48comp2(x).toString(2)+': '+r+' digits'});
/* rest: the tails of a list of n items are n + 1 lists, the empty one last */
nl('48·comp2.tails',{cite:'the rest technique',mk:()=>({}),
  say:(p,x,nm)=>'a fold with the rest builds the tails of a list of '+nm+' items, every list from one item to the end and the empty list; give how many lists it gives',
  f:x=>{ const n=PW_r48comp2(x); return n&&n<=998?Q(n+1):null; },
  w:x=>{ const n=PW_r48comp2(x); return W_r48comp2(Q(n+1),[['the empty list is left out',n],['the empty list and the whole list are both left out',n-1],['every run is counted, not only the tails',n*(n+1)/2]]); },
  ln:(x,p,r)=>qs(x)+' tails and the empty list: '+r});
/* rest: an unfold that may finish inserts after k smaller items in k + 1 steps */
nl('48·comp2.insert',{cite:'the rest technique',mk:()=>({L:pick([8,10,12,20,30])}),
  say:(p,x,nm)=>'a new name goes into a sorted list of '+p.L+' names, after '+nm+' smaller ones, by an unfold that finishes as soon as the name has its place; give how many steps it takes',
  f:(x,p)=>{ const k=PW_r48comp2(x); return k&&k<p.L?Q(k+1):null; },
  w:(x,p)=>{ const k=PW_r48comp2(x); return W_r48comp2(Q(k+1),[['the list is copied to the end, as a plain unfold would',p.L+1],['the step that places the name is not counted',k],['the names after it are counted, not before',p.L-k+1]]); },
  ln:(x,p,r)=>qs(x)+' steps past the smaller names and one to place it: '+r});
/* calculating: every run of n days in a row, the empty run left out, is n(n + 1)/2 runs */
nl('48·comp2.runs',{cite:'the calculating technique',mk:()=>({}),
  say:(p,x,nm)=>'the plain program lists every run of days in a row from a list of '+nm+' days, the empty run left out; give how many runs it lists',
  f:x=>{ const n=PW_r48comp2(x); return n&&n>=2&&n<=44?Q(n*(n+1)/2):null; },
  w:x=>{ const n=PW_r48comp2(x); return W_r48comp2(Q(n*(n+1)/2),[['the page’s “about n²/2” is taken as exact',Q(n*n,2)],['runs of one day are left out',n*(n-1)/2],['every start is paired with every end, in either order',n*n]]); },
  ln:(x,p,r)=>qs(x)+' · '+(PW_r48comp2(x)+1)+' ÷ 2 = '+r});
/* calculating: summing every run costs 1 + 3 + 6 + … = n(n + 1)(n + 2)/6 steps, against n for the scan */
nl('48·comp2.steps',{cite:'the calculating technique',mk:()=>({}),
  say:(p,x,nm)=>'the plain program sums every run of days in a row from a list of '+nm+' days, one step for each day of each run; give how many steps the summing takes',
  f:x=>{ const n=PW_r48comp2(x); return n&&n>=2&&n<=16?Q(n*(n+1)*(n+2)/6):null; },
  w:x=>{ const n=PW_r48comp2(x); return W_r48comp2(Q(n*(n+1)*(n+2)/6),[['the page’s “about n³/6” is taken as exact',Q(n*n*n,6)],['the runs are counted, not the steps',n*(n+1)/2],['the scan’s steps are given',n]]); },
  ln:(x,p,r)=>qs(x)+' · '+(PW_r48comp2(x)+1)+' · '+(PW_r48comp2(x)+2)+' ÷ 6 = '+r});
/* least-answer: w_k is defined on 0, 2, …, 2k − 2, so an even x is first reached at k = x/2 + 1 */
nl('48·comp2.least',{cite:'the least-answer technique',mk:()=>({}),
  say:(p,x,nm)=>'the loop while x ≠ 0, x ← x − 2 has meaning the union of w₀, w₁, w₂, …, each F of the one before and w₀ defined nowhere; give the first k for which wₖ is defined at x = '+nm,
  f:x=>{ const n=PW_r48comp2(x); return n&&n%2===0&&n<=998?Q(n/2+1):null; },
  w:x=>{ const n=PW_r48comp2(x); return W_r48comp2(Q(n/2+1),[['the turns are given, not the step that first holds them',n/2],['each step is taken to add one input, not one even input',n+1],['the input itself is given',n]]); },
  ln:(x,p,r)=>'wₖ holds 0, 2, …, 2k − 2: '+qs(x)+' ÷ 2 + 1 = '+r});
sd('48·comp2.counts','48·comp2','list lengths and seeds',()=>pick([pick([3,4,5,6,8,10,12]),pick([13,47,472,1000,2026]),pick([2,4,6,8,10,20])]));
