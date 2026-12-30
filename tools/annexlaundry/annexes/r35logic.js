/* 35·logic Where Does a Paradox Break? (sets and relations, rung 35). Techniques: self-count, short-name, hotel, pair-it-out,
   name-the-variable, thin-region.
   No amount with a unit on the page, so no stations and no sources: number links only, on what the page counts.
   Numbers from the page: the diagonal digit 5 unless the listed digit is 5, then 4; 1 + 2 + … + 2^(k−1) = 2^k − 1 strings of fewer
   than k bits; guest j of coach i to room (i + j)(i + j + 1)/2 + j, old guests as coach 0; ten balls in and one out, 9n after step n,
   ball k out at step k; the ratio of water to squash even from 1 to 3 gives 1/2, even in squash to water 3/4; on a meridian by thin
   wedges the density goes with cos of the latitude, so the chance within 30° of the equator is sin 30° = 1/2 (by bands, 30/90 = 1/3).
   The top of the water ratio (3 on the page) is the number in hand in the two name-the-variable links.
   The thin-region link takes the even bands; the wedges' answer, sin α, is exact only at 30°, so it stands as a slip there, not a link. */
//@nl
const W_r35logic=(r,c)=>{ const o=[]; for(const [why,v] of c){ if(!v||!(v.p>0)||!(v.q>=1)||v.q>12||v.p>999||(r&&qe(v,r))||o.some(z=>qe(z[1],v))) continue; o.push([why,v]); } return o.slice(0,3); };
const G_r35logic=v=>v&&v.p>0&&v.q>=1&&v.q<=12&&v.p<=999?v:null;
const T_r35logic=n=>n*(n+1)/2;
/* self-count: the diagonal real's digit, 5 unless the listed real's digit is 5, then 4 */
nl('35·logic.diag',{cite:'the self-count technique',mk:()=>({}),
  say:(p,x,nm)=>'a list of reals is run down its diagonal, and one listed real has the digit '+nm+' in its own diagonal place; the new real d takes the digit 5 there unless that digit is 5, then 4: give d’s digit in that place',
  f:x=>{ const n=wh(x); return n&&n>=1&&n<=9?Q(n===5?4:5):null; },
  w:x=>{ const n=wh(x); return W_r35logic(Q(n===5?4:5),[['the listed digit is copied, so d agrees with the list there',Q(n)],['the rule is read the wrong way round',Q(n===5?5:4)],['one is added to the listed digit',Q(n%9+1)],['the digit is taken from the next real down the list, which the diagonal does not do',Q(n===4?5:4)]]); },
  ln:(x,p,r)=>'the listed digit is '+qs(x)+(wh(x)===5?', which is 5, so d takes 4':', not 5, so d takes 5')+': '+r});
/* short-name: strings of fewer than k bits, 1 + 2 + … + 2^(k−1) = 2^k − 1 */
nl('35·logic.strings',{cite:'the short-name technique',mk:()=>({}),
  say:(p,x,nm)=>'descriptions are written as strings of bits, and k is '+nm+'; give how many strings have fewer than k bits, the empty string counted, 1 + 2 + … + 2 to the power k − 1',
  f:x=>{ const k=wh(x); return k&&k>=2&&k<=9?Q(Math.pow(2,k)-1):null; },
  w:x=>{ const k=wh(x); return W_r35logic(Q(Math.pow(2,k)-1),[['the strings of exactly k bits are counted',Q(Math.pow(2,k))],['only the longest strings, of k − 1 bits, are counted',Q(Math.pow(2,k-1))],['strings of k bits are let in too',Q(Math.pow(2,k+1)-1)],['each length is taken to give two strings',Q(2*k)]]); },
  ln:(x,p,r)=>'1 + 2 + … + 2^('+qs(x)+' − 1) = 2^'+qs(x)+' − 1 = '+r});
/* hotel: guest j of coach i to room (i + j)(i + j + 1)/2 + j */
nl('35·logic.hotel',{cite:'the hotel technique',mk:()=>({j:pick([0,1,2,3,4,5])}),
  say:(p,x,nm)=>'a full hotel takes endlessly many coaches, the old guests counted as coach 0, and guest j of coach i goes to room (i + j)(i + j + 1)/2 + j; give the room of guest '+p.j+' of coach '+nm,
  f:(x,p)=>{ const i=wh(x); return i&&i>=1?G_r35logic(Q(T_r35logic(i+p.j)+p.j)):null; },
  w:(x,p)=>{ const i=wh(x), s=i+p.j; return W_r35logic(Q(T_r35logic(s)+p.j),[['the + j is left off',Q(T_r35logic(s))],['the coach and the guest are swapped',Q(T_r35logic(s)+i)],['the halving is forgotten',Q(s*(s+1)+p.j)],['the triangle is counted up to i + j − 1',Q(s*(s-1)/2+p.j)]]); },
  ln:(x,p,r)=>'('+qs(x)+' + '+p.j+')('+qs(x)+' + '+p.j+' + 1)/2 + '+p.j+' = '+r});
/* pair-it-out: ten balls in and one out at each step, 9n after step n */
nl('35·logic.urn',{cite:'the pair-it-out technique',mk:()=>({}),
  say:(p,x,nm)=>'an urn gets ten numbered balls and loses one at each step; give how many balls it holds after step '+nm,
  f:x=>{ const n=wh(x); return n>0&&n<=111?Q(9*n):null; },
  w:x=>{ const n=wh(x); return W_r35logic(Q(9*n),[['the ball taken out is forgotten',Q(10*n)],['only the balls taken out are counted',Q(n)],['the ball taken out is added',Q(11*n)]]); },
  ln:(x,p,r)=>'ten in and one out a step: 9 · '+qs(x)+' = '+r});
/* pair-it-out, followed ball by ball: with ball k out at step k, the lowest ball left after step n is n + 1 */
nl('35·logic.lowest',{cite:'the pair-it-out technique',mk:()=>({}),
  say:(p,x,nm)=>'at step n an urn gets balls 10n − 9 to 10n and loses ball n; follow each ball and give the lowest-numbered ball still in after step '+nm,
  f:x=>{ const n=wh(x); return n&&n>=2&&n<=99?Q(n+1):null; },
  w:x=>{ const n=wh(x); return W_r35logic(Q(n+1),[['the ball just taken out is given',Q(n)],['the first ball put in at this step is given',Q(10*n-9)],['ball 1 is taken to be still in',Q(1)],['the highest ball is given',Q(10*n)]]); },
  ln:(x,p,r)=>'balls 1 to '+qs(x)+' are out, so the lowest left is '+qs(x)+' + 1 = '+r});
/* name-the-variable: the ratio of water to squash even from 1 to m, the chance it is at most 2 */
nl('35·logic.evenx',{cite:'the name-the-variable technique',mk:()=>({}),
  say:(p,x,nm)=>'a mix holds at least as much water as squash and at most '+nm+' times as much, and the ratio of water to squash is taken as equally likely anywhere in that range; give the chance there is at most twice as much water',
  f:x=>{ const m=wh(x); return m&&m>=3&&m<=13?G_r35logic(Q(1,m-1)):null; },
  w:x=>{ const m=wh(x); return W_r35logic(Q(1,m-1),[['the range is taken from 0, not from 1',Q(2,m)],['the chance of more than twice is given',Q(m-2,m-1)],['evenness is taken in squash to water instead',Q(m,2*(m-1))],['the range is taken as m long',Q(1,m)]]); },
  ln:(x,p,r)=>'even in the ratio on [1, '+qs(x)+']: (2 − 1)/('+qs(x)+' − 1) = '+r});
/* name-the-variable: the same event, even in squash to water on [1/m, 1] */
nl('35·logic.eveny',{cite:'the name-the-variable technique',mk:()=>({}),
  say:(p,x,nm)=>'a mix holds at least as much water as squash and at most '+nm+' times as much, and this time the ratio of squash to water is taken as equally likely over its range; give the chance there is at most twice as much water as squash',
  f:x=>{ const m=wh(x); return m&&m>=3&&m<=13?G_r35logic(Q(m,2*(m-1))):null; },
  w:x=>{ const m=wh(x); return W_r35logic(Q(m,2*(m-1)),[['evenness is kept in water to squash, as if it carried over',Q(1,m-1)],['the squash-to-water range is taken from 0 to 1',Q(1,2)],['the chance of the other side is given',Q(m-2,2*(m-1))]]); },
  ln:(x,p,r)=>'even in y = 1/x on [1/'+qs(x)+', 1]: P(y ≥ 1/2) = (1 − 1/2)/(1 − 1/'+qs(x)+') = '+r});
/* thin-region: turned so the circle lies on the equator and shrunk by bands of even width, the chance is even: α/90 */
nl('35·logic.band',{cite:'the thin-region technique',mk:()=>({}),
  say:(p,x,nm)=>'a point is picked evenly over a globe, given that it lies on a great circle through the poles, the circle taken as the limit of bands of even width round it; give the chance it lies within '+nm+' degrees of latitude of the equator',
  f:x=>{ const a=wh(x); return a>0&&a<90?G_r35logic(Q(a,90)):null; },
  w:x=>{ const a=wh(x); return W_r35logic(Q(a,90),[['one side of the equator only is counted',Q(a,180)],['the share of the whole circle by angle is taken, both ways round',Q(a,360)],['thin wedges are used, as if the way of shrinking did not matter',a===30?Q(1,2):null],['the band is taken twice as wide',Q(2*a,90)]]); },
  ln:(x,p,r)=>'even along the circle: 2 · '+qs(x)+'° of 180° = '+r});
sd('35·logic.counts','35·logic','counts, steps and ratios',()=>pick([2,3,4,5,6,7,8,9,10,12,13,20,30,30,30,45]));
