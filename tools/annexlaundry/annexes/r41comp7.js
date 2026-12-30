/* 41·comp7 What Can Be Proved About Time and Space Themselves? (theory of computing). Techniques: padding, packing, gap,
   crossing-list, adversary-and-average, transcript-block. No amount with a unit on the page, so no stations and no sources: number
   links on the counts the page works with. Numbers only from the page: x # 1^(2ⁿ); about n + t(n)/c steps after packing; stretches
   3, 8, 256, 2²⁵⁶, each the 2-power of the one before; 2^m palindromes x 0^m x̄ with n = 3m, about n²/(36 log₂ q) steps on one tape;
   (n + 1)/2 looks on average; n + 1 bits to compare two calendars, at most 2ᶜ blocks for c bits. All techniques linked. */
//@nl
const W_r41comp7=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isInteger(v)?Q(v):null):v; if(!q||!(q.p>0)||q.q>12||q.p>999||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
/* padding: an input of n letters, then #, then 2ⁿ filler marks */
nl('41·comp7.pad',{cite:'the padding technique',mk:()=>({}),
  say:(p,x,nm)=>'an input of '+nm+' letters is padded by writing # after it and then 2 to the power of its length in filler marks; give the length of the padded input',
  f:x=>{ const n=wh(x); return n!==null&&n>=2&&n<=9?Q(n+1+Math.pow(2,n)):null; },
  w:x=>{ const n=wh(x); return W_r41comp7(Q(n+1+Math.pow(2,n)),[['only the filler is counted',Math.pow(2,n)],['the # is forgotten',n+Math.pow(2,n)],['the filler is taken as 2 to the power one more',n+1+Math.pow(2,n+1)],['the filler is taken as twice the length',3*n+1]]); },
  ln:(x,p,r)=>qs(x)+' + 1 + 2^'+qs(x)+' = '+r});
/* packing: fat marks of enough cells give about n + t(n)/c steps */
nl('41·comp7.pack',{cite:'the packing technique',mk:()=>({n:pick([10,20,30,50]),c:pick([2,4,5,10])}),
  say:(p,x,nm)=>'a machine decides inputs of length '+p.n+' within '+nm+' steps, and a packed machine with fat marks is made '+p.c+' times faster; give about how many steps the packed machine takes, reading the input included',
  f:(x,p)=>{ if(!x||!(x.p>0)) return null; const v=qa(Q(p.n),qd(x,Q(p.c))); return v.q<=12&&v.p<=999?v:null; },
  w:(x,p)=>W_r41comp7(qa(Q(p.n),qd(x,Q(p.c))),[['reading the input is forgotten',qd(x,Q(p.c))],['the steps are multiplied by the factor',qa(Q(p.n),qm(x,Q(p.c)))],['the input’s reading is divided by the factor too',qd(qa(x,Q(p.n)),Q(p.c))],['the steps are left as they were, the constant taken to change nothing',qa(x,Q(p.n))]]),
  ln:(x,p,r)=>p.n+' + '+qs(x)+' ÷ '+p.c+' = '+r});
/* gap: each stretch runs from k to 2ᵏ */
nl('41·comp7.stretch',{cite:'the gap technique',mk:()=>({}),
  say:(p,x,nm)=>'stretches of steps are marked so that each runs from k to 2 to the power k; a stretch starts at '+nm+': give where it ends',
  f:x=>{ const k=wh(x); return k!==null&&k>=3&&k<=9?Q(Math.pow(2,k)):null; },
  w:x=>{ const k=wh(x); return W_r41comp7(Q(Math.pow(2,k)),[['the start is doubled',2*k],['the start is squared',k*k],['the power is taken one too high',Math.pow(2,k+1)],['the stretch is taken to end one doubling short',Math.pow(2,k-1)]]); },
  ln:(x,p,r)=>'2^'+qs(x)+' = '+r});
/* crossing-list: inputs x 0^m x̄ of length n = 3m, one for each x of m bits */
nl('41·comp7.pal',{cite:'the crossing-list technique',mk:()=>({}),
  say:(p,x,nm)=>'palindromes of length '+nm+' are made as a word x of zeros and ones, a third of the length, then that many 0s, then x reversed; give how many such palindromes there are',
  f:x=>{ const n=wh(x); return n!==null&&n>=3&&n%3===0&&n<=27?Q(Math.pow(2,n/3)):null; },
  w:x=>{ const n=wh(x); return W_r41comp7(Q(Math.pow(2,n/3)),[['every word of that length is counted',n<=9?Math.pow(2,n):null],['the first half is taken as free',n%2===0&&n<=18?Math.pow(2,n/2):null],['the third of the length is given, not the words',n/3],['x is taken to have two free thirds',Math.pow(2,2*n/3)],['each letter of x is given one choice more',n<=18?Math.pow(3,n/3):null]]); },
  ln:(x,p,r)=>'m = '+qs(x)+' ÷ 3, 2^m = '+r});
/* crossing-list: some input forces about n²/(36 log₂ q) steps on one tape */
nl('41·comp7.cross',{cite:'the crossing-list technique',mk:()=>({j:pick([1,2,3])}),
  say:(p,x,nm)=>'a one-tape machine with '+Math.pow(2,p.j)+' states decides palindromes; by crossing lists, some input of length '+nm+' forces about n² ÷ (36 log₂ q) steps: give that count',
  f:(x,p)=>{ const n=wh(x); if(n===null||n<6) return null; const v=Q(n*n,36*p.j); return v.q<=12&&v.p<=999?v:null; },
  w:(x,p)=>{ const n=wh(x); return W_r41comp7(Q(n*n,36*p.j),[['the log of the states is left out',Q(n*n,36)],['the states themselves are used, not their log',Q(n*n,36*Math.pow(2,p.j))],['the two-tape count is taken',3*n],['the length is not squared',Q(n,36*p.j)]]); },
  ln:(x,p,r)=>qs(x)+'² ÷ (36 × '+p.j+') = '+r});
/* adversary-and-average: the best order costs (n + 1)/2 looks on average */
nl('41·comp7.avg',{cite:'the adversary-and-average technique',mk:()=>({}),
  say:(p,x,nm)=>'one switch of a row of '+nm+' is on, every place equally likely, and switches are read one a look in a random order until it is seen; give the average number of looks',
  f:x=>{ const n=wh(x); return n!==null&&n>=2&&n<=900?Q(n+1,2):null; },
  w:x=>{ const n=wh(x); return W_r41comp7(Q(n+1,2),[['the adversary’s count for a fixed order is taken',n],['the rough half is taken as exact',Q(n,2)],['one look too few is counted',Q(n-1,2)],['the looks are taken to be one',1]]); },
  ln:(x,p,r)=>'('+qs(x)+' + 1) ÷ 2 = '+r});
/* transcript-block: c bits split the grid of answers into at most 2ᶜ blocks */
nl('41·comp7.blocks',{cite:'the transcript-block technique',mk:()=>({}),
  say:(p,x,nm)=>'two people decide a question by sending '+nm+' bits in all; give the most blocks of one answer their transcripts can split the grid of answers into',
  f:x=>{ const c=wh(x); return c!==null&&c>=3&&c<=9?Q(Math.pow(2,c)):null; },
  w:x=>{ const c=wh(x); return W_r41comp7(Q(Math.pow(2,c)),[['the bits are doubled',2*c],['the bits are counted as the blocks',c],['the bits are squared',c*c],['the last bit is taken as the answer, not part of the transcript',Math.pow(2,c-1)]]); },
  ln:(x,p,r)=>'2^'+qs(x)+' = '+r});
/* transcript-block: for lists of n bits, equality needs n + 1 bits */
nl('41·comp7.equal',{cite:'the transcript-block technique',mk:()=>({}),
  say:(p,x,nm)=>'two people each keep a calendar of '+nm+' evenings, free or busy, and want to know whether the calendars are the same; give the fewest bits that must be sent in all',
  f:x=>{ const n=wh(x); return n!==null&&n>=2&&n<=900?Q(n+1):null; },
  w:x=>{ const n=wh(x); return W_r41comp7(Q(n+1),[['the answer bit is forgotten',n],['both calendars are taken to be sent',2*n],['both calendars and the answer are counted',2*n+1],['the shared-coin count is used, with no coins shared',Math.ceil(Math.log2(n))]]); },
  ln:(x,p,r)=>qs(x)+' bits one way and the answer back: '+qs(x)+' + 1 = '+r});
sd('41·comp7.counts','41·comp7','counts of letters, bits and looks',()=>pick([pick([3,4,5,6,7,8,9]),pick([12,18,24,36,48,60,100])]));
