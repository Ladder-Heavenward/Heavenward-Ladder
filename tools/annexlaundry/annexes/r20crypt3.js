/* 20·crypt3 Do More Rounds and Keys Always Make a Cipher Stronger? (cryptography, rung 20). Techniques: table-round, a-dozen-lines,
   mixed-operations, self-undoing-key, meet-in-the-middle, cheapest-split. No amount with a unit a walk could carry (bits here are
   positions and key lengths read as powers of two), so number links only, on the numbers the page works with: 6-bit groups with the
   outer two bits picking the row and the inner four the column (011011: row 1, column 13); groups of 4 widened to 6; shifts as times
   16 and divide by 32 with the remainder dropped; word addition keeping the remainder; ⊙ keeping the remainder on 2ʷ + 1 (on 2-bit
   words, on 5; 65537 on 16-bit words, here 17 on 4-bit words); 2^(b/2) blocks left alone for a block of b bits (2³² for 64);
   two keys of n bits fall to about 2ⁿ⁺¹ tries; three passes to about 2²ⁿ; whitening about 2¹²⁰ over the known blocks.
   Logs only where exact: strengths are counted as powers of two, in bits. All techniques linked. */
//@nl
const W3_r20crypt3=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isInteger(v)&&v>0?Q(v):null):v; if(!q||!(q.p>0)||q.p>999||q.q>12||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
/* table-round: a 6-bit group's outer two bits pick the table's row */
nl('20·crypt3.row',{cite:'the table-round technique',mk:()=>({}),
  say:(p,x,nm)=>'a 6-bit group after the round key is added reads '+nm+' as a number in twos; its outer two bits, first and last, pick the row of a table of 4 rows and 16 columns: give the row',
  f:x=>{ const n=wh(x); if(!(n>=1&&n<=63)) return null; const r=2*(n>>5)+(n&1); return r>=1?Q(r):null; },
  w:x=>{ const n=wh(x); return W3_r20crypt3(Q(2*(n>>5)+(n&1)),[['the outer bits are read last bit first',2*(n&1)+(n>>5)],['the first two bits are read as the row',n>>4],['the inner four bits are read as the row',(n>>1)&15],['the last two bits are read as the row',n&3]]); },
  ln:(x,p,r)=>{ const n=wh(x), s=('000000'+n.toString(2)).slice(-6); return qs(x)+' = '+s+'; outer bits '+s[0]+s[5]+' = '+r; }});
/* table-round: the inner four bits pick the column */
nl('20·crypt3.col',{cite:'the table-round technique',mk:()=>({}),
  say:(p,x,nm)=>'a 6-bit group after the round key is added reads '+nm+' as a number in twos; its inner four bits pick the column of a table of 4 rows and 16 columns, numbered 0 to 15: give the column',
  f:x=>{ const n=wh(x); if(!(n>=1&&n<=63)) return null; const c=(n>>1)&15; return c>=1?Q(c):null; },
  w:x=>{ const n=wh(x); return W3_r20crypt3(Q((n>>1)&15),[['the first four bits are read',n>>2],['the last four bits are read',n&15],['the outer bits are read as the column',2*(n>>5)+(n&1)],['the top bit is kept with the inner four',n>>1]]); },
  ln:(x,p,r)=>{ const n=wh(x), s=('000000'+n.toString(2)).slice(-6); return qs(x)+' = '+s+'; inner bits '+s.slice(1,5)+' = '+r; }});
/* table-round: a half of b bits cut in groups of 4, each borrowing a bit from either side, widens to 3b/2 */
nl('20·crypt3.widen',{cite:'the table-round technique',mk:()=>({}),
  say:(p,x,nm)=>'a half of '+nm+' bits is cut into groups of 4, and each group borrows the last bit of the group before and the first bit of the group after, the ends wrapping round: give the bits after widening',
  f:x=>{ const n=wh(x); return n&&n%4===0&&n>=8&&n<=400?Q(n*3/2):null; },
  w:x=>{ const n=wh(x); return W3_r20crypt3(Q(n*3/2),[['only one bit is borrowed for each group',n*5/4],['two bits are added to the whole half, not to each group',n+2],['the half is doubled',2*n],['the groups are counted, not the bits',n/4]]); },
  ln:(x,p,r)=>qs(x)+' ÷ 4 groups × 6 bits = '+r});
/* a-dozen-lines: a shift right by s divides by 2ˢ and drops the remainder */
nl('20·crypt3.shr',{cite:'the a-dozen-lines technique',mk:()=>({s:pick([1,2,3,4,5])}),
  say:(p,x,nm)=>'a word holds '+nm+', and it is shifted right by '+p.s+(p.s===1?' place':' places')+', the bits that fall off dropped: give the word after the shift',
  f:(x,p)=>{ const n=wh(x); if(!(n>=1&&n<=999)) return null; const r=Math.floor(n/Math.pow(2,p.s)); return r>=1?Q(r):null; },
  w:(x,p)=>{ const n=wh(x), k=Math.pow(2,p.s); return W3_r20crypt3(Q(Math.floor(n/k)),[['the shift is taken left, times '+k,n*k],['the remainder is kept as a fraction, not dropped',Q(n,k)],['the shift is taken as dividing by '+p.s,p.s>1?Math.floor(n/p.s):null],['the shift is taken as taking '+p.s+' away',n-p.s],['the remainder is rounded up',Math.ceil(n/k)]]); },
  ln:(x,p,r)=>qs(x)+' ÷ '+Math.pow(2,p.s)+', remainder dropped = '+r});
/* a-dozen-lines: on 8-bit words a shift left by s is times 2ˢ, keeping the remainder on 256 */
nl('20·crypt3.shl',{cite:'the a-dozen-lines technique',mk:()=>({s:pick([1,2,3,4])}),
  say:(p,x,nm)=>'an 8-bit word holds '+nm+', and it is shifted left by '+p.s+(p.s===1?' place':' places')+', the bits that fall off the top dropped, so it is times '+Math.pow(2,p.s)+' keeping the remainder on 256: give the word after the shift',
  f:(x,p)=>{ const n=wh(x); if(!(n>=1&&n<=255)) return null; const r=(n*Math.pow(2,p.s))%256; return r>=1&&n*Math.pow(2,p.s)>=256?Q(r):null; },
  w:(x,p)=>{ const n=wh(x), k=Math.pow(2,p.s); return W3_r20crypt3(Q((n*k)%256),[['the bits that fall off are kept',n*k],['the shift is taken right, divide by '+k,Math.floor(n/k)],['the remainder is kept on 255',(n*k)%255],['the shift is taken as times '+p.s,(n*p.s)%256]]); },
  ln:(x,p,r)=>qs(x)+' × '+Math.pow(2,p.s)+' = '+(wh(x)*Math.pow(2,p.s))+', remainder on 256 = '+r});
/* a-dozen-lines: word addition on 8-bit words keeps the remainder on 256 */
nl('20·crypt3.wadd',{cite:'the a-dozen-lines technique',mk:()=>({k:pick([100,150,200,250,57,199])}),
  say:(p,x,nm)=>'on 8-bit words, word addition is ordinary adding with the remainder kept on dividing by 256; give '+nm+' ⊞ '+p.k,
  f:(x,p)=>{ const n=wh(x); if(!(n>=1&&n<=255)||n+p.k<257) return null; return Q((n+p.k)%256); },
  w:(x,p)=>{ const n=wh(x); return W3_r20crypt3(Q((n+p.k)%256),[['the remainder is not taken',n+p.k],['the words are added without carry',n^p.k],['the remainder is kept on 255',(n+p.k)%255],['the carry out is added back in at the bottom',(n+p.k)%256+1]]); },
  ln:(x,p,r)=>qs(x)+' + '+p.k+' = '+(wh(x)+p.k)+', remainder on 256 = '+r});
/* mixed-operations: on 4-bit words ⊙ multiplies keeping the remainder on the prime 17, the all-zero word standing for 16 */
nl('20·crypt3.mul',{cite:'the mixed-operations technique',mk:()=>({k:pick([3,5,6,7,10,11,13])}),
  say:(p,x,nm)=>'on 4-bit words, ⊙ is multiplying with the remainder kept on dividing by the prime 17, the all-zero word standing for 16; give '+nm+' ⊙ '+p.k+' as a number from 1 to 16',
  f:(x,p)=>{ const n=wh(x); return n>=1&&n<=16?Q((n*p.k)%17):null; },
  w:(x,p)=>{ const n=wh(x); return W3_r20crypt3(Q((n*p.k)%17),[['the remainder is kept on 16, as for word addition',(n*p.k)%16],['the remainder is not taken',n*p.k],['the words are added with the remainder on 17',(n+p.k)%17],['the remainder is kept on 15',(n*p.k)%15]]); },
  ln:(x,p,r)=>qs(x)+' × '+p.k+' = '+(wh(x)*p.k)+', remainder on 17 = '+r});
/* self-undoing-key: rounds all alike leave alone one block for each middle state with equal halves, 2^(b/2) for b bits */
nl('20·crypt3.fixed',{cite:'the self-undoing-key technique',mk:()=>({}),
  say:(p,x,nm)=>'a half-swap cipher on blocks of '+nm+' bits has a key that makes every round the same, so it is its own undo; give how many blocks it leaves alone, one for each middle state whose two halves are equal',
  f:x=>{ const n=wh(x); return n&&n%2===0&&n>=4&&n<=18?Q(Math.pow(2,n/2)):null; },
  w:x=>{ const n=wh(x); return W3_r20crypt3(Q(Math.pow(2,n/2)),[['every block is counted',Math.pow(2,n)],['half the blocks are counted',Math.pow(2,n-1)],['the bits of a half are given, not the blocks',n/2],['only the four such keys are counted',4]]); },
  ln:(x,p,r)=>'a half is '+(wh(x)/2)+' bits; 2^'+(wh(x)/2)+' = '+r});
/* meet-in-the-middle: two encryptions with keys of n bits fall to about 2ⁿ⁺¹ tries: n + 1 bits of strength */
nl('20·crypt3.mitm',{cite:'the meet-in-the-middle technique',mk:()=>({}),
  say:(p,x,nm)=>'a message is encrypted twice, with two separate keys of '+nm+' bits each; working forward from the message and back from the result into a sorted list, give the strength in bits, the power of two the tries come to',
  f:x=>{ const n=wh(x); return n&&n>=2&&n<=200?Q(n+1):null; },
  w:x=>{ const n=wh(x); return W3_r20crypt3(Q(n+1),[['the two key lengths are added',2*n],['the second key is taken to add nothing',n],['the tries are taken as the product of the two lists',n*n],['a bit is taken off for the sorted list',n-1]]); },
  ln:(x,p,r)=>'2^'+qs(x)+' + 2^'+qs(x)+' = 2^'+r});
/* cheapest-split: three passes with keys of n bits split after the first pass: one key forward, two back, about 2²ⁿ */
nl('20·crypt3.triple',{cite:'the cheapest-split technique',mk:()=>({}),
  say:(p,x,nm)=>'three passes, encrypt, decrypt, encrypt, use three separate keys of '+nm+' bits; split after the first pass, one key worked forward and two worked back: give the strength in bits, the larger of the two works',
  f:x=>{ const n=wh(x); return n&&n>=2&&n<=200?Q(2*n):null; },
  w:x=>{ const n=wh(x); return W3_r20crypt3(Q(2*n),[['the three key lengths are added',3*n],['the split is taken to cost one bit more than one key, as for two passes',n+1],['the forward work alone is counted',n],['the two works are taken to add a bit on top of the larger',2*n+1]]); },
  ln:(x,p,r)=>'2^'+qs(x)+' forward, 2^'+(2*wh(x))+' back: about 2^'+r});
/* cheapest-split: whitening costs about 2¹²⁰ over the known blocks the breaker holds */
nl('20·crypt3.white',{cite:'the cheapest-split technique',mk:()=>({}),
  say:(p,x,nm)=>'a cipher with a key added without carry before and after one pass costs a breaker about 2 to the power 120 tries over the number of known blocks; the breaker holds 2 to the power '+nm+' known blocks: give the strength in bits',
  f:x=>{ const n=wh(x); return n&&n>=1&&n<=60?Q(120-n):null; },
  w:x=>{ const n=wh(x); return W3_r20crypt3(Q(120-n),[['the known blocks are left out',120],['the blocks are multiplied in, not divided',120+n],['the exponent is divided by the blocks’ exponent',120%n===0?120/n:null],['the blocks are counted twice',120-2*n]]); },
  ln:(x,p,r)=>'2^120 ÷ 2^'+qs(x)+' = 2^'+r});
sd('20·crypt3.words','20·crypt3','groups, words and key lengths',()=>pick([27,45,51,13,99,200,56,64,32,16,12,8,10,40,77]));
