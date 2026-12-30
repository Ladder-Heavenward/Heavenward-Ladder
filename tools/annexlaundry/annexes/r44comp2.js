/* 44·comp2 How Does a Message Check Itself? (computing). Techniques: wrapped-sum, sum-of-sums, pentagon-check, table-walk,
   remainder-check, spread, erasure, drop, array-arithmetic. Numbers only from the page: words of 8 bits, 200 + 100 + 50 = 350 = 256 + 94,
   wrapped 95, check 255 − 95 = 160; B = 3w₁ + 2w₂ + w₃ on the clock of 255; g = x³ + x + 1 (1011), message 1101 sent as 1101 001;
   32 check bits a frame; d code words sent by columns fix bursts of t·d; least distance d rebuilds d − 1 erasures; n disks of size s with
   c checks keep (n − c)s, and a second loss can come from C(n − 1, 2) pairs of the survivors.
   No link: the pentagon-check and table-walk combine digits as symmetries and give a digit, often 0, not a count; the drop technique's
   peeling works on blocks, and its chances (about 0.29) are not exact. */
//@nl
const W_r44comp2=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isInteger(v)&&v>0&&v<=999?Q(v):null):v; if(!q||!(q.p>0)||q.p>999||q.q>12||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
/* wrapped-sum: a plain sum of 8-bit words with each carry, worth 256, wrapped round to the bottom as 1 */
nl('44·comp2.wrap',{cite:'the wrapped-sum technique',mk:()=>({}),
  say:(p,x,nm)=>'the 8-bit words of a header add to '+nm+'; wrap each carry, worth 256, round to the bottom as 1; give the wrapped sum',
  f:x=>{ let n=wh(x); if(!n||n<256||n>999) return null; while(n>255) n=n-256+1; return Q(n); },
  w:x=>{ const s=wh(x); let n=s; while(n>255) n=n-256+1; return W_r44comp2(Q(n),[['the carry is thrown away',s%256],['the bits are flipped too, giving the check',255-n],['the carry is added back as 2',n+1],['the sum is left as it is',s]]); },
  ln:(x,p,r)=>{ const s=wh(x), c=Math.floor(s/256); return qs(x)+' = '+c+' · 256 + '+(s%256)+'; '+(s%256)+' + '+c+' = '+r; }});
/* wrapped-sum: the check sent is the wrapped sum with every bit flipped, 255 less it */
nl('44·comp2.flip',{cite:'the wrapped-sum technique',mk:()=>({}),
  say:(p,x,nm)=>'the wrapped sum of a header’s 8-bit words is '+nm+'; the check sent is that sum with every bit flipped; give the check',
  f:x=>{ const n=wh(x); return n&&n>=1&&n<=254?Q(255-n):null; },
  w:x=>{ const n=wh(x); return W_r44comp2(Q(255-n),[['the check is taken from 256, as on the clock of 256',256-n],['the sum is sent without flipping',n],['only the top bit is flipped',n^128]]); },
  ln:(x,p,r)=>'255 − '+qs(x)+' = '+r});
/* sum-of-sums: n words each 1 give B = 1 + 2 + … + n on the clock of 255 */
nl('44·comp2.bsum',{cite:'the sum-of-sums technique',mk:()=>({}),
  say:(p,x,nm)=>'a file of '+nm+' words, each the number 1, is checked by a running sum A of the words and a running sum B of the values of A, both on the clock of 255; give B at the end',
  f:x=>{ const n=wh(x); if(!n||n<3||n>60) return null; const t=n*(n+1)/2%255; return t>0?Q(t):null; },
  w:x=>{ const n=wh(x), t=n*(n+1)/2; return W_r44comp2(Q(t%255),[['A is given, not B',n%255],['the clock is forgotten',t],['each word is weighted one place too little',n*(n-1)/2%255],['the clock of 256 is used',t%256]]); },
  ln:(x,p,r)=>'1 + 2 + … + '+qs(x)+' = '+(wh(x)*(wh(x)+1)/2)+', on the clock of 255: '+r});
/* remainder-check: the message's bits times x³, with the remainder on division by x³ + x + 1 over the field of two appended */
const CRC_r44comp2=m=>{ let r=m<<3; for(let i=12;i>=3;i--) if(r&(1<<i)) r^=(0b1011<<(i-3)); return r; };
nl('44·comp2.crc',{cite:'the remainder-check technique',mk:()=>({}),
  say:(p,x,nm)=>'a message’s bits, read as a number in twos, make '+nm+'; three 0s make room, and the remainder on division by x³ + x + 1, the bits 1011, over the field of two is appended; give the word sent, read as a number in twos',
  f:x=>{ const m=wh(x); if(!m||m<2||m>63) return null; const r=CRC_r44comp2(m); return r>0?Q(8*m+r):null; },
  w:x=>{ const m=wh(x), r=CRC_r44comp2(m), o=(8*m)%11; return W_r44comp2(Q(8*m+r),[['the remainder is left off, only room made',8*m],['the remainder is found by ordinary division by 11',o<8?8*m+o:null],['no room is made, the remainder added to the message',m+r],['the remainder alone is sent',r]]); },
  ln:(x,p,r)=>{ const m=wh(x); return m.toString(2)+'000 ÷ 1011 leaves '+CRC_r44comp2(m).toString(2).padStart(3,'0')+': '+m.toString(2)+CRC_r44comp2(m).toString(2).padStart(3,'0')+' = '+r; }});
/* erasure: a code with least distance d rebuilds any d − 1 erasures */
nl('44·comp2.erase',{cite:'the erasure technique',mk:()=>({}),
  say:(p,x,nm)=>'a code has least distance '+nm+' between any two of its words; give how many missing symbols it can always rebuild when their places are known',
  f:x=>{ const d=wh(x); return d&&d>=3&&d<=60?Q(d-1):null; },
  w:x=>{ const d=wh(x); return W_r44comp2(Q(d-1),[['the flips it fixes are given, places unknown',Math.floor((d-1)/2)],['the distance itself is given',d],['two are kept back, as for unknown places',d-2]]); },
  ln:(x,p,r)=>qs(x)+' − 1 = '+r});
/* array-arithmetic: after a first loss, a second check fails only on a pair of the n − 1 survivors, C(n − 1, 2) pairs */
nl('44·comp2.pairs',{cite:'the array-arithmetic technique',mk:()=>({}),
  say:(p,x,nm)=>'an array of '+nm+' disks keeps two checks and has lost one disk; give how many pairs of the survivors could fail together during the rebuild and lose data',
  f:x=>{ const n=wh(x); return n&&n>=4&&n<=40?Q((n-1)*(n-2)/2):null; },
  w:x=>{ const n=wh(x); return W_r44comp2(Q((n-1)*(n-2)/2),[['the pairs are counted among all the disks, the lost one too',n*(n-1)/2],['each pair is counted twice, in both orders',(n-1)*(n-2)],['one more loss is counted, not a pair',n-1]]); },
  ln:(x,p,r)=>'C('+qs(x)+' − 1, 2) = '+(wh(x)-1)+' · '+(wh(x)-2)+' ÷ 2 = '+r});
/* array-arithmetic: n disks of size s with c checks keep (n − c)s */
nl('44·comp2.usable',{cite:'the array-arithmetic technique',mk:()=>{ const n=pick([4,5,6,8,10,12]); return {n,c:pick([1,2])}; },
  say:(p,x,nm)=>'an array of '+p.n+' disks of '+nm+' terabytes each keeps '+(p.c===1?'one check disk’s':'two check disks’')+' worth, spread round; give the usable space in terabytes',
  f:(x,p)=>{ if(!(x.p>0)||x.q>4) return null; const r=qm(x,Q(p.n-p.c)); return r.p<=999?r:null; },
  w:(x,p)=>W_r44comp2(qm(x,Q(p.n-p.c)),[['the checks are not taken out',qm(x,Q(p.n))],['the disks are mirrored in pairs instead',qm(x,Q(p.n,2))],['one check too many is taken out',p.n-p.c>1?qm(x,Q(p.n-p.c-1)):null]]),
  ln:(x,p,r)=>'('+p.n+' − '+p.c+') · '+qs(x)+' = '+r});
sd('44·comp2.counts','44·comp2','sums, distances and disks',()=>pick([pick([350,300,400,510,600]),pick([95,100,160,200]),pick([3,4,5,7,8,10,13,22]),pick([5,9,11,13,6,12])]));
//@st
const V_r44comp2=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!v||!(v.p>0)||v.q!==1||v.p>999||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
const WS_r44comp2=(x,d)=>V_r44comp2(qm(x,Q(d)),[[x,'the spreading is forgotten, one word’s fix taken as the burst'],[Q(d),'each word is taken to fix one flip, whatever its code'],[qa(x,Q(d)),'the rows are added to the flips, not multiplied'],[qm(x,Q(2*d)),'the burst is counted from both ends']]);
/* spread: bits one code word can fix to the longest burst fixed when d words are sent column by column */
T('44·comp2.spread','44·comp2','bits','bits','the spread technique',
  q=>{ const d=pk([4,7,8,16,24].filter(d=>q.v.q===1&&q.v.p>=1&&q.v.p<=8&&WS_r44comp2(q.v,d).length===3)); return d?{d}:null; },
  p=>'that is how many flipped bits one code word can fix; '+p.d+' code words are written as the rows of a grid and sent column by column, so a burst hits each word at most once for every '+p.d+' bits: find the longest burst of neighbouring flipped bits that is always fixed',
  (p,x)=>qm(x,Q(p.d)),
  (p,x)=>WS_r44comp2(x,p.d));
/* remainder-check: frames sent to the check bits they carry, 32 a frame */
T('44·comp2.frames','44·comp2','packets','bits','the remainder-check technique',
  q=>q.v.q===1&&q.v.p>=2&&q.v.p<=30?{}:null,
  ()=>'those packets go out as frames from a network card, each with the remainder on division by a fixed polynomial of degree 32 appended, one check bit for each degree: find the check bits sent',
  (p,x)=>qm(x,Q(32)),
  (p,x)=>V_r44comp2(qm(x,Q(32)),[[qm(x,Q(33)),'the divisor’s 33 terms are counted, not its degree'],[qm(x,Q(4)),'the check is counted in bytes, not bits'],[Q(32),'one frame’s check is taken for all of them']]));
//@src
S('44·comp2.s_frames','44·comp2','packets','frames through a network card',()=>{ const n=pk([5,10,12,16,20,25,30]), w=pk(WHO); return {v:Q(n),story:w+' counts the packets a network card sends in one burst at '+AT()+': '+n+' packets.'}; });
S('44·comp2.s_fix','44·comp2','bits','a code’s fixing power',()=>{ const n=pk([1,1,2,3]), w=pk(WHO); return {v:Q(n),story:w+' picks a code for a music disc at '+AT()+': each code word can fix '+n+' flipped '+(n===1?'bit':'bits')+'.'}; });
