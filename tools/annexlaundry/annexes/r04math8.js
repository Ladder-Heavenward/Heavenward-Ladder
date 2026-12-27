/* 4·math8 What Can Digits Alone Prove? (puzzles, rung 4: whole numbers only; squares as the page uses them for a square's side).
   Techniques: remainder-column, line-sum, staircase, backtrack, self-count, remainder-check, picture.
   Numbers only from the page: a column is an addition split by ten, digit below the remainder, carry 0 or 1 (TWO + TWO = FOUR);
   2 · L = n · (n² + 1), L = 15 for side 3 and 34 for side 4; partners add to n² + 1 (17 for side 4); a number and its digit sum leave the
   same remainder by 9; a picture 3 or 17 squares tall, the square in column x and row r at place 17 · x + r. No units: number links only.
   No link: the staircase places numbers in cells (a walk, not a count), the backtrack technique is a search order, and the self-count
   technique's two sums fix one answer, 6210001000, too long to show. */
//@nl
const W_r04math8=(r,c)=>{ const o=[]; for(const [why,v] of c.concat([['one too many is counted at the end',r+1],['one too few is counted',r-1],['the count is doubled',2*r],['two too many are counted',r+2]])){ if(typeof v!=='number'||!Number.isInteger(v)||v<1||v>99999||v===r||o.some(z=>z[1].p===v)) continue; o.push([why,Q(v)]); } return o.slice(0,3); };
/* remainder-column: a digit added to itself with a carry in, the digit written is the remainder by ten */
nl('4·math8.column',{cite:'the remainder-column technique',mk:()=>({c:pick([0,1])}),
  say:(p,x,nm)=>'in a letter sum a column adds the digit '+nm+' to itself'+(p.c?' with a carry of 1 coming in':' with no carry coming in')+'; give the digit written below that column',
  f:(x,p)=>{ const d=wh(x); if(d===null||d<1||d>9) return null; const r=(2*d+p.c)%10; return r>0?Q(r):null; },
  w:(x,p)=>{ const d=wh(x), s=2*d+p.c, r=s%10; return W_r04math8(r,[['the whole sum is written, not its remainder by ten',s],p.c?['the carry coming in is forgotten',(2*d)%10]:['a carry of 1 is added that is not there',(s+1)%10],['the digit is added once, not twice',(d+p.c)%10],['the carry going out is written as the digit',Math.floor(s/10)],['the digit is taken away from ten',10-d]]); },
  ln:(x,p,r)=>qs(x)+' + '+qs(x)+(p.c?' + 1':'')+' = '+(2*wh(x)+p.c)+', remainder by 10: '+r});
/* line-sum: twice the line sum of a same-sum square of side n is n · (n² + 1) */
nl('4·math8.line',{cite:'the line-sum technique',mk:()=>({}),
  say:(p,x,nm)=>'a same-sum square has side '+nm+' and holds the numbers 1 up to its side squared, each once; give what every row, column and corner line adds to',
  f:x=>{ const n=wh(x); return n!==null&&n>=3&&n<=12?Q(n*(n*n+1)/2):null; },
  w:x=>{ const n=wh(x); return W_r04math8(n*(n*n+1)/2,[['the doubled line sum is not halved',n*(n*n+1)],['the whole square’s total is given, not one row’s share',n*n*(n*n+1)/2],['the one is left out of n² + 1',n*n*n/2],['the middle number is given',n%2?(n*n+1)/2:null],['the side is cubed',n*n*n]]); },
  ln:(x,p,r)=>'2 · L = '+qs(x)+' · ('+(wh(x)*wh(x))+' + 1) = '+(wh(x)*(wh(x)*wh(x)+1))+', so L = '+r});
/* line-sum (the side-4 fill): a number's partner adds to it to make n² + 1 */
nl('4·math8.partner',{cite:'the line-sum technique',mk:()=>({n:pick([4,8])}),
  say:(p,x,nm)=>'a same-sum square of side '+p.n+' is filled by writing 1 to '+(p.n*p.n)+' in order and swapping the corner-line cells for their partners, numbers that add to one more than the side squared; give the partner of '+nm,
  f:(x,p)=>{ const v=wh(x); return v!==null&&v>=1&&v<=p.n*p.n?Q(p.n*p.n+1-v):null; },
  w:(x,p)=>{ const v=wh(x), N=p.n*p.n; return W_r04math8(N+1-v,[['the partners are taken to add to the side squared, without the one',N-v],['the partners are taken to add to one more than the side',p.n+1-v],['the number is added to the side squared',N+v],['the number’s place in its row is mirrored',v+p.n-1-2*((v-1)%p.n)]]); },
  ln:(x,p,r)=>p.n+'² + 1 − '+qs(x)+' = '+(p.n*p.n+1)+' − '+qs(x)+' = '+r});
/* remainder-check: a number and its digit sum leave the same remainder by 9 */
nl('4·math8.nine',{cite:'the remainder-check technique',mk:()=>({}),
  say:(p,x,nm)=>'the digits of '+nm+' are added, and the sum added again until one digit is left; give the remainder the number leaves by 9',
  f:x=>{ const n=wh(x); if(n===null||n<10||n>99999) return null; const r=n%9; return r>0?Q(r):null; },
  w:x=>{ const n=wh(x), ds=String(n).split('').reduce((a,b)=>a+ +b,0); return W_r04math8(n%9,[['the digit sum is given once, not its remainder',ds],['the last digit is read, the test for 10',n%10],['the remainder by 3 is given',n%3],['the digits are counted, not added',String(n).length],['the remainder is taken from 9',9-n%9]]); },
  ln:(x,p,r)=>{ const n=wh(x); return 'digit sum of '+qs(x)+' is '+String(n).split('').reduce((a,b)=>a+ +b,0)+', remainder by 9: '+r; }});
/* picture: the square in column x and row r of a picture h squares tall sits at place h · x + r */
nl('4·math8.place',{cite:'the picture technique',mk:()=>{ const h=pick([3,5,17]); return {h,r:rint(1,h-1)}; },
  say:(p,x,nm)=>'a picture '+p.h+' squares tall is read column by column, bottom to top, its places counted from 0; give the place of the square in row '+p.r+' of the column whose number is '+nm+', rows and columns counted from 0',
  f:(x,p)=>{ const c=wh(x); return c!==null&&c>=1&&c<=60?Q(p.h*c+p.r):null; },
  w:(x,p)=>{ const c=wh(x), h=p.h, r=p.r; return W_r04math8(h*c+r,[['the column and the row are swapped',h*r+c],['the column and the row are multiplied',c*r],['the columns are counted from 1',h*(c+1)+r],['the row is left out',h*c],['each column is taken as one place',c+r]]); },
  ln:(x,p,r)=>p.h+' · '+qs(x)+' + '+p.r+' = '+r});
sd('4·math8.digits','4·math8','digits, sides and numbers',()=>pick([pick([1,2,3,4,5,6,7,8,9]),pick([3,4,5,6,7,8]),pick([1260,1468,734,938,7718,3816])]));
