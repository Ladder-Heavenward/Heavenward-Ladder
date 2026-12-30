/* 30·crypt Can a Computer Tell When a Guess Reads Like English? (cryptography, rung 30). Techniques: vowel-finding, score, climb,
   guessing, unicity.
   Numbers only from the page: a consonant's total loses twice its contacts with each new vowel (L 6 − 10 = −4); a pair the chart
   never saw gets the floor 0.01%, log −4 (logs in tens, as the page's −1.45 for TH); a key of n letters has n(n − 1)/2 swaps of two
   (26 · 25 / 2 = 325); the spare is log₂ of the letters less the bits a letter carries (4.7 less 1.5, about 3.2); the unicity length
   is the bits of key over the spare (88.4 bits, about 28 letters; 56 bits, about 18). Alphabets of 16, 32 and 64 signs and the bits
   they carry are made-up cases, chosen so log₂ comes out whole.
   No link: the cooling climb accepts a loss with chance e^(−d/T), never exact; the guessing technique's ceiling sums shares times
   logs of shares, exact only when every share is a power of a half, so the link takes a tally with equal shares. */
//@nl
const W_r30crypt=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isInteger(v)?Q(v):null):v; if(!q||!(q.p>0)||!(q.q>=1)||q.q>12||q.p>999||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
const G_r30crypt=v=>v&&v.p>0&&v.q>=1&&v.q<=12&&v.p<=999?v:null;
const L2_r30crypt=n=>{ if(!n||n<2||(n&(n-1))!==0) return null; return Math.round(Math.log2(n)); };
/* vowel-finding: a consonant's contact total less twice its contacts with the new vowel */
nl('30·crypt.vowel',{cite:'the vowel-finding technique',mk:()=>({c:rint(1,5)}),
  say:(p,x,nm)=>'in a contact chart a symbol still counted as a consonant has contact total '+nm+', and it stands beside the newly called vowel '+p.c+(p.c===1?' time':' times')+'; give its new total',
  f:(x,p)=>{ const n=wh(x); return n&&n>2*p.c?Q(n-2*p.c):null; },
  w:(x,p)=>{ const n=wh(x); return W_r30crypt(Q(n-2*p.c),[['the contacts are taken away once, not twice',n-p.c],['the contacts are added instead of taken away',n+2*p.c],['only the contacts with the new vowel are kept',p.c],['the total is left as it was',n]]); },
  ln:(x,p,r)=>qs(x)+' − 2 × '+p.c+' = '+r});
/* score: unseen pairs at the floor, log −4 each, with the other pairs' logs adding to −s */
nl('30·crypt.floor',{cite:'the score technique',mk:()=>({s:pick([Q(24,5),Q(3),Q(7,2),Q(5),Q(13,2),Q(31,10)])}),
  say:(p,x,nm)=>'a trial reading has '+nm+' letter pairs the chart never saw, each given the floor chance 0.01%, whose log in tens is −4, and its other pairs’ logs add to −'+qs(p.s)+'; give how far below 0 its score lies',
  f:(x,p)=>{ const n=wh(x); return n&&n>=2&&n<=40?G_r30crypt(qa(Q(4*n),p.s)):null; },
  w:(x,p)=>{ const n=wh(x); return W_r30crypt(qa(Q(4*n),p.s),[['the unseen pairs are left out',p.s],['the floor is counted once for all of them',qa(Q(4),p.s)],['each floor is taken as log −1',qa(Q(n),p.s)],['the other pairs are left out',4*n]]); },
  ln:(x,p,r)=>'4 × '+qs(x)+' + '+qs(p.s)+' = '+r});
/* climb: a key of n letters has n(n − 1)/2 swaps of two */
nl('30·crypt.swaps',{cite:'the climb technique',mk:()=>({}),
  say:(p,x,nm)=>'a climb tries every swap of the readings of two letters in a key of '+nm+' letters; give how many swaps it tries before it can stop',
  f:x=>{ const n=wh(x); return n&&n>=3&&n<=44?Q(n*(n-1)/2):null; },
  w:x=>{ const n=wh(x); return W_r30crypt(Q(n*(n-1)/2),[['each swap is counted twice, once each way',n*(n-1)],['a letter is swapped with itself too',n*(n+1)/2],['every pair in order is taken, with itself',n*n]]); },
  ln:(x,p,r)=>qs(x)+' × '+(wh(x)-1)+' ÷ 2 = '+r});
/* guessing: a tally whose guess counts run 1 to n, each the same share, has average surprise log₂ n */
nl('30·crypt.ceiling',{cite:'the guessing technique',mk:()=>({}),
  say:(p,x,nm)=>'a reader’s guess counts run from 1 to '+nm+', each count taking the same share of the places; give the average surprise of the tally, in bits, the ceiling on the bits a letter carries',
  f:x=>{ const k=L2_r30crypt(wh(x)); return k&&k>=2?Q(k):null; },
  w:x=>{ const n=wh(x), k=L2_r30crypt(n); return W_r30crypt(Q(k),[['the number of counts is taken as the bits',n],['the counts are halved, as for a coin',n/2],['the ceiling is taken as the exact bits less one',k-1]]); },
  ln:(x,p,r)=>'each share 1/'+qs(x)+': log₂ '+qs(x)+' = '+r});
/* unicity: the spare is log₂ of the signs less the bits a letter carries */
nl('30·crypt.spare',{cite:'the unicity technique',mk:()=>({h:pick([Q(1),Q(3,2),Q(2),Q(5,4)])}),
  say:(p,x,nm)=>'a script has '+nm+' signs, and its text carries '+qs(p.h)+(qe(p.h,Q(1))?' bit':' bits')+' a sign; give its spare bits a sign',
  f:(x,p)=>{ const k=L2_r30crypt(wh(x)); return k&&k>=2?G_r30crypt(qsub(Q(k),p.h)):null; },
  w:(x,p)=>{ const k=L2_r30crypt(wh(x)); return W_r30crypt(qsub(Q(k),p.h),[['the carried bits are given',p.h],['the carried bits are not taken away',k],['the signs are counted, not their bits',qsub(x,p.h)]]); },
  ln:(x,p,r)=>'log₂ '+qs(x)+' − '+qs(p.h)+' = '+r});
sd('30·crypt.counts','30·crypt','contact totals, keys and counts of signs',()=>pick([pick([5,6,7,8,9,10,12]),pick([16,26,32,64]),pick([2,3,4,5,8])]));
//@st
const ok_r30crypt=v=>{ if(!v||!(v.p>0)||!(v.q>=1)) return false; let f=v.p/v.q; while(f>=999.95) f/=1000; while(f<1) f*=1000; return Math.abs(Math.round(f*10)-f*10)<1e-6; };
const V_r30crypt=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!ok_r30crypt(v)||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
/* unicity: bits of key to letters of cipher text, the bits over the spare bits a letter */
const UN_r30crypt=[{s:'English in the 26-letter alphabet, a letter able to carry about 4.7 bits and carrying about 1.5',D:Q(16,5),F:Q(47,10),H:Q(3,2)},
  {s:'a text in 32 signs, a sign able to carry 5 bits and carrying 2',D:Q(3),F:Q(5),H:Q(2)},
  {s:'a text in 16 signs, a sign able to carry 4 bits and carrying 2',D:Q(2),F:Q(4),H:Q(2)},
  {s:'a text in 64 signs, a sign able to carry 6 bits and carrying 2',D:Q(4),F:Q(6),H:Q(2)}];
const WU_r30crypt=(x,c)=>V_r30crypt(qd(x,c.D),[[qd(x,c.H),'the bits a letter carries are used, not the spare'],[qd(x,c.F),'the bits a letter could carry are used, not the spare'],[qm(x,c.D),'the key bits are multiplied by the spare'],[qd(x,qm(c.D,Q(2))),'the spare is doubled']]);
T('30·crypt.unicity','30·crypt','bits','letters','the unicity technique',
  q=>{ const c=pk(UN_r30crypt.filter(c=>{ const v=qd(q.v,c.D); return ok_r30crypt(v)&&nice(v)&&qf(v)>=1&&qf(v)<=999&&WU_r30crypt(q.v,c).length===3; })); return c?{c}:null; },
  p=>'that is the size of a cipher’s key; the plain text is '+p.c.s+', so the spare is '+qs(p.c.D)+' bits a letter: find, in letters, about how long a cipher text must be before only one key makes sense of it',
  (p,x)=>qd(x,p.c.D),
  (p,x)=>WU_r30crypt(x,p.c));
//@src
S('30·crypt.s_key','30·crypt','bits','the key of a cipher',()=>{ const n=pk([8,16,24,32,40,48,56,64,80,96,128]), w=pk(WHO); return {v:Q(n),story:w+' reads the size of an old cipher’s key in a manual at '+AT()+': '+n+' bits.'}; });
