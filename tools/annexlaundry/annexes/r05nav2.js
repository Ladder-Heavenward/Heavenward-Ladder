/* 5·nav2 How Do You Pack a Message Into Fixed Places? (navigation, rung 5). Techniques: fixed-place, fixed-order, relay, hoist,
   digit-in-bits, frame, XOR check, scramble. Numbers only from the page: five-figure groups, 10 choices a figure; "later" is more than
   12 hours after issue; 7 · 7 · 2 = 98 signs, 92 for words, 92 · 92 entries; 15 towers at 30 seconds, the first sign then one more each
   30 s; 26 flags, 26 · 26 two-flag hoists; minutes in bits, units worth 1, 2, 4, 8 and tens worth 10, 20, 40; fields just wide enough
   for their largest digit; XOR of character codes; 2^k kept values, the crowd is phones passing over kept values. Powers of two as the
   page uses them (2^8, 2^16), the crowd's fraction shown as a fraction.
   No link: the fixed-order technique's bands (force, visibility) are looked up in a table of words, and only its timing word is
   counted (the later link). */
//@nl
const W3_r05nav2=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isInteger(v)&&v>0?Q(v):null):v; if(!q||!(q.p>0)||q.p>999||q.q>12||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
const ones_r05nav2=n=>{ let c=0; while(n){ c+=n&1; n>>=1; } return c; };
/* fixed-place: the messages a line can carry are the product of each field's choices */
nl('5·nav2.fields',{cite:'the fixed-place technique',mk:()=>({k:pick([2,3,4,5,8,10])}),
  say:(p,x,nm)=>'a fixed-place line has a first field drawn from '+nm+' signs and a second field drawn from '+p.k+'; give how many different lines it can carry',
  f:(x,p)=>{ const n=wh(x); return n!==null&&n>=2&&n*p.k<=999?Q(n*p.k):null; },
  w:(x,p)=>{ const n=wh(x); return W3_r05nav2(Q(n*p.k),[['the choices of the two fields are added, not multiplied',n+p.k],['the second field is left out',n],['one line is kept back, as if a field could not be empty',n*p.k-1]]); },
  ln:(x,p,r)=>qs(x)+' · '+p.k+' = '+r});
/* fixed-order: a timing word is read from the time of issue; "later" is more than 12 hours on, on a 24-hour clock */
nl('5·nav2.later',{cite:'the fixed-order technique',mk:()=>({}),
  say:(p,x,nm)=>'a forecast issued at '+nm+' o’clock, on a 24-hour clock, says a change comes “later”, which means more than 12 hours after issue: give the hour after which the change is due, on a 24-hour clock',
  f:x=>{ const n=wh(x); return n!==null&&n>=1&&n<=23&&n!==12?Q((n+12)%24):null; },
  w:x=>{ const n=wh(x); return W3_r05nav2(Q((n+12)%24),[['“later” is taken to mean in an hour or two',(n+2)%24],['“later” is read as “soon”, 6 to 12 hours on',(n+6)%24],['the hours are carried past 24 without starting a new day',n+12]]); },
  ln:(x,p,r)=>qs(x)+' + 12 = '+(wh(x)+12)+(wh(x)+12>=24?', less 24, = ':' = ')+r});
/* relay: a codebook entry of two signs, page then line, so the entries are the signs times themselves */
nl('5·nav2.pages',{cite:'the relay technique',mk:()=>({}),
  say:(p,x,nm)=>'a frame of arms has '+nm+' signs kept for words, and a codebook word takes two signs, the first choosing the page and the second the line: give how many entries the codebook can hold',
  f:x=>{ const n=wh(x); return n!==null&&n>=2&&n<=31?Q(n*n):null; },
  w:x=>{ const n=wh(x); return W3_r05nav2(Q(n*n),[['the two signs are added, not multiplied',2*n],['each sign is taken to name one word',n],['the same sign is not allowed twice',n*(n-1)]]); },
  ln:(x,p,r)=>qs(x)+' · '+qs(x)+' = '+r});
/* hoist: signals of one flag or of two, top one first: n + n · n */
nl('5·nav2.hoist',{cite:'the hoist technique',mk:()=>({}),
  say:(p,x,nm)=>'a ship carries one flag for each of '+nm+' signs; give how many signals it can fly with one flag or with two flags one above the other, the top one read first',
  f:x=>{ const n=wh(x); return n!==null&&n>=2&&n<=30?Q(n+n*n):null; },
  w:x=>{ const n=wh(x); return W3_r05nav2(Q(n+n*n),[['only the two-flag hoists are counted',n*n],['the two flags are added, not multiplied',n+2*n],['the order of the two flags is taken not to matter',n+n*(n-1)/2]]); },
  ln:(x,p,r)=>qs(x)+' + '+qs(x)+' · '+qs(x)+' = '+r});
/* digit-in-bits: the 1s in a minute written as two digits in bits, units in four bits and tens in three */
nl('5·nav2.ones',{cite:'the digit-in-bits technique',mk:()=>({}),
  say:(p,x,nm)=>'a minute, '+nm+', is written as digits in bits, its units in four bits worth 1, 2, 4 and 8 and its tens in three bits worth 10, 20 and 40: give how many of the seven bits are 1s',
  f:x=>{ const n=wh(x); return n!==null&&n>=1&&n<=59?Q(ones_r05nav2(n%10)+ones_r05nav2(Math.floor(n/10))):null; },
  w:x=>{ const n=wh(x), r=ones_r05nav2(n%10)+ones_r05nav2(Math.floor(n/10)); return W3_r05nav2(Q(r),[['the minute is written in twos as one number, not digit by digit',ones_r05nav2(n)],['the parity bit is counted in too',r+1],['the 0s are counted, not the 1s',7-r],['the digits are added, not their bits counted',n%10+Math.floor(n/10)]]); },
  ln:(x,p,r)=>{ const n=wh(x); return 'units '+(n%10).toString(2).padStart(4,'0')+', tens '+Math.floor(n/10).toString(2).padStart(3,'0')+': 1s = '+r; }});
/* frame: a field of bits just wide enough for its largest digit */
nl('5·nav2.width',{cite:'the frame technique',mk:()=>({}),
  say:(p,x,nm)=>'a field of a time frame holds one digit whose largest value is '+nm+'; give how many bits the field needs to be just wide enough',
  f:x=>{ const n=wh(x); return n!==null&&n>=1&&n<=9?Q(n.toString(2).length):null; },
  w:x=>{ const n=wh(x), b=n.toString(2).length; return W3_r05nav2(Q(b),[['one bit is given for each step of the digit',n],['a bit is added for the 0',b+1],['the largest digit is taken to fit one bit fewer',b-1],['every digit is given four bits',4]]); },
  ln:(x,p,r)=>qs(x)+' in twos is '+wh(x).toString(2)+', so '+r+' bits'});
/* XOR check: two codes XORed bit by bit, a 1 where the column holds an odd count of 1s */
nl('5·nav2.xor',{cite:'the XOR check technique',mk:()=>({k:pick([71,80,76,65,78,44])}),
  say:(p,x,nm)=>'a running check stands at '+nm+', and the next character of the line has code '+p.k+'; XOR the two bit by bit and give the new check',
  f:(x,p)=>{ const n=wh(x); if(n===null||n<1||n>255) return null; const r=n^p.k; return r>0?Q(r):null; },
  w:(x,p)=>{ const n=wh(x); return W3_r05nav2(Q(n^p.k),[['the codes are added',n+p.k],['only the columns where both have a 1 are kept',n&p.k],['every column with a 1 in either is kept',n|p.k],['the smaller code is taken from the larger',Math.abs(n-p.k)]]); },
  ln:(x,p,r)=>wh(x).toString(2).padStart(8,'0')+' ⊕ '+p.k.toString(2).padStart(8,'0')+' = '+r});
/* scramble: the crowd that hides a phone is the phones passing over the kept values, 2 to the power of the bits kept */
nl('5·nav2.crowd',{cite:'the scramble technique',mk:()=>({b:pick([1,2,3])}),
  say:(p,x,nm)=>'a counter keeps only '+p.b+' '+(p.b===1?'bit':'bits')+' of each scrambled address, so it has 2 to the power '+p.b+' kept values, and '+nm+' phones pass it: give the crowd that hides a phone, the phones over the kept values',
  f:(x,p)=>{ const n=wh(x); return n!==null&&n>=2?qd(Q(n),Q(Math.pow(2,p.b))):null; },
  w:(x,p)=>{ const n=wh(x); return W3_r05nav2(qd(Q(n),Q(Math.pow(2,p.b))),[['the phones are divided by the bits kept, not by the values',qd(Q(n),Q(p.b))],['the phones are multiplied by the kept values',n*Math.pow(2,p.b)],['the bits are doubled, not two raised to them',qd(Q(n),Q(2*p.b))]]); },
  ln:(x,p,r)=>qs(x)+' ÷ 2^'+p.b+' = '+qs(x)+' ÷ '+Math.pow(2,p.b)+' = '+r});
sd('5·nav2.counts','5·nav2','signs, hours and codes',()=>pick([pick([5,7,9,12,26]),pick([3,5,8,9,17,23]),pick([20,40,60,92,100,120])]));
//@st
const V3_r05nav2=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!v||!(v.p>0)||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
/* relay: the seconds one tower takes to pass a sign to the minutes a message takes along the line */
T('5·nav2.relay','5·nav2','seconds','minutes','the relay technique',
  (q,c)=>{ if(qf(q.v)>120) return null; const o=[]; [10,12,15,20].forEach(n=>[6,11,16,20,21].forEach(m=>{ if(nice(qm(q.v,Q(n+m-1,60)))) o.push({n,m}); })); return o.length?pk(o):null; },
  p=>'that is how long each tower of a line of '+p.n+' towers takes to see a sign and copy it, and a tower passes a new sign as soon as it has passed the last; a message is '+p.m+' signs: find the minutes until the last sign reaches the end',
  (p,x)=>qm(x,Q(p.n+p.m-1,60)),
  (p,x)=>V3_r05nav2(qm(x,Q(p.n+p.m-1,60)),[[qm(x,Q(p.n*p.m,60)),'each sign is taken to wait for the whole line’s delay'],[qm(x,Q(p.n,60)),'only the first sign is counted'],[qm(x,Q(p.n+p.m,60)),'the first sign is counted twice']]));
//@src
S('5·nav2.s_tower','5·nav2','seconds','a relay tower’s time for one sign',()=>{ const n=pk([20,30,40,60]), w=pk(WHO); return {v:Q(n),story:w+' times a signal tower at '+AT()+' seeing a sign and copying it: '+n+' seconds.'}; });
