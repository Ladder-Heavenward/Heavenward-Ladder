/* 4·comp6 Can Bars and Pulses Spell a Number? (computing, rung 4: whole numbers, powers of two as the page uses them).
   Techniques: thin-and-thick, halves, two-of-five, place-check, pulse-gap, reflected-height, two-parity. No amount with a unit on the
   page that a walk could carry (bars, modules and bits here are digits of numerals), so no stations and no sources: number links only.
   Numbers from the page: thin 1 and thick 2 in places 1, 2, 4, 8 (thick thin thin thick is 24); the shop check 3 · (odd places) +
   (even places) + check digit a multiple of 10 (42 + 16 + 2 = 60); two of five bars give ten patterns, three of nine 84; the label
   check: start 104 plus value times place, remainder by 103 (879 gives 55); transponder wheels 0 to 7, a code read in base eight;
   five hundreds patterns run up the list in one band of 500 feet and down it in the next; a 26-bit frame, even parity over the first
   twelve data bits and odd over the last twelve. */
//@nl
const W3_r04comp6=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isInteger(v)&&v>=0?Q(v):null):v; if(!q||q.q!==1||q.p>999||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
const SUP_r04comp6=n=>String(n).split('').map(d=>'⁰¹²³⁴⁵⁶⁷⁸⁹'[+d]).join('');
const BIJ_r04comp6=N=>{ const d=[]; while(N>0){ const b=N%2?1:2; d.push(b); N=(N-b)/2; } return d; };
const BARS_r04comp6=N=>{ let n=0; while(Math.pow(2,n+1)-1<=N) n++; return n; };
/* thin-and-thick: with digits 1 and 2 in twos, n bars write the numbers from 2ⁿ − 1 up to 2ⁿ⁺¹ − 2 */
nl('4·comp6.bars',{cite:'the thin-and-thick technique',mk:()=>({}),
  say:(p,x,nm)=>'a carton’s number, '+nm+', is written in thin and thick bars, thin worth 1 and thick worth 2 in places worth 1, 2, 4, 8 and on; give how many bars it takes',
  f:x=>{ const N=wh(x); return N!==null&&N>=3&&N<=999?Q(BARS_r04comp6(N)):null; },
  w:x=>{ const N=wh(x), n=BARS_r04comp6(N), b=N.toString(2); return W3_r04comp6(Q(n),[['the number is written in twos with the digits 0 and 1',b.length],['one bar too many is counted, as if the row began with a 0',n+1],['the 1s of the number in twos are counted',b.split('').filter(c=>c==='1').length],['one bar too few is counted',n-1],['only the thick bars are counted',BIJ_r04comp6(N).filter(d=>d===2).length],['only the thin bars are counted',BIJ_r04comp6(N).filter(d=>d===1).length],['each bar is taken as two digits',2*n]]); },
  ln:(x,p,r)=>{ const n=BARS_r04comp6(wh(x)); return 'from 2'+SUP_r04comp6(n)+' − 1 = '+(Math.pow(2,n)-1)+' up to 2'+SUP_r04comp6(n+1)+' − 2 = '+(Math.pow(2,n+1)-2)+', so bars = '+r; }});
/* halves: the shop code's check digit makes 3 · (odd places) + (even places) + check a multiple of 10 */
nl('4·comp6.check',{cite:'the halves technique',mk:()=>({e:pick([11,13,16,18,20,24])}),
  say:(p,x,nm)=>'a shop code’s digits in the odd places add to '+nm+', and those in the even places, the check digit left out, to '+p.e+'; the check digit makes 3 times the first sum, plus the second, plus itself a multiple of 10: give the check digit',
  f:(x,p)=>{ const S=wh(x); return S!==null&&S>0&&S<=54?Q((10-(3*S+p.e)%10)%10):null; },
  w:(x,p)=>{ const S=wh(x), t=3*S+p.e; return W3_r04comp6(Q((10-t%10)%10),[['the times 3 is left off',(10-(S+p.e)%10)%10],['the 3 is put on the even places',(10-(S+3*p.e)%10)%10],['the remainder by 10 is taken as the check digit',t%10],['the check digit is made to give remainder 1',(11-t%10)%10],['the last digit of the sum is taken from 9, not 10',9-t%10],['the tens digit of the sum is taken',Math.floor(t/10)%10],['the whole sum is given, not a digit',t]]); },
  ln:(x,p,r)=>{ const t=3*wh(x)+p.e; return '3 · '+qs(x)+' + '+p.e+' = '+t+', and '+t+' + check is a multiple of 10: check = '+r; }});
/* two-of-five: a digit drawn as exactly k marked elements out of n: the ways of choosing k of n */
nl('4·comp6.choose',{cite:'the two-of-five technique',mk:()=>({k:pick([2,2,3])}),
  say:(p,x,nm)=>'every digit of a code is drawn as exactly '+p.k+' tall bars out of '+nm+'; give how many patterns there are to give to digits',
  f:(x,p)=>{ const n=wh(x); return n!==null&&n>p.k&&n<=(p.k===2?45:18)?Q(p.k===2?n*(n-1)/2:n*(n-1)*(n-2)/6):null; },
  w:(x,p)=>{ const n=wh(x), r=p.k===2?n*(n-1)/2:n*(n-1)*(n-2)/6; return W3_r04comp6(Q(r),[['the order of the tall bars is counted',p.k===2?n*(n-1):n*(n-1)*(n-2)],['the bars are multiplied by the tall ones',n*p.k],['one tall bar fewer is chosen',p.k===2?n:n*(n-1)/2],['any number of tall bars is allowed',Math.pow(2,n)],['the tall bars are taken to sit side by side',n-p.k+1],['one tall bar is fixed and the rest chosen',p.k===2?n-1:(n-1)*(n-2)/2]]); },
  ln:(x,p,r)=>{ const n=wh(x); return p.k===2?n+' · '+(n-1)+' ÷ 2 = '+r:n+' · '+(n-1)+' · '+(n-2)+' ÷ 6 = '+r; }});
/* place-check: start value 104 plus the weighted values, remainder by 103 */
nl('4·comp6.label',{cite:'the place-check technique',mk:()=>({}),
  say:(p,x,nm)=>'a parcel label’s symbols, each value times its place, add to '+nm+'; the start value 104 is added and the check symbol’s value is the remainder by 103: give the check value',
  f:x=>{ const s=wh(x); return s!==null&&s>0&&s<=9999?Q((s+104)%103):null; },
  w:x=>{ const s=wh(x); return W3_r04comp6(Q((s+104)%103),[['the start value is left out',s%103],['the number of 103s is given, not the remainder',Math.floor((s+104)/103)],['the remainder is taken by 100',(s+104)%100],['the start value is added after the remainder is taken',s%103+104]]); },
  ln:(x,p,r)=>{ const t=wh(x)+104; return qs(x)+' + 104 = '+t+' = 103 · '+Math.floor(t/103)+' + '+r; }});
/* pulse-gap: a reply code is a numeral in base eight, one wheel a digit, places worth 1, 8, 64 */
nl('4·comp6.octal',{cite:'the pulse-gap technique',mk:()=>({}),
  say:(p,x,nm)=>'a transponder’s wheels, each from 0 to 7, show the digits of '+nm+', a reply code read in base eight; give the same number written in tens',
  f:x=>{ const n=wh(x); return n!==null&&n>=8&&n<=777&&/^[0-7]+$/.test(String(n))?Q(parseInt(String(n),8)):null; },
  w:x=>{ const n=wh(x), s=String(n); return W3_r04comp6(Q(parseInt(s,8)),[['the code is read in tens',n],['the wheels’ digits are added',s.split('').reduce((a,c)=>a+ +c,0)],['the digits are read from the wrong end',parseInt(s.split('').reverse().join(''),8)],['the places are taken as worth 1, 16, 256',parseInt(s,16)]]); },
  ln:(x,p,r)=>{ const s=String(wh(x)), L=s.length; return s.split('').map((d,i)=>d+' · '+Math.pow(8,L-1-i)).join(' + ')+' = '+r; }});
/* reflected-height: five hundreds patterns run up the list in even bands of 500 and down it in odd ones */
nl('4·comp6.height',{cite:'the reflected-height technique',mk:()=>({}),
  say:(p,x,nm)=>'heights are sent in steps of 100 feet, five steps to a band of 500, steps 1 to 5 in band 0; the five hundreds patterns run up their list in band 0 and down it in band 1, and so on in turn: give which pattern, counting 1 to 5 up the list, step '+nm+' uses',
  f:x=>{ const n=wh(x); if(n===null||n<1||n>999) return null; const b=Math.floor((n-1)/5), i=(n-1)%5; return Q(b%2?5-i:i+1); },
  w:x=>{ const n=wh(x), b=Math.floor((n-1)/5), i=(n-1)%5; return W3_r04comp6(Q(b%2?5-i:i+1),[['the list is run up it in every band',i+1],['the list is run down it in every band',5-i],['the bands are run the other way round',b%2?i+1:5-i],['the steps are counted from 0 within the band',n%5],['the patterns are counted from 0',b%2?4-i:i],['the patterns are counted down from the top of the list',b%2?i+1:5-i],['the band is given, not the pattern',b],['the step is given, not the pattern',n],['the bands are counted from 1',b+1],['the step is read one up the list',(b%2?5-i:i+1)%5+1],['the step is read one down the list',(b%2?5-i:i+1)-1]]); },
  ln:(x,p,r)=>{ const n=wh(x), b=Math.floor((n-1)/5); return 'step '+n+' is in band '+b+', which runs '+(b%2?'down':'up')+' the list: place in the list = '+r; }});
/* two-parity: the first parity bit makes its half even, the last makes its half odd */
nl('4·comp6.parity',{cite:'the two-parity technique',mk:()=>({h:pick(['first','last'])}),
  say:(p,x,nm)=>'a 26-bit card frame’s '+p.h+' bit makes the count of 1s in itself and the '+p.h+' twelve data bits '+(p.h==='first'?'even':'odd')+'; the count of 1s among those twelve bits is '+nm+': give the '+p.h+' bit',
  f:(x,p)=>{ const n=wh(x); return n!==null&&n>0&&n<=12?Q(p.h==='first'?n%2:1-n%2):null; },
  w:(x,p)=>{ const n=wh(x), r=p.h==='first'?n%2:1-n%2; return W3_r04comp6(Q(r),[['the half is made '+(p.h==='first'?'odd':'even')+', as the other half is',1-r],['the count of 1s is sent instead of one bit',n],['the 0s are counted, not the 1s',12-n],['the parity bit is counted among the twelve',n+1]]); },
  ln:(x,p,r)=>qs(x)+' is '+(wh(x)%2?'odd':'even')+'; to make it '+(p.h==='first'?'even':'odd')+' the bit = '+r});
sd('4·comp6.codes','4·comp6','carton numbers, sums and codes',()=>pick([pick([24,11,5,42,60,12]),pick([3,4,5,7,9,10]),pick([452,775,17,21,163,152]),pick([16,26,95,13])]));
