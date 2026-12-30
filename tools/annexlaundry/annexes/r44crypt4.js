/* 44·crypt4 Can a Row of Switches Make an Endless Key? (modern ciphers). Techniques: order-of-x, rebuild, shortest-register, both,
   carry. No amount with a unit on the page: the bits of a register and its stream are its own counts, so number links only.
   Numbers only from the page: a full register of n catches has period 2ⁿ − 1 (15 for 4); there are c(2ⁿ − 1)/n full polynomials of
   degree n, c the count of 43e4 (8/4 = 2 for n = 4); 2n bits rebuild a register of n catches (8 for 4); at a disagreement the length
   becomes the larger of L and k − L (k = 5, L = 1: 4); a register with carry number q has period the least T with 2ᵀ ≡ 1 on the clock
   of q (q = 5: 4; q = 11: 10).
   No link: the both technique's loop lengths follow no simple rule, which is the page's own point, so there is no count to carry. */
//@nl
const W_r44crypt4=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isInteger(v)?Q(v):null):v; if(!q||!(q.p>0)||!(q.q>0)||q.q>12||q.p>999||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
const P_r44crypt4=n=>{ let r=n, m=n; for(let d=2;d*d<=m;d++) if(m%d===0){ while(m%d===0) m/=d; r-=r/d; } if(m>1) r-=r/m; return r; };
const O_r44crypt4=q=>{ let t=1, v=2%q; while(v!==1&&t<=q){ v=(v*2)%q; t++; } return t; };
/* order-of-x: a full straight register of n catches runs through all 2ⁿ − 1 patterns but zero */
nl('44·crypt4.period',{cite:'the order-of-x technique',mk:()=>({}),
  say:(p,x,nm)=>'a straight register of '+nm+' catches has a feedback polynomial that cannot be split and in whose field x reaches every member but 0; give its period from any start but zero',
  f:x=>{ const n=wh(x); return n!==null&&n>=2&&n<=9?Q(Math.pow(2,n)-1):null; },
  w:x=>{ const n=wh(x); return W_r44crypt4(Q(Math.pow(2,n)-1),[['zero is counted among the patterns it runs through',Math.pow(2,n)],['the catches are doubled, not two raised to them',2*n-1],['the period is taken as the number of catches',n],['one catch fewer is used',Math.pow(2,n-1)-1]]); },
  ln:(x,p,r)=>'2^'+qs(x)+' − 1 = '+r});
/* order-of-x: full polynomials of degree n number c(2ⁿ − 1)/n, c the count of units that share nothing with 2ⁿ − 1 */
nl('44·crypt4.full',{cite:'the order-of-x technique',mk:()=>({}),
  say:(p,x,nm)=>'each full feedback polynomial of degree '+nm+' has that many roots, every one a member that reaches all the others in the field of 2 to that power; give how many full polynomials of that degree there are',
  f:x=>{ const n=wh(x); return n!==null&&n>=2&&n<=10?Q(P_r44crypt4(Math.pow(2,n)-1)/n):null; },
  w:x=>{ const n=wh(x), c=P_r44crypt4(Math.pow(2,n)-1); return W_r44crypt4(Q(c/n),[['the members that reach all the others are counted, not shared out n to a polynomial',c],['every member but 0 and 1 is taken to reach all the others',(Math.pow(2,n)-2)%n===0?(Math.pow(2,n)-2)/n:null],['only one full polynomial is taken for each degree',1],['the polynomial and its turned-round copy are counted as one',c%(2*n)===0?c/(2*n):null]]); },
  ln:(x,p,r)=>{ const n=wh(x); return 'c('+(Math.pow(2,n)-1)+') ÷ '+n+' = '+P_r44crypt4(Math.pow(2,n)-1)+' ÷ '+n+' = '+r; }});
/* rebuild: 2n bits of output give n equations for the n taps */
nl('44·crypt4.rebuild',{cite:'the rebuild technique',mk:()=>({}),
  say:(p,x,nm)=>'a straight register of '+nm+' catches has hidden taps, and each output bit after the first window is a straight sum of the window before it; give how many bits of output give the taps and every later bit',
  f:x=>{ const n=wh(x); return n!==null&&n>=2&&2*n<=999?Q(2*n):null; },
  w:x=>{ const n=wh(x); return W_r44crypt4(Q(2*n),[['only the first window is read, with no equations after it',n],['a whole period is taken to be needed',n<=9?Math.pow(2,n)-1:null],['one equation is read for each catch, with no window before',n+1],['the windows are counted as well as the bits',3*n]]); },
  ln:(x,p,r)=>'2 × '+qs(x)+' = '+r});
/* shortest-register: at a disagreement the length becomes the larger of L and k − L */
nl('44·crypt4.span',{cite:'the shortest-register technique',mk:()=>({L:pick([1,2,3,4,5])}),
  say:(p,x,nm)=>'a stream is read bit by bit, and the shortest straight register that makes it so far has '+p.L+' '+(p.L===1?'catch':'catches')+'; the bit that brings the count read to '+nm+' disagrees with its guess: give the new length',
  f:(x,p)=>{ const k=wh(x); return k!==null&&k>p.L&&k<=999?Q(Math.max(p.L,k-p.L)):null; },
  w:(x,p)=>{ const k=wh(x); return W_r44crypt4(Q(Math.max(p.L,k-p.L)),[['k − L is taken even when the old length is larger',k-p.L],['the old length is kept, as if nothing changed',p.L],['the length is taken as all the bits read',k],['one catch is added for the disagreement',p.L+1]]); },
  ln:(x,p,r)=>'k − L = '+qs(x)+' − '+p.L+' = '+(wh(x)-p.L)+'; the larger of that and '+p.L+' is '+r});
/* carry: a register with carry number q has period the least T with 2ᵀ ≡ 1 on the clock of q */
nl('44·crypt4.carry',{cite:'the carry technique',mk:()=>({}),
  say:(p,x,nm)=>'a register that adds with a carry has carry number '+nm+', an odd count, and its stream read as a fraction has that number below the line; give its period, the least T with 2 to the T one more than a multiple of the carry number',
  f:x=>{ const q=wh(x); return q!==null&&q>=3&&q%2===1&&q<=999?Q(O_r44crypt4(q)):null; },
  w:x=>{ const q=wh(x), t=O_r44crypt4(q); return W_r44crypt4(Q(t),[['the full q − 1 is taken whatever q',q-1],['the carry number itself is taken',q],['the period is taken as half the full one',(q-1)/2],['the bits of the carry number are counted',q.toString(2).length]]); },
  ln:(x,p,r)=>'least T with 2^T ≡ 1 on the clock of '+qs(x)+': T = '+r});
sd('44·crypt4.counts','44·crypt4','catches, bits read and carry numbers',()=>pick([pick([3,4,5,6,7,8]),pick([5,6,8,9,10,12]),pick([5,7,9,11,13,19,23,25])]));
