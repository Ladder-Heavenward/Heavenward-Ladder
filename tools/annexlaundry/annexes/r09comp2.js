/* 9·comp2 How Do You Ask a Table a Question? (computing). Techniques: running-figure, unbeaten-rows, rule-that-fires, next-number,
   read-then-write, star, two-clocks. The page's amounts are bare (spending 12, 8, 5, 20, 6; prices and walks; a raise of a tenth
   under 400 a week; order numbers 503, 504; days 40, 42, 45), so number links only, no stations: its money has no unit.
   Numbers from the page: running totals 12, 20, 25; the add, change and remove rules (25 + 9, − 8 + 10, − 5); three side tables give
   2 · 2 · 2 = 8 ways to group; a held-stretch [1, 45).
   No link: unbeaten-rows (a sweep that keeps or drops rows; how many are kept depends on the whole table, not on one number). */
//@nl
const W3_r09comp2=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isInteger(v)?Q(v):null):v; if(!q||!(q.p>0)||q.p>999||q.q>12||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
/* running-figure: the running total beside an order, the sum over its group up to its own day */
nl('9·comp2.run',{cite:'the running-figure technique',mk:()=>({a:pick([5,6,8,9,12,20])}),
  say:(p,x,nm)=>'a customer’s orders up to the one before this add to '+nm+', and this order spends '+p.a+'; give the running total beside it, its reach the group’s rows up to its own day',
  f:(x,p)=>qpos(x)?qa(x,Q(p.a)):null,
  w:(x,p)=>W3_r09comp2(qa(x,Q(p.a)),[['the reach is taken as the row alone',Q(p.a)],['the row’s own amount is left out of its reach',x],['the row is counted twice',qa(x,Q(2*p.a))]]),
  ln:(x,p,r)=>qs(x)+' + '+p.a+' = '+r});
/* running-figure: the moving average, the mean over a reach of the row and the one before it */
nl('9·comp2.mean',{cite:'the running-figure technique',mk:()=>({a:pick([5,6,8,12,20])}),
  say:(p,x,nm)=>'an order spends '+nm+' and the one before it in the same group spent '+p.a+'; give the moving average beside it, the mean over a reach of the row and the one before',
  f:(x,p)=>qpos(x)?qd(qa(x,Q(p.a)),Q(2)):null,
  w:(x,p)=>W3_r09comp2(qd(qa(x,Q(p.a)),Q(2)),[['the two are summed and not divided',qa(x,Q(p.a))],['only the row’s own amount is halved',qd(x,Q(2))],['the sum is divided by three, as if the reach held three rows',qd(qa(x,Q(p.a)),Q(3))]]),
  ln:(x,p,r)=>'('+qs(x)+' + '+p.a+') ÷ 2 = '+r});
/* rule-that-fires: a stored spending after an order is changed, old total out and new total in */
nl('9·comp2.rule',{cite:'the rule-that-fires technique',mk:()=>{ const c=pick([[8,10],[5,9],[12,7],[6,15],[20,11]]); return {o:c[0],n:c[1]}; },
  say:(p,x,nm)=>'a customer’s stored spending is '+nm+', and one of the customer’s orders is changed from a total of '+p.o+' to '+p.n+'; give the spending after the rule that fires on a change',
  f:(x,p)=>qpos(x)&&!qlt(x,Q(p.o))?qa(x,Q(p.n-p.o)):null,
  w:(x,p)=>W3_r09comp2(qa(x,Q(p.n-p.o)),[['the new total is added and the old one never taken away',qa(x,Q(p.n))],['the change is run the wrong way round',qa(x,Q(p.o-p.n))],['the old total is taken away as if the order were removed',qsub(x,Q(p.o))]]),
  ln:(x,p,r)=>qs(x)+' − '+p.o+' + '+p.n+' = '+r});
/* next-number: k tills each take a number from one counter in a single step */
nl('9·comp2.next',{cite:'the next-number technique',mk:()=>({k:pick([3,4,5,6])}),
  say:(p,x,nm)=>'the largest order number used so far is '+nm+', and '+p.k+' tills each take a new number from one counter, taking it and adding one in a single step; give the largest number now used',
  f:(x,p)=>{ const n=wh(x); return n&&n>=1?Q(n+p.k):null; },
  w:(x,p)=>{ const n=wh(x); return W3_r09comp2(Q(n+p.k),[['every till reads the largest number and adds one, so all share one number',n+1],['the counter is taken to hand out the number it already holds first',n+p.k-1],['each till is taken to add its own place in the queue',n+p.k*(p.k+1)/2]]); },
  ln:(x,p,r)=>qs(x)+' + '+p.k+' = '+r});
/* read-then-write: a pay under 400 a week rises a tenth, once */
nl('9·comp2.rise',{cite:'the read-then-write technique',mk:()=>({}),
  say:(p,x,nm)=>'every pay under 400 a week is to get a tenth more, the update written as a function of the table as it stood, and a pay of '+nm+' is read through an index kept in pay order; give the new pay',
  f:x=>qpos(x)&&qlt(x,Q(400))?qm(x,Q(11,10)):null,
  w:x=>W3_r09comp2(qm(x,Q(11,10)),[['the row moves up the index and is met again, so it rises twice',qm(x,Q(121,100))],['the rise is given in place of the new pay',qm(x,Q(1,10))],['a tenth of the 400 is added',qa(x,Q(40))],['the rise is taken as a tenth of the new pay',qd(x,Q(9,10))]]),
  ln:(x,p,r)=>qs(x)+' × 11/10 = '+r});
/* star: k side tables, each kept or dropped, give 2ᵏ ways to group */
nl('9·comp2.star',{cite:'the star technique',mk:()=>({}),
  say:(p,x,nm)=>'a sales table sits in a star with '+nm+' side tables, and a total may keep or drop each of them; give how many ways to group the sales there are',
  f:x=>{ const k=wh(x); return k&&k>=2&&k<=9?Q(Math.pow(2,k)):null; },
  w:x=>{ const k=wh(x); return W3_r09comp2(Q(Math.pow(2,k)),[['the choices are added, two for each table',2*k],['the count is squared, not two taken to its power',k*k],['the grouping that keeps no side table is left out',Math.pow(2,k)-1],['one way is counted for each table',k]]); },
  ln:(x,p,r)=>'2 to the power '+qs(x)+' = '+r});
/* two-clocks: a held-stretch [a, b) holds for b − a days */
nl('9·comp2.held',{cite:'the two-clocks technique',mk:()=>({b:pick([45,50,60,90])}),
  say:(p,x,nm)=>'a row’s held-stretch opens on day '+nm+' and closes on day '+p.b+', the closing day not inside it; give how many days the table held the fact',
  f:(x,p)=>{ const a=wh(x); return a&&a>=1&&a<p.b?Q(p.b-a):null; },
  w:(x,p)=>{ const a=wh(x); return W3_r09comp2(Q(p.b-a),[['the closing day is counted inside the stretch',p.b-a+1],['the closing day is given as the length',p.b],['the stretch is taken to run from day 1',p.b-1],['the opening day is left out too',p.b-a-1]]); },
  ln:(x,p,r)=>p.b+' − '+qs(x)+' = '+r});
sd('9·comp2.counts','9·comp2','amounts, days and table counts',()=>pick([pick([2,3,4,5]),pick([12,20,25,34,36]),pick([1,30,40,42,45]),pick([300,330,363])]));
