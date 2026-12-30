/* 30·comp2 How Does a Zip File Shrink Text? (computing, rung 30). Techniques: back-pointer, reading-dictionary, number-code,
   merge-tree, ordered-code, capped-code, learning-code, fraction, context-guess, rotation-sort, pair-rule.
   Numbers only from the page: a byte a letter, eight bits; back-pointers alone save about half on ordinary text; 23 letters to 15 and
   a pair (go back 5, copy 8); two letters numbered 0 and 1, four numbers for seven letters; the length-first code of 9 is 7 bits;
   counts 15, 7, 6, 6, 5 merged to lengths 1, 3, 3, 3, 3; a cap keeps twice the letters less two; after th: e 6, a 2, i 1, escape 1;
   the fraction method costs the total surprise plus at most two bits; banana$ has seven rotations.
   No link: the ordered-code, learning-code and pair-rule techniques work on codewords, trees and strings, not on amounts. */
//@nl
const W_r30comp2=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isInteger(v)?Q(v):null):v; if(!q||!(q.p>0)||q.q>12||q.p>999||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
const LG_r30comp2=n=>{ let k=0; while(Math.pow(2,k+1)<=n) k++; return k; };
/* number-code: the length-first code writes n as k zeros then its k + 1 binary digits, 2k + 1 bits */
nl('30·comp2.gamma',{cite:'the number-code technique',mk:()=>({}),
  say:(p,x,nm)=>'a length-first code writes a whole number as k zeros and then its k + 1 binary digits, where k + 1 is how many binary digits it has; give the bits it spends on '+nm,
  f:x=>{ const n=wh(x); return n&&n>=2&&n<=999?Q(2*LG_r30comp2(n)+1):null; },
  w:x=>{ const n=wh(x), k=LG_r30comp2(n); return W_r30comp2(Q(2*k+1),[['the plain code of n − 1 ones and a zero is used',n],['the zeros that say the length are left off',k+1],['the binary digits are counted as k, not k + 1',2*k],['a zero is written for every binary digit, the leading 1 too',2*k+2]]); },
  ln:(x,p,r)=>{ const k=LG_r30comp2(wh(x)); return qs(x)+' has '+(k+1)+' binary digits, so k = '+k+': 2 · '+k+' + 1 = '+r; }});
/* merge-tree: three letters; the two rarest are joined, so the commonest gets 1 bit and the other two 2 bits each */
nl('30·comp2.merge',{cite:'the merge-tree technique',mk:()=>{ const c=pick([[5,6],[6,7],[2,3],[1,2],[4,4],[3,5]]); return {a:c[0],b:c[1]}; },
  say:(p,x,nm)=>'a message uses three letters, seen '+nm+', '+p.a+' and '+p.b+' times; build the merge tree by joining the two rarest, and give the total bits the message takes in that code',
  f:(x,p)=>{ const n=wh(x); return n&&n>=p.b&&n+2*(p.a+p.b)<=999?Q(n+2*(p.a+p.b)):null; },
  w:(x,p)=>{ const n=wh(x); return W_r30comp2(Q(n+2*(p.a+p.b)),[['every letter is given two bits, as if four letters shared the tree',2*(n+p.a+p.b)],['every letter is given one bit',n+p.a+p.b],['the commonest letter is put at the deep level and a rare one at the top',2*n+p.a+2*p.b],['the commonest letter is given two bits and the others one',2*n+p.a+p.b]]); },
  ln:(x,p,r)=>'join '+p.a+' and '+p.b+', then with '+qs(x)+': lengths 1, 2, 2, so '+qs(x)+' · 1 + ('+p.a+' + '+p.b+') · 2 = '+r});
/* context-guess: counts after a context plus an escape count of 1; the chance a letter is given is its count over the total */
nl('30·comp2.ctx',{cite:'the context-guess technique',mk:()=>({c:pick([1,2,3])}),
  say:(p,x,nm)=>'after the same two letters a coder has counted '+nm+' letters in all, one kind of letter '+p.c+' '+(p.c===1?'time':'times')+' among them, and it keeps a count of 1 for the escape; give the chance it gives that kind of letter next',
  f:(x,p)=>{ const n=wh(x); return n&&n>=p.c+1&&n<=11?Q(p.c,n+1):null; },
  w:(x,p)=>{ const n=wh(x); return W_r30comp2(Q(p.c,n+1),[['the escape count is left out of the total',Q(p.c,n)],['the escape’s chance is given instead',Q(1,n+1)],['the escape is added to the letter’s count too',Q(p.c+1,n+1)],['the letter’s count is taken out of the total',Q(p.c,n+1-p.c)]]); },
  ln:(x,p,r)=>'total = '+qs(x)+' + 1, so the chance is '+p.c+'/('+qs(x)+' + 1) = '+r});
/* fraction: a message whose letters each have chance 1 in 2ᵏ costs at most its total surprise plus two bits */
nl('30·comp2.frac',{cite:'the fraction technique',mk:()=>({k:pick([1,2,3])}),
  say:(p,x,nm)=>'a message of '+nm+' letters, each of chance 1 in '+Math.pow(2,p.k)+', is coded as one fraction narrowed letter by letter; give the most bits it can cost',
  f:(x,p)=>{ const n=wh(x); return n&&n>=2&&p.k*n+2<=999?Q(p.k*n+2):null; },
  w:(x,p)=>{ const n=wh(x); return W_r30comp2(Q(p.k*n+2),[['the two extra bits are forgotten',p.k*n],['a whole extra bit is paid on every letter, as with a prefix code',(p.k+1)*n],['the surprise of one letter is taken as its chance turned round',Math.pow(2,p.k)*n+2],['two extra bits are paid on every letter',(p.k+2)*n]]); },
  ln:(x,p,r)=>'total surprise '+qs(x)+' · '+p.k+', plus at most 2: '+r});
/* capped-code: at the top depth keep twice the letters less two items */
nl('30·comp2.cap',{cite:'the capped-code technique',mk:()=>({}),
  say:(p,x,nm)=>'a code with a cap on its lengths is found for '+nm+' letters by packaging the cheapest items depth by depth; give how many items are kept at the top depth',
  f:x=>{ const n=wh(x); return n&&n>=3&&n<=400?Q(2*n-2):null; },
  w:x=>{ const n=wh(x); return W_r30comp2(Q(2*n-2),[['the two are not taken off',2*n],['twice two are taken off',2*n-4],['the letters less two are kept, not twice that',n-2],['one item a letter is kept',n]]); },
  ln:(x,p,r)=>'2 · '+qs(x)+' − 2 = '+r});
/* back-pointer: a copy of L letters becomes one pair, leaving the rest as plain letters */
nl('30·comp2.copy',{cite:'the back-pointer technique',mk:()=>({L:pick([3,5,8,12])}),
  say:(p,x,nm)=>'a line of '+nm+' letters holds one stretch of '+p.L+' letters that copies earlier text, and it is written as one back-pointer; give the plain letters left beside that pair',
  f:(x,p)=>{ const n=wh(x); return n&&n>p.L+1&&n<=999?Q(n-p.L):null; },
  w:(x,p)=>{ const n=wh(x); return W_r30comp2(Q(n-p.L),[['the pair is counted as a plain letter',n-p.L+1],['the copied letters are counted, not the ones left',p.L],['the copy is taken to be refused, so nothing is replaced',n],['the pair is counted as two plain letters',n-p.L+2]]); },
  ln:(x,p,r)=>qs(x)+' − '+p.L+' = '+r});
/* reading-dictionary: every number sent while the text goes on adds one entry */
nl('30·comp2.dict',{cite:'the reading-dictionary technique',mk:()=>({m:pick([2,4,26])}),
  say:(p,x,nm)=>'a reading dictionary starts with '+p.m+' single letters numbered, and the coder has sent '+nm+' numbers with the text still going on; give how many entries the dictionary holds now',
  f:(x,p)=>{ const n=wh(x); return n&&n>=2&&n+p.m<=999?Q(n+p.m):null; },
  w:(x,p)=>{ const n=wh(x); return W_r30comp2(Q(n+p.m),[['the single letters it started with are forgotten',n],['the last number sent is taken to add nothing, as at the end of the text',n+p.m-1],['each number is taken to add two entries',2*n+p.m],['the entries are taken as the letters times the numbers',n*p.m]]); },
  ln:(x,p,r)=>p.m+' letters + one entry for each of '+qs(x)+' numbers = '+r});
/* rotation-sort: a block of n letters has n rotations of n letters each */
nl('30·comp2.rot',{cite:'the rotation-sort technique',mk:()=>({}),
  say:(p,x,nm)=>'a block of '+nm+' letters, end mark included, is written in all its rotations, one under another, to be sorted; give how many letters the table holds',
  f:x=>{ const n=wh(x); return n&&n>=3&&n<=31?Q(n*n):null; },
  w:x=>{ const n=wh(x); return W_r30comp2(Q(n*n),[['only the last column is counted',n],['the end mark’s rotation is left out',n*(n-1)],['each rotation is taken as two letters longer',n*(n+2)],['the first and last columns alone are counted',2*n]]); },
  ln:(x,p,r)=>qs(x)+' rotations of '+qs(x)+' letters: '+qs(x)+' · '+qs(x)+' = '+r});
sd('30·comp2.counts','30·comp2','counts of letters, numbers and codes',()=>pick([pick([3,5,7,9,12,16,23]),pick([6,7,10,15,20,39]),pick([2,3,4,5,8,9,10])]));
//@st
const ok_r30comp2=v=>{ if(!v||!(v.p>0)||!(v.q>=1)) return false; let f=v.p/v.q; while(f>=999.95) f/=1000; while(f<1) f*=1000; return Math.abs(Math.round(f*10)-f*10)<1e-6; };
const W_r30comp2s=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!ok_r30comp2(v)||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
/* back-pointer: a text file in bytes to the bytes left after back-pointers, about half on ordinary text */
T('30·comp2.half','30·comp2','bytes','bytes','the back-pointer technique',
  q=>{ const r=qm(q.v,Q(1,2)); return ok_r30comp2(r)&&nice(r)?{}:null; },
  ()=>'that is a file of ordinary text, a byte a letter, squeezed by back-pointers alone, each repeated stretch written as a distance back and a length; the page puts the saving on ordinary text at about half: find the bytes left',
  (p,x)=>qm(x,Q(1,2)),
  (p,x)=>W_r30comp2s(qm(x,Q(1,2)),[[qm(x,Q(2)),'the saving is added instead of taken off'],[qm(x,Q(1,8)),'the one bit a letter English carries is taken as the result'],[qm(x,Q(1,4)),'half is taken off twice'],[x,'the back-pointers are taken to save nothing']]));
/* fraction: letters to the most bits, total surprise plus two; the letters' chance is a dealt case */
T('30·comp2.narrow','30·comp2','letters','bits','the fraction technique',
  (q,c)=>{ if(q.v.q!==1) return null; const k=pk([1,2,3].filter(k=>ok_r30comp2(Q(k*q.v.p+2))&&k*q.v.p+2<=99999)); return k?{k}:null; },
  p=>'those letters are sent as one fraction, the interval narrowed letter by letter, and each letter has chance 1 in '+Math.pow(2,p.k)+'; the message costs at most its total surprise plus two bits: find that most in bits',
  (p,x)=>qa(qm(x,Q(p.k)),Q(2)),
  (p,x)=>W_r30comp2s(qa(qm(x,Q(p.k)),Q(2)),[[qm(x,Q(p.k)),'the two extra bits are forgotten'],[qm(x,Q(p.k+1)),'a whole extra bit is paid on every letter, as with a prefix code'],[qm(x,Q(8)),'every letter is stored as a byte'],[qm(x,Q(p.k+2)),'two extra bits are paid on every letter']]));
//@src
S('30·comp2.s_text','30·comp2','bytes','a text file to squeeze',()=>{ const n=pk([2000,4000,6000,8000,12000,20000,40000,60000]), w=pk(WHO); return {v:Q(n),story:w+' has a file of plain English text to squeeze at '+AT()+': '+n.toLocaleString('en-US')+' bytes.'}; });
S('30·comp2.s_msg','30·comp2','letters','a coded message',()=>{ const n=pk([100,200,300,400,500,600]), w=pk(WHO); return {v:Q(n),story:w+' has a message to send from '+AT()+': '+n+' letters.'}; });
