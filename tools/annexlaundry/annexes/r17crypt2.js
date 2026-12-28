/* 17·crypt2 Why Does a Key Checked in Halves Fall So Fast? (cryptography, rung 17). Techniques: leak, halves, one-sweep, split-place,
   seed. Numbers only from the page: 10⁴ codes, four worn buttons 4! = 24, three worn 3 · 4!/2! = 36; a dial of 40 numbers, 40³ settings, not
   C(40, 3); 10⁴ + 10³ = 11,000 guesses in halves at about 3 seconds a try; parts checked apart cost at most the log of the number of parts
   in bits over the biggest part; a 128-bit form padded and cut into 56-bit keys, the last holding 16 bits; s split places let 2ˢ keys in
   and take s bits off; a seed from a window of ticks has the log of their number in bits. Other sizes are made-up cases, kept to powers
   of two where a log is taken, so every answer is exact. */
//@nl
const W_r17crypt2=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isInteger(v)&&v>0?Q(v):null):v; if(!q||!(q.p>0)||!(q.q>=1)||q.p>999||q.q>12||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
const F_r17crypt2=n=>{ let r=1; for(let i=2;i<=n;i++) r*=i; return r; };
/* leak: all the worn buttons, each used once: the code is an arrangement of them */
nl('17·crypt2.worn',{cite:'the leak technique',mk:()=>({}),
  say:(p,x,nm)=>'a keypad code has '+nm+' places, and exactly that many buttons are worn, so each worn digit is used once; give how many codes are still possible',
  f:x=>{ const n=wh(x); return n>=2&&n<=6?Q(F_r17crypt2(n)):null; },
  w:x=>{ const n=wh(x); return W_r17crypt2(Q(F_r17crypt2(n)),[['each place is taken to be any worn digit, repeats and all',Math.pow(n,n)],['every place keeps all ten digits',Math.pow(10,n)],['the places are added down, not multiplied',n*(n+1)/2],['two choices are taken at each place',Math.pow(2,n)]]); },
  ln:(x,p,r)=>qs(x)+'! = '+r});
/* leak: a dial opened by k numbers in turn, order counting and repeats allowed: a count of functions */
nl('17·crypt2.dial',{cite:'the leak technique',mk:()=>({k:pick([2,3])}),
  say:(p,x,nm)=>'a dial lock has '+nm+' numbers and opens to '+p.k+' of them in turn, order counting and a number allowed twice; give how many settings it has',
  f:(x,p)=>{ const n=wh(x); return n>=3&&Math.pow(n,p.k)<=999?Q(Math.pow(n,p.k)):null; },
  w:(x,p)=>{ const n=wh(x), ch=p.k===2?n*(n-1)/2:n*(n-1)*(n-2)/6; return W_r17crypt2(Q(Math.pow(n,p.k)),[['it is counted as a choice of '+p.k+' things, as its name suggests',ch],['no number is allowed twice',p.k===2?n*(n-1):n*(n-1)*(n-2)],['the numbers are multiplied by the count in turn, not raised to it',n*p.k],['the power is turned round',Math.pow(p.k,n)]]); },
  ln:(x,p,r)=>qs(x)+'^'+p.k+' = '+r});
/* halves: parts checked one at a time are separate piles; their counts add */
nl('17·crypt2.halves',{cite:'the halves technique',mk:()=>({m:pick([8,10,16,20,32,100])}),
  say:(p,x,nm)=>'a lock checks a key in two parts and says which was wrong; the first part has '+nm+' possible values and the second '+p.m+'; give the guesses needed in the worst case',
  f:(x,p)=>{ const n=wh(x); return n>=2&&n<=800?Q(n+p.m):null; },
  w:(x,p)=>{ const n=wh(x); return W_r17crypt2(Q(n+p.m),[['the counts are multiplied, as for a key checked all at once',n*p.m],['only the bigger part is counted',Math.max(n,p.m)],['the average, half of each pile, is given',Q(n+p.m,2)],['the bigger part is counted twice',2*Math.max(n,p.m)]]); },
  ln:(x,p,r)=>qs(x)+' + '+p.m+' = '+r});
/* halves: k equal parts of b bits checked apart cost b + log₂ k bits, not k·b */
nl('17·crypt2.hbits',{cite:'the halves technique',mk:()=>({k:pick([2,4,8])}),
  say:(p,x,nm)=>'a key is made of '+p.k+' parts of '+nm+' bits each, and a lock checks each part on its own; give the bits of the guesser’s count, the biggest part’s bits plus the log of the number of parts',
  f:(x,p)=>{ const b=wh(x); return b>=2&&b<=200?Q(b+Math.log2(p.k)):null; },
  w:(x,p)=>{ const b=wh(x); return W_r17crypt2(Q(b+Math.log2(p.k)),[['the parts’ bits are added, as if checked all at once',p.k*b],['the number of parts is added, not its log',b+p.k],['the extra for the number of parts is left off',b]]); },
  ln:(x,p,r)=>qs(x)+' + log₂ '+p.k+' = '+r});
/* one-sweep: a secret padded with zeros and cut into keys of b bits; the last key holds only what is left */
nl('17·crypt2.last',{cite:'the one-sweep technique',mk:()=>({b:pick([8,16,40,56])}),
  say:(p,x,nm)=>'a secret of '+nm+' bits is padded with zeros and cut into keys of '+p.b+' bits each; give how many bits of the secret the last key holds',
  f:(x,p)=>{ const n=wh(x); return n>p.b&&n%p.b!==0&&n<=999?Q(n%p.b):null; },
  w:(x,p)=>{ const n=wh(x); return W_r17crypt2(Q(n%p.b),[['the last key is taken as full',p.b],['the zeros are counted instead',p.b-n%p.b],['the number of whole keys is given',Math.floor(n/p.b)]]); },
  ln:(x,p,r)=>qs(x)+' − '+Math.floor(wh(x)/p.b)+' · '+p.b+' = '+r});
/* split-place: s split places let 2ˢ keys open the lock */
nl('17·crypt2.split',{cite:'the split-place technique',mk:()=>({}),
  say:(p,x,nm)=>'a pin lock has '+nm+' split places, each pin there lining up at two depths; give how many key cuts open it',
  f:x=>{ const s=wh(x); return s>=2&&s<=9?Q(Math.pow(2,s)):null; },
  w:x=>{ const s=wh(x); return W_r17crypt2(Q(Math.pow(2,s)),[['only the door’s own key and the master key are counted',2],['the split places are doubled, not two raised to them',2*s],['one key is counted for each split place, plus the own key',s+1],['the power is turned round',s*s]]); },
  ln:(x,p,r)=>'2^'+qs(x)+' = '+r});
/* split-place: s split places take s bits off the guesser's count */
nl('17·crypt2.splitbits',{cite:'the split-place technique',mk:()=>({s:pick([1,2,3,4,5])}),
  say:(p,x,nm)=>'a lock’s keys number 2 to the power '+nm+', and '+p.s+' of its places are split places; give the bits left to the guesser who cuts a key at random',
  f:(x,p)=>{ const b=wh(x); return b>p.s+1&&b<=200?Q(b-p.s):null; },
  w:(x,p)=>{ const b=wh(x); return W_r17crypt2(Q(b-p.s),[['the keys let in are taken off, not their log',b-Math.pow(2,p.s)],['the split places are added, not taken off',b+p.s],['the split places are ignored',b],['each split place is taken to cost two bits',b-2*p.s]]); },
  ln:(x,p,r)=>qs(x)+' − '+p.s+' = '+r});
/* seed: a key grown from a clock seed has the bits of the window's ticks */
nl('17·crypt2.seed',{cite:'the seed technique',mk:()=>({}),
  say:(p,x,nm)=>'a long key is grown by a fixed recipe from a clock reading known to lie in a window of '+nm+' ticks; give the bits the key really has',
  f:x=>{ const n=wh(x); return n>=4&&(n&(n-1))===0?Q(Math.log2(n)):null; },
  w:x=>{ const n=wh(x), b=Math.log2(n); return W_r17crypt2(Q(b),[['the key’s length is taken as its bits',128],['half the window is taken',n/2],['the bits are counted one too many',b+1],['a bit is taken off for the average, as if it were the worst case halved',b-1]]); },
  ln:(x,p,r)=>'log₂ '+qs(x)+' = '+r});
sd('17·crypt2.counts','17·crypt2','places, numbers and bits',()=>pick([pick([2,3,4,5,6]),pick([10,20,40,8,16,6,9]),pick([16,32,64,128,256,512,1024,3600,120,56])]));
//@st
const SI_r17crypt2=v=>{ if(!v||!(v.p>0)||!(v.q>=1)) return false; for(const E of [9,6,3,0,-3,-6,-9]){ const k=1-E; let n=v.p, d=v.q; if(k>=0) n=n*Math.pow(10,k); else d=d*Math.pow(10,-k); if(n%d===0){ const t=n/d; if(t>=10&&t<10000) return true; } } return false; };
const OK_r17crypt2=v=>!!v&&v.p>0&&v.q>=1&&nice(v)&&SI_r17crypt2(v);
const V_r17crypt2=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!OK_r17crypt2(v)||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
SING['guesses']='guess';
/* halves (all at once): a key's bits to the guesses that try every key, 2 to the bits */
T('17·crypt2.tries','17·crypt2','bits','guesses','the halves technique',
  (q,c)=>q.v.q===1&&q.v.p>=2&&q.v.p<=13?{b:q.v.p}:null,
  p=>'that is the length of a key checked all at once, every bit a free choice, so a guesser must try 2 to the power of its bits: find the guesses in the worst case',
  (p,x)=>Q(Math.pow(2,p.b)),
  (p,x)=>V_r17crypt2(Q(Math.pow(2,p.b)),[[Q(2*p.b),'the bits are doubled, not two raised to them'],[Q(p.b*p.b),'the power is turned round'],[Q(Math.pow(2,p.b-1)),'the average, half the keys, is given for the worst case'],[Q(Math.pow(10,p.b)),'ten is raised to the bits, as for digits']]));
/* halves: guesses to the seconds a guesser needs, at a stated time a try */
T('17·crypt2.time','17·crypt2','guesses','seconds','the halves technique',
  q=>{ const s=pk([3,2,5].filter(s=>OK_r17crypt2(qm(q.v,Q(s))))); return s?{s}:null; },
  p=>'those are the guesses a lock needs in the worst case, each try taking about '+p.s+' seconds: find the time for all of them in seconds',
  (p,x)=>qm(x,Q(p.s)),
  (p,x)=>V_r17crypt2(qm(x,Q(p.s)),[[qd(x,Q(p.s)),'the guesses are divided by the time a try'],[qm(x,Q(p.s,2)),'the average, half the guesses, is timed instead of the worst case'],[qm(x,Q(p.s*60)),'the time a try is taken in minutes']]));
//@src
S('17·crypt2.s_key','17·crypt2','bits','a short key',()=>{ const n=pk([4,6,8,10,12,13]), w=pk(WHO); return {v:Q(n),story:w+' finds a lock’s key at '+AT()+' is only '+n+' bits long.'}; });
