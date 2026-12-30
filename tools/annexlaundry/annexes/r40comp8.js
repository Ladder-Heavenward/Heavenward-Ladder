/* 40·comp8 How Is Data Packed for the Wire and the Disk? (computing). Techniques: byte-order, flattening, seven-bit, self-describing,
   container, line-check. Numbers only from the page: 70 000 split by 256 into 0, 1, 17, 112; a name as its length then its letters,
   a 2-byte number high byte first; groups of seven bits, 128 added to every byte but the last (300 is 172, 2); the fold 2x and −2x − 1;
   a tag of field number times 8 plus a kind; i7e, 4:Finn; headers of 512 bytes, files rounded up to 512, two empty blocks at the end;
   a program line of a count byte, a 2-byte address, a kind byte, the data and a check byte, written two digits in sixteens a byte after a
   colon, the check making the sum 0 on a clock of 256 (226 + 30). Counts of a log kept 4 bytes each are a made-up case, said as one.
   All techniques linked. */
//@nl
const W_r40comp8=(r,c)=>{ const o=[]; for(const [why,v0] of c){ const v=typeof v0==='number'?(Number.isInteger(v0)?Q(v0):null):v0; if(!v||!(v.p>0)||v.q<1||v.q>12||v.p>999||(r&&qe(v,r))||o.some(z=>qe(z[1],v))) continue; o.push([why,v]); } return o.slice(0,3); };
/* byte-order: sent low byte first, the first byte on the wire is the remainder by 256 */
nl('40·comp8.low',{cite:'the byte-order technique',mk:()=>({}),
  say:(p,x,nm)=>'a count of '+nm+' is split by 256 into bytes and sent low byte first; give the first byte on the wire',
  f:x=>{ const n=wh(x); return n&&n>=257&&n<=99999&&n%256!==0?Q(n%256):null; },
  w:x=>{ const n=wh(x); return n?W_r40comp8(Q(n%256),[['the top byte is sent first, as high byte first does',Math.floor(n/256)%256],['the count is split by 16, not 256',n%16],['255 is taken off instead of the 256s',n-255*Math.floor(n/256)]]):[]; },
  ln:(x,p,r)=>qs(x)+' = '+Math.floor(wh(x)/256)+' × 256 + '+r+': low byte '+r});
/* byte-order: a 2-byte number rebuilt high byte first, top · 256 + low */
nl('40·comp8.two',{cite:'the byte-order technique',mk:()=>({b:pick([0,7,17,44,112,200])}),
  say:(p,x,nm)=>'a 2-byte number arrives high byte first as '+nm+', then '+p.b+'; give the number',
  f:(x,p)=>{ const a=wh(x); return a&&a>=1&&a<=3?Q(256*a+p.b):null; },
  w:(x,p)=>{ const a=wh(x); return a?W_r40comp8(Q(256*a+p.b),[['the bytes are read low byte first',256*p.b+a],['the bytes are added, not weighed by 256',a+p.b],['the top byte is weighed by 255',255*a+p.b],['the top byte is weighed by 100 as in tens',100*a+p.b]]):[]; },
  ln:(x,p,r)=>qs(x)+' × 256 + '+p.b+' = '+r});
/* flattening: a text sent as its length then its letters; a length below 256 takes one byte */
nl('40·comp8.flat',{cite:'the flattening technique',mk:()=>({a:pick([2,4])}),
  say:(p,x,nm)=>'a record of a name of '+nm+' letters, one byte each, and an age as a '+p.a+'-byte number is flattened with a one-byte length before the name; give the bytes it takes',
  f:(x,p)=>{ const n=wh(x); return n&&n>=2&&n<=250?Q(n+1+p.a):null; },
  w:(x,p)=>{ const n=wh(x); return n?W_r40comp8(Q(n+1+p.a),[['the length before the name is left out',n+p.a],['the address of the name is sent in its place, 8 bytes',8+1+p.a],['the age is taken as one byte',n+2],['the length is taken as two bytes',n+2+p.a]]):[]; },
  ln:(x,p,r)=>'1 length + '+qs(x)+' letters + '+p.a+' = '+r});
/* seven-bit: the bytes a whole number takes, one for each group of seven bits */
nl('40·comp8.groups',{cite:'the seven-bit technique',mk:()=>({}),
  say:(p,x,nm)=>'the whole number '+nm+' is written seven bits at a time, one group to a byte, the top bit of each byte saying another follows; give how many bytes it takes',
  f:x=>{ const n=wh(x); return n&&n<=99999?Q(n<128?1:n<16384?2:3):null; },
  w:x=>{ const n=wh(x); if(!n) return []; const r=n<128?1:n<16384?2:3, e=n<256?1:n<65536?2:3; return W_r40comp8(Q(r),[['the number is fitted in whole bytes of eight bits',e],['a fixed four bytes are kept',4],['the keep-going bit is counted as a byte of its own',r+1],['the groups are taken as eight bits',e===r?r-1:e]]); },
  ln:(x,p,r)=>{ const n=wh(x); return qs(x)+(n<128?' is below 128':n<16384?' is from 128 up to 16 383':' is from 16 384 up to 2 097 151')+': '+r+' byte'+(r==='1'?'':'s'); }});
/* seven-bit: the fold of a negative number, minus n to 2n − 1 */
nl('40·comp8.fold',{cite:'the seven-bit technique',mk:()=>({}),
  say:(p,x,nm)=>'a signed field holds minus '+nm+', and is folded before it is written seven bits at a time, non-negative numbers to the even and negative to the odd; give the folded number',
  f:x=>{ const n=wh(x); return n&&n>=1&&n<=499?Q(2*n-1):null; },
  w:x=>{ const n=wh(x); return n?W_r40comp8(Q(2*n-1),[['the sign is dropped and the number folded as a non-negative one',2*n],['one is added instead of taken off',2*n+1],['the number is not folded at all, as if it were positive',n]]):[]; },
  ln:(x,p,r)=>'−2 · (−'+qs(x)+') − 1 = '+r});
/* seven-bit: a field's tag, its number times 8 plus its kind */
nl('40·comp8.tag',{cite:'the seven-bit technique',mk:()=>({k:pick([0,1,2,5])}),
  say:(p,x,nm)=>'a field numbered '+nm+' holds a value of kind '+p.k+'; give the tag written before it, the field’s number times 8 plus its kind',
  f:(x,p)=>{ const n=wh(x); return n&&n>=1&&n<=120?Q(8*n+p.k):null; },
  w:(x,p)=>{ const n=wh(x); return n?W_r40comp8(Q(8*n+p.k),[['the kind is multiplied by 8 and the number added',8*p.k+n],['the kind is left off',8*n],['the number is multiplied by 7, the bits of a group',7*n+p.k],['the kind is added before multiplying',8*(n+p.k)]]):[]; },
  ln:(x,p,r)=>qs(x)+' × 8 + '+p.k+' = '+r});
/* self-describing: a text written as its length, a colon and its letters */
nl('40·comp8.text',{cite:'the self-describing technique',mk:()=>({}),
  say:(p,x,nm)=>'a text of '+nm+' letters is written in the form that says its own kind, its length in digits, a colon, then its letters, one byte each; give the bytes it takes',
  f:x=>{ const n=wh(x); return n&&n>=1&&n<=900?Q(n+String(n).length+1):null; },
  w:x=>{ const n=wh(x); return n?W_r40comp8(Q(n+String(n).length+1),[['the colon is left out',n+String(n).length],['only the letters are counted',n],['an end mark e is added as for a number or a list',n+String(n).length+2]]):[]; },
  ln:(x,p,r)=>String(wh(x)).length+' digit'+(String(wh(x)).length===1?'':'s')+' + 1 colon + '+qs(x)+' letters = '+r});
/* container: a file in a headers-only layout takes a 512-byte header and its data rounded up to blocks of 512 */
nl('40·comp8.blocks',{cite:'the container technique',mk:()=>({}),
  say:(p,x,nm)=>'a file of '+nm+' bytes is packed with a header of one 512-byte block before it and its data rounded up to whole blocks of 512 bytes; give the blocks it takes',
  f:x=>{ const n=wh(x); return n&&n>=2&&n<=99999&&n%512!==0?Q(1+Math.ceil(n/512)):null; },
  w:x=>{ const n=wh(x); return n?W_r40comp8(Q(1+Math.ceil(n/512)),[['the header is forgotten',Math.ceil(n/512)],['a header is counted for every block of data',2*Math.ceil(n/512)],['the two empty end blocks of the whole pack are counted with this file',3+Math.ceil(n/512)],['the end blocks are counted and the header forgotten',2+Math.ceil(n/512)]]):[]; },
  ln:(x,p,r)=>'1 header + '+qs(x)+' ÷ 512 rounded up, '+Math.ceil(wh(x)/512)+', = '+r});
/* line-check: the check byte, 256 less the sum's remainder by 256 */
nl('40·comp8.check',{cite:'the line-check technique',mk:()=>({}),
  say:(p,x,nm)=>'the bytes of a program line before its check byte add to '+nm+'; give the check byte that makes the whole line sum to 0 on a clock of 256',
  f:x=>{ const s=wh(x); return s&&s>=2&&s<=99999&&s%256!==0?Q(256-s%256):null; },
  w:x=>{ const s=wh(x); return s?W_r40comp8(Q(256-s%256),[['the sum’s remainder is written as the check',s%256],['the line is made to come to 255, as another format does',255-s%256],['the remainder is taken from 255 and 1 forgotten',(256-s%256)+1]]):[]; },
  ln:(x,p,r)=>qs(x)+' mod 256 = '+(wh(x)%256)+', 256 − '+(wh(x)%256)+' = '+r});
sd('40·comp8.counts','40·comp8','counts of bytes, letters and fields',()=>pick([pick([1,2,3]),pick([4,5,7,9,12,20]),pick([226,300,700,1000,1500,3000]),pick([70000,1200,5000])]));
//@st
const OK_r40comp8=v=>{ if(!v||!(v.p>0)||!(v.q>=1)||!Number.isFinite(v.p)||!nice(v)||v.p/v.q>99999) return false; const T=BigInt(10);
  for(let E=-12;E<=12;E+=3){ const k=1-E; let n=BigInt(v.p), d=BigInt(v.q); if(k>=0) n*=T**BigInt(k); else d*=T**BigInt(-k); if(n%d!==BigInt(0)) continue; const t=n/d; if(t>=BigInt(10)&&t<BigInt(10000)) return true; } return false; };
const V_r40comp8=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!OK_r40comp8(v)||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
/* seven-bit: bytes of a log of counts kept 4 bytes each to bytes written seven bits at a time, every count needing g groups */
T('40·comp8.shrink','40·comp8','bytes','bytes','the seven-bit technique',
  (q,c)=>{ if(q.v.q!==1||q.v.p%4!==0) return null; const g=pk([1,2,3].filter(g=>{ const r=qm(q.v,Q(g,4)); return OK_r40comp8(r)&&V_r40comp8(r,[[q.v,''],[qm(q.v,Q(g+1,4)),''],[qm(q.v,Q(7*g,32)),''],[qd(q.v,Q(4)),''],[qm(q.v,Q(g,8)),'']]).length===3; })); return g?{g}:null; },
  p=>'that is a log of counts kept in 4 bytes each, every count '+(p.g===1?'below 128':p.g===2?'from 128 up to 16 383':'from 16 384 up to 2 097 151')+'; written instead seven bits at a time, one group to a byte: find the bytes the log takes',
  (p,x)=>qm(x,Q(p.g,4)),
  (p,x)=>V_r40comp8(qm(x,Q(p.g,4)),[[x,'four bytes are kept for each count'],[qm(x,Q(p.g+1,4)),'the keep-going bit is counted as a byte of its own'],[qm(x,Q(7*p.g,32)),'the bits of the groups are counted as bytes'],[qd(x,Q(4)),'every count is taken to fit one byte'],[qm(x,Q(p.g,8)),'the groups are taken as half a byte']]));
SING['characters']='character';
/* line-check: data bytes to the characters of one program line, a colon and two digits for each of the 5 + n bytes */
T('40·comp8.line','40·comp8','bytes','characters','the line-check technique',
  (q,c)=>{ if(q.v.q!==1||q.v.p<1||q.v.p>255) return null; const r=Q(2*q.v.p+11); return OK_r40comp8(r)&&V_r40comp8(r,[[Q(2*q.v.p+1),''],[Q(q.v.p+6),''],[Q(2*q.v.p+10),''],[Q(2*q.v.p+9),'']]).length===3?{}:null; },
  ()=>'those bytes are the data of one line of a program file: after a colon come a count byte, a 2-byte address, a kind byte, the data and a check byte, each byte written as two digits in sixteens: find the characters in the line',
  (p,x)=>qa(qm(x,Q(2)),Q(11)),
  (p,x)=>V_r40comp8(qa(qm(x,Q(2)),Q(11)),[[qa(qm(x,Q(2)),Q(1)),'the count, address, kind and check are left out'],[qa(x,Q(6)),'each byte is taken as one character'],[qa(qm(x,Q(2)),Q(10)),'the colon is forgotten'],[qa(qm(x,Q(2)),Q(9)),'the address is taken as one byte']]),{par:1});
//@src
S('40·comp8.s_log','40·comp8','bytes','a log of counts',()=>{ const n=pk([400,800,1200,2000,4000,8000,12000,40000]), w=pk(WHO); return {v:Q(n),story:w+' saves a log of counts, 4 bytes each, at '+AT()+': '+n.toLocaleString('en-US')+' bytes.'}; });
S('40·comp8.s_data','40·comp8','bytes','data for one line of a program file',()=>{ const n=pk([3,8,16,20,32]), w=pk(WHO); return {v:Q(n),story:w+' has '+n+' bytes of a program to load into a small chip at '+AT()+', to go in one line of the file.'}; });
