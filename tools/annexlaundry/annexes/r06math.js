/* 6·math How Few Questions Find the Answer? (combinatorics, rung 6). Techniques: halving, place-card, pooled-test, divisor-pair,
   one-lie, worst-leftover, egg, star, runner-up, fixed-list, table-trial. Numbers only from the page: 1 to 1000 needs 10 questions,
   2⁹ = 512 < 1000 ≤ 1024; four place cards read 1 to 15, six read up to 63; 8 jars in 3 pooled tests, 1000 in 10; 100 lockers, the
   ten squares end open; 16 numbers with one lie need 7 questions (16 · 8 = 128 = 2⁷), a million 25; 16 codes, 1296 codes and five
   guesses; two eggs, 100 floors, 14 drops (14 · 15 ÷ 2 = 105, 13 · 14 ÷ 2 = 91); a party of six, at most 5 + 10 = 15 questions;
   8 players, 7 + 2 = 9 games, 1000 players 1008; four parcels, 4! = 24 orders against 2⁴ = 16, five compare-swaps; four-digit card
   numbers, 10⁴ against 2¹⁴, 14 questions. No amount with a unit, so number links only. Every technique linked. */
//@nl
const W3_r06math=(r,c)=>{ const o=[]; for(const [why,v0] of c){ const v=v0==null?null:typeof v0==='number'?(Number.isInteger(v0)?Q(v0):null):v0; if(!v||!(v.p>0)||v.p>999||v.q>12||(r&&qe(v,r))||o.some(z=>qe(z[1],v))) continue; o.push([why,v]); } return o.slice(0,3); };
/* g(x,p) gives [right, candidate slips] or null; the link is dealt only when three distinct slips survive */
const G_r06math=g=>({f:(x,p)=>{ const o=g(x,p); return o&&o[0].p<=999&&W3_r06math(o[0],o[1]).length===3?o[0]:null; },w:(x,p)=>{ const o=g(x,p); return o?W3_r06math(o[0],o[1]):[]; }});
const LK_r06math=(n,b)=>{ let k=0,t=1; while(t<n){ t*=b; k++; } return k; };
const SUP_r06math=k=>String(k).split('').map(d=>'⁰¹²³⁴⁵⁶⁷⁸⁹'[+d]).join('');
const P2_r06math=k=>'2'+SUP_r06math(k)+' = '+Math.pow(2,k);
/* halving: N cases need the least k with 2ᵏ at least N */
nl('6·math.halve',Object.assign({cite:'the halving technique',mk:()=>({}),
  say:(p,x,nm)=>'a secret is one of '+nm+' cases, and each question is answered yes or no; give the fewest questions that are always sure to find it',
  ln:(x,p,r)=>{ const k=+r; return P2_r06math(k-1)+' < '+qs(x)+' ≤ '+P2_r06math(k)+', so '+r; }},
  G_r06math(x=>{ const n=wh(x); if(!(n>=5&&n<=999)) return null; const k=LK_r06math(n,2);
    return [Q(k),[['the power of two just below the count is taken, so two cases share a pattern',k-1],['one more question is added to be sure',k+1],['each question is taken to rule out one case',n-1],['the cases are halved once and that is taken as the answer',n%2===0?n/2:null],['the cases are counted, not the questions',n]]]; })));
/* place-card: c cards read every number up to 2ᶜ − 1 */
nl('6·math.cards',Object.assign({cite:'the place-card technique',mk:()=>({}),
  say:(p,x,nm)=>'a set of place cards has one card for each place of a numeral in twos, '+nm+' cards in all; give the largest number the set can read',
  ln:(x,p,r)=>P2_r06math(wh(x))+', less 1 for the number on no card = '+r},
  G_r06math(x=>{ const c=wh(x); if(!(c>=2&&c<=9)) return null; const t=Math.pow(2,c);
    return [Q(t-1),[['zero, which shows on no card, is counted as a number read',t],['each card is taken to add two numbers',2*c],['the cards are squared, not two raised to their count',c*c],['the top-left number of the last card is taken as the largest',t/2]]]; })));
/* pooled-test: jar n goes into the tests for the 1s of its label in twos */
nl('6·math.mixes',Object.assign({cite:'the pooled-test technique',mk:()=>({}),
  say:(p,x,nm)=>'jars are labelled from 0 up, and pooled test k mixes every jar with a 1 in the place worth k of its label in twos; give how many of the tests the jar labelled '+nm+' goes into',
  ln:(x,p,r)=>qs(x)+' in twos is '+wh(x).toString(2)+', with '+r+(r==='1'?' one':' ones')},
  G_r06math(x=>{ const n=wh(x); if(!(n>=4&&n<=999)) return null; const b=n.toString(2), ones=b.split('').filter(d=>d==='1').length;
    return [Q(ones),[['every place of the numeral is counted, the 0s too',b.length],['the places with a 0 are counted',b.length-ones],['the label is taken as the count of tests',n],['the label is halved',n%2===0?n/2:null]]]; })));
/* divisor-pair: of lockers 1 to n, the squares end open */
nl('6·math.lockers',Object.assign({cite:'the divisor-pair technique',mk:()=>({}),
  say:(p,x,nm)=>'a hall has '+nm+' closed lockers, and pupil k changes every k-th locker, for every k up to the last locker; give how many lockers end open',
  ln:(x,p,r)=>{ const s=+r; return s+'² = '+s*s+' ≤ '+qs(x)+' < '+(s+1)*(s+1)+' = '+(s+1)+'², so the squares 1² to '+s+'²: '+r; }},
  G_r06math(x=>{ const n=wh(x); if(!(n>=10&&n<=999)) return null; let s=1; while((s+1)*(s+1)<=n) s++;
    return [Q(s),[['every second locker is taken to end open',n%2===0?n/2:null],['the square just past the count is counted too',s+1],['the lockers that end closed are counted',n-s],['locker 1, the square of 1, is forgotten',s-1]]]; })));
/* one-lie: N cases times k + 1 places for the lie must be at most 2ᵏ */
nl('6·math.lie',Object.assign({cite:'the one-lie technique',mk:()=>({}),
  say:(p,x,nm)=>'a secret is one of '+nm+' cases, asked about by yes-or-no questions, and one answer may be a lie, or none; give the fewest questions the count of answer patterns allows',
  ln:(x,p,r)=>{ const k=+r, n=wh(x); return qs(x)+' · '+k+' = '+n*k+' > '+P2_r06math(k-1)+'; '+qs(x)+' · '+(k+1)+' = '+n*(k+1)+' ≤ '+P2_r06math(k)+', so '+r; }},
  G_r06math(x=>{ const n=wh(x); if(!(n>=2&&n<=999)) return null; let k=1; while(n*(k+1)>Math.pow(2,k)) k++; const h=LK_r06math(n,2);
    return [Q(k),[['the lie is ignored, so only the halving count is taken',h],['one lie is taken to cost one extra question',h+1],['every question is asked three times and the majority taken',3*h],['every question is asked twice',2*h]]]; })));
/* worst-leftover: with r kinds of reply, k guesses tell apart at most rᵏ cases */
nl('6·math.replies',Object.assign({cite:'the worst-leftover technique',mk:()=>({r:pick([3,4,5,6])}),
  say:(p,x,nm)=>'each reply to a guess comes out in one of '+p.r+' kinds; give the most cases that a run of '+nm+' guesses can surely tell apart',
  ln:(x,p,r)=>p.r+SUP_r06math(wh(x))+' = '+r},
  G_r06math((x,p)=>{ const k=wh(x); if(!(k>=2&&k<=6)) return null; const v=Math.pow(p.r,k);
    return [Q(v),[['the kinds of reply are multiplied by the guesses',p.r*k],['the power is turned round',Math.pow(k,p.r)],['the first guess is not counted',Math.pow(p.r,k-1)],['each reply is taken as a plain yes or no',Math.pow(2,k)]]]; })));
/* egg: two eggs and d drops reach d + (d − 1) + … + 1 floors */
nl('6·math.eggs',Object.assign({cite:'the egg technique',mk:()=>({}),
  say:(p,x,nm)=>'two eggs may be dropped from a tower, and each drop that misses lets the next start one floor less higher up; give the most floors a plan of '+nm+' drops surely covers',
  ln:(x,p,r)=>{ const d=wh(x); return d+' + '+(d-1)+' + … + 1 = '+d+' · '+(d+1)+' ÷ 2 = '+r; }},
  G_r06math(x=>{ const d=wh(x); if(!(d>=3&&d<=44)) return null;
    return [Q(d*(d+1)/2),[['the drops are squared',d*d],['the sum stops one short, at 2',d*(d-1)/2],['the second egg is not used, so one floor a drop',d],['the eggs are taken to be as many as the drops',Math.pow(2,d)-1]]]; })));
/* egg: the fewest drops with two eggs for F floors, the least d with d(d + 1)/2 at least F */
nl('6·math.drops',Object.assign({cite:'the egg technique',mk:()=>({}),
  say:(p,x,nm)=>'two eggs and a tower of '+nm+' floors are to show the lowest floor from which an egg breaks; give the fewest drops that surely find it',
  ln:(x,p,r)=>{ const d=+r; return (d-1)+' · '+d+' ÷ 2 = '+(d-1)*d/2+' < '+qs(x)+' ≤ '+d+' · '+(d+1)+' ÷ 2 = '+d*(d+1)/2+', so '+r; }},
  G_r06math(x=>{ const F=wh(x); if(!(F>=10&&F<=999)) return null; let d=1; while(d*(d+1)/2<F) d++;
    return [Q(d),[['the halving count is used, as if eggs never ran out',LK_r06math(F+1,2)],['the sum is taken one drop short',d-1],['the first egg goes every tenth floor',F%10===0?F/10+9:null],['one drop more is added to be safe',d+1]]]; })));
/* star: n − 1 questions leave one candidate, at most 2(n − 1) more check it */
nl('6·math.star',Object.assign({cite:'the star technique',mk:()=>({}),
  say:(p,x,nm)=>'a party has '+nm+' guests, and a star is someone everyone knows who knows nobody; give the most questions of the form “do you know them?” needed to find the star or show there is none',
  ln:(x,p,r)=>{ const n=wh(x); return (n-1)+' to leave one candidate + 2 · '+(n-1)+' to check = '+r; }},
  G_r06math(x=>{ const n=wh(x); if(!(n>=3&&n<=300)) return null;
    return [Q(3*(n-1)),[['every guest is asked about every other',n*(n-1)],['the last candidate is not checked',n-1],['the check is counted once, not both ways',2*(n-1)],['one question is counted for each guest, three times',3*n]]]; })));
/* runner-up: n − 1 games, then at most k − 1 among those the winner beat */
nl('6·math.second',Object.assign({cite:'the runner-up technique',mk:()=>({}),
  say:(p,x,nm)=>'a knockout of '+nm+' players finds the best; give the most games in all that find the best and the second best',
  ln:(x,p,r)=>{ const n=wh(x), k=LK_r06math(n,2); return (n-1)+' + ('+k+' − 1) = '+r; }},
  G_r06math(x=>{ const n=wh(x); if(!(n>=5&&n<=990)) return null; const k=LK_r06math(n,2);
    return [Q(n-1+k-1),[['a second knockout of the rest is run',2*n-3],['the first knockout is taken to find both',n-1],['all '+k+' the winner beat play one game each',n-1+k],['the second knockout is of half the players',n-1+Math.floor(n/2)-1]]]; })));
/* fixed-list: n! orders need at least the least c with 2ᶜ at least n! */
nl('6·math.sortnet',Object.assign({cite:'the fixed-list technique',mk:()=>({}),
  say:(p,x,nm)=>'a fixed list of compare-swaps is to sort every order of '+nm+' items; give the fewest compare-swaps that counting orders against outcome patterns allows',
  ln:(x,p,r)=>{ const n=wh(x); let f=1; for(let i=2;i<=n;i++) f*=i; const c=+r; return qs(x)+'! = '+f+': '+P2_r06math(c-1)+' < '+f+' ≤ '+P2_r06math(c)+', so '+r; }},
  G_r06math(x=>{ const n=wh(x); if(!(n>=3&&n<=7)) return null; let f=1; for(let i=2;i<=n;i++) f*=i; const c=LK_r06math(f,2);
    return [Q(c),[['the orders are given, not the comparisons',f],['the power of two just below the orders is taken',c-1],['every pair is compared once',n*(n-1)/2],['one compare-swap is taken for each item but one',n-1],['one more is added to be safe',c+1]]]; })));
/* table-trial: d decimal digits make 10ᵈ secrets, so at least the least k with 2ᵏ past that */
nl('6·math.pin',Object.assign({cite:'the table-trial technique',mk:()=>({}),
  say:(p,x,nm)=>'a secret number has '+nm+' decimal digits, and a checker only says yes or no; give the fewest questions that any method of finding it can need, by the count of patterns',
  ln:(x,p,r)=>{ const d=wh(x), k=+r; return d<=4?'10'+SUP_r06math(d)+' = '+Math.pow(10,d)+'; '+P2_r06math(k-1)+' < '+Math.pow(10,d)+' < '+P2_r06math(k)+', so '+r:'10'+SUP_r06math(d)+' lies between 2'+SUP_r06math(k-1)+' and 2'+SUP_r06math(k)+', so '+r; }},
  G_r06math(x=>{ const d=wh(x); if(!(d>=2&&d<=12)) return null; const k=Math.ceil(d*Math.log(10)/Math.log(2)-1e-9);
    return [Q(k),[['each digit is found on its own in four questions',4*d],['each digit is taken to need three questions',3*d],['the power of two just below the count is taken',k-1],['ten tables a digit are counted',10*d]]]; })));
sd('6·math.counts','6·math','cases, cards, players and floors',()=>pick([pick([1000,100,15,16,8,63,512]),pick([4,6,5,7,3]),pick([8,6,14,100,1000,10,13])]));
