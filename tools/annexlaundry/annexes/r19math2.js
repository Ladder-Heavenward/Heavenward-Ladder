/* 19·math2 How Many Chords Hide in Twelve Notes? (algebra, rung 19). Techniques: step-loop, row-moves, type-count, read-as-set,
   every-gap, every-type, other-half. No amount with a unit on the page (hours on the clock are places, not time), so no stations and
   no sources: number links on the counts the page works with. Numbers only from the page: a clock of 12 hours, steps splitting it
   into gcd(s, n) loops; a flip takes each hour from 12, a slide adds; 24 moves, sets of a type 24 over its keepers, 220 ways to
   choose three; a gap of 7 counts as 5; four notes, six pairs, six gap sizes; steps 1 to 11 adding to 66, a half-clock; six notes,
   20 threes for 12 types, 8 repeats; AA + AB = 6. Other clocks and counts are cases.
   No link: the packed form and the row square work on lists of hours, not on one count. */
//@nl
const W3_r19math2=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isInteger(v)&&v>0?Q(v):null):v; if(!q||!(q.p>0)||!(q.q>=1)||q.p>999||q.q>12||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
const gcd_r19math2=(a,b)=>b?gcd_r19math2(b,a%b):a;
const C3_r19math2=n=>n*(n-1)*(n-2)/6;
/* step-loop: stepping round a clock of n hours by s splits it into gcd(s, n) loops */
nl('19·math2.loops',{cite:'the step-loop technique',mk:()=>({s:pick([2,3,4,6,8,9,10])}),
  say:(p,x,nm)=>'a clock has '+nm+' hours, and a walk steps round it by '+p.s+' hours at a time; give how many loops the steps split the clock into',
  f:(x,p)=>{ const n=wh(x); return n&&n>p.s&&n<=120?Q(gcd_r19math2(p.s,n)):null; },
  w:(x,p)=>{ const n=wh(x), g=gcd_r19math2(p.s,n); return W3_r19math2(Q(g),[['the hours in each loop are given, not the loops',n/g],['the step itself is taken as the count of loops',p.s],['the clock is divided by the step, as if it always went in evenly',Q(n,p.s)],['one loop is taken to reach every hour',1]]); },
  ln:(x,p,r)=>'gcd('+p.s+', '+qs(x)+') = '+r});
/* row-moves: a flip takes every hour from 12, then a slide adds s, on the clock */
nl('19·math2.flip',{cite:'the row-moves technique',mk:()=>({s:rint(1,11)}),
  say:(p,x,nm)=>'a row of twelve notes holds the hour '+nm+'; the row is flipped, every hour taken from 12, and then slid by '+p.s+': give the hour that note becomes, on the clock of 12',
  f:(x,p)=>{ const h=wh(x); if(!h||h<1||h>11) return null; const r=((p.s-h)%12+12)%12; return r?Q(r):null; },
  w:(x,p)=>{ const h=wh(x), m=v=>((v%12)+12)%12; return W3_r19math2(Q(m(p.s-h)),[['the row is slid without the flip',m(h+p.s)],['the slide is forgotten after the flip',m(12-h)],['the slide is taken away instead of added',m(-h-p.s)],['the flip is read as a reverse, the hour kept',h]]); },
  ln:(x,p,r)=>'flip then slide: '+p.s+' − '+qs(x)+', on the clock = '+r});
/* type-count: a type's sets number 24 over the moves that keep one of them */
nl('19·math2.sets',{cite:'the type-count technique',mk:()=>({}),
  say:(p,x,nm)=>'of the 24 slides and flips on the clock of 12, '+nm+' carry a chord to itself; give how many sets the chord’s type holds',
  f:x=>{ const k=wh(x); return k&&k>=1&&24%k===0&&k<24?Q(24/k):null; },
  w:x=>{ const k=wh(x); return W3_r19math2(Q(24/k),[['the moves are multiplied by the keepers, not divided',24*k],['only the 12 slides are counted, not the flips',Q(12,k)],['the keepers are taken away from the moves',24-k],['the keepers are left out',24]]); },
  ln:(x,p,r)=>'sets = 24 ÷ keepers = 24 ÷ '+qs(x)+' = '+r});
/* type-count: the sets of all the types of three add to every way of choosing three hours */
nl('19·math2.choose',{cite:'the type-count technique',mk:()=>({}),
  say:(p,x,nm)=>'a clock has '+nm+' hours; give how many ways there are to choose three of them, the sets that the types of three notes share out',
  f:x=>{ const n=wh(x); return n&&n>=4&&n<=18?Q(C3_r19math2(n)):null; },
  w:x=>{ const n=wh(x); return W3_r19math2(Q(C3_r19math2(n)),[['the three are taken in order, not divided by 6',n*(n-1)*(n-2)],['pairs are counted instead of threes',n*(n-1)/2],['the order is shared out by 2, not by 6',n*(n-1)*(n-2)/2],['an hour may be chosen again, n³ over 6',Q(n*n*n,6)]]); },
  ln:(x,p,r)=>qs(x)+' · '+(wh(x)-1)+' · '+(wh(x)-2)+' ÷ 6 = '+r});
/* read-as-set: a gap is counted the short way round the clock, so a gap of d over 6 counts as 12 − d */
nl('19·math2.gap',{cite:'the read-as-set technique',mk:()=>({}),
  say:(p,x,nm)=>'two notes of a chord sit '+nm+' hours apart going up the clock of 12; give the gap size that goes into the chord’s gap count, counted the short way round',
  f:x=>{ const d=wh(x); return d&&d>=7&&d<=11?Q(12-d):null; },
  w:x=>{ const d=wh(x); return W3_r19math2(Q(12-d),[['the gap is counted the long way round, as it was read',d],['6 is taken off the gap, not the gap taken from 12',d-6],['every gap past a half-clock is counted as 6',6],['both end hours are counted in the gap',13-d]]); },
  ln:(x,p,r)=>'the short way: 12 − '+qs(x)+' = '+r});
/* every-gap: m notes make m(m − 1)/2 pairs, to match against the gap sizes */
nl('19·math2.pairs',{cite:'the every-gap technique',mk:()=>({}),
  say:(p,x,nm)=>'a set holds '+nm+' notes; give how many pairs it has, each pair holding one gap',
  f:x=>{ const m=wh(x); return m&&m>=2&&m<=44?Q(m*(m-1)/2):null; },
  w:x=>{ const m=wh(x); return W3_r19math2(Q(m*(m-1)/2),[['each pair is counted twice, once from each end',m*(m-1)],['each note is paired with itself too',m*m],['only the neighbours are paired',m-1],['the notes are paired in a ring, one pair a note',m]]); },
  ln:(x,p,r)=>qs(x)+' · '+(wh(x)-1)+' ÷ 2 = '+r});
/* every-gap: a row whose steps are 1 to n − 1, once each, ends n(n − 1)/2 on, which on an even clock is n/2 */
nl('19·math2.end',{cite:'the every-gap technique',mk:()=>({}),
  say:(p,x,nm)=>'on a clock of '+nm+' hours, a row steps once by every step size from 1 up to one less than the clock; give how many hours past its first hour it ends, on the clock',
  f:x=>{ const n=wh(x); return n&&n>=4&&n%2===0&&n<=60?Q(n/2):null; },
  w:x=>{ const n=wh(x); return W3_r19math2(Q(n/2),[['the steps are added and not taken round the clock',n*(n-1)/2],['the last step is taken as where it ends',n-1],['the steps are taken to bring it a whole clock round',n],['the sum is halved but not taken round the clock',n*(n-1)/4]]); },
  ln:(x,p,r)=>'1 + … + '+(wh(x)-1)+' = '+(wh(x)*(wh(x)-1)/2)+', on the clock of '+qs(x)+': '+r});
/* every-type: a set that holds all 12 types of three repeats some; its threes less 12 are the repeats */
nl('19·math2.repeats',{cite:'the every-type technique',mk:()=>({}),
  say:(p,x,nm)=>'a set holds '+nm+' of the twelve hours, and all 12 types of three notes turn up among its threes; give how many of its threes repeat a type already met',
  f:x=>{ const m=wh(x); return m&&m>=6&&m<=12?Q(C3_r19math2(m)-12):null; },
  w:x=>{ const m=wh(x); return W3_r19math2(Q(C3_r19math2(m)-12),[['the threes are given, the 12 types not taken off',C3_r19math2(m)],['pairs are counted instead of threes',m*(m-1)/2-12],['the threes are taken in order before the 12 are taken off',m*(m-1)*(m-2)-12],['the threes are shared out among the types',Q(C3_r19math2(m),12)]]); },
  ln:(x,p,r)=>'threes: '+qs(x)+' · '+(wh(x)-1)+' · '+(wh(x)-2)+' ÷ 6 = '+C3_r19math2(wh(x))+'; less 12 types = '+r});
/* other-half: for a gap d below 6, AA + AB = 6 for a half A of the twelve hours */
nl('19·math2.half',{cite:'the other-half technique',mk:()=>({d:pick([1,2,3,4,5])}),
  say:(p,x,nm)=>'a half A holds six of the twelve hours and has '+nm+' pairs at a gap of '+p.d+'; give how many of its hours x have x + '+p.d+' in the other half',
  f:x=>{ const a=wh(x); return a&&a>=1&&a<=5?Q(6-a):null; },
  w:x=>{ const a=wh(x); return W3_r19math2(Q(6-a),[['the other half’s own pairs are given, which equal A’s',a],['all twelve hours are counted, not the six of A',12-a],['the pairs are added to the six, not taken away',6+a],['the pairs are counted twice, once from each end',6-2*a]]); },
  ln:(x,p,r)=>'AA + AB = 6: 6 − '+qs(x)+' = '+r});
sd('19·math2.counts','19·math2','hours, notes and keepers',()=>pick([pick([12,12,8,10,24]),pick([1,2,3,4,6]),pick([6,7,8,9,10,11]),pick([1,2,3,4,5]),pick([6,7,8,9,10,11,12])]));
