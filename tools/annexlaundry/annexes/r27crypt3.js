/* 27·crypt3 Where Can a Chain of Blocks Be Bent? (cryptography, rung 27: toy blocks of 4 bits, written as whole numbers 0 to 15).
   Techniques: count, feedback, join, last-block.
   Numbers from the page: count blocks with the file's number in the top two bits and the place in the bottom two (01 00 is 4);
   key stream 1101, 1110, 0001 added without carry to notes 1011, 0110, 1110; the self-fed loop of four blocks; the join's second
   block m′ ⊕ t = 1011 ⊕ 0001 = 1010; 8-bit count blocks in the count link are a made-up case; doubling shifts one place up, drops the top bit and adds 0011 if it was 1 (1001 to 0001).
   No amount with a unit on the page, so no stations: number links on the block values and counts the page works with.
   No link of its own for the sent-feeding mode: a flipped bit spoils its block and the next, a fixed two, not an amount to carry. */
//@nl
const W_r27crypt3=(r,c)=>{ const o=[]; for(const [why,v] of c){ if(v===null||v===undefined||!(v>=1)||v>15||v===r||o.some(z=>z[1].p===v)) continue; o.push([why,Q(v)]); } return o.slice(0,3); };
const B_r27crypt3=n=>n.toString(2).padStart(4,'0');
/* count: the key stream block is added to the message block without carry, bit by bit */
nl('27·crypt3.add',{cite:'the count technique',mk:()=>({k:pick([13,14,1,9,4,6])}),
  say:(p,x,nm)=>'a block of notes, read as a 4-bit number, is '+nm+', and the count mode’s key stream block for it is '+B_r27crypt3(p.k)+'; add the two without carry, bit by bit, and give the stored block as a number',
  f:(x,p)=>{ const n=wh(x); if(!n||n<1||n>15) return null; const r=n^p.k; return r>=1?Q(r):null; },
  w:(x,p)=>{ const n=wh(x), r=n^p.k; return W_r27crypt3(r,[['the two are added with carry, the top carry dropped',(n+p.k)%16],['the bits are kept only where both are 1',n&p.k],['the bits are kept where either is 1',n|p.k],['the key stream block is given, the notes forgotten',p.k]]); },
  ln:(x,p,r)=>B_r27crypt3(wh(x))+' ⊕ '+B_r27crypt3(p.k)+' = '+B_r27crypt3(wh(x)^p.k)+' = '+r});
/* count: the count block holds the file's number in its top half and the block's place in its bottom half (4 bits on the page, 8 as a made-up case) */
nl('27·crypt3.count',{cite:'the count technique',mk:()=>pick([{h:2,j:pick([0,1,2,3])},{h:4,j:pick([0,1,2,5,9])}]),
  say:(p,x,nm)=>'a count block of '+(2*p.h)+' bits holds a file’s number, here '+nm+', in its top '+p.h+' bits and a block’s place, here '+p.j+', in its bottom '+p.h+'; give the count block as a number',
  f:(x,p)=>{ const n=wh(x), m=1<<p.h; return n&&n>=1&&n<m?Q(m*n+p.j):null; },
  w:(x,p)=>{ const n=wh(x), m=1<<p.h, r=m*n+p.j, o=[]; [['the place is put in the top bits and the file in the bottom',m*p.j+n],['the file’s number and the place are added',n+p.j],['the top bits are taken as worth '+(m/2)+' each, not '+m,(m/2)*n+p.j],['the place is left out',m*n]].forEach(([why,v])=>{ if(v>=1&&v<=999&&v!==r&&!o.some(z=>z[1].p===v)) o.push([why,Q(v)]); }); return o.slice(0,3); },
  ln:(x,p,r)=>(1<<p.h)+' · '+qs(x)+' + '+p.j+' = '+r});
/* join: the forger's second block is the second message's first block with the first tag added */
nl('27·crypt3.join',{cite:'the join technique',mk:()=>({t:pick([1,6,9,3,12,5])}),
  say:(p,x,nm)=>'a forger has seen a one-block command with chain tag '+B_r27crypt3(p.t)+' and a second command whose block is '+nm+' as a 4-bit number; to join them, the second block of the forged command is the second command with the first tag added without carry: give it as a number',
  f:(x,p)=>{ const n=wh(x); if(!n||n<1||n>15) return null; const r=n^p.t; return r>=1?Q(r):null; },
  w:(x,p)=>{ const n=wh(x), r=n^p.t; return W_r27crypt3(r,[['the second command is sent as it is, without the tag',n],['the tag is sent as the second block',p.t],['the two are added with carry, the top carry dropped',(n+p.t)%16],['the bits are kept only where both are 1',n&p.t]]); },
  ln:(x,p,r)=>B_r27crypt3(wh(x))+' ⊕ '+B_r27crypt3(p.t)+' = '+B_r27crypt3(wh(x)^p.t)+' = '+r});
/* last-block: to double a 4-bit block, shift one place up, drop the top bit and add 0011 if it was 1 */
nl('27·crypt3.double',{cite:'the last-block technique',mk:()=>({}),
  say:(p,x,nm)=>'a 4-bit block is '+nm+' as a number; to double it, shift its bits one place toward the top, drop the top bit, and if that bit was 1 add 0011 without carry: give the doubled block as a number',
  f:x=>{ const n=wh(x); if(!n||n<1||n>15) return null; const r=((n<<1)&15)^(n>=8?3:0); return r>=1?Q(r):null; },
  w:x=>{ const n=wh(x), r=((n<<1)&15)^(n>=8?3:0); return W_r27crypt3(r,[['the top bit is dropped but 0011 not added',(n<<1)&15],['0011 is added whether or not the top bit was 1',((n<<1)&15)^3],['the block is shifted toward the bottom',n>>1],['0011 is added with carry',((n<<1)&15)+(n>=8?3:0)]]); },
  ln:(x,p,r)=>{ const n=wh(x), s=(n<<1)&15; return 'shift '+B_r27crypt3(n)+' to '+B_r27crypt3(s)+(n>=8?', top bit was 1, ⊕ 0011: '+B_r27crypt3(s^3):', top bit was 0: '+B_r27crypt3(s))+' = '+r; }});
/* feedback: the self-fed key stream runs round a loop, so every block past the first loop shares a pad with one before it */
nl('27·crypt3.loop',{cite:'the feedback technique',mk:()=>({L:pick([4,5,6,8])}),
  say:(p,x,nm)=>'a self-fed key stream walks round a loop of '+p.L+' blocks of the shuffle and comes back to its start; a message of '+nm+' blocks is sent on it: give how many of its blocks share a pad with an earlier block',
  f:(x,p)=>{ const n=wh(x); return n&&n>p.L&&n<=200?Q(n-p.L):null; },
  w:(x,p)=>{ const n=wh(x), r=n-p.L, o=[]; [['the blocks of the first loop are counted, not those after it',p.L],['every block is counted',n],['the loop is taken one block longer',r-1],['the start block is counted again on top of the repeats',r+1]].forEach(([why,v])=>{ if(v>0&&v<=999&&v!==r&&!o.some(z=>z[1].p===v)) o.push([why,Q(v)]); }); return o.slice(0,3); },
  ln:(x,p,r)=>qs(x)+' − '+p.L+' = '+r});
sd('27·crypt3.blocks','27·crypt3','4-bit blocks and block counts',()=>pick([Q(1),Q(2),Q(3),Q(5),Q(6),Q(9),Q(11),Q(13),Q(14),Q(10),Q(12),Q(20)]));
