/* 19·math3 How Many Ways Can a Puzzle Cube Be Scrambled? (algebra, rung 19). Techniques: crossbar, loop, perfect-shuffle, chain,
   flip, fair-shuffle, riffle, blind-move, set-up. No amount with a unit on the page, so no stations and no sources: number links on
   the counts the page works with. Numbers only from the page: a row of n reversed in n(n − 1)/2 bars; loops of 3, 2, 3 home after 6,
   not 18, 2 + 1 + 2 = 5 swaps; 52 cards home after 8 out-shuffles (2⁸ = 5 · 51 + 1), 52 in-shuffles; a loop of k a share 1/k of the
   shuffles of 100 boxes; at most 2n − 3 flips; n! lists against nⁿ; k riffles at most 2ᵏ runs, 2⁵ = 32 < 52 ≤ 64 = 2⁶.
   Other deck sizes, rows and loops are cases.
   No link: the blind-move technique sorts positions into classes, with no count to carry; the set-up technique keeps a shuffle's
   order and parity, so a link would hand its number back unchanged. */
//@nl
const W3_r19math3=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isInteger(v)&&v>0?Q(v):null):v; if(!q||!(q.p>0)||!(q.q>=1)||q.p>999||q.q>12||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
const gcd_r19math3=(a,b)=>b?gcd_r19math3(b,a%b):a;
const ord_r19math3=(a,p)=>{ if(p<2||gcd_r19math3(a,p)!==1) return null; let m=1, v=a%p; while(v!==1&&m<1000){ v=(v*a)%p; m++; } return v===1?m:null; };
const fac_r19math3=n=>n<=1?1:n*fac_r19math3(n-1);
/* crossbar: reversing a row of n needs every pair swapped, n(n − 1)/2 bars */
nl('19·math3.bars',{cite:'the crossbar technique',mk:()=>({}),
  say:(p,x,nm)=>'a crossbar drawing reverses a row of '+nm+' lines, each bar swapping two neighbours; give the fewest bars it can use',
  f:x=>{ const n=wh(x); return n&&n>=3&&n<=44?Q(n*(n-1)/2):null; },
  w:x=>{ const n=wh(x); return W3_r19math3(Q(n*(n-1)/2),[['every pair is counted twice, once from each end',n*(n-1)],['one bar is taken for each neighbour pair',n-1],['each line is also counted against itself',n*(n+1)/2],['each line is taken to cross every line',n*n]]); },
  ln:(x,p,r)=>'pairs out of order: '+qs(x)+' · '+(wh(x)-1)+' ÷ 2 = '+r});
/* loop: a shuffle comes home after the least number every loop length divides */
nl('19·math3.home',{cite:'the loop technique',mk:()=>({b:pick([2,3,4,5,6])}),
  say:(p,x,nm)=>'a shuffle splits its places into two loops, one of '+nm+' places and one of '+p.b+'; give how many repeats bring it home',
  f:(x,p)=>{ const a=wh(x); return a&&a>=2&&a<=60?Q(a*p.b/gcd_r19math3(a,p.b)):null; },
  w:(x,p)=>{ const a=wh(x); return W3_r19math3(Q(a*p.b/gcd_r19math3(a,p.b)),[['the loop lengths are multiplied',a*p.b],['the loop lengths are added',a+p.b],['the longer loop alone is taken',Math.max(a,p.b)],['the greatest number dividing both is taken',gcd_r19math3(a,p.b)]]); },
  ln:(x,p,r)=>'the least number '+qs(x)+' and '+p.b+' both divide = '+r});
/* loop: a shuffle is (places − loops) swaps */
nl('19·math3.swaps',{cite:'the loop technique',mk:()=>({l:pick([1,2,3,4])}),
  say:(p,x,nm)=>'a shuffle of '+nm+' places splits into '+p.l+' '+(p.l===1?'loop':'loops')+', places left alone counted as loops of one; give how many swaps it is a string of, a loop of k being k − 1 swaps',
  f:(x,p)=>{ const n=wh(x); return n&&n>p.l&&n<=200?Q(n-p.l):null; },
  w:(x,p)=>{ const n=wh(x); return W3_r19math3(Q(n-p.l),[['one swap is counted for each place',n],['one swap is counted for each loop',p.l],['the loops are added to the places',n+p.l],['the whole shuffle is taken as one loop',n-1]]); },
  ln:(x,p,r)=>'places less loops: '+qs(x)+' − '+p.l+' = '+r});
/* perfect-shuffle: an out-shuffle of a deck of N sends place k to 2k on dividing by N − 1; it is home after the least m with N − 1 | 2ᵐ − 1 */
nl('19·math3.deck',{cite:'the perfect-shuffle technique',mk:()=>({}),
  say:(p,x,nm)=>'a deck of '+nm+' cards is cut exactly in half and the halves dropped one card from each in turn, the top card kept on top; give how many such shuffles bring the deck home',
  f:x=>{ const N=wh(x); if(!N||N<4||N%2||N>200) return null; const m=ord_r19math3(2,N-1); return m?Q(m):null; },
  w:x=>{ const N=wh(x); return W3_r19math3(Q(ord_r19math3(2,N-1)),[['the top card is put second, so the remainder is taken on dividing by one more than the deck',ord_r19math3(2,N+1)],['the deck is taken to need one shuffle for each pair of cards',N/2],['one shuffle is taken for each card but the bottom one',N-1],['one shuffle is taken for each card',N]]); },
  ln:(x,p,r)=>{ const N=wh(x), m=ord_r19math3(2,N-1); return 'least m with '+(N-1)+' dividing 2^m − 1: 2^'+m+' = '+Math.pow(2,m).toLocaleString('en-US')+', so '+r; }});
/* chain: shuffles of N boxes with a loop of k, more than half of N, are a share 1/k of them all */
nl('19·math3.share',{cite:'the chain technique',mk:()=>({N:pick([8,10,12])}),
  say:(p,x,nm)=>'a club of '+p.N+' players plays the boxes game, each allowed '+(p.N/2)+' looks; give the share of all shuffles of the '+p.N+' boxes that hold a loop of '+nm+' boxes, a loop that sinks everyone on it',
  f:(x,p)=>{ const k=wh(x); return k&&k>p.N/2&&k<=p.N?Q(1,k):null; },
  w:(x,p)=>{ const k=wh(x); return W3_r19math3(Q(1,k),[['the loop’s boxes are taken as a share of all the boxes',Q(k,p.N)],['each player is taken to find their own number half the time',Q(1,2)],['one shuffle in the count of boxes is taken',Q(1,p.N)],['the loop is taken as k − 1 swaps, a share 1/(k − 1)',Q(1,k-1)]]); },
  ln:(x,p,r)=>'choose, loop, shuffle the rest: a share of 1/'+qs(x)+' = '+r});
/* flip: any stack of n can be sorted in at most 2n − 3 flips */
nl('19·math3.flips',{cite:'the flip technique',mk:()=>({}),
  say:(p,x,nm)=>'a stack holds '+nm+' pancakes of different sizes, and each flip turns over everything above a spatula; give the most flips the flip technique needs to sort it',
  f:x=>{ const n=wh(x); return n&&n>=3&&n<=200?Q(2*n-3):null; },
  w:x=>{ const n=wh(x); return W3_r19math3(Q(2*n-3),[['two flips are taken for every pancake',2*n],['two flips are taken for all but the last pancake',2*n-2],['one flip is taken for each pancake',n],['the last two pancakes are taken to need no flip',2*n-4]]); },
  ln:(x,p,r)=>'2 · '+qs(x)+' − 3 = '+r});
/* fair-shuffle: picks from the last place down give n! lists, one for each shuffle */
nl('19·math3.fair',{cite:'the fair-shuffle technique',mk:()=>({}),
  say:(p,x,nm)=>'a playlist of '+nm+' songs is shuffled fairly: for each place from the last down to the second, a place from the first up to it is picked and the two swapped; give how many lists of picks there are',
  f:x=>{ const n=wh(x); return n&&n>=2&&n<=6?Q(fac_r19math3(n)):null; },
  w:x=>{ const n=wh(x); return W3_r19math3(Q(fac_r19math3(n)),[['every pick is taken from all the songs, the first try’s nⁿ',Math.pow(n,n)],['the choices are added, not multiplied',n*(n+1)/2],['the last pick is left out, so the count stops at 2',fac_r19math3(n)/2],['only two picks are multiplied',n*(n-1)]]); },
  ln:(x,p,r)=>qs(x)+'! = '+r});
/* riffle: k riffles leave at most 2ᵏ rising runs; a deck turned over has n runs */
nl('19·math3.riffles',{cite:'the riffle technique',mk:()=>({}),
  say:(p,x,nm)=>'a deck of '+nm+' cards is riffled, each riffle at most doubling the rising runs; give the fewest riffles that might turn the deck upside down',
  f:x=>{ const n=wh(x); if(!n||n<3||n>999) return null; let k=0; while(Math.pow(2,k)<n) k++; return Q(k); },
  w:x=>{ const n=wh(x); let k=0; while(Math.pow(2,k)<n) k++; return W3_r19math3(Q(k),[['the last power of two below the deck is taken',k-1],['one riffle is taken for each card but one, a run a riffle',n-1],['one riffle too many is taken, past the first power that reaches the deck',k+1],['the deck is taken to halve its runs each riffle',Math.floor(n/2)]]); },
  ln:(x,p,r)=>'least k with 2^k ≥ '+qs(x)+': 2^'+r+' = '+Math.pow(2,+r).toLocaleString('en-US')});
sd('19·math3.counts','19·math3','cards, places and loops',()=>pick([pick([8,16,52,10,12]),pick([3,4,5,6]),pick([7,8,9,10,11,12]),pick([20,32,50,64,100])]));
