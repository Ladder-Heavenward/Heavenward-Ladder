/* 5·math6 How Do Lightning Calculators Do It? (arithmetic, rung 5). Techniques: square-ending-in-five, near-a-hundred, neighbour,
   nines, short-division, one-row, last-digit, place-value, guessed-centre, digit-rule. Numbers only from the page: 35² = 100 · 3 · 4
   + 25; 97 · 96 = 100 · 93 + 12; 11 · 352 = 3872, 11 · 78 = 858; 532 − 274 by 532 + 725 + 1 − 1000; 4375 ÷ 7 = 625 carrying 1 and 3;
   2, 3, −5 run with 1 leaves 0; 157464: 125 ≤ 157 < 216, so the tens digit is 5; 732 − 237 = 495 = 99 · 4, 495 + 594 = 1089; five
   bags of flour 497, 502, 499, 505, 501 grams, centre 500, differences add to 4, mean 500 + 4/5; larger-of adding, 8 on 169 is 168.
   Number links on the page’s numbers; one station on the flour bags’ grams, the only measured amount (the trays and coins are prices).
   Every technique linked. */
//@nl
const W_r05math6=(r,c)=>{ const R=typeof r==='number'?Q(r):r, o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isInteger(v)&&v>0&&v<=999?Q(v):null):v; if(!q||!(q.p>0)||q.p>999||q.q>12||(R&&qe(q,R))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
const DG_r05math6=n=>String(n).split('').map(Number);
/* square-ending-in-five: (10a + 5)² is a(a + 1) hundreds, then 25 */
nl('5·math6.five',{cite:'the square-ending-in-five technique',mk:()=>({}),
  say:(p,x,nm)=>'a number is ten times '+nm+', plus five; give the hundreds of its square, the part written before the 25',
  f:x=>{ const a=wh(x); return a!==null&&a>=1&&a<=30?Q(a*(a+1)):null; },
  w:x=>{ const a=wh(x); return W_r05math6(a*(a+1),[['the tens digit is squared, not times one more',a*a],['one is added after squaring',a*a+1],['one more is squared',(a+1)*(a+1)],['the tens digit is doubled and one added',2*a+1]]); },
  ln:(x,p,r)=>qs(x)+' · '+(wh(x)+1)+' = '+r});
/* near-a-hundred: (100 − x)(100 − y) is 100 · (100 − x − y) + xy; the hundreds part */
nl('5·math6.near',{cite:'the near-a-hundred technique',mk:()=>({y:pick([1,2,3,4,5,6,7,8,9])}),
  say:(p,x,nm)=>'one number is '+nm+' short of a hundred and the other is '+p.y+' short; give the hundreds of their product, the part before the product of the shortfalls',
  f:(x,p)=>{ const a=wh(x); return a!==null&&a>=1&&a<=40?Q(100-a-p.y):null; },
  w:(x,p)=>{ const a=wh(x); return W_r05math6(100-a-p.y,[['only one shortfall is taken off',100-a],['the shortfalls are multiplied and taken off',100-a*p.y],['the shortfalls are added to the hundred',100+a+p.y],['the product of the shortfalls is given',a*p.y]]); },
  ln:(x,p,r)=>'100 − '+qs(x)+' − '+p.y+' = '+r});
/* neighbour: eleven times a number is ten times it plus it, each digit plus its right-hand neighbour, carried */
nl('5·math6.eleven',{cite:'the neighbour technique',mk:()=>({}),
  say:(p,x,nm)=>'multiply '+nm+' by eleven, adding each digit to its right-hand neighbour and carrying as in column adding; give the product',
  f:x=>{ const n=wh(x); return n!==null&&n>=12&&n<=90?Q(11*n):null; },
  w:x=>{ const n=wh(x), a=Math.floor(n/10), b=n%10; return W_r05math6(11*n,[['the number itself is not added, only moved one place',10*n],['the sum in the middle is written without its carry',100*a+10*((a+b)%10)+b],['the number is added to itself without the shift',2*n],['the carry goes into the units, not the hundreds',100*a+10*((a+b)%10)+b+Math.floor((a+b)/10)],['the twelve rule is used, each digit doubled',12*n]]); },
  ln:(x,p,r)=>{ const n=wh(x), a=Math.floor(n/10), b=n%10; return 'places: '+a+', '+a+' + '+b+', '+b+' = '+r; }});
/* nines: the nines partner of a three-digit number is 999 less it */
nl('5·math6.nines',{cite:'the nines technique',mk:()=>({}),
  say:(p,x,nm)=>'an adding till takes away '+nm+' by adding its nines partner, three digits wide; give the nines partner',
  f:x=>{ const n=wh(x); return n!==null&&n>=100&&n<=998?Q(999-n):null; },
  w:x=>{ const n=wh(x); return W_r05math6(999-n,[['each digit is taken from ten, not nine',+DG_r05math6(n).map(d=>(10-d)%10).join('')],['the one is added already, taken from a thousand',1000-n],['only the last digit is turned',n-n%10+(9-n%10)],['the digits are turned round',+String(n).split('').reverse().join('')]]); },
  ln:(x,p,r)=>'999 − '+qs(x)+' = '+r});
/* short-division: divide by one digit from the left, carrying each remainder in front of the next digit */
const SD_r05math6=(n,d,mode)=>{ let r=0, out=''; for(const c of DG_r05math6(n)){ const cur=mode===1?c:mode===2?r+c:10*r+c; out+=Math.floor(cur/d); r=cur%d; } return +out; };
const SW_r05math6=(n,d)=>{ const p={d}; return W_r05math6(n/p.d,[['the remainders are dropped, not carried',SD_r05math6(n,p.d,1)],['each remainder is added to the next digit, not put in front of it',SD_r05math6(n,p.d,2)],['the number is multiplied, not divided',n*p.d],['the row stops one place early, so the last quotient digit is lost',Math.floor(n/p.d/10)],['the divisor is taken one more',n%(p.d+1)===0?n/(p.d+1):null],['the divisor is taken one less',n%(p.d-1)===0?n/(p.d-1):null],['the last remainder is counted as one more in the quotient',n/p.d+1]]);; };
nl('5·math6.short',{cite:'the short-division technique',mk:()=>({d:pick([3,4,6,7,8,9])}),
  say:(p,x,nm)=>'divide '+nm+' by '+p.d+' in one row, from the left, carrying each remainder in front of the next digit; give the quotient',
  f:(x,p)=>{ const n=wh(x); return n!==null&&n>=12&&n<=999&&n%p.d===0&&n>p.d&&SW_r05math6(n,p.d).length>=3?Q(n/p.d):null; },
  w:(x,p)=>SW_r05math6(wh(x),p.d),
  ln:(x,p,r)=>qs(x)+' ÷ '+p.d+', carrying remainders = '+r});
/* one-row: divide a row p, q, s by x − a: bring p down, then multiply by a and add at each place; the last is what is left */
nl('5·math6.onerow',{cite:'the one-row technique',mk:()=>pick([{c:[1,2,3]},{c:[2,3,1]},{c:[1,0,4]},{c:[2,1,5]},{c:[1,3,2]}]),
  say:(p,x,nm)=>'the numbers '+p.c.join(', ')+' of a sum of powers of x, highest first, are run in one row to divide by x less '+nm+'; give what is left over',
  f:(x,p)=>{ const a=wh(x); if(a===null||a<2||a>9) return null; const b=p.c[1]+a*p.c[0]; return Q(p.c[2]+a*b); },
  w:(x,p)=>{ const a=wh(x), b=p.c[1]+a*p.c[0]; return W_r05math6(p.c[2]+a*b,[['the row stops one place early',b],['each place is multiplied by a without the result carried along',p.c[2]+a*p.c[1]],['the last number is added without multiplying',p.c[2]+b],['the first number is not brought down but multiplied first',p.c[2]+a*(p.c[1]+a*a*p.c[0])]]); },
  ln:(x,p,r)=>{ const a=wh(x), b=p.c[1]+a*p.c[0]; return p.c[0]+'; '+p.c[0]+' · '+a+' + '+p.c[1]+' = '+b+'; '+b+' · '+a+' + '+p.c[2]+' = '+r; }});
/* last-digit: the thousands of an exact cube lie between the cubes of two digits; the lower names the tens digit */
nl('5·math6.cube',{cite:'the last-digit technique',mk:()=>({}),
  say:(p,x,nm)=>'the exact cube of a two-digit number has '+nm+' whole thousands; give the tens digit of the number, the digit whose cube is at most the thousands and one more is above',
  f:x=>{ const t=wh(x); if(t===null||t<8||t>999) return null; let a=1; while((a+1)*(a+1)*(a+1)<=t) a++; return Q(a); },
  w:x=>{ const t=wh(x); let a=1; while((a+1)*(a+1)*(a+1)<=t) a++; let s=1; while((s+1)*(s+1)<=t) s++; return W_r05math6(a,[['the digit whose cube is above is taken',a+1],['a square, not a cube, is fitted under the thousands',s],['the digit below is taken',a-1],['the thousands are divided by 3, not cube-rooted',Math.floor(t/3)],['two cubes up is taken',a+2],['the last digit of the thousands is taken',t%10]]); },
  ln:(x,p,r)=>{ const a=+r; return a+' · '+a+' · '+a+' = '+a*a*a+' ≤ '+qs(x)+' < '+(a+1)*(a+1)*(a+1)+', so '+r; }});
/* place-value: a three-digit number less its reverse is 99 times the gap of its end digits */
nl('5·math6.reverse',{cite:'the place-value technique',mk:()=>({}),
  say:(p,x,nm)=>'reverse the digits of '+nm+', a number of two or three digits whose first and last digits differ, and take the smaller of the two from the larger; give the difference',
  f:x=>{ const n=wh(x); if(n===null||n<12||n>999) return null; const L=String(n).length, a=+String(n)[0], c=n%10, K=L===3?99:9; return a!==c&&c!==0?Q(K*Math.abs(a-c)):null; },
  w:x=>{ const n=wh(x), L=String(n).length, K=L===3?99:9, d=Math.abs(+String(n)[0]-n%10), r=K*d; return W_r05math6(r,[['the end of the three-digit trick is given, not this step',L===3?1089:null],['the gap is taken in the top place only',(L===3?100:10)*d],['the difference is reversed too soon',+String(r).padStart(L,'0').split('').reverse().join('')],['the middle digit is not cancelled',L===3?99*d+18*(Math.floor(n/10)%10):null],['the gap of the end digits is given',d],['the number and its reverse are added',n+ +String(n).split('').reverse().join('')]]); },
  ln:(x,p,r)=>{ const n=wh(x), L=String(n).length, v=+String(n).split('').reverse().join(''), hi=Math.max(n,v), lo=Math.min(n,v); return hi+' − '+String(lo).padStart(L,'0')+' = '+(L===3?99:9)+' · '+Math.abs(+String(n)[0]-n%10)+' = '+r; }});
/* guessed-centre: the mean is the centre plus the total of the differences over the count */
nl('5·math6.centre',{cite:'the guessed-centre technique',mk:()=>({c:pick([20,30,40,50,60]),n:pick([2,3,4,5,6])}),
  say:(p,x,nm)=>'a list of '+p.n+' numbers is measured from a guessed centre of '+p.c+', and the differences add to '+nm+'; give the mean',
  f:(x,p)=>qpos(x)&&x.q===1&&x.p<=60?qa(Q(p.c),Q(x.p,p.n)):null,
  w:(x,p)=>W_r05math6(qa(Q(p.c),Q(x.p,p.n)),[['the total of the differences is not divided by the count',qa(Q(p.c),x)],['the centre is forgotten',Q(x.p,p.n)],['the differences are taken off the centre',qsub(Q(p.c),Q(x.p,p.n))],['the centre is divided by the count too',qd(qa(Q(p.c),x),Q(p.n))]]),
  ln:(x,p,r)=>p.c+' + '+qs(x)+'/'+p.n+' = '+r});
const LW_r05math6=(n,y)=>{ const a=DG_r05math6(String(n).padStart(3,'0')), b=DG_r05math6(y), L=DG_r05math6(String(n).padEnd(3,'0')); return W_r05math6(+a.map((d,i)=>Math.max(d,b[i])).join(''),[['the numbers are added as usual',n+y],['the smaller digit is kept, the times rule',+a.map((d,i)=>Math.min(d,b[i])).join('')],['the columns are added and the carries dropped',+a.map((d,i)=>(d+b[i])%10).join('')],['the larger number is kept whole',Math.max(n,y)],['the shorter number is lined up from the left',+L.map((d,i)=>Math.max(d,b[i])).join('')]]); };
/* digit-rule: larger-of adding keeps the larger digit in each column, no carrying */
nl('5·math6.larger',{cite:'the digit-rule technique',mk:()=>({y:pick([169,352,274,507,483])}),
  say:(p,x,nm)=>'add '+nm+' and '+p.y+' by larger-of adding, lining up the columns and keeping the larger digit in each; give the result',
  f:(x,p)=>{ const n=wh(x); if(n===null||n<10||n>999) return null; const a=DG_r05math6(String(n).padStart(3,'0')), b=DG_r05math6(p.y), r=+a.map((d,i)=>Math.max(d,b[i])).join(''); return r===n||r===p.y||LW_r05math6(n,p.y).length<3?null:Q(r); },
  w:(x,p)=>LW_r05math6(wh(x),p.y),
  ln:(x,p,r)=>'larger digit in each column of '+qs(x)+' and '+p.y+' = '+r});
sd('5·math6.numbers','5·math6','numbers from the stall and the till',()=>pick([pick([3,4,5,7,9]),pick([35,52,78,97,96]),pick([274,352,495,169,157,875]),pick([732,821,943,641,520,853]),pick([4,8,12])]));
//@st
/* guessed-centre: grams that a set of bags weighs in all above a guessed centre, to the mean weight of a bag */
T('5·math6.flour','5·math6','grams','grams','the guessed-centre technique',
  (q,c)=>{ if(q.v.q!==1||q.v.p<1||q.v.p>40) return null; const n=pk([4,5,6,8]), cen=pk([100,250,500]); return {n,c:cen}; },
  p=>'that is how many grams '+p.n+' bags of flour weigh in all above a guessed centre of '+p.c+' grams a bag; the mean is the centre plus the total of the differences over the count: find the mean weight of a bag in grams',
  (p,x)=>qa(Q(p.c),qd(x,Q(p.n))),
  (p,x)=>[[qa(Q(p.c),x),'the total of the differences is not divided by the count'],[qd(x,Q(p.n)),'the centre is forgotten'],[qa(Q(p.c*p.n),x),'the total weight of the bags is given, not the mean']],{par:1});
//@src
S('5·math6.s_bags','5·math6','grams','bags of flour weighed against a guess',()=>{ const n=pk([2,3,4,6,8,10,12]), w=pk(WHO); return {v:Q(n),story:w+' weighs bags of flour at '+AT()+' against a guessed weight for each: together they come out '+n+' grams over.'}; });
