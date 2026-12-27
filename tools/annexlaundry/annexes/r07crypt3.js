/* 7·crypt3 Can Cards and Paper Compute Without Peeking? (cryptography, rung 7). Techniques: five-card, cut, open-all-but-one,
   torn-ballot, half-the-links. No amount with a unit on the page, so number links only, on the counts it works with: five places
   numbered 0 to 4 and a cut by k sending place p to the remainder of p + k by 5; 10 sealed orders, 9 opened, a cheat surviving
   with chance 1/10, and 1/nᵏ over k rounds (the rounds and coins links give the n in “once in n”, which stays whole); three places on a ballot, 3 · 2 · 1 = 6 orders; two cards, one opened, 1/2ᵏ.
   No link: the five-card technique reads a ring pattern of hearts and clubs, true or false, not an amount. */
//@nl
const W3_r07crypt3=(r,c)=>{ const o=[]; for(const [why,v] of c){ if(!v||!(v.p>0)||v.p>999||v.q>12||(r&&qe(v,r))||o.some(z=>qe(z[1],v))) continue; o.push([why,v]); } return o.slice(0,3); };
/* cut: a cut by k sends the card at place p to the remainder of p + k by 5 */
nl('7·crypt3.cut',{cite:'the cut technique',mk:()=>({c:pick([0,1,2,3,4])}),
  say:(p,x,nm)=>'a row of five face-down cards has its places numbered 0 to 4, and a cut by k sends the card at place p to the remainder of p + k by 5; give where a cut by '+nm+' sends the card at place '+p.c,
  f:(x,p)=>{ const n=wh(x); if(!(n>0)||n>999) return null; const r=(p.c+n)%5; return r>0?Q(r):null; },
  w:(x,p)=>{ const n=wh(x), r=(p.c+n)%5; return W3_r07crypt3(Q(r),[['the cut is taken the wrong way, cards from the back going to the front',Q(((p.c-n)%5+5)%5)],['the row is not started again past the end',Q(p.c+n)],['the remainder is taken by 4, as if the places ran 1 to 4',Q((p.c+n)%4)],['the places are counted from 1',Q(r+1)],['a cut is taken to leave each card where it lay',Q(p.c)],['the cut amount is taken as the new place',x]]); },
  ln:(x,p,r)=>'('+p.c+' + '+qs(x)+') by 5 leaves '+r});
/* cut: two secret cuts make one cut by the sum, by remainders of 5 */
nl('7·crypt3.twocuts',{cite:'the cut technique',mk:()=>({a:pick([1,2,3,4])}),
  say:(p,x,nm)=>'a row of five cards is cut once by '+p.a+' and then again by '+nm+', in secret; two cuts make one cut by the sum, places counted by remainders of 5: give the one cut they make',
  f:(x,p)=>{ const n=wh(x); if(!(n>0)||n>4) return null; const r=(n+p.a)%5; return r>0?Q(r):null; },
  w:(x,p)=>{ const n=wh(x), r=(n+p.a)%5; return W3_r07crypt3(Q(r),[['the sum is not brought back below 5',Q(n+p.a)],['the second cut is taken to undo the first',Q(Math.abs(n-p.a))],['the two cuts are multiplied',Q((n*p.a)%5)],['only the last cut is counted',x],['only the first cut is counted',Q(p.a)]]); },
  ln:(x,p,r)=>p.a+' + '+qs(x)+' by 5 leaves '+r});
/* open-all-but-one: n copies, one left shut at random: a cheat spoiling one copy survives with chance 1/n */
nl('7·crypt3.openall',{cite:'the open-all-but-one technique',mk:()=>({}),
  say:(p,x,nm)=>'a job is made in '+nm+' sealed copies, and the checker opens all but one, chosen at random after sealing; give the chance that a cheat who spoiled one copy survives, as a fraction',
  f:x=>{ const n=wh(x); return n>0&&n>=2&&n<=12?Q(1,n):null; },
  w:x=>{ const n=wh(x); return W3_r07crypt3(Q(1,n),[['the opened copies are taken as the cheat’s chance',Q(n-1,n)],['the cheat is taken to survive half the time, shut or opened',Q(1,2)],['the one copy left shut is counted against the opened ones',n>2?Q(1,n-1):null],['the cheat is taken to spoil two copies and still pass',n>3?Q(2,n):null]]); },
  ln:(x,p,r)=>'one copy of '+qs(x)+' is left shut: 1/'+qs(x)+' = '+r});
/* open-all-but-one: k rounds, each passed once in n, chosen apart, multiply: once in nᵏ */
nl('7·crypt3.rounds',{cite:'the open-all-but-one technique',mk:()=>({k:pick([2,3])}),
  say:(p,x,nm)=>'a cheat gets through one round of open-all-but-one once in '+nm+' tries, and the rounds are '+p.k+', each with its shut copy chosen apart; give the n in “once in n” for getting through them all',
  f:(x,p)=>{ const n=wh(x); return n>0&&n>=2&&Math.pow(n,p.k)<=999?Q(Math.pow(n,p.k)):null; },
  w:(x,p)=>{ const n=wh(x); return W3_r07crypt3(Q(Math.pow(n,p.k)),[['the rounds multiply the n, not raise it to their number',Q(n*p.k)],['the rounds are taken to add nothing',x],['the rounds are added to the n',Q(n+p.k)],['one round too many is counted',Math.pow(n,p.k+1)<=999?Q(Math.pow(n,p.k+1)):null]]); },
  ln:(x,p,r)=>qs(x)+(p.k===2?'²':'³')+' = '+r});
/* torn-ballot: the orders a ballot of n places can be printed in, n · (n − 1) · … · 1 */
nl('7·crypt3.orders',{cite:'the torn-ballot technique',mk:()=>({}),
  say:(p,x,nm)=>'a torn ballot prints its '+nm+' places in a random order on the half that is shredded; give how many orders there are to choose from',
  f:x=>{ const n=wh(x); if(!n||n<2||n>6) return null; let f=1; for(let i=2;i<=n;i++) f*=i; return Q(f); },
  w:x=>{ const n=wh(x); let f=1; for(let i=2;i<=n;i++) f*=i; return W3_r07crypt3(Q(f),[['the places are counted, not their orders',x],['the places are multiplied by two',Q(2*n)],['each place is given every place, '+n+' · '+n,Q(n*n)],['the last factor is left out',n>2?Q(f/2):null]]); },
  ln:(x,p,r)=>{ const n=wh(x); const a=[]; for(let i=n;i>=1;i--) a.push(i); return a.join(' · ')+' = '+r; }});
/* half-the-links: each changed entry escapes one fair coin with chance 1/2, so k changed entries escape once in 2ᵏ */
nl('7·crypt3.coins',{cite:'the half-the-links technique',mk:()=>({}),
  say:(p,x,nm)=>'a counter between two secret shuffles changed '+nm+' entries, and for each middle entry a fair coin opens either its link in or its link out; give the n in “once in n” for no changed entry being caught',
  f:x=>{ const n=wh(x); return n>0&&n>=2&&n<=9?Q(Math.pow(2,n)):null; },
  w:x=>{ const n=wh(x); return W3_r07crypt3(Q(Math.pow(2,n)),[['each changed entry is taken to add 2, not to double',Q(2*n)],['the entries are squared, not 2 raised to them',Q(n*n)],['one coin too many is counted',Math.pow(2,n+1)<=999?Q(Math.pow(2,n+1)):null],['the times it is caught are counted instead',Q(Math.pow(2,n)-1)],['the changed entries are counted',x]]); },
  ln:(x,p,r)=>'2 to the power '+qs(x)+' = '+r});
sd('7·crypt3.counts','7·crypt3','places, copies and changed entries',()=>pick([1,2,3,4,pick([3,5,6,10]),pick([2,3])]));
