/* 40·crypt How Does a Program Keep Data From Running as Code? (computer security). Techniques: overrun, index-check, guard-word,
   write-or-run, random-place, stale-check, stated-length, skipped-check. Numbers only from the page: a row of 16 cells and a name of
   20 letters, 4 written past the end; indexes 0 to n − 1; a k-bit guard kept by luck with chance 1/2ᵏ; 2ᵏ random places, 2ᵏ tries on
   average with a fresh offset and (2ᵏ + 1)/2 with the same one (k = 16: 65 536 against 32 768); a stated length of 40 with 4 letters
   received, 36 cells leaked; one failing test for every check.
   The same-offset count (2ᵏ + 1)/2 is a half: as a station it was never dealt in 12,000 word cards (walks end on whole numbers or
   quarters, and one link leaves guesses), so it is the number link struck instead.
   No link: write-or-run and stale-check say which cells may run and when a check holds, not amounts; the guard word's chance 1/2ᵏ
   is a fraction past twelfths for any guard worth the name, so it is said in the random-place sentences instead. */
//@nl
const W_r40crypt=(r,c)=>{ const o=[]; for(const [why,v0] of c){ const v=typeof v0==='number'?(Number.isInteger(v0)?Q(v0):null):v0; if(!v||!(v.p>0)||v.q<1||v.q>12||v.p>999||(r&&qe(v,r))||o.some(z=>qe(z[1],v))) continue; o.push([why,v]); } return o.slice(0,3); };
/* overrun: a name of x letters copied into a row of n cells writes x − n cells past the end */
nl('40·crypt.over',{cite:'the overrun technique',mk:()=>({n:pick([8,16,16,32,64])}),
  say:(p,x,nm)=>'a routine copies a name of '+nm+' letters, one to a cell, into a row of '+p.n+' cells without counting; give how many cells it writes past the end of the row',
  f:(x,p)=>{ const L=wh(x); return L&&L>p.n?Q(L-p.n):null; },
  w:(x,p)=>{ const L=wh(x); return L?W_r40crypt(Q(L-p.n),[['the whole name is taken to land outside',L],['the last cell of the row, number '+(p.n-1)+', is counted as outside',L-p.n+1],['the row’s length is given',p.n]]):[]; },
  ln:(x,p,r)=>qs(x)+' − '+p.n+' = '+r});
/* index-check: a row of n cells takes indexes 0 to n − 1 */
nl('40·crypt.index',{cite:'the index-check technique',mk:()=>({}),
  say:(p,x,nm)=>'a row of '+nm+' cells is guarded by the test that an index is at least 0 and less than the length; give the largest index the test lets through',
  f:x=>{ const n=wh(x); return n&&n>=2&&n<=999?Q(n-1):null; },
  w:x=>{ const n=wh(x); return n?W_r40crypt(Q(n-1),[['the length itself is let through, one cell past the end',n],['the cells are taken to be numbered from 1 and one more is let through',n+1],['two cells are taken off for the ends',n-2]]):[]; },
  ln:(x,p,r)=>'0 ≤ i < '+qs(x)+', so the largest i is '+r});
/* random-place: with the same offset after each crash, the wrong places are struck off: (2ᵏ + 1)/2 tries on average */
nl('40·crypt.struck',{cite:'the random-place technique',mk:()=>({}),
  say:(p,x,nm)=>'code is loaded at one of 2 to the power '+nm+' equally likely places, and after each crash the program restarts at the same place, so each wrong guess is struck off; give the average number of guesses',
  f:x=>{ const k=wh(x); return k&&k>=1&&k<=9?Q(Math.pow(2,k)+1,2):null; },
  w:x=>{ const k=wh(x); return k?W_r40crypt(Q(Math.pow(2,k)+1,2),[['a fresh place is taken after each crash',Math.pow(2,k)],['the half is taken without the one',Math.pow(2,k-1)],['the bits are taken as the places',Q(k+1,2)]]):[]; },
  ln:(x,p,r)=>'(2 to the power '+qs(x)+' + 1) ÷ 2 = ('+Math.pow(2,wh(x))+' + 1) ÷ 2 = '+r});
/* stated-length: a stated length n with r letters received leaks n − r cells */
nl('40·crypt.leak',{cite:'the stated-length technique',mk:()=>({r:pick([1,2,4,4,8])}),
  say:(p,x,nm)=>'a “still there?” message states a length of '+nm+' but carries '+p.r+' letter'+(p.r===1?'':'s')+', and the reply copies the stated length from where the message begins; give how many cells after the message are leaked',
  f:(x,p)=>{ const n=wh(x); return n&&n>p.r+1?Q(n-p.r):null; },
  w:(x,p)=>{ const n=wh(x); return n?W_r40crypt(Q(n-p.r),[['the whole stated length is taken as leaked',n],['the letters received are given',p.r],['the letters are counted twice, sent and sent back',n-2*p.r]]):[]; },
  ln:(x,p,r)=>qs(x)+' − '+p.r+' = '+r});
/* skipped-check: one test whose input fails that check alone for every check, and a good input that must pass */
nl('40·crypt.tests',{cite:'the skipped-check technique',mk:()=>({}),
  say:(p,x,nm)=>'a routine makes '+nm+' checks in turn; give the fewest tests that show every check is made, a good input that must pass and, for each check, an input that fails it alone',
  f:x=>{ const n=wh(x); return n&&n>=1&&n<=500?Q(n+1):null; },
  w:x=>{ const n=wh(x); return n?W_r40crypt(Q(n+1),[['the good input is left out',n],['only good inputs are tested',1],['two failing inputs are made for each check',2*n+1]]):[]; },
  ln:(x,p,r)=>'1 good input + '+qs(x)+' failing ones = '+r});
sd('40·crypt.counts','40·crypt','counts of cells, letters and bits',()=>pick([pick([2,3,4,5,6,8]),pick([16,20,24,40,48,100]),pick([3,5,7])]));
//@st
const OK_r40crypt=v=>{ if(!v||!(v.p>0)||!(v.q>=1)||!Number.isFinite(v.p)||!nice(v)||v.p/v.q>99999) return false; const T=BigInt(10);
  for(let E=-12;E<=12;E+=3){ const k=1-E; let n=BigInt(v.p), d=BigInt(v.q); if(k>=0) n*=T**BigInt(k); else d*=T**BigInt(-k); if(n%d!==BigInt(0)) continue; const t=n/d; if(t>=BigInt(10)&&t<BigInt(10000)) return true; } return false; };
const V_r40crypt=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!OK_r40crypt(v)||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
/* random-place: bits of offset to the average guesses with a fresh offset after every crash, 2ᵏ */
T('40·crypt.fresh','40·crypt','bits','guesses','the random-place technique',
  (q,c)=>{ if(q.v.q!==1||q.v.p<3||q.v.p>20) return null; const k=q.v.p, r=Q(Math.pow(2,k)); return OK_r40crypt(r)&&V_r40crypt(r,[[Q(Math.pow(2,k)+1,2),''],[Q(2*k),''],[Q(k*k),''],[Q(Math.pow(2,k-1)),'']]).length===3?{k}:null; },
  p=>'that is the offset a system draws at random each start, so code sits at one of 2 to the power '+p.k+' equally likely places, and after every crash the program restarts with a fresh offset, each guess a new draw: find the average number of guesses to the first success',
  (p,x)=>Q(Math.pow(2,p.k)),
  (p,x)=>V_r40crypt(Q(Math.pow(2,p.k)),[[Q(Math.pow(2,p.k)+1,2),'the wrong places are taken as struck off, as with the same offset'],[Q(2*p.k),'the bits are doubled, not two raised to them'],[Q(p.k*p.k),'the power is turned round'],[Q(Math.pow(2,p.k-1)),'half the places are taken, as if a fresh draw remembered the last']]));
//@src
S('40·crypt.s_offset','40·crypt','bits','a random offset for code',()=>{ const n=pk([4,6,8,9,10,12]), w=pk(WHO); return {v:Q(n),story:w+' reads how a small system places its code at '+AT()+': it draws an offset of '+n+' bits at random.'}; });
