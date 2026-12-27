/* 7·econ4 When Does Being Predictable Lose? (economics, rung 7). Techniques: mixing, floor, fields, inspection, bluffing,
   lottery, crowd, paid-knowledge. The page's fares, fines, pots and payoffs carry no unit, so number links only. Numbers only from
   the page: goals in 10 of 5, 9, 10, 4 and the mix 3/5; Le Her's 46, 43, 40, 45; 6 vans over three towns; fare 3, fine 60 or 120,
   check cost 2 and catch 40; a bet of 3 into 9, price share 1/5; margins 3, 5 and 1, lottery 5/9, 1/9, 3/9; ten traders, a report
   costing 2, 3 won for each who did not read it, six reading.
   No link: the floor technique takes the least of a plan's results, which hands back one of the table's numbers, not a worked one;
   the crowd technique's exact chance for ten needs equations beyond rung 7, and for three it is fixed at one half. */
//@nl
const W3_r07econ4=(r,c)=>{ const o=[]; for(const [why,v] of c){ if(!v||!(v.p>0)||v.p>999||v.q>12||(r&&qe(v,r))||o.some(z=>qe(z[1],v))) continue; o.push([why,v]); } return o.slice(0,3); };
/* mixing: the kicker's chance of kicking left that leaves both of the keeper's dives the same, p = (c − d)/((c − d) + (b − a)) */
nl('7·econ4.mix',{cite:'the mixing technique',mk:()=>({}),
  say:(p,x,nm)=>'a penalty taker scores '+nm+' kicks in 10 kicking left when the keeper dives left, 9 kicking left when the keeper dives right, 10 kicking right when the keeper dives left and 4 kicking right when the keeper dives right; give the chance of kicking left that leaves both dives the same',
  f:x=>{ const a=wh(x); if(!(a>0)||a<3||a>8) return null; const r=Q(6,15-a); return r.q<=12?r:null; },
  w:x=>{ const a=wh(x), r=Q(6,15-a); return W3_r07econ4(r,[['the chances are taken from the kicker’s own results, the keeper’s mix put in place of hers',Q(5,15-a)],['the chance of kicking right is given',qsub(Q(1),r)],['half and half is taken, whatever the table',Q(1,2)],['the left column alone is used: 10 − '+a+' over 10',Q(10-a,10)],['the goals in 10 at the mix are read as the chance',Q(90-4*a,10*(15-a))]]); },
  ln:(x,p,r)=>qs(x)+'p + 10(1 − p) = 9p + 4(1 − p), so p = 6 ÷ (15 − '+qs(x)+') = '+r});
/* fields: a split that wins the other side's two weakest fields needs one more in each */
nl('7·econ4.fields',{cite:'the fields technique',mk:()=>({}),
  say:(p,x,nm)=>'a rival firm’s two weakest towns hold '+nm+' vans between them, and the firm with more vans in a town wins it; give the fewest vans that win both those towns',
  f:x=>{ const n=wh(x); return n>0&&n>=2&&n<=900?Q(n+2):null; },
  w:x=>{ const n=wh(x); return W3_r07econ4(Q(n+2),[['one more van in all, not one more in each town',Q(n+1)],['equal counts are taken to win',x],['the rival’s vans are doubled',Q(2*n)]]); },
  ln:(x,p,r)=>qs(x)+' + 1 + 1 = '+r});
/* inspection: the break-even check chance is the fare over the fine, one ride in fine ÷ fare */
nl('7·econ4.inspect',{cite:'the inspection technique',mk:()=>({f:pick([2,3,4,5])}),
  say:(p,x,nm)=>'a tram with no gates charges a fare of '+p.f+' and a fine of '+nm+' for riding without a ticket; give the n in “one ride in n checked” that makes dodging cost, on average, exactly the fare',
  f:(x,p)=>{ const n=wh(x); return n>0&&n>p.f&&n%p.f===0&&n<=999?Q(n/p.f):null; },
  w:(x,p)=>{ const n=wh(x); return W3_r07econ4(Q(n/p.f),[['the fare is taken off the fine',Q(n-p.f)],['the fine is taken as the n',x],['the fare and fine are multiplied',Q(n*p.f)],['the fine is halved, as if half the rides were checked',n%2===0?Q(n/2):null]]); },
  ln:(x,p,r)=>'c = '+p.f+' ÷ '+qs(x)+', one ride in '+qs(x)+' ÷ '+p.f+' = '+r});
/* inspection: the checker's side: riders dodge with chance check cost over catch, one in catch ÷ cost */
nl('7·econ4.dodge',{cite:'the inspection technique',mk:()=>({c:pick([2,4,5])}),
  say:(p,x,nm)=>'a check costs the tram company '+p.c+' in wages and a catch brings it '+nm+' of the fine; give the n in “one rider in n dodges” at which checking just pays, in the stable mix',
  f:(x,p)=>{ const n=wh(x); return n>0&&n>p.c&&n%p.c===0&&n<=999?Q(n/p.c):null; },
  w:(x,p)=>{ const n=wh(x); return W3_r07econ4(Q(n/p.c),[['the wages are taken off the catch',Q(n-p.c)],['the catch is taken as the n',x],['the wages and catch are multiplied',Q(n*p.c)]]); },
  ln:(x,p,r)=>'d = '+p.c+' ÷ '+qs(x)+', one in '+qs(x)+' ÷ '+p.c+' = '+r});
/* bluffing: the price share is the call over the pot once the call is in, b/(pot + b + b) */
nl('7·econ4.share',{cite:'the bluffing technique',mk:()=>({b:pick([1,2,3])}),
  say:(p,x,nm)=>'a player faces a bet of '+p.b+' into a pot of '+nm+'; give the price share of calling, the call over the whole pot once the call is in, as a fraction',
  f:(x,p)=>{ const n=wh(x); if(!(n>0)) return null; const r=Q(p.b,n+2*p.b); return r.q<=12?r:null; },
  w:(x,p)=>{ const n=wh(x); return W3_r07econ4(Q(p.b,n+2*p.b),[['the pot before the bet is used',Q(p.b,n)],['the call is left out of the pot',Q(p.b,n+p.b)],['the share is turned upside down, the pot over the call',Q(n+2*p.b,p.b)],['the bet and the call are both counted as the caller’s price',Q(2*p.b,n+2*p.b)]]); },
  ln:(x,p,r)=>p.b+' ÷ ('+qs(x)+' + '+p.b+' + '+p.b+') = '+r});
/* lottery: in a circle of three, each option's chance is in proportion to the margin of the pair it is not in */
nl('7·econ4.lottery',{cite:'the lottery technique',mk:()=>pick([{a:3,c:1},{a:1,c:1},{a:2,c:1},{a:1,c:3},{a:2,c:2}]),
  say:(p,x,nm)=>'three pieces go round in a circle: A beats B by a margin of '+p.a+', B beats C by '+nm+' and C beats A by '+p.c+'; give A’s chance in the majority lottery, as a fraction',
  f:(x,p)=>{ const n=wh(x); if(!(n>0)) return null; const r=Q(n,n+p.a+p.c); return r.q<=12?r:null; },
  w:(x,p)=>{ const n=wh(x), S=n+p.a+p.c; return W3_r07econ4(Q(n,S),[['A’s own winning margin is used, not the margin of the pair it is not in',Q(p.a,S)],['each piece is given a third',Q(1,3)],['the margin A loses by is used',Q(p.c,S)],['the margins are not added for the whole',Q(n,p.a+p.c)]]); },
  ln:(x,p,r)=>qs(x)+' ÷ ('+qs(x)+' + '+p.a+' + '+p.c+') = '+r});
/* paid-knowledge: n traders, a report costing 2, 3 won for each who did not read it: k read while 3(n − k)/k is at least 2 */
nl('7·econ4.readers',{cite:'the paid-knowledge technique',mk:()=>({}),
  say:(p,x,nm)=>'a grain market has '+nm+' traders; a report costs 2, and those who read it win 3 for each trader who did not, shared equally among the readers; give how many read it in the stable split',
  f:x=>{ const n=wh(x); return n>0&&n>=5&&n<=999?Q(Math.floor(3*n/5)):null; },
  w:x=>{ const n=wh(x), k=Math.floor(3*n/5); return W3_r07econ4(Q(k),[['all the traders are taken to read',x],['one reader too many is let in',Q(k+1)],['half the traders are taken to read',n%2===0?Q(n/2):null],['the cost is put over the win, two fifths reading',Q(Math.floor(2*n/5))]]); },
  ln:(x,p,r)=>'3('+qs(x)+' − k) ≥ 2k, so k ≤ 3 · '+qs(x)+' ÷ 5: '+r});
sd('7·econ4.amounts','7·econ4','fines, pots, margins and counts',()=>pick([60,120,40,9,pick([5,6,7]),pick([3,4,6]),10,20]));
