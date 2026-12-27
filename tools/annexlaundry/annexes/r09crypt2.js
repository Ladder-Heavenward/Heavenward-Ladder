/* 9·crypt2 Can Random Bits Hide Who Sent What? (cryptography, rung 9). Techniques: shared-coin, two-keeper, split-dot, second-key,
   under-pressure. No amount with a unit on the page, so no stations and no sources: number links only, on the counts the page works
   with (people in a ring and coins, one round per bit; a list of eight lines and words of eight bits; dots split in two halves, the
   picture twice as wide; keys of coin tosses, one key for each message). Whole counts throughout.
   No link: the under-pressure technique is two signals agreed in advance, alike to a watcher; it has nothing to count. */
//@nl
const W_r09crypt2=(r,c)=>{ const o=[]; for(const [why,v] of c){ if(!v||!(v.p>0)||v.p>999||v.q>12||(r&&qe(v,r))||o.some(z=>qe(z[1],v))) continue; o.push([why,v]); } return o.slice(0,3); };
/* shared-coin: a ring of k people shares one coin a pair of neighbours, so k coins a round; a longer message takes one round per bit, with fresh coins */
nl('9·crypt2.coins',{cite:'the shared-coin technique',mk:()=>({k:pick([3,4,5,6])}),
  say:(p,x,nm)=>'a ring of '+p.k+' people sends a message of '+nm+' bits by shared-coin rounds, one round per bit with fresh coins each round, each pair of neighbours sharing one coin; give how many coins are tossed in all',
  f:(x,p)=>{ const n=wh(x); return n&&n>=2&&n*p.k<=999?Q(n*p.k):null; },
  w:(x,p)=>W_r09crypt2(Q(x.p*p.k),[['the coins of one round are used again for every bit',Q(p.k)],['each person is taken to toss two coins of their own',Q(2*x.p*p.k)],['the ring is counted as a line, one pair short',Q(x.p*(p.k-1))],['one coin is taken for each bit',x]]),
  ln:(x,p,r)=>qs(x)+' rounds × '+p.k+' coins a round = '+r});
/* two-keeper: each keeper gets a word of one bit per line of the list and sends back one parity bit */
nl('9·crypt2.sent',{cite:'the two-keeper technique',mk:()=>({}),
  say:(p,x,nm)=>'a list of '+nm+' yes-or-no lines is held by two keepers who do not talk; to fetch one line, each keeper is sent a word of one bit for each line and sends back one parity bit: give the bits sent both ways in all',
  f:x=>{ const n=wh(x); return n&&n>=2&&n<=400?Q(2*n+2):null; },
  w:x=>W_r09crypt2(Q(2*x.p+2),[['only one keeper’s word is counted',Q(x.p+1)],['the two answer bits are left out',Q(2*x.p)],['the answers are taken to be whole lines of the list, one word each',Q(4*x.p)]]),
  ln:(x,p,r)=>'2 words of '+qs(x)+' bits + 2 answer bits = '+r});
/* split-dot: stacked, a dark dot shows both halves dark and a light dot one half */
nl('9·crypt2.stack',{cite:'the split-dot technique',mk:()=>({n:pick([12,16,20,24,30,36,48,64])}),
  say:(p,x,nm)=>'a picture of '+p.n+' dots, '+nm+' of them dark, is split onto two sheets, every dot in two halves side by side; stacked, the sheets act as or: give how many halves show dark',
  f:(x,p)=>{ const d=wh(x); return d&&d<p.n?Q(p.n+d):null; },
  w:(x,p)=>W_r09crypt2(Q(p.n+x.p),[['only the dark dots are counted, as if light dots showed nothing',Q(2*x.p)],['each dot is taken to show one dark half, dark or light',Q(p.n)],['every half is taken to show dark',Q(2*p.n)],['the dark dots are counted once, not as two halves',x]]),
  ln:(x,p,r)=>'dark dots 2 × '+qs(x)+' + light dots '+(p.n-x.p)+' = '+r});
/* split-dot: each dot becomes two halves side by side, so a sheet is twice as wide */
nl('9·crypt2.wide',{cite:'the split-dot technique',mk:()=>({}),
  say:(p,x,nm)=>'a picture '+nm+' dots wide is split onto two sheets, every dot in two halves side by side; give how many halves wide each sheet is',
  f:x=>{ const n=wh(x); return n&&n>=2&&n<=400?Q(2*n):null; },
  w:x=>W_r09crypt2(Q(2*x.p),[['the two sheets are laid side by side, not stacked',Q(4*x.p)],['the halves are taken to sit one above the other, so the width stays',x],['the halves of both sheets are counted, as well as the dots themselves',Q(3*x.p)]]),
  ln:(x,p,r)=>'2 halves × '+qs(x)+' dots = '+r});
/* second-key: on a pad, each message of the cipher text's length has exactly one key, so a cipher text of n bits opens to 2ⁿ messages */
nl('9·crypt2.keys',{cite:'the second-key technique',mk:()=>({}),
  say:(p,x,nm)=>'a pad’s cipher text is '+nm+' bits long, with a key of coin tosses as long; every message of that length has exactly one key that opens the cipher text to it: give how many messages it can be opened to',
  f:x=>{ const n=wh(x); return n&&n>=2&&n<=9?Q(Math.pow(2,n)):null; },
  w:x=>W_r09crypt2(Q(Math.pow(2,x.p)),[['one message is counted for each bit',x],['the bits are doubled, not two taken to their power',Q(2*x.p)],['the true message is left out of the count',Q(Math.pow(2,x.p)-1)],['the power is turned round',Q(Math.pow(x.p,2))]]),
  ln:(x,p,r)=>'2 to the power '+qs(x)+' = '+r});
sd('9·crypt2.counts','9·crypt2','bits, lines, dots and coins',()=>pick([pick([2,3,4,5,6,7,8,9]),pick([8,10,12,16,20,24,32,40])]));
