/* 4·crypt2 Can a Message Hide Behind Ordinary Words? (cryptography, rung 4: whole numbers, remainders, choosing and bits of rung 4).
   Techniques: two-book, mixed-table, shared-book, additive, stacking, spare-word, place-rule, hole-card, two-face. No amount with a
   unit on the page, so no stations and no sources: number links only, on the counts the page works with. Numbers from the page: a
   book of n words scrambled in n! ways; a common word one group, a rare name one group a letter; no-carry sums keeping the last digit
   of each (41526 ⊕ 70394 = 11810, groups of five digits; here of three, as a case, to keep the numbers small); stacked groups taken
   one from the other (11810 ⊖ 00401 = 11419); 12 e’s on three code words, 4 each; a grid of 20 places with 5 holes, the ways of
   choosing; five letters of cover for each secret letter, 2⁵ = 32.
   No link: the shared-book technique sends a word as page, line and place, three numerals that name it and are not worked on; the
   place-rule technique picks one letter a word, so its count of letters is the count of words, nothing to work. */
//@nl
const W3_r04crypt2=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isInteger(v)&&v>=0?Q(v):null):v; if(!q||q.q!==1||q.p>999||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
const D3_r04crypt2=n=>String(n).padStart(3,'0').split('').map(Number);
const ADD_r04crypt2=(a,b)=>{ const x=D3_r04crypt2(a), y=D3_r04crypt2(b); return +x.map((d,i)=>(d+y[i])%10).join(''); };
const SUB_r04crypt2=(a,b)=>{ const x=D3_r04crypt2(a), y=D3_r04crypt2(b); return +x.map((d,i)=>(d-y[i]+10)%10).join(''); };
const P3_r04crypt2=n=>String(n).padStart(3,'0');
/* two-book: a book of n words with its groups handed out in scrambled order can be scrambled in n! ways */
nl('4·crypt2.books',{cite:'the two-book technique',mk:()=>({}),
  say:(p,x,nm)=>'a codebook of '+nm+' words hands out its groups in a scrambled order; give in how many orders the groups can be handed out',
  f:x=>{ const n=wh(x); if(n===null||n<3||n>6) return null; let f=1; for(let i=2;i<=n;i++) f*=i; return Q(f); },
  w:x=>{ const n=wh(x); let f=1; for(let i=2;i<=n;i++) f*=i; return W3_r04crypt2(Q(f),[['each word is taken to go in any place on its own, so the places are multiplied for every word',Math.pow(n,n)],['each word is taken to be in or out',Math.pow(2,n)],['only the first two places are counted',n*(n-1)],['the arrangements are taken as the words',n]]); },
  ln:(x,p,r)=>{ const n=wh(x), a=[]; for(let i=n;i>=1;i--) a.push(i); return a.join(' · ')+' = '+r; }});
/* mixed-table: a common word goes as one group, a rare name is spelled one group a letter */
nl('4·crypt2.mixed',{cite:'the mixed-table technique',mk:()=>({w:pick([3,4,5,6,8])}),
  say:(p,x,nm)=>'a message sent with a mixed table has '+p.w+' common words, each with its own group, and one rare name of '+nm+' letters, spelled out; give how many groups it takes',
  f:(x,p)=>{ const n=wh(x); return n!==null&&n>=2&&n<=40?Q(p.w+n):null; },
  w:(x,p)=>{ const n=wh(x); return W3_r04crypt2(Q(p.w+n),[['the name is taken to have a group of its own',p.w+1],['the common words are spelled out too, at about five letters each',5*p.w+n],['the common words are left out',n],['each word is taken to need a group for every letter of the name',p.w*n]]); },
  ln:(x,p,r)=>p.w+' + '+qs(x)+' = '+r});
/* additive: a group hidden by a no-carry sum with the additive, digit by digit, the last digit of each sum kept */
nl('4·crypt2.add',{cite:'the additive technique',mk:()=>({a:pick([703,394,815,268,947,526])}),
  say:(p,x,nm)=>'a code group, '+nm+', written with three digits and zeros in front if needed, is hidden by the additive '+p.a+', added digit by digit with only the last digit of each sum kept; give the group sent',
  f:(x,p)=>{ const g=wh(x); return g!==null&&g>0&&g<=999?Q(ADD_r04crypt2(g,p.a)):null; },
  w:(x,p)=>{ const g=wh(x); return W3_r04crypt2(Q(ADD_r04crypt2(g,p.a)),[['the digits are added with carrying, as in ordinary adding',(g+p.a)%1000],['the additive is taken away instead',SUB_r04crypt2(g,p.a)],['the group is taken away from the additive',SUB_r04crypt2(p.a,g)],['the sum is kept whole',g+p.a],['the additive is taken as the group sent',p.a],['the carry of each sum is kept, not its last digit',+D3_r04crypt2(g).map((d,i)=>Math.floor((d+D3_r04crypt2(p.a)[i])/10)).join('')]]); },
  ln:(x,p,r)=>P3_r04crypt2(wh(x))+' ⊕ '+P3_r04crypt2(p.a)+' = '+(P3_r04crypt2(r)!==String(r)?P3_r04crypt2(r)+', that is, ':'')+r});
/* stacking: two groups sent on the same additive, one taken from the other place by place, leave the difference of the code groups */
nl('4·crypt2.stack',{cite:'the stacking technique',mk:()=>({y:pick([401,123,258,640,317,72])}),
  say:(p,x,nm)=>'two messages were sent on the same stretch of additive; a group of the first was sent as '+nm+' and the group under it in the second as '+P3_r04crypt2(p.y)+', three digits each with zeros in front if needed; take the second from the first digit by digit, ten added first where the top digit is smaller, and give what is left',
  f:(x,p)=>{ const g=wh(x); return g!==null&&g>0&&g<=999&&g!==p.y?Q(SUB_r04crypt2(g,p.y)):null; },
  w:(x,p)=>{ const g=wh(x); return W3_r04crypt2(Q(SUB_r04crypt2(g,p.y)),[['the second is taken from the first with borrowing, as in ordinary taking away',g>p.y?g-p.y:null],['the first is taken from the second',SUB_r04crypt2(p.y,g)],['the two are added digit by digit',ADD_r04crypt2(g,p.y)],['the two are added with carrying',g+p.y],['the second group is taken as the difference',p.y],['the first group is taken as the difference',g],['the ten is not added, so the smaller digit is taken from the larger',+D3_r04crypt2(g).map((d,i)=>Math.abs(d-D3_r04crypt2(p.y)[i])).join('')]]); },
  ln:(x,p,r)=>P3_r04crypt2(wh(x))+' ⊖ '+P3_r04crypt2(p.y)+' = '+(P3_r04crypt2(r)!==String(r)?P3_r04crypt2(r)+', that is, ':'')+r});
/* spare-word: a letter's tally split over its code words used in turn; a remainder leaves some words one ahead */
nl('4·crypt2.spare',{cite:'the spare-word technique',mk:()=>({k:pick([2,3,4])}),
  say:(p,x,nm)=>'a letter turns up '+nm+' times in a message and is given '+p.k+' code words, used in turn; give how many times the most used of its code words is sent',
  f:(x,p)=>{ const n=wh(x); return n!==null&&n>p.k&&n<=999?Q(Math.ceil(n/p.k)):null; },
  w:(x,p)=>{ const n=wh(x); return W3_r04crypt2(Q(Math.ceil(n/p.k)),[['the remainder is dropped, so no word is one ahead',Math.floor(n/p.k)],['one code word is taken to carry every use',n],['the remainder is given',n%p.k],['the words are taken to share one use each too many',Math.ceil(n/p.k)+1],['the code words are taken away from the tally',n-p.k],['the tally is multiplied by the code words',n*p.k]]); },
  ln:(x,p,r)=>{ const n=wh(x); return qs(x)+' = '+p.k+' · '+Math.floor(n/p.k)+' + '+(n%p.k)+(n%p.k?', so the busiest word is sent '+Math.floor(n/p.k)+' + 1 = '+r:'; '+qs(x)+' ÷ '+p.k+' = '+r); }});
/* hole-card: the possible cards are the ways of choosing the holes from the writing places */
nl('4·crypt2.holes',{cite:'the hole-card technique',mk:()=>({k:pick([2,2,3])}),
  say:(p,x,nm)=>'a card is cut with '+p.k+' holes among '+nm+' writing places; give how many different cards there can be',
  f:(x,p)=>{ const n=wh(x); return n!==null&&n>p.k&&n<=(p.k===2?45:18)?Q(p.k===2?n*(n-1)/2:n*(n-1)*(n-2)/6):null; },
  w:(x,p)=>{ const n=wh(x), r=p.k===2?n*(n-1)/2:n*(n-1)*(n-2)/6; return W3_r04crypt2(Q(r),[['the order the holes are cut in is counted',p.k===2?n*(n-1):n*(n-1)*(n-2)],['the places are multiplied by the holes',n*p.k],['each place is taken as a hole or not, with no count of holes',Math.pow(2,n)],['one hole fewer is chosen',p.k===2?n:n*(n-1)/2],['the places and the holes are added',n+p.k]]); },
  ln:(x,p,r)=>{ const n=wh(x); return p.k===2?n+' · '+(n-1)+' ÷ 2 = '+r:n+' · '+(n-1)+' · '+(n-2)+' ÷ 6 = '+r; }});
/* two-face: each secret letter is five bits, one cover letter a bit */
nl('4·crypt2.face',{cite:'the two-face technique',mk:()=>({}),
  say:(p,x,nm)=>'a secret of '+nm+' letters is hidden in a cover text set in two typefaces, plain for 0 and bold for 1, each secret letter written in five bits; give the fewest letters the cover text needs',
  f:x=>{ const n=wh(x); return n!==null&&n>=2&&n<=199?Q(5*n):null; },
  w:x=>{ const n=wh(x); return W3_r04crypt2(Q(5*n),[['four bits are taken to be enough for a letter',4*n],['a cover letter is taken for each secret letter',n],['eight bits, a byte, are taken for each letter',8*n],['the five is added, not multiplied',n+5]]); },
  ln:(x,p,r)=>'5 · '+qs(x)+' = '+r});
sd('4·crypt2.counts','4·crypt2','counts of words, letters, places and groups',()=>pick([pick([3,4,5,6]),pick([9,12,20,26]),pick([7,8,10,15]),pick([526,118,401,810])]));
