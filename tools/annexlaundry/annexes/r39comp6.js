/* 39·comp6 How Does a Computer Find a Word in a Book? (computing). Techniques: shared-branch, overlap-table, skip, sliding-fingerprint,
   changed-parts, sorted-endings, backward-count, named-rows, mirror-centre. Numbers only from the page: the plain way about n × m
   comparisons, the overlap table at most 2n; the skip about n/m looks; windows of four digits on 13, 1000 mod 13 = 12, 3141 mod 13 = 8;
   a = x₁ + … + x_m slid by a − x₁ + x_{m+1}; blocks of a thousand bytes, a few bytes a block (4 of quick checksum and 16 of strong
   fingerprint are a made-up case); m log2 n letter comparisons by halving; banana$: L = a n n b $ a a, C: $ 0, a 1, b 4, n 5;
   a 3 by 3 block, nine looks a place; n log2 n for the mirror centres.
   No link: shared-branch costs the word’s own length, a count handed in unchanged (filler), and its node bound is only “about” twice;
   the skip table and the overlap table are read off a word’s letters, not from an amount. */
//@nl
const W_r39comp6=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isInteger(v)&&v>0?Q(v):null):v; if(!q||!(q.p>0)||q.q>12||q.p>999||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
const L2_r39comp6=n=>{ let b=0; while(Math.pow(2,b)<n) b++; return Math.pow(2,b)===n?b:null; }, CL_r39comp6=n=>{ let b=0; while(Math.pow(2,b)<n) b++; return b; };
const LL_r39comp6='ann'+'b$aa', CC_r39comp6={a:1,b:4,n:5}, OC_r39comp6=(c,i)=>LL_r39comp6.slice(0,i).split('').filter(z=>z===c).length;
/* overlap-table: the text read once, at most 2n comparisons */
nl('39·comp6.kmp',{cite:'the overlap-table technique',mk:()=>({m:pick([4,5,6,8])}),
  say:(p,x,nm)=>'a word of '+p.m+' letters is searched for in a text of '+nm+' letters with a table of overlaps; give the most comparisons the search can take',
  f:(x,p)=>{ const n=wh(x); return n&&n>p.m&&n<=499?Q(2*n):null; },
  w:(x,p)=>{ const n=wh(x); return W_r39comp6(Q(2*n),[['the plain slide-one-place count is given',n*p.m],['only the steps on through the text are counted',n],['the word’s length is added for building the table but the slides are left out',n+p.m]]); },
  ln:(x,p,r)=>'at most 2 × '+qs(x)+' = '+r});
/* skip: about one look in every word length */
nl('39·comp6.skip',{cite:'the skip technique',mk:()=>({m:pick([3,4,5,6,8,10])}),
  say:(p,x,nm)=>'a word of '+p.m+' letters, most of them not in the text, is searched for by comparing from its end and skipping, in a text of '+nm+' letters; give about how many text letters are looked at',
  f:(x,p)=>{ const n=wh(x); return n&&n>=2*p.m&&n%p.m===0?Q(n/p.m):null; },
  w:(x,p)=>{ const n=wh(x); return W_r39comp6(Q(n/p.m),[['every text letter is looked at',n],['the plain way’s count is taken',n*p.m],['the word slides one place at a time from its end',n-p.m+1]]); },
  ln:(x,p,r)=>qs(x)+' ÷ '+p.m+' = '+r});
/* sliding-fingerprint: a window read as a number, kept as its remainder on a prime */
nl('39·comp6.print',{cite:'the sliding-fingerprint technique',mk:()=>({p:pick([7,11,13])}),
  say:(p,x,nm)=>'a window of digits, read as a number, is '+nm+', and its fingerprint is its remainder on '+p.p+'; give the fingerprint',
  f:(x,p)=>{ const n=wh(x); if(!n||n<p.p||n>99999) return null; const r=n%p.p; return r>0?Q(r):null; },
  w:(x,p)=>{ const n=wh(x); return W_r39comp6(Q(n%p.p),[['the quotient is taken, not the remainder',Math.floor(n/p.p)],['the remainder is taken on '+(p.p-1),n%(p.p-1)],['the digits are added up instead',String(n).split('').reduce((a,b)=>a+ +b,0)]]); },
  ln:(x,p,r)=>qs(x)+' mod '+p.p+' = '+r});
/* sliding-fingerprint: the weight of the leaving digit, 10^(m−1) on 13 */
nl('39·comp6.weight',{cite:'the sliding-fingerprint technique',mk:()=>({}),
  say:(p,x,nm)=>'windows of '+nm+' digits are fingerprinted by their remainders on 13; give the remainder on 13 of the weight of the leaving digit, the place value of the window’s first digit',
  f:x=>{ const n=wh(x); if(!n||n<2||n>12) return null; let r=1; for(let i=1;i<n;i++) r=r*10%13; return Q(r); },
  w:x=>{ const n=wh(x); let r=1; for(let i=1;i<n;i++) r=r*10%13; return W_r39comp6(Q(r),[['the weight is taken one place too high',r*10%13],['the place value itself is used without its remainder',n<=3?Math.pow(10,n-1):null],['the number of digits is taken as the weight',n],['the weight is taken one place too low',n>=2?(r*4)%13:null]]); },
  ln:(x,p,r)=>'10^'+(wh(x)-1)+' mod 13 = '+r});
/* changed-parts: the quick checksum slides by taking off the byte that leaves and adding the one that comes */
nl('39·comp6.roll',{cite:'the changed-parts technique',mk:()=>({o:rint(1,9),i:rint(1,9)}),
  say:(p,x,nm)=>'a window’s quick checksum a, the sum of its bytes, is '+nm+'; the byte leaving the window is '+p.o+' and the byte coming in is '+p.i+'; give a for the window one byte on',
  f:(x,p)=>{ const n=wh(x); return n&&n>p.o&&n<=990?Q(n-p.o+p.i):null; },
  w:(x,p)=>{ const n=wh(x); return W_r39comp6(Q(n-p.o+p.i),[['the leaving byte is not taken off',n+p.i],['the coming byte is not added',n-p.o],['the two bytes are swapped',n+p.o-p.i]]); },
  ln:(x,p,r)=>qs(x)+' − '+p.o+' + '+p.i+' = '+r});
/* sorted-endings: the block of endings found by halving, m letters a step, log2 n steps */
nl('39·comp6.halving',{cite:'the sorted-endings technique',mk:()=>({m:pick([3,4,5,6])}),
  say:(p,x,nm)=>'a text of '+nm+' letters has its endings sorted, and a word of '+p.m+' letters is found by halving the list, comparing up to the whole word at each step; give the letter comparisons it takes at most, a halving for each place of the list’s length in twos',
  f:(x,p)=>{ const n=wh(x), b=n?CL_r39comp6(n):null; return n&&n>=4&&n<=99999&&p.m*b<=999?Q(p.m*b):null; },
  w:(x,p)=>{ const n=wh(x), b=CL_r39comp6(n); return W_r39comp6(Q(p.m*b),[['the halvings are counted, not the letters',b],['every ending is compared',n<=999?n:null],['the word’s length is added, not multiplied',p.m+b]]); },
  ln:(x,p,r)=>p.m+' × ⌈log₂ '+qs(x)+'⌉ = '+p.m+' × '+CL_r39comp6(wh(x))+' = '+r});
/* backward-count: lo′ = C(c) + Occ(c, lo) in the last column of banana$ */
nl('39·comp6.step',{cite:'the backward-count technique',mk:()=>({c:pick(['a','n','b'])}),
  say:(p,x,nm)=>'the sorted endings of banana$ have last column a n n b $ a a, with C(a) = 1, C(b) = 4 and C(n) = 5; a row bound is '+nm+'; give the new bound for one more letter '+p.c+' in front, C('+p.c+') plus the '+p.c+' among the first rows of the last column up to that bound',
  f:(x,p)=>{ const n=wh(x); return n&&n>=1&&n<=7?Q(CC_r39comp6[p.c]+OC_r39comp6(p.c,n)):null; },
  w:(x,p)=>{ const n=wh(x); return W_r39comp6(Q(CC_r39comp6[p.c]+OC_r39comp6(p.c,n)),[['C is left out',OC_r39comp6(p.c,n)],['the bound itself is added to C',CC_r39comp6[p.c]+n],['one row too many is counted',n<7?CC_r39comp6[p.c]+OC_r39comp6(p.c,n+1):null],['the count is left out',CC_r39comp6[p.c]]]); },
  ln:(x,p,r)=>'C('+p.c+') + Occ('+p.c+', '+qs(x)+') = '+CC_r39comp6[p.c]+' + '+OC_r39comp6(p.c,wh(x))+' = '+r});
/* named-rows: the plain check of a k by k block at every place */
nl('39·comp6.plain',{cite:'the named-rows technique',mk:()=>({k:pick([2,3,4])}),
  say:(p,x,nm)=>'a block of '+p.k+' by '+p.k+' tiles is sought in a grid by checking it at each of '+nm+' places, tile by tile; give the looks that takes, the cost the named-rows technique cuts to about two looks a place',
  f:(x,p)=>{ const n=wh(x); return n&&n>=4&&n*p.k*p.k<=999?Q(n*p.k*p.k):null; },
  w:(x,p)=>{ const n=wh(x); return W_r39comp6(Q(n*p.k*p.k),[['the named-rows count is given',2*n],['one row of the block is checked at each place',n*p.k],['the block’s size is added, not multiplied',n+p.k*p.k]]); },
  ln:(x,p,r)=>qs(x)+' × '+p.k+'² = '+r});
/* mirror-centre: every centre between two letters, the reach found by halving, n log2 n */
nl('39·comp6.mirror',{cite:'the mirror-centre technique',mk:()=>({}),
  say:(p,x,nm)=>'a strand of DNA of '+nm+' letters is searched for stretches that read the same on both strands, the reach at each centre found by halving with sliding fingerprints; give about how many steps that takes, n log₂ n',
  f:x=>{ const n=wh(x), b=n?L2_r39comp6(n):null; return b&&b>=2&&n*b<=999?Q(n*b):null; },
  w:x=>{ const n=wh(x), b=L2_r39comp6(n); return W_r39comp6(Q(n*b),[['the centres alone are counted',n-1],['the reach is grown one pair at a time, n² in the worst case',n*n],['the log is added, not multiplied',n+b]]); },
  ln:(x,p,r)=>qs(x)+' × log₂ '+qs(x)+' = '+qs(x)+' × '+L2_r39comp6(wh(x))+' = '+r});
sd('39·comp6.counts','39·comp6','counts of letters, places and digits',()=>pick([pick([1,2,3,4,5,6,7]),pick([8,16,32,64,128]),pick([60,100,120,240,1592,3141,4159])]));
//@st
/* changed-parts: a file's bytes to the bytes of checksums sent for it, a block of a thousand bytes costing 20 */
T('39·comp6.sums','39·comp6','bytes','bytes','the changed-parts technique',
  q=>q.v.q===1&&q.v.p%1000===0&&q.v.p>=2000&&q.v.p/50<=60000?{}:null,
  ()=>'that is the size of the old copy of a file, cut into blocks of a thousand bytes; for each block the side holding it sends a quick sliding checksum of 4 bytes and a strong fingerprint of 16: find the bytes those checksums take on the line',
  (p,x)=>qd(x,Q(50)),
  (p,x)=>[[qd(x,Q(1000)),'the blocks are counted, not the bytes sent for them'],[qd(x,Q(250)),'the strong fingerprint is left out'],[qm(x,Q(20)),'20 bytes are counted for every byte of the file']]);
//@src
S('39·comp6.s_file','39·comp6','bytes','a file to bring up to date',()=>{ const n=pk([10000,20000,30000,40000,50000]), w=pk(WHO); return {v:Q(n),story:w+' keeps yesterday’s copy of a long file at '+AT()+': '+n.toLocaleString('en-US')+' bytes.'}; });
