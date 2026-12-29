/* 22·crypt3 Can a Small Mixer Be Chained Into a Fingerprint? (cryptography, rung 22). Techniques: chain, carry-on, many-collision,
   fold-back, sponge, all-or-nothing. Numbers from the page: a 256-bit passed value, 512-bit blocks (64 bytes), padding of a 1 bit,
   0 bits and the length in the last 64 bits (8 bytes); k collisions give 2ᵏ files for k · 2ᵇᐟ² tries; two glued 128-bit fingerprints
   cost (b/2) · 2ᵇᐟ² + 2ᵇᐟ², 65 · 2⁶⁴; sponge r = 1088, c = 512 on 1600 bits, collisions about 2ᶜᐟ²; 4-bit blocks masked by K ⊕ i.
   The padding is counted in whole bytes (the 1 bit rides in a byte 10000000, as files of whole bytes are padded).
   No link: the fold-back works on a cipher run forwards and backwards, not on an amount; its ⊕ is the all-or-nothing link's. */
//@nl
const W_r22crypt3=(r,c)=>{ const o=[]; for(const [why,v] of c){ if(!v||!(v.p>0)||!(v.q>=1)||v.q>12||v.p>999||(r&&qe(v,r))||o.some(z=>qe(z[1],v))) continue; o.push([why,v]); } return o.slice(0,3); };
const B_r22crypt3=n=>n.toString(2).padStart(4,'0');
/* carry-on: the padding a chained fingerprint adds to a secret and order of L bytes, 64 · ⌈(L + 9)/64⌉ − L bytes */
nl('22·crypt3.pad',{cite:'the carry-on technique',mk:()=>({}),
  say:(p,x,nm)=>'a secret and an order together are '+nm+' bytes, fed to a chained fingerprint in blocks of 64 bytes; the padding is a byte holding the 1 bit, then 0 bytes, then the length in the last 8 bytes, to a whole number of blocks: give the bytes of padding, the p that a forger appends',
  f:x=>{ const L=wh(x); return L!==null&&L>=1&&L<=9999?Q(64*Math.ceil((L+9)/64)-L):null; },
  w:x=>{ const L=wh(x), r=64*Math.ceil((L+9)/64)-L; return W_r22crypt3(Q(r),[['the length field is forgotten',Q(64*Math.ceil((L+1)/64)-L)],['only the length field is counted',Q(8)],['the block is taken as 512 bytes, not bits',Q(512*Math.ceil((L+9)/512)-L)],['the 1 bit is forgotten',Q(64*Math.ceil((L+8)/64)-L)]]); },
  ln:(x,p,r)=>{ const L=wh(x); return '64 × ⌈('+L+' + 9) ÷ 64⌉ − '+L+' = '+(64*Math.ceil((L+9)/64))+' − '+L+' = '+r; }});
/* many-collision: k collisions one after another give 2ᵏ files with one fingerprint */
nl('22·crypt3.files',{cite:'the many-collision technique',mk:()=>({}),
  say:(p,x,nm)=>'an attacker finds '+nm+' collisions of a chained fingerprint one after another, each from the passed value the last one reached, a choice of two blocks at each step; give the files that share one fingerprint',
  f:x=>{ const k=wh(x); return k!==null&&k>=2&&k<=9?Q(Math.pow(2,k)):null; },
  w:x=>{ const k=wh(x); return W_r22crypt3(Q(Math.pow(2,k)),[['two files a collision are added up, not multiplied',Q(2*k)],['the steps are squared',Q(k*k)],['the first step is taken to give one file',Q(Math.pow(2,k-1))]]); },
  ln:(x,p,r)=>'2^'+qs(x)+' = '+r});
/* many-collision: tries to break two b-bit chained fingerprints glued side by side, as a multiple of 2^(b/2): b/2 + 1 */
nl('22·crypt3.glue',{cite:'the many-collision technique',mk:()=>({}),
  say:(p,x,nm)=>'two chained fingerprints of '+nm+' bits each are glued side by side; an attacker makes 2 to the half of that many files sharing the first, in half that many steps, then finds two that share the second: give the tries as a multiple of 2 to the half of the bits',
  f:x=>{ const b=wh(x); return b!==null&&b>=8&&b<=512&&b%2===0?Q(b/2+1):null; },
  w:x=>{ const b=wh(x); return W_r22crypt3(Q(b/2+1),[['the last search, among the files, is forgotten',Q(b/2)],['the gluing is taken to need two searches only',Q(2)],['the steps are taken as all the bits',Q(b+1)]]); },
  ln:(x,p,r)=>'('+qs(x)+' ÷ 2) × 2^(b/2) + 2^(b/2): '+(wh(x)/2)+' + 1 = '+r});
/* sponge: the collision exponent c/2, c = the state's bits less the open part */
nl('22·crypt3.sponge',{cite:'the sponge technique',mk:()=>({W:pick([200,400,800,1600])}),
  say:(p,x,nm)=>'a sponge keeps a state of '+p.W+' bits, of which '+nm+' bits are the open part the file touches; give the power of 2 in the tries a collision inside needs, half the hidden part',
  f:(x,p)=>{ const r=wh(x); return r!==null&&r>=8&&r<p.W&&(p.W-r)%2===0?Q((p.W-r)/2):null; },
  w:(x,p)=>{ const r=wh(x); return W_r22crypt3(Q((p.W-r)/2),[['the open part is halved',Q(r/2)],['the hidden part is not halved',Q(p.W-r)],['the whole state is halved',Q(p.W/2)]]); },
  ln:(x,p,r)=>'c = '+p.W+' − '+qs(x)+', c ÷ 2 = '+r});
/* all-or-nothing: block i of four bits masked by K ⊕ i */
nl('22·crypt3.mask',{cite:'the all-or-nothing technique',mk:()=>({K:rint(1,15),i:rint(1,3)}),
  say:(p,x,nm)=>'a block of four bits has the value '+nm+', written in twos, and is block number '+p.i+' of an all-or-nothing package whose key is '+B_r22crypt3(p.K)+'; it is masked by the key ⊕ its number: give the masked block’s value',
  f:(x,p)=>{ const m=wh(x); if(m===null||m<1||m>15) return null; const c=m^p.K^p.i; return c>0?Q(c):null; },
  w:(x,p)=>{ const m=wh(x), r=m^p.K^p.i; return W_r22crypt3(Q(r),[['the block number is left out of the mask',Q(m^p.K)],['the key is left out of the mask',Q(m^p.i)],['the key and number are added, not folded',Q((m+p.K+p.i)%16)],['only the key is folded with the number',Q(p.K^p.i)]]); },
  ln:(x,p,r)=>{ const m=wh(x); return B_r22crypt3(m)+' ⊕ '+B_r22crypt3(p.K)+' ⊕ '+B_r22crypt3(p.i)+' = '+B_r22crypt3(m^p.K^p.i)+', that is '+r; }});
sd('22·crypt3.counts','22·crypt3','bytes, bits and steps',()=>pick([2,3,4,5,6,7,9,10,12,13,64,100,128,160,256,1088]));
//@st
/* chain: a file's bytes to the blocks fed to the mixer after padding, ⌈(L + 9)/64⌉ */
T('22·crypt3.feed','22·crypt3','bytes','plain numbers','the chain technique',
  (q,c)=>q.v.q===1&&q.v.p>=1&&q.v.p<=60000?{}:null,
  ()=>'that is the length of a file fed to a chained fingerprint whose mixer takes blocks of 512 bits, 64 bytes; the file is padded with a byte holding the 1 bit, then 0 bytes, then its length in the last 8 bytes, to a whole number of blocks: find the blocks fed to the mixer',
  (p,x)=>Q(Math.ceil((x.p+9)/64)),
  (p,x)=>{ const r=Math.ceil((x.p+9)/64), o=[]; for(const [v,why] of [[Math.ceil(x.p/64),'the padding is forgotten'],[Math.ceil((x.p+9)/512),'the block is taken as 512 bytes, not bits'],[Math.ceil(x.p/64)+1,'a whole block is always added for the padding'],[Math.floor(x.p/64),'the last part-block is dropped'],[r+1,'the start value is counted as a block']]){ if(v>0&&v!==r&&!o.some(z=>z[0].p===v)) o.push([Q(v),why]); } return o.slice(0,3); });
//@src
S('22·crypt3.s_file','22·crypt3','bytes','a file to fingerprint',()=>{ const n=pk([40,55,100,119,500,1000,3000,6400]), w=pk(WHO); return {v:Q(n),story:w+' fingerprints a file at '+AT()+': it is '+n.toLocaleString('en-US')+' bytes.'}; });
