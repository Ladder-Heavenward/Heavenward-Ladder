/* 42·econ3 Who Gets Which School, Seat or Room? (economics, rung 42). Techniques: pointing, popular, seats, unfilled-post, ties,
   points-budget, no-envy, top-group, bundle-pattern, rising-price.
   No amount with a unit on the page (worths and points are bare numbers), so no stations: number links on the counts it uses.
   Numbers from the page: rooms shared by a drawn order; a school of k seats as k copies; budgets 100 and 101, price 100.5; three
   people split every way (five splits, each failing); worth 5 and 3, adding to 8, capped at 6; Sarah 6 and 4, level at a price of 2.
   No link: popular, unfilled-post, ties and no-envy decide which matchings exist or are stable, and give no amount to compute. */
//@nl
const W_r42econ3=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isInteger(v)?Q(v):null):v; if(!q||!(q.p>0)||!(q.q>=1)||q.q>12||q.p>999||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
/* pointing: with no owners, a drawn order gives each of n people who all want one room the chance 1/n of it */
nl('42·econ3.first',{cite:'the pointing technique',mk:()=>({}),
  say:(p,x,nm)=>'no one owns a room yet, and '+nm+' people all rank the same room first; an order is drawn at random and each chooses in turn from what is left: give the chance that one given person gets that room',
  f:x=>{ const n=wh(x); return n&&n>=2&&n<=12?Q(1,n):null; },
  w:x=>{ const n=wh(x); return n?W_r42econ3(Q(1,n),[['the person either gets it or not, so a half is taken',Q(1,2)],['the chance she does not get it is given',Q(n-1,n)],['the person is taken to compete only with the others, one fewer',Q(1,n-1)]]):[]; },
  ln:(x,p,r)=>'the room is had only if drawn first: 1 ÷ '+qs(x)+' = '+r});
/* seats: a school with k seats proposes and holds as k copies of a one-seat school */
nl('42·econ3.copies',{cite:'the seats technique',mk:()=>({k:pick([2,3,4,5,10,20,30])}),
  say:(p,x,nm)=>'children apply to '+nm+' schools, each with '+p.k+' seats, and the proposal run treats a school of k seats as k copies of a one-seat school with the same priority list; give how many one-seat copies it runs with',
  f:(x,p)=>{ const n=wh(x); return n&&n>=2&&n*p.k<=999?Q(n*p.k):null; },
  w:(x,p)=>{ const n=wh(x); return n?W_r42econ3(Q(n*p.k),[['the schools and seats are added',n+p.k],['each school is taken as one copy',n],['one school’s seats are counted only',p.k]]):[]; },
  ln:(x,p,r)=>qs(x)+' · '+p.k+' = '+r});
/* points-budget: equal budgets cannot clear one seat; budgets b and b + 1 clear at a price between them */
nl('42·econ3.budget',{cite:'the points-budget technique',mk:()=>({}),
  say:(p,x,nm)=>'two students want the one seat left in a course, and their budgets of points are '+nm+' and one point more; give the price halfway between the budgets, at which exactly one of them can buy the seat',
  f:x=>{ const b=wh(x); return b&&b>=1&&b<=900?qa(x,Q(1,2)):null; },
  w:x=>{ const b=wh(x); return b?W_r42econ3(qa(x,Q(1,2)),[['the lower budget is taken as the price, though both can then pay it',x],['a price above both budgets is taken, so neither buys',Q(b+2)],['the budgets are added',Q(2*b+1)]]):[]; },
  ln:(x,p,r)=>'('+qs(x)+' + '+qs(x)+' + 1) ÷ 2 = '+r});
/* top-group: a check that no split holds must try every split of the people into groups of any size (Bell numbers) */
const BELL_r42econ3=[1,1,2,5,15,52,203,877];
nl('42·econ3.splits',{cite:'the top-group technique',mk:()=>({}),
  say:(p,x,nm)=>'to show that no split of '+nm+' people into groups of any size holds, every split must be tried for a breakaway group; give how many splits there are',
  f:x=>{ const n=wh(x); return n&&n>=2&&n<=7?Q(BELL_r42econ3[n]):null; },
  w:x=>{ const n=wh(x); return n?W_r42econ3(Q(BELL_r42econ3[n]),[['each person is taken as in or out of one group',Math.pow(2,n-1)],['the orders of the people are counted',[1,1,2,6,24,120,720,5040][n]],['the groups are counted, not the splits',Math.pow(2,n)-1]]):[]; },
  ln:(x,p,r)=>'splits of '+qs(x)+' people, counted from those of one fewer by where the last person goes: '+r});
/* bundle-pattern: adding up to a cap, both are worth the smaller of the sum and the cap */
nl('42·econ3.cap',{cite:'the bundle-pattern technique',mk:()=>({b:pick([1,2,3,4]),c:pick([6,8,10,12])}),
  say:(p,x,nm)=>'a bidder’s worth for one item is '+nm+' and for the other '+p.b+', adding up to a cap of '+p.c+'; give the bidder’s worth for both',
  f:(x,p)=>{ const a=wh(x); return a&&a>=1&&a<=p.c?Q(Math.min(a+p.b,p.c)):null; },
  w:(x,p)=>{ const a=wh(x); return a?W_r42econ3(Q(Math.min(a+p.b,p.c)),[['the cap is left out, as in plain adding',a+p.b],['only the better item is counted, as in one only',Math.max(a,p.b)],['the cap is taken as the worth whatever the items',p.c],['the cap is taken off the sum',Math.abs(a+p.b-p.c)]]):[]; },
  ln:(x,p,r)=>'the smaller of '+qs(x)+' + '+p.b+' and '+p.c+' = '+r});
/* rising-price: a bidder wanting one item is level between x and a free y when x's price is her worth gap */
nl('42·econ3.level',{cite:'the rising-price technique',mk:()=>({b:pick([1,2,3,4,5])}),
  say:(p,x,nm)=>'a bidder who wants one item values one at '+nm+' and the other at '+p.b+'; the second costs 0 and the price of the first rises by steps: give the price at which the bidder is level between them',
  f:(x,p)=>{ const a=wh(x); return a&&a>p.b&&a<=999?Q(a-p.b):null; },
  w:(x,p)=>{ const a=wh(x); return a?W_r42econ3(Q(a-p.b),[['the price is taken up to her whole worth for it',a],['the other item’s worth is taken as the price',p.b],['the worths are added',a+p.b]]):[]; },
  ln:(x,p,r)=>qs(x)+' − p = '+p.b+' − 0, so p = '+r});
sd('42·econ3.counts','42·econ3','people, schools and worths',()=>pick([pick([2,3,4,5,6]),pick([3,4,5,6,7]),pick([6,7,8,10]),pick([100,50,20])]));
