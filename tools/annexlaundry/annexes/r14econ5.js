/* 14·econ5 How Do a Few Sellers Set Their Prices? (economics, rung 14). Techniques: first-mover, answering-price, circle, kink, capacity,
   fringe, joint-goods, chain, exclusive-promise. Numbers only from the page: ice at 12 − (x + y), leader 6 earning 18, follower 3
   earning 9, stuck pair 16 each; bread 24 − 2p_C + p_M at a cost of 3, best (30 + p_M)/4, both at 10; cafés at cost 1 and a walk at 8 a
   km, four of them, price 3; lime 12 − p with a fringe selling p/2 and the big works’ cost 2, price 5; tolls 12 − (b + t), each 4, one
   owner 6; flour and bread 12 − p, w = 6, p = 9, one firm 6; ten grocers, a newcomer needing six, five signers. Other intercepts and
   costs are cases.
   No link: kink (its best price stays put inside the jump: no amount moves) and capacity (its answer is the stuck price already found
   by choosing amounts). */
//@nl
const W3_r14econ5=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isInteger(v)&&v>0?Q(v):null):v; if(!q||!(q.p>0)||q.p>999||q.q>12||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
/* first-mover: price a − (x + y), no cost; leader a/2, follower a/4, leader's profit a²/8 */
nl('14·econ5.leader',{cite:'the first-mover technique',mk:()=>({}),
  say:(p,x,nm)=>'ice sells at '+nm+' − (x + y) dollars a tonne and costs nothing worth counting to make; one works commits its x tonnes first and the other answers with its best y; give the leader’s profit, in dollars',
  f:x=>{ const a=wh(x); return a&&a>=4&&a<=88?Q(a*a,8):null; },
  w:x=>{ const a=wh(x); return W3_r14econ5(Q(a*a,8),[['the stuck pair, both choosing at once, is used',Q(a*a,9)],['the follower’s profit is given',Q(a*a,16)],['the leader is taken to sell as a lone seller would and keep it all',Q(a*a,4)]]); },
  ln:(x,p,r)=>'leader x = '+qs(x)+' ÷ 2, price '+qs(x)+' ÷ 4: profit '+qs(x)+'² ÷ 8 = '+r});
/* joint-goods: trips a − (b + t), each owner's best toll a/3, so the two tolls together are 2a/3 */
nl('14·econ5.tolls',{cite:'the joint-goods technique',mk:()=>({}),
  say:(p,x,nm)=>'a trip needs a bridge and a tunnel owned apart, and with tolls b and t, '+nm+' − (b + t) hundred cars make it a day; each owner sets its toll best against the other’s: give the two tolls together, in dollars',
  f:x=>{ const a=wh(x); return a&&a>=3&&a<=600?Q(2*a,3):null; },
  w:x=>{ const a=wh(x); return W3_r14econ5(Q(2*a,3),[['one owner of both, charging one toll, is used',Q(a,2)],['one owner’s toll is given, not both',Q(a,3)],['each owner is taken to charge what one owner of both would',a]]); },
  ln:(x,p,r)=>'each toll '+qs(x)+' ÷ 3, together 2 · '+qs(x)+' ÷ 3 = '+r});
/* chain: buyers take a − p, a mill charges w, the bakery's best price (a + w)/2, the mill's best w = a/2, so p = 3a/4 */
nl('14·econ5.chain',{cite:'the chain technique',mk:()=>({}),
  say:(p,x,nm)=>'a lone mill sells flour to a lone bakery, and buyers take '+nm+' − p hundred loaves at price p, with no other cost worth counting; each firm adds its own markup: give the price of a loaf, in dollars',
  f:x=>{ const a=wh(x); return a&&a>=4&&a<=600?Q(3*a,4):null; },
  w:x=>{ const a=wh(x); return W3_r14econ5(Q(3*a,4),[['one firm owning both is used',Q(a,2)],['only the bakery’s markup is counted',Q(a,4)],['the mill’s charge is taken as the whole intercept',a]]); },
  ln:(x,p,r)=>'w = '+qs(x)+' ÷ 2, p = ('+qs(x)+' + w) ÷ 2 = '+r});
/* circle: n sellers evenly round a circle 1 km round, the walk counted at t a km, cost c: price c + t/n */
nl('14·econ5.circle',{cite:'the circle technique',mk:()=>pick([{c:1,t:8},{c:2,t:12},{c:1,t:6},{c:3,t:24},{c:2,t:10},{c:1,t:20}]),
  say:(p,x,nm)=>'round a path 1 km round stand '+nm+' cafés, evenly spaced; a coffee costs '+p.c+' dollar'+(p.c===1?'':'s')+' to make and a walker counts the walk at '+p.t+' dollars a km: give the stuck price of a coffee, in dollars',
  f:(x,p)=>{ const n=wh(x); return n&&n>=2&&n<=60?qa(Q(p.c),Q(p.t,n)):null; },
  w:(x,p)=>{ const n=wh(x); return W3_r14econ5(qa(Q(p.c),Q(p.t,n)),[['the price is taken down to cost',p.c],['half the trip to a neighbour is counted',qa(Q(p.c),Q(p.t,2*n))],['the cost of making is left out',Q(p.t,n)],['the walk is counted to the far side of the path',qa(Q(p.c),Q(p.t,2))]]); },
  ln:(x,p,r)=>p.c+' + '+p.t+' ÷ '+qs(x)+' = '+r});
/* exclusive-promise: n buyers, a newcomer needing k, so n − k + 1 signers leave it too few */
nl('14·econ5.promise',{cite:'the exclusive-promise technique',mk:()=>({k:pick([3,4,5,6,8,10])}),
  say:(p,x,nm)=>'a dairy supplies '+nm+' grocers, and a second dairy would come only if at least '+p.k+' of them are free to buy from it; give the fewest grocers the old dairy must pay to sign a promise to buy only from it',
  f:(x,p)=>{ const n=wh(x); return n&&n>p.k+1&&n<=200?Q(n-p.k+1):null; },
  w:(x,p)=>{ const n=wh(x); return W3_r14econ5(Q(n-p.k+1),[['the newcomer is taken to need one buyer fewer, so one signer too few',n-p.k],['the newcomer’s need is given, not the signers',p.k],['every grocer is paid',n],['half the grocers are paid',Number.isInteger(n/2)?n/2:null]]); },
  ln:(x,p,r)=>qs(x)+' − '+p.k+' + 1 = '+r});
sd('14·econ5.counts','14·econ5','intercepts, cafés and grocers',()=>pick([pick([12,16,20,24,30,40]),pick([2,3,4,5,6,8]),pick([10,12,15,20])]));
//@st
const OK_r14econ5=v=>!!v&&v.p>0&&v.q>=1&&v.q<=12&&v.p<=60000;
const V3_r14econ5=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!OK_r14econ5(v)||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
/* answering-price: the rival's price to a seller's best price, (A + 2c + rival) ÷ 4 for sales A − 2p + rival */
T('14·econ5.answer','14·econ5','dollars','dollars','the answering-price technique',
  (q,c)=>{ const cs=[[24,3],[20,2],[16,4],[30,5],[12,2],[36,6]].filter(([A,k])=>qf(q.v)<=60&&OK_r14econ5(qd(qa(q.v,Q(A+2*k)),Q(4)))); const z=cs.length?pk(cs):null; return z?{A:z[0],k:z[1]}:null; },
  p=>'that is what a rival charges for a loaf not quite like this bakery’s; the bakery sells '+p.A+' − 2p + (the rival’s price) hundred loaves a week at its own price p and bakes each for '+p.k+' dollars: find its best price, where the slope of its profit in its own price is 0, in dollars',
  (p,x)=>qd(qa(x,Q(p.A+2*p.k)),Q(4)),
  (p,x)=>V3_r14econ5(qd(qa(x,Q(p.A+2*p.k)),Q(4)),[[qd(qa(x,Q(p.A+2*p.k)),Q(2)),'the margin’s slope is counted once, not twice'],[qd(qa(x,Q(p.A)),Q(4)),'the cost is left out'],[x,'the rival’s price is matched'],[Q(p.k),'the price is taken down to cost, as for goods exactly alike']]));
/* fringe: a big seller's cost to its best price beside a fringe selling p/2, A/3 + c/2 for buyers taking A − p */
T('14·econ5.fringe','14·econ5','dollars','dollars','the fringe technique',
  (q,c)=>{ const A=pk([12,18,24,30,36].filter(A=>qf(q.v)<A*2/3&&OK_r14econ5(qa(Q(A,3),qd(q.v,Q(2)))))); return A?{A}:null; },
  p=>'that is what a tonne of lime costs a big works beside many small kilns, which together sell p/2 thousand tonnes at price p; the region buys '+p.A+' − p thousand tonnes, and the works makes its profit on what is left greatest: find its price, in dollars a tonne',
  (p,x)=>qa(Q(p.A,3),qd(x,Q(2))),
  (p,x)=>V3_r14econ5(qa(Q(p.A,3),qd(x,Q(2))),[[qd(qa(Q(p.A),x),Q(2)),'the small kilns are forgotten, so it prices as a lone seller'],[qa(Q(p.A,3),x),'the cost is not halved'],[qd(Q(p.A),Q(3)),'the cost is left out']]));
//@src
S('14·econ5.s_rival','14·econ5','dollars','a rival’s price',()=>{ const n=pk([6,8,10,12]), w=pk(WHO); return {v:Q(n),story:w+' sees that the other bakery near '+AT()+' charges '+n+' dollars a loaf.'}; });
S('14·econ5.s_cost','14·econ5','dollars','a works’ cost a tonne',()=>{ const n=pk([2,3,4,6]), w=pk(WHO); return {v:Q(n),story:w+' works out at '+AT()+' that a tonne of lime costs the big works '+n+' dollars to make.'}; });
