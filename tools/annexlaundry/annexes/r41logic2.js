/* 41·logic2 How Do You Prove a Process Must Stop? (computability and limits). Techniques: falling-bag, bad-run, one-answer, closing,
   rule-list, domino. No amount with a real unit on the page, so no stations and no sources: number links on the counts the page works
   with. Numbers only from the page: a turn takes one ball out and puts in any number of smaller ones (3, 2, 2 to eight balls); the
   bead measure, beads plus pairs with a blue before a red, and finished strings of all reds then one blue exactly when the blues were
   odd; the tag machine's n letters a to n/2 when n is even, (3n + 1)/2 when odd; dominoes a over baa, ab over aa and bba over bb.
   The other counts are made-up teaching cases.
   No link: the bad-run technique proves stopping and, as the page says, gives no count; the closing technique adds rules, and its
   lamp's finished form is always one letter; comparing bags is an order, not an amount. */
//@nl
const W_r41logic2=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isInteger(v)?Q(v):null):v; if(!q||!(q.p>0)||q.q>12||q.p>999||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
/* falling-bag: one ball taken out, k smaller ones put in, so the count of balls can grow while the bag falls */
nl('41·logic2.jar',{cite:'the falling-bag technique',mk:()=>({k:pick([2,3,4,6])}),
  say:(p,x,nm)=>'a jar holds '+nm+' numbered balls; a turn takes out one ball and puts in '+p.k+' balls, each with a smaller number; give how many balls the jar holds after the turn, though the bag has fallen',
  f:(x,p)=>{ const n=wh(x); return n!==null&&n>=1&&n+p.k-1<=999?Q(n+p.k-1):null; },
  w:(x,p)=>{ const n=wh(x); return n===null?[]:W_r41logic2(Q(n+p.k-1),[['the ball taken out is forgotten',n+p.k],['the count is taken to fall by one, as a falling bag might seem to need',n-1],['the new balls are taken to replace one each',n],['the new balls are taken out instead of put in',n-p.k-1]]); },
  ln:(x,p,r)=>qs(x)+' − 1 + '+p.k+' = '+r});
/* one-answer: the bead measure of b blues followed by r reds: beads plus pairs with a blue before a red */
nl('41·logic2.measure',{cite:'the one-answer technique',mk:()=>({r:pick([1,2,3,4,5])}),
  say:(p,x,nm)=>'a string of beads has '+nm+' blues followed by '+p.r+' red'+(p.r===1?'':'s')+'; give its measure, the number of beads plus the number of pairs with a blue before a red',
  f:(x,p)=>{ const n=wh(x); return n!==null&&n>=1&&n+p.r+n*p.r<=999?Q(n+p.r+n*p.r):null; },
  w:(x,p)=>{ const n=wh(x); return n===null?[]:W_r41logic2(Q(n+p.r+n*p.r),[['the pairs are left out',n+p.r],['the beads are left out',n*p.r],['the pairs are counted as one a blue',n+p.r+n],['the pairs are counted as one a red',n+2*p.r]]); },
  ln:(x,p,r)=>'('+qs(x)+' + '+p.r+') + '+qs(x)+' × '+p.r+' = '+r});
/* one-answer: the finished string is every red, then one blue exactly when the blues were odd */
nl('41·logic2.finished',{cite:'the one-answer technique',mk:()=>({r:pick([1,2,3,4,5,6])}),
  say:(p,x,nm)=>'a string of '+nm+' blue beads and '+p.r+' red'+(p.r===1?'':'s')+', in any order, is tidied by swapping a blue before a red and taking off two blues side by side until neither rule applies; give how many beads are left',
  f:(x,p)=>{ const n=wh(x); return n!==null&&n>=1&&n<=999?Q(p.r+n%2):null; },
  w:(x,p)=>{ const n=wh(x); return n===null?[]:W_r41logic2(Q(p.r+n%2),[['the blues are taken to swap but never come off',p.r+n],['a lone blue is taken off too',p.r],['the blues are halved, one taken off from each pair',p.r+Math.ceil(n/2)],['the reds are taken off instead of the blues',n],['one blue is taken always to be left',p.r+1]]); },
  ln:(x,p,r)=>qs(x)+' blues is '+(wh(x)%2?'odd':'even')+': '+p.r+' + '+(wh(x)%2)+' = '+r});
/* rule-list: the tag machine with a → bc, b → a, c → aaa turns n letters a into n/2 or (3n + 1)/2 */
nl('41·logic2.tag',{cite:'the rule-list technique',mk:()=>({}),
  say:(p,x,nm)=>'a machine reads the first letter, deletes two letters, and adds bc for a, a for b and aaa for c; started on a string of '+nm+' letters a, it comes to a string of letters a alone: give how many',
  f:x=>{ const n=wh(x); if(n===null||n<2||n>600) return null; return Q(n%2?(3*n+1)/2:n/2); },
  w:x=>{ const n=wh(x); if(n===null) return []; const r=n%2?(3*n+1)/2:n/2; return W_r41logic2(Q(r),n%2?[['the halving is forgotten',3*n+1],['the even rule is used, halving an odd count and rounding up',(n+1)/2],['the 1 is left out',(3*n-1)/2],['each a is taken to become three',3*n]]:[['the count is doubled, not halved',2*n],['two letters are taken off once, not halved',n-2],['the tripling is used on an even count',3*n],['one is added before halving',n/2+1]]); },
  ln:(x,p,r)=>qs(x)+' is '+(wh(x)%2?'odd: (3 × '+qs(x)+' + 1) ÷ 2':'even: '+qs(x)+' ÷ 2')+' = '+r});
/* domino: a over baa leaves the top 2 letters short, bba over bb puts it 1 ahead, so a match takes two of the third for each first */
nl('41·logic2.level',{cite:'the domino technique',mk:()=>({}),
  say:(p,x,nm)=>'a row of the dominoes a over baa, ab over aa and bba over bb uses '+nm+' of the first kind; give how many of the third kind it needs for its top and bottom to be of equal length',
  f:x=>{ const n=wh(x); return n!==null&&n>=1&&n<=499?Q(2*n):null; },
  w:x=>{ const n=wh(x); return n===null?[]:W_r41logic2(Q(2*n),[['one of each is taken to level it',n],['the bottom’s three letters are counted, not the two it is ahead',3*n],['the first kind is taken to be ahead and the third short, turned round',n%2===0?n/2:null],['the second kind is counted in as well',n+1]]); },
  ln:(x,p,r)=>'top short by 2 a first domino, ahead by 1 a third: 2 × '+qs(x)+' = '+r});
sd('41·logic2.counts','41·logic2','counts of balls, beads and letters',()=>pick([pick([2,3,4,5,6,7,8,9,10,12]),pick([3,5,7,9,11,13,27]),pick([1,2,3,4])]));
