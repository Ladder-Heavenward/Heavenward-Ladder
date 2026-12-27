/* 7·econ2 How Do You Out-Think Someone Out-Thinking You? (economics, rung 7). Techniques: crossing-out, rounds, two-pair,
   richer-safer, meeting-point, tie-down, test-strength, two-stage, side-bid. Payoffs on the page are table numbers with no unit
   (tens of coins, savings of 100 paying 120, 100, 70 or 40), so number links only. Numbers only from the page: guesses 0 to 100,
   two thirds of the average, 100 · ⅔ = 66⅔, 44⁴⁄₉; losses from straying 120 − 100 = 20 and 70 − 40 = 30, doubt products 400 and 900;
   half and half (120 + 40)/2 = 80 and (100 + 70)/2 = 85; four places to wait, four stuck pairs.
   No link: crossing-out compares whole rows of a table; tie-down and side-bid change who chooses what; the two-stage chance is fixed
   at 2/3 once the mix is a third each; test-strength sorts pairs by kinds of switch, not by an amount. */
//@nl
const W3_r07econ2=(r,c)=>{ const o=[]; for(const [why,v] of c){ if(!v||!(v.p>0)||v.p>999||v.q>12||(r&&qe(v,r))||o.some(z=>qe(z[1],v))) continue; o.push([why,v]); } return o.slice(0,3); };
/* rounds: every guess above the cap goes; the next round's cap is two thirds of it */
nl('7·econ2.round',{cite:'the rounds technique',mk:()=>({}),
  say:(p,x,nm)=>'in a game won by the guess nearest two thirds of the average, careful players have crossed out every guess above '+nm+'; give the cap after one more round of crossing out',
  f:x=>{ if(!qpos(x)) return null; const r=qm(x,Q(2,3)); return r.p<=999&&r.q<=12?r:null; },
  w:x=>W3_r07econ2(qm(x,Q(2,3)),[['the cap is taken to stay, as if a round crossed out nothing',x],['a third is taken, not two thirds',qm(x,Q(1,3))],['two thirds is put upside down',qm(x,Q(3,2))],['half is taken, as for an average',qm(x,Q(1,2))]]),
  ln:(x,p,r)=>qs(x)+' · 2/3 = '+r});
/* richer-safer: a player's loss from straying from a stuck pair is the pair's pay less the pay for switching alone */
nl('7·econ2.stray',{cite:'the richer-safer technique',mk:()=>({s:pick([40,70,100,30,60])}),
  say:(p,x,nm)=>'at a stuck pair a player is paid '+nm+', and switching alone would pay '+p.s+'; give the player’s loss from straying',
  f:(x,p)=>{ const n=wh(x); return n>0&&n>p.s&&n<=999?Q(n-p.s):null; },
  w:(x,p)=>W3_r07econ2(Q(x.p-p.s),[['the two pays are added',Q(x.p+p.s)],['the pay at the stuck pair is taken as the loss',x],['the pay for switching is taken as the loss',Q(p.s)]]),
  ln:(x,p,r)=>qs(x)+' − '+p.s+' = '+r});
/* richer-safer: with numbers that mirror, the doubt product is a player's loss from straying times the other's, the same */
nl('7·econ2.doubt',{cite:'the richer-safer technique',mk:()=>({}),
  say:(p,x,nm)=>'at a stuck pair whose numbers mirror, each of the two players loses '+nm+' by straying alone; give the pair’s doubt product',
  f:x=>{ const n=wh(x); return n>0&&n>=2&&n*n<=999?Q(n*n):null; },
  w:x=>{ const n=wh(x); return W3_r07econ2(Q(n*n),[['the two losses are added, not multiplied',Q(2*n)],['one player’s loss is taken as the product',x],['the loss is cubed, one factor too many',n*n*n<=999?Q(n*n*n):null],['one is taken off the product, as if a loss were counted from 1',Q(n*n-1)]]); },
  ln:(x,p,r)=>qs(x)+' · '+qs(x)+' = '+r});
/* richer-safer: half and half, a choice's average when the other player is as likely to do either */
nl('7·econ2.half',{cite:'the richer-safer technique',mk:()=>({b:pick([40,70,100,120])}),
  say:(p,x,nm)=>'a choice pays '+nm+' if the other player matches it and '+p.b+' if not; with the other as likely to do either, give the choice’s average pay',
  f:(x,p)=>{ if(!qpos(x)||qe(x,Q(p.b))) return null; const r=qd(qa(x,Q(p.b)),Q(2)); return r.p<=999&&r.q<=12?r:null; },
  w:(x,p)=>W3_r07econ2(qd(qa(x,Q(p.b)),Q(2)),[['the two pays are added and not halved',qa(x,Q(p.b))],['only the pay when the other matches is counted',x],['only the pay when the other strays is counted',Q(p.b)],['the pays are halved and only one half kept',qd(x,Q(2))]]),
  ln:(x,p,r)=>'('+qs(x)+' + '+p.b+') ÷ 2 = '+r});
/* meeting-point: with n places to wait, n · n pairs of choices, of which n meet; the rest miss */
nl('7·econ2.miss',{cite:'the meeting-point technique',mk:()=>({}),
  say:(p,x,nm)=>'two people who cannot talk each pick one of '+nm+' places to wait, and they meet only at the same place; give how many pairs of choices leave them missing each other',
  f:x=>{ const n=wh(x); return n>0&&n>=2&&n*n<=999?Q(n*(n-1)):null; },
  w:x=>{ const n=wh(x); return W3_r07econ2(Q(n*(n-1)),[['the meeting pairs are counted, not the missing ones',x],['every pair of choices is counted',Q(n*n)],['each pair of places is counted once, not in both orders',Q(n*(n-1)/2)]]); },
  ln:(x,p,r)=>qs(x)+' · '+qs(x)+' − '+qs(x)+' = '+r});
sd('7·econ2.amounts','7·econ2','caps, pays, losses and places',()=>pick([100,pick([20,30,10,5]),pick([120,100,70,80]),pick([3,4,5,6]),Q(200,3)]));
