/* 46·crypt3 How Is a Safe Handshake Designed? (cryptography). Techniques: fresh-inside, name-both, halves, both-signed, no-testing,
   ratchet. No amount with a unit on the page, so no stations and no sources: number links on the numbers the page works with.
   Numbers only from the page: Claire returns n_F − 1; the base is the square of a fingerprint of the password on a prime clock
   (5² ≡ 2), powers 2³ = 8 and 2⁴ = 16, 16³ ≡ 8⁴ ≡ 2 (the clock of 23, which the page leaves unnamed, is the one its numbers fit);
   a device in the middle tests one guess per live run, and the router stops after a few. Other small clocks, bases and run limits are
   made-up cases.
   No link: name-both, halves and both-signed decide what goes inside a locked or signed part, not an amount; the ratchet steps keys
   by a one-way function, which has no numbers to follow. */
//@nl
const W_r46crypt3=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isInteger(v)?Q(v):null):v; if(!q||!(q.p>0)||q.q>12||q.p>999||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
const P_r46crypt3=(g,a,n)=>{ if(!(a>=0&&a<=200)) return 0; let r=1; for(let i=0;i<a;i++) r=(r*g)%n; return r; };
/* fresh-inside: the reply that shows the session key is held, the fresh number less one */
nl('46·crypt3.reply',{cite:'the fresh-inside technique',mk:()=>({}),
  say:(p,x,nm)=>'a file store sends a fresh number, '+nm+', locked under a new session key; give the number the caller locks under the same key in reply to show it holds the key',
  f:x=>{ const n=wh(x); return n&&n>=2&&n<=999?Q(n-1):null; },
  w:x=>{ const n=wh(x); return W_r46crypt3(Q(n-1),[['the number is sent back unchanged, which a recording could replay',n],['one is added, not taken off',n+1],['one is taken off once for each party',n-2]]); },
  ln:(x,p,r)=>qs(x)+' − 1 = '+r});
/* no-testing: the base is the square of the password's fingerprint on a prime clock */
nl('46·crypt3.base',{cite:'the no-testing technique',mk:()=>({n:pick([23,23,19,29,31])}),
  say:(p,x,nm)=>'a password login runs a key exchange on a clock of '+p.n+', with the base made from the password as the square of its fingerprint; the fingerprint is '+nm+': give the base',
  f:(x,p)=>{ const h=wh(x); if(!h||h<2||h>99) return null; const g=(h*h)%p.n; return g>1?Q(g):null; },
  w:(x,p)=>{ const h=wh(x); return W_r46crypt3(Q((h*h)%p.n),[['the square is not taken round the clock',h*h],['the fingerprint is doubled, not squared',(2*h)%p.n],['the fingerprint itself is used as the base',h%p.n],['the square is taken one past the clock',(h*h)%(p.n+1)]]); },
  ln:(x,p,r)=>qs(x)+'² = '+(wh(x)*wh(x))+' ≡ '+r+' on the clock of '+p.n});
/* no-testing: the power sent, the base to a fresh secret power on the clock */
nl('46·crypt3.power',{cite:'the no-testing technique',mk:()=>pick([{g:2,n:23},{g:2,n:23},{g:3,n:23},{g:4,n:23},{g:2,n:29},{g:3,n:31},{g:5,n:19}]),
  say:(p,x,nm)=>'a phone logging in by a key exchange on a clock of '+p.n+', with base '+p.g+' made from the password, picks the secret power '+nm+'; give the number it sends',
  f:(x,p)=>{ const a=wh(x); if(!a||a<2||a>40) return null; const v=P_r46crypt3(p.g,a,p.n); return v>1?Q(v):null; },
  w:(x,p)=>{ const a=wh(x); return W_r46crypt3(Q(P_r46crypt3(p.g,a,p.n)),[['the base is multiplied by the power, not raised to it',(p.g*a)%p.n],['the power is not taken round the clock',a<=9?Math.pow(p.g,a):null],['base and power are swapped',P_r46crypt3(a%p.n,p.g,p.n)],['one step too few is taken',P_r46crypt3(p.g,a-1,p.n)]]); },
  ln:(x,p,r)=>p.g+'^'+qs(x)+' ≡ '+r+' on the clock of '+p.n});
/* no-testing: guesses a device in the middle can test, one per live run, before the router stops it: one in N/k */
nl('46·crypt3.online',{cite:'the no-testing technique',mk:()=>({k:pick([2,3,4,5,10])}),
  say:(p,x,nm)=>'a password is one of '+nm+' equally likely words, and a device in the middle can test one guess per live run before the router stops it after '+p.k+' runs; give its chance of getting in as one in how many',
  f:(x,p)=>{ const N=wh(x); return N&&N>p.k&&N%p.k===0&&N/p.k<=999?Q(N/p.k):null; },
  w:(x,p)=>{ const N=wh(x); return W_r46crypt3(Q(N/p.k),[['a single run is counted',N],['the runs are taken off the words, not divided out',N-p.k],['the runs are taken as the odds',p.k]]); },
  ln:(x,p,r)=>qs(x)+' ÷ '+p.k+' = '+r});
sd('46·crypt3.counts','46·crypt3','fresh numbers, secret powers and word lists',()=>pick([pick([2,3,4,5,6,7]),pick([20,30,40,50,60,100]),pick([12,17,41,99,250])]));
