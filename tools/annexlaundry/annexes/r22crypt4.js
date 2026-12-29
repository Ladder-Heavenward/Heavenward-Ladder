/* 22·crypt4 Can One Fingerprint Vouch for a Million Files? (cryptography). Techniques: tree, one-time signature, chained-date,
   grow-only, pin-and-token, self-naming, pick-two. Numbers only from the page: 2²⁰ photos, 256-bit codes of 32 bytes, a path proof of
   log₂ n codes (20 × 32 = 640 bytes, carried as bits); a one-time key of 256 pairs and 512 published codes, about 128 places to match after a second
   signature and 32 after four; 2¹⁰ keys under one root with a 10-code proof; Claire's record d₅₀₀ and the printed head L₁₀₀₀;
   a grow-only proof of at most about twice log₂ n codes; a 160-bit name at 5 bits a sign, 32 signs.
   Made-up cases, said as cases: one-time keys over short toy fingerprints (8 to 64 bits).
   No link: pin-and-token and pick-two judge schemes by what they risk or give up; nothing on them is counted. */
//@nl
const W_r22crypt4=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isInteger(v)&&v>0?Q(v):null):v; if(!q||!(q.p>0)||q.p>999||q.q>12||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
const L2_r22crypt4=x=>{ const n=wh(x); return n&&n>=2&&!(n&(n-1))?Math.round(Math.log2(n)):null; };
/* tree: n items, a power of two, need log₂ n codes in a path proof */
nl('22·crypt4.path',{cite:'the tree technique',mk:()=>({}),
  say:(p,x,nm)=>'a fingerprint tree is built over '+nm+' items, a power of two, pairing codes level by level up to one root; give how many codes the path proof of one item holds',
  f:x=>{ const k=L2_r22crypt4(x); return k?Q(k):null; },
  w:x=>{ const k=L2_r22crypt4(x), n=wh(x); return k?W_r22crypt4(Q(k),[['every other code is fetched, half the items',n/2],['the root is counted in the proof as well',k+1],['the item’s own code is counted too, and the root',k+2],['the codes of every item are fetched',n]]):[]; },
  ln:(x,p,r)=>'log₂ '+qs(x)+' = '+r});
/* grow-only: the proof that an old tree starts a new one of n items needs at most about twice log₂ n codes */
nl('22·crypt4.grow',{cite:'the grow-only technique',mk:()=>({}),
  say:(p,x,nm)=>'a public log is a fingerprint tree of '+nm+' items, a power of two, added to only at its end; give the most codes, at about twice log₂ n, that a proof from an older root can need',
  f:x=>{ const k=L2_r22crypt4(x); return k?Q(2*k):null; },
  w:x=>{ const k=L2_r22crypt4(x), n=wh(x); return k?W_r22crypt4(Q(2*k),[['one path proof is taken as enough, log₂ n codes',k],['the log is taken to resend every item',n],['the sizes are halved, not their logs doubled',n/2],['the two roots are added to the path proof',k+2]]):[]; },
  ln:(x,p,r)=>'2 × log₂ '+qs(x)+' = 2 × '+L2_r22crypt4(x)+' = '+r});
/* chained-date: a record at link k, the printed head at link m: the links recomputed from hers to the head */
nl('22·crypt4.links',{cite:'the chained-date technique',mk:()=>({m:pick([100,200,500,1000])}),
  say:(p,x,nm)=>'a record went into a chain of fingerprints as record number '+nm+', and the head printed this week is link '+p.m+'; give how many links are recomputed, one after the other, from the record’s link to the printed head',
  f:(x,p)=>{ const k=wh(x); return k&&k<p.m?Q(p.m-k):null; },
  w:(x,p)=>{ const k=wh(x); return k?W_r22crypt4(Q(p.m-k),[['the record’s own link is recomputed too',p.m-k+1],['the chain is recomputed from its start',p.m],['the links before the record are counted, not after',k],['the head is taken as already known, so one link fewer',p.m-k-1]]):[]; },
  ln:(x,p,r)=>'links '+(wh(x)+1)+' to '+p.m+': '+p.m+' − '+qs(x)+' = '+r});
/* one-time signature: after k signatures a forger must match about b ÷ 2ᵏ⁻¹ places */
nl('22·crypt4.places',{cite:'the one-time signature technique',mk:()=>({k:pick([2,3,4])}),
  say:(p,x,nm)=>'a one-time key over fingerprints of '+nm+' bits has signed '+p.k+' different messages, each new one revealing the other string of about half the pairs still closed; give about how many places a forger’s fingerprint must still match',
  f:(x,p)=>{ const b=wh(x), d=Math.pow(2,p.k-1); return b&&b>=8&&b%d===0?Q(b/d):null; },
  w:(x,p)=>{ const b=wh(x), d=Math.pow(2,p.k-1); return b?W_r22crypt4(Q(b/d),[['the halving is begun at the first signature, not the second',b/(2*d)],['the places are shared among the signatures, not halved',b/p.k],['the key is taken to stay as strong as new',b],['the places are halved only once',b/2]]):[]; },
  ln:(x,p,r)=>qs(x)+' ÷ 2'+(p.k===2?'':['','','²','³'][p.k-1])+' = '+r});
/* one-time signature: b bits of fingerprint need 2b published codes */
nl('22·crypt4.pairs',{cite:'the one-time signature technique',mk:()=>({}),
  say:(p,x,nm)=>'a one-time signing key is made for fingerprints of '+nm+' bits; give how many codes its checking key publishes, one for each secret string',
  f:x=>{ const b=wh(x); return b&&b>=2?Q(2*b):null; },
  w:x=>{ const b=wh(x); return b?W_r22crypt4(Q(2*b),[['one code is published for each bit, not each pair’s two strings',b],['the strings revealed in one signature are counted',b],['a pair is taken for every two bits',b/2],['a code is published for every pair of bits',b*b]]):[]; },
  ln:(x,p,r)=>'2 × '+qs(x)+' = '+r});
sd('22·crypt4.counts','22·crypt4','items in a tree, bits of a fingerprint and record numbers',()=>pick([pick([4,8,16,32,64,128,256,512]),pick([8,16,32,64,128,256]),pick([50,120,300,499,500,750])]));
//@st
const V_r22crypt4=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!v||!(v.p>0)||!(v.q>=1)||!nice(v)||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
/* tree: files (a power of two) to the bits of one path proof, a 256-bit code a level, log₂ n levels; not proportional */
T('22·crypt4.proof','22·crypt4','files','bits','the tree technique',
  (q,c)=>{ const n=q.v.q===1?q.v.p:0; return n>=4&&n<=1048576&&!(n&(n-1))?{k:Math.round(Math.log2(n))}:null; },
  p=>'those files go under one fingerprint tree, their 256-bit codes paired level by level up to one root, and any one file is checked by the codes beside its path, one a level: find the size of one path proof in bits',
  (p,x)=>Q(256*p.k),
  (p,x)=>V_r22crypt4(Q(256*p.k),[[Q(p.k),'the codes are counted, not their bits'],[Q(256*(p.k+1)),'the root is sent with the proof as well'],[Q(32*p.k),'the codes are counted in bytes, not bits'],[Q(128*p.k),'each code is taken as half its length, as for a collision']]));
/* self-naming: bits of a key fingerprint to the signs of the name, 5 bits a sign */
T('22·crypt4.name','22·crypt4','bits','signs','the self-naming technique',
  q=>q.v.q===1&&q.v.p>=20&&q.v.p<=1000&&q.v.p%5===0?{}:null,
  ()=>'that is the length of a key’s fingerprint put into a name, written in letters and digits at 5 bits a sign: find how many signs that part of the name takes',
  (p,x)=>qd(x,Q(5)),
  (p,x)=>V_r22crypt4(qd(x,Q(5)),[[qd(x,Q(8)),'the bits are cut into bytes'],[qd(x,Q(6)),'six bits are taken to make a sign'],[qd(x,Q(4)),'four bits are taken to make a sign, as in hex'],[x,'each bit is taken as one sign']]));
/* one-time signature: bits of a toy fingerprint to the bytes of the checking key, 2b codes of b bits */
T('22·crypt4.key','22·crypt4','bits','bytes','the one-time signature technique',
  (q,c)=>{ const b=q.v.q===1?q.v.p:0; return [8,16,32,64].includes(b)?{b}:null; },
  p=>'that is the length of a toy fingerprint used for a one-time signing key; the checking key publishes the fingerprint of each of the two secret strings for every bit, each as long as the fingerprint itself: find the size of the checking key in bytes',
  (p,x)=>Q(p.b*p.b/4),
  (p,x)=>V_r22crypt4(Q(p.b*p.b/4),[[Q(p.b*p.b/8),'only one string of each pair is counted'],[Q(2*p.b),'the codes are counted, not their bytes'],[Q(p.b*p.b*2),'the bits are taken as bytes'],[Q(p.b/4),'one code is taken for the whole key']]));
//@src
S('22·crypt4.s_photos','22·crypt4','files','photos to back up',()=>{ const n=pk([1024,4096,16384,65536]), w=pk(WHO); return {v:Q(n),story:w+' backs up '+n.toLocaleString('en-US')+' photos from '+AT()+' to a rented server.'}; });
S('22·crypt4.s_print','22·crypt4','bits','a key fingerprint',()=>{ const n=pk([160,160,256,32,64]), w=pk(WHO); return {v:Q(n),story:w+' sets up a file server at '+AT()+' and fingerprints its checking key: '+n+' bits.'}; });
