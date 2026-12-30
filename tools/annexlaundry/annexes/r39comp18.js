/* 39·comp18 How Do Bits Travel Down a Wire Without Losing Their Place? (computing, rung 39). Techniques: half-cell, balanced-block,
   many-level, marked-break, flag-stuffing, distance-byte, zero-count, digit-code, tag-length-value, go-ahead. Numbers from the page:
   1000 bits/s to 2000 halves/s; a byte as a ten-bit word, 2¹⁰ = 1024, C(10, 5) = 252; M levels carry log₂ M bits a pulse (80 000
   pulses, 160 000 bits); a cycle of levels swings at a quarter of the bit rate; runs of four 0s swapped; a 0 slipped after five 1s;
   1000 bytes with no 0 cost 4 distance bytes and an end mark, 1005; the count of 0s for k data bits takes log₂(k + 1) bits rounded
   up; a digit d kept as d + 3, turned over 12 − d; lengths below 128 one byte, else 128 plus the count of base 256 bytes (300 to
   130 1 44); over 8-byte frames n bytes take 1 + (n − 6) ÷ 7 frames rounded up (100 bytes: 15), gaps only inside blocks.
   Stations: half-cell (kilobits a second to thousand symbols a second), many-level (back), cycle swing (to kilohertz), balanced
   block (data to line rate), distance-byte (bytes to bytes sent). */
//@nl
const W_r39comp18=(r,c)=>{ const o=[]; for(const [why,v] of c){ if(!v||!(v.p>0)||!(v.q>=1)||v.q>12||v.p>999||(r&&qe(v,r))||o.some(z=>qe(z[1],v))) continue; o.push([why,v]); } return o.slice(0,3); };
const L2_r39comp18=n=>{ let b=0; while(Math.pow(2,b)<n) b++; return b; };
const C_r39comp18=(n,k)=>{ let r=1; for(let i=1;i<=k;i++) r=r*(n-k+i)/i; return Math.round(r); };
/* balanced-block: the words of n bits with as many 1s as 0s, C(n, n/2) */
nl('39·comp18.balanced',{cite:'the balanced-block technique',mk:()=>({}),
  say:(p,x,nm)=>'a block code uses words of '+nm+' bits; give how many of them have exactly as many 1s as 0s',
  f:x=>{ const n=wh(x); return n&&n>=2&&n<=12&&n%2===0?Q(C_r39comp18(n,n/2)):null; },
  w:x=>{ const n=wh(x); return n?W_r39comp18(Q(C_r39comp18(n,n/2)),[['every word is counted',Q(Math.pow(2,n))],['half of all the words is taken',Q(Math.pow(2,n-1))],['the words with one 1 too many are counted',Q(C_r39comp18(n,n/2+1))]]):[]; },
  ln:(x,p,r)=>'choose '+(wh(x)/2)+' places of '+qs(x)+' for the 1s: '+r});
/* marked-break: each run of four 0s is swapped for a pattern with a marked break */
nl('39·comp18.swaps',{cite:'the marked-break technique',mk:()=>({}),
  say:(p,x,nm)=>'on a line whose pulses take turns in sign, the data holds '+nm+' 0s in a row, and every run of four 0s is swapped for a pattern ending in a marked break; give how many marked breaks it sends',
  f:x=>{ const n=wh(x); return n&&n>=4&&n<=999?Q(Math.floor(n/4)):null; },
  w:x=>{ const n=wh(x); return n?W_r39comp18(Q(Math.floor(n/4)),[['the runs are rounded up',Q(Math.ceil(n/4))],['runs of eight are swapped, as on the older line',Q(Math.floor(n/8))],['every 0 is given a break',Q(n)],['two breaks are counted in each swap',Q(2*Math.floor(n/4))]]):[]; },
  ln:(x,p,r)=>qs(x)+' ÷ 4, rounded down = '+r});
/* flag-stuffing: a 0 slipped in after every five 1s in a row */
nl('39·comp18.stuff',{cite:'the flag-stuffing technique',mk:()=>({}),
  say:(p,x,nm)=>'a frame’s data holds '+nm+' 1s in a row, and the sender slips in a 0 after every five 1s in a row; give how many 0s it slips in',
  f:x=>{ const n=wh(x); return n&&n>=5&&n<=999?Q(Math.floor(n/5)):null; },
  w:x=>{ const n=wh(x); return n?W_r39comp18(Q(Math.floor(n/5)),[['a 0 is slipped in after every four 1s',Q(Math.floor(n/4))],['a 0 is slipped in after every six, the flag’s run',Q(Math.floor(n/6))],['the bits sent are given, not the 0s slipped in',Q(n+Math.floor(n/5))]]):[]; },
  ln:(x,p,r)=>qs(x)+' ÷ 5, rounded down = '+r});
/* distance-byte: n bytes with no 0 are sent as n + ⌈n/254⌉ + 1 bytes */
nl('39·comp18.cobs',{cite:'the distance-byte technique',mk:()=>({}),
  say:(p,x,nm)=>'a frame of '+nm+' bytes, none of them 0, is sent with distance bytes, a run of 254 bytes with no 0 taking one, and a 0 to mark its end; give how many bytes are sent',
  f:x=>{ const n=wh(x); return n&&n>=2&&n<=990?Q(n+Math.ceil(n/254)+1):null; },
  w:x=>{ const n=wh(x); return n?W_r39comp18(Q(n+Math.ceil(n/254)+1),[['the end mark is left out',Q(n+Math.ceil(n/254))],['the distance bytes are rounded down',Q(n+Math.floor(n/254)+1)],['the worst cost of bit stuffing, one in five, is used',Q(n+Math.floor(n/5))],['a distance is counted at the front and again at the end',Q(n+Math.ceil(n/254)+2)]]):[]; },
  ln:(x,p,r)=>qs(x)+' + '+Math.ceil(wh(x)/254)+' distance byte'+(Math.ceil(wh(x)/254)===1?'':'s')+' + 1 end mark = '+r});
/* zero-count: the count of 0s for k data bits needs log₂(k + 1) bits, rounded up */
nl('39·comp18.field',{cite:'the zero-count technique',mk:()=>({}),
  say:(p,x,nm)=>'data of '+nm+' bits is sent with a check field holding the count of its 0s in twos; give how many bits the field needs',
  f:x=>{ const k=wh(x); return k&&k>=3&&k<=999?Q(L2_r39comp18(k+1)):null; },
  w:x=>{ const k=wh(x); return k?W_r39comp18(Q(L2_r39comp18(k+1)),[['the count k is fitted, not k + 1',Q(L2_r39comp18(k))],['the bits are rounded down',Q(Math.floor(Math.log2(k+1)+1e-9))],['one bit is kept for every data bit',Q(k)]]):[]; },
  ln:(x,p,r)=>'the count runs 0 to '+qs(x)+', '+(wh(x)+1)+' values: '+r+' bits'});
/* digit-code: a digit d kept as d + 3 and turned over bit by bit holds 12 − d, the shifted 9 − d */
nl('39·comp18.nines',{cite:'the digit-code technique',mk:()=>({}),
  say:(p,x,nm)=>'the digit '+nm+' is kept in four bits as itself plus three; give the number the four bits hold after every bit is turned over',
  f:x=>{ const d=wh(x); return d&&d>=1&&d<=9?Q(12-d):null; },
  w:x=>{ const d=wh(x); return d?W_r39comp18(Q(12-d),[['the shift is forgotten: 15 less the digit',Q(15-d)],['the digit stood for is given, not the bits',Q(9-d)],['the bits are left as they were',Q(d+3)]]):[]; },
  ln:(x,p,r)=>'15 − ('+qs(x)+' + 3) = '+r});
/* tag-length-value: a field is a tag byte, the length (one byte below 128, else a count byte and base 256 bytes) and the value */
nl('39·comp18.tlv',{cite:'the tag-length-value technique',mk:()=>({}),
  say:(p,x,nm)=>'a field’s value is '+nm+' bytes long, and it is written as one tag byte, its length and the value; give how many bytes the whole field takes',
  f:x=>{ const L=wh(x); return L&&L>=2&&L<=990?Q(L+1+(L<128?1:L<256?2:3)):null; },
  w:x=>{ const L=wh(x); if(!L) return []; const r=L+1+(L<128?1:L<256?2:3); return W_r39comp18(Q(r),[['the length is taken to fit one byte',Q(L+2)],['the tag is left out',Q(r-1)],['the length is given one byte for each of its decimal digits',Q(L+1+String(L).length)],['only the value is counted',Q(L)]]); },
  ln:(x,p,r)=>{ const L=wh(x); return '1 tag + '+(L<128?'1 length byte':L<256?'1 count byte + 1 length byte':'1 count byte + 2 length bytes')+' + '+qs(x)+' = '+r; }});
/* go-ahead: over 8-byte frames, n bytes take 1 + ⌈(n − 6) ÷ 7⌉ frames */
nl('39·comp18.frames',{cite:'the go-ahead technique',mk:()=>({}),
  say:(p,x,nm)=>'a message of '+nm+' bytes goes in frames of 8 bytes: a first frame with 6 bytes of data, then numbered frames of 7; give how many frames the sender sends',
  f:x=>{ const n=wh(x); return n&&n>=8&&n<=4095?Q(1+Math.ceil((n-6)/7)):null; },
  w:x=>{ const n=wh(x); return n?W_r39comp18(Q(1+Math.ceil((n-6)/7)),[['every frame is taken to carry 8 bytes of data',Q(Math.ceil(n/8))],['every frame is taken to carry 7',Q(Math.ceil(n/7))],['the last part frame is not counted',Q(1+Math.floor((n-6)/7))],['the first frame is forgotten',Q(Math.ceil((n-6)/7))]]):[]; },
  ln:(x,p,r)=>'1 + ⌈('+qs(x)+' − 6) ÷ 7⌉ = '+r});
/* go-ahead: c numbered frames in blocks of B leave c − ⌈c/B⌉ gaps, gaps only inside a block */
nl('39·comp18.gaps',{cite:'the go-ahead technique',mk:()=>({B:pick([2,3,4,5,8])}),
  say:(p,x,nm)=>'after the first frame, '+nm+' numbered frames go in blocks of '+p.B+', each block started by a go-ahead and a least gap left between frames inside a block; give how many gaps are left',
  f:(x,p)=>{ const c=wh(x); return c&&c>p.B&&c<=999?Q(c-Math.ceil(c/p.B)):null; },
  w:(x,p)=>{ const c=wh(x); return c?W_r39comp18(Q(c-Math.ceil(c/p.B)),[['a gap is left between every two frames',Q(c-1)],['the go-aheads are counted, not the gaps',Q(Math.ceil(c/p.B))],['a gap is counted after every frame',Q(c)],['the blocks are rounded down',Q(c-Math.floor(c/p.B))]]):[]; },
  ln:(x,p,r)=>qs(x)+' frames − '+Math.ceil(wh(x)/p.B)+' blocks = '+r});
sd('39·comp18.counts','39·comp18','counts of bits, bytes and frames',()=>pick([pick([2,4,6,8,10]),pick([3,5,7,8,9]),pick([20,30,50,100,200,300,500])]));
//@st
const D_r39comp18=v=>{ if(!v||!(v.p>0)||!(v.q>=1)) return false; let f=v.p/v.q; if(!isFinite(f)) return false; while(f>=1000) f/=1000; while(f<1) f*=1000; return f>=1&&f<=999.9&&Math.abs(Math.round(f*10)-f*10)<1e-6; };
const OK_r39comp18=(r,ws)=>D_r39comp18(r)&&ws.every(v=>D_r39comp18(v)&&!qe(v,r))&&!ws.some((v,i)=>ws.some((u,j)=>j>i&&qe(u,v)));
/* half-cell: each bit sent as two halves with a change between, so twice the symbols a second */
T('39·comp18.half','39·comp18','kilobits a second','thousand symbols a second','the half-cell technique',
  q=>OK_r39comp18(qm(q.v,Q(2)),[q.v,qd(q.v,Q(2)),qm(q.v,Q(4))])?{}:null,
  ()=>'bits go down a wire in the half-cell code, each bit two halves with a change in the middle, each half one symbol on the line: find the symbols a second, in thousands',
  (p,x)=>qm(x,Q(2)),
  (p,x)=>[[x,'one symbol is counted for each bit'],[qd(x,Q(2)),'the two halves are taken as one symbol for two bits'],[qm(x,Q(4)),'two changes a half are counted']]);
/* many-level: with M levels each pulse carries log₂ M bits */
T('39·comp18.levels','39·comp18','thousand symbols a second','kilobits a second','the many-level technique',
  q=>{ const M=pk([4,8,16].filter(M=>{ const b=Math.log2(M); return OK_r39comp18(qm(q.v,Q(b)),[qm(q.v,Q(M)),qd(q.v,Q(b)),qm(q.v,Q(M-1))]); })); return M?{M,b:Math.log2(M)}:null; },
  p=>'each pulse on a line is set to one of '+p.M+' levels, and a pulse of M levels carries log₂ M bits: find the bit rate in kilobits a second',
  (p,x)=>qm(x,Q(p.b)),
  (p,x)=>[[qm(x,Q(p.M)),'the levels are counted as bits'],[qd(x,Q(p.b)),'the pulses are divided by the bits each carries'],[qm(x,Q(p.M-1)),'the steps between levels are counted as bits']]);
/* many-level: a cycle of three levels stepped only by 1s swings at most at a quarter of the bit rate */
T('39·comp18.swing','39·comp18','kilobits a second','kilohertz','the many-level technique',
  q=>OK_r39comp18(qd(q.v,Q(4)),[qd(q.v,Q(2)),q.v,qm(q.v,Q(4))])?{}:null,
  ()=>'bits are sent on a three-level code whose levels run round the cycle 0, +, 0, −, each 1 stepping one place and each 0 staying put: find the fastest swing of the wire in kilohertz',
  (p,x)=>qd(x,Q(4)),
  (p,x)=>[[qd(x,Q(2)),'a swing is taken as two steps, as on a two-level line'],[x,'one swing is counted for each bit'],[qm(x,Q(4)),'the four bits of the cycle multiply the rate instead of dividing it']]);
/* balanced-block: each byte sent as a ten-bit word, so the line carries 10/8 of the data rate */
T('39·comp18.balance','39·comp18','kilobits a second','kilobits a second','the balanced-block technique',
  q=>OK_r39comp18(qm(q.v,Q(5,4)),[qm(q.v,Q(4,5)),qm(q.v,Q(2)),qa(q.v,Q(2))])?{}:null,
  ()=>'a camera link sends each byte of its data as a ten-bit word chosen for balance and short runs: find the rate of bits on the line, in kilobits a second',
  (p,x)=>qm(x,Q(5,4)),
  (p,x)=>[[qm(x,Q(4,5)),'the eight data bits are taken out of ten, not ten for eight'],[qm(x,Q(2)),'the half-cell code’s doubling is used'],[qa(x,Q(2)),'two bits are added once, not two for every byte']]);
/* distance-byte: n bytes with no 0 sent with ⌈n/254⌉ distance bytes and an end mark */
T('39·comp18.cobsst','39·comp18','bytes','bytes','the distance-byte technique',
  (q,c)=>{ const n=q.v.q===1?q.v.p:0; if(n<2||n>990) return null; const k=Math.ceil(n/254); return OK_r39comp18(Q(n+k+1),[Q(n+k),Q(n+Math.floor(n/5)),Q(n+k+2)])?{k}:null; },
  p=>'bytes with no 0 among them are framed with distance bytes, one for each run of up to 254 bytes, and a 0 to mark the end: find the bytes sent',
  (p,x)=>qa(x,Q(p.k+1)),
  (p,x)=>[[qa(x,Q(p.k)),'the end mark is left out'],[qa(x,Q(Math.floor(x.p/5))),'the worst cost of bit stuffing, one in five, is used'],[qa(x,Q(p.k+2)),'a distance is counted at the front and again at the end']],{par:1});
//@src
S('39·comp18.s_pulses','39·comp18','thousand symbols a second','pulses on an old copper pair',()=>{ const n=pk([20,40,80,100,160,200]), w=pk(WHO); return {v:Q(n),story:w+' tests an old copper pair at '+AT()+': it carries '+(n*1000).toLocaleString('en-US')+' pulses a second.'}; });
S('39·comp18.s_link','39·comp18','kilobits a second','a serial link’s data rate',()=>{ const n=pk([8,16,40,64,80,100,160,400,800]), w=pk(WHO); return {v:Q(n),story:w+' sets up a serial link at '+AT()+' to carry '+n+' kilobits a second.'}; });
S('39·comp18.s_frame','39·comp18','bytes','a frame of sensor data',()=>{ const n=pk([20,50,100,200,300,500,800]), w=pk(WHO); return {v:Q(n),story:w+' reads a frame of sensor data at '+AT()+': '+n+' bytes, none of them 0.'}; });
