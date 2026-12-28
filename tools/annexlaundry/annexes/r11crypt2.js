/* 11·crypt2 Can the Key Run as Long as the Message? (cryptography, rung 11). Techniques: self-key, slide, take-away, wheel-period,
   neighbour-sum, deck. No amount with a unit on the page, so no stations and no sources: number links only, on the counts the page
   works with (places in a message, letters as numbers by 26, wheel sizes 26, 25, 23, 21, 19, 17 and 4 and 6, stream digits, a deck
   of 52 cards and two jokers). Letters are numbered A = 0 to Z = 25, as the page adds them by 26; the links take B to Z, never 0.
   All techniques linked. */
//@nl
const W3_r11crypt2=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isInteger(v)&&v>0?Q(v):null):v; if(!q||!(q.p>0)||q.q!==1||q.p>999||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
const md_r11crypt2=(a,m)=>((a%m)+m)%m, gcd_r11crypt2=(a,b)=>b?gcd_r11crypt2(b,a%b):a;
/* self-key: a right guess at place i gives the plain letters L places before it (and after it) */
nl('11·crypt2.unroll',{cite:'the self-key technique',mk:()=>({L:pick([3,4,5,6]),dir:pick([-1,1])}),
  say:(p,x,nm)=>'a self-keyed cipher has a start word of '+p.L+' letters, and a guessed plain word’s place, counting from 0, is '+nm+'; give the place of the plain text it unlocks '+(p.dir<0?'before':'after')+' it',
  f:(x,p)=>{ const i=wh(x); return i&&i>=1&&i<=200&&i+p.dir*p.L>=1?Q(i+p.dir*p.L):null; },
  w:(x,p)=>{ const i=wh(x); return i?W3_r11crypt2(Q(i+p.dir*p.L),[['the start word’s length is taken '+(p.dir<0?'forward':'back')+' instead',i-p.dir*p.L],['the guess is taken to unlock its own place',i],['the start word is taken as one letter',i+p.dir],['twice the start word’s length is stepped',i+2*p.dir*p.L]]):[]; },
  ln:(x,p,r)=>qs(x)+(p.dir<0?' − ':' + ')+p.L+' = '+r});
/* slide: a guessed word of g letters is tried at every place where it fits in a sent text of N letters: N − g + 1 places */
nl('11·crypt2.slide',{cite:'the slide technique',mk:()=>({g:pick([3,4,5,6])}),
  say:(p,x,nm)=>'a sent text is '+nm+' letters long, and a guessed word of '+p.g+' letters is slid along it, taken away at each place where it fits; give how many places are tried',
  f:(x,p)=>{ const n=wh(x); return n&&n>p.g&&n<=900?Q(n-p.g+1):null; },
  w:(x,p)=>{ const n=wh(x); return n?W3_r11crypt2(Q(n-p.g+1),[['the last place is left out',n-p.g],['every letter is taken as a place to start',n],['the guess is taken to fit only in whole blocks of its length',Math.floor(n/p.g)],['the guess’s length is added, not taken away',n+p.g]]):[]; },
  ln:(x,p,r)=>qs(x)+' − '+p.g+' + 1 = '+r});
/* take-away: the sent letter is the key letter less the plain letter, by 26 */
nl('11·crypt2.takeaway',{cite:'the take-away technique',mk:()=>({k:pick([5,8,13,13,20])}),
  say:(p,x,nm)=>'a take-away cipher numbers the letters A = 0 to Z = 25 and sends the key letter less the plain letter, by 26; the plain letter’s number is '+nm+' and the key letter’s is '+p.k+': give the number sent',
  f:(x,p)=>{ const m=wh(x); return m&&m>=1&&m<=25&&m!==p.k?Q(md_r11crypt2(p.k-m,26)):null; },
  w:(x,p)=>{ const m=wh(x); return m?W3_r11crypt2(Q(md_r11crypt2(p.k-m,26)),[['the key is added, as in 11·crypt’s cipher',md_r11crypt2(p.k+m,26)],['the key letter is taken from the plain letter',md_r11crypt2(m-p.k,26)],['26 is added once too often',md_r11crypt2(p.k-m,26)+26],['the plain letter is sent unchanged',m]]):[]; },
  ln:(x,p,r)=>p.k+' − '+qs(x)+' by 26 = '+r});
/* wheel-period: wheels of a and b pins step together and first meet again after the least number both divide */
nl('11·crypt2.wheels',{cite:'the wheel-period technique',mk:()=>({b:pick([4,6,9,10,12,15,17,19,21,25,26])}),
  say:(p,x,nm)=>'two pin wheels, one of '+nm+' pins and one of '+p.b+', step on one pin at each letter; give after how many letters they first come back to their start together',
  f:(x,p)=>{ const a=wh(x); if(!a||a<2||a>60||a===p.b) return null; const l=a*p.b/gcd_r11crypt2(a,p.b); return l<=999?Q(l):null; },
  w:(x,p)=>{ const a=wh(x); if(!a) return []; const g=gcd_r11crypt2(a,p.b), l=a*p.b/g; return W3_r11crypt2(Q(l),[['the sizes are multiplied though they share a prime',a*p.b],['the sizes are added',a+p.b],['the larger wheel’s size is taken',Math.max(a,p.b)],['the shared factor is taken off twice',g>1&&l%g===0?l/g:null],['twice the product is taken',2*a*p.b]]); },
  ln:(x,p,r)=>{ const a=wh(x), g=gcd_r11crypt2(a,p.b); return g===1?qs(x)+' and '+p.b+' share no prime: '+qs(x)+' · '+p.b+' = '+r:qs(x)+' and '+p.b+' share '+g+': '+qs(x)+' · '+p.b+' ÷ '+g+' = '+r; }});
/* neighbour-sum: the next digit is the digit five places back plus the one after it, last digit kept */
nl('11·crypt2.stream',{cite:'the neighbour-sum technique',mk:()=>({e:pick([1,2,3,4,5,6,7,8,9])}),
  say:(p,x,nm)=>'in a neighbour-sum stream the digit five places back is '+nm+' and the digit after it is '+p.e+'; give the next digit of the stream',
  f:(x,p)=>{ const d=wh(x); return d&&d>=1&&d<=9&&(d+p.e)%10!==0?Q((d+p.e)%10):null; },
  w:(x,p)=>{ const d=wh(x); return d?W3_r11crypt2(Q((d+p.e)%10),[['the carry is kept, so the sum is written whole',d+p.e],['the digits are multiplied, last digit kept',(d*p.e)%10],['the two digits are taken one from the other',Math.abs(d-p.e)],['only the digit five places back is copied',d]]):[]; },
  ln:(x,p,r)=>qs(x)+' + '+p.e+', last digit: '+r});
/* deck: a card read off the dance gives the shift as its value by 26 */
nl('11·crypt2.deck',{cite:'the deck technique',mk:()=>({}),
  say:(p,x,nm)=>'a deck stream reads a card whose value is '+nm+', the 52 cards valued 1 to 52 through the suits; give the shift it makes, its value by 26',
  f:x=>{ const v=wh(x); return v&&v>=1&&v<=52&&v%26!==0?Q(v%26):null; },
  w:x=>{ const v=wh(x); return v?W3_r11crypt2(Q(v%26),[['the value is used as it is, not by 26',v],['the value is taken by 13, the cards of one suit',v%13],['26 is taken off whatever the value',v-26],['the two jokers are counted in before taking it by 26',(v+2)%26],['the shift is counted from 0, one less',v%26-1],['the value is counted from the other end of 26',26-v%26]]):[]; },
  ln:(x,p,r)=>qs(x)+' by 26 = '+r});
sd('11·crypt2.counts','11·crypt2','places, letter numbers, wheel sizes, digits and cards',()=>pick([pick([12,18,20,24,30,40]),pick([1,3,4,7,11,15,19,22,25]),pick([4,6,17,19,21,23,25,26]),pick([1,3,5,7,9]),pick([10,17,30,33,41,50])]));
