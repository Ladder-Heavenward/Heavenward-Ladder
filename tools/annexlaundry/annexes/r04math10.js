/* 4·math10 Where Does a Number Game End Up? (puzzles, rung 4: whole numbers only). Techniques: finite-check, bound, shrink-or-grow,
   remainder-loop, ring, staircase, self-count, two-runner. Numbers only from the page: arrange and take away on three digits (settles on
   495; 0s kept in front); squares of digits (7 → 49 → 97 …, a loop through 4), each digit giving at most 81, so a number of d digits
   gives at most 81 · d; digits multiplied (679 → 378 → 168 → 48 → 32 → 6); long division by 7, remainders 1 to 6 (10 = 7 · 1 + 3);
   four numbers on a ring, all 0 once 2 to the power k passes the biggest, after 4 · k rounds; a staircase of k piles holds
   0 + 1 + … + k cards; a full-alphabet sentence needs at least 26 letters (one of 29 is 3 over); two runners, lead-in and loop
   (from 2: lead-in 1, loop of 8, they meet after 8 turns). No units on the page: number links only.
   No link: the finite-check technique lists states and runs the rule on each, a search, not one step on a number; the self-count run
   turns a count into words, which is spelling, not arithmetic (the full-alphabet tally is linked instead). */
//@nl
const W_r04math10=(r,c)=>{ const o=[]; for(const [why,v] of c){ if(typeof v!=='number'||!Number.isInteger(v)||v<1||v>999||v===r||o.some(z=>z[1].p===v)) continue; o.push([why,Q(v)]); } return o.slice(0,3); };
const DG_r04math10=n=>String(n).split('').map(Number);
/* arrange and take away, three digits kept, 0s in front */
const KP_r04math10=n=>{ const d=String(n).padStart(3,'0').split('').map(Number).sort((a,b)=>b-a); return +d.join('')-+d.slice().reverse().join(''); };
nl('4·math10.arrange',{cite:'the finite-check technique',mk:()=>({}),
  say:(p,x,nm)=>'write the digits of '+nm+', a three-digit number, from biggest to smallest and from smallest to biggest, keeping 0s in front, and take the smaller from the bigger: give the answer, one round of the rule that settles on 495',
  f:x=>{ const n=wh(x); if(n===null||n<100||n>999) return null; const r=KP_r04math10(n); return r>0&&r!==n?Q(r):null; },
  w:x=>{ const n=wh(x); if(n===null||n<100) return []; const d=DG_r04math10(n), s=d.slice().sort((a,b)=>b-a), big=+s.join(''), nz=s.filter(v=>v>0).sort((a,b)=>a-b), z=s.length-nz.length, low0=z&&nz.length?+([nz[0]].concat(Array(z).fill(0),nz.slice(1)).join('')):null, rev=+d.slice().reverse().join('');
    return W_r04math10(KP_r04math10(n),[['the smallest arrangement is written without a 0 in front, so a later digit is put first',low0===null?null:big-low0],['the number less its digits turned round is taken, not the two sorted arrangements',Math.abs(n-rev)],['the two arrangements are added, not taken one from the other',big+ +s.slice().reverse().join('')],['the biggest arrangement is given and nothing taken away',big],['the smallest arrangement is given and nothing taken away',+s.slice().reverse().join('')],['the rule is run one round further',KP_r04math10(KP_r04math10(n))],['the digits are taken away place by place without borrowing',+s.map((v,i)=>Math.abs(v-s[s.length-1-i])).join('')]]); },
  ln:(x,p,r)=>{ const s=String(wh(x)).split('').sort((a,b)=>b-a).join(''); return s+' − '+s.split('').reverse().join('')+' = '+r; }});
/* squares of digits added: one round of the run that reaches 1 or the loop through 4 */
nl('4·math10.squares',{cite:'the bound technique',mk:()=>({}),
  say:(p,x,nm)=>'square each digit of '+nm+' and add the squares: give the answer, one round of the squares-of-digits rule',
  f:x=>{ const n=wh(x); return n!==null&&n>=2&&n<=999?Q(DG_r04math10(n).reduce((a,d)=>a+d*d,0)):null; },
  w:x=>{ const n=wh(x); if(n===null) return []; const d=DG_r04math10(n), s=d.reduce((a,v)=>a+v,0); return W_r04math10(d.reduce((a,v)=>a+v*v,0),[['the digits are added and not squared',s],['each digit is doubled, not squared',2*s],['the digits are added first and the sum squared',s*s],['each digit is cubed',d.reduce((a,v)=>a+v*v*v,0)],['the last digit is left out',d.slice(0,-1).reduce((a,v)=>a+v*v,0)],['the digits are multiplied, not squared and added',d.reduce((a,v)=>a*v,1)],['the number itself is added to the squares',d.reduce((a,v)=>a+v*v,0)+n],['each digit is multiplied by 10, not by itself',10*s]]); },
  ln:(x,p,r)=>DG_r04math10(wh(x)).map(d=>d+'²').join(' + ')+' = '+r});
/* bound: a number of d digits gives at most 81 · d */
nl('4·math10.bound',{cite:'the bound technique',mk:()=>({}),
  say:(p,x,nm)=>'a number has '+nm+' digits, and the squares-of-digits rule is run on it; each digit gives at most 9 · 9: give the biggest answer the rule can give',
  f:x=>{ const n=wh(x); return n!==null&&n>=1&&n<=12?Q(81*n):null; },
  w:x=>{ const n=wh(x); return W_r04math10(81*n,[['each digit is taken to give at most 9, not its square',9*n],['only one digit is counted',81],['each digit is taken to give at most 9 doubled',18*n],['the 81 is added to the count of digits, not multiplied',81+n]]); },
  ln:(x,p,r)=>'81 · '+qs(x)+' = '+r});
/* shrink-or-grow: digits multiplied, the falling rule of staying power */
nl('4·math10.multiply',{cite:'the shrink-or-grow technique',mk:()=>({}),
  say:(p,x,nm)=>'multiply together the digits of '+nm+', a number of two or more digits, none of them 0: give the answer, one round of the rule whose answer always falls',
  f:x=>{ const n=wh(x); if(n===null||n<11||n>999) return null; const d=DG_r04math10(n), r=d.reduce((a,v)=>a*v,1); return d.includes(0)||r<2?null:Q(r); },
  w:x=>{ const n=wh(x); if(n===null) return []; const d=DG_r04math10(n), r=d.reduce((a,v)=>a*v,1); return W_r04math10(r,[['the digits are added, not multiplied',d.reduce((a,v)=>a+v,0)],['the last digit is left out',d.slice(0,-1).reduce((a,v)=>a*v,1)],['the first digit is left out',d.slice(1).reduce((a,v)=>a*v,1)],['the answer is taken one round further',r>9?DG_r04math10(r).reduce((a,v)=>a*v,1):null],['the digits are squared and added, the other rule',d.reduce((a,v)=>a+v*v,0)],['the digits are added and the sum doubled',2*d.reduce((a,v)=>a+v,0)],['one is added to each digit before multiplying',d.reduce((a,v)=>a*(v+1),1)]]); },
  ln:(x,p,r)=>DG_r04math10(wh(x)).join(' · ')+' = '+r});
/* remainder-loop: long division by 7, the remainder times ten divided by 7 */
nl('4·math10.rem',{cite:'the remainder-loop technique',mk:()=>({}),
  say:(p,x,nm)=>'in a long division by 7 the remainder is '+nm+'; multiply it by ten and divide by 7: give the new remainder',
  f:x=>{ const n=wh(x); return n!==null&&n>=1&&n<=6?Q(10*n%7):null; },
  w:x=>{ const n=wh(x); return W_r04math10(10*n%7,[['the digit written is given, not the remainder',Math.floor(10*n/7)],['the remainder is taken by 10, not by 7',10*n%10||null],['the remainder is not multiplied by ten first',n],['one is simply added to the remainder',n+1],['the remainder is multiplied by ten but not divided',10*n],['the remainder is taken away from 7',7-10*n%7]]); },
  ln:(x,p,r)=>{ const n=wh(x); return 10*n+' = 7 · '+Math.floor(10*n/7)+' + '+r; }});
/* ring: all four numbers are 0 once 2 to the power k passes the biggest, after 4 · k rounds */
nl('4·math10.ring',{cite:'the ring technique',mk:()=>({}),
  say:(p,x,nm)=>'four numbers on a ring are replaced each round by the differences round the ring, and the biggest of them is '+nm+'; after 4 · k rounds all are multiples of 2 to the power k: give the rounds after which all are sure to be 0, with k the least for which 2 to the power k passes the biggest',
  f:x=>{ const n=wh(x); if(n===null||n<1||n>500) return null; let k=0; while(Math.pow(2,k)<=n) k++; return 4*k===n?null:Q(4*k); },
  w:x=>{ const n=wh(x); let k=0; while(Math.pow(2,k)<=n) k++; return W_r04math10(4*k,[['the k is given, not the rounds',k],['the power that reaches the biggest, not passes it, is used',4*(k-1)],['two rounds are counted for each halving, not four',2*k],['the biggest number itself is taken as the rounds',n],['one power too many is taken',4*(k+1)]]); },
  ln:(x,p,r)=>{ const n=wh(x); let k=0; while(Math.pow(2,k)<=n) k++; return '2 to the power '+k+' = '+Math.pow(2,k)+' > '+n+', so 4 · '+k+' = '+r; }});
/* staircase: a staircase of k piles holds 1 + 2 + … + k cards */
nl('4·math10.stair',{cite:'the staircase technique',mk:()=>({}),
  say:(p,x,nm)=>'a staircase of '+nm+' piles is the piles of that many cards, one fewer, and on down to 1, the piles that settle and stay: give how many cards it holds',
  f:x=>{ const k=wh(x); return k!==null&&k>=2&&k<=40?Q(k*(k+1)/2):null; },
  w:x=>{ const k=wh(x); return W_r04math10(k*(k+1)/2,[['the doubled sum is not halved',k*(k+1)],['every pile is taken to hold the biggest count',k*k],['the biggest pile is left out',k*(k-1)/2],['one pile too many is counted',(k+1)*(k+2)/2],['two cards are counted for each pile',2*k]]); },
  ln:(x,p,r)=>'1 + 2 + … + '+qs(x)+' = '+qs(x)+' · '+(wh(x)+1)+' ÷ 2 = '+r});
/* self-count: a full-alphabet sentence needs every letter at least once, 26 in all */
nl('4·math10.alphabet',{cite:'the self-count technique',mk:()=>({}),
  say:(p,x,nm)=>'a full-alphabet sentence has '+nm+' letters, and the tally needs each of the 26 letters at least once: give how many letters it has over the 26 the alphabet needs',
  f:x=>{ const n=wh(x); return n!==null&&n>=27&&n<=200?Q(n-26):null; },
  w:x=>{ const n=wh(x); return W_r04math10(n-26,[['the 26 is added, not taken away',n+26],['the letters of the alphabet are counted as 25',n-25],['the alphabet is taken as 24 letters',n-24],['the count of letters is given unchanged',n]]); },
  ln:(x,p,r)=>qs(x)+' − 26 = '+r});
/* two-runner: they first meet after the least multiple of the loop's length that is at least the lead-in */
nl('4·math10.runners',{cite:'the two-runner technique',mk:()=>({L:pick([3,4,5,6,8])}),
  say:(p,x,nm)=>'a run has a lead-in of '+nm+' steps and then a loop of '+p.L+' states; a slow runner takes one step a turn and a fast one two: give after how many turns they first meet, the least number of turns that is a whole count of trips round the loop and not less than the lead-in',
  f:(x,p)=>{ const m=wh(x); if(m===null||m<1||m>300||m%p.L===0) return null; return Q(Math.ceil(m/p.L)*p.L); },
  w:(x,p)=>{ const m=wh(x), r=Math.ceil(m/p.L)*p.L; return W_r04math10(r,[['the lead-in is added to the loop',m+p.L],['the lead-in is given, as if they met where the loop starts',m],['one trip too many is counted',r+p.L],['one trip round the loop is taken whatever the lead-in',p.L],['the fast runner is taken to need two trips round the loop',2*p.L]]); },
  ln:(x,p,r)=>'least multiple of '+p.L+' not less than '+qs(x)+' = '+r});
sd('4·math10.counts','4·math10','numbers the games are run on',()=>pick([pick([352,495,679,301,824,153,370]),pick([2,4,7,13,16,37,58,89]),pick([1,2,3,4,5,6]),pick([6,8,29,35])]));
