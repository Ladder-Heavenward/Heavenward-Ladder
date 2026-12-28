/* 16·econ5 Which Auction Format Gets the Seller Most? (economics, rung 16). Techniques: slot, units, open-rule, pay-to-bid, late-bid,
   scoring, stacked-auction, ring, club. Numbers only from the page: slots of 100 and 60 clicks, worths 10, 8 and 5 a click (gains 200,
   180, 300); licences worth 10 and 9 against 6 (gain 7); worths 10 and 8 with a premium of a quarter (hammer 6.4); a cent a bid at a
   dollar a bid, final price 30 (take 3030); mosts of 50 and 40, a step of a dollar (pays 41); scores twice the points less the price
   (70 and 100 give 40, 50 and 90 give 10); a ring of three, a least price of 2, an after-sale at 8 (shares 2); a club of four at 100 a
   month, 60 given up (each pays 85). Other worths, clicks, premiums, fees, steps, prices, rings and clubs are made-up cases.
   No link: the stacked-auction technique compares which bid reaches the page, an order with nothing to compute beyond reading a
   second bid; the club's borrowing rate is found by trial and is not a rational. */
//@nl
const W_r16econ5=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isInteger(v)&&v>0?Q(v):null):v; if(!q||!(q.p>0)||!(q.q>=1)||q.p>999||q.q>12||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
/* slot: a winner's gain a day is (its worth − the next bid down) × its slot's clicks */
nl('16·econ5.slot',{cite:'the slot technique',mk:()=>pick([{k:100,b:8},{k:60,b:5},{k:100,b:5},{k:60,b:6},{k:80,b:4},{k:50,b:3}]),
  say:(p,x,nm)=>'a click is worth '+nm+' dollars to a shop that wins an ad slot of '+p.k+' clicks a day, sold by sorted bids, and it pays the next bid down, '+p.b+' dollars, for each click; give its gain a day, in dollars',
  f:(x,p)=>{ const g=qm(qa(x,Q(-p.b)),Q(p.k)); return qpos(x)&&qlt(Q(p.b),x)&&g.p<=999?g:null; },
  w:(x,p)=>W_r16econ5(qm(qa(x,Q(-p.b)),Q(p.k)),[['the price is left out',qm(x,Q(p.k))],['its payment is given, not its gain',Q(p.b*p.k)],['the clicks are left out',qa(x,Q(-p.b))],['the bid below is added to the worth',qm(qa(x,Q(p.b)),Q(p.k))]]),
  ln:(x,p,r)=>'('+qs(x)+' − '+p.b+') × '+p.k+' = '+r});
/* units: two licences at one price, the highest losing bid; the winner of both gains both worths less twice the price */
nl('16·econ5.units',{cite:'the units technique',mk:()=>pick([{w:9,b:6},{w:8,b:5},{w:7,b:4},{w:9,b:5},{w:6,b:3}]),
  say:(p,x,nm)=>'two like stall licences sell at one price, the highest losing bid; a bidder that values its first licence at '+nm+' dollars and its second at '+p.w+' wins both, and the highest losing bid is '+p.b+'; give its gain, in dollars',
  f:(x,p)=>{ const n=wh(x); return n&&n>p.w&&n<=200?Q(n+p.w-2*p.b):null; },
  w:(x,p)=>{ const n=wh(x); return W_r16econ5(Q(n+p.w-2*p.b),[['one price is paid for both licences together',n+p.w-p.b],['only the first licence is counted',n-p.b],['the price is left out',n+p.w]]); },
  ln:(x,p,r)=>qs(x)+' + '+p.w+' − 2 × '+p.b+' = '+r});
/* late-bid: a proxy bidder pays the second-highest most plus one step */
nl('16·econ5.proxy',{cite:'the late-bid technique',mk:()=>({k:pick([1,2,5]),g:pick([10,5,20])}),
  say:(p,x,nm)=>'at an online sale the site bids for each bidder only as far as it must, one step of '+p.k+' dollar'+(p.k===1?'':'s')+' above the next best; the second bidder’s most is '+nm+' dollars and the top bidder’s is '+p.g+' dollars more: give the price the top bidder pays',
  f:(x,p)=>{ const n=wh(x); return n&&n>0&&n+p.g<=999?Q(n+p.k):null; },
  w:(x,p)=>{ const n=wh(x); return W_r16econ5(Q(n+p.k),[['the second bidder’s most alone is given',n],['the top bidder’s own most is given',n+p.g],['two steps are added',n+2*p.k],['the step is taken off',n-p.k]]); },
  ln:(x,p,r)=>qs(x)+' + '+p.k+' = '+r});
/* scoring: score = twice the quality points less the price in thousands */
nl('16·econ5.score',{cite:'the scoring technique',mk:()=>({b:pick([100,90,120,80,60])}),
  say:(p,x,nm)=>'a town scores each bid for a footbridge as twice its quality points out of 100 less its price in thousands of dollars; a design with '+nm+' points is bid at '+p.b+' thousand dollars: give its score',
  f:(x,p)=>{ const n=wh(x); return n&&n>0&&n<=100&&2*n>p.b?Q(2*n-p.b):null; },
  w:(x,p)=>{ const n=wh(x); return W_r16econ5(Q(2*n-p.b),[['the points are not doubled',n-p.b],['the price is doubled too',2*(n-p.b)],['the price is added, not taken off',2*n+p.b],['the price is left out',2*n]]); },
  ln:(x,p,r)=>'2 × '+qs(x)+' − '+p.b+' = '+r});
/* ring: the winner of the ring's after-sale pays the least price and shares the rest equally among all members */
nl('16·econ5.ring',{cite:'the ring technique',mk:()=>pick([{r:2,n:3},{r:3,n:3},{r:2,n:4},{r:5,n:5},{r:4,n:3},{r:6,n:4}]),
  say:(p,x,nm)=>'a ring of '+p.n+' dealers sends one member to a sale with a least price of '+p.r+' dollars; at the ring’s own after-sale the winner bids '+nm+' dollars, pays the seller '+p.r+' and puts the rest in a pot shared equally by all '+p.n+': give each member’s share of the pot, in dollars',
  f:(x,p)=>qpos(x)&&qlt(Q(p.r),x)&&qlt(x,Q(999))?qd(qa(x,Q(-p.r)),Q(p.n)):null,
  w:(x,p)=>W_r16econ5(qd(qa(x,Q(-p.r)),Q(p.n)),[['the least price is not taken off',qd(x,Q(p.n))],['the winner is left out of the sharing',qd(qa(x,Q(-p.r)),Q(p.n-1))],['the whole pot is given',qa(x,Q(-p.r))]]),
  ln:(x,p,r)=>'('+qs(x)+' − '+p.r+') ÷ '+p.n+' = '+r});
/* club: what the winner gives up is shared by all n members, lowering each payment by it over n */
nl('16·econ5.club',{cite:'the club technique',mk:()=>pick([{n:4,a:100},{n:5,a:100},{n:4,a:50},{n:5,a:60},{n:6,a:120}]),
  say:(p,x,nm)=>'each of the '+p.n+' members of a savings club owes '+p.a+' dollars a month into a pot that goes to the member who will take least for it; the winner gives up '+nm+' dollars, shared equally by all '+p.n+' to lower that month’s payments: give what each member pays in that month',
  f:(x,p)=>qpos(x)&&qlt(x,Q(p.a))?qa(Q(p.a),qn(qd(x,Q(p.n)))):null,
  w:(x,p)=>W_r16econ5(qa(Q(p.a),qn(qd(x,Q(p.n)))),[['all that is given up comes off each payment',qa(Q(p.a),qn(x))],['the payments are taken as unchanged',Q(p.a)],['it is shared among the other members only',qa(Q(p.a),qn(qd(x,Q(p.n-1))))],['the share is added, not taken off',qa(Q(p.a),qd(x,Q(p.n)))]]),
  ln:(x,p,r)=>p.a+' − '+qs(x)+' ÷ '+p.n+' = '+r});
sd('16·econ5.counts','16·econ5','worths, mosts, points and sums given up',()=>pick([pick([10,8,12,9,15]),pick([40,30,25,60]),pick([70,50,60,80]),pick([60,40,20,8])]));
//@st
const F_r16econ5=a=>a.p/a.q;
const NC_r16econ5=v=>!!v&&v.p>0&&v.q>=1&&v.q<=12&&v.p<=60000&&v.p/v.q<=9999;
const V_r16econ5=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!v||!(v.p>0)||!(v.q>=1)||qe(v,r)||!NC_r16econ5(v)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
/* open-rule: dollars of the second-highest worth to the hammer price, worth over (1 + premium) */
T('16·econ5.premium','16·econ5','dollars','dollars','the open-rule technique',
  q=>{ if(F_r16econ5(q.v)>9000) return null; const s=pk([Q(1,4),Q(1,5),Q(1,10),Q(1,2)].filter(s=>NC_r16econ5(qd(q.v,qa(Q(1),s))))); return s?{s}:null; },
  p=>'that is the second-highest worth at a rising auction where every drop-out is final and seen; the house adds a buyer’s premium of '+qs(p.s)+' of the hammer price, and the second bidder lets go when hammer and premium together reach its worth: find the hammer price, in dollars',
  (p,x)=>qd(x,qa(Q(1),p.s)),
  (p,x)=>V_r16econ5(qd(x,qa(Q(1),p.s)),[[qm(x,qa(Q(1),p.s)),'the premium is added to the worth'],[qm(x,qa(Q(1),qn(p.s))),'the premium is taken off as a share of the worth'],[x,'the premium is taken to change nothing']]));
/* pay-to-bid: dollars of final price to the seller's whole take, the price and a fee for every cent of it */
T('16·econ5.fees','16·econ5','dollars','dollars','the pay-to-bid technique',
  (q,c)=>{ if(F_r16econ5(q.v)>90||F_r16econ5(q.v)<1||(q.v.p*100)%q.v.q!==0) return null; const f=pk([[Q(1),'1 dollar'],[Q(2),'2 dollars'],[Q(1,2),'50 cents']].filter(([f])=>NC_r16econ5(qm(q.v,qa(Q(1),qm(Q(100),f)))))); return f?{f:f[0],t:f[1]}:null; },
  p=>'that is the final price at a pay-to-bid sale in which each bid raises the price by a cent and costs the bidder '+p.t+', win or lose: find the seller’s whole take, the fees and the final price, in dollars',
  (p,x)=>qm(x,qa(Q(1),qm(Q(100),p.f))),
  (p,x)=>V_r16econ5(qm(x,qa(Q(1),qm(Q(100),p.f))),[[qm(x,qm(Q(100),p.f)),'the final price is left out'],[x,'the fees are left out'],[qm(x,qa(Q(1),p.f)),'each dollar of price is taken as one bid, not a hundred']]));
//@src
S('16·econ5.s_worth','16·econ5','dollars','a bidder’s worth at a sale',()=>{ const n=pk([8,40,60,100,250,500]), w=pk(WHO); return {v:Q(n),story:w+' watches a rising auction of an old clock at '+AT()+'; the second keenest bidder would go up to '+n+' dollars.'}; });
S('16·econ5.s_final','16·econ5','dollars','a pay-to-bid final price',()=>{ const n=pk([30,12,20,45,8]), w=pk(WHO); return {v:Q(n),story:w+' sees a pay-to-bid sale of a camera close at '+AT()+': the final price is '+n+' dollars.'}; });
